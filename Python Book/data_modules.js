// 9-Day Intensive Study Plan covering Playlist Days 1–100 (Dec 23 – Dec 31, 2026)
// Descriptive edition with deep explanations, syntax references, and runnable examples.
window.HANDBOOK_MODULES = [
  {
    id: "day-1",
    studyDay: "Study Day 1 · Dec 23",
    playlistRange: "Days 1 – 10",
    title: "Foundations, Variables, Typecasting & I/O",
    summary: "Understand how Python executes code under the hood, manage packages with pip, master print() formatting, variables, primitive/collection data types, arithmetic operators, typecasting, and user input.",
    topics: [
      {
        day: "Day 1–2",
        title: "Introduction to Programming & The Power of Python",
        docs: [
          "Programming is the process of writing unambiguous instructions that a computer executes to transform input into desired output. Python was created by Guido van Rossum and released in 1991 with a core philosophy of readability and developer productivity.",
          "How CPython executes your code: When you run `python app.py`, CPython first parses your source code into an Abstract Syntax Tree (AST), compiles it into platform-independent bytecode (`.pyc` files cached inside `__pycache__`), and then executes that bytecode inside the Python Virtual Machine (PVM) loop.",
          "Python is dynamically typed (variable names do not have fixed types; types are attached to runtime objects in memory) AND strongly typed (Python refuses unsafe implicit coercions like `'10' + 5`, raising `TypeError`).",
          "Why Python dominates industry: 1) AI/ML & Data Science (NumPy, Pandas, PyTorch, TensorFlow), 2) Web Backends & APIs (FastAPI, Django, Flask), 3) DevOps & Automation (Ansible, CLI scripts, AWS boto3), and 4) Rapid Prototyping."
        ],
        reference: "Key Runtime Commands: `python --version` | `python -m py_compile app.py` | `python -c \"import this\"` (Zen of Python)",
        syntax: "python <script.py>   # Execute script via CPython PVM",
        code: `# Inspecting Python's runtime, version, and object model
import sys
import platform

print("Python Version:", sys.version.split()[0])
print("Implementation:", platform.python_implementation())
print("Executable:", sys.executable)

# Dynamic + Strong typing demonstration
x = 100          # x points to an int object
x = "Python"     # x now points to a str object (dynamic)
print("Type of x:", type(x))`,
        output: `Python Version: 3.12.x
Implementation: CPython
Type of x: <class 'str'>`,
        gotcha: "Never confuse 'dynamically typed' with 'weakly typed'. JavaScript allows `'5' + 2 == '52'`, whereas Python raises `TypeError` because it is strongly typed."
      },
      {
        day: "Day 3",
        title: "Modules, Packages & Pip Package Manager",
        docs: [
          "A module is any `.py` file containing Python definitions and statements. A package is a directory of modules (traditionally containing an `__init__.py` file) that structures large codebases.",
          "Python ships with a 'batteries-included' Standard Library (`math`, `os`, `sys`, `json`, `datetime`, `collections`, `re`, `itertools`) that requires zero external installation.",
          "External third-party libraries live on PyPI (Python Package Index) and are managed using `pip`. Always pin dependencies in `requirements.txt` so teammates and production servers install identical versions."
        ],
        reference: "Pip Commands: `pip install pkg` | `pip install pkg==1.2.3` | `pip uninstall pkg` | `pip list` | `pip freeze > requirements.txt` | `pip install -r requirements.txt`",
        syntax: "import module | from module import name [as alias]",
        code: `import math
import datetime as dt
from collections import Counter

print("Factorial of 5:", math.factorial(5))
print("Today:", dt.date.today())
print("Char counts:", Counter("mississippi"))`,
        output: `Factorial of 5: 120
Today: 2026-12-23
Char counts: Counter({'i': 4, 's': 4, 'p': 2, 'm': 1})`,
        gotcha: "Shadowing Bug: If you name your own script `random.py` or `requests.py`, `import random` will import YOUR file instead of the standard/installed library and fail with `AttributeError`."
      },
      {
        day: "Day 4–5",
        title: "First Program, Comments, Escape Sequences & print()",
        docs: [
          "Comments (`# ...`) are ignored by the interpreter and exist to explain *why* a non-obvious decision was made. Multi-line string literals (`\"\"\"...\"\"\"`) are NOT comments—they are string objects (used as docstrings when placed first in a module/class/function).",
          "Escape sequences allow special characters inside string literals: `\\n` (newline), `\\t` (horizontal tab), `\\\\` (literal backslash), `\\'` and `\\\"` (quotes).",
          "The `print(*objects, sep=' ', end='\\n', file=sys.stdout, flush=False)` function accepts multiple objects, joins them with `sep`, and appends `end` at the end."
        ],
        reference: "Raw Strings: `r'C:\\Users\\name'` disables escape processing—essential for Windows file paths and Regular Expressions.",
        syntax: "print(*objects, sep=' ', end='\\n', file=sys.stdout, flush=False)",
        code: `# Escape sequences and custom print formatting
print("Name:\\tAarav\\nRole:\\tBackend Engineer")
print("2026", "12", "23", sep="-", end=" [DONE]\\n")
print(r"Raw path: C:\\new_folder\\test.txt")`,
        output: `Name:	Aarav
Role:	Backend Engineer
2026-12-23 [DONE]
Raw path: C:\\new_folder\\test.txt`,
        gotcha: "A raw string cannot end with an odd number of backslashes (e.g., `r'C:\\path\\'` is a `SyntaxError`) because the trailing backslash escapes the closing quote."
      },
      {
        day: "Day 6",
        title: "Variables, Memory References & Core Data Types",
        docs: [
          "In Python, variables are labels/references bound to objects on the heap. Every object has three properties: Identity (`id(obj)`), Type (`type(obj)`), and Value.",
          "Identifier naming rules: Must start with a letter (`a-z`, `A-Z`) or underscore (`_`), followed by letters, digits, or underscores. Case-sensitive (`age != Age`). Cannot use reserved keywords (`if`, `class`, `def`, `return`).",
          "Core scalar types: `int` (arbitrary precision—never overflows!), `float` (64-bit IEEE 754 double), `complex` (`a + bj`), `bool` (`True`/`False`, which is a subclass of `int` where `True == 1` and `False == 0`), `str` (immutable Unicode text), and `NoneType` (`None`).",
          "Core collection types: `list` (ordered, mutable), `tuple` (ordered, immutable), `set` (unordered, unique hashable items), `dict` (ordered key-value mapping)."
        ],
        reference: "Check types with `isinstance(x, (int, float))` rather than `type(x) == int` so subclasses like `bool` or custom types behave cleanly.",
        syntax: "var_name = value   # type(var), id(var), isinstance(var, Type)",
        code: `big_int = 10 ** 30               # arbitrary precision integer
price = 99.95                    # float
z = 3 + 4j                       # complex number (abs(z) == 5.0)
is_active = True                 # bool
empty = None                     # NoneType

print(type(big_int), type(z))
print("True + True =", True + True)  # 2, since bool subclasses int`,
        output: `<class 'int'> <class 'complex'>
True + True = 2`,
        gotcha: "Floating-point numbers cannot represent base-10 fractions like `0.1` exactly in binary: `0.1 + 0.2 == 0.3` is `False` (`0.30000000000000004`). Use `decimal.Decimal` for money."
      },
      {
        day: "Day 7–8",
        title: "Exercise 1: Calculator & Arithmetic Operators",
        docs: [
          "Python provides 7 arithmetic operators: `+` (addition), `-` (subtraction), `*` (multiplication), `/` (true division—always returns a `float`), `//` (floor division—rounds down toward negative infinity), `%` (modulo/remainder), and `**` (exponentiation).",
          "Operator Precedence (highest to lowest): Parentheses `()` -> Exponentiation `**` (right-associative: `2**3**2 == 2**9 == 512`) -> Unary `+x, -x` -> `* / // %` -> `+ -`.",
          "Compound assignment operators (`+=`, `-=`, `*=`, `/=`, `//=`, `%=`, `**=`) update variables concisely."
        ],
        reference: "Python's `divmod(a, b)` returns `(a // b, a % b)` in a single operation—great for converting seconds to `(minutes, seconds)`.",
        syntax: "+  -  *  /  //  %  **   |   +=  -=  *=  /=  //=  %=  **=",
        code: `a, b = 17, 5
print("True Div (/):", a / b)       # 3.4
print("Floor Div (//):", a // b)   # 3
print("Neg Floor (-17 // 5):", -17 // 5)  # -4 (rounds toward -inf!)
print("Modulo (%):", a % b)        # 2
print("Power (**):", 2 ** 3 ** 2)  # 512 (right-to-left)
print("divmod(125, 60):", divmod(125, 60))  # (2, 5)`,
        output: `True Div (/): 3.4
Floor Div (//): 3
Neg Floor (-17 // 5): -4
Modulo (%): 2
Power (**): 512
divmod(125, 60): (2, 5)`,
        gotcha: "In C/Java, `-7 / 2` truncates toward zero (`-3`). In Python, `-7 // 2` floors toward negative infinity (`-4`)."
      },
      {
        day: "Day 9–10",
        title: "Typecasting, Truthiness & Taking User Input",
        docs: [
          "Implicit Typecasting: Python automatically promotes a narrower numeric type to a wider one in mixed expressions (`int + float -> float`, `float + complex -> complex`) to prevent data loss.",
          "Explicit Typecasting: Manually convert using constructor functions `int()`, `float()`, `str()`, `bool()`, `list()`, `tuple()`, `set()`.",
          "User Input: `input(prompt)` pauses execution, prints the prompt, reads a line from `stdin`, strips the trailing newline, and ALWAYS returns a `str`.",
          "Truthiness in Python: Every object can be evaluated in a boolean context. Falsy values are ONLY: `False`, `None`, `0`, `0.0`, `0j`, `''`, `[]`, `()`, `{}`, `set()`. Everything else (including `'False'` and `'0'`) is Truthy!"
        ],
        reference: "Safe parsing pattern: wrap `int(input(...))` in `try ... except ValueError` so invalid user text does not crash your program.",
        syntax: "int(x) | float(x) | str(x) | bool(x) | input(prompt='')->str",
        code: `# Implicit vs Explicit conversion & Truthiness
total = 10 + 2.5                  # implicit -> 12.5 (float)
age = int("24")                   # explicit str -> int
pi_int = int(float("3.14"))       # must cast float str -> float -> int

print(bool(0), bool("0"), bool([]), bool([0]))  # False, True, False, True`,
        output: `False True False True`,
        gotcha: "`int('3.14')` raises `ValueError: invalid literal for int() with base 10: '3.14'`. Always pass float-formatted strings through `float()` first."
      }
    ]
  },
  {
    id: "day-2",
    studyDay: "Study Day 2 · Dec 24",
    playlistRange: "Days 11 – 21",
    title: "Strings, Conditionals, Loops & Functions",
    summary: "Master Unicode strings, slicing, essential string methods, if-elif-else, Python 3.10+ match-case, for/while loops, break/continue, and function argument mechanics.",
    topics: [
      {
        day: "Day 11–12",
        title: "Strings & Slicing Mechanics",
        docs: [
          "A Python `str` is an immutable sequence of Unicode code points. Single quotes `'...'`, double quotes `\"...\"`, and triple quotes `'''...'''` (for multi-line strings) are all valid.",
          "Indexing: Positive indices run `0` to `len(s)-1`; negative indices run `-1` (last character) back to `-len(s)` (first character). Out-of-range indexing raises `IndexError`.",
          "Slicing `s[start:stop:step]`: `start` is inclusive, `stop` is exclusive, `step` defaults to `1`. Out-of-range slice bounds never raise `IndexError`—Python clamps them gracefully! `s[::-1]` reverses a string in one expression."
        ],
        reference: "Slicing Idioms: `s[:n]` (first n chars) | `s[-n:]` (last n chars) | `s[::2]` (every 2nd char) | `s[::-1]` (reverse)",
        syntax: "s[start : stop : step]   # start inclusive, stop exclusive",
        code: `text = "PythonMastery"
print("First 6:", text[0:6])      # Python
print("Last 7:", text[-7:])       # Mastery
print("Reversed:", text[::-1])    # yretsaMnohtyP
print("Clamped slice:", text[5:999])  # nMastery (no IndexError)`,
        output: `First 6: Python
Last 7: Mastery
Reversed: yretsaMnohtyP
Clamped slice: nMastery`,
        gotcha: "Strings are immutable: `text[0] = 'J'` raises `TypeError: 'str' object does not support item assignment`. Create a new string instead."
      },
      {
        day: "Day 13",
        title: "Essential String Methods",
        docs: [
          "Because strings are immutable, every string method returns a NEW string and leaves the original untouched.",
          "Case & Cleaning: `lower()`, `upper()`, `title()`, `capitalize()`, `swapcase()`, `strip(chars)`, `lstrip()`, `rstrip()`.",
          "Searching & Replacing: `find(sub)` (returns index or `-1`), `index(sub)` (returns index or raises `ValueError`), `count(sub)`, `replace(old, new, count)`, `startswith()`, `endswith()`.",
          "Splitting & Joining: `split(sep)` splits into a list (with no args, splits on any whitespace and drops empty tokens); `sep.join(iterable)` joins a sequence of strings in `O(N)` time."
        ],
        reference: "Validation checks: `isalpha()`, `isdigit()`, `isalnum()`, `isspace()`, `islower()`, `isupper()`.",
        syntax: "s.strip() | s.split(sep) | sep.join(list) | s.replace(old, new) | s.find(sub)",
        code: `raw = "   python, java, c++   "
cleaned = raw.strip().upper()
langs = [item.strip() for item in cleaned.split(",")]
print("List:", langs)                  # ['PYTHON', 'JAVA', 'C++']
print("Joined:", " | ".join(langs))    # PYTHON | JAVA | C++
print("Find 'JAVA':", cleaned.find("JAVA"))`,
        output: `List: ['PYTHON', 'JAVA', 'C++']
Joined: PYTHON | JAVA | C++
Find 'JAVA': 8`,
        gotcha: "`'a,,b'.split(',')` returns `['a', '', 'b']` (keeps empty strings), whereas `'a  b'.split()` returns `['a', 'b']` (collapses whitespace)."
      },
      {
        day: "Day 14–16 & 26",
        title: "Conditionals, Good Morning Exercise & match-case",
        docs: [
          "Conditional branching uses `if`, `elif`, `else` with 4-space indentation (PEP 8). Python supports chained comparisons like `18 <= age <= 65`.",
          "Logical operators `and`, `or`, `not` use short-circuit evaluation: `a and b` skips `b` if `a` is falsy; `a or b` returns `a` if `a` is truthy, else `b`.",
          "Exercise 2 (Good Morning Sir): Uses `int(time.strftime('%H'))` to greet Morning (`<12`), Afternoon (`12–16`), Evening (`17–20`), or Night (`>=21`).",
          "Structural Pattern Matching (`match-case`, Python 3.10+): Matches values, sequences, types, OR patterns (`200 | 201`), conditional guards (`case x if x > 10:`), and wildcard (`case _:`)."
        ],
        reference: "Chained comparison: `0 <= score <= 100` is both cleaner and faster than `score >= 0 and score <= 100`.",
        syntax: "if cond: ... elif cond: ... else: ...  |  match val: case pattern: ...",
        code: `def http_handler(response):
    match response:
        case (200 | 201, data):
            return f"OK: {data}"
        case (404, _):
            return "Not Found"
        case (code, msg) if code >= 500:
            return f"Server Error {code}: {msg}"
        case _:
            return "Unhandled"

print(http_handler((200, "User Loaded")))
print(http_handler((503, "DB Down")))`,
        output: `OK: User Loaded
Server Error 503: DB Down`,
        gotcha: "In `match-case`, writing `case TIMEOUT:` where `TIMEOUT = 408` is a local variable will NOT compare against 408—it binds a new capture variable named `TIMEOUT`! Use dotted names like `Status.TIMEOUT`."
      },
      {
        day: "Day 17–19",
        title: "for Loops, while Loops, break & continue",
        docs: [
          "`for item in iterable:` iterates directly over elements of lists, strings, tuples, dicts, sets, or `range(start, stop, step)`. `range` is a lazy sequence that uses `O(1)` memory even for `range(10**9)`.",
          "`while condition:` repeats while the condition stays truthy—best when the iteration count is unknown in advance. Python has no `do-while` loop; emulate it with `while True: ... if not cond: break`.",
          "`break` terminates the innermost enclosing loop immediately. `continue` skips remaining statements in the current iteration and jumps to the next iteration."
        ],
        reference: "Use `zip(a, b)` to iterate two sequences in parallel, and `enumerate(seq)` when you need both index and value.",
        syntax: "for item in iterable: ...  |  while cond: ...  |  range(start, stop, step)",
        code: `# Emulating do-while + break/continue
attempts = 0
while True:
    attempts += 1
    if attempts == 2:
        continue       # skip attempt 2
    print(f"Processing attempt {attempts}")
    if attempts >= 4:
        break`,
        output: `Processing attempt 1
Processing attempt 3
Processing attempt 4`,
        gotcha: "Never add or remove items from a list while looping over it with `for x in lst:`—indices shift and elements get skipped. Build a new list or iterate over `lst[:]`."
      },
      {
        day: "Day 20–21",
        title: "Functions, Scope & Argument Types",
        docs: [
          "Functions encapsulate reusable logic via `def name(params) -> return_type:`. A function without an explicit `return` returns `None`.",
          "4 Argument Passing Modes: 1) Positional (`f(1, 2)`), 2) Keyword (`f(b=2, a=1)`), 3) Default (`def f(a, b=10)`), 4) Variable-length (`*args` packs extra positional args into a `tuple`; `**kwargs` packs extra keyword args into a `dict`).",
          "Strict Signature Order: `def func(pos_only, /, standard, *args, kw_only, **kwargs):`."
        ],
        reference: "Unpacking into calls: `func(*my_list, **my_dict)` spreads sequence/dict elements as positional and keyword arguments.",
        syntax: "def func(pos, *args, default=val, **kwargs) -> ReturnType:",
        code: `def create_invoice(client, *items, tax=0.18, **metadata):
    subtotal = sum(items)
    total = round(subtotal * (1 + tax), 2)
    return {"client": client, "total": total, "meta": metadata}

print(create_invoice("Acme", 500, 250, tax=0.1, currency="USD"))`,
        output: `{'client': 'Acme', 'total': 825.0, 'meta': {'currency': 'USD'}}`,
        gotcha: "Mutable Default Trap: `def append_to(val, lst=[]):` shares ONE list across all calls! Always write `def append_to(val, lst=None): lst = [] if lst is None else lst`."
      }
    ]
  },
  {
    id: "day-3",
    studyDay: "Study Day 3 · Dec 25",
    playlistRange: "Days 22 – 34",
    title: "Lists, Tuples, Sets, Dictionaries & Recursion",
    summary: "Master Python's 4 built-in data structures, list/dict comprehensions, f-string formatting, docstrings/PEP 8, recursion with memoization, and hash-table internals.",
    topics: [
      {
        day: "Day 22–23",
        title: "Lists, Comprehensions & List Methods",
        docs: [
          "Lists are dynamic arrays of object references: `O(1)` random access (`lst[i]`) and `O(1)` amortized `append()`, but `O(N)` for `insert(0, x)` or `pop(0)` (use `collections.deque` for O(1) queue operations at both ends).",
          "List comprehensions `[expr for x in iter if cond]` run in C-level loops inside the interpreter and are typically 2x faster and cleaner than `for` + `append`.",
          "Key Methods: `append(x)`, `extend(iter)`, `insert(i, x)`, `pop(i=-1)`, `remove(val)`, `clear()`, `index(val)`, `count(val)`, `sort(key=..., reverse=...)`, `reverse()`, `copy()` (shallow copy)."
        ],
        reference: "`lst.sort()` mutates in-place and returns `None` (Timsort, O(N log N) stable). `sorted(iter)` works on ANY iterable and returns a new list.",
        syntax: "[expr for x in iter if cond]  |  lst.append(x) | lst.sort(key=..., reverse=...)",
        code: `students = [("Aarav", 88), ("Diya", 95), ("Kabir", 82)]
# Sort by score descending using key=
top = sorted(students, key=lambda s: s[1], reverse=True)
names_above_85 = [name for name, score in students if score > 85]
print("Ranked:", top)
print("Honors:", names_above_85)`,
        output: `Ranked: [('Diya', 95), ('Aarav', 88), ('Kabir', 82)]
Honors: ['Aarav', 'Diya']`,
        gotcha: "`b = a` does NOT copy a list—both names point to the same list! Use `b = a.copy()` or `b = a[:]` for a shallow copy."
      },
      {
        day: "Day 24–25 & 27, 39",
        title: "Tuples, Unpacking & KBC Game Exercise",
        docs: [
          "Tuples are immutable ordered sequences. Because their size is fixed, Python allocates them in a single memory block (smaller RAM footprint and faster creation than lists).",
          "A 1-element tuple MUST include a trailing comma: `single = (42,)`. Without the comma, `(42)` is just the integer `42`.",
          "Tuple unpacking lets you assign multiple variables cleanly, swap variables (`a, b = b, a`), and capture slices with starred unpacking (`head, *body, tail = seq`).",
          "Exercise 3 (KBC): Demonstrates storing structured questions/answers in lists of tuples/dicts and iterating through prize tiers with safe-haven milestones."
        ],
        reference: "Tuples containing only hashable elements can be used as `dict` keys (e.g., `grid[(row, col)] = value`) and `set` members.",
        syntax: "t = (a, b, c)  |  single = (42,)  |  head, *mid, tail = seq",
        code: `record = ("IN", "Bengaluru", 560001, "Tech Hub")
country, city, *details = record
print(f"{city}, {country} -> {details}")

# Variable swap without temp
a, b = 10, 20
a, b = b, a
print("Swapped:", a, b)`,
        output: `Bengaluru, IN -> [560001, 'Tech Hub']
Swapped: 20 10`,
        gotcha: "If a tuple holds a mutable object (`t = (1, [2, 3])`), you can mutate the inner list (`t[1].append(4)`), and `t` becomes unhashable (`hash(t)` raises `TypeError`)."
      },
      {
        day: "Day 28–29",
        title: "f-strings, Docstrings & PEP 8 Style Guide",
        docs: [
          "f-strings (`f'...'`, Python 3.6+) evaluate expressions inside `{}` at runtime and are faster than `%` formatting and `.format()`. Supports format specifiers: `{val:.2f}` (2 decimals), `{num:,}` (thousands separator), `{text:>10}` (right-align), and `{var=}` (self-documenting debug output).",
          "Docstrings (`\"\"\"...\"\"\"`) document modules, classes, and functions. Stored in `obj.__doc__` and rendered by `help(obj)`.",
          "PEP 8 Standards: 4 spaces per indent, max 79/88 chars per line, `snake_case` for functions/variables, `PascalCase` for classes, `UPPER_SNAKE_CASE` for constants."
        ],
        reference: "Format Specifiers: `f'{0.856:.1%}' -> '85.6%'` | `f'{255:#x}' -> '0xff'` | `f'{42:05d}' -> '00042'`",
        syntax: "f'{expr:width.precision}'  |  func.__doc__  |  help(func)",
        code: `def compound_interest(principal: float, rate: float, years: int) -> float:
    """Calculate final amount with annual compounding."""
    return principal * (1 + rate) ** years

amt = compound_interest(10000, 0.08, 5)
print(f"Final Amount: Rs.{amt:,.2f}")
print(f"{amt=:.2f}")
print("Docstring:", compound_interest.__doc__)`,
        output: `Final Amount: Rs.14,693.28
amt=14693.28
Docstring: Calculate final amount with annual compounding.`,
        gotcha: "Comments (`#`) above a `def` are NOT docstrings; the docstring must be the very first expression inside the function body."
      },
      {
        day: "Day 30",
        title: "Recursion & Call Stack Mechanics",
        docs: [
          "Recursion solves a problem by breaking it into smaller instances of the same problem until reaching a Base Case (which stops recursion).",
          "Every recursive call pushes a new stack frame onto the call stack. Python limits stack depth to 1000 by default (`sys.getrecursionlimit()`) to prevent C-stack crashes.",
          "Python does NOT perform Tail Call Optimization (TCO). For deep recursion or overlapping subproblems (like Fibonacci), use `@functools.lru_cache` (memoization) or convert to an iterative loop."
        ],
        reference: "Recursion Checklist: 1) Define Base Case, 2) Define Recursive Step moving toward base case, 3) Memoize if subproblems overlap.",
        syntax: "def solve(n): if base: return val; return solve(smaller)",
        code: `from functools import lru_cache

@lru_cache(maxsize=None)
def climb_stairs(n: int) -> int:
    """Ways to climb n stairs taking 1 or 2 steps."""
    if n <= 2:
        return n
    return climb_stairs(n - 1) + climb_stairs(n - 2)

print("Ways for 10 stairs:", climb_stairs(10))  # 89`,
        output: `Ways for 10 stairs: 89`,
        gotcha: "Missing or unreachable base cases trigger `RecursionError: maximum recursion depth exceeded`."
      },
      {
        day: "Day 31–34",
        title: "Sets & Dictionaries (Hash Table Mastery)",
        docs: [
          "Sets (`{1, 2, 3}`) store unique, hashable items with `O(1)` average membership testing (`x in s`), deduplication, and mathematical set algebra (`|` union, `&` intersection, `-` difference, `^` symmetric difference).",
          "Set mutation methods: `add()`, `update()`, `remove(x)` (raises `KeyError` if missing), `discard(x)` (safe, no error), `pop()`.",
          "Dictionaries (`{'k': 'v'}`) are hash tables preserving insertion order (guaranteed since Python 3.7). Keys must be hashable (immutable types like `str`, `int`, `tuple` of immutables).",
          "Safe Dict Access: `d.get(k, default)` avoids `KeyError`; `d.setdefault(k, []).append(x)` initializes missing keys; `d.items()` iterates `(key, value)` pairs."
        ],
        reference: "Dict Comprehension: `{k: v**2 for k, v in pairs if v > 0}` | Merge dicts (Python 3.9+): `merged = d1 | d2`",
        syntax: "s = {1, 2} | set()  |  d = {'k': 'v'} | d.get(k, default)",
        code: `a, b = {1, 2, 3, 4}, {3, 4, 5, 6}
print("Intersection:", a & b, "| Symmetric Diff:", a ^ b)

inventory = {"apples": 5, "bananas": 2}
inventory.setdefault("oranges", 0)
inventory["oranges"] += 4
for item, qty in inventory.items():
    print(f"{item}: {qty}")`,
        output: `Intersection: {3, 4} | Symmetric Diff: {1, 2, 5, 6}
apples: 5
bananas: 2
oranges: 4`,
        gotcha: "`x = {}` creates an empty `dict`, NOT an empty `set`! Always use `x = set()` for an empty set."
      }
    ]
  },
  {
    id: "day-4",
    studyDay: "Study Day 4 · Dec 26",
    playlistRange: "Days 35 – 48",
    title: "Exceptions, Modules, Virtual Envs & Scope",
    summary: "Master for-else, try/except/else/finally, custom exceptions, ternary expressions, enumerate, venv isolation, import internals, __name__ == '__main__', os module, and LEGB scope.",
    topics: [
      {
        day: "Day 35–38",
        title: "for-else, Exception Handling, finally & Custom Errors",
        docs: [
          "`for ... else:` (and `while ... else:`): The `else` block executes ONLY if the loop finished naturally without hitting `break`—ideal for search loops ('if not found').",
          "`try / except / else / finally`: Catch specific exceptions (`ValueError`, `KeyError`) rather than bare `except:`. `else` runs if `try` succeeded; `finally` ALWAYS runs for cleanup (closing files/connections) even if an exception propagates or `return` is called.",
          "Raise exceptions explicitly with `raise ValueError('msg')` or define domain-specific exceptions by subclassing `Exception`."
        ],
        reference: "Exception Hierarchy: `BaseException -> Exception -> (ValueError, TypeError, KeyError, OSError, RuntimeError, ...)`",
        syntax: "try: ... except Err as e: ... else: ... finally: ...",
        code: `class RateLimitError(Exception):
    """Raised when API quota is exceeded."""

def find_first_even(nums):
    for n in nums:
        if n % 2 == 0:
            print("Found even:", n)
            break
    else:
        print("No even numbers found")

find_first_even([1, 3, 5])`,
        output: `No even numbers found`,
        gotcha: "Never put `return` inside a `finally` block—it silently swallows exceptions raised in `try` and overrides return values!"
      },
      {
        day: "Day 40–42 & 47",
        title: "Secret Code Exercise, Short-hand if-else & enumerate()",
        docs: [
          "Ternary (conditional) expression: `result = true_val if condition else false_val`. Evaluates lazily—only the chosen branch is executed.",
          "`enumerate(iterable, start=0)` yields `(index, item)` pairs, replacing error-prone manual `i = 0; i += 1` counters.",
          "Exercise 4 (Secret Code Language): Combines string slicing, random padding, `split()`, and `join()` to encode/decode words."
        ],
        reference: "Keep ternary expressions single-level. Use `if/elif/else` whenever there are 3 or more branches.",
        syntax: "val = a if cond else b  |  for idx, item in enumerate(seq, start=0):",
        code: `scores = [92, 45, 78]
for rank, score in enumerate(scores, start=1):
    status = "PASS" if score >= 50 else "FAIL"
    print(f"#{rank}: {score} -> {status}")`,
        output: `#1: 92 -> PASS
#2: 45 -> FAIL
#3: 78 -> PASS`,
        gotcha: "Be careful with operator precedence in ternary expressions: `10 + 5 if False else 2` evaluates as `(10 + 5) if False else 2` -> `2`, NOT `10 + (5 if False else 2)`."
      },
      {
        day: "Day 43–45",
        title: "Virtual Environments, import Internals & __name__ == '__main__'",
        docs: [
          "Virtual Environments (`python -m venv .venv`) create an isolated Python binary and `site-packages` directory per project, preventing version conflicts between projects.",
          "How `import` works: Python searches `sys.modules` (cache) -> built-in modules -> directories in `sys.path` (current dir, `PYTHONPATH`, `site-packages`).",
          "`if __name__ == '__main__':`: When a script is run directly, `__name__` is `'__main__'`. When imported by another module, `__name__` is the module's name. This guard prevents side effects on import."
        ],
        reference: "Activate venv: Linux/macOS `source .venv/bin/activate` | Windows `.venv\\Scripts\\activate` | Exit `deactivate`",
        syntax: "python -m venv .venv  |  if __name__ == '__main__': main()",
        code: `def greet(name: str) -> str:
    return f"Hello, {name}!"

if __name__ == "__main__":
    # Only executes when run directly: python script.py
    print(greet("Developer"))`,
        output: `Hello, Developer!`,
        gotcha: "Avoid `from module import *` in production code—it pollutes the local namespace, hides where names come from, and can silently overwrite existing variables."
      },
      {
        day: "Day 46 & 48",
        title: "os Module & Scope Resolution (LEGB Rule)",
        docs: [
          "The `os` module interfaces with the operating system: `os.getcwd()`, `os.listdir()`, `os.makedirs(path, exist_ok=True)`, `os.path.join()`, `os.path.exists()`, `os.rename()`, `os.environ.get('API_KEY')`.",
          "LEGB Scope Rule: Python resolves variable names in order: Local (inside current function) -> Enclosing (outer function in closures) -> Global (module level) -> Built-in (`len`, `sum`).",
          "Use `global x` to rebind a module variable inside a function, and `nonlocal x` to rebind an enclosing function's variable inside a nested function."
        ],
        reference: "For modern path manipulation, `pathlib.Path` (e.g. `Path('dir') / 'file.txt'`) is an object-oriented alternative to `os.path`.",
        syntax: "global var | nonlocal var | os.path.join(a, b) | os.listdir(path)",
        code: `import os

def make_counter():
    count = 0                    # Enclosing scope
    def inc():
        nonlocal count
        count += 1
        return count
    return inc

counter = make_counter()
print(counter(), counter())      # 1 2
print("Current dir:", os.getcwd())`,
        output: `1 2
Current dir: /home/user/project`,
        gotcha: "If you assign `x = 10` anywhere in a function body, Python marks `x` as Local for the ENTIRE function—reading `x` before assigning it raises `UnboundLocalError`."
      }
    ]
  },
  {
    id: "day-5",
    studyDay: "Study Day 5 · Dec 27",
    playlistRange: "Days 49 – 60",
    title: "File I/O, Functional Tools & OOP Foundations",
    summary: "Master safe File I/O with context managers, lambda/map/filter/reduce, identity vs equality (is vs ==), OOP classes, constructors, decorators, and @property.",
    topics: [
      {
        day: "Day 49–51",
        title: "File I/O: open(), Streaming, seek() & tell()",
        docs: [
          "`open(path, mode, encoding='utf-8')` modes: `'r'` (read), `'w'` (write, truncates existing), `'a'` (append), `'x'` (create, fails if exists), `'b'` (binary for images/PDFs), `'+'` (read+write).",
          "Always use `with open(...) as f:` (Context Manager)—it guarantees `f.close()` is called even if an exception occurs mid-read.",
          "Reading strategies: `f.read()` (entire file as str), `f.readline()` (one line), `f.readlines()` (list of all lines), or `for line in f:` (lazy O(1) memory streaming).",
          "Random access: `f.tell()` returns current byte offset; `f.seek(offset)` jumps to a byte offset; `f.truncate(size)` resizes the file."
        ],
        reference: "Always specify `encoding='utf-8'` on text files so your code behaves identically on Windows (which defaults to cp1252) and Linux/macOS.",
        syntax: "with open(path, mode='r', encoding='utf-8') as f: data = f.read()",
        code: `with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Line 1: Python\\nLine 2: File I/O\\n")

with open("notes.txt", "r", encoding="utf-8") as f:
    print("Start pos:", f.tell())
    first = f.readline().strip()
    print("First:", first, "| Pos after:", f.tell())`,
        output: `Start pos: 0
First: Line 1: Python | Pos after: 15`,
        gotcha: "Calling `f.read()` twice returns `''` the second time because the file cursor is at EOF. Call `f.seek(0)` to rewind."
      },
      {
        day: "Day 52–54 & 55, 63",
        title: "Lambda, map/filter/reduce, is vs == & Snake Water Gun",
        docs: [
          "`lambda args: expr` defines a single-expression anonymous function, ideal as inline callbacks for `sorted(..., key=...)`, `min()`, or `max()`.",
          "`map(fn, iter)` transforms items lazily; `filter(fn, iter)` keeps truthy items lazily; `functools.reduce(fn, iter, init)` folds a sequence into one value.",
          "`==` checks value equality (`__eq__`); `is` checks memory identity (`id(a) == id(b)`). Use `is` ONLY for `None`, `True`, `False`.",
          "Exercise 5 (Snake Water Gun): Matrix-based win/loss/draw lookup table avoids verbose nested `if/elif` chains."
        ],
        reference: "In modern Python, list comprehensions (`[f(x) for x in xs if p(x)]`) are usually preferred over `map`/`filter` for readability.",
        syntax: "lambda args: expr  |  map(fn, iter)  |  filter(fn, iter)  |  reduce(fn, iter)",
        code: `from functools import reduce

nums = [1, 2, 3, 4, 5, 6]
evens_sq = list(map(lambda x: x * x, filter(lambda x: x % 2 == 0, nums)))
product = reduce(lambda a, b: a * b, [1, 2, 3, 4], 1)
print("Even squares:", evens_sq, "| 4! =", product)

x = [1, 2]; y = [1, 2]
print("x == y:", x == y, "| x is y:", x is y)  # True, False`,
        output: `Even squares: [4, 16, 36] | 4! = 24
x == y: True | x is y: False`,
        gotcha: "CPython interns small integers (-5 to 256) and some strings, so `256 is 256` is True while `257 is 257` may be False. Never use `is` for value comparison."
      },
      {
        day: "Day 56–58",
        title: "OOP Intro, Classes, Objects & __init__ Constructors",
        docs: [
          "Object-Oriented Programming models entities as objects bundling state (attributes) and behavior (methods). Core pillars: Encapsulation, Abstraction, Inheritance, Polymorphism.",
          "A `class` is a blueprint; calling `ClassName(...)` instantiates an object. Python passes the new instance automatically as the first argument `self` to every instance method.",
          "`__init__(self, ...)` is the initializer method called right after object allocation (`__new__`) to set initial instance attributes."
        ],
        reference: "Use `@dataclass` from `dataclasses` when building data-holding classes to auto-generate `__init__`, `__repr__`, and `__eq__`.",
        syntax: "class Name: def __init__(self, ...): self.attr = val",
        code: `class Product:
    def __init__(self, name: str, price: float):
        self.name = name
        self.price = price

    def apply_discount(self, pct: float) -> float:
        return round(self.price * (1 - pct / 100), 2)

laptop = Product("Laptop", 1000.0)
print(laptop.name, "after 15% off:", laptop.apply_discount(15))`,
        output: `Laptop after 15% off: 850.0`,
        gotcha: "`__init__` must NEVER return a value other than `None` (returning anything else raises `TypeError`)."
      },
      {
        day: "Day 59–60",
        title: "Decorators & Getters/Setters (@property)",
        docs: [
          "A decorator is a callable that takes a function, wraps it in an inner `wrapper(*args, **kwargs)` function to add behavior (logging, timing, auth, caching), and returns the wrapper.",
          "Always decorate the inner wrapper with `@functools.wraps(func)` so `__name__`, `__doc__`, and type annotations are preserved.",
          "`@property` lets you expose a method as a readable attribute, while `@attr.setter` lets you validate assignments without breaking attribute syntax."
        ],
        reference: "`@decorator` above `def foo():` is syntactic sugar for `foo = decorator(foo)`.",
        syntax: "@functools.wraps(fn)  |  @property def x(self):  |  @x.setter",
        code: `import functools, time

def timed(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        t0 = time.perf_counter()
        res = func(*args, **kwargs)
        print(f"{func.__name__} took {(time.perf_counter()-t0)*1000:.2f}ms")
        return res
    return wrapper

class Temperature:
    def __init__(self, celsius: float):
        self.celsius = celsius
    @property
    def celsius(self): return self._c
    @celsius.setter
    def celsius(self, val):
        if val < -273.15: raise ValueError("Below absolute zero!")
        self._c = val`,
        output: `Temperature(25).celsius -> 25 | Temperature(-300) -> ValueError`,
        gotcha: "Inside `@celsius.setter`, assign to `self._c` (private backing field), NOT `self.celsius`, or you will trigger infinite recursion!"
      }
    ]
  },
  {
    id: "day-6",
    studyDay: "Study Day 6 · Dec 28",
    playlistRange: "Days 61 – 75",
    title: "Advanced OOP, Inheritance & Dunder Methods",
    summary: "Master inheritance, access modifier conventions, class vs instance variables, @staticmethod, @classmethod, introspection (dir/__dict__/help), super(), dunder methods, and method overriding.",
    topics: [
      {
        day: "Day 61–62 & 64, 67",
        title: "Inheritance, Access Modifiers & Library Management System",
        docs: [
          "Inheritance (`class Child(Parent):`) enables code reuse and IS-A relationships. `isinstance(obj, Parent)` is `True` for child instances.",
          "Python Access Conventions: `name` (public), `_name` (protected—internal use convention, still accessible), `__name` (private—name-mangled by Python to `_ClassName__name` to prevent accidental subclass collisions).",
          "Exercise 6 (Library Management System): Models books and count invariants inside a class, demonstrating encapsulation."
        ],
        reference: "Name mangling happens at compile time for any identifier starting with two underscores `__` and NOT ending with two underscores.",
        syntax: "class Child(Parent):  |  self.pub | self._prot | self.__priv",
        code: `class Account:
    def __init__(self, owner, balance):
        self.owner = owner         # public
        self._tier = "Gold"        # protected convention
        self.__balance = balance   # mangled to _Account__balance

    def get_balance(self):
        return self.__balance

acc = Account("Riya", 5000)
print(acc.get_balance(), acc._Account__balance)`,
        output: `5000 5000`,
        gotcha: "`__balance` is NOT cryptographic security—it only prevents accidental name clashes in subclasses."
      },
      {
        day: "Day 65–66 & 68, 75",
        title: "@staticmethod, Class vs Instance Vars & Clear the Clutter",
        docs: [
          "Class variables are defined on the class body and shared by all instances. Instance variables are defined on `self` inside `__init__` and belong to each object.",
          "`@staticmethod` defines a helper function inside a class namespace that needs neither `self` nor `cls`.",
          "Exercise 7 (Clear the Clutter): Uses `os.listdir()` and `os.rename()` to batch-rename files matching an extension (e.g. `.png`) sequentially."
        ],
        reference: "Lookup order for `obj.attr`: Instance `__dict__` -> Class `__dict__` -> Parent classes (MRO).",
        syntax: "@staticmethod def helper(x):  |  ClassVar vs self.instance_var",
        code: `class Employee:
    company = "TechCorp"           # class variable
    def __init__(self, name):
        self.name = name           # instance variable

    @staticmethod
    def is_workday(day_num: int) -> bool:
        return 1 <= day_num <= 5

e1, e2 = Employee("A"), Employee("B")
e1.company = "Startup"             # creates instance var on e1 only!
print(e1.company, e2.company)      # Startup TechCorp`,
        output: `Startup TechCorp`,
        gotcha: "Mutating a mutable class variable (like `Employee.tags.append('x')`) affects ALL instances. Keep mutable state on `self`."
      },
      {
        day: "Day 69–71",
        title: "@classmethod, Alternative Constructors & Introspection",
        docs: [
          "`@classmethod` receives the class (`cls`) as its first parameter. It can inspect/modify class state and act as an Alternative Constructor (factory method) such as `Date.from_string('2026-12-28')`.",
          "Using `cls(...)` inside a `@classmethod` ensures subclasses calling the factory return an instance of the subclass, not the base class.",
          "Introspection tools: `dir(obj)` returns all valid attributes/methods; `obj.__dict__` returns the dictionary of writable instance attributes; `help(obj)` prints formatted docstrings."
        ],
        reference: "Standard library examples of `@classmethod` factories: `dict.fromkeys()`, `datetime.fromtimestamp()`, `int.from_bytes()`.",
        syntax: "@classmethod def from_str(cls, s): return cls(...)  |  dir(obj) | obj.__dict__",
        code: `class Person:
    def __init__(self, name: str, age: int):
        self.name, self.age = name, age

    @classmethod
    def from_dash_str(cls, data: str):
        name, age = data.split("-")
        return cls(name, int(age))

p = Person.from_dash_str("Meera-27")
print(p.__dict__)                  # {'name': 'Meera', 'age': 27}`,
        output: `{'name': 'Meera', 'age': 27}`,
        gotcha: "If a class defines `__slots__`, instances will NOT have a `__dict__` attribute."
      },
      {
        day: "Day 72–74",
        title: "super(), Magic/Dunder Methods & Method Overriding",
        docs: [
          "`super()` returns a proxy object that delegates method calls to the next class in the Method Resolution Order (MRO)—essential for calling parent `__init__` cleanly.",
          "Magic (Dunder) Methods let custom classes integrate with Python's built-in syntax: `__str__` (`str()`, `print()`), `__repr__` (debugger/REPL), `__len__` (`len()`), `__call__` (`obj()`), `__getitem__` (`obj[i]`).",
          "Method Overriding: A child class redefines a parent method with the same name. Call `super().method()` inside it to extend rather than completely replace parent behavior."
        ],
        reference: "Always implement `__repr__` first; if `__str__` is missing, Python automatically falls back to `__repr__`.",
        syntax: "super().method()  |  __str__ | __repr__ | __len__ | __call__",
        code: `class LoggerList(list):
    def append(self, item):
        print(f"Appending {item!r}")
        super().append(item)

class Multiplier:
    def __init__(self, factor): self.factor = factor
    def __call__(self, x): return x * self.factor

double = Multiplier(2)
print("Callable object:", double(21))  # 42`,
        output: `Callable object: 42`,
        gotcha: "If you define `__eq__` on a class without `__hash__`, Python sets `__hash__ = None` and instances can no longer be placed in sets or used as dict keys."
      }
    ]
  },
  {
    id: "day-7",
    studyDay: "Study Day 7 · Dec 29",
    playlistRange: "Days 76 – 88",
    title: "Polymorphism, MRO & Standard Library Power",
    summary: "Master operator overloading, all 5 inheritance patterns and C3 MRO, PDF merging, time benchmarking, CLI utilities with argparse, walrus operator (:=), and shutil.",
    topics: [
      {
        day: "Day 77",
        title: "Operator Overloading",
        docs: [
          "Operator overloading lets custom objects work with `+` (`__add__`), `-` (`__sub__`), `*` (`__mul__`), `==` (`__eq__`), `<` (`__lt__`), etc.",
          "Best practice: If `other` is an incompatible type, return `NotImplemented` (do NOT raise `TypeError`) so Python can try the reflected method `other.__radd__(self)`."
        ],
        reference: "Use `@functools.total_ordering` on a class with `__eq__` and `__lt__` to automatically generate `<=`, `>`, `>=`.",
        syntax: "def __add__(self, other):  |  def __eq__(self, other):  |  return NotImplemented",
        code: `class Vector2D:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __add__(self, other):
        if not isinstance(other, Vector2D):
            return NotImplemented
        return Vector2D(self.x + other.x, self.y + other.y)
    def __eq__(self, other):
        return isinstance(other, Vector2D) and (self.x, self.y) == (other.x, other.y)
    def __repr__(self):
        return f"Vector2D({self.x}, {self.y})"

print(Vector2D(1, 2) + Vector2D(3, 4))`,
        output: `Vector2D(4, 6)`,
        gotcha: "Implementing `__add__` does not automatically update `+=` efficiently unless you also implement `__iadd__` (optional for immutable value objects)."
      },
      {
        day: "Day 78–81",
        title: "Inheritance Hierarchies & C3 Linearization (MRO)",
        docs: [
          "5 Inheritance Patterns: Single (`A->B`), Multiple (`A, B -> C`), Multilevel (`A->B->C`), Hierarchical (`A->B, A->C`), Hybrid (mix of multiple + multilevel/hierarchical).",
          "Diamond Problem: When `D(B, C)` and both `B` and `C` inherit from `A`, Python computes a deterministic linear search order called MRO using C3 Linearization.",
          "Every class in a cooperative multiple-inheritance hierarchy should call `super()` so `A` is initialized/called exactly ONCE."
        ],
        reference: "Inspect MRO anytime with `ClassName.mro()` or `ClassName.__mro__`.",
        syntax: "class Child(Left, Right):  |  Child.mro()",
        code: `class Base:
    def who(self): return ["Base"]
class Left(Base):
    def who(self): return ["Left"] + super().who()
class Right(Base):
    def who(self): return ["Right"] + super().who()
class Child(Left, Right):
    def who(self): return ["Child"] + super().who()

print("Call order:", Child().who())
print("MRO:", [c.__name__ for c in Child.mro()])`,
        output: `Call order: ['Child', 'Left', 'Right', 'Base']
MRO: ['Child', 'Left', 'Right', 'Base', 'object']`,
        gotcha: "Impossible inheritance orders (e.g., `class X(A, B)` and `class Y(B, A)` then `class Z(X, Y)`) raise `TypeError: Cannot create a consistent method resolution order (MRO)`."
      },
      {
        day: "Day 76, 82–88",
        title: "time, argparse, Walrus Operator (:=), shutil & Exercises",
        docs: [
          "`time` module: Use `time.perf_counter()` (highest resolution, monotonic) for benchmarking code, `time.sleep(s)` to pause, and `time.strftime()` / `strptime()` for formatting.",
          "`argparse`: Standard library for building professional CLI tools with positional args, optional `--flags`, type validation, and auto-generated `--help`.",
          "Walrus Operator `:=` (Assignment Expression, Python 3.8+): Assigns a value to a variable *inside* an expression, avoiding duplicate function calls in `if`, `while`, and comprehensions.",
          "`shutil`: High-level file operations—`shutil.copy2(src, dst)` (copies file + timestamps/permissions), `shutil.move()`, `shutil.rmtree()` (recursive delete), `shutil.disk_usage()`."
        ],
        reference: "Exercises covered: Day 76/82 Merge PDF (`pypdf.PdfWriter`), Day 83/88 Text-to-Speech Shoutouts (`pyttsx3` / OS TTS).",
        syntax: "(var := expr)  |  time.perf_counter()  |  argparse.ArgumentParser()  |  shutil.copy2()",
        code: `import time, shutil

t0 = time.perf_counter()
# Walrus operator avoids calling len() twice
words = ["python", "go", "rust", "typescript"]
long_words = {w: n for w in words if (n := len(w)) >= 5}
elapsed = (time.perf_counter() - t0) * 1000
print(long_words, f"in {elapsed:.3f}ms")`,
        output: `{'python': 6, 'typescript': 10} in 0.012ms`,
        gotcha: "`time.time()` can jump backward if the system clock syncs (NTP). Always use `time.perf_counter()` for measuring durations."
      }
    ]
  },
  {
    id: "day-8",
    studyDay: "Study Day 8 · Dec 30",
    playlistRange: "Days 89 – 95",
    title: "HTTP Requests, Generators, Caching & Regex",
    summary: "Master REST API calls with requests, memory-efficient generators with yield, memoization with @lru_cache, desktop notifications, and Regular Expressions.",
    topics: [
      {
        day: "Day 89–90 & 93",
        title: "Requests Module & News App Exercise",
        docs: [
          "`requests` is Python's de facto HTTP client: `requests.get(url, params=..., headers=..., timeout=10)` and `requests.post(url, json=payload, timeout=10)`.",
          "Production Checklist: 1) ALWAYS pass `timeout=...` (without it, a hung server blocks your process forever), 2) Call `resp.raise_for_status()` to turn 4xx/5xx responses into exceptions, 3) Parse JSON with `resp.json()`.",
          "Exercise 10 (News App): Fetches live headlines from a News API by topic query and formats articles cleanly."
        ],
        reference: "Use `with requests.Session() as s:` when making multiple requests to the same API—it reuses TCP/TLS connections and persists headers/cookies.",
        syntax: "resp = requests.get(url, params=..., headers=..., timeout=5); resp.raise_for_status()",
        code: `import requests

def fetch_github_zen():
    try:
        resp = requests.get("https://api.github.com/zen", timeout=5)
        resp.raise_for_status()
        return resp.text
    except requests.Timeout:
        return "Request timed out"
    except requests.RequestException as err:
        return f"HTTP error: {err}"`,
        output: `"Keep it logically awesome." (HTTP 200 text)`,
        gotcha: "Passing `data=dict` sends form-encoded data (`application/x-www-form-urlencoded`), whereas `json=dict` serializes to JSON (`application/json`)."
      },
      {
        day: "Day 91–92 & 94, 99",
        title: "Generators, Function Caching (@lru_cache) & Notifications",
        docs: [
          "Any function containing `yield` is a generator function. Calling it returns a lazy generator iterator without executing the body yet; each `next()` runs until the next `yield` and suspends all local state.",
          "Memory Advantage: Processing 10 million records with a generator uses `O(1)` RAM instead of gigabytes.",
          "`@functools.lru_cache(maxsize=128)` memoizes recent function results in an LRU dictionary. Python 3.9+ also provides `@functools.cache` for unbounded caching.",
          "Exercise 11 (Drink Water Reminder): Uses `time.sleep()` + OS notification libraries (`plyer` or `notify-send`) on a background loop."
        ],
        reference: "Generator Expression: `sum(x*x for x in range(1_000_000))` computes the sum in constant memory.",
        syntax: "def gen(): yield val  |  @functools.lru_cache(maxsize=128)",
        code: `from functools import lru_cache

def fibonacci_stream(limit: int):
    a, b = 0, 1
    for _ in range(limit):
        yield a
        a, b = b, a + b

print("Stream:", list(fibonacci_stream(8)))

@lru_cache(maxsize=64)
def expensive_compute(n: int) -> int:
    return n * n`,
        output: `Stream: [0, 1, 1, 2, 3, 5, 8, 13]`,
        gotcha: "Generators are single-use iterators! Once exhausted, iterating over the same generator object again yields nothing."
      },
      {
        day: "Day 95",
        title: "Regular Expressions (re Module)",
        docs: [
          "Regex matches text patterns cleanly. Core functions: `re.search()` (first match anywhere), `re.match()` (must match at index 0), `re.fullmatch()` (entire string must match), `re.findall()` (list of matches), `re.finditer()` (lazy match objects), `re.sub()` (search & replace).",
          "Essential Tokens: `\\d` (digit), `\\w` (alphanumeric + `_`), `\\s` (whitespace), `.` (any char except newline), `^` / `$` (start/end), `+` (1+), `*` (0+), `?` (0 or 1), `{m,n}` (quantifier), `(...)` (capture group).",
          "Compile frequently used patterns once with `re.compile(r'...')` for cleaner code and faster repeated matching."
        ],
        reference: "Always use raw strings `r'\\d+'` so Python doesn't interpret `\\d` or `\\b` as string escape sequences.",
        syntax: "re.compile(r'pattern') | re.search() | re.match() | re.findall() | re.sub()",
        code: `import re

log = "User=alice IP=192.168.1.42 Status=200 | User=bob IP=10.0.0.5 Status=404"
pattern = re.compile(r"User=(\\w+)\\s+IP=([\\d.]+)\\s+Status=(\\d+)")
for user, ip, status in pattern.findall(log):
    print(f"{user} @ {ip} -> HTTP {status}")`,
        output: `alice @ 192.168.1.42 -> HTTP 200
bob @ 10.0.0.5 -> HTTP 404`,
        gotcha: "Quantifiers `*` and `+` are greedy (match as much as possible). Add `?` (`*?`, `+?`) for non-greedy matching, e.g. `r'<.*?>'`."
      }
    ]
  },
  {
    id: "day-9",
    studyDay: "Study Day 9 · Dec 31",
    playlistRange: "Days 96 – 100",
    title: "AsyncIO, Multithreading, Multiprocessing & Mastery",
    summary: "Master Python's 3 concurrency models (AsyncIO, Threading, Multiprocessing), understand the GIL, and chart your post-100-days engineering roadmap.",
    topics: [
      {
        day: "Day 96",
        title: "AsyncIO (Cooperative Single-Threaded Concurrency)",
        docs: [
          "`asyncio` runs thousands of concurrent I/O operations on a single thread using an Event Loop and cooperative multitasking.",
          "`async def` defines a coroutine function. Calling it returns a coroutine object; you must `await` it or schedule it with `asyncio.create_task()` / `asyncio.gather()`.",
          "Whenever a coroutine hits `await asyncio.sleep(...)` or an async network call, it yields control back to the event loop so other tasks can run."
        ],
        reference: "Use `asyncio.gather(*tasks)` to run coroutines concurrently and collect results in order.",
        syntax: "async def fn(): await other()  |  asyncio.run(main())",
        code: `import asyncio

async def download(name: str, delay: float) -> str:
    await asyncio.sleep(delay)
    return f"{name} complete"

async def main():
    results = await asyncio.gather(
        download("users.json", 0.3),
        download("orders.json", 0.2),
    )
    print(results)

asyncio.run(main())`,
        output: `['users.json complete', 'orders.json complete']`,
        gotcha: "Never call blocking functions like `time.sleep()` or `requests.get()` inside `async def`—they block the entire event loop! Use `asyncio.sleep()` and `httpx`/`aiohttp`."
      },
      {
        day: "Day 97",
        title: "Multithreading & The GIL",
        docs: [
          "Threads run inside the same process and share the same memory heap. In CPython, the Global Interpreter Lock (GIL) ensures only one thread executes Python bytecode at a time.",
          "Why Threading STILL speeds up I/O: CPython releases the GIL whenever a thread waits on disk I/O, network sockets, or `time.sleep()`.",
          "Use `concurrent.futures.ThreadPoolExecutor` for clean worker pools, automatic exception propagation, and `with` cleanup. Protect shared mutable state with `threading.Lock()`."
        ],
        reference: "Rule: Use `ThreadPoolExecutor` for I/O-bound tasks when your libraries are synchronous (like `requests` or `sqlite3`).",
        syntax: "with ThreadPoolExecutor(max_workers=4) as pool: pool.map(fn, items)",
        code: `from concurrent.futures import ThreadPoolExecutor
import threading, time

lock = threading.Lock()
counter = 0

def worker(n):
    global counter
    time.sleep(0.05)
    with lock:
        counter += n

with ThreadPoolExecutor(max_workers=4) as pool:
    pool.map(worker, [1, 2, 3, 4])
print("Safe counter:", counter)`,
        output: `Safe counter: 10`,
        gotcha: "CPU-bound loops (e.g., prime counting) in Python threads often run SLOWER than single-threaded code due to GIL contention!"
      },
      {
        day: "Day 98",
        title: "Multiprocessing (True Multi-Core Parallelism)",
        docs: [
          "`multiprocessing` spawns independent OS processes, each with its own Python interpreter, memory space, and GIL—achieving true multi-core CPU parallelism.",
          "Ideal for CPU-bound workloads: number crunching, image/video processing, cryptography, and data parsing.",
          "Because processes do not share memory, data passed to workers is serialized via `pickle`, which adds IPC overhead—keep tasks coarse-grained."
        ],
        reference: "Always use `concurrent.futures.ProcessPoolExecutor` and guard the entry point with `if __name__ == '__main__':`.",
        syntax: "if __name__ == '__main__': with ProcessPoolExecutor() as pool: ...",
        code: `from concurrent.futures import ProcessPoolExecutor

def sum_squares(n: int) -> int:
    return sum(i * i for i in range(n))

if __name__ == "__main__":
    with ProcessPoolExecutor() as pool:
        results = list(pool.map(sum_squares, [100_000, 200_000, 300_000]))
        print("Results:", results)`,
        output: `Results: [333328333350000, 2666646666670000, 8999955000050000]`,
        gotcha: "Omitting `if __name__ == '__main__':` on Windows/macOS causes child processes to re-import the script and spawn infinite processes!"
      },
      {
        day: "Day 100",
        title: "Conclusion, Architecture Summary & Next Steps",
        docs: [
          "Concurrency Decision Matrix: 1) CPU-bound -> `ProcessPoolExecutor` / NumPy; 2) I/O-bound (sync libs) -> `ThreadPoolExecutor`; 3) High-concurrency I/O (1000+ sockets) -> `asyncio`.",
          "Production Engineering Habits: Write type hints (`mypy`/`pyright`), automated tests (`pytest`), formatters (`ruff`/`black`), and structured logging instead of `print()`.",
          "Next Career Tracks: Web/Backend (FastAPI + PostgreSQL + Redis + Docker), Data/AI (NumPy + Pandas + Scikit-Learn + PyTorch), or Automation/SRE (pytest + Playwright + CI/CD)."
        ],
        reference: "2027 Readiness Checklist: Build 2 deployed projects, solve 50+ LeetCode Easy/Medium in Python, and master Python internals (GIL, generators, decorators, OOP).",
        syntax: "Type Hints + Docstring + Validation + Unit Tests (pytest)",
        code: `# Production-ready Python function template
from typing import Iterable

def average(values: Iterable[float]) -> float:
    \"\"\"Compute arithmetic mean; raises ValueError on empty input.\"\"\"
    nums = list(values)
    if not nums:
        raise ValueError("Cannot compute average of empty sequence")
    return sum(nums) / len(nums)`,
        output: `average([10, 20, 30]) -> 20.0`,
        gotcha: "Tutorial purgatory ends when you build your own projects from scratch without copying video code line-by-line."
      }
    ]
  },
  {
    id: "gfg-track",
    studyDay: "Bonus · GFG Complete",
    playlistRange: "GFG Core + Stack",
    title: "Collections, Abstraction, Databases, Data Science & Web",
    summary: "GeeksforGeeks Python curriculum additions: collections (Counter, deque, heapq, defaultdict), ABC abstraction, custom iterators, pathlib, SQLite/MongoDB, Data Science, and Flask/Django.",
    topics: [
      {
        day: "GFG Collections",
        title: "collections Module: Counter, deque, heapq & defaultdict",
        docs: [
          "`Counter`: Dict subclass for counting hashable objects in O(N). Provides `.most_common(k)`.",
          "`deque`: Double-ended queue supporting O(1) `append()`, `appendleft()`, `pop()`, and `popleft()` (unlike `list.pop(0)` which is O(N)).",
          "`heapq`: Min-heap priority queue in Python (`heappush`, `heappop`, `heapify`). Negate values for a max-heap.",
          "`defaultdict(factory)`: Automatically initializes missing keys (e.g., `defaultdict(list)` or `defaultdict(int)`), avoiding `KeyError`."
        ],
        reference: "`OrderedDict` is still useful for `move_to_end(key)` and `popitem(last=False)` (LRU Cache).",
        syntax: "from collections import Counter, deque, defaultdict; import heapq",
        code: `from collections import Counter, deque, defaultdict
import heapq

print("Top 2 chars:", Counter("abracadabra").most_common(2))

dq = deque([10, 20])
dq.appendleft(5); dq.append(30)
print("Deque:", list(dq), "| popleft:", dq.popleft())

h = [5, 1, 9, 3]
heapq.heapify(h)
print("Min pop:", heapq.heappop(h))`,
        output: `Top 2 chars: [('a', 5), ('b', 2)]
Deque: [5, 10, 20, 30] | popleft: 5
Min pop: 1`,
        gotcha: "Passing `defaultdict(list)` into JSON or checking `d[missing]` creates the key on read! Use `d.get(missing)` if you don't want side-effect key creation."
      },
      {
        day: "GFG OOP+",
        title: "Abstraction (abc) & Custom Iterators (__iter__, __next__)",
        docs: [
          "Abstraction hides internal implementation details and enforces a contract using `abc.ABC` and `@abstractmethod`. You cannot instantiate an abstract class until all abstract methods are implemented.",
          "Iterator Protocol: Any object implementing `__iter__(self)` (returns `self`) and `__next__(self)` (returns next value or raises `StopIteration`) works in `for` loops."
        ],
        reference: "All generators are iterators, but not all iterators are generators.",
        syntax: "from abc import ABC, abstractmethod  |  def __iter__(self):  |  def __next__(self):",
        code: `from abc import ABC, abstractmethod

class PaymentGateway(ABC):
    @abstractmethod
    def pay(self, amount: float) -> str: ...

class UPI(PaymentGateway):
    def pay(self, amount: float) -> str:
        return f"Paid Rs.{amount} via UPI"

class CountDown:
    def __init__(self, n): self.n = n
    def __iter__(self): return self
    def __next__(self):
        if self.n <= 0: raise StopIteration
        val = self.n; self.n -= 1
        return val

print(UPI().pay(499), list(CountDown(3)))`,
        output: `Paid Rs.499 via UPI [3, 2, 1]`,
        gotcha: "Instantiating a subclass that forgot to implement even one `@abstractmethod` raises `TypeError: Can't instantiate abstract class`."
      },
      {
        day: "GFG Files & DB",
        title: "pathlib & Database Handling (SQLite, SQLAlchemy, MongoDB)",
        docs: [
          "`pathlib.Path`: Modern object-oriented filesystem paths (`Path('data') / 'users.json'`, `.exists()`, `.read_text()`, `.mkdir(parents=True, exist_ok=True)`).",
          "`sqlite3`: Built-in serverless SQL database in Python's standard library. Always use parameterized queries (`?`) to prevent SQL injection.",
          "Production DBs: `SQLAlchemy` (ORM for PostgreSQL/MySQL), `pymysql`/`psycopg`, and `pymongo` for MongoDB document stores."
        ],
        reference: "Never format SQL strings with f-strings (`f'SELECT * WHERE id={uid}'`)—always pass parameters as a tuple `(uid,)`.",
        syntax: "import sqlite3; conn = sqlite3.connect(':memory:'); cur.execute(sql, params)",
        code: `import sqlite3

with sqlite3.connect(":memory:") as conn:
    cur = conn.cursor()
    cur.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)")
    cur.execute("INSERT INTO users (name) VALUES (?)", ("Aarav",))
    rows = cur.execute("SELECT id, name FROM users").fetchall()
    print("DB Rows:", rows)`,
        output: `DB Rows: [(1, 'Aarav')]`,
        gotcha: "SQLite `:memory:` databases exist only for that connection and disappear when closed."
      },
      {
        day: "GFG Ecosystem",
        title: "Data Science & Web Development Stack Overview",
        docs: [
          "Data Science & AI: `NumPy` (vectorized N-D arrays), `Pandas` (DataFrames for tabular data), `Matplotlib`/`Seaborn` (visualization), `Scikit-Learn` (ML), `PyTorch`/`TensorFlow` (Deep Learning).",
          "Web Development: `Flask` (lightweight micro-framework + Jinja2), `Django` (batteries-included ORM, Admin, DRF), `FastAPI` (modern async APIs with automatic OpenAPI docs & Pydantic validation)."
        ],
        reference: "Choose FastAPI for high-performance async APIs, Django for full-stack admin/CMS apps, and Flask for simple microservices.",
        syntax: "pip install numpy pandas scikit-learn fastapi uvicorn django flask",
        code: `# Conceptual FastAPI + Pydantic endpoint pattern
# from fastapi import FastAPI
# app = FastAPI()
# @app.get("/health")
# async def health():
#     return {"status": "ok"}
print("Ecosystem: NumPy/Pandas (Data) | FastAPI/Django/Flask (Web)")`,
        output: `Ecosystem: NumPy/Pandas (Data) | FastAPI/Django/Flask (Web)`,
        gotcha: "Avoid using Python `for` loops over large NumPy arrays or Pandas DataFrames—use vectorized operations for 10x–100x speedups."
      }
    ]
  }
];
