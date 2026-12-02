import type { OutputQuestion } from '../../types/syllabus';

export const OUTPUT_QUESTIONS: OutputQuestion[] = [
  {
    id: 'out_01',
    chapterId: 1,
    topicId: 'intro_python',
    difficulty: 'Beginner',
    title: 'print() sep and end Trace',
    code: `a = "Py"
b = "AI"
print(a, b, sep="-", end="!")
print("Go")`,
    expectedOutput: 'Py-AI!Go',
    explanation: 'sep="-" places a hyphen between a and b, and end="!" appends ! instead of a newline, so "Go" continues on the same line.',
    traceSteps: [
      { line: 1, codeLine: 'a = "Py"', variables: { a: '"Py"' }, outputSoFar: '', explanation: 'Binds variable a to "Py".' },
      { line: 2, codeLine: 'b = "AI"', variables: { a: '"Py"', b: '"AI"' }, outputSoFar: '', explanation: 'Binds variable b to "AI".' },
      { line: 3, codeLine: 'print(a, b, sep="-", end="!")', variables: { a: '"Py"', b: '"AI"' }, outputSoFar: 'Py-AI!', explanation: 'Joins a and b with "-", ends with "!" (no newline).' },
      { line: 4, codeLine: 'print("Go")', variables: { a: '"Py"', b: '"AI"' }, outputSoFar: 'Py-AI!Go', explanation: 'Prints "Go" right after "!" on the same line.' },
    ],
  },
  {
    id: 'out_02',
    chapterId: 1,
    topicId: 'data_types',
    difficulty: 'Easy',
    title: 'Nested print() & Boolean Arithmetic',
    code: `x = True + True
print(print(x))`,
    expectedOutput: '2\nNone',
    explanation: 'True behaves as 1 in arithmetic so x becomes 2. Inner print(2) outputs 2 and returns None, which outer print() outputs.',
    traceSteps: [
      { line: 1, codeLine: 'x = True + True', variables: { x: '2' }, outputSoFar: '', explanation: '1 + 1 evaluates to int 2.' },
      { line: 2, codeLine: 'print(print(x))', variables: { x: '2' }, outputSoFar: '2\nNone', explanation: 'Inner print(2) prints 2 and returns None; outer print(None) prints None.' },
    ],
  },
  {
    id: 'out_03',
    chapterId: 2,
    topicId: 'sequence_instructions',
    difficulty: 'Easy',
    title: 'Simultaneous Tuple Assignment Order',
    code: `a = 4
b = 7
a, b = b + 1, a * 2
print(a, b)`,
    expectedOutput: '8 8',
    explanation: 'Right-hand side evaluates first using old values (b+1=8, a*2=8), then assigns a=8 and b=8.',
    traceSteps: [
      { line: 1, codeLine: 'a = 4', variables: { a: '4' }, outputSoFar: '', explanation: 'Initializes a to 4.' },
      { line: 2, codeLine: 'b = 7', variables: { a: '4', b: '7' }, outputSoFar: '', explanation: 'Initializes b to 7.' },
      { line: 3, codeLine: 'a, b = b + 1, a * 2', variables: { a: '8', b: '8' }, outputSoFar: '', explanation: 'RHS computes (7+1, 4*2) = (8, 8) before assigning a and b.' },
      { line: 4, codeLine: 'print(a, b)', variables: { a: '8', b: '8' }, outputSoFar: '8 8', explanation: 'Prints 8 8.' },
    ],
  },
  {
    id: 'out_04',
    chapterId: 2,
    topicId: 'sequence_instructions',
    difficulty: 'Intermediate',
    title: 'Arithmetic Swap Trace',
    code: `x = 12
y = 5
x = x + y
y = x - y
x = x - y
print(x, y)`,
    expectedOutput: '5 12',
    explanation: 'Classic swap without a temporary variable swaps 12 and 5 to 5 and 12.',
    traceSteps: [
      { line: 1, codeLine: 'x = 12', variables: { x: '12' }, outputSoFar: '', explanation: 'x = 12' },
      { line: 2, codeLine: 'y = 5', variables: { x: '12', y: '5' }, outputSoFar: '', explanation: 'y = 5' },
      { line: 3, codeLine: 'x = x + y', variables: { x: '17', y: '5' }, outputSoFar: '', explanation: 'x becomes 12 + 5 = 17.' },
      { line: 4, codeLine: 'y = x - y', variables: { x: '17', y: '12' }, outputSoFar: '', explanation: 'y becomes 17 - 5 = 12.' },
      { line: 5, codeLine: 'x = x - y', variables: { x: '5', y: '12' }, outputSoFar: '', explanation: 'x becomes 17 - 12 = 5.' },
      { line: 6, codeLine: 'print(x, y)', variables: { x: '5', y: '12' }, outputSoFar: '5 12', explanation: 'Prints swapped values 5 12.' },
    ],
  },
  {
    id: 'out_05',
    chapterId: 3,
    topicId: 'type_conversions',
    difficulty: 'Easy',
    title: 'Truncation & Truthiness Trap',
    code: `a = int(-3.9)
b = bool("0")
c = int(float("7.8"))
print(a, b, c)`,
    expectedOutput: '-3 True 7',
    explanation: 'int(-3.9) truncates toward zero to -3; "0" is a non-empty string so bool("0") is True; int(float("7.8")) is 7.',
    traceSteps: [
      { line: 1, codeLine: 'a = int(-3.9)', variables: { a: '-3' }, outputSoFar: '', explanation: 'int() truncates toward 0 -> -3.' },
      { line: 2, codeLine: 'b = bool("0")', variables: { a: '-3', b: 'True' }, outputSoFar: '', explanation: 'Non-empty string "0" is truthy -> True.' },
      { line: 3, codeLine: 'c = int(float("7.8"))', variables: { a: '-3', b: 'True', c: '7' }, outputSoFar: '', explanation: 'float("7.8") -> 7.8 -> int(7.8) -> 7.' },
      { line: 4, codeLine: 'print(a, b, c)', variables: { a: '-3', b: 'True', c: '7' }, outputSoFar: '-3 True 7', explanation: 'Prints -3 True 7.' },
    ],
  },
  {
    id: 'out_06',
    chapterId: 4,
    topicId: 'operators',
    difficulty: 'Intermediate',
    title: 'Precedence, Negative // & Short-Circuit',
    code: `p = -9 // 4
q = 2 ** 3 ** 2
r = 0 or "AI" and "Lab"
print(p, q, r)`,
    expectedOutput: '-3 512 Lab',
    explanation: '-9 // 4 floors -2.25 to -3. 2**3**2 is right-associative (2**9=512). `and` precedes `or`, so 0 or ("AI" and "Lab") yields "Lab".',
    traceSteps: [
      { line: 1, codeLine: 'p = -9 // 4', variables: { p: '-3' }, outputSoFar: '', explanation: '-9 / 4 = -2.25; floor is -3.' },
      { line: 2, codeLine: 'q = 2 ** 3 ** 2', variables: { p: '-3', q: '512' }, outputSoFar: '', explanation: '3**2 = 9, then 2**9 = 512.' },
      { line: 3, codeLine: 'r = 0 or "AI" and "Lab"', variables: { p: '-3', q: '512', r: '"Lab"' }, outputSoFar: '', explanation: '"AI" and "Lab" -> "Lab"; 0 or "Lab" -> "Lab".' },
      { line: 4, codeLine: 'print(p, q, r)', variables: { p: '-3', q: '512', r: '"Lab"' }, outputSoFar: '-3 512 Lab', explanation: 'Prints -3 512 Lab.' },
    ],
  },
  {
    id: 'out_07',
    chapterId: 4,
    topicId: 'operators',
    difficulty: 'Advanced',
    title: 'Unary Minus vs Power & Chained Comparison',
    code: `a = -2 ** 4
b = 1 < 5 > 3
print(a, b)`,
    expectedOutput: '-16 True',
    explanation: '** binds tighter than unary -, so -2**4 is -(2**4) = -16. Chained comparison 1 < 5 and 5 > 3 is True.',
    traceSteps: [
      { line: 1, codeLine: 'a = -2 ** 4', variables: { a: '-16' }, outputSoFar: '', explanation: 'Evaluates -(2**4) = -16.' },
      { line: 2, codeLine: 'b = 1 < 5 > 3', variables: { a: '-16', b: 'True' }, outputSoFar: '', explanation: '(1 < 5) and (5 > 3) -> True and True -> True.' },
      { line: 3, codeLine: 'print(a, b)', variables: { a: '-16', b: 'True' }, outputSoFar: '-16 True', explanation: 'Prints -16 True.' },
    ],
  },
  {
    id: 'out_08',
    chapterId: 5,
    topicId: 'conditions',
    difficulty: 'Intermediate',
    title: 'Independent if vs elif Ladder',
    code: `x = 12
if x > 5:
    print("A", end=" ")
if x > 10:
    print("B", end=" ")
elif x > 8:
    print("C")
else:
    print("D")`,
    expectedOutput: 'A B ',
    explanation: 'First `if` runs ("A "). Second `if` is True ("B "), so its paired `elif` and `else` are skipped.',
    traceSteps: [
      { line: 1, codeLine: 'x = 12', variables: { x: '12' }, outputSoFar: '', explanation: 'x = 12' },
      { line: 2, codeLine: 'if x > 5:', variables: { x: '12' }, outputSoFar: '', explanation: '12 > 5 is True.' },
      { line: 3, codeLine: 'print("A", end=" ")', variables: { x: '12' }, outputSoFar: 'A ', explanation: 'Prints "A ".' },
      { line: 4, codeLine: 'if x > 10:', variables: { x: '12' }, outputSoFar: 'A ', explanation: 'Independent `if`: 12 > 10 is True.' },
      { line: 5, codeLine: 'print("B", end=" ")', variables: { x: '12' }, outputSoFar: 'A B ', explanation: 'Prints "B " and skips elif/else.' },
    ],
  },
  {
    id: 'out_09',
    chapterId: 6,
    topicId: 'loops',
    difficulty: 'Intermediate',
    title: 'Digit Reversal while Loop',
    code: `n = 125
rev = 0
while n > 0:
    rev = rev * 10 + n % 10
    n //= 10
print(rev)`,
    expectedOutput: '521',
    explanation: 'Extracts digits 5, 2, 1 from right to left and builds rev = 521.',
    traceSteps: [
      { line: 1, codeLine: 'n = 125; rev = 0', variables: { n: '125', rev: '0' }, outputSoFar: '', explanation: 'Initialize n=125, rev=0.' },
      { line: 4, codeLine: 'Iter 1: rev = 0*10 + 5', variables: { n: '12', rev: '5' }, outputSoFar: '', explanation: '125%10=5 -> rev=5, n=12.' },
      { line: 4, codeLine: 'Iter 2: rev = 5*10 + 2', variables: { n: '1', rev: '52' }, outputSoFar: '', explanation: '12%10=2 -> rev=52, n=1.' },
      { line: 4, codeLine: 'Iter 3: rev = 52*10 + 1', variables: { n: '0', rev: '521' }, outputSoFar: '', explanation: '1%10=1 -> rev=521, n=0.' },
      { line: 6, codeLine: 'print(rev)', variables: { n: '0', rev: '521' }, outputSoFar: '521', explanation: 'Loop ends when n=0; prints 521.' },
    ],
  },
  {
    id: 'out_10',
    chapterId: 6,
    topicId: 'loops',
    difficulty: 'Advanced',
    title: 'for-else Without and With break',
    code: `for i in range(3):
    if i == 5:
        break
    print(i, end=" ")
else:
    print("OK")`,
    expectedOutput: '0 1 2 OK',
    explanation: 'Because i never equals 5, break never executes, so the loop finishes normally and runs the else block.',
    traceSteps: [
      { line: 1, codeLine: 'i = 0', variables: { i: '0' }, outputSoFar: '0 ', explanation: 'i=0 != 5 -> prints 0 ' },
      { line: 1, codeLine: 'i = 1', variables: { i: '1' }, outputSoFar: '0 1 ', explanation: 'i=1 != 5 -> prints 1 ' },
      { line: 1, codeLine: 'i = 2', variables: { i: '2' }, outputSoFar: '0 1 2 ', explanation: 'i=2 != 5 -> prints 2 ' },
      { line: 6, codeLine: 'print("OK")', variables: { i: '2' }, outputSoFar: '0 1 2 OK', explanation: 'No break occurred -> else prints OK.' },
    ],
  },
  {
    id: 'out_11',
    chapterId: 7,
    topicId: 'string_methods',
    difficulty: 'Intermediate',
    title: 'String Slicing, strip() & count()',
    code: `s = "xxababa xx"
t = s.strip("x ")
print(t)
print(t.count("aba"))`,
    expectedOutput: 'ababa\n1',
    explanation: 'strip("x ") removes leading/trailing "x" and " ", giving "ababa". count("aba") is non-overlapping, so it finds 1 occurrence.',
    traceSteps: [
      { line: 1, codeLine: 's = "xxababa xx"', variables: { s: '"xxababa xx"' }, outputSoFar: '', explanation: 'Sets s.' },
      { line: 2, codeLine: 't = s.strip("x ")', variables: { s: '"xxababa xx"', t: '"ababa"' }, outputSoFar: '', explanation: 'Strips "x" and " " from both ends -> "ababa".' },
      { line: 3, codeLine: 'print(t)', variables: { t: '"ababa"' }, outputSoFar: 'ababa', explanation: 'Prints ababa.' },
      { line: 4, codeLine: 'print(t.count("aba"))', variables: { t: '"ababa"' }, outputSoFar: 'ababa\n1', explanation: 'Non-overlapping matches of "aba" in "ababa" -> 1.' },
    ],
  },
  {
    id: 'out_12',
    chapterId: 8,
    topicId: 'nested_loops',
    difficulty: 'Intermediate',
    title: 'Nested Loop with Inner break & continue',
    code: `for i in range(1, 4):
    for j in range(1, 4):
        if j == 2:
            continue
        if i + j == 4:
            break
        print(f"{i}{j}", end=" ")`,
    expectedOutput: '11 21 23 ',
    explanation: 'For i=1: j=1 prints "11 ", j=2 continues, j=3 hits 1+3==4 and breaks. For i=2: j=1 prints "21 ", j=2 continues, j=3 prints "23 ". For i=3: j=1 hits 3+1==4 and breaks immediately.',
    traceSteps: [
      { line: 1, codeLine: 'i = 1, j = 1', variables: { i: '1', j: '1' }, outputSoFar: '11 ', explanation: 'j!=2 and 1+1!=4 -> prints 11 ' },
      { line: 3, codeLine: 'i = 1, j = 2..3', variables: { i: '1', j: '3' }, outputSoFar: '11 ', explanation: 'j=2 continues; j=3 has 1+3==4 -> breaks inner loop.' },
      { line: 6, codeLine: 'i = 2, j = 1', variables: { i: '2', j: '1' }, outputSoFar: '11 21 ', explanation: '2+1=3 != 4 -> prints 21 ' },
      { line: 6, codeLine: 'i = 2, j = 2..3', variables: { i: '2', j: '3' }, outputSoFar: '11 21 23 ', explanation: 'j=2 continues; j=3 has 2+3=5 != 4 -> prints 23 ' },
      { line: 5, codeLine: 'i = 3, j = 1', variables: { i: '3', j: '1' }, outputSoFar: '11 21 23 ', explanation: '3+1==4 -> breaks inner loop immediately!' },
    ],
  },
  {
    id: 'out_13',
    chapterId: 9,
    topicId: 'string_comparison',
    difficulty: 'Easy',
    title: 'Lexicographical Comparison & ord/chr',
    code: `print("10" < "2", "Zoo" < "ant")
print(chr(ord("A") + 3))`,
    expectedOutput: 'True True\nD',
    explanation: '"1" < "2" (49 < 50) is True; "Z" < "a" (90 < 97) is True. ord("A")=65, 65+3=68 -> "D".',
    traceSteps: [
      { line: 1, codeLine: 'print("10" < "2", "Zoo" < "ant")', variables: {}, outputSoFar: 'True True', explanation: 'Character-by-character Unicode comparison.' },
      { line: 2, codeLine: 'print(chr(ord("A") + 3))', variables: {}, outputSoFar: 'True True\nD', explanation: '65 + 3 = 68 -> chr(68) = "D".' },
    ],
  },
  {
    id: 'out_14',
    chapterId: 10,
    topicId: 'lists',
    difficulty: 'Intermediate',
    title: 'Aliasing, Shallow Copy & In-Place +=',
    code: `a = [1, 2]
b = a
c = a[:]
a += [3]
c[0] = 99
print(a, b, c)`,
    expectedOutput: '[1, 2, 3] [1, 2, 3] [99, 2]',
    explanation: 'b aliases a, so in-place += updates both a and b. c is a shallow copy, so modifying c[0] affects only c.',
    traceSteps: [
      { line: 1, codeLine: 'a = [1, 2]', variables: { a: '[1, 2]' }, outputSoFar: '', explanation: 'Creates list [1, 2].' },
      { line: 2, codeLine: 'b = a', variables: { a: '[1, 2]', b: '[1, 2] (alias)' }, outputSoFar: '', explanation: 'b points to same list as a.' },
      { line: 3, codeLine: 'c = a[:]', variables: { a: '[1, 2]', b: '[1, 2]', c: '[1, 2] (copy)' }, outputSoFar: '', explanation: 'c is a separate shallow copy.' },
      { line: 4, codeLine: 'a += [3]', variables: { a: '[1, 2, 3]', b: '[1, 2, 3]', c: '[1, 2]' }, outputSoFar: '', explanation: '+= mutates a in place; b sees [1, 2, 3].' },
      { line: 5, codeLine: 'c[0] = 99', variables: { a: '[1, 2, 3]', b: '[1, 2, 3]', c: '[99, 2]' }, outputSoFar: '', explanation: 'Updates only c[0].' },
      { line: 6, codeLine: 'print(a, b, c)', variables: { a: '[1, 2, 3]', b: '[1, 2, 3]', c: '[99, 2]' }, outputSoFar: '[1, 2, 3] [1, 2, 3] [99, 2]', explanation: 'Prints all three lists.' },
    ],
  },
  {
    id: 'out_15',
    chapterId: 11,
    topicId: 'lists_and_strings',
    difficulty: 'Intermediate',
    title: 'split() vs split(" ") and join()',
    code: `s = "AI  ML"
print(s.split())
print(s.split(" "))
print("-".join(s.split()[::-1]))`,
    expectedOutput: "['AI', 'ML']\n['AI', '', 'ML']\nML-AI",
    explanation: 'split() collapses two spaces; split(" ") preserves an empty "" token; reversing words and joining gives "ML-AI".',
    traceSteps: [
      { line: 1, codeLine: 's = "AI  ML"', variables: { s: '"AI  ML"' }, outputSoFar: '', explanation: 'Note two spaces between AI and ML.' },
      { line: 2, codeLine: 'print(s.split())', variables: { s: '"AI  ML"' }, outputSoFar: "['AI', 'ML']", explanation: 'No-arg split() collapses whitespace.' },
      { line: 3, codeLine: 'print(s.split(" "))', variables: { s: '"AI  ML"' }, outputSoFar: "['AI', 'ML']\n['AI', '', 'ML']", explanation: 'Explicit " " leaves "" between the two spaces.' },
      { line: 4, codeLine: 'print("-".join(s.split()[::-1]))', variables: { s: '"AI  ML"' }, outputSoFar: "['AI', 'ML']\n['AI', '', 'ML']\nML-AI", explanation: 'Reverses ["AI", "ML"] -> ["ML", "AI"] and joins with "-".' },
    ],
  },
  {
    id: 'out_16',
    chapterId: 12,
    topicId: 'functions',
    difficulty: 'Intermediate',
    title: 'Mutable Default Argument & Scope',
    code: `def add(v, box=[]):
    box.append(v)
    return box

print(add(10))
print(add(20))
print(add(30, []))`,
    expectedOutput: '[10]\n[10, 20]\n[30]',
    explanation: 'First two calls share the default list created at def time. Third call passes an explicit fresh [], leaving the default list at [10, 20].',
    traceSteps: [
      { line: 1, codeLine: 'def add(v, box=[]):', variables: { default_box: '[]' }, outputSoFar: '', explanation: 'Default list [] created once at function definition.' },
      { line: 5, codeLine: 'print(add(10))', variables: { default_box: '[10]' }, outputSoFar: '[10]', explanation: 'Appends 10 to default box.' },
      { line: 6, codeLine: 'print(add(20))', variables: { default_box: '[10, 20]' }, outputSoFar: '[10]\n[10, 20]', explanation: 'Reuses same default box -> [10, 20].' },
      { line: 7, codeLine: 'print(add(30, []))', variables: { default_box: '[10, 20]', arg_box: '[30]' }, outputSoFar: '[10]\n[10, 20]\n[30]', explanation: 'Explicit [] overrides default -> [30].' },
    ],
  },
  {
    id: 'out_17',
    chapterId: 12,
    topicId: 'functions',
    difficulty: 'Advanced',
    title: 'Recursion Trace (Before & After Call)',
    code: `def trace(n):
    if n == 0:
        return
    print(n, end="")
    trace(n - 1)
    print(n, end="")

trace(3)`,
    expectedOutput: '321123',
    explanation: 'Prints n while descending (3, 2, 1), hits base case 0, then prints n while unwinding (1, 2, 3).',
    traceSteps: [
      { line: 4, codeLine: 'trace(3) prints 3, calls trace(2)', variables: { n: '3' }, outputSoFar: '3', explanation: 'Pre-recursion print(3).' },
      { line: 4, codeLine: 'trace(2) prints 2, calls trace(1)', variables: { n: '2' }, outputSoFar: '32', explanation: 'Pre-recursion print(2).' },
      { line: 4, codeLine: 'trace(1) prints 1, calls trace(0)', variables: { n: '1' }, outputSoFar: '321', explanation: 'Pre-recursion print(1).' },
      { line: 3, codeLine: 'trace(0) returns', variables: { n: '0' }, outputSoFar: '321', explanation: 'Base case hit.' },
      { line: 6, codeLine: 'Unwind trace(1) -> trace(2) -> trace(3)', variables: { n: '3' }, outputSoFar: '321123', explanation: 'Post-recursion prints 1, then 2, then 3.' },
    ],
  },
  {
    id: 'out_18',
    chapterId: 13,
    topicId: 'built_in_functions',
    difficulty: 'Intermediate',
    title: 'round(), sorted(), zip() Exhaustion',
    code: `print(round(2.5), round(3.5))
z = zip([1, 2], ["a", "b", "c"])
print(list(z))
print(list(z))`,
    expectedOutput: "2 4\n[(1, 'a'), (2, 'b')]\n[]",
    explanation: 'round() uses round-half-to-even (2, 4). zip() stops at shorter list (2 items) and exhausts after the first list(z) call.',
    traceSteps: [
      { line: 1, codeLine: 'print(round(2.5), round(3.5))', variables: {}, outputSoFar: '2 4', explanation: 'Both round to nearest even integer: 2 and 4.' },
      { line: 2, codeLine: 'z = zip([1, 2], ["a", "b", "c"])', variables: { z: '<zip iterator>' }, outputSoFar: '2 4', explanation: 'Creates lazy zip iterator of length 2.' },
      { line: 3, codeLine: 'print(list(z))', variables: { z: '<exhausted>' }, outputSoFar: "2 4\n[(1, 'a'), (2, 'b')]", explanation: 'Consumes all 2 pairs.' },
      { line: 4, codeLine: 'print(list(z))', variables: { z: '<exhausted>' }, outputSoFar: "2 4\n[(1, 'a'), (2, 'b')]\n[]", explanation: 'Iterator is already exhausted -> [].' },
    ],
  },
  {
    id: 'out_19',
    chapterId: 14,
    topicId: 'list_methods',
    difficulty: 'Intermediate',
    title: 'append vs extend & Mutable Tuple Element',
    code: `a = [1, 2]
a.append([3])
a.extend("hi")
t = (10, a)
a.pop(0)
print(t)`,
    expectedOutput: "(10, [2, [3], 'h', 'i'])",
    explanation: 'append([3]) nests [3]; extend("hi") adds "h" and "i"; pop(0) removes 1 from a; t holds a reference to a so it reflects the changes.',
    traceSteps: [
      { line: 1, codeLine: 'a = [1, 2]', variables: { a: '[1, 2]' }, outputSoFar: '', explanation: 'Initial list.' },
      { line: 2, codeLine: 'a.append([3])', variables: { a: '[1, 2, [3]]' }, outputSoFar: '', explanation: 'Appends [3] as single element.' },
      { line: 3, codeLine: 'a.extend("hi")', variables: { a: "[1, 2, [3], 'h', 'i']" }, outputSoFar: '', explanation: 'Extends with chars "h", "i".' },
      { line: 4, codeLine: 't = (10, a)', variables: { t: "(10, a)" }, outputSoFar: '', explanation: 'Tuple t references list a.' },
      { line: 5, codeLine: 'a.pop(0)', variables: { a: "[2, [3], 'h', 'i']" }, outputSoFar: '', explanation: 'Removes index 0 (1).' },
      { line: 6, codeLine: 'print(t)', variables: { t: "(10, [2, [3], 'h', 'i'])" }, outputSoFar: "(10, [2, [3], 'h', 'i'])", explanation: 'Prints updated tuple.' },
    ],
  },
  {
    id: 'out_20',
    chapterId: 15,
    topicId: 'sets',
    difficulty: 'Intermediate',
    title: 'Set Algebra & Bool/Int Equivalence',
    code: `s = {1, True, 1.0, 2}
a = {2, 3, 4}
print(len(s), sorted(s ^ a))`,
    expectedOutput: '2 [1, 3, 4]',
    explanation: '1 == True == 1.0 collapse to {1, 2} (len 2). Symmetric difference {1, 2} ^ {2, 3, 4} is {1, 3, 4}.',
    traceSteps: [
      { line: 1, codeLine: 's = {1, True, 1.0, 2}', variables: { s: '{1, 2}' }, outputSoFar: '', explanation: '1, True, 1.0 hash identically -> {1, 2}.' },
      { line: 2, codeLine: 'a = {2, 3, 4}', variables: { s: '{1, 2}', a: '{2, 3, 4}' }, outputSoFar: '', explanation: 'Set a created.' },
      { line: 3, codeLine: 'print(len(s), sorted(s ^ a))', variables: {}, outputSoFar: '2 [1, 3, 4]', explanation: 'len(s)=2; {1,2}^{2,3,4} = {1,3,4}.' },
    ],
  },
  {
    id: 'out_21',
    chapterId: 16,
    topicId: 'dictionaries',
    difficulty: 'Intermediate',
    title: 'Dictionary Frequency & Key Collision',
    code: `d = {1: "int", True: "bool"}
d[2] = d.get(2, 0) + 5
print(len(d), d[1], 5 in d)`,
    expectedOutput: '2 bool False',
    explanation: 'True overwrites key 1\'s value to "bool". get(2, 0)+5 inserts 2: 5. `5 in d` checks KEYS (not values), so False!',
    traceSteps: [
      { line: 1, codeLine: 'd = {1: "int", True: "bool"}', variables: { d: "{1: 'bool'}" }, outputSoFar: '', explanation: 'True == 1 collides with key 1 and updates value to "bool".' },
      { line: 2, codeLine: 'd[2] = d.get(2, 0) + 5', variables: { d: "{1: 'bool', 2: 5}" }, outputSoFar: '', explanation: 'get(2, 0) returns 0 -> d[2] = 5.' },
      { line: 3, codeLine: 'print(len(d), d[1], 5 in d)', variables: {}, outputSoFar: '2 bool False', explanation: 'len=2, d[1]="bool", 5 is a value not a key -> False.' },
    ],
  },
  {
    id: 'out_22',
    chapterId: 17,
    topicId: 'stdlib',
    difficulty: 'Intermediate',
    title: 'math.floor vs int & Counter',
    code: `import math
from collections import Counter
print(math.floor(-3.2), int(-3.2))
c = Counter("banana")
print(c["a"], c["z"])`,
    expectedOutput: '-4 -3\n3 0',
    explanation: 'math.floor(-3.2) rounds down to -4 while int(-3.2) truncates to -3. Counter returns 3 for "a" and 0 (no KeyError) for missing "z".',
    traceSteps: [
      { line: 3, codeLine: 'print(math.floor(-3.2), int(-3.2))', variables: {}, outputSoFar: '-4 -3', explanation: 'floor -> -4; int -> -3.' },
      { line: 4, codeLine: 'c = Counter("banana")', variables: { c: "{'a':3,'n':2,'b':1}" }, outputSoFar: '-4 -3', explanation: 'Counts character frequencies.' },
      { line: 5, codeLine: 'print(c["a"], c["z"])', variables: {}, outputSoFar: '-4 -3\n3 0', explanation: 'Missing key "z" returns 0.' },
    ],
  },
];
