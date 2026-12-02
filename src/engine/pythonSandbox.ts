export type SandboxStatus = 'idle' | 'loading' | 'ready' | 'unavailable';

export interface PythonRunResult {
  success: boolean;
  stdout: string;
  stderr: string;
  error?: string;
  executionMs: number;
  engine: 'pyodide' | 'unavailable';
}

interface PyodideInstance {
  runPythonAsync: (code: string) => Promise<unknown>;
  globals: {
    set: (name: string, value: unknown) => void;
    get: (name: string) => unknown;
  };
}

declare global {
  interface Window {
    loadPyodide?: (options: { indexURL: string }) => Promise<PyodideInstance>;
  }
}

const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/';

let pyodideInstance: PyodideInstance | null = null;
let loadPromise: Promise<PyodideInstance> | null = null;
let currentStatus: SandboxStatus = 'idle';
let statusListeners: Array<(status: SandboxStatus) => void> = [];

function setStatus(status: SandboxStatus) {
  currentStatus = status;
  statusListeners.forEach((fn) => fn(status));
}

export function getSandboxStatus(): SandboxStatus {
  return currentStatus;
}

export function subscribeSandboxStatus(listener: (status: SandboxStatus) => void): () => void {
  statusListeners.push(listener);
  listener(currentStatus);
  return () => {
    statusListeners = statusListeners.filter((l) => l !== listener);
  };
}

function injectPyodideScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.loadPyodide) {
      resolve();
      return;
    }
    const existing = document.querySelector<HTMLScriptElement>('script[data-pyodide="true"]');
    if (existing) {
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', () => reject(new Error('Failed to load Pyodide script')));
      return;
    }
    const script = document.createElement('script');
    script.src = `${PYODIDE_CDN}pyodide.js`;
    script.async = true;
    script.dataset.pyodide = 'true';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Could not reach Pyodide CDN (offline or blocked)'));
    document.head.appendChild(script);
  });
}

export async function initPythonSandbox(): Promise<boolean> {
  if (pyodideInstance) {
    setStatus('ready');
    return true;
  }
  if (loadPromise) {
    try {
      await loadPromise;
      return true;
    } catch {
      return false;
    }
  }

  setStatus('loading');
  loadPromise = (async () => {
    await injectPyodideScript();
    if (!window.loadPyodide) {
      throw new Error('Pyodide loader unavailable');
    }
    const instance = await window.loadPyodide({ indexURL: PYODIDE_CDN });
    pyodideInstance = instance;
    setStatus('ready');
    return instance;
  })();

  try {
    await loadPromise;
    return true;
  } catch {
    loadPromise = null;
    setStatus('unavailable');
    return false;
  }
}

/**
 * Executes Python 3 code inside the isolated browser WebAssembly Pyodide sandbox.
 * Never touches any server or host filesystem.
 */
export async function runPythonInSandbox(code: string, stdinText = ''): Promise<PythonRunResult> {
  const start = performance.now();
  const ready = await initPythonSandbox();

  if (!ready || !pyodideInstance) {
    return {
      success: false,
      stdout: '',
      stderr: '',
      error:
        'Live Python 3 WebAssembly sandbox (Pyodide) could not be loaded in this environment (offline or CDN blocked). No fake execution was simulated — inspect the step-by-step trace, hints, and model solution instead, or run your code in local Python 3.',
      executionMs: Math.round(performance.now() - start),
      engine: 'unavailable',
    };
  }

  const stdinLines = stdinText === '' ? [] : stdinText.replace(/\r\n/g, '\n').split('\n');
  pyodideInstance.globals.set('__user_code__', code);
  pyodideInstance.globals.set('__stdin_lines__', stdinLines);

  const runnerScript = `
import sys, io, builtins, traceback

_stdout_buf = io.StringIO()
_stderr_buf = io.StringIO()
_old_stdout, _old_stderr = sys.stdout, sys.stderr
_old_input = builtins.input
_lines = list(__stdin_lines__)
_idx = [0]

def _sandbox_input(prompt=""):
    if prompt:
        _stdout_buf.write(str(prompt))
    if _idx[0] >= len(_lines):
        raise EOFError("EOF when reading a line (provide enough lines in Custom Input)")
    val = _lines[_idx[0]]
    _idx[0] += 1
    return val

sys.stdout = _stdout_buf
sys.stderr = _stderr_buf
builtins.input = _sandbox_input
_exec_ok = True
_err_text = ""

try:
    _ns = {"__name__": "__main__"}
    exec(__user_code__, _ns)
except Exception:
    _exec_ok = False
    _err_text = traceback.format_exc()
finally:
    sys.stdout = _old_stdout
    sys.stderr = _old_stderr
    builtins.input = _old_input

(_exec_ok, _stdout_buf.getvalue(), _stderr_buf.getvalue(), _err_text)
`;

  try {
    const raw = (await pyodideInstance.runPythonAsync(runnerScript)) as {
      toJs?: () => [boolean, string, string, string];
    };
    const tuple = raw && typeof raw.toJs === 'function' ? raw.toJs() : [false, '', '', 'Unexpected runtime output'];
    const [ok, stdout, stderr, errText] = tuple;
    return {
      success: Boolean(ok),
      stdout: String(stdout ?? '').replace(/\r\n/g, '\n'),
      stderr: String(stderr ?? ''),
      error: ok ? undefined : String(errText || stderr || 'Runtime error'),
      executionMs: Math.round(performance.now() - start),
      engine: 'pyodide',
    };
  } catch (err) {
    return {
      success: false,
      stdout: '',
      stderr: '',
      error: err instanceof Error ? err.message : String(err),
      executionMs: Math.round(performance.now() - start),
      engine: 'pyodide',
    };
  }
}
