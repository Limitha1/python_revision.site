import type { ChapterContent } from '../../types/syllabus';

export const CHAPTERS_13_TO_17: ChapterContent[] = [
  {
    id: 13,
    title: 'Built-in Functions',
    slug: 'built-in-functions',
    initialProgress: 58,
    priority: 'High',
    topics: ['built_in_functions'],
    summary:
      'HIGH PRIORITY: Master Python built-in functions: len, sum, min, max, sorted, reversed, abs, round, pow, enumerate, zip, map, filter, any, all, isinstance, and id.',
    estimatedMinutes: 55,
    concepts: [
      {
        title: 'Aggregate, Numeric & Utility Built-in Functions',
        meaning:
          'Built-in functions are always available in Python without any `import`. They operate across sequences, iterables, and numbers cleanly.',
        whyUsed:
          'Avoids rewriting common loops for counting, summing, sorting, rounding, pairing lists, or checking truthiness.',
        howItWorks:
          'Functions like `len`, `sum`, `min`, `max` take an iterable and compute immediately; iterator-producing functions like `enumerate`, `zip`, `map`, `filter`, `reversed` return lazy iterators (consume once or wrap in `list()`).',
        syntax: 'sorted(iterable, key=None, reverse=False)\nenumerate(iterable, start=0)\nzip(iter1, iter2)',
        syntaxAnatomy: [
          { part: 'sorted(seq)', role: 'Returns a NEW sorted list from ANY iterable without modifying the original.' },
          { part: 'round(x, ndigits)', role: 'Uses banker\'s rounding (round half to EVEN): round(2.5) == 2, round(3.5) == 4!' },
          { part: 'enumerate(seq, start)', role: 'Yields (index, element) pairs starting at `start` (default 0).' },
          { part: 'zip(a, b)', role: 'Pairs elements up to the SHORTEST iterable\'s length.' },
        ],
        simpleExample: {
          code: 'nums = [3, 1, 4, 1]\nprint(len(nums), sum(nums), min(nums), max(nums), sorted(nums))',
          output: '4 9 1 4 [1, 1, 3, 4]',
          explanation: 'Computes length, total, min, max, and returns a new sorted list leaving `nums` unchanged.',
        },
        realExample: {
          title: 'Combining Student Names & Marks with zip() and enumerate()',
          code: 'names = ["Diya", "Kabir", "Rohan"]\nmarks = [88, 95]\nfor idx, (n, m) in enumerate(zip(names, marks), start=1):\n    print(f"{idx}. {n}: {m}")',
          output: '1. Diya: 88\n2. Kabir: 95',
          explanation: 'zip stops at the shorter list (2 items); enumerate(..., 1) numbers rows starting from 1.',
        },
        commonMistakes: [
          {
            mistake: 'Calling `sum(["a", "b"])`',
            whyWrong: '`sum()` is strictly for numbers (starts at 0); strings raise TypeError.',
            fix: 'Use `"".join(["a", "b"])` for strings.',
          },
          {
            mistake: 'Assuming `round(2.5)` gives 3',
            whyWrong: 'Python 3 uses round-half-to-even (banker\'s rounding): round(2.5) is 2, round(3.5) is 4!',
            fix: 'Remember round-to-even rule for exact `.5` ties.',
          },
          {
            mistake: 'Printing `map(...)` or `zip(...)` directly expecting a list',
            whyWrong: 'They return lazy iterator objects `<map object ...>`, not lists.',
            fix: 'Wrap with `list(...)` or iterate in a `for` loop.',
          },
        ],
        rulesAndExceptions: [
          '`all([])` is `True` (vacuously true: no falsy element); `any([])` is `False` (no truthy element).',
          '`sum(nums, start)` accepts an optional starting value (default 0).',
          '`pow(x, y, z)` computes `(x ** y) % z` efficiently.',
          '`min([])` / `max([])` raises ValueError unless `default=...` is supplied.',
        ],
        examAppearance: 'HIGH EXAM WEIGHT: round(2.5) vs round(3.5), sorted() vs list.sort(), any([]) vs all([]), zip truncation, map/filter output.',
      },
    ],
    detailedExamples: [
      {
        level: 'Basic',
        title: 'abs(), pow(), and divmod()',
        code: 'print(abs(-12), pow(2, 5), divmod(17, 5))',
        output: '12 32 (3, 2)',
        stepByStep: ['abs(-12)=12, pow(2,5)=32, divmod(17,5) returns (quotient, remainder) -> (3, 2).'],
      },
      {
        level: 'Intermediate',
        title: 'map() and filter() with lambda',
        code: 'nums = [1, 2, 3, 4, 5]\nsq_evens = list(map(lambda x: x * x, filter(lambda x: x % 2 == 0, nums)))\nprint(sq_evens)',
        output: '[4, 16]',
        stepByStep: ['filter keeps [2, 4]; map squares them -> [4, 16].'],
      },
      {
        level: 'Tricky',
        title: 'Banker\'s Rounding and Empty any/all',
        code: 'print(round(2.5), round(3.5), all([]), any([]))',
        output: '2 4 True False',
        stepByStep: ['2.5 rounds to even 2; 3.5 rounds to even 4; all([]) is True; any([]) is False.'],
      },
      {
        level: 'Exam-oriented',
        title: 'sorted() with key=len and reverse=True',
        code: 'words = ["cat", "elephant", "dog", "hi"]\nprint(sorted(words, key=len, reverse=True))',
        output: "['elephant', 'cat', 'dog', 'hi']",
        stepByStep: ['Sorts by descending length; ties ("cat", "dog") keep original relative order (Timsort is stable!).'],
      },
    ],
    shortNotes: {
      definitions: [
        { term: 'Iterable', def: 'Any object capable of returning elements one at a time (list, str, tuple, set, dict, range).' },
        { term: 'Lazy Iterator', def: 'Object produced by map/filter/zip/enumerate that computes items on demand and exhausts after one pass.' },
      ],
      syntax: [
        { label: 'Sort', code: 'sorted(it, key=fn, reverse=False)' },
        { label: 'Transform/Filter', code: 'list(map(fn, it)) / list(filter(pred, it))' },
        { label: 'Truth checks', code: 'any(it), all(it)' },
      ],
      rules: [
        'round(x) rounds `.5` ties to nearest EVEN integer.',
        'sorted() returns a new list and works on tuples/strings/sets/dicts too; list.sort() mutates only lists and returns None.',
        'zip() stops at the shortest iterable.',
      ],
      keyDifferences: [
        'sorted(lst) returns new list; lst.sort() sorts in-place and returns None.',
        'type(x) == Parent is False for subclasses; isinstance(x, Parent) is True.',
      ],
      commonMethods: [
        { name: 'len(x)', usage: 'Number of items in container' },
        { name: 'sum(it, start=0)', usage: 'Numeric total' },
        { name: 'enumerate(it, start=0)', usage: 'Index-value pairs' },
        { name: 'zip(*iters)', usage: 'Pairs corresponding elements' },
      ],
      importantExamples: [
        { title: 'Exhaustible iterator', code: 'z = zip([1,2], [3,4])\nprint(list(z), list(z))  # [(1,3),(2,4)] []', note: 'Second pass is empty!' },
      ],
      frequentlyTested: ['round(2.5) vs round(3.5)', 'sorted() vs .sort()', 'all([]) vs any([])', 'zip() unequal lengths', 'map/filter lazy iterator exhaustion'],
      commonErrors: ['sum() on strings', 'Calling list(z) twice on same iterator', 'min() on empty list without default'],
      quickRevision: [
        'round(2.5) -> 2, round(3.5) -> 4.',
        'all([]) -> True, any([]) -> False.',
        'isinstance(True, int) -> True.',
      ],
    },
    importantPoints: {
      frequentlyTested: ['Banker\'s rounding', 'sorted() vs sort()', 'enumerate & zip', 'any & all'],
      pythonRules: ['`sorted(dict)` sorts and returns the dictionary\'s KEYS as a list.'],
      trickyBehavior: ['Iterators (`map`, `filter`, `zip`, `reversed`) can only be iterated ONCE; a second `list(it)` returns `[]`!'],
      mcqTraps: ['Thinking `round(2.5)` is 3.', 'Thinking `all([])` is False.', 'Thinking `sorted("cba")` returns `"abc"` (it returns `["a", "b", "c"]`!).'],
      importantSyntax: ['max(words, key=len)'],
      similarDifferences: ['sorted() vs list.sort()', 'type() vs isinstance()', 'any() vs all()'],
      misconceptions: ['Assuming `zip()` raises an error on unequal length lists (it silently stops at the shortest).'],
      optionalAdditional: ['`zip(..., strict=True)` in Python 3.10+ raises ValueError if lengths differ.'],
    },
    comparisons: [
      {
        title: 'sorted(seq) versus seq.sort()',
        leftLabel: 'sorted(seq)',
        rightLabel: 'seq.sort()',
        rows: [
          { aspect: 'Type', left: 'Built-in function', right: 'List method only' },
          { aspect: 'Works on', left: 'Any iterable (list, tuple, str, set, dict)', right: 'Lists ONLY (AttributeError on tuple/str)' },
          { aspect: 'Original object', left: 'Unchanged', right: 'Mutated in-place' },
          { aspect: 'Return value', left: 'New sorted list', right: 'None' },
        ],
        exampleCode: 'a = [3, 1, 2]\nprint(sorted(a), a.sort(), a)\n# [1, 2, 3] None [1, 2, 3]',
        explanation: 'Printing a.sort() prints None because .sort() mutates in place and returns None!',
      },
    ],
    quickRevisionBullets: [
      'sorted() returns a new list; .sort() returns None.',
      'round() uses round-half-to-even (2.5 -> 2, 3.5 -> 4).',
      'all([]) is True; any([]) is False.',
      'zip/map/filter/enumerate return single-pass lazy iterators.',
    ],
  },
  {
    id: 14,
    title: 'List Methods and Tuples',
    slug: 'list-methods-and-tuples',
    initialProgress: 52,
    priority: 'High',
    topics: ['list_methods', 'tuples'],
    summary:
      'HIGH PRIORITY: Master mutating list methods (append, extend, insert, pop, remove, clear, sort, reverse, copy), list comprehensions, and tuples (immutability, single-element syntax, packing/unpacking).',
    estimatedMinutes: 60,
    concepts: [
      {
        title: 'List Methods & In-Place Return Values',
        meaning:
          'List methods let you add, remove, search, copy, and reorder elements. Almost all mutating list methods modify the list in place and return `None` (except `pop()` which returns the removed element).',
        whyUsed:
          'Builds stacks, queues, filtered datasets, dynamic collections, and sorted records cleanly.',
        howItWorks:
          'Appending or popping at the end is O(1) amortized; inserting/deleting at index 0 shifts elements (O(n)).',
        syntax: 'lst.append(x)\nlst.extend(iterable)\nlst.insert(idx, x)\nval = lst.pop(idx=-1)\nlst.remove(val)',
        syntaxAnatomy: [
          { part: 'append(x)', role: 'Adds `x` as a SINGLE element at the end (even if `x` is a list!).' },
          { part: 'extend(it)', role: 'Iterates over `it` and appends EACH element individually.' },
          { part: 'pop(i=-1)', role: 'Removes AND RETURNS element at index i (default last). Raises IndexError if empty.' },
          { part: 'remove(val)', role: 'Removes FIRST occurrence of `val`; returns None. Raises ValueError if absent.' },
        ],
        simpleExample: {
          code: 'a = [1, 2]\na.append([3, 4])\nb = [1, 2]\nb.extend([3, 4])\nprint(a, b)',
          output: '[1, 2, [3, 4]] [1, 2, 3, 4]',
          explanation: 'append nests [3, 4] as 1 element; extend unpacks 3 and 4 onto b.',
        },
        realExample: {
          title: 'List Comprehension Filtering & Squaring',
          code: 'nums = [1, 2, 3, 4, 5]\neven_sq = [x * x for x in nums if x % 2 == 0]\nprint(even_sq)',
          output: '[4, 16]',
          explanation: 'Concise comprehension builds a new list from filtered elements.',
        },
        commonMistakes: [
          {
            mistake: 'Writing `lst = lst.append(5)` or `lst = lst.sort()`',
            whyWrong: 'Both append() and sort() return `None`! Reassigning destroys your list reference.',
            fix: 'Call `lst.append(5)` or `lst.sort()` as a standalone statement.',
          },
          {
            mistake: 'Removing items from a list while iterating over the SAME list forward',
            whyWrong: 'Shifting indices causes elements to be skipped!',
            fix: 'Iterate over a copy `for x in lst[:]:` or build a new list with a comprehension.',
          },
        ],
        rulesAndExceptions: [
          '`lst.insert(100, x)` does NOT raise IndexError — it appends at the end.',
          '`del lst[i]` deletes without returning; `lst.pop(i)` deletes and returns.',
          '`lst.clear()` empties the list in-place (`[]`), keeping references intact.',
        ],
        examAppearance: 'HIGH EXAM WEIGHT: append vs extend, sort() returning None, pop() vs remove(), removing while iterating trap.',
      },
      {
        title: 'Tuples: Immutability, Single-Element Syntax & Unpacking',
        meaning:
          'A `tuple` is an ordered, IMMUTABLE sequence enclosed in parentheses `()` (or created by commas). Once created, elements cannot be added, removed, or reassigned.',
        whyUsed:
          'Protects fixed records (coordinates, dates, RGB colors) from accidental mutation, enables returning multiple values, and allows tuples of immutables to serve as dictionary keys or set elements.',
        howItWorks:
          'Commas — NOT parentheses — actually create a tuple! `(5)` is just integer `5`; `(5,)` is a 1-element tuple.',
        syntax: 't1 = (1, 2, 3)\nt_single = (42,)   # trailing comma required!\nt_empty = ()\na, *mid, b = (10, 20, 30, 40)',
        syntaxAnatomy: [
          { part: '(42,)', role: 'Single-element tuple MUST have a trailing comma.' },
          { part: 'Packing / Unpacking', role: 'Assigning comma values `t = 1, 2` packs; `x, y = t` unpacks.' },
          { part: '*rest', role: 'Starred target collects remaining unpacked items into a LIST.' },
        ],
        simpleExample: {
          code: 'a = (5)\nb = (5,)\nprint(type(a), type(b))',
          output: "<class 'int'> <class 'tuple'>",
          explanation: 'Without a comma, (5) is merely parenthesized int 5.',
        },
        realExample: {
          title: 'Mutable Element Inside an Immutable Tuple',
          code: 't = (1, [2, 3])\nt[1].append(4)\nprint(t)',
          output: '(1, [2, 3, 4])',
          explanation: 'The tuple holds a fixed reference to the list at index 1; you cannot replace t[1] = ..., but the inner list itself can mutate!',
        },
        commonMistakes: [
          {
            mistake: 'Writing `t = (10)` expecting a 1-element tuple',
            whyWrong: 'Creates int 10, so `len(t)` raises TypeError.',
            fix: 'Always include the trailing comma: `t = (10,)`.',
          },
          {
            mistake: 'Trying `t[0] = 99` or `t.append(4)`',
            whyWrong: 'Tuples are immutable (TypeError / AttributeError).',
            fix: 'Convert to list, modify, and convert back, or create a new tuple via concatenation.',
          },
        ],
        rulesAndExceptions: [
          'Tuples have ONLY two methods: `count(x)` and `index(x)`.',
          'A tuple containing a mutable list (e.g., `(1, [2])`) is NOT hashable and cannot be a dict key.',
          'Starred unpacking `a, *b = (1, 2, 3)` always produces a `list` for `b`, even when unpacking a tuple!',
        ],
        examAppearance: '(5) vs (5,), tuple with mutable list inside, list vs tuple comparison, starred unpacking.',
      },
    ],
    detailedExamples: [
      {
        level: 'Basic',
        title: 'pop() vs remove() and append() vs extend()',
        code: 'nums = [10, 20, 30, 20]\nx = nums.pop(1)\nnums.remove(20)\nprint(x, nums)',
        output: '20 [10, 30]',
        stepByStep: ['pop(1) removes and returns 20 at index 1 -> [10, 30, 20]; remove(20) deletes the remaining first 20 -> [10, 30].'],
      },
      {
        level: 'Intermediate',
        title: 'extend() with a String',
        code: 'chars = ["a"]\nchars.extend("bc")\nprint(chars)',
        output: "['a', 'b', 'c']",
        stepByStep: ['Strings are iterable, so extend("bc") iterates character-by-character and adds "b" and "c"!'],
      },
      {
        level: 'Tricky',
        title: 'sort() Return Value & Mutable Item Inside Tuple',
        code: 'lst = [3, 1, 2]\nres = lst.sort()\nt = (10, lst)\nlst.append(4)\nprint(res, t)',
        output: 'None (10, [1, 2, 3, 4])',
        stepByStep: ['lst.sort() mutates lst to [1,2,3] and returns None; t references lst so appending 4 is visible inside t!'],
      },
      {
        level: 'Exam-oriented',
        title: 'Starred Tuple Unpacking',
        code: 'first, *middle, last = (10, 20, 30, 40, 50)\nprint(first, middle, last)',
        output: '10 [20, 30, 40] 50',
        stepByStep: ['first=10, last=50, middle captures remaining items as a list [20, 30, 40].'],
      },
    ],
    shortNotes: {
      definitions: [
        { term: 'Tuple', def: 'Ordered, immutable, hashable (if elements are hashable) sequence in ().' },
        { term: 'List Comprehension', def: 'Compact syntax `[expr for x in seq if cond]` to construct a new list.' },
      ],
      syntax: [
        { label: 'Single tuple', code: 't = (42,)' },
        { label: 'List methods', code: 'append, extend, insert, pop, remove, clear, index, count, sort, reverse, copy' },
        { label: 'Tuple methods', code: 'count(x), index(x)' },
      ],
      rules: [
        'Mutating list methods (append, extend, insert, remove, sort, reverse, clear) return None.',
        'pop() returns the removed item.',
        'Commas create tuples: `x = 1, 2` is a tuple `(1, 2)`.',
      ],
      keyDifferences: [
        'append(x) adds 1 item; extend(it) adds all items from iterable.',
        'List: mutable, [], more memory, unhashable. Tuple: immutable, (), faster/smaller, hashable if contents hashable.',
      ],
      commonMethods: [
        { name: 'lst.append(x)', usage: 'Adds x at end, returns None' },
        { name: 'lst.extend(it)', usage: 'Appends elements of iterable, returns None' },
        { name: 'lst.pop(i)', usage: 'Removes & returns item at i (default -1)' },
        { name: 'lst.remove(x)', usage: 'Removes first value == x, returns None' },
      ],
      importantExamples: [
        { title: 'Singleton tuple', code: 'type((5)) is int; type((5,)) is tuple', note: 'Trailing comma is mandatory!' },
      ],
      frequentlyTested: ['append vs extend', 'sort() returning None', '(5) vs (5,)', 'Tuple holding mutable list', 'List vs Tuple differences'],
      commonErrors: ['lst = lst.sort() -> None', 't = (1) forgetting comma', 'remove() ValueError when absent'],
      quickRevision: [
        'append adds ONE object; extend unpacks an iterable.',
        'sort() returns None; sorted() returns a new list.',
        'Tuple with 1 element MUST end with a comma: (x,).',
      ],
    },
    importantPoints: {
      frequentlyTested: ['append() vs extend()', 'List vs Tuple comparison', 'Single-element tuple (x,)', 'pop() vs remove() vs del'],
      pythonRules: ['`t += (4,)` works on a tuple because it creates a NEW tuple and rebinds `t` (doesn\'t mutate old tuple).'],
      trickyBehavior: ['`lst.extend("hi")` adds `"h"` and `"i"` separately, NOT `"hi"`!'],
      mcqTraps: ['Thinking `t = (1, [2]); t[1].append(3)` raises TypeError (it succeeds!).', 'Thinking `lst = lst.reverse()` reverses `lst` and assigns it back (sets `lst = None`!).'],
      importantSyntax: ['(x,)', '[x**2 for x in range(5) if x % 2 == 0]'],
      similarDifferences: ['append() vs extend()', 'List vs Tuple', 'pop() vs remove()'],
      misconceptions: ['Thinking parentheses alone define a tuple (commas do, except for empty `()`).'],
      optionalAdditional: ['`collections.namedtuple` gives readable field names to tuple positions.'],
    },
    comparisons: [
      {
        title: 'append() versus extend()',
        leftLabel: 'lst.append(x)',
        rightLabel: 'lst.extend(iterable)',
        rows: [
          { aspect: 'Argument accepted', left: 'Any single object', right: 'Must be an iterable' },
          { aspect: 'Length increase', left: 'Always increases len(lst) by 1', right: 'Increases len(lst) by len(iterable)' },
          { aspect: 'With [3, 4]', left: 'Adds [3, 4] as a nested sublist', right: 'Adds 3 and 4 as separate items' },
        ],
        exampleCode: 'a = [1]; a.append([2, 3])  # [1, [2, 3]]\nb = [1]; b.extend([2, 3])  # [1, 2, 3]',
        explanation: 'append inserts the whole argument as one slot; extend unpacks elements.',
      },
      {
        title: 'List versus Tuple',
        leftLabel: 'List ([...])',
        rightLabel: 'Tuple ((...))',
        rows: [
          { aspect: 'Mutability', left: 'Mutable (can add/edit/delete items)', right: 'Immutable (fixed after creation)' },
          { aspect: 'Syntax', left: 'Square brackets [1, 2]', right: 'Parentheses (1, 2); single item (1,)' },
          { aspect: 'Methods count', left: '11 mutating & utility methods', right: 'Only 2 methods: count() and index()' },
          { aspect: 'Dict key / Set item?', left: 'No (unhashable)', right: 'Yes, if all elements are immutable' },
          { aspect: 'Memory & Speed', left: 'Slightly larger & slower', right: 'Smaller memory footprint & faster iteration' },
        ],
        exampleCode: 'coords = (12.9, 77.6)  # safe dict key\nitems = [1, 2, 3]      # dynamic list',
        explanation: 'Use lists for homogeneous collections that change; use tuples for fixed records or hashable keys.',
      },
    ],
    quickRevisionBullets: [
      'append(x) increases length by 1; extend(it) unpacks elements.',
      'sort/reverse/append/remove return None; pop() returns removed item.',
      '(5,) is a tuple; (5) is an int.',
      'Tuples are immutable, yet mutable objects inside them can still change.',
    ],
  },
  {
    id: 15,
    title: 'Sets and Set Operations',
    slug: 'sets-and-set-operations',
    initialProgress: 77,
    priority: 'Medium',
    topics: ['sets'],
    summary:
      'Master unordered unique hashable collections: {} vs set(), add/remove/discard/pop, mathematical set operations (union, intersection, difference, symmetric difference), and subset checks.',
    estimatedMinutes: 45,
    concepts: [
      {
        title: 'Sets, Uniqueness, Hashability & Set Algebra',
        meaning:
          'A `set` is an UNORDERED, mutable collection of UNIQUE, hashable (immutable) elements.',
        whyUsed:
          'Ideal for deduplicating lists, O(1) average-time membership checks (`x in s`), and Venn-diagram operations like common friends or missing items.',
        howItWorks:
          'Sets use a hash table under the hood. Every element must be hashable (int, float, str, tuple of immutables — NEVER lists or dicts). Because elements are hashed, sets have NO indices (`s[0]` fails!).',
        syntax: 's = {1, 2, 3}\nempty_set = set()  # NOT {} !\na | b  # union\na & b  # intersection\na - b  # difference\na ^ b  # symmetric difference',
        syntaxAnatomy: [
          { part: 'set()', role: 'ONLY way to create an empty set; `{}` creates an empty DICT!' },
          { part: 'add(x) / update(it)', role: 'Adds single item or elements of iterable; duplicates are silently ignored.' },
          { part: 'remove(x) vs discard(x)', role: 'remove(x) raises KeyError if absent; discard(x) does nothing if absent.' },
          { part: '|, &, -, ^', role: 'Union, intersection, difference, symmetric difference operators (require both operands to be sets).' },
        ],
        simpleExample: {
          code: 'a = {1, 2, 3, 2}\nb = {3, 4}\nprint(a, a | b, a & b, a - b, a ^ b)',
          output: '{1, 2, 3} {1, 2, 3, 4} {3} {1, 2} {1, 2, 4}',
          explanation: 'Duplicates vanish; | combines all, & finds common, - keeps only in a, ^ keeps items in exactly one.',
        },
        realExample: {
          title: 'Finding Unique & Common Electives',
          code: 'ai_club = {"Riya", "Kabir", "Ananya"}\nrobotics = {"Kabir", "Dev"}\nprint("Both:", ai_club & robotics)\nprint("Only AI:", ai_club - robotics)',
          output: "Both: {'Kabir'}\nOnly AI: {'Riya', 'Ananya'}",
          explanation: 'Set operators express membership intersections and differences in one line.',
        },
        commonMistakes: [
          {
            mistake: 'Creating an empty set with `s = {}`',
            whyWrong: '`{}` is ALWAYS an empty dictionary (`dict`), so `s.add(1)` raises AttributeError.',
            fix: 'Use `s = set()`.',
          },
          {
            mistake: 'Putting a list inside a set: `{1, [2, 3]}` or indexing `s[0]`',
            whyWrong: 'Lists are unhashable (TypeError) and sets are unordered (TypeError: set object is not subscriptable).',
            fix: 'Use tuples instead of lists; convert to list/iterate instead of indexing.',
          },
        ],
        rulesAndExceptions: [
          '`1` and `True` and `1.0` have equal hashes and `1 == True == 1.0`, so `{1, True}` keeps ONLY the first element `{1}`!',
          'Method forms (`a.union(b)`) accept ANY iterable (like a list), whereas operators (`a | b`) require both sides to be sets.',
          '`issubset` (`<=`), `issuperset` (`>=`), `isdisjoint()` test set relationships.',
        ],
        examAppearance: '`{}` vs `set()`, `remove()` vs `discard()`, `{1, True, 1.0}` trap, union/intersection/difference/symmetric difference.',
      },
    ],
    detailedExamples: [
      {
        level: 'Basic',
        title: 'Deduplicating a List Preserving Set Properties',
        code: 'nums = [4, 2, 4, 1, 2, 3]\nunique = set(nums)\nprint(len(unique), 3 in unique)',
        output: '4 True',
        stepByStep: ['set(nums) removes duplicate 4 and 2, leaving 4 unique elements.'],
      },
      {
        level: 'Intermediate',
        title: 'remove() vs discard()',
        code: 's = {10, 20}\ns.discard(99)\ns.remove(10)\nprint(s)',
        output: '{20}',
        stepByStep: ['discard(99) ignores missing key safely; remove(10) deletes 10.'],
      },
      {
        level: 'Tricky',
        title: 'Numeric Equality in Sets: 1, True, 1.0',
        code: 's = {True, 1, 1.0, False, 0}\nprint(s)',
        output: '{False, True}',
        stepByStep: ['True == 1 == 1.0 and False == 0, so Python keeps the first seen representative of each equivalence class!'],
      },
      {
        level: 'Exam-oriented',
        title: 'Set Algebra & Subset Relations',
        code: 'a = {1, 2}\nb = {1, 2, 3, 4}\nprint(a <= b, a.isdisjoint({5, 6}), b ^ a)',
        output: 'True True {3, 4}',
        stepByStep: ['a is a subset of b (True); a shares nothing with {5,6} (True); symmetric diff is {3, 4}.'],
      },
    ],
    shortNotes: {
      definitions: [
        { term: 'Set', def: 'Unordered, mutable collection of unique, hashable elements.' },
        { term: 'Hashable', def: 'Object with a fixed hash value during its lifetime (immutable primitives & tuples of immutables).' },
      ],
      syntax: [
        { label: 'Empty set', code: 's = set()' },
        { label: 'Operators', code: 'A | B (union), A & B (inter), A - B (diff), A ^ B (sym_diff)' },
        { label: 'Modify', code: 's.add(x), s.update(it), s.remove(x), s.discard(x), s.pop()' },
      ],
      rules: [
        '`{}` is a dict; `set()` is an empty set.',
        'No indexing (`s[0]`) or slicing (`s[1:3]`).',
        'Lists and dicts cannot be elements of a set.',
      ],
      keyDifferences: [
        'remove(x): KeyError if missing. discard(x): silent if missing.',
        'List vs Set: ordered/duplicates/indexable vs unordered/unique/hashed.',
      ],
      commonMethods: [
        { name: 's.add(x)', usage: 'Adds element x' },
        { name: 's.discard(x)', usage: 'Safely removes x if present' },
        { name: 'a.union(b)', usage: 'Returns new set with all items' },
        { name: 'a.intersection(b)', usage: 'Returns new set with common items' },
      ],
      importantExamples: [
        { title: 'Empty set check', code: 'type({}) is dict; type(set()) is set', note: '#1 MCQ trap!' },
      ],
      frequentlyTested: ['{} vs set()', 'remove vs discard', 'Set operators | & - ^', 'Unhashable list inside set', '{1, True} == {1}'],
      commonErrors: ['TypeError: unhashable type: list', 'KeyError on remove()', 'TypeError on s[0]'],
      quickRevision: [
        'Empty set = set(), NEVER {}.',
        'remove() raises KeyError; discard() never does.',
        '^ is symmetric difference: (A - B) | (B - A).',
      ],
    },
    importantPoints: {
      frequentlyTested: ['Empty `{}` trap', 'remove vs discard', 'Symmetric difference `^`', 'Hashability requirement'],
      pythonRules: ['`s.pop()` removes and returns an ARBITRARY element from the set (not necessarily last/smallest).'],
      trickyBehavior: ['`{True, 1}` has length 1 because `True == 1` and `hash(True) == hash(1)`!'],
      mcqTraps: ['Thinking `s = {}` creates an empty set.', 'Thinking `s[0]` accesses the first element.'],
      importantSyntax: ['A.symmetric_difference(B)', 'A.issubset(B)'],
      similarDifferences: ['remove() vs discard()', 'List vs Set'],
      misconceptions: ['Thinking sets preserve insertion order (they do NOT guarantee order!).'],
      optionalAdditional: ['`frozenset([1, 2])` is an immutable, hashable set that can be stored inside another set or used as a dict key.'],
    },
    comparisons: [
      {
        title: 'List versus Set',
        leftLabel: 'List',
        rightLabel: 'Set',
        rows: [
          { aspect: 'Order', left: 'Ordered (indexable: lst[0])', right: 'Unordered (no indexing)' },
          { aspect: 'Duplicates', left: 'Allowed', right: 'Automatically eliminated' },
          { aspect: 'Element types', left: 'Any Python object', right: 'Hashable objects only (no list/dict)' },
          { aspect: 'Membership (`in`) speed', left: 'O(n) linear scan', right: 'O(1) average hash lookup' },
        ],
        exampleCode: 'lst = [1, 1, 2]  # [1, 1, 2]\nst = {1, 1, 2}   # {1, 2}',
        explanation: 'Use sets when uniqueness or fast membership/algebra matters; use lists when order or duplicates matter.',
      },
      {
        title: 'remove() versus discard() on Sets',
        leftLabel: 's.remove(x)',
        rightLabel: 's.discard(x)',
        rows: [
          { aspect: 'If x exists', left: 'Removes x', right: 'Removes x' },
          { aspect: 'If x is missing', left: 'Raises KeyError', right: 'Does nothing (no error)' },
        ],
        exampleCode: 's = {1, 2}\ns.discard(5)  # Safe\n# s.remove(5) -> KeyError',
        explanation: 'Use discard() for safe deletion when existence is uncertain.',
      },
    ],
    quickRevisionBullets: [
      'Empty set is set(); {} is an empty dict.',
      'Elements must be hashable; sets have no indexing.',
      'remove() raises KeyError if missing; discard() is safe.',
      '| union, & intersection, - difference, ^ symmetric diff.',
    ],
  },
  {
    id: 16,
    title: 'Dictionaries',
    slug: 'dictionaries',
    initialProgress: 80,
    priority: 'Normal',
    topics: ['dictionaries'],
    summary:
      'Master key-value mappings: insertion order, immutable/hashable keys, get() vs [], keys()/values()/items(), update/pop/setdefault, frequency counting, and nested dicts.',
    estimatedMinutes: 55,
    concepts: [
      {
        title: 'Dictionaries, Key Rules, Methods & Iteration',
        meaning:
          'A `dict` stores pairs of `key: value` where keys are unique and hashable, while values can be any Python object (including duplicates, lists, or other dicts).',
        whyUsed:
          'Represents structured records (student profiles, JSON data), frequency counters, lookup tables, and graph/AI feature maps with O(1) key lookup.',
        howItWorks:
          'Keys are hashed into a compact hash table. Since Python 3.7+, dictionaries preserve insertion order.',
        syntax: 'd = {"name": "Asha", "marks": 92}\nval = d.get("grade", "N/A")\nfor k, v in d.items(): ...',
        syntaxAnatomy: [
          { part: 'd[k]', role: 'Fetches value for key k; raises KeyError if k is missing. Also assigns/overwrites `d[k] = v`.' },
          { part: 'd.get(k, default)', role: 'Returns value if k exists, else returns `default` (None if omitted) without KeyError!' },
          { part: 'keys() / values() / items()', role: 'Dynamic view objects updating automatically when `d` changes.' },
          { part: 'pop(k, default)', role: 'Removes key k and returns its value.' },
        ],
        simpleExample: {
          code: 'd = {"a": 1, "b": 2}\nd["b"] = 20\nd["c"] = 30\nprint(d.get("z", 0), d)',
          output: "0 {'a': 1, 'b': 20, 'c': 30}",
          explanation: 'd["b"]=20 updates existing key; d["c"]=30 inserts new key; get("z", 0) returns default 0 safely.',
        },
        realExample: {
          title: 'Character Frequency Counter',
          code: 'word = "banana"\nfreq = {}\nfor ch in word:\n    freq[ch] = freq.get(ch, 0) + 1\nprint(freq)',
          output: "{'b': 1, 'a': 3, 'n': 2}",
          explanation: 'freq.get(ch, 0) avoids KeyError on the first occurrence of each letter.',
        },
        commonMistakes: [
          {
            mistake: 'Using `in d` thinking it checks values',
            whyWrong: '`x in d` checks KEYS only, never values (use `x in d.values()` for values).',
            fix: 'Remember membership `in` tests keys.',
          },
          {
            mistake: 'Duplicate keys in literal: `{"a": 1, "a": 2}`',
            whyWrong: 'Not an error, but the later value silently overwrites the earlier one -> `{"a": 2}`.',
            fix: 'Ensure keys are unique.',
          },
        ],
        rulesAndExceptions: [
          'Keys MUST be hashable (int, float, str, tuple of immutables). Lists/sets/dicts CANNOT be keys!',
          '`d.setdefault(k, default)` inserts `k: default` ONLY if `k` is absent, and returns `d[k]`.',
          '`d1.update(d2)` merges `d2` into `d1`, overwriting overlapping keys.',
          '`del d[k]` removes key k (KeyError if missing); `d.popitem()` removes & returns the last inserted `(key, value)` pair.',
        ],
        examAppearance: 'Frequency counting programs, `get()` vs `[]`, `1` vs `True` key collision, `in d` checks keys, `items()` unpacking.',
      },
    ],
    detailedExamples: [
      {
        level: 'Basic',
        title: 'Iterating Over keys(), values(), items()',
        code: 'scores = {"Math": 90, "AI": 95}\nfor sub, sc in scores.items():\n    print(sub, "->", sc)',
        output: 'Math -> 90\nAI -> 95',
        stepByStep: ['items() yields (key, value) tuples unpacked into sub and sc.'],
      },
      {
        level: 'Intermediate',
        title: 'Dict Comprehension',
        code: 'sq = {x: x * x for x in range(1, 5)}\nprint(sq)',
        output: '{1: 1, 2: 4, 3: 9, 4: 16}',
        stepByStep: ['Builds dictionary mapping each x to x*x.'],
      },
      {
        level: 'Tricky',
        title: 'Key Collision Between 1, True, and 1.0',
        code: 'd = {1: "int", True: "bool", 1.0: "float"}\nprint(d)',
        output: "{1: 'float'}",
        stepByStep: ['Because 1 == True == 1.0 with identical hashes, Python keeps the FIRST key (1) and overwrites its value to "float"!'],
      },
      {
        level: 'Exam-oriented',
        title: 'setdefault() Grouping Words by First Letter',
        code: 'words = ["ant", "bat", "ape"]\ngroups = {}\nfor w in words:\n    groups.setdefault(w[0], []).append(w)\nprint(groups)',
        output: "{'a': ['ant', 'ape'], 'b': ['bat']}",
        stepByStep: ['setdefault creates [] once per initial letter and returns the list so .append(w) runs cleanly.'],
      },
    ],
    shortNotes: {
      definitions: [
        { term: 'Dictionary', def: 'Mutable, insertion-ordered mapping of unique hashable keys to arbitrary values.' },
      ],
      syntax: [
        { label: 'Access', code: 'd[k] / d.get(k, default)' },
        { label: 'Modify', code: 'd[k] = v / d.update(other) / d.pop(k)' },
        { label: 'Views', code: 'd.keys(), d.values(), d.items()' },
      ],
      rules: [
        '`x in d` checks KEYS only.',
        'Keys must be immutable/hashable; values can be anything.',
        'Iterating `for k in d:` iterates over KEYS.',
      ],
      keyDifferences: [
        'd[k] raises KeyError if missing; d.get(k) returns None (or default).',
        'List (integer index 0..n-1) vs Dict (arbitrary hashable key).',
      ],
      commonMethods: [
        { name: 'd.get(k, default)', usage: 'Safe lookup without KeyError' },
        { name: 'd.items()', usage: 'View of (key, value) pairs' },
        { name: 'd.update(d2)', usage: 'Merges keys from d2 into d' },
        { name: 'd.pop(k)', usage: 'Removes key and returns its value' },
      ],
      importantExamples: [
        { title: 'Dict merge (Py 3.9+)', code: 'merged = d1 | d2', note: 'New dict without mutating d1' },
      ],
      frequentlyTested: ['d.get() vs d[]', 'x in d checks keys', 'Frequency counter pattern', 'Key hashability', '{1: "a", True: "b"}'],
      commonErrors: ['KeyError on missing key', 'TypeError: unhashable type: list as key', 'Checking value with `val in d`'],
      quickRevision: [
        'Empty dict = {}.',
        'Keys are unique and hashable.',
        'for k in d iterates over keys; use d.items() for (k, v).',
      ],
    },
    importantPoints: {
      frequentlyTested: ['get() vs []', 'Frequency counting', 'Key immutability', 'List vs Dictionary'],
      pythonRules: ['`dict.keys()` and `dict.items()` are live views — changes to `d` reflect immediately.'],
      trickyBehavior: ['`{1: "a", True: "b"}` has length 1 -> `{1: "b"}`.'],
      mcqTraps: ['Thinking `"val" in {"k": "val"}` is True (it is False!).'],
      importantSyntax: ['freq[k] = freq.get(k, 0) + 1'],
      similarDifferences: ['d[k] vs d.get(k)', 'List vs Dictionary'],
      misconceptions: ['Thinking dicts are indexed by integer position like `d[0]` (unless `0` is literally a key!).'],
      optionalAdditional: ['`collections.defaultdict` and `collections.Counter` automate frequency & grouping patterns.'],
    },
    comparisons: [
      {
        title: 'List versus Dictionary',
        leftLabel: 'List',
        rightLabel: 'Dictionary',
        rows: [
          { aspect: 'Access mechanism', left: 'Sequential integer index 0, 1, 2...', right: 'Hashable key (str, int, tuple...)' },
          { aspect: 'Syntax', left: '[val1, val2]', right: '{k1: v1, k2: v2}' },
          { aspect: '`x in obj` checks', left: 'Element values', right: 'Keys only' },
          { aspect: 'Lookup speed', left: 'O(n) search by value', right: 'O(1) average lookup by key' },
        ],
        exampleCode: 'lst = ["Asha", 92]\ndct = {"name": "Asha", "marks": 92}',
        explanation: 'Dictionaries label each value with a meaningful key for instant lookup.',
      },
    ],
    quickRevisionBullets: [
      'Keys must be unique and hashable; values can be anything.',
      'd.get(k, default) avoids KeyError.',
      '`x in d` searches keys, not values.',
    ],
  },
  {
    id: 17,
    title: 'Python Standard Library',
    slug: 'python-standard-library',
    initialProgress: 56,
    priority: 'High',
    topics: ['stdlib'],
    summary:
      'HIGH PRIORITY: Master import statements (`import`, `from ... import`, `as`), `math`, `random` (randint vs randrange, choice, shuffle, sample), `statistics`, `datetime`, `collections`, `string`, and `os`/`sys` basics.',
    estimatedMinutes: 55,
    concepts: [
      {
        title: 'Modules, Import Forms & Key Standard Library Modules',
        meaning:
          'Python comes with "batteries included" — a rich Standard Library of pre-written modules (`math`, `random`, `statistics`, `datetime`, `collections`, `itertools`, `string`, `os`, `sys`).',
        whyUsed:
          'Saves time and avoids bugs by reusing battle-tested implementations for trigonometry, random simulation, statistics, date math, and frequency counting.',
        howItWorks:
          'An `import` statement locates the module, executes it once (cached in `sys.modules`), and binds either the module name or selected symbols in your namespace.',
        syntax: 'import math\nimport random as rnd\nfrom math import sqrt, ceil, floor',
        syntaxAnatomy: [
          { part: 'import mod', role: 'Access members via `mod.func()` — avoids name collisions.' },
          { part: 'from mod import fn', role: 'Imports `fn` directly into current namespace (`fn()` without prefix).' },
          { part: 'import mod as alias', role: 'Binds module to a shorter local alias.' },
          { part: 'from mod import *', role: 'Discouraged in production/exams because it pollutes namespace and hides origins.' },
        ],
        simpleExample: {
          code: 'import math, statistics\nprint(math.ceil(4.2), math.floor(-4.2), math.factorial(5))\nprint(statistics.mean([10, 20, 30]))',
          output: '5 -5 120\n20',
          explanation: 'ceil rounds up toward +inf; floor(-4.2) rounds down toward -inf (-5!); factorial(5)=120.',
        },
        realExample: {
          title: 'Word Frequency & Deterministic Random Sampling',
          code: 'from collections import Counter\nimport random\nrandom.seed(42)\nprint(Counter("mississippi").most_common(2))\nprint(random.randint(1, 6))',
          output: "[('i', 4), ('s', 4)]\n6",
          explanation: 'Counter counts frequencies automatically; random.seed() makes pseudo-random results reproducible.',
        },
        commonMistakes: [
          {
            mistake: 'Confusing `random.randint(a, b)` with `random.randrange(a, b)`',
            whyWrong: '`randint(1, 6)` INCLUDES 6 (`[1, 6]`), while `randrange(1, 6)` EXCLUDES 6 (`[1, 6)`) just like `range()`!',
            fix: 'Remember: randint = both inclusive; randrange = stop exclusive.',
          },
          {
            mistake: 'Assigning the return value of `random.shuffle(lst)`',
            whyWrong: 'Like `lst.sort()`, `random.shuffle(lst)` mutates in place and returns `None`!',
            fix: 'Call `random.shuffle(lst)` directly; use `random.sample(lst, k)` for a new sampled list.',
          },
          {
            mistake: 'Naming your own file `random.py` or `math.py`',
            whyWrong: 'Your file shadows the Standard Library module and causes AttributeError on imports!',
            fix: 'Never name scripts after standard library modules.',
          },
        ],
        rulesAndExceptions: [
          '`math.sqrt(x)` ALWAYS returns a `float` (even `math.sqrt(16)` is `4.0`) and raises ValueError for negative numbers.',
          '`math.floor(-2.1)` is `-3` whereas `int(-2.1)` is `-2`!',
          '`random.sample(pop, k)` samples WITHOUT replacement (unique items); `random.choices(pop, k=...)` samples WITH replacement.',
          '`string.ascii_lowercase` gives `"abcdefghijklmnopqrstuvwxyz"`; `string.digits` gives `"0123456789"`.',
        ],
        examAppearance: 'HIGH EXAM WEIGHT: randint vs randrange bounds, math.floor vs int on negatives, shuffle() returning None, Counter, import syntax.',
      },
    ],
    detailedExamples: [
      {
        level: 'Basic',
        title: 'math Module Essentials',
        code: 'import math\nprint(math.sqrt(25), math.gcd(24, 36), round(math.pi, 2))',
        output: '5.0 12 3.14',
        stepByStep: ['sqrt returns float 5.0; gcd returns 12; pi rounded to 2 decimals is 3.14.'],
      },
      {
        level: 'Intermediate',
        title: 'random.choice vs random.sample vs random.shuffle',
        code: 'import random\nrandom.seed(1)\ncards = [10, 20, 30, 40]\nprint(random.sample(cards, 2))\nrandom.shuffle(cards)\nprint(cards)',
        output: '[20, 10]\n[20, 10, 40, 30]',
        stepByStep: ['sample returns a NEW list of k unique items; shuffle mutates `cards` in-place (returns None).'],
      },
      {
        level: 'Tricky',
        title: 'math.floor(-3.2) vs int(-3.2)',
        code: 'import math\nprint(math.floor(-3.2), math.ceil(-3.2), int(-3.2))',
        output: '-4 -3 -3',
        stepByStep: ['floor goes toward -infinity (-4); ceil goes toward +infinity (-3); int truncates toward 0 (-3).'],
      },
      {
        level: 'Exam-oriented',
        title: 'collections.Counter & statistics',
        code: 'from collections import Counter\nimport statistics\ndata = [2, 4, 4, 4, 6]\nprint(statistics.mean(data), statistics.median(data), Counter(data)[4])',
        output: '4 4 3',
        stepByStep: ['mean=20/5=4; median=4; Counter counts 4 occurring 3 times.'],
      },
    ],
    shortNotes: {
      definitions: [
        { term: 'Module', def: 'A `.py` file containing Python definitions, functions, and variables.' },
        { term: 'Standard Library', def: 'Collection of built-in modules shipped with Python.' },
      ],
      syntax: [
        { label: 'Import', code: 'import mod | from mod import x | import mod as m' },
        { label: 'math', code: 'sqrt, ceil, floor, factorial, gcd, pow, pi, e' },
        { label: 'random', code: 'random(), randint(a,b), randrange(a,b,step), choice(seq), sample(seq,k), shuffle(lst)' },
        { label: 'statistics', code: 'mean, median, mode, stdev' },
        { label: 'datetime', code: 'datetime.date.today(), datetime.datetime.now()' },
      ],
      rules: [
        'random.random() returns float in [0.0, 1.0) (0.0 inclusive, 1.0 exclusive).',
        'random.randint(a, b) includes BOTH a and b; randrange(a, b) excludes b.',
        'random.shuffle(lst) returns None.',
        'math.sqrt(x) returns float and fails on negative x.',
      ],
      keyDifferences: [
        'randint(a, b) [a, b] vs randrange(a, b) [a, b).',
        'sample(seq, k) (without replacement, new list) vs choices(seq, k=n) (with replacement).',
        'math.floor(x) vs int(x) for negative floats.',
      ],
      commonMethods: [
        { name: 'math.ceil(x) / math.floor(x)', usage: 'Smallest int >= x / Largest int <= x' },
        { name: 'random.randint(a, b)', usage: 'Random int N with a <= N <= b' },
        { name: 'collections.Counter(it)', usage: 'Dict subclass counting hashable frequencies' },
        { name: 'statistics.mean(data)', usage: 'Arithmetic average' },
      ],
      importantExamples: [
        { title: 'Dice roll', code: 'random.randint(1, 6) == random.randrange(1, 7)', note: 'Both pick from {1..6}' },
      ],
      frequentlyTested: ['randint vs randrange', 'random.random() range [0.0, 1.0)', 'shuffle() returns None', 'math.sqrt() return type', 'math.floor on negatives'],
      commonErrors: ['lst = random.shuffle(lst) -> None', 'Shadowing module by naming script random.py', 'ValueError in math.sqrt(-1)'],
      quickRevision: [
        'randint(1, 6) includes 6; randrange(1, 6) stops at 5.',
        'random.random() is in [0.0, 1.0).',
        'math.floor(-2.3) is -3; int(-2.3) is -2.',
        'shuffle() mutates in place and returns None.',
      ],
    },
    importantPoints: {
      frequentlyTested: ['randint vs randrange', 'math.floor vs int', 'shuffle() vs sample()', 'Counter & statistics'],
      pythonRules: ['`math.pow(2, 3)` always returns `float` (`8.0`), whereas `2 ** 3` or built-in `pow(2, 3)` returns `int` (`8`)!'],
      trickyBehavior: ['`random.sample(seq, k)` raises ValueError if `k > len(seq)`.'],
      mcqTraps: ['Thinking `randint(1, 5)` excludes 5.', 'Thinking `math.sqrt(9)` returns `int` 3 (returns `3.0`!).'],
      importantSyntax: ['from datetime import date; date.today()'],
      similarDifferences: ['randint vs randrange', 'sample vs choices', 'math.floor vs int'],
      misconceptions: ['Thinking `import math` imports everything without needing `math.` prefix.'],
      optionalAdditional: ['`itertools.permutations` / `combinations` and `os.path` / `pathlib` are powerful stdlib tools for advanced problems.'],
    },
    comparisons: [
      {
        title: 'random.randint() versus random.randrange()',
        leftLabel: 'random.randint(a, b)',
        rightLabel: 'random.randrange(a, b, step=1)',
        rows: [
          { aspect: 'Upper bound b', left: 'Inclusive: a <= N <= b', right: 'Exclusive: a <= N < b' },
          { aspect: 'Step parameter?', left: 'No', right: 'Yes, supports optional step' },
          { aspect: 'Single argument?', left: 'No (requires both a and b)', right: 'Yes: randrange(5) picks 0..4' },
        ],
        exampleCode: 'import random\n# Equivalent 1..6 dice rolls:\nd1 = random.randint(1, 6)\nd2 = random.randrange(1, 7)',
        explanation: 'randint(a, b) is equivalent to randrange(a, b + 1).',
      },
      {
        title: 'math.floor(x) versus int(x)',
        leftLabel: 'math.floor(x)',
        rightLabel: 'int(x)',
        rows: [
          { aspect: 'Direction', left: 'Rounds down toward -infinity', right: 'Truncates toward 0' },
          { aspect: 'Positive float (3.9)', left: '3', right: '3' },
          { aspect: 'Negative float (-3.9)', left: '-4', right: '-3' },
        ],
        exampleCode: 'import math\nprint(math.floor(-3.2), int(-3.2))  # -4 -3',
        explanation: 'They agree on positive numbers and exact integers, but differ on negative non-integers!',
      },
    ],
    quickRevisionBullets: [
      'randint(a, b) includes b; randrange(a, b) excludes b.',
      'math.sqrt() and math.pow() always return float.',
      'random.shuffle() mutates in place and returns None.',
      'Never name your file math.py or random.py.',
    ],
  },
];
