// Day-Wise Coding Questions Part 2: Study Days 4, 5, 6 (20 questions each = 60 problems)
window.HANDBOOK_CODING = window.HANDBOOK_CODING || [];
window.HANDBOOK_CODING.push(
  // ================= STUDY DAY 4 (Days 35–48) — 20 Questions =================
  {
    id: "d4-1", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Easy", topic: "for-else & enumerate",
    title: "First Target Index with for-else & enumerate",
    prompt: "Write a function `find_first(items, pred)` that searches through `items` using `enumerate()` to track both index and value. If an item satisfies `pred(val)`, return `(idx, val)`. If the loop finishes without finding a match, return `None` from the `else` block of `for-else`.",
    example: "find_first([11, 13, 18, 21], lambda x: x%2==0) -> (2, 18)",
    edge_cases: "No match returns None from `else`.",
    complexity: "Time: O(N) | Space: O(1)",
    intuition: "Return `(idx, val)` on match; `else: return None`.",
    solution: `def find_first(items: list, pred):
    for idx, val in enumerate(items):
        if pred(val): return idx, val
    else:
        return None
print(find_first([11, 13, 18, 21], lambda x: x % 2 == 0))`,
    explanation: "`for-else` eliminates manual `found` flags."
  },
  {
    id: "d4-2", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Medium", topic: "Exceptions & Custom Errors",
    title: "Bank Withdrawal with Custom Exceptions",
    prompt: "Define two custom exception classes: `InvalidAmountError` (subclassing `ValueError`) and `InsufficientFundsError` (subclassing `Exception`). Then implement `withdraw(balance, amount)` that validates the amount is positive and <= `balance`, raising the appropriate custom error otherwise.",
    example: "withdraw(500, 700) raises InsufficientFundsError",
    edge_cases: "Amount <= 0.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Validate positive amount first, then sufficient balance.",
    solution: `class InvalidAmountError(ValueError): pass
class InsufficientFundsError(Exception): pass
def withdraw(balance: float, amount: float) -> float:
    if amount <= 0: raise InvalidAmountError("Amount must be > 0")
    if amount > balance: raise InsufficientFundsError("Insufficient funds")
    return balance - amount
try: withdraw(500, 700)
except InsufficientFundsError as e: print("Caught:", e)`,
    explanation: "Explicit domain exceptions clarify failure modes."
  },
  {
    id: "d4-3", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Medium", topic: "Scope & Closures (nonlocal)",
    title: "Rate-Limited Counter Closure",
    prompt: "Write a function `make_counter(limit)` that returns an inner counter function (closure). Each call increments and returns the count starting from 1, and once `count` reaches `limit`, subsequent calls must raise a `RuntimeError`.",
    example: "c = make_counter(2); c()->1, c()->2, c()->RuntimeError",
    edge_cases: "Limit of 0.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Use `nonlocal count` inside the inner function.",
    solution: `def make_counter(limit: int):
    count = 0
    def inc() -> int:
        nonlocal count
        if count >= limit: raise RuntimeError("Limit reached")
        count += 1
        return count
    return inc
c = make_counter(2); print(c(), c())`,
    explanation: "`nonlocal` rebinds enclosing scope variable."
  },
  {
    id: "d4-4", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Easy", topic: "Secret Code (Exercise 4)",
    title: "Word-Level Secret Encoder & Decoder",
    prompt: "Implement CodeWithHarry Exercise 4 (Secret Code Language): for each word in a sentence, if its length is less than 3 characters, reverse it; otherwise, move its first character to the end and wrap it with a 3-character prefix and suffix. Also implement the `decode_w` function to reverse the process.",
    example: "'hi python' -> decoded back to 'hi python'",
    edge_cases: "Short words (len 1–2).",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Transform each word and join with spaces.",
    solution: `def encode_w(w: str, pad="xyz") -> str:
    return w[::-1] if len(w) < 3 else pad + w[1:] + w[0] + pad
def decode_w(w: str, plen=3) -> str:
    if len(w) < 3: return w[::-1]
    c = w[plen:-plen]; return c[-1] + c[:-1]
s = "hi python"
enc = " ".join(encode_w(w) for w in s.split())
print(enc, "->", " ".join(decode_w(w) for w in enc.split()))`,
    explanation: "Implements Exercise 4 cleanly."
  },
  {
    id: "d4-5", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Medium", topic: "os Module",
    title: "Count Files by Extension",
    prompt: "Using Python's `os.path.splitext()` and `collections.Counter`, write a function `count_exts(files)` that takes a list of filenames and returns a dictionary mapping each lowercase file extension (or `'<none>'` if no extension) to its count.",
    example: "['a.py', 'b.PY', 'README'] -> {'.py': 2, '<none>': 1}",
    edge_cases: "Case-insensitive extensions, no extension.",
    complexity: "Time: O(N) | Space: O(K)",
    intuition: "Normalize `os.path.splitext(f)[1].lower() or '<none>'`.",
    solution: `import os
from collections import Counter
def count_exts(files: list[str]) -> dict[str, int]:
    return dict(Counter(os.path.splitext(f)[1].lower() or "<none>" for f in files))
print(count_exts(["a.py", "b.PY", "README"]))`,
    explanation: "Handles multi-dot filenames safely."
  },
  {
    id: "d4-6", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Beginner", topic: "Ternary & Conditionals",
    title: "Grade Classifier Using Ternary / Match",
    prompt: "Write a function `grade(score)` that validates `0 <= score <= 100` (raising `ValueError` otherwise) and returns the letter grade: `'A'` (90+), `'B'` (80–89), `'C'` (70–79), `'D'` (60–69), or `'F'` (<60).",
    example: "87 -> 'B' | 105 -> ValueError",
    edge_cases: "Boundary values 90, 80, 70, 60.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Validate `0 <= score <= 100` then branch.",
    solution: `def grade(score: float) -> str:
    if not 0 <= score <= 100: raise ValueError("Invalid score")
    if score >= 90: return "A"
    if score >= 80: return "B"
    if score >= 70: return "C"
    if score >= 60: return "D"
    return "F"
print(grade(92), grade(65))`,
    explanation: "Early returns keep nesting flat."
  },
  {
    id: "d4-7", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Easy", topic: "enumerate & zip",
    title: "Index-Value Weighted Sum",
    prompt: "Given a list of numbers `nums`, write a function `weighted_sum(nums)` that multiplies each number by its 1-based position index using `enumerate(nums, start=1)` and returns the total sum.",
    example: "[10, 20, 30] -> 1*10 + 2*20 + 3*30 = 140",
    edge_cases: "Empty list -> 0.",
    complexity: "Time: O(N) | Space: O(1)",
    intuition: "`sum(i * v for i, v in enumerate(nums, 1))`.",
    solution: `def weighted_sum(nums: list[int]) -> int:
    return sum(i * v for i, v in enumerate(nums, start=1))
print(weighted_sum([10, 20, 30]))`,
    explanation: "Clean generator expression with `enumerate`."
  },
  {
    id: "d4-8", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Easy", topic: "Exception Handling",
    title: "Safe Dictionary Nested Key Lookup",
    prompt: "Write a helper function `deep_get(d, keys, default=None)` that safely traverses a nested dictionary using a list of `keys`. If any key is missing or an intermediate value is not a dictionary, return `default` instead of crashing with `KeyError` or `TypeError`.",
    example: "deep_get({'a':{'b':42}}, ['a','b']) -> 42",
    edge_cases: "Intermediate value is not a dict.",
    complexity: "Time: O(depth) | Space: O(1)",
    intuition: "Step through `keys` checking `isinstance(cur, dict)`.",
    solution: `def deep_get(d: dict, keys: list, default=None):
    cur = d
    for k in keys:
        if not isinstance(cur, dict) or k not in cur:
            return default
        cur = cur[k]
    return cur
print(deep_get({"a": {"b": 42}}, ["a", "b"]), deep_get({"a": 1}, ["a", "b"], 0))`,
    explanation: "Prevents `TypeError` when hitting non-dict leaves."
  },
  {
    id: "d4-9", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Easy", topic: "Exception Handling",
    title: "Batch Integer Parser (Skip & Log Bad Rows)",
    prompt: "Given a list of raw string inputs (e.g., `['10', 'bad', '25']`), write a function `parse_batch(rows)` that uses `try / except ValueError` to separate valid integers into a `good` list and invalid strings into a `bad` list without stopping the batch.",
    example: "['10', 'bad', '25'] -> ([10, 25], ['bad'])",
    edge_cases: "All bad or all good.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Attempt `int(s)` in loop, append to `bad` on `ValueError`.",
    solution: `def parse_batch(rows: list[str]):
    good, bad = [], []
    for r in rows:
        try: good.append(int(r))
        except ValueError: bad.append(r)
    return good, bad
print(parse_batch(["10", "bad", "25"]))`,
    explanation: "Keeps batch pipelines resilient to dirty data."
  },
  {
    id: "d4-10", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Easy", topic: "Modules & Introspection",
    title: "List Public Callables in a Module",
    prompt: "Write a function `public_callables(mod)` that inspects any Python module (e.g., `math`) using `dir()`, `getattr()`, and `callable()` to return a list of all public function/callable names (excluding private names starting with `_`).",
    example: "public_callables(math)[:3] -> ['acos', 'acosh', 'asin']",
    edge_cases: "Filter out constants like `math.pi` using `callable()`.",
    complexity: "Time: O(M) | Space: O(M)",
    intuition: "Inspect `dir(mod)` + `getattr(mod, name)` + `callable()`.",
    solution: `import math
def public_callables(mod) -> list[str]:
    return [n for n in dir(mod) if not n.startswith("_") and callable(getattr(mod, n))]
print(public_callables(math)[:5])`,
    explanation: "Combines `dir()`, `getattr()`, and `callable()`."
  },
  {
    id: "d4-11", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Medium", topic: "Closures & Late Binding",
    title: "Fix Late-Binding Lambda Loop Trap",
    prompt: "In Python loops, `[lambda x: x * i for i in range(5)]` suffers from late binding where every lambda uses the final `i = 4`. Write `make_multipliers(n)` that fixes this trap so `fn_i(10)` returns `10 * i` for each index `i`.",
    example: "[fn(10) for fn in make_multipliers(5)] -> [0, 10, 20, 30, 40]",
    edge_cases: "Without `i=i`, all functions return `40`.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Bind `i=i` as a default argument in the lambda.",
    solution: `def make_multipliers(n: int):
    return [lambda x, i=i: x * i for i in range(n)]
print([fn(10) for fn in make_multipliers(5)])`,
    explanation: "Default args evaluate at definition time, capturing each `i`."
  },
  {
    id: "d4-12", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Medium", topic: "os & Path Traversal",
    title: "Safe Join Path (Prevent Path Traversal)",
    prompt: "When handling user-supplied filenames, `../` path traversal can expose sensitive system files. Write `safe_join(base_dir, user_path)` using `os.path.realpath` and `os.path.commonpath` to raise `ValueError` if the resolved path escapes `base_dir`.",
    example: "safe_join('/app/uploads', '../etc/passwd') -> ValueError",
    edge_cases: "Symlinks or `..` segments.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Compare `os.path.realpath` prefix with `os.path.commonpath`.",
    solution: `import os
def safe_join(base_dir: str, user_path: str) -> str:
    base = os.path.realpath(base_dir)
    target = os.path.realpath(os.path.join(base, user_path))
    if os.path.commonpath([base, target]) != base:
        raise ValueError("Path traversal detected!")
    return target
print(safe_join("/tmp", "logs/app.log"))`,
    explanation: "Critical security pattern for file-upload servers."
  },
  {
    id: "d4-13", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Medium", topic: "Exceptions & Chaining",
    title: "Exception Chaining (`raise ... from err`)",
    prompt: "Define a custom `ConfigError` exception and write `get_env_key(cfg, key)` that catches `KeyError` and raises `ConfigError` chained with `raise ... from err` so the original cause is preserved in `__cause__`.",
    example: "get_env_key({}, 'DB_URL') raises ConfigError",
    edge_cases: "Preserves `__cause__` for debugging.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "`raise ConfigError(...) from err`.",
    solution: `class ConfigError(Exception): pass
def get_env_key(cfg: dict, key: str):
    try: return cfg[key]
    except KeyError as err:
        raise ConfigError(f"Missing required config: {key}") from err
try: get_env_key({}, "DB_URL")
except ConfigError as e: print(e, "| Cause:", type(e.__cause__).__name__)`,
    explanation: "Explicit exception chaining aids production debugging."
  },
  {
    id: "d4-14", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Medium", topic: "Scope & Functions",
    title: "Function Call Counter Decorator Using Closure",
    prompt: "Write a decorator `count_calls(func)` that wraps any function and tracks how many times it has been called in a `.calls` attribute attached directly to the wrapper function.",
    example: "fn(); fn(); fn.calls -> 2",
    edge_cases: "Preserve metadata with `@functools.wraps`.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Store `wrapper.calls = 0` and increment on each call.",
    solution: `import functools
def count_calls(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return func(*args, **kwargs)
    wrapper.calls = 0
    return wrapper
@count_calls
def ping(): return "pong"
ping(); ping(); print("Calls:", ping.calls)`,
    explanation: "Functions are first-class objects and can hold attributes."
  },
  {
    id: "d4-15", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Medium", topic: "for-else & Search",
    title: "Find All Prime Factors of N",
    prompt: "Write a function `prime_factors(n)` that computes the complete prime factorization of an integer `n > 1` using trial division up to `sqrt(n)` and returns the prime factors as a sorted list.",
    example: "84 -> [2, 2, 3, 7]",
    edge_cases: "Prime input returns `[n]`.",
    complexity: "Time: O(sqrt(N)) | Space: O(log N)",
    intuition: "Divide out `2`, then odd `d` up to `sqrt(n)`; if `n > 1` remains, it's prime.",
    solution: `def prime_factors(n: int) -> list[int]:
    factors, d = [], 2
    while d * d <= n:
        while n % d == 0:
            factors.append(d); n //= d
        d += 1 if d == 2 else 2
    if n > 1: factors.append(n)
    return factors
print(prime_factors(84))`,
    explanation: "Trial division up to `sqrt(n)`."
  },
  {
    id: "d4-16", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Easy", topic: "Environment & Config",
    title: "Parse .env File Lines into Dict",
    prompt: "Write a function `parse_dotenv(lines)` that parses `.env` configuration lines into a dictionary, skipping blank lines and `#` comments, splitting only on the first `=`, and stripping surrounding quotes from values.",
    example: "['# DB', 'PORT=8080', 'HOST=\"localhost\"'] -> {'PORT':'8080','HOST':'localhost'}",
    edge_cases: "Values containing `=` (use `split('=', 1)`).",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Split only on the first `=` with `maxsplit=1`.",
    solution: `def parse_dotenv(lines: list[str]) -> dict[str, str]:
    env = {}
    for line in lines:
        s = line.strip()
        if not s or s.startswith("#") or "=" not in s: continue
        k, v = s.split("=", 1)
        env[k.strip()] = v.strip().strip("'\"")
    return env
print(parse_dotenv(["# DB", "PORT=8080", 'URL="a=1&b=2"']))`,
    explanation: "`split('=', 1)` preserves `=` inside connection strings."
  },
  {
    id: "d4-17", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Medium", topic: "for-else & Matrix",
    title: "Search Element in Row/Col-Sorted 2D Matrix",
    prompt: "Given a 2D matrix where every row is sorted left-to-right and every column is sorted top-to-bottom, write `search_matrix(mat, target)` to find `(row, col)` of `target` in `O(R + C)` time using a top-right staircase search.",
    example: "[[1,4,7],[2,5,8],[3,6,9]], 6 -> (2, 1)",
    edge_cases: "Empty matrix.",
    complexity: "Time: O(R + C) | Space: O(1)",
    intuition: "Start at top-right `(0, C-1)`: go left if `cur > target`, down if `cur < target`.",
    solution: `def search_matrix(mat: list[list[int]], target: int):
    if not mat or not mat[0]: return None
    r, c = 0, len(mat[0]) - 1
    while r < len(mat) and c >= 0:
        if mat[r][c] == target: return (r, c)
        if mat[r][c] > target: c -= 1
        else: r += 1
    return None
print(search_matrix([[1,4,7],[2,5,8],[3,6,9]], 6))`,
    explanation: "Staircase search eliminates a row or column each step."
  },
  {
    id: "d4-18", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Hard", topic: "Scope & Memoization",
    title: "Custom Memoize Decorator for Any Hashable Args",
    prompt: "Implement a `@memoize` decorator from scratch using a dictionary cache and `@functools.wraps`, building a hashable cache key from both `*args` and `**kwargs` so repeated calls return cached results in `O(1)`.",
    example: "Caches `fib(35)` in O(N).",
    edge_cases: "Differentiate `(args, tuple(sorted(kwargs.items())))` as cache key.",
    complexity: "Time: O(1) cache hit | Space: O(unique calls)",
    intuition: "Build a hashable key from `args` and sorted `kwargs`.",
    solution: `import functools
def memoize(func):
    cache = {}
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        key = (args, tuple(sorted(kwargs.items())))
        if key not in cache:
            cache[key] = func(*args, **kwargs)
        return cache[key]
    return wrapper
@memoize
def fib(n): return n if n <= 1 else fib(n-1) + fib(n-2)
print(fib(35))`,
    explanation: "Shows how `functools.cache` works under the hood."
  },
  {
    id: "d4-19", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Hard", topic: "Exceptions & Resource Safety",
    title: "Transactional Dict Update (Rollback on Error)",
    prompt: "Write a context manager `transaction(d)` using `@contextlib.contextmanager` that takes a dictionary `d`, yields it for modifications inside a `with` block, and automatically rolls `d` back to its original deep-copied state if an exception occurs.",
    example: "Error inside `with` restores `d` completely.",
    edge_cases: "Use `copy.deepcopy` for nested dicts.",
    complexity: "Time: O(size of d) | Space: O(size of d)",
    intuition: "Snapshot `backup = copy.deepcopy(d)`, restore inside `except` and re-raise.",
    solution: `import copy
from contextlib import contextmanager
@contextmanager
def transaction(d: dict):
    backup = copy.deepcopy(d)
    try:
        yield d
    except Exception:
        d.clear(); d.update(backup)
        raise
state = {"bal": 100}
try:
    with transaction(state):
        state["bal"] -= 50; raise RuntimeError("Crash")
except RuntimeError:
    print("Rolled back:", state)`,
    explanation: "Atomic in-memory state rollback pattern."
  },
  {
    id: "d4-20", dayId: "day-4", dayLabel: "Day 4 (35–48)", level: "Hard", topic: "os & Tree Walk",
    title: "Directory Size Calculator (Recursive)",
    prompt: "Write a recursive function `dir_size(path)` using `os.scandir()` to calculate the total size in bytes of all files inside a directory tree while skipping symbolic links (`follow_symlinks=False`) to avoid infinite loops.",
    example: "dir_size('/path') -> total_bytes",
    edge_cases: "Skip symlinks (`follow_symlinks=False`) to avoid cycles.",
    complexity: "Time: O(entries) | Space: O(depth)",
    intuition: "`os.scandir` avoids extra `stat` syscalls.",
    solution: `import os
def dir_size(path: str) -> int:
    total = 0
    with os.scandir(path) as it:
        for entry in it:
            if entry.is_file(follow_symlinks=False):
                total += entry.stat(follow_symlinks=False).st_size
            elif entry.is_dir(follow_symlinks=False):
                total += dir_size(entry.path)
    return total
print("Size check ready")`,
    explanation: "`os.scandir` is much faster than `os.listdir` + `os.path.getsize`."
  },

  // ================= STUDY DAY 5 (Days 49–60) — 20 Questions =================
  {
    id: "d5-1", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Medium", topic: "Decorators",
    title: "Parameterized Retry Decorator with Backoff",
    prompt: "Write a parameterized decorator `@retry(times=3, delay=0.01)` that retries a failing function up to `times` attempts with a short sleep between failures, re-raising the last exception if all attempts fail.",
    example: "Retries transient errors 3 times.",
    edge_cases: "Preserve metadata with `@functools.wraps`.",
    complexity: "Time: O(times) | Space: O(1)",
    intuition: "3-level nested function.",
    solution: `import functools, time
def retry(times=3, delay=0.01):
    def dec(fn):
        @functools.wraps(fn)
        def wrap(*a, **kw):
            for i in range(1, times + 1):
                try: return fn(*a, **kw)
                except Exception as e:
                    if i == times: raise
                    time.sleep(delay)
        return wrap
    return dec
@retry(3)
def ok(): return "OK"
print(ok())`,
    explanation: "Re-raises on final attempt."
  },
  {
    id: "d5-2", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Easy", topic: "Functional Tools",
    title: "Even Squares & Product via map/filter/reduce",
    prompt: "Given a list of integers `nums`, use Python's functional tools (`filter`, `map`, and `functools.reduce`) to filter out even numbers, square each even number, and compute both the list of squares and their total product.",
    example: "[1, 2, 3, 4] -> ([4, 16], 64)",
    edge_cases: "Empty evens -> product 1.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Chain `filter` -> `map` -> `reduce`.",
    solution: `from functools import reduce
def even_sq(nums):
    sq = list(map(lambda x: x*x, filter(lambda x: x % 2 == 0, nums)))
    return sq, reduce(lambda a, b: a * b, sq, 1)
print(even_sq([1, 2, 3, 4]))`,
    explanation: "Initializer `1` handles empty lists."
  },
  {
    id: "d5-3", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Medium", topic: "OOP & @property",
    title: "Temperature Class with @property Validation",
    prompt: "Create a `Temperature(celsius)` class using `@property` and `@celsius.setter` to validate that temperature never drops below absolute zero (`-273.15` C), and expose a read-only `fahrenheit` computed property.",
    example: "Temperature(25).fahrenheit -> 77.0",
    edge_cases: "Setting below absolute zero raises ValueError.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Validate inside `@celsius.setter`.",
    solution: `class Temperature:
    def __init__(self, c: float): self.celsius = c
    @property
    def celsius(self): return self._c
    @celsius.setter
    def celsius(self, v):
        if v < -273.15: raise ValueError("Below absolute zero")
        self._c = v
    @property
    def fahrenheit(self): return self._c * 9/5 + 32
print(Temperature(25).fahrenheit)`,
    explanation: "Validates on both init and later assignment."
  },
  {
    id: "d5-4", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Easy", topic: "File I/O",
    title: "O(1)-Memory Line & Word Counter",
    prompt: "Write a function `stream_wc(lines)` that counts total lines, words, and characters from any file or line iterator in `O(1)` memory by streaming one line at a time (without calling `.readlines()`).",
    example: "['hello world\\n', 'python'] -> (2, 3, 18)",
    edge_cases: "Empty stream -> (0,0,0).",
    complexity: "Time: O(chars) | Space: O(1)",
    intuition: "Stream line-by-line.",
    solution: `def stream_wc(lines):
    lc = wc = cc = 0
    for line in lines:
        lc += 1; wc += len(line.split()); cc += len(line)
    return lc, wc, cc
print(stream_wc(["hello world\\n", "python"]))`,
    explanation: "Safe for multi-GB files."
  },
  {
    id: "d5-5", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Hard", topic: "Context Managers",
    title: "Custom Timer Context Manager",
    prompt: "Implement a reusable `timer(label)` context manager using `@contextlib.contextmanager` and `time.perf_counter()` that prints the elapsed execution time in milliseconds even if an exception occurs inside the `with` block.",
    example: "`with timer('job'): ...`",
    edge_cases: "Must still print on exception.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "`try / yield / finally` with `time.perf_counter()`.",
    solution: `import time
from contextlib import contextmanager
@contextmanager
def timer(label: str):
    t0 = time.perf_counter()
    try: yield
    finally: print(f"[{label}] {(time.perf_counter()-t0)*1000:.2f}ms")
with timer("test"): sum(range(10000))`,
    explanation: "`finally` guarantees execution."
  },
  {
    id: "d5-6", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Easy", topic: "is vs ==",
    title: "Value vs Identity Comparator",
    prompt: "Write a function `compare_objs(a, b)` that returns `(a == b, a is b)` to demonstrate the difference between value equality (`==`) and object identity (`is`) on lists versus singletons like `None`.",
    example: "([1,2], [1,2]) -> (True, False)",
    edge_cases: "Singletons like `None`.",
    complexity: "Time: O(N) | Space: O(1)",
    intuition: "`==` calls `__eq__`, `is` compares `id()`.",
    solution: `def compare_objs(a, b) -> tuple[bool, bool]:
    return (a == b, a is b)
print(compare_objs([1, 2], [1, 2]), compare_objs(None, None))`,
    explanation: "Always use `is None`, never `== None`."
  },
  {
    id: "d5-7", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Easy", topic: "Lambda & Sorting",
    title: "Sort Dicts by Nested Key",
    prompt: "Given a list of employee dictionaries (`{'name': ..., 'salary': ...}`), write `sort_emps(emps)` using `sorted()` and a `lambda` key to sort by `salary` descending and break ties by `name` ascending.",
    example: "[{'name':'B','salary':50},{'name':'A','salary':50}] -> A then B",
    edge_cases: "Missing salary key -> use `.get('salary', 0)`.",
    complexity: "Time: O(N log N) | Space: O(N)",
    intuition: "`sorted(emps, key=lambda e: (-e.get('salary', 0), e['name']))`.",
    solution: `def sort_emps(emps: list[dict]) -> list[dict]:
    return sorted(emps, key=lambda e: (-e.get("salary", 0), e["name"]))
print(sort_emps([{"name":"B","salary":50},{"name":"A","salary":50}]))`,
    explanation: "Lambda key tuple handles multi-column sorting."
  },
  {
    id: "d5-8", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Easy", topic: "OOP Basics",
    title: "BankAccount Class (Deposit, Withdraw, Statement)",
    prompt: "Create a `BankAccount(owner, balance=0.0)` class with `deposit(amt)`, `withdraw(amt)` (validating positive amounts and preventing overdrafts), and a readable `__repr__` method.",
    example: "acc.deposit(100); acc.withdraw(40) -> 60",
    edge_cases: "Negative deposit/withdraw raises ValueError.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Validate amounts > 0 and sufficient funds.",
    solution: `class BankAccount:
    def __init__(self, owner: str, balance: float = 0.0):
        self.owner, self.balance = owner, balance
    def deposit(self, amt: float):
        if amt <= 0: raise ValueError("Invalid deposit")
        self.balance += amt
    def withdraw(self, amt: float):
        if not 0 < amt <= self.balance: raise ValueError("Invalid withdraw")
        self.balance -= amt
    def __repr__(self): return f"BankAccount({self.owner!r}, {self.balance})"
a = BankAccount("Harry", 100); a.withdraw(30); print(a)`,
    explanation: "Classic OOP encapsulation exercise."
  },
  {
    id: "d5-9", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Easy", topic: "Snake Water Gun (Ex 5)",
    title: "Matrix-Based Snake Water Gun Judge",
    prompt: "Implement the Snake-Water-Gun game judge (CodeWithHarry Exercise 5) using a clean dictionary lookup (`beats = {'snake': 'water', ...}`) instead of 9 nested `if/elif` branches.",
    example: "judge('snake', 'water') -> 'Win'",
    edge_cases: "Draw when equal.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Map each choice to what it beats: `{'snake':'water', 'water':'gun', 'gun':'snake'}`.",
    solution: `def judge_swg(p: str, c: str) -> str:
    beats = {"snake": "water", "water": "gun", "gun": "snake"}
    if p == c: return "Draw"
    return "Win" if beats[p] == c else "Lose"
print(judge_swg("snake", "water"), judge_swg("gun", "water"))`,
    explanation: "Table-driven logic replaces 9 `if/elif` branches."
  },
  {
    id: "d5-10", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Medium", topic: "Decorators",
    title: "Role-Based Access Control Decorator",
    prompt: "Write a parameterized authorization decorator `@require_role(role)` that inspects `user['role']` before executing the wrapped function, raising `PermissionError` if the user lacks the required role.",
    example: "Raises `PermissionError` if role mismatches.",
    edge_cases: "Preserve function signature with `@functools.wraps`.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Inspect first arg `user` inside wrapper.",
    solution: `import functools
def require_role(role: str):
    def dec(fn):
        @functools.wraps(fn)
        def wrap(user, *args, **kwargs):
            if user.get("role") != role:
                raise PermissionError(f"Requires {role}")
            return fn(user, *args, **kwargs)
        return wrap
    return dec
@require_role("admin")
def delete_db(user): return "Deleted!"
print(delete_db({"role": "admin"}))`,
    explanation: "Common web-backend authorization pattern."
  },
  {
    id: "d5-11", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Medium", topic: "File I/O & CSV",
    title: "Parse CSV Rows to List of Dicts (Without csv module)",
    prompt: "Write a function `parse_csv(lines)` that converts CSV text lines (where the first line contains column headers) into a list of dictionaries using `zip(headers, row)` without importing the `csv` module.",
    example: "['name,age', 'Aarav,25'] -> [{'name':'Aarav','age':'25'}]",
    edge_cases: "Empty input -> [].",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Use `zip(headers, row.split(','))`.",
    solution: `def parse_csv(lines: list[str]) -> list[dict[str, str]]:
    if not lines: return []
    headers = [h.strip() for h in lines[0].split(",")]
    return [dict(zip(headers, [c.strip() for c in r.split(",")])) for r in lines[1:] if r.strip()]
print(parse_csv(["name,age", "Aarav,25", "Diya,23"]))`,
    explanation: "`dict(zip(headers, row))` builds records cleanly."
  },
  {
    id: "d5-12", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Medium", topic: "Functional Tools",
    title: "Function Composition Pipeline (`compose`)",
    prompt: "Write a function `pipe(val, *funcs)` using `functools.reduce` that passes an initial value through any number of functions from left to right (`pipe(x, f, g)` computes `g(f(x))`).",
    example: "pipe('  hi  ', str.strip, str.upper) -> 'HI'",
    edge_cases: "Zero functions returns `val` unchanged.",
    complexity: "Time: O(F) | Space: O(1)",
    intuition: "`reduce(lambda acc, fn: fn(acc), funcs, val)`.",
    solution: `from functools import reduce
def pipe(val, *funcs):
    return reduce(lambda acc, fn: fn(acc), funcs, val)
print(pipe("  hello world  ", str.strip, str.upper, str.split))`,
    explanation: "Functional pipeline using `functools.reduce`."
  },
  {
    id: "d5-13", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Medium", topic: "File I/O (tail)",
    title: "Read Last N Lines of a File (`tail`)",
    prompt: "Implement the Unix `tail -n` utility: write `tail(lines, n)` that reads an arbitrarily large stream of lines and returns only the last `n` lines using `collections.deque(lines, maxlen=n)` in `O(n)` memory.",
    example: "tail(['a','b','c','d'], 2) -> ['c','d']",
    edge_cases: "n <= 0 -> [].",
    complexity: "Time: O(total lines) | Space: O(n)",
    intuition: "`list(collections.deque(lines, maxlen=n))`!",
    solution: `from collections import deque
def tail(lines, n: int) -> list:
    return [] if n <= 0 else list(deque(lines, maxlen=n))
print(tail(["L1", "L2", "L3", "L4"], 2))`,
    explanation: "Bounded `deque` discards older lines automatically."
  },
  {
    id: "d5-14", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Medium", topic: "OOP & Encapsulation",
    title: "Rectangle Class with Computed Properties",
    prompt: "Create a `Rectangle(w, h)` class that validates positive dimensions and uses `@property` decorators to dynamically compute `area`, `perimeter`, and `is_square`.",
    example: "Rectangle(4, 4).is_square -> True",
    edge_cases: "Negative dimensions raise ValueError.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Compute derived metrics dynamically via `@property`.",
    solution: `class Rectangle:
    def __init__(self, w: float, h: float):
        if w <= 0 or h <= 0: raise ValueError("Must be positive")
        self.w, self.h = w, h
    @property
    def area(self): return self.w * self.h
    @property
    def perimeter(self): return 2 * (self.w + self.h)
    @property
    def is_square(self): return self.w == self.h
r = Rectangle(5, 5); print(r.area, r.perimeter, r.is_square)`,
    explanation: "Properties stay automatically in sync if `w`/`h` change."
  },
  {
    id: "d5-15", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Medium", topic: "Decorators",
    title: "Once-Only Execution Decorator (`@once`)",
    prompt: "Write a `@once` decorator that ensures a function (such as database initialization) executes only on its very first call and returns the cached result on all subsequent calls, even if that result is `None`.",
    example: "init_db() runs once even if called 5 times.",
    edge_cases: "Handle `None` as a valid cached return value using a sentinel.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Use `sentinel = object()` to distinguish uncalled from `None`.",
    solution: `import functools
def once(func):
    SENTINEL = object()
    result = SENTINEL
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        nonlocal result
        if result is SENTINEL:
            result = func(*args, **kwargs)
        return result
    return wrapper
@once
def init(): print("Init!"); return 42
print(init(), init())`,
    explanation: "Sentinel pattern avoids bugs when `func()` returns `None`."
  },
  {
    id: "d5-16", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Medium", topic: "File I/O & JSON",
    title: "Atomic JSON Config Saver",
    prompt: "Write `atomic_write_json(path, data)` to save JSON configuration safely by writing to a temporary `.tmp` file first and then atomically replacing the target file using `os.replace()`.",
    example: "Prevents corrupted JSON if power/process dies mid-write.",
    edge_cases: "Use `os.replace`.",
    complexity: "Time: O(size) | Space: O(size)",
    intuition: "Write to `path + '.tmp'`, flush, then `os.replace(tmp, path)`.",
    solution: `import json, os
def atomic_write_json(path: str, data: dict):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)
    os.replace(tmp, path)
print("Atomic JSON helper ready")`,
    explanation: "`os.replace` is atomic on POSIX and modern Windows."
  },
  {
    id: "d5-17", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Hard", topic: "Decorators & Rate Limiting",
    title: "Token-Bucket / Cooldown Rate Limiter Decorator",
    prompt: "Write a `@cooldown(seconds)` rate-limiter decorator using `time.monotonic()` that raises a `RuntimeError` if the decorated function is called again before `seconds` have elapsed.",
    example: "Calling twice within 1s raises RuntimeError.",
    edge_cases: "Use `time.monotonic()`.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Track `last_called` via `nonlocal`.",
    solution: `import functools, time
def cooldown(seconds: float):
    def dec(fn):
        last = 0.0
        @functools.wraps(fn)
        def wrap(*a, **kw):
            nonlocal last
            now = time.monotonic()
            if now - last < seconds:
                raise RuntimeError("Rate limit exceeded")
            last = now
            return fn(*a, **kw)
        return wrap
    return dec
@cooldown(0.5)
def send(): return "Sent"
print(send())`,
    explanation: "`time.monotonic()` is immune to system clock jumps."
  },
  {
    id: "d5-18", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Hard", topic: "OOP & Descriptors",
    title: "Reusable PositiveNumber Descriptor",
    prompt: "Create a reusable Python descriptor class `PositiveNumber` implementing `__set_name__`, `__get__`, and `__set__` to automatically enforce `value > 0` across multiple attributes on any class.",
    example: "class Order: qty = PositiveNumber(); price = PositiveNumber()",
    edge_cases: "Store per-instance values using `__set_name__`.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Implement `__set_name__`, `__get__`, `__set__`.",
    solution: `class PositiveNumber:
    def __set_name__(self, owner, name): self.name = "_" + name
    def __get__(self, obj, objtype=None): return getattr(obj, self.name)
    def __set__(self, obj, val):
        if val <= 0: raise ValueError(f"{self.name[1:]} must be > 0")
        setattr(obj, self.name, val)
class Order:
    qty = PositiveNumber(); price = PositiveNumber()
    def __init__(self, q, p): self.qty = q; self.price = p
o = Order(3, 99.5); print(o.qty, o.price)`,
    explanation: "Descriptors power `@property`, `@classmethod`, and Django ORM fields."
  },
  {
    id: "d5-19", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Hard", topic: "File I/O & Binary",
    title: "Chunked File Copy with Progress",
    prompt: "Write a function `copy_chunked(src_path, dst_path, chunk_size=65536)` that copies huge binary files in fixed 64KB chunks using `'rb'`/`'wb'` modes and the walrus operator (`:=`), keeping RAM usage `O(1)`.",
    example: "Copies 10GB file in O(1) RAM.",
    edge_cases: "Use `'rb'` and `'wb'` modes.",
    complexity: "Time: O(file size) | Space: O(chunk_size)",
    intuition: "Use walrus `while chunk := src.read(65536):`.",
    solution: `def copy_chunked(src_path: str, dst_path: str, chunk_size: int = 65536) -> int:
    total = 0
    with open(src_path, "rb") as src, open(dst_path, "wb") as dst:
        while chunk := src.read(chunk_size):
            dst.write(chunk); total += len(chunk)
    return total
print("Chunked binary copy ready")`,
    explanation: "Combines binary I/O with walrus operator."
  },
  {
    id: "d5-20", dayId: "day-5", dayLabel: "Day 5 (49–60)", level: "Hard", topic: "Context Managers",
    title: "Class-Based Context Manager Suppressing Specific Errors",
    prompt: "Implement a class-based context manager `Suppress(*exc_types)` with `__enter__` and `__exit__` that catches and suppresses any listed exception types while letting unlisted exceptions propagate normally.",
    example: "`with Suppress(KeyError): {}['x']` does not crash.",
    edge_cases: "Unlisted exceptions must still propagate.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Return `isinstance(exc_val, self.types)` from `__exit__`.",
    solution: `class Suppress:
    def __init__(self, *exc_types): self.types = exc_types
    def __enter__(self): return self
    def __exit__(self, exc_type, exc_val, exc_tb):
        return exc_type is not None and issubclass(exc_type, self.types)
with Suppress(ZeroDivisionError):
    _ = 1 / 0
print("Continued safely!")`,
    explanation: "Reimplements `contextlib.suppress` from scratch."
  },

  // ================= STUDY DAY 6 (Days 61–75) — 20 Questions =================
  {
    id: "d6-1", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Medium", topic: "OOP & Custom Errors (Ex 6)",
    title: "Library Management System",
    prompt: "Design a `Library` class (CodeWithHarry Exercise 6) with `add_book(title, copies)`, `borrow_book(title)`, and `return_book(title)` methods, raising a custom `BookUnavailableError` when a requested book has 0 available copies.",
    example: "Borrowing out-of-stock book raises BookUnavailableError.",
    edge_cases: "Multiple copies.",
    complexity: "Time: O(1) | Space: O(B)",
    intuition: "Track copy counts in a dict.",
    solution: `class BookUnavailableError(Exception): pass
class Library:
    def __init__(self): self.books = {}
    def add_book(self, t, n=1): self.books[t] = self.books.get(t, 0) + n
    def borrow_book(self, t):
        if self.books.get(t, 0) <= 0: raise BookUnavailableError(t)
        self.books[t] -= 1
    def return_book(self, t): self.books[t] = self.books.get(t, 0) + 1
lib = Library(); lib.add_book("Python", 1); lib.borrow_book("Python")
print(lib.books)`,
    explanation: "Clean OOP encapsulation."
  },
  {
    id: "d6-2", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Easy", topic: "@classmethod",
    title: "Alternative Constructors (from_csv)",
    prompt: "Create a `User(name, role, salary)` class with a `@classmethod` alternative constructor `from_csv(row)` that parses a comma-separated string like `'Aarav, SDE, 90000'` and returns `cls(...)`.",
    example: "User.from_csv('Aarav,SDE,90000')",
    edge_cases: "Whitespace trimming.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Return `cls(...)` so subclasses inherit the factory.",
    solution: `class User:
    def __init__(self, name: str, role: str, salary: int):
        self.name, self.role, self.salary = name, role, salary
    @classmethod
    def from_csv(cls, row: str):
        n, r, s = [x.strip() for x in row.split(",")]
        return cls(n, r, int(s))
    def __repr__(self): return f"User({self.name!r}, {self.role!r}, {self.salary})"
print(User.from_csv("Aarav, SDE, 90000"))`,
    explanation: "`cls` preserves subclassing."
  },
  {
    id: "d6-3", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Medium", topic: "super() & Inheritance",
    title: "AuditedList Extending Built-in list",
    prompt: "Create an `AuditedList` class that inherits from Python's built-in `list`, tracks the total number of `append()` calls in `self.append_count`, and delegates actual insertion using `super().append(x)`.",
    example: "a = AuditedList(); a.append(1); a.append_count -> 1",
    edge_cases: "Initial iterable.",
    complexity: "Time: O(1) | Space: O(N)",
    intuition: "Call `super().__init__` and `super().append`.",
    solution: `class AuditedList(list):
    def __init__(self, it=()): super().__init__(it); self.append_count = 0
    def append(self, x): self.append_count += 1; super().append(x)
al = AuditedList([1]); al.append(2); print(al, al.append_count)`,
    explanation: "Extends `list` cleanly."
  },
  {
    id: "d6-4", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Medium", topic: "Stack (Microsoft)",
    title: "Valid Parentheses",
    prompt: "Given a string `s` containing only bracket characters `()[]{}`, write `is_valid(s)` using a stack to return `True` if every opening bracket is closed by the matching type in the correct nested order.",
    example: "'({[]})' -> True | '([)]' -> False",
    edge_cases: "Odd lengths.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "LIFO stack matching closing brackets.",
    solution: `def is_valid(s: str) -> bool:
    if len(s) % 2: return False
    pairs = {")":"(", "]":"[", "}":"{"}; st = []
    for ch in s:
        if ch in pairs:
            if not st or st.pop() != pairs[ch]: return False
        else: st.append(ch)
    return not st
print(is_valid("({[]})"), is_valid("([)]"))`,
    explanation: "O(N) stack check."
  },
  {
    id: "d6-5", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Hard", topic: "OOP & OrderedDict (Google/Amazon)",
    title: "LRU Cache from Scratch (O(1) get & put)",
    prompt: "Design an `LRUCache(capacity)` data structure from scratch (without `functools.lru_cache`) supporting `get(key)` and `put(key, value)` in strict `O(1)` time using `collections.OrderedDict`, evicting the least recently used key when full.",
    example: "put(1,1), put(2,2), get(1)->1, put(3,3) evicts 2",
    edge_cases: "Update existing key refreshes recency.",
    complexity: "Time: O(1) | Space: O(capacity)",
    intuition: "`OrderedDict` with `move_to_end` and `popitem(last=False)`.",
    solution: `from collections import OrderedDict
class LRUCache:
    def __init__(self, cap: int): self.cap, self.c = cap, OrderedDict()
    def get(self, k: int) -> int:
        if k not in self.c: return -1
        self.c.move_to_end(k); return self.c[k]
    def put(self, k: int, v: int):
        if k in self.c: self.c.move_to_end(k)
        self.c[k] = v
        if len(self.c) > self.cap: self.c.popitem(last=False)
lru = LRUCache(2); lru.put(1,1); lru.put(2,2); lru.get(1); lru.put(3,3)
print(lru.get(2))`,
    explanation: "Head is LRU, tail is MRU."
  },
  {
    id: "d6-6", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Easy", topic: "Class vs Instance Vars",
    title: "Instance Counter Using Class Variable",
    prompt: "Create a `Session` class that tracks how many instances have been created across the entire program using a shared class variable (`type(self).count += 1`) alongside per-instance attributes.",
    example: "Session(); Session(); Session.count -> 2",
    edge_cases: "Increment `cls.count` (or `type(self).count`), not `self.count`.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Mutating `Session.count` updates the shared class attribute.",
    solution: `class Session:
    count = 0
    def __init__(self, user):
        self.user = user
        type(self).count += 1
s1, s2 = Session("A"), Session("B")
print("Total sessions:", Session.count)`,
    explanation: "Using `type(self).count` avoids shadowing."
  },
  {
    id: "d6-7", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Easy", topic: "@staticmethod",
    title: "DateValidator Static Utility Methods",
    prompt: "Create a `CalendarUtils` class containing `@staticmethod` utility methods `is_leap(y)` and `days_in_month(y, m)` that can be called directly on the class without instantiating an object.",
    example: "CalendarUtils.days_in_month(2024, 2) -> 29",
    edge_cases: "Invalid month raises ValueError.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "No `self` or `cls` needed.",
    solution: `class CalendarUtils:
    @staticmethod
    def is_leap(y: int) -> bool: return (y%4==0 and y%100!=0) or y%400==0
    @staticmethod
    def days_in_month(y: int, m: int) -> int:
        if m == 2: return 29 if CalendarUtils.is_leap(y) else 28
        return 30 if m in {4, 6, 9, 11} else 31
print(CalendarUtils.days_in_month(2024, 2))`,
    explanation: "Namespaced utility helpers."
  },
  {
    id: "d6-8", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Easy", topic: "Access Modifiers",
    title: "Name Mangling Demonstration",
    prompt: "Demonstrate Python's private attribute name mangling (`__id` -> `_ClassName__id`) by creating a `Parent` and `Child` class that both define `self.__id` without overwriting each other.",
    example: "Parent.__secret != Child.__secret",
    edge_cases: "Inspect via `obj.__dict__`.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Python mangles `__attr` to `_ClassName__attr`.",
    solution: `class Parent:
    def __init__(self): self.__id = "P-1"
    def get_id(self): return self.__id
class Child(Parent):
    def __init__(self): super().__init__(); self.__id = "C-2"
c = Child()
print(c.get_id(), "| dict:", c.__dict__)`,
    explanation: "Both `_Parent__id` and `_Child__id` coexist safely."
  },
  {
    id: "d6-9", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Easy", topic: "Dunder Methods",
    title: "Callable Multiplier Object (`__call__`)",
    prompt: "Create a `Polynomial(a, b, c)` class that implements the `__call__(self, x)` dunder method so an instance `p` can be invoked like a function `p(3)` to evaluate `ax^2 + bx + c`.",
    example: "p = Polynomial(1, 2, 1); p(3) -> 16",
    edge_cases: "Zero coefficients.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Implement `__call__(self, x)`.",
    solution: `class Polynomial:
    def __init__(self, a, b, c): self.a, self.b, self.c = a, b, c
    def __call__(self, x): return self.a * x * x + self.b * x + self.c
p = Polynomial(1, 2, 1)
print(p(3), callable(p))`,
    explanation: "`__call__` makes instances behave like functions."
  },
  {
    id: "d6-10", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Medium", topic: "Dunder Methods & Hashing",
    title: "Immutable Hashable Point (`__eq__` + `__hash__`)",
    prompt: "Create an immutable `Point(x, y)` class that implements both `__eq__` and `__hash__` dunder methods so `Point` instances can be stored in `set`s and used as `dict` keys.",
    example: "{Point(1,2): 'A'}[Point(1,2)] -> 'A'",
    edge_cases: "Overriding `__eq__` disables `__hash__` unless both are defined.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Hash `(self.x, self.y)` tuple.",
    solution: `class Point:
    def __init__(self, x: int, y: int): self._x, self._y = x, y
    def __eq__(self, o): return isinstance(o, Point) and (self._x, self._y) == (o._x, o._y)
    def __hash__(self): return hash((self._x, self._y))
    def __repr__(self): return f"Point({self._x}, {self._y})"
d = {Point(1, 2): "Origin-ish"}
print(d[Point(1, 2)])`,
    explanation: "Equal objects must produce identical hashes."
  },
  {
    id: "d6-11", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Medium", topic: "Dunder Methods",
    title: "Custom Range-Like Sequence (`__len__`, `__getitem__`)",
    prompt: "Create a 52-card `Deck` class implementing `__len__` and `__getitem__` dunder methods so it supports `len(deck)`, indexing (`deck[0]`), slicing (`deck[:3]`), and `for card in deck:` iteration.",
    example: "len(Deck()) -> 52",
    edge_cases: "`__getitem__` enables iteration automatically.",
    complexity: "Time: O(1) indexing | Space: O(52)",
    intuition: "Delegate `__len__` and `__getitem__` to internal list.",
    solution: `class Deck:
    def __init__(self):
        self._cards = [f"{r}{s}" for s in "SHDC" for r in "A23456789TJQK"]
    def __len__(self): return len(self._cards)
    def __getitem__(self, idx): return self._cards[idx]
d = Deck()
print(len(d), d[:3])`,
    explanation: "Python's sequence protocol works with just `__len__` + `__getitem__`."
  },
  {
    id: "d6-12", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Medium", topic: "Abstraction (abc)",
    title: "Plugin Interface via ABC & @abstractmethod",
    prompt: "Define an abstract base class `Exporter(ABC)` with an `@abstractmethod` `export(rows)` and implement concrete subclass `JSONExporter` so incomplete subclasses cannot be instantiated.",
    example: "Instantiating `Exporter()` raises TypeError.",
    edge_cases: "Enforces contract at instantiation time.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Inherit from `abc.ABC`.",
    solution: `from abc import ABC, abstractmethod
import json
class Exporter(ABC):
    @abstractmethod
    def export(self, rows: list[dict]) -> str: ...
class JSONExporter(Exporter):
    def export(self, rows: list[dict]) -> str: return json.dumps(rows)
print(JSONExporter().export([{"id": 1}]))`,
    explanation: "Prevents incomplete subclasses from being instantiated."
  },
  {
    id: "d6-13", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Medium", topic: "Memory (__slots__)",
    title: "Memory-Optimized Particle with __slots__",
    prompt: "Create a `Particle` class using `__slots__ = ('x', 'y', 'vx', 'vy')` to eliminate per-instance `__dict__` hash tables and verify with `hasattr(p, '__dict__')` that memory overhead is reduced.",
    example: "hasattr(p, '__dict__') -> False",
    edge_cases: "Assigning unlisted attribute raises `AttributeError`.",
    complexity: "Time: O(1) | Space: ~50% less RAM",
    intuition: "`__slots__` omits per-instance hash tables.",
    solution: `class Particle:
    __slots__ = ("x", "y", "vx", "vy")
    def __init__(self, x, y, vx, vy):
        self.x, self.y, self.vx, self.vy = x, y, vx, vy
p = Particle(0, 0, 1, 2)
print("Has __dict__?", hasattr(p, "__dict__"))`,
    explanation: "Essential when allocating millions of small objects."
  },
  {
    id: "d6-14", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Medium", topic: "Method Overriding",
    title: "Notification Dispatcher (Polymorphism)",
    prompt: "Demonstrate runtime polymorphism via method overriding: define a base `Notifier` class and concrete `EmailNotifier` and `SMSNotifier` subclasses overriding `send(msg)`, then dispatch uniformly in a loop.",
    example: "[EmailNotifier(), SMSNotifier()] -> sends both",
    edge_cases: "Duck typing works too.",
    complexity: "Time: O(N) | Space: O(1)",
    intuition: "Call `n.send(msg)` polymorphically in a loop.",
    solution: `class Notifier:
    def send(self, msg: str) -> str: raise NotImplementedError
class EmailNotifier(Notifier):
    def send(self, msg: str) -> str: return f"Email: {msg}"
class SMSNotifier(Notifier):
    def send(self, msg: str) -> str: return f"SMS: {msg}"
print([n.send("Alert!") for n in (EmailNotifier(), SMSNotifier())])`,
    explanation: "Unified interface across concrete subclasses."
  },
  {
    id: "d6-15", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Medium", topic: "Stack (Amazon)",
    title: "MinStack (O(1) get_min)",
    prompt: "Design a `MinStack` class that supports `push(x)`, `pop()`, and `get_min()`—all in `O(1)` constant time—by maintaining a synchronized auxiliary stack of running minimums.",
    example: "push(5), push(2), push(7), get_min() -> 2",
    edge_cases: "Duplicate minimums.",
    complexity: "Time: O(1) | Space: O(N)",
    intuition: "Maintain a parallel `mins` stack tracking running minimum.",
    solution: `class MinStack:
    def __init__(self): self.st, self.mins = [], []
    def push(self, x: int):
        self.st.append(x)
        self.mins.append(x if not self.mins else min(x, self.mins[-1]))
    def pop(self): self.mins.pop(); return self.st.pop()
    def get_min(self) -> int: return self.mins[-1]
ms = MinStack(); ms.push(5); ms.push(2); ms.push(7)
print("Min:", ms.get_min())`,
    explanation: "Running min stack stays synchronized on pop."
  },
  {
    id: "d6-16", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Medium", topic: "Clear the Clutter (Ex 7)",
    title: "Batch Sequential Renamer Logic",
    prompt: "Implement the planner for CodeWithHarry Exercise 7 (Clear the Clutter): given a list of mixed filenames, filter for a target extension (e.g., `.png`) and generate `(old_name, new_name)` pairs numbered sequentially `1.png, 2.png, ...`.",
    example: "[('a.png', '1.png'), ('c.png', '2.png')]",
    edge_cases: "Skip non-matching extensions.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Filter by `.endswith(ext)` and `enumerate(..., 1)`.",
    solution: `def plan_renames(files: list[str], ext: str = ".png"):
    targets = [f for f in files if f.lower().endswith(ext)]
    return [(old, f"{i}{ext}") for i, old in enumerate(targets, 1)]
print(plan_renames(["a.png", "b.txt", "c.png"]))`,
    explanation: "Pure dry-run planner before calling `os.rename`."
  },
  {
    id: "d6-17", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Hard", topic: "OOP Design (Singleton)",
    title: "Thread-Safe Singleton Pattern",
    prompt: "Implement a thread-safe `AppConfig` Singleton class by overriding `__new__` and using double-checked locking with `threading.Lock()` so `AppConfig() is AppConfig()` is always `True`.",
    example: "Config() is Config() -> True",
    edge_cases: "Double-checked locking avoids lock overhead after init.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Override `__new__` to return `_instance`.",
    solution: `import threading
class AppConfig:
    _instance = None
    _lock = threading.Lock()
    def __new__(cls):
        if cls._instance is None:
            with cls._lock:
                if cls._instance is None:
                    cls._instance = super().__new__(cls)
        return cls._instance
print(AppConfig() is AppConfig())`,
    explanation: "Double-checked locking ensures thread-safe single instance."
  },
  {
    id: "d6-18", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Hard", topic: "OOP & Iterators",
    title: "Custom Paginator Iterator",
    prompt: "Create a custom `Paginator(items, page_size)` iterator class implementing `__iter__` and `__next__` (raising `StopIteration` at the end) to yield slices of `items` one page at a time.",
    example: "list(Paginator([1,2,3,4,5], 2)) -> [[1,2],[3,4],[5]]",
    edge_cases: "Empty list -> 0 pages.",
    complexity: "Time: O(N) | Space: O(page_size)",
    intuition: "Advance `self.idx` by `page_size` and raise `StopIteration` at end.",
    solution: `class Paginator:
    def __init__(self, items: list, size: int):
        self.items, self.size, self.i = items, size, 0
    def __iter__(self): return self
    def __next__(self):
        if self.i >= len(self.items): raise StopIteration
        page = self.items[self.i : self.i + self.size]
        self.i += self.size
        return page
print(list(Paginator([1, 2, 3, 4, 5], 2)))`,
    explanation: "Implements the core Python iterator protocol."
  },
  {
    id: "d6-19", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Hard", topic: "Stack (Google)",
    title: "Evaluate Reverse Polish Notation (RPN)",
    prompt: "Evaluate an arithmetic expression given in Reverse Polish Notation (postfix, e.g., `['2', '1', '+', '3', '*']` -> `9`) using a stack, ensuring integer division truncates toward zero.",
    example: "['4', '13', '5', '/', '+'] -> 6 (truncate division toward 0)",
    edge_cases: "Negative numbers, division truncating toward zero `int(a / b)`.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Push numbers; on operator, pop `b` then `a` and push `a op b`.",
    solution: `def eval_rpn(tokens: list[str]) -> int:
    st = []
    for t in tokens:
        if t in "+-*/":
            b, a = st.pop(), st.pop()
            if t == "+": st.append(a + b)
            elif t == "-": st.append(a - b)
            elif t == "*": st.append(a * b)
            else: st.append(int(a / b))
        else: st.append(int(t))
    return st[0]
print(eval_rpn(["2", "1", "+", "3", "*"]), eval_rpn(["4", "13", "5", "/", "+"]))`,
    explanation: "`int(a / b)` truncates toward zero as required by RPN."
  },
  {
    id: "d6-20", dayId: "day-6", dayLabel: "Day 6 (61–75)", level: "Hard", topic: "OOP & Design (Atlassian)",
    title: "In-Memory Key-Value Store with TTL Expiry",
    prompt: "Build an in-memory `TTLCache` class supporting `set(key, value, ttl_sec)` and `get(key)` using `time.monotonic()`, automatically expiring and deleting stale keys on read.",
    example: "Expired keys return None and are cleaned lazily.",
    edge_cases: "Use `time.monotonic()`.",
    complexity: "Time: O(1) | Space: O(N)",
    intuition: "Store `(value, expire_at)` in dict.",
    solution: `import time
class TTLCache:
    def __init__(self): self.store = {}
    def set(self, k, v, ttl: float):
        self.store[k] = (v, time.monotonic() + ttl)
    def get(self, k):
        if k not in self.store: return None
        v, exp = self.store[k]
        if time.monotonic() > exp:
            del self.store[k]; return None
        return v
tc = TTLCache(); tc.set("tok", "abc", 5.0); print(tc.get("tok"))`,
    explanation: "Lazy expiration avoids background timer threads."
  }
);

