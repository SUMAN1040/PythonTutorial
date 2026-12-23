// Company-Based Python Interview Questions (All Types: Conceptual, Output Prediction, Debugging, System Design, Scenario)
window.HANDBOOK_INTERVIEWS = [
  // === CONCEPTUAL ===
  {
    id: "iq-1",
    company: "Google",
    qtype: "Conceptual",
    topic: "Memory & Interning",
    question: "What is the difference between `is` and `==` in Python? Why does `256 is 256` evaluate to True while `257 is 257` may be False?",
    answer: "`==` checks value equality by calling `__eq__()`, whereas `is` checks object identity (`id(a) == id(b)`). CPython pre-allocates and interns small integers in [-5, 256] at startup so `256` always references the same cached object. Note: within a single compiled code block, constant folding may share `257`, but across separate REPL lines `257 is 257` is False. Rule: use `is` only for `None`, `True`, `False`."
  },
  {
    id: "iq-2",
    company: "Microsoft",
    qtype: "Conceptual",
    topic: "Concurrency & GIL",
    question: "What is the Global Interpreter Lock (GIL), why does CPython have it, and how do you bypass it for CPU-heavy work?",
    answer: "The GIL is a mutex in CPython ensuring only one thread executes Python bytecode at a time. It exists to protect CPython's non-thread-safe reference counting (`PyObject->ob_refcnt`) from race conditions without per-object locking overhead. It does NOT block I/O (the GIL is released during network/disk I/O). To bypass it for CPU-bound work, use `multiprocessing` / `ProcessPoolExecutor` (separate OS processes, each with its own GIL) or C extensions like NumPy."
  },
  {
    id: "iq-3",
    company: "Meta",
    qtype: "Conceptual",
    topic: "Generators vs Lists",
    question: "Compare list comprehensions and generator expressions in terms of memory, speed, and reusability.",
    answer: "A list comprehension `[x*x for x in range(N)]` eagerly allocates all N items in RAM (`O(N)` space), supports indexing (`lst[5]`), `len()`, and multiple iterations. A generator expression `(x*x for x in range(N))` returns a lazy iterator using `O(1)` memory that computes values on demand via `next()`. Generators are single-use (exhausted after one pass) and ideal for streaming large files or pipelines."
  },
  {
    id: "iq-4",
    company: "Google",
    qtype: "Conceptual",
    topic: "Dict Internals",
    question: "How is a Python `dict` implemented internally, and why are keys required to be hashable?",
    answer: "Python dicts use an open-addressing hash table (compact dict layout since Python 3.6, preserving insertion order). Lookup, insertion, and deletion average `O(1)` time (worst-case `O(N)` under heavy hash collisions). Keys must implement `__hash__()` and `__eq__()`, and their hash must never change during their lifetime—which is why mutable types (`list`, `dict`, `set`) cannot be dict keys."
  },
  {
    id: "iq-5",
    company: "Flipkart",
    qtype: "Conceptual",
    topic: "Copy Semantics",
    question: "Explain assignment (`=`), shallow copy (`copy.copy`), and deep copy (`copy.deepcopy`) with nested lists.",
    answer: "Assignment (`b = a`) binds another name to the exact same object. Shallow copy (`a.copy()` / `copy.copy(a)`) creates a new outer container, but nested inner objects are still shared references—mutating `b[0].append(9)` mutates `a[0]`. Deep copy (`copy.deepcopy(a)`) recursively clones the container and every nested object so `a` and `b` are completely independent."
  },
  {
    id: "iq-6",
    company: "Amazon",
    qtype: "Conceptual",
    topic: "Decorators",
    question: "How do decorators work internally, and what breaks if you omit `@functools.wraps(func)`?",
    answer: "A decorator is a higher-order function that accepts a callable and returns a replacement callable (`f = dec(f)`). Without `@functools.wraps(func)` on the inner `wrapper`, `f.__name__`, `f.__doc__`, `f.__module__`, and `__wrapped__` are overwritten by `wrapper`, breaking stack traces, `help()`, `pickle`, and frameworks like FastAPI or pytest."
  },
  {
    id: "iq-7",
    company: "Microsoft",
    qtype: "Conceptual",
    topic: "OOP & MRO",
    question: "How does Python solve the Diamond Problem in Multiple Inheritance?",
    answer: "Python uses C3 Linearization to compute a deterministic Method Resolution Order (`ClassName.mro()`). It preserves local precedence order (left-to-right base classes) and monotonicity. Using `super()` delegates to the next class in the *instance's* MRO rather than a hardcoded parent, ensuring shared ancestor methods run exactly once."
  },
  {
    id: "iq-8",
    company: "Goldman Sachs",
    qtype: "Conceptual",
    topic: "Garbage Collection",
    question: "Explain Python's two-layer garbage collection (Reference Counting + Cyclic GC).",
    answer: "Layer 1 is Reference Counting: every object tracks how many references point to it; when `refcount == 0`, memory is freed immediately. However, reference cycles (`a.next = b; b.next = a`) never reach 0. Layer 2 is the Generational Cyclic GC (`gc` module), which tracks container objects across 3 generations (0, 1, 2) and periodically breaks unreachable reference cycles."
  },
  {
    id: "iq-9",
    company: "Google",
    qtype: "Conceptual",
    topic: "Memory Optimization",
    question: "What does `__slots__` do in a Python class, and what are its trade-offs?",
    answer: "Normally, each instance stores attributes in a dynamic `__dict__` hash table. Declaring `__slots__ = ('x', 'y')` replaces `__dict__` with a fixed-size C-level array, cutting per-instance RAM by 40–60% and speeding up attribute lookup. Trade-offs: you cannot dynamically add unlisted attributes at runtime, and subclasses must also declare `__slots__`."
  },
  {
    id: "iq-10",
    company: "TCS",
    qtype: "Conceptual",
    topic: "Lists vs Tuples",
    question: "Compare `list` and `tuple`. Why can a tuple sometimes contain mutable data?",
    answer: "Lists are mutable (`[]`), dynamically over-allocated, and unhashable. Tuples are immutable (`()`), fixed-size, use less memory, and are hashable when all elements are hashable. A tuple stores immutable *references*—if an element is a list (`t = (1, [2, 3])`), `t[1].append(4)` mutates the inner list in-place without changing the tuple's reference."
  },
  {
    id: "iq-11",
    company: "Infosys",
    qtype: "Conceptual",
    topic: "Exception Flow",
    question: "In `try / except / else / finally`, when does `else` run vs `finally`?",
    answer: "`else` runs ONLY when the `try` block completes with zero exceptions (useful for keeping the `try` block minimal). `finally` ALWAYS runs regardless of whether an exception was raised, caught, or a `return`/`break` was executed."
  },
  {
    id: "iq-12",
    company: "Meta",
    qtype: "Conceptual",
    topic: "OOP Methods",
    question: "Differentiate instance methods, `@classmethod`, and `@staticmethod`.",
    answer: "Instance methods take `self` and operate on a specific object instance. `@classmethod` takes `cls` (the class itself), enabling alternative constructors (`cls.from_json(...)`) that respect inheritance. `@staticmethod` takes neither `self` nor `cls`—it is a plain utility function namespaced inside the class."
  },
  {
    id: "iq-13",
    company: "Amazon",
    qtype: "Conceptual",
    topic: "Context Managers",
    question: "How does the `with` statement work under the hood?",
    answer: "`with expr as var:` calls `expr.__enter__()` (binding its return value to `var`), executes the body, and guarantees `expr.__exit__(exc_type, exc_val, exc_tb)` runs afterward—even on exceptions. If `__exit__` returns `True`, the exception is suppressed; otherwise it propagates."
  },
  {
    id: "iq-14",
    company: "Microsoft",
    qtype: "Conceptual",
    topic: "Dunder Methods",
    question: "What is the difference between `__str__` and `__repr__`?",
    answer: "`__repr__` is for developers: unambiguous, ideally valid Python to reconstruct the object (`User(id=1)`). `__str__` is for end-users: human-readable output used by `print()` and `str()`. If `__str__` is omitted, Python falls back to `__repr__`."
  },
  {
    id: "iq-15",
    company: "Atlassian",
    qtype: "Conceptual",
    topic: "Polymorphism",
    question: "What is Duck Typing in Python, and how does `typing.Protocol` modernize it?",
    answer: "Duck Typing checks behavior at runtime ('if it has `.read()`, treat it as a file') rather than requiring inheritance from a common base class. `typing.Protocol` (PEP 544) brings static type-checking to duck typing (structural subtyping) without forcing classes to inherit from an interface."
  },

  // === OUTPUT PREDICTION ===
  {
    id: "iq-16",
    company: "Amazon",
    qtype: "Output Prediction",
    topic: "Mutable Defaults",
    question: "What is the output of: `def f(x, lst=[]): lst.append(x); return lst; print(f(1), f(2), f(3, []))`?",
    answer: "Output: `[1, 2] [1, 2] [3]` (Wait: `f(1)` returns `[1]`, then `f(2)` mutates the SAME default list to `[1, 2]`, and because `print()` evaluates all args before printing, both `f(1)` and `f(2)` point to that same list `[1, 2]`!). `f(3, [])` passes a fresh list and prints `[3]`. Always use `lst=None`."
  },
  {
    id: "iq-17",
    company: "Microsoft",
    qtype: "Output Prediction",
    topic: "Late Binding Closures",
    question: "What does `funcs = [lambda x: x * i for i in range(4)]; print([fn(2) for fn in funcs])` output?",
    answer: "Output: `[6, 6, 6, 6]`, NOT `[0, 2, 4, 6]`. Python closures are late-binding: `i` is looked up when `fn(2)` is called, after the loop finished with `i == 3`. Fix: capture `i` at creation time via default argument `lambda x, i=i: x * i`."
  },
  {
    id: "iq-18",
    company: "Google",
    qtype: "Output Prediction",
    topic: "Tuple Mutation Trap",
    question: "What happens when you run `t = (1, [2, 3]); t[1] += [4, 5]`?",
    answer: "It raises `TypeError: 'tuple' object does not support item assignment`, YET `t` STILL becomes `(1, [2, 3, 4, 5])`! Why? `t[1] += [4, 5]` calls `list.__iadd__` (mutating the list in-place) and then attempts `t[1] = result` (which fails on the immutable tuple)."
  },
  {
    id: "iq-19",
    company: "Goldman Sachs",
    qtype: "Output Prediction",
    topic: "finally + return",
    question: "What does `def foo(): try: return 1 finally: return 2; print(foo())` output?",
    answer: "Output: `2`. A `return` statement inside `finally` always overrides any pending `return` (or exception!) from the `try` or `except` blocks. Never put `return` inside `finally`."
  },
  {
    id: "iq-20",
    company: "TCS",
    qtype: "Output Prediction",
    topic: "Boolean & Chained Ops",
    question: "What is the output of `print(True == 1, True is 1, False + 5, 1 < 2 < 3, 1 < (2 < 3))`?",
    answer: "Output: `True False 5 True False`. `bool` subclasses `int` (`True == 1`), but `True` and `1` are different objects (`is` is False). `False + 5 == 0 + 5 == 5`. `1 < 2 < 3` means `(1 < 2) and (2 < 3)` -> `True`. `1 < (2 < 3)` means `1 < True` -> `1 < 1` -> `False`."
  },
  {
    id: "iq-21",
    company: "Infosys",
    qtype: "Output Prediction",
    topic: "Slicing & List Multiply",
    question: "What does `m = [[0]*2]*3; m[0][0] = 9; print(m)` output?",
    answer: "Output: `[[9, 0], [9, 0], [9, 0]]`. Multiplying a list of mutable lists (`[[0]*2]*3`) copies the *reference* to the same inner list 3 times! Fix: use a list comprehension `[[0]*2 for _ in range(3)]`."
  },
  {
    id: "iq-22",
    company: "Wipro",
    qtype: "Output Prediction",
    topic: "Scope (UnboundLocalError)",
    question: "What happens here? `x = 10; def f(): print(x); x = 20; f()`",
    answer: "Raises `UnboundLocalError: cannot access local variable 'x' where it is not associated with a value`. Because `x = 20` appears inside `f`, Python compiles `x` as a local variable for the entire function, so `print(x)` fails before assignment."
  },
  {
    id: "iq-23",
    company: "Adobe",
    qtype: "Output Prediction",
    topic: "Dict Key Collision",
    question: "What is the output of `d = {1: 'int', 1.0: 'float', True: 'bool'}; print(len(d), d)`?",
    answer: "Output: `1 {1: 'bool'}`. In Python, `1 == 1.0 == True` AND `hash(1) == hash(1.0) == hash(True) == 1`. Therefore, all three are treated as the SAME dict key: the original key `1` is kept, and its value is overwritten by `'bool'`."
  },

  // === DEBUGGING ===
  {
    id: "iq-24",
    company: "Amazon",
    qtype: "Debugging",
    topic: "Modifying List While Iterating",
    question: "Debug this code meant to remove all even numbers: `nums = [2, 4, 5, 6, 8]; for n in nums: if n % 2 == 0: nums.remove(n)` -> Why does `4` remain?",
    answer: "Removing `2` shifts `4` from index 1 to index 0 while the iterator advances to index 1 (`5`), skipping `4`. Fix: use a list comprehension `nums = [n for n in nums if n % 2 != 0]` or iterate backwards / over a copy `nums[:]`."
  },
  {
    id: "iq-25",
    company: "Uber",
    qtype: "Debugging",
    topic: "AsyncIO Blocking",
    question: "An `async def fetch_users()` endpoint in FastAPI uses `requests.get(url)` and `time.sleep(2)`, causing all other users' requests to freeze. Why, and how do you fix it?",
    answer: "`requests.get()` and `time.sleep()` are synchronous blocking calls—calling them inside an `async def` coroutine blocks the single-threaded asyncio event loop! Fix: replace `requests` with `httpx.AsyncClient` / `aiohttp` and `time.sleep` with `await asyncio.sleep(2)`, or run blocking calls via `await asyncio.to_thread(...)`."
  },
  {
    id: "iq-26",
    company: "Flipkart",
    qtype: "Debugging",
    topic: "Generator Exhaustion",
    question: "A developer writes `evens = (x for x in data if x % 2 == 0)`, logs `len(list(evens))`, and then loops `for x in evens: process(x)`—but `process()` never runs. Why?",
    answer: "Calling `list(evens)` exhausted the single-use generator! The second loop sees an empty iterator. Fix: either store `evens = [x for x in data if x % 2 == 0]` if you need two passes, or count items during the single pass."
  },
  {
    id: "iq-27",
    company: "Microsoft",
    qtype: "Debugging",
    topic: "Exception Swallowing",
    question: "Why is `except Exception: pass` or bare `except:` a dangerous anti-pattern in production?",
    answer: "Bare `except:` catches `KeyboardInterrupt` and `SystemExit` (preventing Ctrl+C or clean shutdowns), and `pass` silently hides real bugs (like `KeyError` or DB failures), making debugging impossible. Always catch specific exceptions and log them with `logging.exception(...)`."
  },
  {
    id: "iq-28",
    company: "Paytm / Razorpay",
    qtype: "Debugging",
    topic: "Floating-Point Money Bug",
    question: "A payment service checks `if paid_amount == 0.1 + 0.2:` where `paid_amount = 0.3`, and rejects valid payments. Why, and how do you fix it?",
    answer: "In IEEE 754 binary floating-point, `0.1 + 0.2 == 0.30000000000000004 != 0.3`. Fix: store monetary amounts as integer minor units (paise/cents) or use `decimal.Decimal('0.1') + Decimal('0.2')`."
  },

  // === SYSTEM DESIGN & ARCHITECTURE ===
  {
    id: "iq-29",
    company: "Netflix",
    qtype: "System Design",
    topic: "Concurrency Selection",
    question: "You need to build: (A) a service scraping 5,000 URLs, and (B) a service resizing 5,000 4K images. Which Python concurrency model do you pick for each?",
    answer: "(A) Scraping 5,000 URLs is I/O-bound: use `asyncio` + `aiohttp` with an `asyncio.Semaphore(50)` to bound open sockets. (B) Resizing 4K images is CPU-bound: use `ProcessPoolExecutor` (multiprocessing) across CPU cores to bypass the GIL."
  },
  {
    id: "iq-30",
    company: "Google",
    qtype: "System Design",
    topic: "Large-Scale Data Processing",
    question: "How would you design a Python pipeline to deduplicate and aggregate a 100 GB server log file on a machine with 8 GB RAM?",
    answer: "1) Stream the file lazily (`for line in f:`) using generators (`O(1)` memory). 2) Never store all 100 GB in a Python `set`/`dict` in RAM—either shard lines by `hash(key) % K` into K smaller temp files on disk and process each shard in RAM, or use an external/disk-backed store (SQLite/RocksDB/Bloom filter for approximate dedup)."
  },
  {
    id: "iq-31",
    company: "Uber",
    qtype: "System Design",
    topic: "Caching & Rate Limiting",
    question: "How would you implement an API rate limiter or distributed cache in Python across multiple worker processes?",
    answer: "`@functools.lru_cache` is process-local (each Gunicorn/Uvicorn worker has its own separate cache). For multi-process or multi-server deployments, use a shared external store like Redis (e.g., sliding window or token bucket using Redis `INCR` + `EXPIRE` or Lua scripts)."
  },
  {
    id: "iq-32",
    company: "Amazon",
    qtype: "System Design",
    topic: "HTTP Resilience",
    question: "How do you make Python `requests` calls resilient in a microservice architecture?",
    answer: "1) Always set explicit `(connect_timeout, read_timeout)`. 2) Reuse `requests.Session()` for TCP/TLS connection pooling. 3) Configure exponential backoff retries (`urllib3.util.retry.Retry`) only on idempotent methods (`GET`, `PUT`) for 5xx/429 errors. 4) Add circuit breakers so a down dependency doesn't exhaust worker threads."
  },

  // === SCENARIO / PRACTICAL ===
  {
    id: "iq-33",
    company: "Razorpay",
    qtype: "Scenario",
    topic: "Dependency Management",
    question: "Your Python script works on your laptop but fails on a teammate's machine with `ImportError` / version mismatch. How do you prevent this?",
    answer: "Use isolated virtual environments (`python -m venv .venv`), pin exact dependency versions in `requirements.txt` (`pip freeze > requirements.txt`) or `pyproject.toml` + lockfile (`uv`/`poetry`), and containerize with Docker for identical OS/Python environments."
  },
  {
    id: "iq-34",
    company: "Zomato / Swiggy",
    qtype: "Scenario",
    topic: "Circular Imports",
    question: "Two modules `orders.py` and `users.py` import each other at the top level and crash with `ImportError: cannot import name ... from partially initialized module`. How do you resolve this?",
    answer: "1) Best fix: extract shared types/interfaces into a third module `models.py` (break the cycle). 2) If only needed for type hints, guard with `if typing.TYPE_CHECKING:`. 3) As a last resort, move one import inside the function where it is used."
  },
  {
    id: "iq-35",
    company: "Goldman Sachs",
    qtype: "Scenario",
    topic: "Memory Leaks in Python",
    question: "Even with garbage collection, a long-running Python service's RAM keeps growing. What are common causes of memory leaks in Python?",
    answer: "1) Unbounded global caches (`@functools.cache` or global dicts/lists). 2) `@lru_cache` on instance methods (holds strong reference to `self`, preventing GC). 3) Unclosed file handles/DB connections. 4) Reference cycles involving objects with `__del__` or C extensions. Debug using `tracemalloc`."
  },
  {
    id: "iq-36",
    company: "Google",
    qtype: "Scenario",
    topic: "Code Quality & Testing",
    question: "How do you test a Python function that calls an external paid REST API without hitting the network in CI?",
    answer: "Use dependency injection or `unittest.mock.patch` / `pytest-mock` (or `responses` / `respx` for HTTP) to mock the HTTP client's response object, verifying both happy paths (200 JSON) and failure paths (429, 500, `Timeout`)."
  }
];
