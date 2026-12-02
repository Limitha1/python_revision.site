import type { ChapterContent } from '../../types/syllabus';

export const CHAPTERS_1_TO_4: ChapterContent[] = [
  {
    id: 1,
    title: 'Introduction to Python',
    slug: 'introduction-to-python',
    initialProgress: 96,
    priority: 'Normal',
    topics: ['intro_python', 'variables', 'data_types'],
    summary:
      'Learn what Python is, how the Python interpreter executes code, how variables store references to objects, core primitive data types, and standard input/output.',
    estimatedMinutes: 35,
    concepts: [
      {
        title: 'Python Interpreter, print(), and Comments',
        meaning:
          'Python is a high-level, interpreted, dynamically typed programming language. The Python interpreter reads your source code line by line, compiles it internally to bytecode, and executes it on the Python Virtual Machine (PVM).',
        whyUsed:
          'Python emphasizes code readability with clean indentation and minimal boilerplate, making it ideal for problem-solving, AI/ML, and rapid prototyping.',
        howItWorks:
          'When you run a `.py` file, CPython parses the text into an Abstract Syntax Tree, compiles it to `.pyc` bytecode, and executes instructions sequentially in the PVM.',
        syntax: 'print(*objects, sep=" ", end="\\n")  # Single-line comment',
        syntaxAnatomy: [
          { part: 'print(...)', role: 'Built-in function that writes text representation of objects to standard output.' },
          { part: '*objects', role: 'Zero or more values/expressions separated by commas.' },
          { part: 'sep=" "', role: 'Separator inserted between multiple objects (defaults to a single space).' },
          { part: 'end="\\n"', role: 'String appended after the last object (defaults to newline).' },
          { part: '# ...', role: 'Comment ignored by the interpreter; used for human documentation.' },
        ],
        simpleExample: {
          code: 'print("Hello", "AI", sep="-", end="!")\nprint("Done")',
          output: 'Hello-AI!Done',
          explanation:
            'Because end="!" replaced the default newline, "Done" prints immediately after "!" on the same line.',
        },
        realExample: {
          title: 'Formatted Student Welcome Banner',
          code: 'course = "CSE (AI)"\nsem = 1\nprint("Course:", course, "| Semester:", sem)',
          output: 'Course: CSE (AI) | Semester: 1',
          explanation: 'Comma-separated arguments in print() automatically convert numbers to text and insert spaces.',
        },
        commonMistakes: [
          {
            mistake: 'print "Hello"',
            whyWrong: 'In Python 3, print is a function, not a statement, so parentheses are mandatory.',
            fix: 'print("Hello")',
          },
          {
            mistake: 'Using // for comments like in C/Java',
            whyWrong: '// is floor division in Python, not a comment.',
            fix: 'Use # for single-line comments.',
          },
        ],
        similarConceptDiff: 'Triple-quoted strings ("""...""") are multi-line string literals, not true comments; Python treats them as docstrings when placed as the first statement of a module/function.',
        rulesAndExceptions: [
          'Python is case-sensitive: Print() is a NameError, print() is valid.',
          'Indentation at top-level statements must start at column 0 (no stray leading spaces).',
        ],
        examAppearance: '2-mark questions on features of Python, role of sep/end in print(), and output prediction of print statements.',
      },
      {
        title: 'Variables and Core Primitive Data Types',
        meaning:
          'A variable is a named label bound to an object in memory. Python has dynamic typing: the type belongs to the object, not the variable name.',
        whyUsed:
          'Variables let programs store, label, update, and reuse data such as counts, names, measurements, and flags.',
        howItWorks:
          'Writing x = 10 creates an integer object 10 in memory and binds the name x to its reference. Reassigning x = "ten" simply points x to a new string object.',
        syntax: 'variable_name = expression',
        syntaxAnatomy: [
          { part: 'variable_name', role: 'Identifier following naming rules (letters, digits, _; cannot start with a digit).' },
          { part: '=', role: 'Assignment operator binding the name on the left to the evaluated value on the right.' },
          { part: 'expression', role: 'Any literal, variable, or computation producing a Python object.' },
        ],
        simpleExample: {
          code: 'age = 18\ncgpa = 9.2\nname = "Aarav"\nis_ai = True\nprint(type(age), type(cgpa), type(name), type(is_ai))',
          output: "<class 'int'> <class 'float'> <class 'str'> <class 'bool'>",
          explanation: 'Python infers int, float, str, and bool automatically from the literal syntax.',
        },
        realExample: {
          title: 'Swapping Two Variables Pythonically',
          code: 'a, b = 5, 12\na, b = b, a\nprint(a, b)',
          output: '12 5',
          explanation: 'Tuple packing/unpacking evaluates the right side (12, 5) first, then assigns to a and b without needing a temp variable.',
        },
        commonMistakes: [
          {
            mistake: 'true = 1 or True = 5',
            whyWrong: 'True and False are capitalized keywords; lowercase true is an undefined name, and True cannot be reassigned.',
            fix: 'Use True / False with capital first letter.',
          },
          {
            mistake: '10 = x',
            whyWrong: 'Assignment target must be on the left-hand side of =.',
            fix: 'x = 10',
          },
        ],
        rulesAndExceptions: [
          'Core primitive types: int (arbitrary precision), float (IEEE-754 double), str, bool (subclass of int), NoneType (None).',
          'bool is a subclass of int: True == 1 and False == 0.',
          'input() ALWAYS returns a str, even if the user types digits like 42.',
        ],
        examAppearance: 'MCQs on type(), dynamic typing, input() return type, and valid variable assignments.',
      },
    ],
    detailedExamples: [
      {
        level: 'Basic',
        title: 'Displaying Variables with Custom Separator',
        code: 'day = 15\nmonth = "Aug"\nyear = 2026\nprint(day, month, year, sep="/")',
        output: '15/Aug/2026',
        stepByStep: [
          'day binds to int 15, month to str "Aug", year to int 2026.',
          'print() converts each argument to string and joins them using sep="/".',
        ],
      },
      {
        level: 'Intermediate',
        title: 'Multiple Assignment and Reference Sharing',
        code: 'x = y = 10\nx = x + 5\nprint(x, y)',
        output: '15 10',
        stepByStep: [
          'Both x and y initially point to the integer 10.',
          'x + 5 evaluates to 15 and rebinds x to 15.',
          'Integers are immutable, so y still points to 10.',
        ],
      },
      {
        level: 'Tricky',
        title: 'Boolean as Integer Subclass',
        code: 'val = True + True + False\nprint(val, type(val))',
        output: "2 <class 'int'>",
        stepByStep: [
          'In arithmetic, True acts as 1 and False acts as 0.',
          '1 + 1 + 0 evaluates to int 2.',
        ],
      },
      {
        level: 'Exam-oriented',
        title: 'print() with end and Escape Sequences',
        code: 'print("A", "B", sep="", end="-")\nprint("C\\nD")',
        output: 'AB-C\nD',
        stepByStep: [
          'First print outputs "A" and "B" with empty separator -> "AB", ending with "-".',
          'Second print continues on the same line after "-", printing "C", then newline "\\n", then "D".',
        ],
      },
    ],
    shortNotes: {
      definitions: [
        { term: 'Python', def: 'High-level, interpreted, dynamically typed, general-purpose language.' },
        { term: 'Variable', def: 'Named reference bound to an object in memory.' },
        { term: 'Dynamic Typing', def: 'Variable types are checked at runtime and can change upon reassignment.' },
        { term: 'None', def: 'Special singleton object of NoneType representing absence of a value.' },
      ],
      syntax: [
        { label: 'Output', code: 'print(val1, val2, sep=" ", end="\\n")' },
        { label: 'Input', code: 'name = input("Enter name: ")  # always returns str' },
        { label: 'Type check', code: 'type(x)  # returns class of object' },
      ],
      rules: [
        'Every statement runs top-to-bottom unless control flow alters it.',
        'Python 3 integers have unlimited precision (bounded only by RAM).',
        'Strings can use single (\'...\'), double ("..."), or triple (\'\'\'...\'\'\') quotes.',
      ],
      keyDifferences: [
        'Compiler translates whole program before run; Interpreter executes step-by-step via bytecode.',
        'print() displays to console and returns None; input() reads a line and returns str.',
      ],
      commonMethods: [
        { name: 'print()', usage: 'Outputs text/values to stdout' },
        { name: 'input()', usage: 'Reads user input from stdin as str' },
        { name: 'type()', usage: 'Returns the data type of an object' },
        { name: 'id()', usage: 'Returns unique memory identity integer of an object' },
      ],
      importantExamples: [
        { title: 'Swap', code: 'a, b = b, a', note: 'No temporary variable needed' },
        { title: 'Same-line print', code: 'print(1, end=" "); print(2)', note: 'Prints: 1 2' },
      ],
      frequentlyTested: [
        'Return type of input() is always str.',
        'Default values of sep (" ") and end ("\\n") in print().',
        'Dynamic typing and type() output format.',
      ],
      commonErrors: [
        'IndentationError from unexpected leading spaces.',
        'NameError when using an unassigned variable or wrong case.',
        'SyntaxError from missing quotes or mismatched parentheses.',
      ],
      quickRevision: [
        'Python 3 uses print() as a function.',
        'True is 1 and False is 0 in numeric contexts.',
        'Comments begin with #.',
        'type(None) is <class \'NoneType\'>.',
      ],
    },
    importantPoints: {
      frequentlyTested: [
        'What does input() return? Always str — even for numeric input.',
        'Difference between sep and end parameters in print().',
      ],
      pythonRules: [
        'Python keywords (True, False, None, if, for, etc.) cannot be used as variable names.',
        'Variables do not require explicit type declarations.',
      ],
      trickyBehavior: [
        'print(print("Hi")) prints "Hi" first, then prints "None" because print() returns None!',
        '0.1 + 0.2 == 0.3 evaluates to False due to binary floating-point representation.',
      ],
      mcqTraps: [
        'Thinking type(input()) is int when user enters 5.',
        'Forgetting that print(1, 2, sep="") outputs 12, while print(1, 2) outputs 1 2.',
      ],
      importantSyntax: [
        'x, y, z = 1, 2, 3  # parallel unpacking',
        'a = b = c = 0      # chained assignment',
      ],
      similarDifferences: [
        'print() vs return (console output vs function result)',
        'Literal None vs string "None"',
      ],
      misconceptions: [
        'A variable does NOT store a fixed box of memory with a locked type; it stores a reference to an object.',
      ],
      optionalAdditional: [
        'Python also supports complex numbers like 3 + 4j (built-in complex type), though semester basics focus on int, float, str, bool.',
      ],
    },
    comparisons: [
      {
        title: 'Compiler vs Interpreter (Python Workflow)',
        leftLabel: 'Compiler (e.g., C)',
        rightLabel: 'Interpreter (Python)',
        rows: [
          { aspect: 'Translation', left: 'Translates entire program into machine code before execution', right: 'Translates to bytecode and executes line-by-line via PVM' },
          { aspect: 'Error reporting', left: 'Lists all compile errors before running', right: 'Stops at the first runtime error encountered' },
          { aspect: 'Speed', left: 'Faster raw execution', right: 'Faster development & debugging cycle' },
        ],
        exampleCode: 'print("Line 1")\nprint(10 / 0)  # Stops here at runtime\nprint("Line 3")',
        explanation: 'Line 1 executes and prints before Line 2 raises ZeroDivisionError.',
      },
    ],
    quickRevisionBullets: [
      'Python is interpreted, dynamically typed, and case-sensitive.',
      'print() defaults: sep=" ", end="\\n", returns None.',
      'input() always returns str.',
      'Core types: int, float, str, bool, NoneType.',
    ],
  },
  {
    id: 2,
    title: 'Sequence of Instructions',
    slug: 'sequence-of-instructions',
    initialProgress: 80,
    priority: 'Normal',
    topics: ['sequence_instructions', 'variables'],
    summary:
      'Understand sequential execution flow, statements vs expressions, order of evaluation, variable state tracing across lines, and multi-step I/O programs.',
    estimatedMinutes: 30,
    concepts: [
      {
        title: 'Sequential Execution & State Tracing',
        meaning:
          'Sequential execution means Python executes statements strictly one after another from top to bottom in the order they appear.',
        whyUsed:
          'Every algorithm relies on ordered steps: reading input before processing it, computing intermediate values before printing the final answer.',
        howItWorks:
          'The interpreter maintains a symbol table (namespace). Each assignment updates the mapping of variable name -> value before the next line reads it.',
        syntax: 'statement_1\nstatement_2\nstatement_3',
        syntaxAnatomy: [
          { part: 'Statement', role: 'A complete instruction Python can execute (assignment, print, import).' },
          { part: 'Expression', role: 'A combination of values, variables, and operators that evaluates to a single value.' },
        ],
        simpleExample: {
          code: 'x = 4\nx = x + 3\ny = x * 2\nprint(x, y)',
          output: '7 14',
          explanation: 'Line 1 sets x=4. Line 2 updates x to 7. Line 3 uses the updated x (7) so y becomes 14.',
        },
        realExample: {
          title: 'Simple Interest Sequence',
          code: 'p = 1000\nr = 5\nt = 2\nsi = (p * r * t) / 100\nprint("SI =", si)',
          output: 'SI = 100.0',
          explanation: 'Inputs are defined first, formula computed next, and result displayed last.',
        },
        commonMistakes: [
          {
            mistake: 'Using a variable before it is assigned',
            whyWrong: 'Sequential execution means Python does not look ahead to later lines.',
            fix: 'Always define/initialize variables before reading them.',
          },
          {
            mistake: 'Assuming algebraic equations auto-update',
            whyWrong: 'If y = x + 1 and later x changes, y does NOT automatically change.',
            fix: 'Recompute y after x changes if needed.',
          },
        ],
        rulesAndExceptions: [
          'Right-hand side (RHS) of = is always completely evaluated BEFORE updating the left-hand side (LHS).',
          'Multiple statements on one line separated by ; are allowed but discouraged by PEP 8.',
        ],
        examAppearance: 'Variable trace tables, swap-logic questions, and finding output after sequential reassignments.',
      },
    ],
    detailedExamples: [
      {
        level: 'Basic',
        title: 'Stepwise Variable Update',
        code: 'a = 10\nb = a + 5\na = 20\nprint(a, b)',
        output: '20 15',
        stepByStep: [
          'a = 10',
          'b = 10 + 5 = 15',
          'a is reassigned to 20; b remains 15 because Python copies the value reference at line 2.',
        ],
      },
      {
        level: 'Intermediate',
        title: 'Swapping Using Temporary Variable vs Tuple Unpacking',
        code: 'x = 3\ny = 7\ntemp = x\nx = y\ny = temp\nprint(x, y)',
        output: '7 3',
        stepByStep: [
          'temp saves x (3).',
          'x gets y (7).',
          'y gets temp (3).',
        ],
      },
      {
        level: 'Tricky',
        title: 'Parallel Assignment Evaluation Order',
        code: 'a = 2\nb = 5\na, b = b + 1, a + b\nprint(a, b)',
        output: '6 7',
        stepByStep: [
          'RHS is evaluated first using old values: b + 1 = 6, a + b = 2 + 5 = 7.',
          'Then a becomes 6 and b becomes 7 simultaneously.',
        ],
      },
      {
        level: 'Exam-oriented',
        title: 'Accumulating Value Sequentially',
        code: 'total = 0\ntotal = total + 10\ntotal = total * 2\ntotal = total - 5\nprint(total)',
        output: '15',
        stepByStep: [
          'total starts at 0 -> 10 -> 20 -> 15.',
        ],
      },
    ],
    shortNotes: {
      definitions: [
        { term: 'Sequence', def: 'Default control structure where statements run one after another top-to-bottom.' },
        { term: 'Expression', def: 'Code fragment that produces a value (e.g., 2 + 3).' },
        { term: 'Statement', def: 'Unit of code that performs an action (e.g., x = 5).' },
      ],
      syntax: [
        { label: 'Sequential Update', code: 'x = x + 1' },
        { label: 'Parallel Swap', code: 'a, b = b, a' },
      ],
      rules: [
        'RHS evaluates completely before LHS binding.',
        'Old value of a reassigned variable is lost unless stored elsewhere.',
      ],
      keyDifferences: [
        'Expression produces a value; Statement executes an action.',
      ],
      commonMethods: [],
      importantExamples: [
        { title: 'Simultaneous update', code: 'a, b = a + b, a', note: 'Fibonacci step without temp variable' },
      ],
      frequentlyTested: [
        'Tracing variable values line by line.',
        'Simultaneous assignment a, b = b, a + b.',
      ],
      commonErrors: [
        'NameError from reading variable before assignment.',
        'Thinking b = a + 1 keeps a live formula link to a.',
      ],
      quickRevision: [
        'Execution order is strictly top-to-bottom.',
        'Reassignment does not retroactively update earlier variables.',
        'RHS always evaluates before LHS.',
      ],
    },
    importantPoints: {
      frequentlyTested: ['Simultaneous tuple assignment a, b = b, a + b vs sequential lines a = b; b = a + b.'],
      pythonRules: ['Each newline normally terminates a statement unless inside (), [], {} or escaped with \\.'],
      trickyBehavior: ['Chained assignment a = b = [] makes a and b refer to the SAME mutable list object!'],
      mcqTraps: ['Confusing sequential swap (a = b; b = a -> loses original a) with parallel swap (a, b = b, a).'],
      importantSyntax: ['a, b = b, a'],
      similarDifferences: ['Expression vs Statement'],
      misconceptions: ['Thinking a = b creates a permanent link so changing b changes a.'],
      optionalAdditional: ['Walrus operator := (assignment expression, Python 3.8+) assigns inside an expression, outside core first-year basics.'],
    },
    comparisons: [
      {
        title: 'Expression vs Statement',
        leftLabel: 'Expression',
        rightLabel: 'Statement',
        rows: [
          { aspect: 'Purpose', left: 'Evaluates to a value', right: 'Performs an action or controls flow' },
          { aspect: 'Can be printed directly?', left: 'Yes: print(2 + 3)', right: 'No: print(x = 2) is a TypeError' },
          { aspect: 'Examples', left: 'x + 5, len("abc"), a > b', right: 'x = 5, import math, if x > 0:' },
        ],
        exampleCode: 'x = 3 + 4  # 3 + 4 is expression; full line is assignment statement',
        explanation: 'Every expression can appear inside a statement, but statements cannot appear where an expression is expected.',
      },
    ],
    quickRevisionBullets: [
      'Statements execute top-to-bottom.',
      'RHS is evaluated before LHS is assigned.',
      'Simultaneous assignment avoids overwriting needed old values.',
    ],
  },
  {
    id: 3,
    title: 'Type Conversions',
    slug: 'type-conversions',
    initialProgress: 100,
    priority: 'Normal',
    topics: ['type_conversions', 'data_types'],
    summary:
      'Master implicit type promotion vs explicit type casting with int(), float(), str(), bool(), and handle ValueError edge cases cleanly.',
    estimatedMinutes: 35,
    concepts: [
      {
        title: 'Implicit vs Explicit Type Conversion',
        meaning:
          'Type conversion changes a value from one data type to another. Implicit conversion (coercion) happens automatically; explicit conversion (casting) is written by the programmer using built-in functions.',
        whyUsed:
          'Essential when combining numeric types or converting string input from input() into numbers for arithmetic.',
        howItWorks:
          'Implicit conversion promotes narrower numeric types to wider ones (e.g., int + float -> float) to avoid data loss. Explicit conversion calls constructors like int(), float(), str(), bool().',
        syntax: 'int(x), float(x), str(x), bool(x)',
        syntaxAnatomy: [
          { part: 'int(x)', role: 'Converts numeric/valid integer string to int. Truncates float toward zero (does NOT round).' },
          { part: 'float(x)', role: 'Converts int or numeric string to floating-point number.' },
          { part: 'str(x)', role: 'Converts any Python object into its string representation.' },
          { part: 'bool(x)', role: 'Converts any object to True or False based on truthiness rules.' },
        ],
        simpleExample: {
          code: 'a = int("25")\nb = float(5)\nprint(a + b, str(a) + "0")',
          output: '30.0 250',
          explanation: 'int + float yields float 30.0; str(25) + "0" concatenates strings to "250".',
        },
        realExample: {
          title: 'Safe Grade Percentage Calculation',
          code: 'marks_str = "428"\ntotal = 500\npercent = (int(marks_str) / total) * 100\nprint("Score:", str(percent) + "%")',
          output: 'Score: 85.6%',
          explanation: 'Converting marks_str to int allows division, producing a float percentage.',
        },
        commonMistakes: [
          {
            mistake: 'int("3.14")',
            whyWrong: 'int() cannot directly parse a string containing a decimal point; raises ValueError.',
            fix: 'int(float("3.14")) -> 3',
          },
          {
            mistake: 'Thinking int(3.9) rounds to 4',
            whyWrong: 'int() truncates toward zero, returning 3.',
            fix: 'Use round(3.9) if rounding is desired.',
          },
        ],
        rulesAndExceptions: [
          'Falsy values in bool(): False, 0, 0.0, "", [], (), {}, set(), None.',
          'ANY non-empty string — including "False" and "0" and " " — converts to True via bool()!',
          'int("101", 2) converts binary string "101" to decimal 5 (optional base argument).',
        ],
        examAppearance: 'Classic MCQ traps: int("3.5"), bool("False"), bool("0"), int(-3.9), and float + int result type.',
      },
    ],
    detailedExamples: [
      {
        level: 'Basic',
        title: 'Implicit Promotion int -> float',
        code: 'x = 10\ny = 2.5\nz = x + y\nprint(z, type(z))',
        output: "12.5 <class 'float'>",
        stepByStep: ['10 is promoted to 10.0, added to 2.5, yielding float 12.5.'],
      },
      {
        level: 'Intermediate',
        title: 'Truncation of Positive and Negative Floats',
        code: 'print(int(4.9), int(-4.9))',
        output: '4 -4',
        stepByStep: ['int() truncates toward zero: 4.9 -> 4, and -4.9 -> -4 (not -5!).'],
      },
      {
        level: 'Tricky',
        title: 'Truthiness of Strings "0" and "False"',
        code: 'print(bool(0), bool("0"), bool("False"), bool(""))',
        output: 'False True True False',
        stepByStep: [
          'Numeric 0 is False.',
          '"0" and "False" are non-empty strings, so bool() returns True!',
          'Empty string "" is False.',
        ],
      },
      {
        level: 'Exam-oriented',
        title: 'Two-step Conversion of Decimal String',
        code: 's = "19.8"\nnum = int(float(s))\nprint(num)',
        output: '19',
        stepByStep: [
          'float("19.8") -> 19.8',
          'int(19.8) -> 19 (truncates fractional part).',
        ],
      },
    ],
    shortNotes: {
      definitions: [
        { term: 'Implicit Conversion', def: 'Automatic conversion performed by Python (e.g., int + float -> float).' },
        { term: 'Explicit Conversion (Casting)', def: 'Manual conversion using int(), float(), str(), bool().' },
      ],
      syntax: [
        { label: 'Cast to int', code: 'int("42")  # 42' },
        { label: 'Cast to float', code: 'float("3.5")  # 3.5' },
        { label: 'Cast to str', code: 'str(100)  # "100"' },
        { label: 'Cast to bool', code: 'bool(val)' },
      ],
      rules: [
        'int() truncates floats toward zero.',
        'Division operator / ALWAYS returns a float (even 4 / 2 == 2.0).',
        'bool() returns False only for zero, empty containers, None, or False.',
      ],
      keyDifferences: [
        'Implicit: automatic, safe widening. Explicit: programmer-directed, may truncate or raise ValueError.',
      ],
      commonMethods: [
        { name: 'int(x)', usage: 'Converts to integer' },
        { name: 'float(x)', usage: 'Converts to floating-point' },
        { name: 'str(x)', usage: 'Converts to string' },
        { name: 'bool(x)', usage: 'Converts to boolean' },
      ],
      importantExamples: [
        { title: 'Invalid direct cast', code: 'int("4.5")  # ValueError', note: 'Use int(float("4.5")) instead' },
      ],
      frequentlyTested: ['bool("False") is True', 'int(-3.7) is -3', 'int("3.7") raises ValueError'],
      commonErrors: ['ValueError on non-numeric strings', 'TypeError when concatenating str + int without str()'],
      quickRevision: [
        '4 / 2 -> 2.0 (float); 4 // 2 -> 2 (int).',
        'bool(" ") is True because space is a character.',
        'str() works on any object without failing.',
      ],
    },
    importantPoints: {
      frequentlyTested: ['Exact falsy values list', 'int("3.14") ValueError', 'int() truncation vs round()'],
      pythonRules: ['Python never implicitly converts "5" + 5 (raises TypeError, unlike JavaScript).'],
      trickyBehavior: ['int(True) is 1, float(True) is 1.0, str(True) is "True".'],
      mcqTraps: ['Assuming bool("0") is False.', 'Assuming int(-2.9) is -3 (it is -2!).'],
      importantSyntax: ['int(float(s))'],
      similarDifferences: ['int() vs round() vs math.floor()'],
      misconceptions: ['Thinking Python automatically converts strings containing digits in + expressions.'],
      optionalAdditional: ['Base conversion: int("FF", 16) -> 255.'],
    },
    comparisons: [
      {
        title: 'Implicit vs Explicit Type Conversion',
        leftLabel: 'Implicit Conversion',
        rightLabel: 'Explicit Conversion (Type Casting)',
        rows: [
          { aspect: 'Who does it?', left: 'Python interpreter automatically', right: 'Programmer using int(), float(), str(), bool()' },
          { aspect: 'Data loss?', left: 'No (widens int -> float, bool -> int)', right: 'Possible (int(3.9) loses .9)' },
          { aspect: 'Errors', left: 'Never fails for compatible numeric ops', right: 'Can raise ValueError (e.g., int("abc"))' },
        ],
        exampleCode: 'print(3 + 2.0)      # 5.0 (implicit)\nprint(int("3") + 2) # 5   (explicit)',
        explanation: 'Implicit happens silently on mixed numeric expressions; explicit requires explicit function calls.',
      },
    ],
    quickRevisionBullets: [
      'Implicit: bool -> int -> float.',
      'Explicit: int(), float(), str(), bool().',
      'Falsy: 0, 0.0, "", [], (), {}, set(), None, False.',
      'int("3.5") -> ValueError; int(float("3.5")) -> 3.',
    ],
  },
  {
    id: 4,
    title: 'Operators',
    slug: 'operators',
    initialProgress: 84,
    priority: 'Normal',
    topics: ['operators'],
    summary:
      'Master arithmetic, relational, logical, assignment, identity, membership, and bitwise operators along with operator precedence and associativity.',
    estimatedMinutes: 45,
    concepts: [
      {
        title: 'Arithmetic, Relational & Logical Operators',
        meaning:
          'Operators are special symbols that perform computations, comparisons, or logical combinations on values (operands).',
        whyUsed:
          'They form the core of mathematical formulas, condition checks, loop termination, and data filtering.',
        howItWorks:
          'Python evaluates expressions according to operator precedence (PEMDAS + ** right-associativity) and short-circuiting for `and`/`or`.',
        syntax: 'a ** b, a // b, a % b, a == b, a and b, a or b, not a',
        syntaxAnatomy: [
          { part: '/ vs //', role: '/ is true division (always float); // is floor division (rounds toward -infinity).' },
          { part: '%', role: 'Modulo operator returning remainder: a == (a // b) * b + (a % b).' },
          { part: '**', role: 'Exponentiation (right-associative: 2 ** 3 ** 2 == 2 ** 9 == 512).' },
          { part: 'and / or / not', role: 'Logical operators with short-circuit evaluation returning an operand value.' },
        ],
        simpleExample: {
          code: 'print(7 / 2, 7 // 2, 7 % 2, 2 ** 3 ** 2)',
          output: '3.5 3 1 512',
          explanation: 'Exponentiation binds right-to-left: 3**2 is 9, then 2**9 is 512.',
        },
        realExample: {
          title: 'Short-Circuit Guard & Chained Comparison',
          code: 'x = 0\nprint(x != 0 and 10 / x > 1)\nage = 20\nprint(18 <= age <= 25)',
          output: 'False\nTrue',
          explanation: 'Because x != 0 is False, `and` short-circuits and never divides by zero. Chained comparisons test both bounds cleanly.',
        },
        commonMistakes: [
          {
            mistake: 'Using = instead of == in comparisons',
            whyWrong: '= is assignment, == is equality comparison.',
            fix: 'Use == to test equality.',
          },
          {
            mistake: 'Assuming `and`/`or` always return True/False',
            whyWrong: 'In Python, `a and b` returns `a` if falsy else `b`; `a or b` returns `a` if truthy else `b`.',
            fix: 'Remember short-circuit operand return value!',
          },
        ],
        rulesAndExceptions: [
          'Precedence (high to low): () -> ** -> unary +,- -> *, /, //, % -> +, - -> <<, >> -> & -> ^ -> | -> comparisons (==, !=, <, in, is) -> not -> and -> or.',
          'Floor division with negative numbers rounds toward negative infinity: -7 // 2 == -4, and -7 % 2 == 1.',
          'All operators except ** and assignment are left-to-right associative.',
        ],
        examAppearance: 'Heavy weightage in Output Prediction and MCQs: ** associativity, negative // and %, short-circuit return values, == vs is.',
      },
    ],
    detailedExamples: [
      {
        level: 'Basic',
        title: 'Arithmetic Precedence',
        code: 'res = 10 + 3 * 2 ** 2 - 4 // 3\nprint(res)',
        output: '21',
        stepByStep: [
          '2 ** 2 = 4',
          '3 * 4 = 12 and 4 // 3 = 1',
          '10 + 12 - 1 = 21',
        ],
      },
      {
        level: 'Intermediate',
        title: 'Negative Floor Division and Modulo',
        code: 'print(-7 // 2, -7 % 2, 7 % -2)',
        output: '-4 1 -1',
        stepByStep: [
          '-7 / 2 is -3.5; floor is -4.',
          '-7 - (-4 * 2) = 1.',
          'Sign of a % b always matches the divisor b.',
        ],
      },
      {
        level: 'Tricky',
        title: 'Logical Operators Return Operands',
        code: 'print(0 or "AI" and "Python")\nprint("" and "Hello" or 42)',
        output: 'Python\n42',
        stepByStep: [
          '`and` has higher precedence than `or`: "AI" and "Python" -> "Python".',
          '0 or "Python" -> "Python".',
          '"" and "Hello" -> ""; "" or 42 -> 42.',
        ],
      },
      {
        level: 'Exam-oriented',
        title: 'Chained Comparisons & Identity',
        code: 'print(1 < 3 < 2)\nprint(5 == 5.0, 5 is 5.0)',
        output: 'False\nTrue False',
        stepByStep: [
          '1 < 3 < 2 means (1 < 3) and (3 < 2) -> True and False -> False.',
          '5 == 5.0 compares numeric value (True), while `is` checks object identity (int vs float -> False).',
        ],
      },
    ],
    shortNotes: {
      definitions: [
        { term: 'Precedence', def: 'Priority order in which operators are evaluated.' },
        { term: 'Associativity', def: 'Direction of evaluation when operators share the same precedence.' },
        { term: 'Short-circuiting', def: 'Stopping logical evaluation early as soon as result is known.' },
      ],
      syntax: [
        { label: 'Floor div & Mod', code: 'q = a // b; r = a % b' },
        { label: 'Membership', code: '"a" in "cat"  # True' },
        { label: 'Identity', code: 'x is None' },
      ],
      rules: [
        '** is right-to-left associative: 2 ** 2 ** 3 == 2 ** 8 == 256.',
        'not > and > or in precedence.',
        '== compares values; `is` compares memory identity (id(a) == id(b)).',
      ],
      keyDifferences: [
        '/ always produces float; // produces int (if both operands are int) or float.',
        'in checks membership; is checks identity.',
      ],
      commonMethods: [],
      importantExamples: [
        { title: 'Default fallback', code: 'name = user_input or "Guest"', note: 'Short-circuit idiom' },
      ],
      frequentlyTested: ['2 ** 3 ** 2', 'Negative // and %', 'and/or returning non-boolean values', '== vs is'],
      commonErrors: ['Writing = instead of ==', 'Misremembering not/and/or precedence'],
      quickRevision: [
        'PEMDAS + right-associative **.',
        'not binds tighter than and, which binds tighter than or.',
        'Use `is None`, not `== None` (PEP 8).',
      ],
    },
    importantPoints: {
      frequentlyTested: ['Precedence table', 'Short-circuit evaluation', 'Negative modulo sign rule'],
      pythonRules: ['Augmented assignments (x += 1) do NOT return a value (still statements).'],
      trickyBehavior: ['In Python, `True or 1/0` does NOT raise ZeroDivisionError because of short-circuiting!'],
      mcqTraps: ['Evaluating 2 ** 3 ** 2 left-to-right as 64 instead of 512.', 'Thinking `==` and `is` are interchangeable.'],
      importantSyntax: ['a <= b <= c', 'x is not None', 'k in dict_obj'],
      similarDifferences: ['= vs ==', '== vs is', '/ vs //'],
      misconceptions: ['Thinking a % b always has the sign of a (in C it does; in Python it has the sign of b!).'],
      optionalAdditional: ['Bitwise operators (&, |, ^, ~, <<, >>): ~x equals -(x + 1) in two\'s complement.'],
    },
    comparisons: [
      {
        title: '= versus ==',
        leftLabel: '= (Assignment)',
        rightLabel: '== (Equality)',
        rows: [
          { aspect: 'Role', left: 'Assigns value/reference to a variable', right: 'Compares values of two objects' },
          { aspect: 'Returns value?', left: 'No (statement)', right: 'Yes, returns True or False' },
          { aspect: 'In if condition', left: 'SyntaxError', right: 'Valid boolean test' },
        ],
        exampleCode: 'x = 5\nprint(x == 5)  # True',
        explanation: '= binds a variable; == tests value equality.',
      },
      {
        title: '== versus is',
        leftLabel: '== (Value Equality)',
        rightLabel: 'is (Object Identity)',
        rows: [
          { aspect: 'What it checks', left: 'Do both objects have equal contents/values?', right: 'Are both names pointing to the exact same object in memory?' },
          { aspect: 'Equivalent to', left: 'a.__eq__(b)', right: 'id(a) == id(b)' },
          { aspect: 'List example', left: '[1, 2] == [1, 2] is True', right: '[1, 2] is [1, 2] is False' },
        ],
        exampleCode: 'a = [1, 2]\nb = [1, 2]\nprint(a == b, a is b)  # True False',
        explanation: 'Two separate list objects can hold identical elements (== True) at different memory addresses (is False).',
      },
    ],
    quickRevisionBullets: [
      '** is right-associative; all other arithmetic ops are left-associative.',
      '/ returns float; // floors toward -infinity.',
      'not > and > or.',
      '== compares value; is compares memory identity.',
    ],
  },
];
