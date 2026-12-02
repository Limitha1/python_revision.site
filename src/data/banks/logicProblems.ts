import type { LogicProblem } from '../../types/syllabus';

export const LOGIC_PROBLEMS: LogicProblem[] = [
  {
    id: 'logic_01',
    chapterId: 3,
    topicId: 'type_conversions',
    difficulty: 'Beginner',
    title: 'Seconds to Hours-Minutes-Seconds',
    problemStatement: 'Given total seconds `S` as an integer, convert it into `H:M:S` format (hours, remaining minutes, remaining seconds).',
    inputFormat: 'Single integer S (0 <= S <= 100000).',
    outputFormat: 'Three integers formatted as H:M:S.',
    constraints: 'S >= 0',
    sampleInput: '3665',
    sampleOutput: '1:1:5',
    conceptRequired: 'Floor division // and Modulo %',
    steps: {
      understand: 'One hour has 3600 seconds; one minute has 60 seconds. Break total seconds sequentially from largest unit to smallest.',
      identifyInput: 'One integer S read via int(input()).',
      identifyOutput: 'Hours H, Minutes M (0..59), Seconds sec (0..59) separated by colons.',
      manualSample: 'S = 3665: 3665 // 3600 = 1 hour. Remainder = 3665 % 3600 = 65s. 65 // 60 = 1 min. 65 % 60 = 5s -> 1:1:5.',
      developLogic: 'h = s // 3600; rem = s % 3600; m = rem // 60; sec = rem % 60.',
      pseudocode: 'READ s\nh = s // 3600\nrem = s % 3600\nm = rem // 60\nsec = rem % 60\nPRINT h:m:sec',
      edgeCases: 'S = 0 should print 0:0:0; S = 59 should print 0:0:59.',
    },
    hints: [
      'Think about how many seconds are in 1 hour (3600) and 1 minute (60).',
      'Use `//` to extract whole hours, then `%` to get the leftover seconds before computing minutes.',
      'h = s // 3600; rem = s % 3600; m = rem // 60; sec = rem % 60; print(f"{h}:{m}:{sec}")',
    ],
    solutionCode: `s = int(input())
h = s // 3600
rem = s % 3600
m = rem // 60
sec = rem % 60
print(f"{h}:{m}:{sec}")`,
    solutionExplanation: 'Floor division extracts whole units and modulo isolates the remainder for the next smaller unit.',
  },
  {
    id: 'logic_02',
    chapterId: 5,
    topicId: 'conditions',
    difficulty: 'Easy',
    title: 'Second Largest of Three Numbers',
    problemStatement: 'Given three distinct integers a, b, and c, find the second largest number without sorting a list.',
    inputFormat: 'Three integers on separate lines.',
    outputFormat: 'Single integer: the second largest.',
    constraints: 'a, b, c are integers.',
    sampleInput: '12\n25\n18',
    sampleOutput: '18',
    conceptRequired: 'Compound boolean conditions / nested conditionals',
    steps: {
      understand: 'The second largest value is greater than one number and smaller than the other.',
      identifyInput: 'Three integers a, b, c.',
      identifyOutput: 'The middle value among a, b, c.',
      manualSample: 'For 12, 25, 18: 18 lies between 12 and 25, so output 18.',
      developLogic: 'Check if `a` lies between `b` and `c`: `(b <= a <= c) or (c <= a <= b)`. Similarly check `b`; else `c`.',
      pseudocode: 'IF (b <= a <= c) OR (c <= a <= b): PRINT a\nELIF (a <= b <= c) OR (c <= b <= a): PRINT b\nELSE: PRINT c',
      edgeCases: 'Works even when two numbers are equal (e.g., 10, 10, 5 -> 10) thanks to `<=`.',
    },
    hints: [
      'A number is the middle/second-largest if it lies between the other two.',
      'Notice there are two orders: b <= a <= c OR c <= a <= b.',
      'Use chained comparisons `(b <= a <= c or c <= a <= b)` in an if-elif-else ladder.',
    ],
    solutionCode: `a = int(input())
b = int(input())
c = int(input())
if (b <= a <= c) or (c <= a <= b):
    print(a)
elif (a <= b <= c) or (c <= b <= a):
    print(b)
else:
    print(c)`,
    solutionExplanation: 'Chained comparisons cleanly test both ascending and descending middle bounds.',
  },
  {
    id: 'logic_03',
    chapterId: 6,
    topicId: 'loops',
    difficulty: 'Easy',
    title: 'Armstrong Number Checker',
    problemStatement: 'A 3-digit (or k-digit) Armstrong number equals the sum of each digit raised to the power of the number of digits `k` (e.g., 153 = 1^3 + 5^3 + 3^3). Check whether `n` is an Armstrong number.',
    inputFormat: 'Single positive integer n.',
    outputFormat: 'Print "Armstrong" or "Not Armstrong".',
    constraints: 'n >= 1',
    sampleInput: '153',
    sampleOutput: 'Armstrong',
    conceptRequired: 'While loop digit extraction, counters, and accumulators',
    steps: {
      understand: 'Save original n, count digits k, extract every digit d, accumulate d ** k, and compare sum with original n.',
      identifyInput: 'Positive integer n.',
      identifyOutput: '"Armstrong" or "Not Armstrong".',
      manualSample: 'n = 153 -> k = 3. 1**3 + 5**3 + 3**3 = 1 + 125 + 27 = 153 == 153 -> Armstrong.',
      developLogic: 'Save `orig = n`. `k = len(str(n))`. Loop while `temp > 0`: add `(temp % 10) ** k` to `total`, then `temp //= 10`.',
      pseudocode: 'k = digit count of n\ntotal = 0; temp = n\nWHILE temp > 0:\n    total += (temp % 10) ** k\n    temp //= 10\nIF total == n: PRINT "Armstrong" ELSE: PRINT "Not Armstrong"',
      edgeCases: 'Single-digit numbers (1..9) are all Armstrong numbers; never overwrite original `n` before comparing!',
    },
    hints: [
      'Remember to keep a copy of `n` before dividing it down to 0 in the while loop!',
      'Find the number of digits k first (using `len(str(n))` or a counting loop).',
      'Extract digits via `d = temp % 10`, add `d ** k` to `total`, and update `temp //= 10`.',
    ],
    solutionCode: `n = int(input())
k = len(str(n))
temp = n
total = 0
while temp > 0:
    d = temp % 10
    total += d ** k
    temp //= 10
print("Armstrong" if total == n else "Not Armstrong")`,
    solutionExplanation: 'Preserving original n in temp allows final comparison after extracting all digits.',
  },
  {
    id: 'logic_04',
    chapterId: 8,
    topicId: 'nested_loops',
    difficulty: 'Intermediate',
    title: 'Centered Pyramid Pattern',
    problemStatement: 'Given integer `n`, print a centered pyramid of `*` with `n` rows (row `i` has `n - i` leading spaces and `2*i - 1` stars).',
    inputFormat: 'Integer n (1 <= n <= 20).',
    outputFormat: 'n lines forming a star pyramid.',
    constraints: '1 <= n <= 20',
    sampleInput: '3',
    sampleOutput: '  *\n ***\n*****',
    conceptRequired: 'Nested loops / pattern spacing math',
    steps: {
      understand: 'Each row needs decreasing leading spaces followed by odd counts of stars: 1, 3, 5, ...',
      identifyInput: 'Integer n.',
      identifyOutput: 'n lines with leading spaces and stars (no trailing spaces needed).',
      manualSample: 'n=3: row 1 -> 2 spaces + 1 star; row 2 -> 1 space + 3 stars; row 3 -> 0 spaces + 5 stars.',
      developLogic: 'For row i from 1 to n: print (n - i) spaces, then (2 * i - 1) stars.',
      pseudocode: 'FOR i in 1..n:\n    PRINT (n - i) spaces + (2 * i - 1) stars',
      edgeCases: 'n = 1 prints just "*".',
    },
    hints: [
      'Count spaces and stars separately for row i = 1, 2, ..., n.',
      'Spaces formula is `n - i`; stars formula is `2 * i - 1`.',
      'Use `print(" " * (n - i) + "*" * (2 * i - 1))` or two inner loops.',
    ],
    solutionCode: `n = int(input())
for i in range(1, n + 1):
    for _ in range(n - i):
        print(" ", end="")
    for _ in range(2 * i - 1):
        print("*", end="")
    print()`,
    solutionExplanation: 'Two inner loops print exact leading spaces and odd star counts per row.',
  },
  {
    id: 'logic_05',
    chapterId: 10,
    topicId: 'lists',
    difficulty: 'Intermediate',
    title: 'Second Largest Element in a List (Single Pass)',
    problemStatement: 'Given a space-separated list of integers, find the second largest DISTINCT integer without using `sort()`.',
    inputFormat: 'Space-separated integers (at least 2 distinct values).',
    outputFormat: 'The second largest distinct integer.',
    constraints: 'Values can be negative!',
    sampleInput: '10 25 25 7 18',
    sampleOutput: '18',
    conceptRequired: 'List scanning, tracking two state variables, handling duplicates & negatives',
    steps: {
      understand: 'Duplicates of the maximum (like 25, 25) must NOT count as second largest.',
      identifyInput: 'List of ints parsed via `[int(x) for x in input().split()]`.',
      identifyOutput: 'Second largest distinct value.',
      manualSample: 'Scan [10, 25, 25, 7, 18]: first=10, second=-inf -> 25>10 so second=10, first=25 -> 25==first (skip!) -> 7<10 (skip) -> 18>10 and 18!=25 so second=18.',
      developLogic: 'Track `first` and `second` initialized to `None` (or `-inf`). Update carefully when `x > first` or `second < x < first`.',
      pseudocode: 'first = second = None\nFOR x in nums:\n    IF first is None or x > first:\n        IF x != first: second = first\n        first = x\n    ELIF x != first and (second is None or x > second):\n        second = x',
      edgeCases: 'Negative lists like `-5 -2 -9` (initializing to `0` would fail!); duplicate max `[5, 5, 3]` must give `3`.',
    },
    hints: [
      'Avoid initializing `first = 0` because all numbers in the list could be negative!',
      'When you find a new `first` strictly greater than old `first`, shift old `first` into `second`.',
      'Also update `second` if `x < first` and (`second is None` or `x > second`).',
    ],
    solutionCode: `nums = [int(x) for x in input().split()]
first = second = None
for x in nums:
    if first is None or x > first:
        if first is not None and x != first:
            second = first
        first = x
    elif x != first and (second is None or x > second):
        second = x
print(second)`,
    solutionExplanation: 'Single O(n) pass handles duplicates and negative numbers cleanly without sorting.',
  },
  {
    id: 'logic_06',
    chapterId: 12,
    topicId: 'functions',
    difficulty: 'Intermediate',
    title: 'Recursive Power (Exponentiation)',
    problemStatement: 'Write a recursive function `power(base, exp)` that computes `base ** exp` for integer `exp >= 0` without using `**` or `pow()`.',
    inputFormat: 'Two lines: base (int) and exp (int >= 0).',
    outputFormat: 'Single integer base^exp.',
    constraints: 'exp >= 0',
    sampleInput: '2\n5',
    sampleOutput: '32',
    conceptRequired: 'Functions, recursion base case and recursive step',
    steps: {
      understand: 'Any number to the power 0 is 1. Otherwise base^exp = base * base^(exp - 1).',
      identifyInput: 'base and non-negative exp.',
      identifyOutput: 'Integer result.',
      manualSample: 'power(2, 3) -> 2 * power(2, 2) -> 2 * 2 * power(2, 1) -> 2 * 2 * 2 * 1 = 8.',
      developLogic: 'Base case: `if exp == 0: return 1`. Recursive step: `return base * power(base, exp - 1)`.',
      pseudocode: 'DEF power(base, exp):\n    IF exp == 0: RETURN 1\n    RETURN base * power(base, exp - 1)',
      edgeCases: 'exp == 0 must return 1 (even for 0**0 = 1 in standard integer pow).',
    },
    hints: [
      'What is the simplest exponent where you immediately know the answer? (`exp == 0`).',
      'Express `base^exp` in terms of `power(base, exp - 1)`.',
      'Base case returns 1; recursive case returns `base * power(base, exp - 1)`.',
    ],
    solutionCode: `def power(base, exp):
    if exp == 0:
        return 1
    return base * power(base, exp - 1)

b = int(input())
e = int(input())
print(power(b, e))`,
    solutionExplanation: 'Each recursive frame reduces exp by 1 until hitting the base case exp == 0.',
  },
  {
    id: 'logic_07',
    chapterId: 16,
    topicId: 'dictionaries',
    difficulty: 'Intermediate',
    title: 'First Non-Repeating Character in a String',
    problemStatement: 'Given a string `s`, find and print the first character that appears ONLY ONCE in `s`. If none exists, print `None`.',
    inputFormat: 'A single string s.',
    outputFormat: 'Single character or "None".',
    constraints: '1 <= len(s) <= 1000',
    sampleInput: 'swiss',
    sampleOutput: 'w',
    conceptRequired: 'Dictionary frequency counting + preserving scan order',
    steps: {
      understand: 'First pass counts how many times each character appears. Second pass scans `s` from left to right for the first char with count == 1.',
      identifyInput: 'String s.',
      identifyOutput: 'First unique character or "None".',
      manualSample: 's = "swiss" -> counts {"s": 3, "w": 1, "i": 1}. Scan s: "s" (3), "w" (1) -> return "w".',
      developLogic: 'Build `freq = {}` using `freq.get(ch, 0) + 1`, then loop `for ch in s: if freq[ch] == 1: print(ch); break`.',
      pseudocode: 'Build frequency dict freq\nFOR ch in s:\n    IF freq[ch] == 1: PRINT ch; STOP\nELSE: PRINT "None"',
      edgeCases: '"aabb" has no unique character -> must print "None".',
    },
    hints: [
      'A single pass cannot know if a character will repeat later, so use two passes with a dictionary.',
      'Pass 1: count occurrences with `freq[ch] = freq.get(ch, 0) + 1`.',
      'Pass 2: loop `for ch in s:` and print the first `ch` where `freq[ch] == 1` (use `for-else` for "None").',
    ],
    solutionCode: `s = input()
freq = {}
for ch in s:
    freq[ch] = freq.get(ch, 0) + 1

for ch in s:
    if freq[ch] == 1:
        print(ch)
        break
else:
    print("None")`,
    solutionExplanation: 'O(n) two-pass algorithm uses a dict for O(1) frequency lookup and for-else for the missing case.',
  },
];
