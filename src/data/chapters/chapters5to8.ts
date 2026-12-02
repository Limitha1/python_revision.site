import type { ChapterContent } from '../../types/syllabus';

export const CHAPTERS_5_TO_8: ChapterContent[] = [
  {
    id: 5,
    title: 'Conditional Statements',
    slug: 'conditional-statements',
    initialProgress: 86,
    priority: 'Normal',
    topics: ['conditions'],
    summary:
      'Master decision-making with if, if-else, if-elif-else ladders, nested conditions, truthiness rules, indentation blocks, and conditional expressions.',
    estimatedMinutes: 45,
    concepts: [
      {
        title: 'if, if-else, if-elif-else & Nested Conditionals',
        meaning:
          'Conditional statements evaluate a boolean condition and execute a specific indented block of code only when that condition is truthy.',
        whyUsed:
          'Allows programs to make decisions: grading marks, validating inputs, checking leap years, classifying numbers, or handling edge cases.',
        howItWorks:
          'Python evaluates conditions top-down. In an `if-elif-else` chain, the moment ONE branch evaluates to truthy, its block executes and all remaining `elif`/`else` branches are skipped.',
        syntax: 'if cond1:\n    block1\nelif cond2:\n    block2\nelse:\n    block3',
        syntaxAnatomy: [
          { part: 'if / elif / else', role: 'Keywords defining primary, alternative, and fallback decision branches.' },
          { part: 'cond1', role: 'Any expression evaluated using truthiness (bool(cond1)).' },
          { part: ': (colon)', role: 'Mandatory header terminator introducing an indented suite.' },
          { part: '4-space indent', role: 'Defines which statements belong inside the conditional block.' },
        ],
        simpleExample: {
          code: 'n = -4\nif n > 0:\n    print("Positive")\nelif n < 0:\n    print("Negative")\nelse:\n    print("Zero")',
          output: 'Negative',
          explanation: 'n > 0 is False; elif n < 0 is True so "Negative" prints and else is skipped.',
        },
        realExample: {
          title: 'University Grade Classification',
          code: 'marks = 82\nif marks >= 90:\n    grade = "O"\nelif marks >= 80:\n    grade = "A+"\nelif marks >= 70:\n    grade = "A"\nelse:\n    grade = "B"\nprint("Grade:", grade)',
          output: 'Grade: A+',
          explanation: 'Order matters: checking highest threshold first ensures 82 matches >= 80 and skips >= 70.',
        },
        commonMistakes: [
          {
            mistake: 'Using separate `if` statements instead of `elif`',
            whyWrong: 'Multiple `if` statements all run independently, causing multiple branches to trigger (e.g., marks=95 triggers >=90, >=80, >=70).',
            fix: 'Use `elif` for mutually exclusive conditions.',
          },
          {
            mistake: 'Missing colon `:` or inconsistent indentation',
            whyWrong: 'Raises SyntaxError or IndentationError.',
            fix: 'Always end if/elif/else headers with `:` and indent consistently by 4 spaces.',
          },
        ],
        rulesAndExceptions: [
          'Python does NOT have `else if` (two words) — it uses `elif`.',
          'Ternary conditional expression syntax: `x = a if cond else b` (both true and false parts are mandatory).',
          'An `else` attaches to the nearest `if` at the SAME indentation level.',
        ],
        examAppearance: 'Leap year logic, triangle validity, nested if vs elif ladder output tracing, and dangling-else indentation traps.',
      },
    ],
    detailedExamples: [
      {
        level: 'Basic',
        title: 'Even or Odd Check',
        code: 'num = 17\nif num % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")',
        output: 'Odd',
        stepByStep: ['17 % 2 is 1, which != 0, so else branch runs.'],
      },
      {
        level: 'Intermediate',
        title: 'Ternary Expression',
        code: 'a, b = 12, 20\nmax_val = a if a > b else b\nprint("Max:", max_val)',
        output: 'Max: 20',
        stepByStep: ['a > b is False, so ternary evaluates to b (20).'],
      },
      {
        level: 'Tricky',
        title: 'Sequential `if` vs `elif` Trap',
        code: 'x = 15\nif x > 5:\n    print("A", end=" ")\nif x > 10:\n    print("B", end=" ")\nelif x > 12:\n    print("C")',
        output: 'A B ',
        stepByStep: [
          'First `if x > 5` is independent and True -> prints "A ".',
          'Second `if x > 10` is True -> prints "B " and skips its paired `elif x > 12`.',
        ],
      },
      {
        level: 'Exam-oriented',
        title: 'Leap Year Logic',
        code: 'year = 2000\nif (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0):\n    print("Leap")\nelse:\n    print("Not Leap")',
        output: 'Leap',
        stepByStep: [
          '2000 % 100 != 0 is False, so first group is False.',
          '2000 % 400 == 0 is True, so `or` evaluates to True -> prints "Leap".',
        ],
      },
    ],
    shortNotes: {
      definitions: [
        { term: 'Branching', def: 'Choosing one execution path among alternatives based on boolean conditions.' },
        { term: 'Truthiness', def: 'Implicit boolean interpretation of any object in an `if` condition.' },
      ],
      syntax: [
        { label: 'Ladder', code: 'if c1:\n    ...\nelif c2:\n    ...\nelse:\n    ...' },
        { label: 'Ternary', code: 'val = true_expr if cond else false_expr' },
      ],
      rules: [
        'Only ONE branch of an if-elif-else chain executes.',
        'else has NO condition; it must appear last.',
        'Nested if must be indented further inside the parent block.',
      ],
      keyDifferences: [
        'Multiple `if`s: every True condition runs. `if-elif`: stops at first True condition.',
      ],
      commonMethods: [],
      importantExamples: [
        { title: 'Truthiness check', code: 'if items: print("Non-empty")', note: 'Preferred over len(items) > 0' },
      ],
      frequentlyTested: ['if vs elif difference', 'Nested indentation matching', 'Truthiness of 0, "", []', 'Leap year condition'],
      commonErrors: ['Writing else if instead of elif', 'Using = instead of == in if', 'Forgetting colon :'],
      quickRevision: [
        'elif = else if in Python.',
        'Condition does not require parentheses in Python.',
        'Empty block requires `pass` to avoid IndentationError.',
      ],
    },
    importantPoints: {
      frequentlyTested: ['Nested if-else tracing', 'Difference between multiple if and if-elif-else', 'Ternary syntax'],
      pythonRules: ['A suite after `if cond:` cannot be empty; use `pass` as placeholder.'],
      trickyBehavior: ['`if x == 1 or 2:` is ALWAYS True because it parses as `(x == 1) or (2)` and 2 is truthy!'],
      mcqTraps: ['Writing `if a == 1 or 2:` expecting `(a == 1 or a == 2)`.'],
      importantSyntax: ['res = "Yes" if ok else "No"'],
      similarDifferences: ['if-if vs if-elif', 'nested if vs logical `and`'],
      misconceptions: ['Thinking parentheses are required around if conditions.'],
      optionalAdditional: ['Structural pattern matching (`match`/`case`, Python 3.10+) acts like switch-case, beyond first-year core syllabus.'],
    },
    comparisons: [
      {
        title: 'Multiple `if` Statements versus `if-elif-else`',
        leftLabel: 'Multiple `if` Statements',
        rightLabel: '`if-elif-else` Ladder',
        rows: [
          { aspect: 'Evaluation', left: 'Tests EVERY condition independently', right: 'Stops as soon as ONE condition is True' },
          { aspect: 'Blocks executed', left: 'Zero, one, or many', right: 'At most one (or exactly one with else)' },
          { aspect: 'Use case', left: 'Independent checks', right: 'Mutually exclusive choices' },
        ],
        exampleCode: 'n = 10\nif n > 0: print("pos")\nelif n > 5: print(">5")  # skipped!',
        explanation: 'Because n > 0 matched first, elif n > 5 is never tested.',
      },
    ],
    quickRevisionBullets: [
      'Use `elif`, never `else if`.',
      'Watch out for `if x == 1 or 2:` bug — write `if x == 1 or x == 2:` or `if x in (1, 2):`.',
      'if-elif stops at the first truthy condition.',
    ],
  },
  {
    id: 6,
    title: 'Loops',
    slug: 'loops',
    initialProgress: 86,
    priority: 'Normal',
    topics: ['loops'],
    summary:
      'Master definite iteration (`for` + `range()`), indefinite iteration (`while`), counters, accumulators, `loop-else`, and avoiding infinite or off-by-one loops.',
    estimatedMinutes: 50,
    concepts: [
      {
        title: 'for Loops, range(), and while Loops',
        meaning:
          'Loops repeat a block of code multiple times. `for` iterates over each item of a sequence/iterable; `while` repeats as long as a condition remains truthy.',
        whyUsed:
          'Automates repetitive tasks such as summing N numbers, scanning characters, validating user input, and computing factorials.',
        howItWorks:
          '`for x in seq:` requests an iterator from `seq` and assigns each element to `x` one by one. `while cond:` re-evaluates `cond` before every iteration.',
        syntax: 'for var in range(start, stop, step):\n    body\n\nwhile condition:\n    body',
        syntaxAnatomy: [
          { part: 'range(stop)', role: 'Generates integers 0, 1, ..., stop-1 (stop is EXCLUDED).' },
          { part: 'range(start, stop, step)', role: 'Generates from start up to (before) stop, incrementing by step (step != 0).' },
          { part: 'while condition:', role: 'Condition-controlled loop; loop variable must update inside body to terminate.' },
        ],
        simpleExample: {
          code: 'total = 0\nfor i in range(1, 6):\n    total += i\nprint("Sum:", total)',
          output: 'Sum: 15',
          explanation: 'range(1, 6) produces 1, 2, 3, 4, 5. Accumulator total sums them to 15.',
        },
        realExample: {
          title: 'Reversing Digits of an Integer using while',
          code: 'n = 1234\nrev = 0\nwhile n > 0:\n    rev = rev * 10 + (n % 10)\n    n //= 10\nprint("Reversed:", rev)',
          output: 'Reversed: 4321',
          explanation: 'Extracts last digit with n % 10, shifts rev left by * 10, and drops last digit with n //= 10.',
        },
        commonMistakes: [
          {
            mistake: 'Assuming range(1, 5) includes 5',
            whyWrong: 'Stop value in range() is exclusive: range(1, 5) yields 1, 2, 3, 4.',
            fix: 'Use range(1, 6) to include 5.',
          },
          {
            mistake: 'Forgetting to update the loop variable in `while`',
            whyWrong: 'Creates an infinite loop.',
            fix: 'Ensure the variable in the while condition progresses toward termination.',
          },
        ],
        rulesAndExceptions: [
          'range(5, 1) produces an EMPTY sequence (default step is +1, and 5 >= 1). Use range(5, 1, -1) to count down.',
          'Loop `else` block executes ONLY if the loop finished normally (i.e. NOT terminated by `break`).',
          'Reassigning the `for` loop variable inside the body does NOT alter the sequence or skip the next iteration.',
        ],
        examAppearance: 'Tracing range() sequences, digit-extraction while loops, factorial/prime/Fibonacci, and for-else behavior.',
      },
    ],
    detailedExamples: [
      {
        level: 'Basic',
        title: 'Counting Down with Negative Step',
        code: 'for i in range(10, 0, -3):\n    print(i, end=" ")',
        output: '10 7 4 1 ',
        stepByStep: ['Starts at 10, subtracts 3 each step while > 0: 10, 7, 4, 1. Next would be -2 (stops).'],
      },
      {
        level: 'Intermediate',
        title: 'Factorial with Accumulator',
        code: 'n = 5\nfact = 1\nfor i in range(1, n + 1):\n    fact *= i\nprint(fact)',
        output: '120',
        stepByStep: ['fact = 1 * 1 * 2 * 3 * 4 * 5 = 120.'],
      },
      {
        level: 'Tricky',
        title: 'Modifying Loop Variable Inside `for` Loop',
        code: 'for i in range(4):\n    i = i + 10\n    print(i, end=" ")',
        output: '10 11 12 13 ',
        stepByStep: [
          'Each iteration fetches the NEXT item from range(4) (0, 1, 2, 3) and rebinds i.',
          'Adding 10 only affects the local print in that iteration.',
        ],
      },
      {
        level: 'Exam-oriented',
        title: 'while-else Prime Check',
        code: 'n = 7\ni = 2\nwhile i * i <= n:\n    if n % i == 0:\n        print("Composite")\n        break\n    i += 1\nelse:\n    print("Prime")',
        output: 'Prime',
        stepByStep: [
          'i=2: 4 <= 7, 7%2 != 0 -> i=3.',
          'i=3: 9 <= 7 is False -> loop terminates naturally without break.',
          'Because no break occurred, `else` executes and prints "Prime".',
        ],
      },
    ],
    shortNotes: {
      definitions: [
        { term: 'Counter', def: 'Variable tracking how many times an event or iteration occurred.' },
        { term: 'Accumulator', def: 'Variable initialized (e.g., total=0 or prod=1) and updated across iterations.' },
        { term: 'Sentinel Value', def: 'Special input value (e.g., -1 or "quit") used to stop a while loop.' },
      ],
      syntax: [
        { label: 'for + range', code: 'for i in range(start, stop, step):' },
        { label: 'while', code: 'while cond:\n    ...\n    update' },
        { label: 'loop-else', code: 'for x in seq:\n    if found: break\nelse:\n    print("Not found")' },
      ],
      rules: [
        'range() only accepts integer arguments (floats raise TypeError) and step cannot be 0 (ValueError).',
        'range(0) or range(5, 2) runs 0 times (no error).',
        'After `for i in range(5):`, `i` still exists and holds the last value `4`.',
      ],
      keyDifferences: [
        'for: definite iteration over known sequence/range. while: indefinite iteration until condition becomes False.',
      ],
      commonMethods: [],
      importantExamples: [
        { title: 'Sum of digits', code: 's = 0\nwhile n > 0:\n    s += n % 10\n    n //= 10', note: 'Classic exam algorithm' },
      ],
      frequentlyTested: ['range(start, stop, step) outputs', 'for-else / while-else', 'Post-loop value of i', 'Off-by-one errors'],
      commonErrors: ['Infinite while loop', 'range(5, 0) forgetting step=-1', 'ZeroDivisionError / step=0 in range'],
      quickRevision: [
        'stop in range(start, stop) is ALWAYS excluded.',
        'else on a loop runs ONLY when loop finishes without `break`.',
        'Infinite loop: `while True:` with an internal `break`.',
      ],
    },
    importantPoints: {
      frequentlyTested: ['range() edge cases', 'loop-else execution', 'Digit extraction & reversal with while'],
      pythonRules: ['`range()` is lazy (memory-efficient range object, not a list in Python 3).'],
      trickyBehavior: ['Loop variable `i` remains in scope after the loop finishes!'],
      mcqTraps: ['Thinking `else` on a loop runs when the loop breaks or never runs.', 'Thinking `range(1.5, 5)` works.'],
      importantSyntax: ['for i in range(n - 1, -1, -1):  # reverse indices'],
      similarDifferences: ['for vs while'],
      misconceptions: ['Modifying `i` inside `for i in range(5):` changes the number of iterations (it does NOT).'],
      optionalAdditional: ['`list(range(5))` materializes a range into a list `[0, 1, 2, 3, 4]`.'],
    },
    comparisons: [
      {
        title: 'for Loop versus while Loop',
        leftLabel: 'for Loop',
        rightLabel: 'while Loop',
        rows: [
          { aspect: 'Best used when', left: 'Number of iterations or sequence is known', right: 'Iterations depend on a dynamic runtime condition' },
          { aspect: 'Initialization & step', left: 'Handled automatically by iterator/range', right: 'Must be initialized before and updated inside manually' },
          { aspect: 'Infinite loop risk', left: 'Rare (only with infinite iterators)', right: 'Common if update statement is forgotten or wrong' },
        ],
        exampleCode: 'for i in range(3): print(i)\n\ni = 0\nwhile i < 3:\n    print(i)\n    i += 1',
        explanation: 'Both print 0, 1, 2, but `for` manages the counter automatically.',
      },
    ],
    quickRevisionBullets: [
      'range(start, stop, step) excludes stop; step cannot be 0.',
      'while requires manual initialization and update.',
      'loop-else executes only when NO break occurs.',
    ],
  },
  {
    id: 7,
    title: 'String Methods',
    slug: 'string-methods',
    initialProgress: 72,
    priority: 'Medium',
    topics: ['string_methods'],
    summary:
      'Master string immutability, indexing, slicing, and built-in string methods for casing, searching, validation, stripping, splitting, and replacement.',
    estimatedMinutes: 50,
    concepts: [
      {
        title: 'String Indexing, Slicing & Immutability',
        meaning:
          'A Python string (`str`) is an ordered, IMMUTABLE sequence of Unicode characters. Individual characters can be accessed via 0-based positive or negative indices.',
        whyUsed:
          'Text processing, validation, parsing user input, formatting output, and NLP/AI preprocessing all depend on string slicing and methods.',
        howItWorks:
          'Because strings are immutable, NO string method modifies the original string in place — every method returns a brand-new string (or boolean/int/list).',
        syntax: 's[start:stop:step]\ns.method(args)',
        syntaxAnatomy: [
          { part: 's[i]', role: 'Positive index 0..len(s)-1 or negative index -1..-len(s).' },
          { part: 's[start:stop:step]', role: 'Extracts substring from start up to stop-1. Out-of-range slices never raise IndexError!' },
          { part: 's[::-1]', role: 'Idiomatic string reversal using step -1.' },
        ],
        simpleExample: {
          code: 's = "Python"\nprint(s[0], s[-1], s[1:4], s[::-1])',
          output: 'P n yth nohtyP',
          explanation: 's[1:4] takes indices 1,2,3 ("yth"); s[::-1] reverses the entire string.',
        },
        realExample: {
          title: 'Cleaning & Validating User Input',
          code: 'raw = "  pyThon_301  "\nclean = raw.strip().lower().replace("_", "-")\nprint(clean, raw)',
          output: 'python-301   pyThon_301  ',
          explanation: 'Method chaining creates new strings; original `raw` stays unchanged.',
        },
        commonMistakes: [
          {
            mistake: 's[0] = "J"',
            whyWrong: 'Strings are immutable; item assignment raises TypeError.',
            fix: 's = "J" + s[1:]',
          },
          {
            mistake: 'Calling s.upper() without assigning the return value',
            whyWrong: 's remains unchanged because upper() returns a new string.',
            fix: 's = s.upper()',
          },
        ],
        rulesAndExceptions: [
          'find(sub) returns -1 if not found; index(sub) raises ValueError if not found.',
          'strip() removes leading & trailing characters (default whitespace); it does NOT remove spaces in the middle.',
          'lstrip() and rstrip() strip only left or right ends; strip("abc") strips ANY character in the set {"a","b","c"} from both ends, not just the exact substring "abc"!',
        ],
        examAppearance: 'Output prediction on slicing, find vs index, strip("chars") trap, title() vs capitalize(), isdigit/isalpha/isalnum.',
      },
    ],
    detailedExamples: [
      {
        level: 'Basic',
        title: 'Case Conversion Methods',
        code: 's = "hello AI world"\nprint(s.upper())\nprint(s.capitalize())\nprint(s.title())',
        output: 'HELLO AI WORLD\nHello ai world\nHello Ai World',
        stepByStep: [
          'upper() uppercases all letters.',
          'capitalize() uppercases ONLY index 0 and lowercases the rest.',
          'title() capitalizes the first letter of every word.',
        ],
      },
      {
        level: 'Intermediate',
        title: 'find() vs index() and count()',
        code: 's = "banana"\nprint(s.find("na"), s.find("z"), s.count("na"))',
        output: '2 -1 2',
        stepByStep: [
          'First "na" begins at index 2.',
          '"z" is absent -> find() returns -1 (no exception).',
          'Non-overlapping occurrences of "na": at indices 2..3 and 4..5 -> 2.',
        ],
      },
      {
        level: 'Tricky',
        title: 'strip(chars) Removes Character Set, Not Substring',
        code: 's = "abcbhello cba"\nprint(s.strip("abc"))',
        output: 'hello ',
        stepByStep: [
          'strip("abc") strips any leading or trailing char in {"a","b","c"}.',
          'From left: a, b, c, b are stripped -> stops at "h".',
          'From right: a, b, c are stripped -> stops at space " ".',
        ],
      },
      {
        level: 'Exam-oriented',
        title: 'Slicing Edge Cases & replace(old, new, count)',
        code: 's = "aaa bbb aaa"\nprint(s.replace("a", "x", 2))\nprint(s[20:30], s[4:1])',
        output: 'xxa bbb aaa\n ',
        stepByStep: [
          'replace("a", "x", 2) replaces only the first 2 occurrences -> "xxa bbb aaa".',
          'Out-of-bounds slice s[20:30] and reversed empty slice s[4:1] both return "" without error.',
        ],
      },
    ],
    shortNotes: {
      definitions: [
        { term: 'Immutability', def: 'Inability to change a string object in place after creation.' },
        { term: 'Slicing', def: 'Extracting a substring using [start:stop:step].' },
      ],
      syntax: [
        { label: 'Case', code: 'lower(), upper(), title(), capitalize(), swapcase()' },
        { label: 'Search', code: 'find(sub), rfind(sub), index(sub), count(sub), startswith(), endswith()' },
        { label: 'Clean/Edit', code: 'strip(), lstrip(), rstrip(), replace(old, new, count)' },
        { label: 'Check', code: 'isalpha(), isdigit(), isalnum(), isspace(), islower(), isupper()' },
      ],
      rules: [
        'All string methods return a NEW object; original string never mutates.',
        's[100] raises IndexError, but s[100:200] returns "".',
        '"".isdigit() is False (all validation methods return False for empty strings!).',
      ],
      keyDifferences: [
        'find() returns -1 on miss; index() raises ValueError.',
        'capitalize() affects only first char; title() affects every word.',
      ],
      commonMethods: [
        { name: 's.strip()', usage: 'Removes leading/trailing whitespace or specified chars' },
        { name: 's.find(sub)', usage: 'Lowest index of sub, or -1 if absent' },
        { name: 's.replace(a, b)', usage: 'Returns copy with all a replaced by b' },
        { name: 's.count(sub)', usage: 'Count of non-overlapping occurrences' },
      ],
      importantExamples: [
        { title: 'Non-overlapping count', code: '"aaaa".count("aa")  # 2', note: 'Does NOT overlap' },
      ],
      frequentlyTested: ['strip("xyz") behavior', 'find vs index', 's[::-1]', 'Non-overlapping count()', 'Method chaining without reassigning original'],
      commonErrors: ['TypeError from s[0] = "A"', 'ValueError from s.index("missing")', 'Forgetting strings are immutable'],
      quickRevision: [
        'Strings are immutable.',
        'Out-of-range slice is safe (""). Out-of-range index raises IndexError.',
        'isdigit()/isalpha() return False on "" or strings with spaces.',
      ],
    },
    importantPoints: {
      frequentlyTested: ['Immutability & return values', 'find() vs index()', 'Slicing with negative step'],
      pythonRules: ['When step is negative in s[start:stop:step], default start is -1 and default stop is before index 0.'],
      trickyBehavior: ['"123 4".isdigit() is False because of the space!'],
      mcqTraps: ['Thinking s.lower() modifies s directly.', 'Thinking "ababa".count("aba") is 2 (it is 1, non-overlapping!).'],
      importantSyntax: ['s.startswith(("http", "https"))  # tuple of prefixes works!'],
      similarDifferences: ['find() vs index()', 'capitalize() vs title()', 'strip() vs replace(" ", "")'],
      misconceptions: ['Thinking strip("abc") removes only the exact prefix/suffix "abc".'],
      optionalAdditional: ['f-strings `f"{val:.2f}"` are the cleanest modern formatting approach in Python 3.6+.'],
    },
    comparisons: [
      {
        title: 'find() versus index() on Strings',
        leftLabel: 's.find(sub)',
        rightLabel: 's.index(sub)',
        rows: [
          { aspect: 'When substring found', left: 'Returns lowest starting index', right: 'Returns lowest starting index' },
          { aspect: 'When NOT found', left: 'Returns -1', right: 'Raises ValueError' },
          { aspect: 'Optional args', left: 'find(sub, start, end)', right: 'index(sub, start, end)' },
        ],
        exampleCode: 's = "hello"\nprint(s.find("z"))   # -1\n# s.index("z") -> ValueError',
        explanation: 'Use find() when absence is normal; use index() when absence should be treated as an error.',
      },
    ],
    quickRevisionBullets: [
      'Strings are immutable; methods always return a new string.',
      'find() -> -1 on miss; index() -> ValueError.',
      'count() counts non-overlapping substrings.',
      '"".isalpha() is False.',
    ],
  },
  {
    id: 8,
    title: 'Nested Loops & Loop Control Statements',
    slug: 'nested-loops-and-loop-control',
    initialProgress: 82,
    priority: 'Normal',
    topics: ['nested_loops', 'loops'],
    summary:
      'Master nested loop execution flow, 2D pattern printing, inner-vs-outer iteration counts, and break, continue, and pass statements.',
    estimatedMinutes: 55,
    concepts: [
      {
        title: 'Nested Loops & Pattern Execution',
        meaning:
          'A nested loop is a loop placed inside the body of another loop. For every single iteration of the outer loop, the inner loop runs completely from start to finish.',
        whyUsed:
          'Used for pattern generation, multiplication tables, 2D matrices, finding pairs/duplicates, and sorting algorithms.',
        howItWorks:
          'If the outer loop runs M times and the inner loop runs N times, the inner body executes M * N times.',
        syntax: 'for i in range(rows):\n    for j in range(cols):\n        # inner body\n    print()  # newline after each row',
        syntaxAnatomy: [
          { part: 'Outer loop (i)', role: 'Controls rows or primary index.' },
          { part: 'Inner loop (j)', role: 'Controls columns/elements within the current row; resets on each new i.' },
          { part: 'print()', role: 'Placed outside inner loop (indented to outer loop) to move to next row.' },
        ],
        simpleExample: {
          code: 'for i in range(1, 4):\n    for j in range(1, i + 1):\n        print(j, end=" ")\n    print()',
          output: '1 \n1 2 \n1 2 3 ',
          explanation: 'Row i=1 prints 1; row i=2 prints 1 2; row i=3 prints 1 2 3.',
        },
        realExample: {
          title: 'Finding Pair with Target Sum',
          code: 'nums = [2, 7, 11, 15]\nfor i in range(len(nums)):\n    for j in range(i + 1, len(nums)):\n        if nums[i] + nums[j] == 9:\n            print(nums[i], nums[j])',
          output: '2 7',
          explanation: 'j starts at i + 1 so pairs are checked once without repeating (i, i).',
        },
        commonMistakes: [
          {
            mistake: 'Using the same loop variable `i` for both outer and inner loops',
            whyWrong: 'Inner loop overwrites `i`, causing confusing output or logic bugs.',
            fix: 'Use distinct names like `i` and `j` (or `row` and `col`).',
          },
          {
            mistake: 'Placing print() inside inner loop without end=""',
            whyWrong: 'Each item prints on a separate line instead of forming rows.',
            fix: 'Use end=" " inside inner loop and bare print() after inner loop.',
          },
        ],
        rulesAndExceptions: [
          '`break` exits ONLY the innermost enclosing loop, NOT all outer loops.',
          '`continue` skips the rest of the current iteration and jumps to the loop header (for `while`, be careful not to skip the counter increment!).',
          '`pass` is a null no-op placeholder; code after `pass` in the same iteration STILL runs.',
        ],
        examAppearance: 'Star/number pyramid patterns, tracing `break`/`continue` in nested loops, and counting total inner iterations.',
      },
    ],
    detailedExamples: [
      {
        level: 'Basic',
        title: 'Right Triangle Star Pattern',
        code: 'for i in range(1, 5):\n    print("*" * i)',
        output: '*\n**\n***\n****',
        stepByStep: ['String repetition "*" * i prints 1, 2, 3, 4 stars across 4 lines.'],
      },
      {
        level: 'Intermediate',
        title: 'break vs continue in a Single Loop',
        code: 'for i in range(1, 7):\n    if i == 3:\n        continue\n    if i == 5:\n        break\n    print(i, end=" ")',
        output: '1 2 4 ',
        stepByStep: ['1, 2 print; i=3 skips print; 4 prints; i=5 breaks loop completely.'],
      },
      {
        level: 'Tricky',
        title: 'break Inside Nested Loop Only Exits Inner Loop',
        code: 'for i in range(1, 4):\n    for j in range(1, 4):\n        if j == 2:\n            break\n        print(f"({i},{j})", end=" ")',
        output: '(1,1) (2,1) (3,1) ',
        stepByStep: ['For each i (1,2,3), j=1 prints, then j=2 breaks ONLY the inner loop. Outer loop continues!'],
      },
      {
        level: 'Exam-oriented',
        title: 'pass Does Not Skip Remaining Statements',
        code: 'for i in range(3):\n    if i == 1:\n        pass\n    print(i, end=" ")',
        output: '0 1 2 ',
        stepByStep: ['At i==1, pass does nothing and execution falls through to print(i), printing 1.'],
      },
    ],
    shortNotes: {
      definitions: [
        { term: 'break', def: 'Immediately terminates the innermost enclosing loop.' },
        { term: 'continue', def: 'Skips remaining body of current iteration and starts the next iteration.' },
        { term: 'pass', def: 'Null statement (does nothing); satisfies syntax when a block is empty.' },
      ],
      syntax: [
        { label: 'Nested', code: 'for i in range(m):\n    for j in range(n):\n        ...' },
      ],
      rules: [
        'Total iterations = outer_count * inner_count (for independent bounds).',
        'break skips the loop\'s `else` clause; continue does NOT.',
        'In a `while` loop, put `i += 1` BEFORE `continue` to prevent infinite loops!',
      ],
      keyDifferences: [
        'break exits loop; continue skips current iteration; pass does nothing.',
      ],
      commonMethods: [],
      importantExamples: [
        { title: 'while + continue trap', code: 'i = 0\nwhile i < 5:\n    i += 1\n    if i == 3: continue\n    print(i)', note: 'Increment before continue!' },
      ],
      frequentlyTested: ['break vs continue vs pass', 'break in nested loops', 'Triangle/number patterns', 'loop-else with break'],
      commonErrors: ['Infinite loop when continue skips i += 1 in while loop', 'Expecting break to exit outer loop'],
      quickRevision: [
        'break -> exit innermost loop (skips else).',
        'continue -> jump to next iteration.',
        'pass -> placeholder, execution continues normally.',
      ],
    },
    importantPoints: {
      frequentlyTested: ['Exact output of nested loop with break/continue', 'Pattern printing logic'],
      pythonRules: ['break and continue are syntax errors if used outside a loop.'],
      trickyBehavior: ['`for ... else`: `continue` lets `else` run at the end; `break` suppresses `else`.'],
      mcqTraps: ['Confusing `pass` with `continue`.'],
      importantSyntax: ['for i in range(1, n+1): print(" "*(n-i) + "*"*(2*i-1))'],
      similarDifferences: ['break vs continue', 'continue vs pass'],
      misconceptions: ['Thinking `break` exits all nested loops at once.'],
      optionalAdditional: ['To break multiple nested loops cleanly in Python, wrap them in a function and `return`, or use a boolean flag.'],
    },
    comparisons: [
      {
        title: 'break versus continue versus pass',
        leftLabel: 'break',
        rightLabel: 'continue / pass',
        rows: [
          { aspect: 'Effect on loop', left: 'Terminates innermost loop immediately', right: 'continue: next iteration | pass: no effect at all' },
          { aspect: 'Lines after it in body', left: 'Not executed', right: 'continue: skipped | pass: STILL executed' },
          { aspect: 'Loop `else` runs?', left: 'No', right: 'Yes (if loop completes)' },
        ],
        exampleCode: 'for x in [1, 2, 3]:\n    if x == 2: pass\n    print(x)  # prints 1 2 3',
        explanation: 'pass does nothing; replace pass with continue to skip printing 2, or break to stop after 1.',
      },
    ],
    quickRevisionBullets: [
      'Inner loop completes all iterations for each outer iteration.',
      'break exits only the innermost loop and skips loop-else.',
      'continue jumps to next iteration; pass is a no-op.',
    ],
  },
];
