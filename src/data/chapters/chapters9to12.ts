import type { ChapterContent } from '../../types/syllabus';

export const CHAPTERS_9_TO_12: ChapterContent[] = [
  {
    id: 9,
    title: 'Comparing Strings & Naming Variables',
    slug: 'comparing-strings-and-naming-variables',
    initialProgress: 100,
    priority: 'Normal',
    topics: ['string_comparison', 'variables'],
    summary:
      'Understand lexicographical string comparison via Unicode code points (ord/chr), == vs is with strings, identifier rules, keywords, and PEP 8 naming conventions.',
    estimatedMinutes: 35,
    concepts: [
      {
        title: 'Lexicographical String Comparison & ord() / chr()',
        meaning:
          'Python compares strings character by character from left to right using each character\'s Unicode code point (ASCII values for English letters/digits).',
        whyUsed:
          'Used in sorting names alphabetically, validating passwords/prefixes, and comparing user input case-insensitively.',
        howItWorks:
          'At the first index where two strings differ, the one with the smaller `ord(char)` is smaller. If one string is a prefix of the other, the shorter string is smaller.',
        syntax: 'ord("A")  # 65\nchr(65)   # "A"\n"apple" < "banana"  # True',
        syntaxAnatomy: [
          { part: 'ord(c)', role: 'Returns integer Unicode code point of a single character c.' },
          { part: 'chr(n)', role: 'Returns the character corresponding to integer code point n.' },
          { part: 'ASCII landmarks', role: "'0'-'9': 48-57, 'A'-'Z': 65-90, 'a'-'z': 97-122." },
        ],
        simpleExample: {
          code: 'print("Z" < "a", "10" < "2", "cat" < "cater")',
          output: 'True True True',
          explanation: 'ord("Z")=90 < ord("a")=97; ord("1")=49 < ord("2")=50; shorter prefix "cat" < "cater".',
        },
        realExample: {
          title: 'Case-Insensitive Login Check',
          code: 'stored = "Admin"\nentered = "admin"\nprint(stored == entered, stored.lower() == entered.lower())',
          output: 'False True',
          explanation: 'Direct comparison is case-sensitive; normalize case before comparing.',
        },
        commonMistakes: [
          {
            mistake: 'Thinking "100" < "20" is False',
            whyWrong: 'Strings compare character-by-character ("1" < "2"), NOT numerically!',
            fix: 'Convert to int() before numeric comparison.',
          },
          {
            mistake: 'Using `is` to compare user strings',
            whyWrong: '`is` checks object identity, not text equality; two equal strings created dynamically can have different identities.',
            fix: 'Always use `==` for string value comparison.',
          },
        ],
        rulesAndExceptions: [
          'Identifier rules: may contain A-Z, a-z, 0-9, and _; MUST start with a letter or _; NO spaces or symbols ($ , - , @); CANNOT be a Python keyword.',
          'PEP 8 conventions: snake_case for variables/functions, UPPER_SNAKE_CASE for constants, avoid shadowing built-ins like `list`, `str`, `sum`.',
        ],
        examAppearance: 'Comparing "Zebra" vs "apple", "10" vs "2", valid/invalid identifier MCQs, and ord/chr conversions.',
      },
    ],
    detailedExamples: [
      {
        level: 'Basic',
        title: 'ord() and chr() Shift',
        code: 'print(ord("A"), chr(ord("A") + 2))',
        output: '65 C',
        stepByStep: ['ord("A") is 65; 65 + 2 = 67; chr(67) is "C".'],
      },
      {
        level: 'Intermediate',
        title: 'Uppercase vs Lowercase Order',
        code: 'words = ["banana", "Apple", "cherry"]\nprint(sorted(words))',
        output: "['Apple', 'banana', 'cherry']",
        stepByStep: ['"A" (65) comes before "b" (98) and "c" (99), so "Apple" sorts first!'],
      },
      {
        level: 'Tricky',
        title: 'Numeric Strings vs Numbers',
        code: 'print("9" > "100", 9 > 100)',
        output: 'True False',
        stepByStep: ['"9" (57) > "1" (49) lexicographically -> True, whereas 9 > 100 numerically -> False.'],
      },
      {
        level: 'Exam-oriented',
        title: 'Identifier Validity Check',
        code: '_total_1 = 50\nprint(_total_1)',
        output: '50',
        stepByStep: ['Identifiers can start with `_` and include digits after the first character.'],
      },
    ],
    shortNotes: {
      definitions: [
        { term: 'Lexicographical Order', def: 'Dictionary-like comparison using Unicode code points.' },
        { term: 'Identifier', def: 'User-defined name given to a variable, function, or class.' },
        { term: 'Keyword', def: 'Reserved word with special syntactic meaning (e.g., if, def, class, True).' },
      ],
      syntax: [
        { label: 'Code point', code: 'ord("a")  # 97; chr(97)  # "a"' },
        { label: 'Identifier', code: '[A-Za-z_][A-Za-z0-9_]*' },
      ],
      rules: [
        '"0"-"9" (48-57) < "A"-"Z" (65-90) < "a"-"z" (97-122).',
        'Spaces (32) are smaller than letters and digits.',
        'Keywords are case-sensitive (`For` is legal as a variable, `for` is not — though avoid `For`!).',
      ],
      keyDifferences: [
        '== compares string content; `is` compares memory identity.',
      ],
      commonMethods: [
        { name: 'ord(ch)', usage: 'Char to integer code point' },
        { name: 'chr(code)', usage: 'Integer code point to char' },
        { name: 's.isidentifier()', usage: 'Returns True if string is a valid identifier syntax' },
      ],
      importantExamples: [
        { title: 'Invalid identifiers', code: '2var, my-var, class, user name', note: 'Start with digit, hyphen, keyword, or space' },
      ],
      frequentlyTested: ['ord("A")=65, ord("a")=97, ord("0")=48', '"10" < "2" is True', 'Valid vs invalid variable names'],
      commonErrors: ['Shadowing built-ins like `str = "hi"` then calling str(5)', 'Using `is` instead of `==`'],
      quickRevision: [
        'Uppercase letters come BEFORE lowercase letters in ASCII/Unicode.',
        'Digit characters come BEFORE uppercase letters.',
        'Shorter prefix string is smaller: "hi" < "high".',
      ],
    },
    importantPoints: {
      frequentlyTested: ['ASCII ranges 48, 65, 97', 'String vs numeric comparison', 'Identifier rules'],
      pythonRules: ['`keyword.kwlist` contains all reserved Python keywords.'],
      trickyBehavior: ['String interning may make small literal strings share identity (`"abc" is "abc"`), but NEVER rely on `is` for string comparison!'],
      mcqTraps: ['Thinking "apple" < "Banana" is True ("B" is 66 < "a" 97 -> False!).'],
      importantSyntax: ['"9" > "10"  # True'],
      similarDifferences: ['== vs is for strings', 'Identifier vs Keyword'],
      misconceptions: ['Thinking `_` cannot be the first character of a variable name (it CAN!).'],
      optionalAdditional: ['PEP 8 recommends `snake_case` for variables/functions and `CapWords` for classes.'],
    },
    comparisons: [
      {
        title: 'Identifier vs Keyword',
        leftLabel: 'Identifier',
        rightLabel: 'Keyword',
        rows: [
          { aspect: 'Definition', left: 'User-chosen name for variables/functions', right: 'Predefined reserved word in Python grammar' },
          { aspect: 'Customizable?', left: 'Yes, within naming rules', right: 'No, fixed by language' },
          { aspect: 'Examples', left: 'score, _count, student1', right: 'if, elif, def, return, True, None' },
        ],
        exampleCode: 'total_marks = 95  # valid identifier\n# return = 95     # SyntaxError (keyword)',
        explanation: 'Keywords cannot be used as identifiers.',
      },
    ],
    quickRevisionBullets: [
      'ASCII: "0"=48, "A"=65, "a"=97 (difference between upper and lower is 32).',
      'String comparison compares characters left-to-right by code point.',
      'Identifiers start with letter or _, never a digit or keyword.',
    ],
  },
  {
    id: 10,
    title: 'Lists',
    slug: 'lists',
    initialProgress: 91,
    priority: 'Normal',
    topics: ['lists'],
    summary:
      'Master ordered, mutable sequences: creation, heterogeneous elements, positive/negative indexing, slicing, slice assignment, aliasing vs shallow copy, and membership.',
    estimatedMinutes: 50,
    concepts: [
      {
        title: 'List Creation, Indexing, Slicing & Mutability',
        meaning:
          'A Python `list` is an ordered, mutable, dynamically sized collection enclosed in square brackets `[]` that can store elements of any type (including duplicates and other lists).',
        whyUsed:
          'Lists are the workhorse data structure for storing sequences of items whose contents or length may change during program execution.',
        howItWorks:
          'Internally, a CPython list is a dynamic array of object references (pointers). Assigning `b = a` copies the reference (aliasing), NOT the list elements!',
        syntax: 'nums = [10, 20, 30]\nnums[0] = 99\nsub = nums[1:3]',
        syntaxAnatomy: [
          { part: '[...]', role: 'Square brackets create a list literal.' },
          { part: 'nums[i] = val', role: 'In-place mutation works on lists (unlike strings/tuples).' },
          { part: 'nums[start:stop:step]', role: 'Creates a NEW shallow-copied sublist.' },
        ],
        simpleExample: {
          code: 'a = [10, 20, 30, 40]\na[1] = 99\nprint(a, a[-2:])',
          output: '[10, 99, 30, 40] [30, 40]',
          explanation: 'a[1] mutates in place; a[-2:] returns a new slice with the last 2 elements.',
        },
        realExample: {
          title: 'Aliasing vs Copying Pitfall',
          code: 'a = [1, 2, 3]\nb = a        # alias\nc = a[:]     # shallow copy\nb[0] = 99\nprint(a, b, c)',
          output: '[99, 2, 3] [99, 2, 3] [1, 2, 3]',
          explanation: 'Changing b mutates a because both point to the same list; c is a separate copy.',
        },
        commonMistakes: [
          {
            mistake: 'Creating independent rows via `grid = [[0] * 3] * 3`',
            whyWrong: 'All 3 inner references point to the SAME inner list object!',
            fix: 'Use `[[0] * 3 for _ in range(3)]`.',
          },
          {
            mistake: 'Confusing `a[1:2] = [8, 9]` with `a[1] = [8, 9]`',
            whyWrong: 'Index assignment replaces one slot with a nested list; slice assignment splices elements directly.',
            fix: 'Understand slice vs index assignment.',
          },
        ],
        rulesAndExceptions: [
          '`list1 + list2` creates a new concatenated list; `list1 += list2` mutates list1 in place.',
          '`del a[i]` removes by index; `del a[1:3]` removes a slice.',
          'Empty list is `[]` or `list()`.',
        ],
        examAppearance: 'Aliasing output questions (`b = a`), negative slicing, nested list indexing `m[1][2]`, and `[0]*3` nested trap.',
      },
    ],
    detailedExamples: [
      {
        level: 'Basic',
        title: 'Indexing and Reversing a List',
        code: 'nums = [5, 10, 15, 20]\nprint(nums[1], nums[-1], nums[::-1])',
        output: '10 20 [20, 15, 10, 5]',
        stepByStep: ['nums[1]=10, nums[-1]=20, nums[::-1] creates reversed copy.'],
      },
      {
        level: 'Intermediate',
        title: 'Nested 2D List Access',
        code: 'mat = [[1, 2], [3, 4], [5, 6]]\nmat[1][0] = 30\nprint(mat)',
        output: '[[1, 2], [30, 4], [5, 6]]',
        stepByStep: ['mat[1] is [3, 4]; index [0] changes 3 to 30.'],
      },
      {
        level: 'Tricky',
        title: 'List Multiplication Aliasing Trap',
        code: 'm = [[0] * 2] * 2\nm[0][0] = 7\nprint(m)',
        output: '[[7, 0], [7, 0]]',
        stepByStep: ['`[[0]*2]*2` repeats the reference to the SAME inner list, so editing row 0 also edits row 1!'],
      },
      {
        level: 'Exam-oriented',
        title: 'Slice Assignment Resizes List',
        code: 'a = [1, 2, 3, 4]\na[1:3] = [20, 30, 40]\nprint(a)',
        output: '[1, 20, 30, 40, 4]',
        stepByStep: ['Indices 1 and 2 ([2, 3]) are replaced by 3 elements [20, 30, 40].'],
      },
    ],
    shortNotes: {
      definitions: [
        { term: 'List', def: 'Ordered, mutable, heterogeneous, indexable sequence in [].' },
        { term: 'Aliasing', def: 'Two variables referencing the exact same mutable object.' },
      ],
      syntax: [
        { label: 'Create', code: 'lst = [1, "a", 3.5]' },
        { label: 'Shallow copy', code: 'copy_lst = lst[:]  # or lst.copy() or list(lst)' },
      ],
      rules: [
        'Lists are mutable; assignment `b = a` does NOT copy.',
        'Slicing `a[:]` creates a new outer list (shallow copy).',
        '`in` checks element membership in O(n) time.',
      ],
      keyDifferences: [
        'b = a (alias, same id) vs b = a[:] (copy, new id).',
      ],
      commonMethods: [],
      importantExamples: [
        { title: 'Safe 2D list', code: 'g = [[0]*3 for _ in range(3)]', note: 'Independent rows' },
      ],
      frequentlyTested: ['Aliasing vs copying', 'Slice assignment', '[[0]*2]*2 trap', 'Negative indexing & slicing'],
      commonErrors: ['IndexError on out-of-range index', 'Unintended mutation via alias'],
      quickRevision: [
        'Lists use [] and are mutable.',
        'b = a shares memory; b = a[:] copies.',
        'del a[i] deletes element at index i.',
      ],
    },
    importantPoints: {
      frequentlyTested: ['Aliasing (`a = [1,2]; b = a`)', 'Nested list indexing', 'Slicing `[::]`'],
      pythonRules: ['A list itself cannot be a dictionary key or set element because lists are unhashable (mutable).'],
      trickyBehavior: ['`a = [1, 2]; a += [3]` mutates `a` in place (so aliases see `[1, 2, 3]`), whereas `a = a + [3]` creates a new list!'],
      mcqTraps: ['Confusing `a = a + [3]` with `a += [3]` when another variable aliases `a`.'],
      importantSyntax: ['a[1:3] = []  # deletes slice'],
      similarDifferences: ['Alias vs Shallow Copy', 'a += b vs a = a + b'],
      misconceptions: ['Thinking `b = a` creates an independent copy of list `a`.'],
      optionalAdditional: ['`copy.deepcopy()` is needed when copying nested lists independently.'],
    },
    comparisons: [
      {
        title: 'Aliasing (`b = a`) vs Shallow Copy (`b = a[:]`)',
        leftLabel: 'Aliasing (`b = a`)',
        rightLabel: 'Shallow Copy (`b = a[:]`)',
        rows: [
          { aspect: 'Memory identity', left: 'a is b is True', right: 'a is b is False' },
          { aspect: 'Top-level mutation', left: 'Mutating b changes a', right: 'Mutating b does NOT change a' },
          { aspect: 'Nested mutable items', left: 'Shared', right: 'Still shared (only outer list copied)' },
        ],
        exampleCode: 'a = [1, 2]\nb = a[:]\nb.append(3)\nprint(a, b)  # [1, 2] [1, 2, 3]',
        explanation: 'Slicing [:] creates a new outer list so appending to b leaves a untouched.',
      },
    ],
    quickRevisionBullets: [
      'Lists are ordered and mutable.',
      'b = a creates an alias; b = a[:] creates a shallow copy.',
      'Watch out for [[0]*n]*m sharing row references.',
    ],
  },
  {
    id: 11,
    title: 'Lists and Strings',
    slug: 'lists-and-strings',
    initialProgress: 72,
    priority: 'Medium',
    topics: ['lists_and_strings', 'lists', 'string_methods'],
    summary:
      'Connect strings and lists: split() vs split(" "), join(), list(str), mutability contrast, parsing lines of input, and word/character transformations.',
    estimatedMinutes: 45,
    concepts: [
      {
        title: 'Converting Between Strings and Lists: split(), join(), list()',
        meaning:
          'Strings and lists are both sequences (support indexing, slicing, `len()`, `in`, `for` iteration), and Python provides `split()`, `join()`, and `list()` to convert cleanly between them.',
        whyUsed:
          'Competitive/exam coding problems read space-separated numbers using `input().split()`, process words in sentences, or rebuild modified characters via `"".join(chars)`.',
        howItWorks:
          '`str.split(sep)` breaks a string into a list of substrings. `sep.join(iterable_of_strs)` stitches a sequence of strings back into a single string.',
        syntax: 'words = s.split()\nline = "-".join(words)\nchars = list(s)',
        syntaxAnatomy: [
          { part: 's.split()', role: 'No args: splits on ANY run of whitespace and strips leading/trailing whitespace!' },
          { part: 's.split(" ")', role: 'Explicit single space: splits on EVERY single space, preserving empty "" strings!' },
          { part: 'sep.join(lst)', role: 'Called on the SEPARATOR string, NOT on the list! All elements in lst MUST be str.' },
          { part: 'list(s)', role: 'Splits string into a list of individual 1-character strings.' },
        ],
        simpleExample: {
          code: 's = "AI  and   Python"\nprint(s.split())\nprint(s.split(" "))',
          output: "['AI', 'and', 'Python']\n['AI', '', 'and', '', '', 'Python']",
          explanation: 'split() collapses consecutive whitespace; split(" ") splits at every single space producing "".',
        },
        realExample: {
          title: 'Reversing Word Order in a Sentence',
          code: 'sentence = "learn python deeply"\nwords = sentence.split()\nrev = " ".join(words[::-1])\nprint(rev)',
          output: 'deeply python learn',
          explanation: 'split() extracts words into a list, [::-1] reverses the word list, and " ".join() rebuilds the sentence.',
        },
        commonMistakes: [
          {
            mistake: 'Calling `words.join(" ")`',
            whyWrong: 'Lists do not have a .join() method! Raises AttributeError.',
            fix: 'Call `" ".join(words)` on the separator string.',
          },
          {
            mistake: 'Calling `",".join([1, 2, 3])`',
            whyWrong: 'join() requires all elements to be `str`; integers raise TypeError.',
            fix: 'Convert items first: `",".join(str(x) for x in [1, 2, 3])` or `[str(x) for x in nums]`.',
          },
        ],
        rulesAndExceptions: [
          '`"".split()` returns `[]` (empty list), whereas `"".split(" ")` returns `[""]`!',
          '`str([1, 2])` produces `"[1, 2]"` (literal bracket string), NOT `"12"`.',
          'Because strings are immutable, converting `chars = list(s)`, mutating `chars[i]`, and using `"".join(chars)` is the standard way to edit characters.',
        ],
        examAppearance: 'Difference between split() and split(" "), TypeError in join([1,2]), reversing words vs reversing characters.',
      },
    ],
    detailedExamples: [
      {
        level: 'Basic',
        title: 'Splitting CSV Data & Joining',
        code: 'csv = "red,green,blue"\nitems = csv.split(",")\nprint(items)\nprint(" | ".join(items))',
        output: "['red', 'green', 'blue']\nred | green | blue",
        stepByStep: ['split(",") breaks at commas; " | ".join() joins with " | ".'],
      },
      {
        level: 'Intermediate',
        title: 'Editing a String via List Conversion',
        code: 's = "jython"\nchars = list(s)\nchars[0] = "P"\nprint("".join(chars))',
        output: 'Python',
        stepByStep: ['list("jython") -> ["j","y","t","h","o","n"]; mutate index 0; join with "".'],
      },
      {
        level: 'Tricky',
        title: 'Empty String split() vs split(" ")',
        code: 'print("".split(), "".split(" "))',
        output: "[] ['']",
        stepByStep: ['No-arg split() on empty/whitespace string returns []; explicit delimiter split(" ") returns [""].'],
      },
      {
        level: 'Exam-oriented',
        title: 'Parsing Space-Separated Integers',
        code: 'raw = "10 20 30"\nnums = [int(x) for x in raw.split()]\nprint(sum(nums))',
        output: '60',
        stepByStep: ['raw.split() -> ["10", "20", "30"]; converted to ints -> [10, 20, 30]; sum is 60.'],
      },
    ],
    shortNotes: {
      definitions: [
        { term: 'split()', def: 'String method returning a list of substrings.' },
        { term: 'join()', def: 'String method combining an iterable of strings into one string.' },
      ],
      syntax: [
        { label: 'Split', code: 's.split(sep=None, maxsplit=-1)' },
        { label: 'Join', code: 'sep.join(str_list)' },
        { label: 'Char list', code: 'list("abc")  # ["a", "b", "c"]' },
      ],
      rules: [
        'join() is a str method, NOT a list method.',
        'All items passed to join() must be strings.',
        'split() without args ignores leading/trailing/multiple whitespace.',
      ],
      keyDifferences: [
        's.split() vs s.split(" "): whitespace collapsing vs exact single-space splitting.',
        'Strings are immutable sequences of chars; Lists are mutable sequences of any objects.',
      ],
      commonMethods: [
        { name: 's.split()', usage: 'Splits string into list of words' },
        { name: 's.rsplit(sep, maxsplit)', usage: 'Splits starting from the right' },
        { name: 's.splitlines()', usage: 'Splits string at line breaks' },
        { name: 'sep.join(seq)', usage: 'Concatenates strings with sep between them' },
      ],
      importantExamples: [
        { title: 'Maxsplit', code: '"a:b:c".split(":", 1)  # ["a", "b:c"]', note: 'Limits number of splits' },
      ],
      frequentlyTested: ['split() vs split(" ")', 'join() syntax & TypeError on ints', '"".split() vs "".split(" ")'],
      commonErrors: ['list.join() AttributeError', '",".join([1,2]) TypeError'],
      quickRevision: [
        '" ".join(["a", "b"]) -> "a b".',
        'list("hi") -> ["h", "i"].',
        'Strings: immutable; Lists: mutable.',
      ],
    },
    importantPoints: {
      frequentlyTested: ['split() vs split(" ")', 'join() argument type requirement', 'Reversing word order'],
      pythonRules: ['`s.split(maxsplit=1)` splits at most once, producing at most 2 elements.'],
      trickyBehavior: ['`"  a  b  ".split()` -> `["a", "b"]`, whereas `"  a  b  ".split(" ")` -> `["", "", "a", "", "b", "", ""]`.'],
      mcqTraps: ['Writing `lst.join(",")` instead of `",".join(lst)`.', 'Assuming `str(["a", "b"])` returns `"ab"`.'],
      importantSyntax: ['" ".join(words)', 'list(map(int, input().split()))'],
      similarDifferences: ['split() vs split(" ")', 'List vs String sequence properties'],
      misconceptions: ['Thinking `split()` mutates the string in place.'],
      optionalAdditional: ['`s.partition(sep)` always returns a 3-tuple `(before, sep, after)`.'],
    },
    comparisons: [
      {
        title: 's.split() versus s.split(" ")',
        leftLabel: 's.split() (No arguments)',
        rightLabel: 's.split(" ") (Explicit space)',
        rows: [
          { aspect: 'Multiple spaces', left: 'Treats consecutive whitespace as ONE separator', right: 'Splits at every space, creating "" elements' },
          { aspect: 'Leading/trailing spaces', left: 'Ignored automatically', right: 'Produces "" at start/end' },
          { aspect: 'Tabs/newlines', left: 'Also splits on \\t and \\n', right: 'Splits ONLY on literal " "' },
          { aspect: 'On empty string ""', left: 'Returns []', right: 'Returns [""]' },
        ],
        exampleCode: 's = " a  b "\nprint(s.split())     # ["a", "b"]\nprint(s.split(" "))  # ["", "a", "", "b", ""]',
        explanation: 'Almost all word-splitting tasks should use s.split() without arguments.',
      },
    ],
    quickRevisionBullets: [
      's.split() collapses whitespace; s.split(" ") preserves empty tokens.',
      'sep.join(iterable) is called on the separator string and requires str items.',
      'list(s) creates a list of individual characters.',
    ],
  },
  {
    id: 12,
    title: 'Functions',
    slug: 'functions',
    initialProgress: 51,
    priority: 'High',
    topics: ['functions'],
    summary:
      'HIGH PRIORITY: Master def, parameters vs arguments, return vs print, default/keyword/*args/**kwargs, mutable default argument trap, LEGB scope (local vs global), and recursion.',
    estimatedMinutes: 65,
    concepts: [
      {
        title: 'Defining Functions, Parameters, Arguments & Return Values',
        meaning:
          'A function is a named, reusable block of code defined with `def` that performs a specific task, optionally accepts inputs (parameters), and returns a result with `return`.',
        whyUsed:
          'Eliminates code duplication (DRY principle), decomposes complex problems into modular pieces, and makes testing/debugging far easier.',
        howItWorks:
          'When `def f(x):` runs, Python creates a function object in memory (the body does NOT execute yet). When `f(5)` is called, a new local stack frame is created for `x = 5`, the body executes until `return` (or end of body, returning `None`), and the local frame is destroyed.',
        syntax: 'def func_name(param1, param2=default):\n    """Docstring"""\n    return result',
        syntaxAnatomy: [
          { part: 'def', role: 'Keyword that creates a function object.' },
          { part: 'param1, param2=default', role: 'Parameters listed in the function header; defaults must follow non-defaults.' },
          { part: 'return expr', role: 'Immediately exits the function and sends `expr` back to the caller (returns None if omitted).' },
        ],
        simpleExample: {
          code: 'def add(a, b=10):\n    return a + b\n\nprint(add(5), add(5, 3))',
          output: '15 8',
          explanation: 'add(5) uses default b=10 -> 15; add(5, 3) overrides b with 3 -> 8.',
        },
        realExample: {
          title: 'Returning Multiple Values via Tuple Packing',
          code: 'def min_max(nums):\n    return min(nums), max(nums)\n\nlo, hi = min_max([4, 9, 2, 7])\nprint(lo, hi)',
          output: '2 9',
          explanation: '`return a, b` packs both values into a tuple (2, 9), which the caller unpacks into lo and hi.',
        },
        commonMistakes: [
          {
            mistake: 'Using `print()` inside a function when caller expects `return`',
            whyWrong: 'The function prints to screen and returns `None`, causing TypeError if caller tries `result + 1`.',
            fix: 'Use `return value` inside computational functions.',
          },
          {
            mistake: 'Mutable default argument `def add_item(x, lst=[]):`',
            whyWrong: 'Default arguments are evaluated ONCE at `def` time, NOT on each call! The same list gets reused across calls.',
            fix: 'Use `lst=None` and `if lst is None: lst = []` inside the function.',
          },
          {
            mistake: 'Placing default parameter before non-default: `def f(a=1, b):`',
            whyWrong: 'Raises SyntaxError: non-default argument follows default argument.',
            fix: 'Put all required positional parameters first: `def f(b, a=1):`.',
          },
        ],
        rulesAndExceptions: [
          'Positional arguments must appear before keyword arguments in a function call: `f(1, b=2)` is valid; `f(a=1, 2)` is SyntaxError.',
          'Scope (LEGB): Local -> Enclosing -> Global -> Built-in.',
          'Reading a global variable inside a function works, but assigning to it creates a NEW local variable unless `global x` is declared (or raises UnboundLocalError if read before local assignment!).',
          'Python passes object references ("pass-by-object-reference"): mutating a passed list in-place affects the caller\'s list, while reassigning the parameter name does not.',
        ],
        examAppearance: 'TOP EXAM TOPIC: return vs print, default mutable argument output, local vs global UnboundLocalError, *args/**kwargs, recursion tracing.',
      },
      {
        title: 'Variable Scope (Local vs Global) & Recursion',
        meaning:
          'Scope determines where a variable is visible. A local variable exists only inside its function; a global variable is defined at module level. Recursion is when a function calls itself with a smaller subproblem until reaching a base case.',
        whyUsed:
          'Local scope prevents functions from accidentally corrupting global state. Recursion expresses mathematical definitions (factorial, Fibonacci, binary search, tree traversal) cleanly.',
        howItWorks:
          'At compile time, if a variable is assigned anywhere inside a function body without `global`, Python treats ALL uses of that name in the function as local. In recursion, each call pushes a new frame on the call stack until the base case returns.',
        syntax: 'x = 10  # global\ndef f():\n    global x\n    x = 20\n\ndef fact(n):\n    if n <= 1: return 1\n    return n * fact(n - 1)',
        syntaxAnatomy: [
          { part: 'global x', role: 'Declares that assignments to x inside this function modify the module-level variable.' },
          { part: 'Base case', role: 'Condition that stops recursion without making another recursive call (prevents RecursionError).' },
          { part: 'Recursive case', role: 'Calls the function with modified arguments moving toward the base case.' },
        ],
        simpleExample: {
          code: 'def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\n\nprint(fact(4))',
          output: '24',
          explanation: '4 * fact(3) -> 4 * 3 * fact(2) -> 4 * 3 * 2 * 1 = 24.',
        },
        realExample: {
          title: 'Mutable Argument Side-Effect vs Rebinding',
          code: 'def update(lst, num):\n    lst.append(99)\n    num = 500\n\na = [1, 2]\nn = 10\nupdate(a, n)\nprint(a, n)',
          output: '[1, 2, 99] 10',
          explanation: 'lst.append(99) mutates the shared list object; num = 500 only rebinds local `num`.',
        },
        commonMistakes: [
          {
            mistake: 'x = 5; def f(): print(x); x = 10',
            whyWrong: 'Because `x = 10` appears in `f`, Python marks `x` as local for the whole function, so `print(x)` raises UnboundLocalError!',
            fix: 'Add `global x` or use a different local name.',
          },
          {
            mistake: 'Missing base case in recursion',
            whyWrong: 'Causes infinite recursion -> RecursionError (default limit ~1000).',
            fix: 'Always write and test the base case first.',
          },
        ],
        rulesAndExceptions: [
          '`*args` collects extra positional arguments as a `tuple`.',
          '`**kwargs` collects extra keyword arguments as a `dict`.',
          'Lambda syntax: `lambda params: single_expression` (anonymous one-line function).',
        ],
        examAppearance: '8-mark recursion programs, UnboundLocalError output traps, parameter passing with lists vs ints.',
      },
    ],
    detailedExamples: [
      {
        level: 'Basic',
        title: 'Function Without Return Returns None',
        code: 'def greet(name):\n    print("Hi", name)\n\nres = greet("Mia")\nprint(res)',
        output: 'Hi Mia\nNone',
        stepByStep: [
          'greet("Mia") prints "Hi Mia" and reaches end without return -> returns None.',
          'res holds None, so print(res) prints "None".',
        ],
      },
      {
        level: 'Intermediate',
        title: '*args and **kwargs',
        code: 'def info(tag, *args, **kwargs):\n    print(tag, args, kwargs)\n\ninfo("AI", 1, 2, sem=1)',
        output: "AI (1, 2) {'sem': 1}",
        stepByStep: ['"AI" binds to tag; (1, 2) goes to *args tuple; {"sem": 1} goes to **kwargs dict.'],
      },
      {
        level: 'Tricky',
        title: 'Mutable Default Argument Trap',
        code: 'def add_to(val, bag=[]):\n    bag.append(val)\n    return bag\n\nprint(add_to(1))\nprint(add_to(2))',
        output: '[1]\n[1, 2]',
        stepByStep: [
          'The default list [] is created ONCE when `def add_to` runs.',
          'First call appends 1 -> [1]. Second call reuses the SAME list and appends 2 -> [1, 2]!',
        ],
      },
      {
        level: 'Exam-oriented',
        title: 'Local vs Global Scope Tracing',
        code: 'x = 10\ndef outer():\n    x = 20\n    print("Inside:", x)\nouter()\nprint("Outside:", x)',
        output: 'Inside: 20\nOutside: 10',
        stepByStep: [
          'x = 20 creates a separate local variable inside outer().',
          'Global x remains 10.',
        ],
      },
    ],
    shortNotes: {
      definitions: [
        { term: 'Parameter', def: 'Variable listed inside parentheses in the function definition (`def f(x):`).' },
        { term: 'Argument', def: 'Actual value passed to the function when calling it (`f(10)`).' },
        { term: 'Scope (LEGB)', def: 'Visibility rule: Local -> Enclosing -> Global -> Built-in.' },
        { term: 'Recursion', def: 'Technique where a function calls itself until a base case is met.' },
      ],
      syntax: [
        { label: 'Definition', code: 'def name(p1, p2=0, *args, **kwargs):\n    return value' },
        { label: 'Lambda', code: 'sq = lambda x: x * x' },
      ],
      rules: [
        'Function without `return` (or bare `return`) returns `None`.',
        'Default arguments are evaluated ONCE at definition time.',
        'Non-default parameters must precede default parameters.',
        'Positional arguments must precede keyword arguments in calls.',
      ],
      keyDifferences: [
        'Parameter (in `def`) vs Argument (in call).',
        'return (exits & yields value) vs print (displays to stdout).',
        'Local variable vs Global variable.',
      ],
      commonMethods: [],
      importantExamples: [
        { title: 'Safe default list', code: 'def f(lst=None):\n    if lst is None: lst = []', note: 'Avoids shared mutable default' },
      ],
      frequentlyTested: ['Mutable default list trap', 'UnboundLocalError on global read+assign', 'return vs print', '*args type (tuple) & **kwargs type (dict)', 'Recursion trace'],
      commonErrors: ['SyntaxError: non-default argument follows default argument', 'UnboundLocalError', 'RecursionError'],
      quickRevision: [
        'Default return value is None.',
        '*args -> tuple; **kwargs -> dict.',
        'Use `global x` to reassign a global variable inside a function.',
        'Never use `=[]` or `={}` as a default parameter!',
      ],
    },
    importantPoints: {
      frequentlyTested: ['Mutable default argument', 'Scope & UnboundLocalError', 'Pass-by-object-reference', 'Recursion base case'],
      pythonRules: ['Docstring is the first string literal in a function, accessible via `func.__doc__`.'],
      trickyBehavior: ['Statements AFTER `return` inside the same block are dead code and never execute.'],
      mcqTraps: ['Thinking `def f(a=1, b):` is valid.', 'Thinking `*args` is a list (it is a tuple!).'],
      importantSyntax: ['def f(pos, default=1, *args, **kwargs):'],
      similarDifferences: ['Parameter vs Argument', 'Local vs Global variable', 'return vs print'],
      misconceptions: ['Thinking Python is purely pass-by-value or purely pass-by-reference (it is pass-by-object-reference).'],
      optionalAdditional: ['`nonlocal` modifies a variable in an enclosing (nested function) scope; useful for closures.'],
    },
    comparisons: [
      {
        title: 'Parameter versus Argument',
        leftLabel: 'Parameter',
        rightLabel: 'Argument',
        rows: [
          { aspect: 'Where it appears', left: 'In the function definition header (`def`)', right: 'In the function call expression' },
          { aspect: 'Role', left: 'Placeholder variable receiving input', right: 'Actual value/object supplied to the function' },
        ],
        exampleCode: 'def square(n):   # n is a parameter\n    return n * n\nprint(square(5)) # 5 is an argument',
        explanation: 'Parameters receive; arguments are passed.',
      },
      {
        title: 'Local Variable versus Global Variable',
        leftLabel: 'Local Variable',
        rightLabel: 'Global Variable',
        rows: [
          { aspect: 'Where defined', left: 'Inside a function body', right: 'At module top-level (outside functions)' },
          { aspect: 'Lifetime', left: 'Created on call, destroyed on return', right: 'Exists for entire program run' },
          { aspect: 'Accessibility', left: 'Only inside that function', right: 'Readable anywhere; requires `global` keyword to reassign inside function' },
        ],
        exampleCode: 'g = 10\ndef f():\n    l = 5\n    return g + l',
        explanation: 'g is global and readable in f(); l is local and inaccessible outside f().',
      },
    ],
    quickRevisionBullets: [
      'Parameters are in `def`; arguments are in the call.',
      'Functions without `return` return `None`.',
      'Never use mutable objects (`[]`, `{}`) as default parameters.',
      '*args is a tuple; **kwargs is a dict.',
    ],
  },
];
