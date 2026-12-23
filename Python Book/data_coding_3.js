// Day-Wise Coding Questions Part 3: Study Days 7, 8, 9 (20 questions each = 60 problems)
window.HANDBOOK_CODING = window.HANDBOOK_CODING || [];
window.HANDBOOK_CODING.push(
  // ================= STUDY DAY 7 (Days 76–88) — 20 Questions =================
  {
    id: "d7-1", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Hard", topic: "Operator Overloading",
    title: "Matrix Class with +, * and == Overloading",
    prompt: "Implement a 2D `Matrix` class supporting `+` (`__add__`), `*` (`__mul__` for matrix multiplication), `==` (`__eq__`), and `__repr__`, validating matrix dimensions and raising `ValueError` on mismatches.",
    example: "Matrix([[1,2],[3,4]]) * Matrix([[2,0],[1,2]]) -> [[4,4],[10,8]]",
    edge_cases: "Incompatible dimensions raise ValueError.",
    complexity: "Time: O(R*C*K) | Space: O(R*C)",
    intuition: "Copy rows defensively and implement dunders.",
    solution: `class Matrix:
    def __init__(self, rows): self.rows = [r[:] for r in rows]; self.r, self.c = len(rows), len(rows[0])
    def __add__(self, o):
        if not isinstance(o, Matrix) or (self.r, self.c) != (o.r, o.c): raise ValueError("Mismatch")
        return Matrix([[self.rows[i][j]+o.rows[i][j] for j in range(self.c)] for i in range(self.r)])
    def __mul__(self, o):
        if not isinstance(o, Matrix) or self.c != o.r: raise ValueError("Mismatch")
        return Matrix([[sum(self.rows[i][k]*o.rows[k][j] for k in range(self.c)) for j in range(o.c)] for i in range(self.r)])
    def __eq__(self, o): return isinstance(o, Matrix) and self.rows == o.rows
    def __repr__(self): return f"Matrix({self.rows})"
print(Matrix([[1,2],[3,4]]) * Matrix([[2,0],[1,2]]))`,
    explanation: "Full mathematical operator overloading."
  },
  {
    id: "d7-2", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Medium", topic: "Multiple Inheritance & MRO",
    title: "Cooperative Diamond Inheritance with super()",
    prompt: "Demonstrate Python's C3 Linearization (Method Resolution Order) in a diamond hierarchy where `D(B, C)` inherits from both `B(A)` and `C(A)`. Use `super().chain()` so `A.chain()` runs exactly once.",
    example: "D().chain() -> ['D', 'B', 'C', 'A']",
    edge_cases: "Use `super()`, never hardcoded parent.",
    complexity: "Time: O(depth) | Space: O(depth)",
    intuition: "`super()` follows `D.mro()`.",
    solution: `class A:
    def chain(self): return ["A"]
class B(A):
    def chain(self): return ["B"] + super().chain()
class C(A):
    def chain(self): return ["C"] + super().chain()
class D(B, C):
    def chain(self): return ["D"] + super().chain()
print(D().chain(), [c.__name__ for c in D.mro()])`,
    explanation: "C3 MRO prevents duplicate ancestor calls."
  },
  {
    id: "d7-3", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Easy", topic: "Walrus Operator (:=)",
    title: "Chunked Stream Reader Using Walrus Operator",
    prompt: "Write a function `chunk_string(s, k)` that splits a string `s` into fixed-size chunks of length `k` using the Walrus Operator (`:=`) inside a `while` loop condition.",
    example: "chunk_string('abcdefg', 3) -> ['abc', 'def', 'g']",
    edge_cases: "Empty string.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "`while (chunk := s[i:i+k]):`.",
    solution: `def chunk_string(s: str, k: int) -> list[str]:
    out, i = [], 0
    while (chunk := s[i:i+k]): out.append(chunk); i += k
    return out
print(chunk_string("abcdefg", 3))`,
    explanation: "Avoids duplicating slice logic."
  },
  {
    id: "d7-4", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Medium", topic: "Binary Search",
    title: "Binary Search (Iterative)",
    prompt: "Given a sorted list of integers `nums` and a `target` value, implement iterative binary search in `O(log N)` time and `O(1)` space to return the index of `target`, or `-1` if not found.",
    example: "[1,3,5,7,9], 7 -> 3",
    edge_cases: "Empty list.",
    complexity: "Time: O(log N) | Space: O(1)",
    intuition: "Halve `[lo, hi]` each step.",
    solution: `def binary_search(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target: return mid
        if nums[mid] < target: lo = mid + 1
        else: hi = mid - 1
    return -1
print(binary_search([1,3,5,7,9], 7))`,
    explanation: "O(1) space binary search."
  },
  {
    id: "d7-5", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Hard", topic: "Intervals (Meta/Google)",
    title: "Merge Overlapping Intervals",
    prompt: "Given a list of `[start, end]` intervals, merge all overlapping (or touching) intervals and return the resulting list sorted by start time.",
    example: "[[1,3],[2,6],[8,10],[15,18]] -> [[1,6],[8,10],[15,18]]",
    edge_cases: "Touching or nested intervals.",
    complexity: "Time: O(N log N) | Space: O(N)",
    intuition: "Sort by start time, merge into `merged[-1]`.",
    solution: `def merge_intervals(ivs: list[list[int]]) -> list[list[int]]:
    if not ivs: return []
    ivs.sort(key=lambda x: x[0]); res = [ivs[0][:]]
    for s, e in ivs[1:]:
        if s <= res[-1][1]: res[-1][1] = max(res[-1][1], e)
        else: res.append([s, e])
    return res
print(merge_intervals([[1,3],[2,6],[8,10],[15,18]]))`,
    explanation: "Single linear merge after sort."
  },
  {
    id: "d7-6", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Easy", topic: "Operator Overloading",
    title: "Sortable Money Class (`@total_ordering`)",
    prompt: "Implement a `Money(amount)` class with `__eq__` and `__lt__` decorated with `@functools.total_ordering` so Python automatically generates `<=`, `>`, and `>=` comparisons.",
    example: "Money(100) <= Money(200) -> True",
    edge_cases: "Return `NotImplemented` for non-Money comparisons.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "`@total_ordering` auto-generates `<=, >, >=`.",
    solution: `from functools import total_ordering
@total_ordering
class Money:
    def __init__(self, amt: float): self.amt = amt
    def __eq__(self, o): return isinstance(o, Money) and self.amt == o.amt
    def __lt__(self, o):
        if not isinstance(o, Money): return NotImplemented
        return self.amt < o.amt
    def __repr__(self): return f"Rs.{self.amt}"
print(Money(100) <= Money(200), Money(300) > Money(200))`,
    explanation: "Saves boilerplate comparison dunders."
  },
  {
    id: "d7-7", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Easy", topic: "time Module",
    title: "Convert Timestamp to Human Relative Time",
    prompt: "Write a function `time_ago(sec)` that converts an elapsed duration in seconds into a human-friendly relative string: `'just now'` (<60s), `'Xm ago'` (<1h), `'Xh ago'` (<1d), or `'Xd ago'`.",
    example: "125 -> '2m ago'",
    edge_cases: "0–59s -> 'just now'.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Threshold divisions by 60, 3600, 86400.",
    solution: `def time_ago(sec: int) -> str:
    if sec < 60: return "just now"
    if sec < 3600: return f"{sec // 60}m ago"
    if sec < 86400: return f"{sec // 3600}h ago"
    return f"{sec // 86400}d ago"
print(time_ago(45), time_ago(125), time_ago(7200))`,
    explanation: "Common UI timestamp helper."
  },
  {
    id: "d7-8", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Easy", topic: "argparse CLI",
    title: "CLI Argument Parser Builder",
    prompt: "Using Python's `argparse` module, build a testable CLI parser function `parse_cli(argv=None)` that requires `--input` (file path) and accepts an optional `--limit` integer flag defaulting to `10`.",
    example: "parse(['--input', 'a.csv', '--limit', '5']) -> Namespace",
    edge_cases: "Pass `argv` list for unit testing.",
    complexity: "Time: O(args) | Space: O(args)",
    intuition: "Accept `argv=None` in `parse_args(argv)`.",
    solution: `import argparse
def parse_cli(argv=None):
    p = argparse.ArgumentParser()
    p.add_argument("--input", required=True)
    p.add_argument("--limit", type=int, default=10)
    return p.parse_args(argv)
print(parse_cli(["--input", "data.csv", "--limit", "5"]))`,
    explanation: "Passing `argv` makes CLI parsers easily testable."
  },
  {
    id: "d7-9", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Medium", topic: "Binary Search",
    title: "Find First & Last Position in Sorted Array",
    prompt: "Given a sorted list of integers `nums` (which may contain duplicates) and a `target`, find the `[first_index, last_index]` of `target` in `O(log N)` time using `bisect.bisect_left` and `bisect.bisect_right`, or `[-1, -1]` if absent.",
    example: "[5,7,7,8,8,10], 8 -> [3, 4]",
    edge_cases: "Target absent.",
    complexity: "Time: O(log N) | Space: O(1)",
    intuition: "Use `bisect_left` and `bisect_right` from Python's `bisect` module!",
    solution: `import bisect
def search_range(nums: list[int], target: int) -> list[int]:
    l = bisect.bisect_left(nums, target)
    if l == len(nums) or nums[l] != target: return [-1, -1]
    r = bisect.bisect_right(nums, target) - 1
    return [l, r]
print(search_range([5,7,7,8,8,10], 8))`,
    explanation: "Standard library `bisect` is C-implemented O(log N)."
  },
  {
    id: "d7-10", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Medium", topic: "Binary Search (Amazon)",
    title: "Search in Rotated Sorted Array",
    prompt: "An ascending sorted array of distinct integers has been rotated at an unknown pivot (e.g., `[4,5,6,7,0,1,2]`). Find the index of `target` in `O(log N)` time using modified binary search, or return `-1`.",
    example: "[4,5,6,7,0,1,2], 0 -> 4",
    edge_cases: "Array not rotated.",
    complexity: "Time: O(log N) | Space: O(1)",
    intuition: "One half `[lo..mid]` or `[mid..hi]` is always sorted—check which half contains `target`.",
    solution: `def search_rotated(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target: return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]: hi = mid - 1
            else: lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]: lo = mid + 1
            else: hi = mid - 1
    return -1
print(search_rotated([4,5,6,7,0,1,2], 0))`,
    explanation: "Maintains O(log N) on rotated arrays."
  },
  {
    id: "d7-11", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Medium", topic: "Heaps (heapq)",
    title: "Kth Largest Element in Array",
    prompt: "Given an unsorted list of integers `nums` and an integer `k`, find the `k`-th largest element in `O(N log K)` time by maintaining a min-heap of size `k` with `heapq`.",
    example: "[3,2,1,5,6,4], k=2 -> 5",
    edge_cases: "k = 1 or k = len(nums).",
    complexity: "Time: O(N log K) | Space: O(K)",
    intuition: "Maintain a min-heap of size `k` using `heapq`.",
    solution: `import heapq
def kth_largest(nums: list[int], k: int) -> int:
    h = nums[:k]; heapq.heapify(h)
    for x in nums[k:]:
        if x > h[0]: heapq.heapreplace(h, x)
    return h[0]
print(kth_largest([3,2,1,5,6,4], 2))`,
    explanation: "Min-heap root is the kth largest."
  },
  {
    id: "d7-12", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Medium", topic: "shutil & Backup",
    title: "Rotate Backups Keeping Latest K",
    prompt: "Write a retention-policy helper `backups_to_prune(backups, keep=3)` that takes a chronologically sorted list of backup filenames and returns the older filenames that should be deleted so only the latest `keep` remain.",
    example: "['b1','b2','b3','b4'], k=2 -> ['b1','b2']",
    edge_cases: "Fewer than `k` backups -> [].",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Slice `backups[:-k]` when `len(backups) > k`.",
    solution: `def backups_to_prune(backups: list[str], keep: int = 3) -> list[str]:
    return backups[:-keep] if len(backups) > keep else []
print(backups_to_prune(["b1", "b2", "b3", "b4"], keep=2))`,
    explanation: "Simple retention policy helper."
  },
  {
    id: "d7-13", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Medium", topic: "OOP & Mixins",
    title: "JSONSerializable Mixin Class",
    prompt: "Create a reusable `JSONMixin` class that adds a `.to_json()` method to any subclass by serializing `self.__dict__` with `json.dumps()`, demonstrating multiple-inheritance composition.",
    example: "User('A', 20).to_json() -> '{\"name\": \"A\", \"age\": 20}'",
    edge_cases: "Works via multiple inheritance.",
    complexity: "Time: O(fields) | Space: O(fields)",
    intuition: "Mixin calls `json.dumps(self.__dict__)`.",
    solution: `import json
class JSONMixin:
    def to_json(self) -> str: return json.dumps(self.__dict__)
class Product(JSONMixin):
    def __init__(self, title, price): self.title, self.price = title, price
print(Product("Book", 499).to_json())`,
    explanation: "Clean multiple-inheritance mixin pattern."
  },
  {
    id: "d7-14", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Medium", topic: "Walrus & Comprehensions",
    title: "Filter & Transform Expensive Computation Once",
    prompt: "Given a list of integers `nums`, use a list comprehension with the Walrus Operator (`:=`) to compute `c := x**3` once per item and return `(x, c)` pairs only where `c > 100`.",
    example: "[2, 4, 5, 6] -> [(5, 125), (6, 216)]",
    edge_cases: "Empty list.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Bind `c := x**3` in the comprehension `if` clause.",
    solution: `def large_cubes(nums: list[int]):
    return [(x, c) for x in nums if (c := x ** 3) > 100]
print(large_cubes([2, 4, 5, 6]))`,
    explanation: "Computes `x**3` only once per element."
  },
  {
    id: "d7-15", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Medium", topic: "Sorting & Greedy",
    title: "Minimum Meeting Rooms Required",
    prompt: "Given a list of meeting `[start, end]` time intervals, determine the minimum number of conference rooms required so all meetings can run without conflict, using sorting and a `heapq` min-heap.",
    example: "[[0,30],[5,10],[15,20]] -> 2",
    edge_cases: "End == next start reuses room.",
    complexity: "Time: O(N log N) | Space: O(N)",
    intuition: "Min-heap of end times; pop if earliest end <= current start.",
    solution: `import heapq
def min_rooms(intervals: list[list[int]]) -> int:
    if not intervals: return 0
    intervals.sort(key=lambda x: x[0])
    ends = []
    for s, e in intervals:
        if ends and ends[0] <= s: heapq.heappop(ends)
        heapq.heappush(ends, e)
    return len(ends)
print(min_rooms([[0,30],[5,10],[15,20]]))`,
    explanation: "Heap tracks active meetings."
  },
  {
    id: "d7-16", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Medium", topic: "Intervals",
    title: "Insert Interval into Sorted Non-Overlapping List",
    prompt: "Given a sorted list of non-overlapping intervals and a new interval `new_iv`, insert `new_iv` into the list and merge any overlapping intervals in `O(N)` time without re-sorting.",
    example: "[[1,3],[6,9]], [2,5] -> [[1,5],[6,9]]",
    edge_cases: "Insert at start or end.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Append before-intervals, merge overlapping, append after-intervals.",
    solution: `def insert_interval(ivs, new_iv):
    res, i, n = [], 0, len(ivs)
    while i < n and ivs[i][1] < new_iv[0]: res.append(ivs[i]); i += 1
    while i < n and ivs[i][0] <= new_iv[1]:
        new_iv = [min(new_iv[0], ivs[i][0]), max(new_iv[1], ivs[i][1])]; i += 1
    res.append(new_iv)
    return res + ivs[i:]
print(insert_interval([[1,3],[6,9]], [2,5]))`,
    explanation: "O(N) without re-sorting."
  },
  {
    id: "d7-17", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Hard", topic: "Heaps (Google)",
    title: "Merge K Sorted Lists Using heapq",
    prompt: "Given `k` individually sorted lists of integers, merge them into a single sorted list in `O(N log K)` time using `heapq.merge()`.",
    example: "[[1,4,5],[1,3,4],[2,6]] -> [1,1,2,3,4,4,5,6]",
    edge_cases: "Empty inner lists.",
    complexity: "Time: O(N log K) | Space: O(K)",
    intuition: "`list(heapq.merge(*lists))`!",
    solution: `import heapq
def merge_k_sorted(lists: list[list[int]]) -> list[int]:
    return list(heapq.merge(*lists))
print(merge_k_sorted([[1,4,5],[1,3,4],[2,6]]))`,
    explanation: "`heapq.merge` lazily merges any number of sorted iterables."
  },
  {
    id: "d7-18", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Hard", topic: "Binary Search (Amazon)",
    title: "Koko Eating Bananas (Binary Search on Answer)",
    prompt: "Koko has `piles` of bananas and `h` hours to eat them all. Each hour she eats at most `k` bananas from one pile. Find the minimum integer eating speed `k` to finish within `h` hours using binary search on the answer.",
    example: "piles=[3,6,7,11], h=8 -> 4",
    edge_cases: "h == len(piles) -> max(piles).",
    complexity: "Time: O(N log(max(piles))) | Space: O(1)",
    intuition: "Binary search `k` in `[1, max(piles)]` checking `sum(ceil(p/k)) <= h`.",
    solution: `import math
def min_eating_speed(piles: list[int], h: int) -> int:
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        if sum(math.ceil(p / mid) for p in piles) <= h: hi = mid
        else: lo = mid + 1
    return lo
print(min_eating_speed([3,6,7,11], 8))`,
    explanation: "Classic binary-search-on-monotonic-answer pattern."
  },
  {
    id: "d7-19", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Hard", topic: "Heaps (Median)",
    title: "Find Median from Data Stream (Two Heaps)",
    prompt: "Design a `MedianFinder` class that supports adding numbers from a stream (`add_num(x)` in `O(log N)`) and returning the current median (`median()` in `O(1)`) using two balanced heaps.",
    example: "add(1), add(2) -> 1.5; add(3) -> 2.0",
    edge_cases: "Odd vs even total count.",
    complexity: "Time: O(log N) add / O(1) median | Space: O(N)",
    intuition: "Max-heap `lo` (negated) + min-heap `hi` balanced within 1 element.",
    solution: `import heapq
class MedianFinder:
    def __init__(self): self.lo, self.hi = [], []
    def add_num(self, x: int):
        heapq.heappush(self.lo, -x)
        heapq.heappush(self.hi, -heapq.heappop(self.lo))
        if len(self.hi) > len(self.lo):
            heapq.heappush(self.lo, -heapq.heappop(self.hi))
    def median(self) -> float:
        return float(-self.lo[0]) if len(self.lo) > len(self.hi) else (-self.lo[0] + self.hi[0]) / 2
mf = MedianFinder(); mf.add_num(1); mf.add_num(2); print(mf.median()); mf.add_num(3); print(mf.median())`,
    explanation: "Two heaps keep lower and upper halves balanced."
  },
  {
    id: "d7-20", dayId: "day-7", dayLabel: "Day 7 (76–88)", level: "Hard", topic: "Operator Overloading",
    title: "Fraction Class with Auto-Reduction",
    prompt: "Implement an exact `Fraction(n, d)` class that automatically reduces numerator and denominator by `math.gcd` in `__init__` and supports `+` (`__add__`) and `==` (`__eq__`).",
    example: "Fraction(1, 2) + Fraction(1, 3) -> Fraction(5, 6)",
    edge_cases: "Zero denominator raises ZeroDivisionError.",
    complexity: "Time: O(log(min)) | Space: O(1)",
    intuition: "Reduce in `__init__` using `math.gcd`.",
    solution: `import math
class Fraction:
    def __init__(self, n: int, d: int):
        if d == 0: raise ZeroDivisionError("Denominator cannot be 0")
        g = math.gcd(n, d); sign = -1 if d < 0 else 1
        self.n, self.d = sign * n // g, abs(d) // g
    def __add__(self, o): return Fraction(self.n * o.d + o.n * self.d, self.d * o.d)
    def __eq__(self, o): return isinstance(o, Fraction) and (self.n, self.d) == (o.n, o.d)
    def __repr__(self): return f"{self.n}/{self.d}"
print(Fraction(1, 2) + Fraction(1, 3))`,
    explanation: "Exact rational arithmetic."
  },

  // ================= STUDY DAY 8 (Days 89–95) — 20 Questions =================
  {
    id: "d8-1", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Medium", topic: "Generators",
    title: "Streaming Log Filter Pipeline",
    prompt: "Write a generator function `filter_logs(lines, level='ERROR')` that streams an arbitrarily large log file or iterable and lazily yields only trimmed lines starting with `[LEVEL]` in `O(1)` memory.",
    example: "['[INFO] ok', '[ERROR] fail'] -> ['[ERROR] fail']",
    edge_cases: "Case-insensitive level.",
    complexity: "Time: O(N) | Space: O(1)",
    intuition: "Use `yield` in `for line in lines:`.",
    solution: `def filter_logs(lines, level="ERROR"):
    tag = f"[{level.upper()}]"
    for line in lines:
        if (s := line.strip()).startswith(tag): yield s
print(list(filter_logs(["[INFO] ok", "  [ERROR] fail  "], "error")))`,
    explanation: "O(1) RAM streaming."
  },
  {
    id: "d8-2", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Hard", topic: "Generators & Recursion",
    title: "Deep Flatten Arbitrary Nested Iterables",
    prompt: "Write a recursive generator `deep_flatten(items)` that lazily yields all scalar values from arbitrarily nested lists, tuples, or sets using `yield from`, while NOT splitting strings or bytes.",
    example: "[1, [2, (3, 'abc')], [[4]]] -> [1, 2, 3, 'abc', 4]",
    edge_cases: "Exclude `(str, bytes)`.",
    complexity: "Time: O(N) | Space: O(D)",
    intuition: "Use `yield from deep_flatten(item)`.",
    solution: `from collections.abc import Iterable
def deep_flatten(items):
    for item in items:
        if isinstance(item, Iterable) and not isinstance(item, (str, bytes)):
            yield from deep_flatten(item)
        else: yield item
print(list(deep_flatten([1, [2, (3, "abc")], [[4]]])))`,
    explanation: "`yield from` delegates cleanly."
  },
  {
    id: "d8-3", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Medium", topic: "Regular Expressions",
    title: "Strong Password Validator with Lookaheads",
    prompt: "Write a regular expression using positive lookaheads (`(?=...)`) to validate strong passwords: at least 8 characters long, containing at least 1 lowercase letter, 1 uppercase letter, 1 digit, and 1 special character from `@$!%*?&`.",
    example: "'Py@2026!' -> True | 'weak' -> False",
    edge_cases: "Missing any single class.",
    complexity: "Time: O(N) | Space: O(1)",
    intuition: "Positive lookaheads `(?=...)`.",
    solution: `import re
PW_RE = re.compile(r"^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$")
print(bool(PW_RE.match("Py@2026!")), bool(PW_RE.match("weak")))`,
    explanation: "Single-pass regex validation."
  },
  {
    id: "d8-4", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Medium", topic: "Regular Expressions",
    title: "Extract Emails & Mask Phone Digits",
    prompt: "Given a text string, use `re.findall()` to extract all email addresses and `re.sub()` with a capture-group backreference (`\\1`) to mask the first 6 digits of any 10-digit phone number (e.g., `9876543210` -> `******3210`).",
    example: "'Call 9876543210 or a@b.com' -> ['a@b.com'], 'Call ******3210 or a@b.com'",
    edge_cases: "Word boundaries `\\b`.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "`re.sub(r'\\b\\d{6}(\\d{4})\\b', r'******\\1', text)`.",
    solution: `import re
def parse_mask(text: str):
    emails = re.findall(r"[\\w.-]+@[\\w.-]+\\.[a-zA-Z]{2,}", text)
    masked = re.sub(r"\\b\\d{6}(\\d{4})\\b", r"******\\1", text)
    return emails, masked
print(parse_mask("Call 9876543210 or mail a@b.com"))`,
    explanation: "Backreference `\\1` preserves last 4 digits."
  },
  {
    id: "d8-5", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Hard", topic: "Caching & DP",
    title: "Coin Change (Minimum Coins)",
    prompt: "Given coin denominations `coins` and a target `amount`, find the fewest number of coins needed to make up `amount` using bottom-up Dynamic Programming, or return `-1` if it cannot be formed.",
    example: "[1,2,5], 11 -> 3",
    edge_cases: "amount=0 -> 0.",
    complexity: "Time: O(amount * C) | Space: O(amount)",
    intuition: "Bottom-up DP table `dp[0..amount]`.",
    solution: `def coin_change(coins, amount):
    dp = [float("inf")] * (amount + 1); dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if a >= c: dp[a] = min(dp[a], dp[a - c] + 1)
    return -1 if dp[amount] == float("inf") else int(dp[amount])
print(coin_change([1, 2, 5], 11))`,
    explanation: "Optimal DP substructure."
  },
  {
    id: "d8-6", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Easy", topic: "Generators",
    title: "Infinite Fibonacci Generator + take(n)",
    prompt: "Write an infinite Fibonacci generator `fib_gen()` using `while True` and `yield`, and safely pull the first `n` numbers without hanging using `itertools.islice()`.",
    example: "take(7, fib_gen()) -> [0, 1, 1, 2, 3, 5, 8]",
    edge_cases: "Never call `list(fib_gen())` directly.",
    complexity: "Time: O(N) | Space: O(1) per yield",
    intuition: "`while True: yield a; a, b = b, a + b`.",
    solution: `from itertools import islice
def fib_gen():
    a, b = 0, 1
    while True: yield a; a, b = b, a + b
print(list(islice(fib_gen(), 7)))`,
    explanation: "`itertools.islice` safely slices infinite generators."
  },
  {
    id: "d8-7", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Easy", topic: "Generators",
    title: "Sliding Window Generator",
    prompt: "Write a generator `sliding_windows(seq, k)` that yields consecutive overlapping `k`-sized tuples across any iterable using `collections.deque(maxlen=k)` in `O(k)` memory.",
    example: "windows([1,2,3,4], 2) -> [(1,2), (2,3), (3,4)]",
    edge_cases: "k > len(seq) yields nothing.",
    complexity: "Time: O(N) | Space: O(k)",
    intuition: "Maintain a `deque(maxlen=k)`.",
    solution: `from collections import deque
def sliding_windows(seq, k: int):
    d = deque(maxlen=k)
    for x in seq:
        d.append(x)
        if len(d) == k: yield tuple(d)
print(list(sliding_windows([1, 2, 3, 4], 2)))`,
    explanation: "Works on any iterator in O(k) memory."
  },
  {
    id: "d8-8", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Easy", topic: "Regular Expressions",
    title: "IPv4 Address Format Validator",
    prompt: "Write `is_ipv4(ip)` to validate whether a string is a valid IPv4 address (4 dot-separated octets, each between `0` and `255` with no leading zeros like `'01'`).",
    example: "'192.168.1.1' -> True | '256.1.1.1' -> False",
    edge_cases: "Leading zeros like `'01'`.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Match `^(\\d{1,3}\\.){3}\\d{1,3}$` then check each octet `0 <= int(o) <= 255`.",
    solution: `import re
def is_ipv4(ip: str) -> bool:
    if not re.fullmatch(r"(\\d{1,3}\\.){3}\\d{1,3}", ip): return False
    return all(0 <= int(p) <= 255 and (p == "0" or not p.startswith("0")) for p in ip.split("."))
print(is_ipv4("192.168.1.1"), is_ipv4("256.1.1.1"))`,
    explanation: "Combines regex structure check with numeric octet bounds."
  },
  {
    id: "d8-9", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Easy", topic: "Regular Expressions",
    title: "CamelCase to snake_case Converter",
    prompt: "Write `to_snake(name)` using `re.sub()` to convert `camelCase` or `PascalCase` identifiers (including consecutive uppercase acronyms like `parseHTTPResponse`) into `snake_case`.",
    example: "'parseHTTPResponse' -> 'parse_http_response'",
    edge_cases: "Consecutive uppercase acronyms like `HTTP`.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Two `re.sub` passes handle acronyms then boundaries.",
    solution: `import re
def to_snake(name: str) -> str:
    s1 = re.sub(r"(.)([A-Z][a-z]+)", r"\\1_\\2", name)
    return re.sub(r"([a-z0-9])([A-Z])", r"\\1_\\2", s1).lower()
print(to_snake("parseHTTPResponse"), to_snake("userId"))`,
    explanation: "Handles acronyms cleanly."
  },
  {
    id: "d8-10", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Medium", topic: "Caching (@lru_cache)",
    title: "Edit Distance (Memoized Levenshtein)",
    prompt: "Given two strings `w1` and `w2`, compute the Levenshtein Edit Distance (minimum number of insertions, deletions, or substitutions to convert `w1` into `w2`) using top-down recursion with `@lru_cache`.",
    example: "'horse', 'ros' -> 3",
    edge_cases: "Empty strings.",
    complexity: "Time: O(M*N) | Space: O(M*N)",
    intuition: "Recurse on indices `(i, j)` with `@lru_cache(None)`.",
    solution: `from functools import lru_cache
def min_distance(w1: str, w2: str) -> int:
    @lru_cache(maxsize=None)
    def dp(i, j):
        if i == len(w1): return len(w2) - j
        if j == len(w2): return len(w1) - i
        if w1[i] == w2[j]: return dp(i + 1, j + 1)
        return 1 + min(dp(i+1, j), dp(i, j+1), dp(i+1, j+1))
    return dp(0, 0)
print(min_distance("horse", "ros"))`,
    explanation: "Top-down DP with `@lru_cache`."
  },
  {
    id: "d8-11", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Medium", topic: "Regular Expressions",
    title: "Parse Key=Value Structured Logs",
    prompt: "Given a structured log line containing `key=value` and `key=\"quoted value\"` pairs, write `parse_kv(line)` using `re.findall()` to extract all pairs cleanly into a dictionary.",
    example: `'level=INFO msg="user login" code=200' -> {'level':'INFO','msg':'user login','code':'200'}`,
    edge_cases: "Quoted vs unquoted values.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Alternate `\"([^\"]*)\"|(\\S+)` in regex.",
    solution: `import re
def parse_kv(line: str) -> dict[str, str]:
    pat = r'(\\w+)=(?:"([^"]*)"|(\\S+))'
    return {k: v1 or v2 for k, v1, v2 in re.findall(pat, line)}
print(parse_kv('level=INFO msg="user login" code=200'))`,
    explanation: "Non-capturing alternation handles quoted strings."
  },
  {
    id: "d8-12", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Medium", topic: "Requests & URLs",
    title: "Build URL Query String & Safe Fetch Wrapper",
    prompt: "Write `build_url(base, params)` using `urllib.parse.urlencode()` so query parameters containing spaces or special characters are properly percent-encoded.",
    example: "build_url('https://api.ex/s', {'q': 'python 3'}) -> 'https://api.ex/s?q=python+3'",
    edge_cases: "Special characters in query values.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Use `urllib.parse.urlencode`.",
    solution: `from urllib.parse import urlencode
def build_url(base: str, params: dict) -> str:
    return f"{base}?{urlencode(params)}" if params else base
print(build_url("https://api.example.com/news", {"q": "python 3.12", "page": 1}))`,
    explanation: "Prevents broken URLs from spaces/ampersands."
  },
  {
    id: "d8-13", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Medium", topic: "Generators",
    title: "Batch / Chunk Any Iterable Lazily",
    prompt: "Write a generator `batched(iterable, n)` using `itertools.islice()` and the walrus operator (`:=`) that yields fixed-size chunks from any iterable (including infinite or lazy generators).",
    example: "list(batched(range(7), 3)) -> [[0,1,2], [3,4,5], [6]]",
    edge_cases: "Works on generators (not just lists).",
    complexity: "Time: O(N) | Space: O(n)",
    intuition: "Use `islice(it, n)` in a `while` loop.",
    solution: `from itertools import islice
def batched(iterable, n: int):
    it = iter(iterable)
    while (batch := list(islice(it, n))):
        yield batch
print(list(batched(range(7), 3)))`,
    explanation: "Pre-3.12 equivalent of `itertools.batched`."
  },
  {
    id: "d8-14", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Medium", topic: "Regular Expressions",
    title: "Strip HTML Tags Safely (Non-Greedy)",
    prompt: "Write `strip_tags(html)` using `re.sub()` to remove all HTML tags (e.g., `<p>`, `<b>`) from a string without accidentally deleting the text between tags.",
    example: "'<p>Hello <b>World</b></p>' -> 'Hello World'",
    edge_cases: "Greedy `<.*>` would wipe everything between first `<` and last `>`!",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Use non-greedy `<.*?>`.",
    solution: `import re
def strip_tags(html: str) -> str:
    return re.sub(r"<[^>]+>", "", html)
print(strip_tags("<p>Hello <b>World</b></p>"))`,
    explanation: "`<[^>]+>` is even faster and safer than `<.*?>`."
  },
  {
    id: "d8-15", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Medium", topic: "Caching & DP",
    title: "Unique Paths in Grid (Memoized)",
    prompt: "A robot starts at `(0, 0)` of an `m x n` grid and can only move right or down. Count the total unique paths to reach `(m-1, n-1)` using `@lru_cache` memoization.",
    example: "m=3, n=7 -> 28",
    edge_cases: "m=1 or n=1 -> 1.",
    complexity: "Time: O(M*N) | Space: O(M*N)",
    intuition: "`paths(r, c) = paths(r-1, c) + paths(r, c-1)`.",
    solution: `from functools import lru_cache
@lru_cache(maxsize=None)
def unique_paths(m: int, n: int) -> int:
    if m == 1 or n == 1: return 1
    return unique_paths(m - 1, n) + unique_paths(m, n - 1)
print(unique_paths(3, 7))`,
    explanation: "Memoization prevents exponential recomputation."
  },
  {
    id: "d8-16", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Medium", topic: "Caching & DP",
    title: "House Robber (Max Non-Adjacent Sum)",
    prompt: "Given a list of non-negative integers `nums` representing money in houses along a street, find the maximum amount you can rob in `O(N)` time and `O(1)` space without robbing two adjacent houses.",
    example: "[2, 7, 9, 3, 1] -> 12 (2 + 9 + 1)",
    edge_cases: "Empty list -> 0.",
    complexity: "Time: O(N) | Space: O(1)",
    intuition: "Track `prev2, prev1 = prev1, max(prev1, prev2 + x)`.",
    solution: `def rob(nums: list[int]) -> int:
    p2 = p1 = 0
    for x in nums: p2, p1 = p1, max(p1, p2 + x)
    return p1
print(rob([2, 7, 9, 3, 1]))`,
    explanation: "O(1) space rolling DP."
  },
  {
    id: "d8-17", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Hard", topic: "Generators & Coroutines",
    title: "Round-Robin Interleave Multiple Iterables",
    prompt: "Write a generator `roundrobin(*iterables)` that yields items alternating across multiple iterables of varying lengths until every iterable is exhausted.",
    example: "roundrobin('ABC', 'D', 'EF') -> ['A','D','E','B','F','C']",
    edge_cases: "Iterables of different lengths.",
    complexity: "Time: O(total items) | Space: O(K)",
    intuition: "Cycle through `deque(iter(it) for it in iterables)` dropping exhausted ones.",
    solution: `from collections import deque
def roundrobin(*iterables):
    q = deque(iter(it) for it in iterables)
    while q:
        it = q.popleft()
        try: yield next(it); q.append(it)
        except StopIteration: pass
print(list(roundrobin("ABC", "D", "EF")))`,
    explanation: "Classic `itertools` recipe."
  },
  {
    id: "d8-18", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Hard", topic: "Regular Expressions (DP)",
    title: "Wildcard Matching (`?` and `*`)",
    prompt: "Implement wildcard glob pattern matching `glob_match(s, p)` where `?` matches any single character and `*` matches any sequence of characters (including empty), using memoized DP.",
    example: "is_match('adceb', '*a*b') -> True",
    edge_cases: "Multiple consecutive `*`.",
    complexity: "Time: O(M*N) | Space: O(M*N)",
    intuition: "Memoized `(i, j)` DP.",
    solution: `from functools import lru_cache
def glob_match(s: str, p: str) -> bool:
    @lru_cache(maxsize=None)
    def dp(i, j):
        if j == len(p): return i == len(s)
        if p[j] == "*": return dp(i, j + 1) or (i < len(s) and dp(i + 1, j))
        return i < len(s) and p[j] in (s[i], "?") and dp(i + 1, j + 1)
    return dp(0, 0)
print(glob_match("adceb", "*a*b"), glob_match("cb", "?a"))`,
    explanation: "Memoization handles overlapping `*` branches."
  },
  {
    id: "d8-19", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Hard", topic: "Caching & DP",
    title: "Word Break (Dictionary Segmentation)",
    prompt: "Given a string `s` and a list of dictionary words `words`, determine whether `s` can be segmented into a space-separated sequence of one or more dictionary words using Dynamic Programming.",
    example: "s='leetcode', dict=['leet','code'] -> True",
    edge_cases: "Overlapping prefixes.",
    complexity: "Time: O(N^2) | Space: O(N)",
    intuition: "`dp[i]` is True if `dp[j]` and `s[j:i] in word_set`.",
    solution: `def word_break(s: str, words: list[str]) -> bool:
    ws = set(words); dp = [False] * (len(s) + 1); dp[0] = True
    for i in range(1, len(s) + 1):
        dp[i] = any(dp[j] and s[j:i] in ws for j in range(i))
    return dp[-1]
print(word_break("leetcode", ["leet", "code"]))`,
    explanation: "Set lookup makes prefix checks O(1) average."
  },
  {
    id: "d8-20", dayId: "day-8", dayLabel: "Day 8 (89–95)", level: "Hard", topic: "Caching & DP",
    title: "Longest Increasing Subsequence (O(N log N))",
    prompt: "Given an integer list `nums`, find the length of the longest strictly increasing subsequence in `O(N log N)` time using Patience Sorting with `bisect.bisect_left`.",
    example: "[10,9,2,5,3,7,101,18] -> 4 ([2,3,7,101])",
    edge_cases: "All decreasing -> 1.",
    complexity: "Time: O(N log N) | Space: O(N)",
    intuition: "Maintain `tails` array and replace via `bisect_left`.",
    solution: `import bisect
def length_of_lis(nums: list[int]) -> int:
    tails = []
    for x in nums:
        idx = bisect.bisect_left(tails, x)
        if idx == len(tails): tails.append(x)
        else: tails[idx] = x
    return len(tails)
print(length_of_lis([10,9,2,5,3,7,101,18]))`,
    explanation: "Patience sorting with `bisect_left`."
  },

  // ================= STUDY DAY 9 (Days 96–100) — 20 Questions =================
  {
    id: "d9-1", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Hard", topic: "AsyncIO (Uber)",
    title: "Bounded Async Concurrent Fetcher",
    prompt: "Simulate fetching `n` URLs concurrently using `asyncio.gather()`, while bounding the maximum number of simultaneous in-flight requests to `limit=3` using `asyncio.Semaphore`.",
    example: "6 tasks run in 2 batches of 3.",
    edge_cases: "Bounds open connections.",
    complexity: "Time: O(N / limit) | Space: O(N)",
    intuition: "`async with sem:` inside coroutine.",
    solution: `import asyncio
async def fetch_one(sem, i):
    async with sem: await asyncio.sleep(0.02); return f"url-{i}: 200"
async def fetch_all(n, limit=3):
    sem = asyncio.Semaphore(limit)
    return await asyncio.gather(*(fetch_one(sem, i) for i in range(n)))
print(asyncio.run(fetch_all(6, 3)))`,
    explanation: "Prevents API rate-limit or socket exhaustion."
  },
  {
    id: "d9-2", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Hard", topic: "Multithreading & Queues",
    title: "Thread-Safe Producer-Consumer Pipeline",
    prompt: "Implement a thread-safe Producer-Consumer pipeline using `threading.Thread` and a bounded `queue.Queue`, shutting down the consumer gracefully with a `None` poison-pill sentinel.",
    example: "Producer sends [1..5]; Consumer doubles each.",
    edge_cases: "Bounded queue backpressure.",
    complexity: "Time: O(N) | Space: O(buffer)",
    intuition: "`queue.Queue` handles locking internally.",
    solution: `import threading, queue
def prod(q, items):
    for x in items: q.put(x)
    q.put(None)
def cons(q, out):
    while (x := q.get()) is not None: out.append(x * 2); q.task_done()
    q.task_done()
q, res = queue.Queue(3), []
t1, t2 = threading.Thread(target=prod, args=(q,[1,2,3])), threading.Thread(target=cons, args=(q,res))
t1.start(); t2.start(); t1.join(); t2.join(); print(res)`,
    explanation: "Graceful shutdown with sentinel."
  },
  {
    id: "d9-3", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Medium", topic: "Sliding Window (Google)",
    title: "Longest Substring Without Repeating Characters",
    prompt: "Given a string `s`, find the length of the longest contiguous substring that contains no repeating characters in `O(N)` time using a sliding window and a `last_seen` dictionary.",
    example: "'abcabcbb' -> 3",
    edge_cases: "Empty string -> 0.",
    complexity: "Time: O(N) | Space: O(min(N, K))",
    intuition: "Sliding window `[left, right]` with `last_seen` dict.",
    solution: `def longest_unique_sub(s: str) -> int:
    seen, l, best = {}, 0, 0
    for r, ch in enumerate(s):
        if ch in seen and seen[ch] >= l: l = seen[ch] + 1
        seen[ch] = r; best = max(best, r - l + 1)
    return best
print(longest_unique_sub("abcabcbb"))`,
    explanation: "O(N) single pass."
  },
  {
    id: "d9-4", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Hard", topic: "Tries (Google)",
    title: "Trie (Prefix Tree) for Autocomplete",
    prompt: "Implement a `Trie` (Prefix Tree) data structure supporting `insert(word)`, `search(word)` (exact match), and `starts_with(prefix)` in `O(L)` time per operation.",
    example: "insert('apple'); search('app')->False; starts_with('app')->True",
    edge_cases: "Overlapping prefixes.",
    complexity: "Time: O(L) | Space: O(chars)",
    intuition: "Tree of dicts with `is_end` flag.",
    solution: `class TrieNode:
    def __init__(self): self.ch, self.end = {}, False
class Trie:
    def __init__(self): self.root = TrieNode()
    def insert(self, w):
        n = self.root
        for c in w: n = n.ch.setdefault(c, TrieNode())
        n.end = True
    def _find(self, s):
        n = self.root
        for c in s:
            if c not in n.ch: return None
            n = n.ch[c]
        return n
    def search(self, w): return bool((n := self._find(w)) and n.end)
    def starts_with(self, p): return self._find(p) is not None
t = Trie(); t.insert("apple"); print(t.search("app"), t.starts_with("app"))`,
    explanation: "Powers fast prefix autocomplete."
  },
  {
    id: "d9-5", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Hard", topic: "Graphs & BFS (Meta/Uber)",
    title: "Shortest Path in Binary Grid (BFS)",
    prompt: "Given a 2D binary grid (`0` = open cell, `1` = wall), find the shortest 4-directional path length from `(0, 0)` to `(R-1, C-1)` using Breadth-First Search (`collections.deque`), or return `-1` if unreachable.",
    example: "[[0,0,0],[1,1,0],[0,0,0]] -> 5",
    edge_cases: "Blocked start/end -> -1.",
    complexity: "Time: O(R*C) | Space: O(R*C)",
    intuition: "BFS with `deque`.",
    solution: `from collections import deque
def shortest_path(g):
    R, C = len(g), len(g[0])
    if g[0][0] or g[-1][-1]: return -1
    q, vis = deque([(0, 0, 1)]), {(0, 0)}
    while q:
        r, c, d = q.popleft()
        if (r, c) == (R-1, C-1): return d
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            nr, nc = r+dr, c+dc
            if 0<=nr<R and 0<=nc<C and not g[nr][nc] and (nr,nc) not in vis:
                vis.add((nr,nc)); q.append((nr,nc,d+1))
    return -1
print(shortest_path([[0,0,0],[1,1,0],[0,0,0]]))`,
    explanation: "First arrival in BFS is guaranteed shortest."
  },
  {
    id: "d9-6", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Medium", topic: "AsyncIO",
    title: "Async Timeout Wrapper (`asyncio.wait_for`)",
    prompt: "Write an async wrapper using `asyncio.wait_for(coro, timeout=0.05)` that cancels a slow coroutine if it exceeds the timeout and returns `'TIMEOUT'` gracefully.",
    example: "Slow 1s task with 0.05s timeout -> 'TIMEOUT'",
    edge_cases: "Cancelled tasks raise `asyncio.TimeoutError`.",
    complexity: "Time: O(timeout) | Space: O(1)",
    intuition: "Wrap coroutine in `asyncio.wait_for(coro, timeout=...)`.",
    solution: `import asyncio
async def slow_op(): await asyncio.sleep(0.5); return "OK"
async def run_safe():
    try: return await asyncio.wait_for(slow_op(), timeout=0.05)
    except asyncio.TimeoutError: return "TIMEOUT"
print(asyncio.run(run_safe()))`,
    explanation: "Prevents hung coroutines from stalling services."
  },
  {
    id: "d9-7", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Medium", topic: "Multithreading",
    title: "ThreadPoolExecutor Concurrent Map",
    prompt: "Use `concurrent.futures.ThreadPoolExecutor(max_workers=4)` inside a `with` block to execute I/O-bound tasks concurrently via `pool.map()`.",
    example: "Runs 4 tasks in parallel.",
    edge_cases: "Use `with` block for clean pool shutdown.",
    complexity: "Time: O(N / workers) | Space: O(N)",
    intuition: "`list(pool.map(fn, items))`.",
    solution: `from concurrent.futures import ThreadPoolExecutor
def square_io(x: int) -> int: return x * x
with ThreadPoolExecutor(max_workers=4) as pool:
    print(list(pool.map(square_io, [1, 2, 3, 4, 5])))`,
    explanation: "Cleaner than managing raw `Thread` objects."
  },
  {
    id: "d9-8", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Medium", topic: "Multiprocessing",
    title: "ProcessPoolExecutor CPU-Bound Sum",
    prompt: "Use `concurrent.futures.ProcessPoolExecutor` guarded by `if __name__ == '__main__':` to run CPU-intensive calculations across multiple CPU cores in parallel, bypassing the GIL.",
    example: "Runs across CPU cores bypassing GIL.",
    edge_cases: "Always guard entry point.",
    complexity: "Time: O(work / cores) | Space: O(processes)",
    intuition: "Use `ProcessPoolExecutor`.",
    solution: `from concurrent.futures import ProcessPoolExecutor
def heavy(n: int) -> int: return sum(i * i for i in range(n))
if __name__ == "__main__":
    with ProcessPoolExecutor() as pool:
        print(list(pool.map(heavy, [10000, 20000])))`,
    explanation: "Bypasses GIL for CPU-bound work."
  },
  {
    id: "d9-9", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Medium", topic: "Graphs & DFS (Amazon)",
    title: "Number of Islands in 2D Grid",
    prompt: "Given a 2D grid of `'1'`s (land) and `'0'`s (water), count the total number of distinct islands (4-directionally connected `'1'`s) using Depth-First Search.",
    example: "[['1','1','0'],['0','1','0'],['0','0','1']] -> 2",
    edge_cases: "Empty grid.",
    complexity: "Time: O(R*C) | Space: O(R*C)",
    intuition: "DFS/BFS from each unvisited `'1'` and sink connected `'1'`s to `'0'`.",
    solution: `def num_islands(grid: list[list[str]]) -> int:
    R, C, count = len(grid), len(grid[0]), 0
    def sink(r, c):
        if 0 <= r < R and 0 <= c < C and grid[r][c] == "1":
            grid[r][c] = "0"
            for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): sink(r+dr, c+dc)
    for r in range(R):
        for c in range(C):
            if grid[r][c] == "1": count += 1; sink(r, c)
    return count
print(num_islands([["1","1","0"],["0","1","0"],["0","0","1"]]))`,
    explanation: "In-place marking avoids separate `visited` set."
  },
  {
    id: "d9-10", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Medium", topic: "Graphs (Topological Sort)",
    title: "Course Schedule (Cycle Detection)",
    prompt: "Given `n` courses and `[course, prereq]` dependency pairs, determine whether it is possible to finish all courses (i.e., the prerequisite graph has no cycles) using Kahn's BFS topological sort.",
    example: "2, [[1,0]] -> True | 2, [[1,0],[0,1]] -> False",
    edge_cases: "Disconnected components.",
    complexity: "Time: O(V + E) | Space: O(V + E)",
    intuition: "Kahn's BFS topological sort with in-degrees.",
    solution: `from collections import deque, defaultdict
def can_finish(n: int, prereqs: list[list[int]]) -> bool:
    adj = defaultdict(list); deg = [0] * n
    for c, p in prereqs: adj[p].append(c); deg[c] += 1
    q = deque([i for i in range(n) if deg[i] == 0]); done = 0
    while q:
        u = q.popleft(); done += 1
        for v in adj[u]:
            deg[v] -= 1
            if deg[v] == 0: q.append(v)
    return done == n
print(can_finish(2, [[1,0]]), can_finish(2, [[1,0],[0,1]]))`,
    explanation: "If `done == n`, the graph is a DAG (no cycles)."
  },
  {
    id: "d9-11", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Medium", topic: "Trees (BFS)",
    title: "Binary Tree Level Order Traversal",
    prompt: "Given the root of a binary tree, return its level-order traversal (values grouped level by level from top to bottom) using a `collections.deque` queue.",
    example: "root(3, 9, 20(15,7)) -> [[3], [9, 20], [15, 7]]",
    edge_cases: "Empty tree -> [].",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Process `len(q)` nodes per level inside BFS.",
    solution: `from collections import deque
class Node:
    def __init__(self, v, l=None, r=None): self.v, self.l, self.r = v, l, r
def level_order(root):
    if not root: return []
    q, res = deque([root]), []
    while q:
        lvl = []
        for _ in range(len(q)):
            n = q.popleft(); lvl.append(n.v)
            if n.l: q.append(n.l)
            if n.r: q.append(n.r)
        res.append(lvl)
    return res
print(level_order(Node(3, Node(9), Node(20, Node(15), Node(7)))))`,
    explanation: "Standard BFS level-size loop."
  },
  {
    id: "d9-12", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Medium", topic: "Trees (BST)",
    title: "Validate Binary Search Tree",
    prompt: "Given the root of a binary tree, verify whether it is a valid Binary Search Tree (BST) by propagating valid `(low, high)` bounds down every recursive left and right subtree.",
    example: "Node(2, Node(1), Node(3)) -> True",
    edge_cases: "Right-subtree node smaller than root must fail!",
    complexity: "Time: O(N) | Space: O(H)",
    intuition: "Pass `(low, high)` bounds down recursively.",
    solution: `class Node:
    def __init__(self, v, l=None, r=None): self.v, self.l, self.r = v, l, r
def is_valid_bst(node, lo=float("-inf"), hi=float("inf")) -> bool:
    if not node: return True
    if not (lo < node.v < hi): return False
    return is_valid_bst(node.l, lo, node.v) and is_valid_bst(node.r, node.v, hi)
print(is_valid_bst(Node(2, Node(1), Node(3))))`,
    explanation: "Bounds propagation catches deep BST violations."
  },
  {
    id: "d9-13", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Medium", topic: "Backtracking",
    title: "Generate All Subsets (Power Set)",
    prompt: "Given a list of distinct integers `nums`, return all possible subsets (the power set) using include/exclude backtracking.",
    example: "[1, 2] -> [[], [1], [2], [1, 2]]",
    edge_cases: "Empty list -> [[]].",
    complexity: "Time: O(N * 2^N) | Space: O(N)",
    intuition: "Backtrack choosing or skipping each element.",
    solution: `def subsets(nums: list[int]) -> list[list[int]]:
    res = []
    def dfs(i, path):
        if i == len(nums): res.append(path[:]); return
        dfs(i + 1, path)
        path.append(nums[i]); dfs(i + 1, path); path.pop()
    dfs(0, []); return res
print(subsets([1, 2]))`,
    explanation: "Classic include/exclude backtracking."
  },
  {
    id: "d9-14", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Medium", topic: "Backtracking",
    title: "Generate All Permutations",
    prompt: "Given a list of distinct integers `nums`, generate and return all `N!` possible permutations using in-place swap backtracking.",
    example: "[1, 2, 3] -> 6 permutations",
    edge_cases: "Single element.",
    complexity: "Time: O(N * N!) | Space: O(N)",
    intuition: "Swap element at `i` with every `j >= i` and backtrack.",
    solution: `def permutations(nums: list[int]) -> list[list[int]]:
    res = []
    def bt(i):
        if i == len(nums): res.append(nums[:]); return
        for j in range(i, len(nums)):
            nums[i], nums[j] = nums[j], nums[i]
            bt(i + 1)
            nums[i], nums[j] = nums[j], nums[i]
    bt(0); return res
print(permutations([1, 2, 3]))`,
    explanation: "In-place swap backtracking."
  },
  {
    id: "d9-15", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Medium", topic: "Linked Lists",
    title: "Reverse Linked List & Detect Cycle",
    prompt: "Given the head of a singly linked list, reverse the list iteratively in `O(N)` time and `O(1)` extra space using three pointers (`prev`, `cur`, `nxt`).",
    example: "1->2->3 -> 3->2->1",
    edge_cases: "Empty or 1-node list.",
    complexity: "Time: O(N) | Space: O(1)",
    intuition: "Maintain `prev, cur` and flip `cur.next = prev`.",
    solution: `class LNode:
    def __init__(self, v, nxt=None): self.v, self.next = v, nxt
def reverse_ll(head):
    prev, cur = None, head
    while cur:
        nxt = cur.next; cur.next = prev; prev, cur = cur, nxt
    return prev
h = reverse_ll(LNode(1, LNode(2, LNode(3))))
print(h.v, h.next.v, h.next.next.v)`,
    explanation: "Classic 3-pointer reversal."
  },
  {
    id: "d9-16", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Hard", topic: "AsyncIO Queues",
    title: "Asyncio Producer-Consumer Worker Pool",
    prompt: "Build an asynchronous worker pool using `asyncio.Queue` and multiple `asyncio.create_task()` workers that process queued jobs concurrently and exit cleanly after `await q.join()`.",
    example: "Processes all queued items asynchronously.",
    edge_cases: "Cancel workers after `await q.join()`.",
    complexity: "Time: O(N / workers) | Space: O(N)",
    intuition: "`asyncio.Queue` + `q.join()` + `worker.cancel()`.",
    solution: `import asyncio
async def worker(q, out):
    while True:
        item = await q.get()
        await asyncio.sleep(0.01)
        out.append(item * 10); q.task_done()
async def main():
    q, out = asyncio.Queue(), []
    for i in range(5): await q.put(i)
    tasks = [asyncio.create_task(worker(q, out)) for _ in range(2)]
    await q.join()
    for t in tasks: t.cancel()
    return out
print(asyncio.run(main()))`,
    explanation: "Production async background worker pattern."
  },
  {
    id: "d9-17", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Hard", topic: "Graphs (Dijkstra)",
    title: "Dijkstra's Shortest Path (Weighted Graph)",
    prompt: "Given a weighted directed graph with non-negative edge weights, implement Dijkstra's algorithm using `heapq` to find the shortest path distance from `src` to every reachable node.",
    example: "0->1(4), 0->2(1), 2->1(2) -> dist[1] = 3",
    edge_cases: "Skip stale heap entries `if d > dist[u]: continue`.",
    complexity: "Time: O((V + E) log V) | Space: O(V + E)",
    intuition: "Min-heap of `(dist, node)`.",
    solution: `import heapq
def dijkstra(adj: dict, src: int) -> dict:
    dist = {src: 0}; pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist.get(u, float("inf")): continue
        for v, w in adj.get(u, []):
            if d + w < dist.get(v, float("inf")):
                dist[v] = d + w; heapq.heappush(pq, (d + w, v))
    return dist
print(dijkstra({0: [(1, 4), (2, 1)], 2: [(1, 2)]}, 0))`,
    explanation: "Standard priority-queue shortest path."
  },
  {
    id: "d9-18", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Hard", topic: "Graphs (Union-Find)",
    title: "Disjoint Set (Union-Find with Path Compression)",
    prompt: "Implement a Disjoint Set (`UnionFind`) data structure with `find(x)` (using path compression) and `union(a, b)` (using union by rank) for near-`O(1)` dynamic connectivity queries.",
    example: "Connected components in nearly O(1) amortized.",
    edge_cases: "Already connected returns False.",
    complexity: "Time: O(alpha(N)) | Space: O(N)",
    intuition: "Flatten parent pointers during `find`.",
    solution: `class UnionFind:
    def __init__(self, n: int): self.p, self.r = list(range(n)), [0] * n
    def find(self, x: int) -> int:
        if self.p[x] != x: self.p[x] = self.find(self.p[x])
        return self.p[x]
    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb: return False
        if self.r[ra] < self.r[rb]: ra, rb = rb, ra
        self.p[rb] = ra
        if self.r[ra] == self.r[rb]: self.r[ra] += 1
        return True
uf = UnionFind(4); uf.union(0, 1); uf.union(1, 2)
print(uf.find(0) == uf.find(2), uf.find(0) == uf.find(3))`,
    explanation: "Powers Kruskal's MST and dynamic connectivity."
  },
  {
    id: "d9-19", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Hard", topic: "System Design (Rate Limiter)",
    title: "Sliding Window Rate Limiter Class",
    prompt: "Design a sliding-window `RateLimiter(limit, window_sec)` class using `collections.deque` and `time.monotonic()` that allows at most `limit` requests per `window_sec` for each `user_id`.",
    example: "limit=2 in 1s: 1st->True, 2nd->True, 3rd->False",
    edge_cases: "Evict timestamps older than `now - window_sec`.",
    complexity: "Time: O(1) amortized | Space: O(users * limit)",
    intuition: "Maintain a `deque` of timestamps per user.",
    solution: `import time
from collections import defaultdict, deque
class RateLimiter:
    def __init__(self, limit: int, window_sec: float):
        self.limit, self.win, self.hits = limit, window_sec, defaultdict(deque)
    def allow(self, uid: str) -> bool:
        now = time.monotonic(); q = self.hits[uid]
        while q and q[0] <= now - self.win: q.popleft()
        if len(q) >= self.limit: return False
        q.append(now); return True
rl = RateLimiter(2, 1.0); print(rl.allow("u1"), rl.allow("u1"), rl.allow("u1"))`,
    explanation: "Exact sliding-window API rate limiter."
  },
  {
    id: "d9-20", dayId: "day-9", dayLabel: "Day 9 (96–100)", level: "Hard", topic: "System Design (Trie + Heap)",
    title: "Autocomplete System Returning Top 3 Matches",
    prompt: "Given a dictionary of `{word: frequency}` pairs, implement `AutoComplete.suggest(prefix, k=3)` that returns the top `k` matching words ranked by highest frequency (breaking ties alphabetically).",
    example: "suggest('py') -> ['python', 'pytest', 'pypy']",
    edge_cases: "Ties broken alphabetically.",
    complexity: "Time: O(L + K log K) | Space: O(chars)",
    intuition: "Walk Trie to prefix node, DFS/collect words, sort by `(-freq, word)[:3]`.",
    solution: `class AutoComplete:
    def __init__(self, counts: dict[str, int]): self.counts = counts
    def suggest(self, prefix: str, k: int = 3) -> list[str]:
        matches = [( -f, w) for w, f in self.counts.items() if w.startswith(prefix)]
        matches.sort()
        return [w for _, w in matches[:k]]
ac = AutoComplete({"python": 100, "pytest": 50, "pypy": 20, "java": 80})
print(ac.suggest("py"))`,
    explanation: "Clean prefix-ranking pattern."
  }
);

