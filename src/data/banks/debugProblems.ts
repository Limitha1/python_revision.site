import type { DebugProblem } from '../../types/syllabus';

export const DEBUG_PROBLEMS: DebugProblem[] = [
  {
    id: 'dbg_01',
    chapterId: 1,
    topicId: 'intro_python',
    difficulty: 'Beginner',
    title: 'Input Addition Concatenation Bug',
    errorCategory: 'LogicError',
    buggyCode: `a = input()
b = input()
print(a + b)`,
    errorLine: 3,
    whyItOccurs: 'input() always returns a string (str). Using + on two strings ("4" + "5") concatenates them to "45" instead of adding 4 + 5 = 9.',
    correctedCode: `a = int(input())
b = int(input())
print(a + b)`,
    explanation: 'Convert input strings to int (or float) before arithmetic addition.',
    keywords: ['input', 'str', 'string', 'int', 'concatenate', 'convert', 'type'],
  },
  {
    id: 'dbg_02',
    chapterId: 3,
    topicId: 'type_conversions',
    difficulty: 'Easy',
    title: 'Decimal String to Integer Crash',
    errorCategory: 'ValueError',
    buggyCode: `price = "49.95"
whole = int(price)
print(whole)`,
    errorLine: 2,
    whyItOccurs: 'int() cannot directly parse a string containing a decimal point ("49.95"), raising ValueError.',
    correctedCode: `price = "49.95"
whole = int(float(price))
print(whole)`,
    explanation: 'First convert "49.95" to float, then truncate to int via int(float(price)).',
    keywords: ['ValueError', 'decimal', 'float', 'int', 'string'],
  },
  {
    id: 'dbg_03',
    chapterId: 4,
    topicId: 'operators',
    difficulty: 'Beginner',
    title: 'Assignment Operator in Condition',
    errorCategory: 'SyntaxError',
    buggyCode: `x = 10
if x = 10:
    print("Ten")`,
    errorLine: 2,
    whyItOccurs: 'Single `=` is the assignment statement, which cannot be used as an `if` condition; equality comparison requires `==`.',
    correctedCode: `x = 10
if x == 10:
    print("Ten")`,
    explanation: 'Replace `=` with `==` inside the `if` condition.',
    keywords: ['=', '==', 'assignment', 'equality', 'SyntaxError'],
  },
  {
    id: 'dbg_04',
    chapterId: 5,
    topicId: 'conditions',
    difficulty: 'Easy',
    title: 'Broken `or` Condition Always True',
    errorCategory: 'LogicError',
    buggyCode: `choice = "no"
if choice == "yes" or "y":
    print("Confirmed")
else:
    print("Cancelled")`,
    errorLine: 2,
    whyItOccurs: '`choice == "yes" or "y"` parses as `(choice == "yes") or ("y")`. Since `"y"` is a non-empty truthy string, the condition is ALWAYS True!',
    correctedCode: `choice = "no"
if choice == "yes" or choice == "y":
    print("Confirmed")
else:
    print("Cancelled")`,
    explanation: 'Compare `choice` on both sides (`choice == "yes" or choice == "y"`) or use `choice in ("yes", "y")`.',
    keywords: ['or', 'truthy', 'non-empty', 'choice ==', 'in'],
  },
  {
    id: 'dbg_05',
    chapterId: 5,
    topicId: 'conditions',
    difficulty: 'Beginner',
    title: 'Missing Indentation After if Header',
    errorCategory: 'IndentationError',
    buggyCode: `n = 5
if n > 0:
print("Positive")`,
    errorLine: 3,
    whyItOccurs: 'Statements belonging to an `if` suite must be indented (4 spaces) below the `if ...:` header.',
    correctedCode: `n = 5
if n > 0:
    print("Positive")`,
    explanation: 'Indent the body inside the `if` block by 4 spaces.',
    keywords: ['indent', 'IndentationError', 'block', 'spaces'],
  },
  {
    id: 'dbg_06',
    chapterId: 6,
    topicId: 'loops',
    difficulty: 'Easy',
    title: 'While Loop Infinite Counter Bug',
    errorCategory: 'LogicError',
    buggyCode: `i = 1
while i <= 5:
    if i == 3:
        continue
    print(i)
    i += 1`,
    errorLine: 4,
    whyItOccurs: 'When i reaches 3, `continue` jumps back to `while i <= 5:` BEFORE `i += 1` executes, trapping `i` at 3 forever!',
    correctedCode: `i = 0
while i < 5:
    i += 1
    if i == 3:
        continue
    print(i)`,
    explanation: 'Always increment the while-loop counter before `continue` (or increment inside the `if i == 3:` branch too).',
    keywords: ['infinite', 'continue', 'increment', 'i += 1', '3'],
  },
  {
    id: 'dbg_07',
    chapterId: 7,
    topicId: 'string_methods',
    difficulty: 'Easy',
    title: 'Attempting In-Place String Mutation',
    errorCategory: 'TypeError',
    buggyCode: `word = "jython"
word[0] = "P"
print(word)`,
    errorLine: 2,
    whyItOccurs: 'Python strings are immutable and do not support item assignment (`TypeError`).',
    correctedCode: `word = "jython"
word = "P" + word[1:]
print(word)`,
    explanation: 'Construct a new string using slicing + concatenation instead of mutating word[0].',
    keywords: ['immutable', 'TypeError', 'item assignment', 'slicing', 'new string'],
  },
  {
    id: 'dbg_08',
    chapterId: 9,
    topicId: 'variables',
    difficulty: 'Easy',
    title: 'Shadowing Built-in `list` Name',
    errorCategory: 'TypeError',
    buggyCode: `list = [1, 2, 3]
chars = list("abc")
print(chars)`,
    errorLine: 2,
    whyItOccurs: 'Assigning variable `list = [1, 2, 3]` shadows the built-in `list()` function, so `list("abc")` tries to call a list object (`TypeError`).',
    correctedCode: `nums = [1, 2, 3]
chars = list("abc")
print(chars)`,
    explanation: 'Never name variables after built-in functions/types (`list`, `str`, `sum`, `len`).',
    keywords: ['shadow', 'built-in', 'callable', 'TypeError', 'rename'],
  },
  {
    id: 'dbg_09',
    chapterId: 10,
    topicId: 'lists',
    difficulty: 'Intermediate',
    title: 'Mutating List While Iterating Forward',
    errorCategory: 'LogicError',
    buggyCode: `nums = [2, 4, 5, 6]
for x in nums:
    if x % 2 == 0:
        nums.remove(x)
print(nums)`,
    errorLine: 4,
    whyItOccurs: 'Removing `2` shifts `4` into index 0, so the iterator moves to index 1 (`5`) and SKIPS `4`! Result becomes `[4, 5]` instead of `[5]`.',
    correctedCode: `nums = [2, 4, 5, 6]
nums = [x for x in nums if x % 2 != 0]
print(nums)`,
    explanation: 'Build a new filtered list (or iterate over a copy `nums[:]`) when removing items.',
    keywords: ['skip', 'shift', 'index', 'copy', 'nums[:]', 'comprehension'],
  },
  {
    id: 'dbg_10',
    chapterId: 11,
    topicId: 'lists_and_strings',
    difficulty: 'Easy',
    title: 'Calling join() on List Instead of Separator',
    errorCategory: 'AttributeError',
    buggyCode: `words = ["AI", "is", "fun"]
sentence = words.join(" ")
print(sentence)`,
    errorLine: 2,
    whyItOccurs: '`join()` is a `str` method, NOT a `list` method, so `words.join(" ")` raises `AttributeError`.',
    correctedCode: `words = ["AI", "is", "fun"]
sentence = " ".join(words)
print(sentence)`,
    explanation: 'Call `" ".join(words)` on the separator string.',
    keywords: ['AttributeError', 'str method', 'separator', '" ".join'],
  },
  {
    id: 'dbg_11',
    chapterId: 12,
    topicId: 'functions',
    difficulty: 'Intermediate',
    title: 'UnboundLocalError in Function Scope',
    errorCategory: 'LogicError',
    buggyCode: `count = 0
def inc():
    count = count + 1
inc()
print(count)`,
    errorLine: 3,
    whyItOccurs: 'Because `count` is assigned inside `inc()`, Python treats `count` as a local variable for the whole function, raising `UnboundLocalError` on RHS `count + 1`.',
    correctedCode: `count = 0
def inc():
    global count
    count = count + 1
inc()
print(count)`,
    explanation: 'Declare `global count` (or better, pass count as parameter and `return count + 1`).',
    keywords: ['global', 'local', 'UnboundLocalError', 'scope'],
  },
  {
    id: 'dbg_12',
    chapterId: 12,
    topicId: 'functions',
    difficulty: 'Intermediate',
    title: 'Shared Mutable Default List Bug',
    errorCategory: 'LogicError',
    buggyCode: `def add_student(name, roster=[]):
    roster.append(name)
    return roster

print(add_student("Asha"))
print(add_student("Ravi"))`,
    errorLine: 1,
    whyItOccurs: 'Default `roster=[]` is evaluated once at function definition time, causing the second call to append `"Ravi"` into the same list `["Asha"]`!',
    correctedCode: `def add_student(name, roster=None):
    if roster is None:
        roster = []
    roster.append(name)
    return roster

print(add_student("Asha"))
print(add_student("Ravi"))`,
    explanation: 'Use `None` as the default sentinel and create a fresh `[]` inside the function.',
    keywords: ['mutable', 'default', 'None', 'once', 'def'],
  },
  {
    id: 'dbg_13',
    chapterId: 14,
    topicId: 'list_methods',
    difficulty: 'Easy',
    title: 'Assigning Return Value of list.sort()',
    errorCategory: 'TypeError',
    buggyCode: `nums = [4, 1, 3]
nums = nums.sort()
print(nums[0])`,
    errorLine: 2,
    whyItOccurs: '`list.sort()` sorts in place and returns `None`, so `nums` becomes `None` and `nums[0]` raises `TypeError`!',
    correctedCode: `nums = [4, 1, 3]
nums.sort()
print(nums[0])`,
    explanation: 'Call `nums.sort()` without reassignment, or use `nums = sorted(nums)`.',
    keywords: ['None', 'in-place', 'sort', 'sorted', 'TypeError'],
  },
  {
    id: 'dbg_14',
    chapterId: 14,
    topicId: 'tuples',
    difficulty: 'Beginner',
    title: 'Single-Element Tuple Missing Comma',
    errorCategory: 'TypeError',
    buggyCode: `t = (42)
print(len(t))`,
    errorLine: 1,
    whyItOccurs: '`(42)` without a trailing comma is just integer `42`, so `len(42)` raises `TypeError: object of type \'int\' has no len()`.',
    correctedCode: `t = (42,)
print(len(t))`,
    explanation: 'Add a trailing comma `(42,)` to construct a 1-element tuple.',
    keywords: ['comma', 'tuple', 'int', 'TypeError', '(42,)'],
  },
  {
    id: 'dbg_15',
    chapterId: 15,
    topicId: 'sets',
    difficulty: 'Easy',
    title: 'Creating Empty Set with {}',
    errorCategory: 'AttributeError',
    buggyCode: `seen = {}
seen.add("AI")
print(seen)`,
    errorLine: 2,
    whyItOccurs: '`{}` creates an empty dictionary (`dict`), which has no `.add()` method -> `AttributeError`.',
    correctedCode: `seen = set()
seen.add("AI")
print(seen)`,
    explanation: 'Always use `set()` to create an empty set.',
    keywords: ['dict', 'set()', '{}', 'AttributeError', 'add'],
  },
  {
    id: 'dbg_16',
    chapterId: 16,
    topicId: 'dictionaries',
    difficulty: 'Easy',
    title: 'KeyError on Frequency Counter',
    errorCategory: 'KeyError',
    buggyCode: `freq = {}
for ch in "aab":
    freq[ch] = freq[ch] + 1
print(freq)`,
    errorLine: 3,
    whyItOccurs: 'On the first `"a"`, `"a"` is not yet in `freq`, so reading `freq[ch]` raises `KeyError`.',
    correctedCode: `freq = {}
for ch in "aab":
    freq[ch] = freq.get(ch, 0) + 1
print(freq)`,
    explanation: 'Use `freq.get(ch, 0) + 1` so missing keys default to `0`.',
    keywords: ['KeyError', 'get', 'default', '0'],
  },
  {
    id: 'dbg_17',
    chapterId: 17,
    topicId: 'stdlib',
    difficulty: 'Easy',
    title: 'Assigning Return Value of random.shuffle()',
    errorCategory: 'TypeError',
    buggyCode: `import random
cards = [1, 2, 3, 4]
shuffled = random.shuffle(cards)
print(shuffled[0])`,
    errorLine: 3,
    whyItOccurs: '`random.shuffle(cards)` shuffles `cards` in place and returns `None`, so `shuffled[0]` raises `TypeError`.',
    correctedCode: `import random
cards = [1, 2, 3, 4]
random.shuffle(cards)
print(cards[0])`,
    explanation: 'Call `random.shuffle(cards)` as a statement (or use `random.sample(cards, len(cards))` for a new list).',
    keywords: ['None', 'in-place', 'shuffle', 'sample', 'TypeError'],
  },
];
