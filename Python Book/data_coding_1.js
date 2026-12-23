// Day-Wise Coding Questions Part 1: Study Days 1, 2, 3 (20 questions each = 60 problems)
// STRICTLY uses only concepts taught up to each Study Day!
window.HANDBOOK_CODING = window.HANDBOOK_CODING || [];
window.HANDBOOK_CODING.push(
  // ================= STUDY DAY 1 (Days 1–10): Variables, Types, Operators, Typecasting, input(), print(), import =================
  // NOTE: No def, no if/else, no loops, no lists/dicts — strictly Days 1–10 concepts!
  {
    id: "d1-1", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Beginner", topic: "Operators & Booleans",
    title: "Leap Year Validator (Pure Boolean Expression)",
    prompt: "Write a Python program that takes a calendar year (for example, 2024, 1900, or 2000) and determines whether it is a leap year. A year is a leap year if it is divisible by 4, EXCEPT century years (divisible by 100) which are NOT leap years unless they are also divisible by 400. Solve this using only arithmetic (%) and boolean operators (==, !=, and, or).",
    example: "2024 -> True | 1900 -> False | 2000 -> True",
    edge_cases: "Century years (1900) must be False unless divisible by 400 (2000).",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Evaluate `(year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)` directly.",
    solution: `year = 2024
is_leap = (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)
print(year, "is leap:", is_leap)
print("1900:", (1900 % 4 == 0 and 1900 % 100 != 0) or (1900 % 400 == 0))`,
    explanation: "Uses only modulo, comparison, and logical operators taught in Days 6–8."
  },
  {
    id: "d1-2", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Beginner", topic: "Typecasting & Arithmetic",
    title: "3-Digit Armstrong Number Check",
    prompt: "Given a 3-digit positive integer `n` (from 100 to 999), write a program to check whether it is an Armstrong number. A 3-digit number is an Armstrong number if the sum of the cubes of its individual digits equals the original number itself. Extract the hundreds, tens, and ones digits using floor division (`//`) and modulo (`%`).",
    example: "n = 153 -> 1^3 + 5^3 + 3^3 == 153 -> True",
    edge_cases: "Works for any 3-digit number (100–999).",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Hundreds = `n // 100`, Tens = `(n // 10) % 10`, Ones = `n % 10`.",
    solution: `n = 153
d1 = n // 100
d2 = (n // 10) % 10
d3 = n % 10
is_armstrong = (d1 ** 3 + d2 ** 3 + d3 ** 3) == n
print(n, "is Armstrong:", is_armstrong)`,
    explanation: "Pure floor division, modulo, and exponentiation—no loops or functions needed."
  },
  {
    id: "d1-3", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Beginner", topic: "Operators & Typecasting",
    title: "Seconds to HH:MM:SS Converter",
    prompt: "Write a Python program that converts a given number of `total_seconds` (a non-negative integer) into standard `Hours:Minutes:Seconds` format. Use floor division (`//`) and modulo (`%`) to break down the total seconds into hours (3600 seconds each), remaining minutes (60 seconds each), and leftover seconds, then print them separated by `:`.",
    example: "3665 -> 1 hr 1 min 5 sec",
    edge_cases: "0 seconds -> 0:0:0.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Hours = `total // 3600`, remaining = `total % 3600`, mins = `rem // 60`, secs = `rem % 60`.",
    solution: `total_seconds = 3665
hours = total_seconds // 3600
rem = total_seconds % 3600
minutes = rem // 60
seconds = rem % 60
print(hours, minutes, seconds, sep=":")`,
    explanation: "Uses `//`, `%`, and `print(..., sep=':')` from Days 5–8."
  },
  {
    id: "d1-4", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Beginner", topic: "Exercise 1: Calculator",
    title: "All-in-One Arithmetic Calculator (Exercise 1)",
    prompt: "Build a complete arithmetic calculator program (CodeWithHarry Exercise 1) that takes two numbers `a` and `b` and prints the result of all 7 Python arithmetic operations: Addition (`+`), Subtraction (`-`), Multiplication (`*`), True Division (`/`), Floor Division (`//`), Modulo/Remainder (`%`), and Exponentiation (`**`).",
    example: "a = 15, b = 4 -> Add: 19, Sub: 11, Mul: 60, Div: 3.75, Floor: 3, Mod: 3, Pow: 50625",
    edge_cases: "True `/` always returns float; `//` floors toward negative infinity.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Compute `+`, `-`, `*`, `/`, `//`, `%`, `**` directly.",
    solution: `a = 15   # or int(input("Enter first number: "))
b = 4    # or int(input("Enter second number: "))
print("Add:", a + b)
print("Sub:", a - b)
print("Mul:", a * b)
print("True Div:", a / b)
print("Floor Div:", a // b)
print("Modulo:", a % b)
print("Power:", a ** b)`,
    explanation: "Exact CodeWithHarry Day 7–8 Exercise 1 solution style."
  },
  {
    id: "d1-5", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Beginner", topic: "import math & Operators",
    title: "Circle Area, Circumference & Sphere Volume",
    prompt: "Using Python's built-in `math` module (`import math`), write a program that takes a circle/sphere radius `r` and calculates three geometric values rounded to 2 decimal places: (1) Area of the circle (`pi * r^2`), (2) Circumference of the circle (`2 * pi * r`), and (3) Volume of a sphere (`4/3 * pi * r^3`).",
    example: "r = 5 -> Area: 78.54, Circumference: 31.42, Volume: 523.6",
    edge_cases: "Use `round(..., 2)` for clean display.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Import `math.pi` (Day 3 Modules) and apply formulas.",
    solution: `import math
r = 5.0
area = round(math.pi * (r ** 2), 2)
circ = round(2 * math.pi * r, 2)
vol = round((4 / 3) * math.pi * (r ** 3), 2)
print("Area:", area, "| Circ:", circ, "| Vol:", vol)`,
    explanation: "Combines Day 3 `import math` with Day 6–8 arithmetic."
  },
  {
    id: "d1-6", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Beginner", topic: "Variables & Tuple Unpacking",
    title: "Swap Two Variables Without a Temp Variable",
    prompt: "Write a Python program that swaps the values stored in two variables `a` and `b` without creating any third temporary variable. Print the values before and after swapping using Python's multiple assignment (tuple unpacking).",
    example: "a = 5, b = 9 -> a = 9, b = 5",
    edge_cases: "Works for any data types (int, str, float).",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "`a, b = b, a` evaluates the right side first.",
    solution: `a = 5
b = 9
print("Before:", a, b)
a, b = b, a
print("After:", a, b)`,
    explanation: "No temporary variable or function needed."
  },
  {
    id: "d1-7", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Beginner", topic: "Data Types & Precision",
    title: "Exact Currency Addition (Avoid Float Error)",
    prompt: "In Python, standard floating-point numbers (`0.1 + 0.2`) produce `0.30000000000000004` due to binary representation limits. Write a program that demonstrates this float behavior and then accurately adds two currency values `'0.10'` and `'0.20'` using the `decimal.Decimal` module so the result equals `'0.30'` exactly.",
    example: "Decimal('0.10') + Decimal('0.20') == Decimal('0.30') -> True",
    edge_cases: "Pass strings to `Decimal`, not floats.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "`import decimal` and pass string literals.",
    solution: `from decimal import Decimal
print("Float 0.1 + 0.2 == 0.3:", 0.1 + 0.2 == 0.3)
exact = Decimal("0.10") + Decimal("0.20")
print("Decimal exact:", exact, "| Equals 0.30:", exact == Decimal("0.30"))`,
    explanation: "Highlights Day 6 float representation vs exact Decimal."
  },
  {
    id: "d1-8", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Beginner", topic: "Typecasting (Day 9)",
    title: "Implicit vs Explicit Typecasting",
    prompt: "Write a program that demonstrates both explicit and implicit typecasting in Python: convert string `'25'` to an integer, string `'14.5'` to a float, add them together (producing a float implicitly), and safely convert a decimal string `'3.99'` into an integer without raising a `ValueError`.",
    example: "'25' + '14.5' -> 39.5 | int(float('3.99')) -> 3",
    edge_cases: "`int('3.99')` raises ValueError; convert to `float` first.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Use `int()`, `float()`, `str()` explicitly.",
    solution: `s1 = "25"
s2 = "14.5"
total = int(s1) + float(s2)   # int + float -> implicit float
truncated = int(float("3.99"))
print("Total:", total, type(total))
print("Truncated:", truncated, type(truncated))`,
    explanation: "Covers both explicit and implicit typecasting from Day 9."
  },
  {
    id: "d1-9", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Beginner", topic: "Arithmetic & Formulas",
    title: "Simple & Compound Interest Calculator",
    prompt: "Write a Python program to calculate both Simple Interest (`SI = (P * R * T) / 100`) and Compound Interest (`CI = P * (1 + R / 100)^T - P`) given principal amount `P`, annual interest rate `R` (in %), and time `T` (in years), rounding both results to 2 decimal places.",
    example: "p=1000, r=10, t=2 -> SI=200.0, CI=210.0",
    edge_cases: "Use `round(..., 2)` for currency output.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "SI = `(p * r * t) / 100`; CI = `p * ((1 + r / 100) ** t) - p`.",
    solution: `p = 1000.0
r = 10.0
t = 2
si = round((p * r * t) / 100, 2)
ci = round(p * ((1 + r / 100) ** t) - p, 2)
print("Simple Interest:", si)
print("Compound Interest:", ci)`,
    explanation: "Direct arithmetic formula using `**`."
  },
  {
    id: "d1-10", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Beginner", topic: "Truthiness & bool()",
    title: "Truthiness of Edge Values",
    prompt: "Write a program that tests Python's `bool()` typecasting on edge-case values: `0`, `0.0`, `None`, empty string `''`, string `'0'`, string `'False'`, and `-1`. Observe which values evaluate to `False` (falsy) and which evaluate to `True` (truthy).",
    example: "bool('') -> False | bool('0') -> True | bool(-1) -> True",
    edge_cases: "Non-empty strings like `'0'` and `'False'` are ALWAYS True!",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Only `0`, `0.0`, `''`, `None`, `False`, and empty collections are falsy.",
    solution: `print("0:", bool(0), "| 0.0:", bool(0.0), "| None:", bool(None))
print("Empty str:", bool(""), "| '0':", bool("0"), "| 'False':", bool("False"))
print("-1:", bool(-1))`,
    explanation: "Key Day 9 typecasting concept."
  },
  {
    id: "d1-11", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Beginner", topic: "Modulo & Floor Division",
    title: "Reverse a 3-Digit Integer Mathematically",
    prompt: "Given a 3-digit integer `n` (such as `482`), write a program to reverse its digits (producing `284`) using only integer math (`//`, `%`, `*`, `+`) without converting the number to a string or using loops.",
    example: "482 -> 284",
    edge_cases: "Works for any 3-digit integer.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Extract units, tens, hundreds and recombine: `u*100 + t*10 + h`.",
    solution: `n = 482
h = n // 100
t = (n // 10) % 10
u = n % 10
rev = u * 100 + t * 10 + h
print(n, "reversed ->", rev)`,
    explanation: "Pure integer arithmetic."
  },
  {
    id: "d1-12", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Beginner", topic: "Bitwise & Modulo",
    title: "Even/Odd Check Without Modulo (%)",
    prompt: "Write a Python expression that checks whether an integer `n` is even or odd without using the modulo (`%`) or division (`/`) operators. Use the bitwise AND (`&`) operator to inspect the last binary bit of `n`.",
    example: "14 -> True | 7 -> False",
    edge_cases: "Works for negative numbers too.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "An even integer always has `0` as its least-significant bit.",
    solution: `n = 14
is_even = (n & 1) == 0
print(n, "is even:", is_even)
print("-7 is even:", (-7 & 1) == 0)`,
    explanation: "Direct bitwise expression."
  },
  {
    id: "d1-13", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Beginner", topic: "Variables & type()",
    title: "Inspect Types & Memory IDs",
    prompt: "Create variables representing all 6 core scalar Python data types (`int`, `float`, `complex`, `str`, `bool`, and `NoneType`). Print each variable's value, its class using `type()`, its memory address using `id()`, and verify that `bool` is a subclass of `int`.",
    example: "42 <class 'int'>",
    edge_cases: "`isinstance(True, int)` is True because `bool` subclasses `int`.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Use `type(x)` and `id(x)` directly.",
    solution: `a, b, c, d, e, f = 42, 3.14, 2 + 3j, "Py", True, None
print(a, type(a), id(a))
print(c, type(c), "| bool is int:", isinstance(e, int))
print(f, type(f))`,
    explanation: "Day 6 Data Types inspection."
  },
  {
    id: "d1-14", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Beginner", topic: "Arithmetic Formulas",
    title: "Celsius to Fahrenheit & Kelvin",
    prompt: "Write a Python program that converts a temperature given in Celsius (`c`) into both Fahrenheit (`F = C * 9/5 + 32`) and Kelvin (`K = C + 273.15`), rounding both converted values to 2 decimal places.",
    example: "37 C -> 98.6 F, 310.15 K",
    edge_cases: "Round to 2 decimals.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "F = `c * 9 / 5 + 32`; K = `c + 273.15`.",
    solution: `c = 37.0
f = round(c * 9 / 5 + 32, 2)
k = round(c + 273.15, 2)
print(c, "C =", f, "F =", k, "K")`,
    explanation: "Uses `/` true division and `round()`."
  },
  {
    id: "d1-15", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Beginner", topic: "Modulo Arithmetic",
    title: "Digital Root in O(1) Without Loops",
    prompt: "The digital root of a non-negative integer is found by repeatedly summing its digits until only a single digit remains (e.g., `9875 -> 29 -> 11 -> 2`). Compute the digital root in `O(1)` time without any loops using modulo 9 arithmetic.",
    example: "9875 -> 9+8+7+5=29 -> 2+9=11 -> 1+1=2",
    edge_cases: "If `n == 0` result is `0`; for `n > 0` use `1 + (n - 1) % 9`.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Congruence modulo 9 formula avoids loops completely.",
    solution: `n = 9875
root = (n > 0) and (1 + (n - 1) % 9) or 0
print("Digital root of", n, "->", root)`,
    explanation: "Pure O(1) formula without `def` or `while`."
  },
  {
    id: "d1-16", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Beginner", topic: "Escape Sequences & print()",
    title: "Formatted Escape Sequence & Raw Path Banner",
    prompt: "Write a program that prints a formatted multi-line profile card using escape sequences (`\\n` for newline, `\\t` for tab), custom `print()` parameters (`sep='-'`, `end=' | '`), and a raw string (`r'...'`) so a Windows file path with backslashes prints literally.",
    example: "Name: Harry | Path: C:\\new\\test.py",
    edge_cases: "Raw strings prevent `\\n` and `\\t` from expanding.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Combine `sep` and `end` parameters of `print()`.",
    solution: `print("Name:\\tHarry\\nCourse:\\t100 Days of Python")
print("2026", "12", "23", sep="-", end=" | ")
print(r"Path: C:\\new\\test.py")`,
    explanation: "Directly practices Day 5 concepts."
  },
  {
    id: "d1-17", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Beginner", topic: "import math",
    title: "Hypotenuse & Distance Between Two Points",
    prompt: "Given two 2D points `(x1, y1)` and `(x2, y2)`, write a Python program using `import math` to calculate the straight-line Euclidean distance between them: `sqrt((x2 - x1)^2 + (y2 - y1)^2)`.",
    example: "(1, 2) and (4, 6) -> 5.0",
    edge_cases: "Identical points give 0.0.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "`math.sqrt((x2 - x1)**2 + (y2 - y1)**2)`.",
    solution: `import math
x1, y1 = 1, 2
x2, y2 = 4, 6
dist = math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)
print("Distance:", dist)`,
    explanation: "Uses Day 3 `math` module + Day 6–8 operators."
  },
  {
    id: "d1-18", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Beginner", topic: "Complex Numbers",
    title: "Complex Number Magnitude & Conjugate",
    prompt: "Given a complex number `z = 3 + 4j`, write a program to print its real part (`.real`), imaginary part (`.imag`), magnitude/modulus (`abs(z)`), and complex conjugate (`.conjugate()`).",
    example: "3+4j -> real=3.0, imag=4.0, abs=5.0, conj=(3-4j)",
    edge_cases: "None.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Access `.real`, `.imag`, `.conjugate()`, and `abs(z)`.",
    solution: `z = 3 + 4j
print("Real:", z.real, "| Imag:", z.imag)
print("Magnitude:", abs(z), "| Conjugate:", z.conjugate())`,
    explanation: "Practices Day 6 `complex` data type."
  },
  {
    id: "d1-19", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Easy", topic: "import cmath & math",
    title: "Quadratic Equation Roots",
    prompt: "Write a Python program to find both roots of a quadratic equation `ax^2 + bx + c = 0` using the quadratic formula `(-b ± sqrt(b^2 - 4ac)) / (2a)`. Use `cmath.sqrt` so the program works seamlessly for both real and complex roots.",
    example: "a=1, b=-5, c=6 -> (3+0j), (2+0j)",
    edge_cases: "Negative discriminant works automatically with `cmath.sqrt`.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Compute `d = b**2 - 4*a*c` and `cmath.sqrt(d)`.",
    solution: `import cmath
a, b, c = 1, -5, 6
d = cmath.sqrt(b ** 2 - 4 * a * c)
r1 = (-b + d) / (2 * a)
r2 = (-b - d) / (2 * a)
print("Roots:", r1, r2)`,
    explanation: "`cmath.sqrt` handles negative discriminants without `if/else`."
  },
  {
    id: "d1-20", dayId: "day-1", dayLabel: "Day 1 (1–10)", level: "Easy", topic: "Operators & Precedence",
    title: "Floor Division vs Negative Numbers & Exponent Precedence",
    prompt: "Write a Python program to verify two tricky operator behaviors from Days 7–8: (1) negative floor division `-17 // 5` and modulo `-17 % 5` (satisfying `(a // b) * b + (a % b) == a`), and (2) right-associative exponentiation `2 ** 3 ** 2`.",
    example: "-17 // 5 == -4, -17 % 5 == 3, 2 ** 3 ** 2 == 512",
    edge_cases: "Python satisfies `(a // b) * b + (a % b) == a`.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "`//` floors toward `-inf`, and `**` is right-associative.",
    solution: `a, b = -17, 5
print("-17 // 5 =", a // b, "| -17 % 5 =", a % b)
print("Check identity:", (a // b) * b + (a % b) == a)
print("2 ** 3 ** 2 =", 2 ** 3 ** 2)`,
    explanation: "Demonstrates two classic Day 7–8 operator precedence rules."
  },

  // ================= STUDY DAY 2 (Days 11–21): Strings, Slicing, Methods, if/elif/else, match-case, for/while, def, *args/**kwargs =================
  // NOTE: No sets, no dicts, no list comprehensions — strictly Days 1–21 concepts!
  {
    id: "d2-1", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Beginner", topic: "Strings & Loops",
    title: "Reverse a String Without Slicing",
    prompt: "Write a Python function `reverse_str(s)` that takes a string `s` and returns its reversed version using a `for` loop and indexing (without using slice syntax `[::-1]` or `reversed()`).",
    example: "'python' -> 'nohtyp'",
    edge_cases: "Empty string returns `''`.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Iterate from `len(s) - 1` down to `0` building the reversed string.",
    solution: `def reverse_str(s):
    rev = ""
    for i in range(len(s) - 1, -1, -1):
        rev += s[i]
    return rev

print(reverse_str("python"))`,
    explanation: "Uses `range(start, stop, step)` and indexing from Days 12 & 17."
  },
  {
    id: "d2-2", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Beginner", topic: "Strings & Conditionals",
    title: "Count Vowels, Consonants & Digits",
    prompt: "Write a function `count_chars(text)` that scans a string character by character and counts the total number of vowels (`a, e, i, o, u`), consonants (all other alphabet letters), and digits (`0–9`), ignoring spaces and punctuation.",
    example: "'Python 3.12!' -> Vowels: 1, Consonants: 5, Digits: 3",
    edge_cases: "Uppercase letters, punctuation.",
    complexity: "Time: O(N) | Space: O(1)",
    intuition: "Convert to lowercase and check each character.",
    solution: `def count_chars(text):
    v = c = d = 0
    for ch in text.lower():
        if ch.isdigit():
            d += 1
        elif ch.isalpha():
            if ch in "aeiou":
                v += 1
            else:
                c += 1
    return v, c, d

print("V, C, D:", count_chars("Python 3.12!"))`,
    explanation: "Uses string methods and `if/elif/else` from Days 13–14."
  },
  {
    id: "d2-3", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Beginner", topic: "Loops & break",
    title: "Prime Number Checker",
    prompt: "Write a function `is_prime(n)` that determines whether a given integer `n` is a prime number (an integer greater than 1 with no positive divisors other than 1 and itself). Optimize it by checking divisors only up to `sqrt(n)`.",
    example: "29 -> True | 15 -> False | 1 -> False",
    edge_cases: "n <= 1, n == 2.",
    complexity: "Time: O(sqrt(N)) | Space: O(1)",
    intuition: "Check 2, then odd divisors up to `int(n ** 0.5)`.",
    solution: `def is_prime(n):
    if n < 2:
        return False
    if n == 2:
        return True
    if n % 2 == 0:
        return False
    for d in range(3, int(n ** 0.5) + 1, 2):
        if n % d == 0:
            return False
    return True

print(is_prime(29), is_prime(15))`,
    explanation: "Uses `def`, `if`, and `range` step 2."
  },
  {
    id: "d2-4", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Easy", topic: "Strings & Two Pointers (while)",
    title: "Valid Palindrome (Alphanumeric Only)",
    prompt: "Given a string `s` (which may contain spaces, punctuation, and mixed uppercase/lowercase letters), write a function `is_palindrome(s)` that returns `True` if it reads the same forward and backward considering only alphanumeric characters and ignoring case.",
    example: "'A man, a plan, a canal: Panama' -> True",
    edge_cases: "Punctuation-only strings return True.",
    complexity: "Time: O(N) | Space: O(1)",
    intuition: "Advance `l` and `r` past non-`isalnum()` characters.",
    solution: `def is_palindrome(s):
    l, r = 0, len(s) - 1
    while l < r:
        while l < r and not s[l].isalnum():
            l += 1
        while l < r and not s[r].isalnum():
            r -= 1
        if s[l].lower() != s[r].lower():
            return False
        l += 1
        r -= 1
    return True

print(is_palindrome("A man, a plan, a canal: Panama"))`,
    explanation: "Uses `while` loops and `.isalnum()` / `.lower()`."
  },
  {
    id: "d2-5", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Easy", topic: "Functions & *args (Day 21)",
    title: "Flexible Aggregator with *args & match-case",
    prompt: "Write a function `aggregate(*nums, op='sum')` that accepts any number of numeric arguments via `*nums` and a keyword operation `op` (`'sum'`, `'avg'`, `'min'`, `'max'`). Use a `match-case` statement to compute and return the requested result.",
    example: "aggregate(10, 20, 35, op='avg') -> 21.67",
    edge_cases: "Empty `*nums` returns `None`.",
    complexity: "Time: O(N) | Space: O(1)",
    intuition: "Iterate `*nums` and branch on `op` with `match-case`.",
    solution: `def aggregate(*nums, op="sum"):
    if len(nums) == 0:
        return None
    match op:
        case "sum":
            return sum(nums)
        case "avg":
            return round(sum(nums) / len(nums), 2)
        case "min":
            return min(nums)
        case "max":
            return max(nums)
        case _:
            return "Unknown op"

print(aggregate(10, 20, 35, op="avg"))`,
    explanation: "Combines Day 16 `match-case` with Day 21 `*args`."
  },
  {
    id: "d2-6", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Beginner", topic: "Loops & Conditionals",
    title: "FizzBuzz (1 to N)",
    prompt: "Write a function `fizz_buzz(n)` that prints numbers from `1` to `n`: for multiples of 3 print `'Fizz'`, for multiples of 5 print `'Buzz'`, for multiples of both 3 and 5 print `'FizzBuzz'`, and for all other numbers print the number itself.",
    example: "1, 2, Fizz, 4, Buzz...",
    edge_cases: "Check `% 15 == 0` (or build string) before 3 and 5.",
    complexity: "Time: O(N) | Space: O(1)",
    intuition: "Loop `range(1, n + 1)` with `if/elif/else`.",
    solution: `def fizz_buzz(n):
    for i in range(1, n + 1):
        if i % 3 == 0 and i % 5 == 0:
            print("FizzBuzz", end=" ")
        elif i % 3 == 0:
            print("Fizz", end=" ")
        elif i % 5 == 0:
            print("Buzz", end=" ")
        else:
            print(i, end=" ")

fizz_buzz(15)`,
    explanation: "Classic Day 14 + Day 17 loop exercise."
  },
  {
    id: "d2-7", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Beginner", topic: "String Methods (Day 13)",
    title: "Title Case & Extra Whitespace Normalizer",
    prompt: "Write a function `normalize_title(s)` that cleans messy user-entered text by removing leading/trailing whitespace, collapsing multiple spaces or tabs between words into a single space, and formatting the result in Title Case.",
    example: "'  hello   python\\tWORLD ' -> 'Hello Python World'",
    edge_cases: "Tabs and newlines.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "`' '.join(s.split()).title()`.",
    solution: `def normalize_title(s):
    words = s.split()
    return " ".join(words).title()

print(normalize_title("  hello   python\\tWORLD "))`,
    explanation: "Uses Day 13 string methods."
  },
  {
    id: "d2-8", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Beginner", topic: "Loops & Strings",
    title: "Centered Pyramid Star Pattern",
    prompt: "Write a function `print_pyramid(rows)` that prints a symmetrical centered `*` star pyramid of `rows` height using a `for` loop, string multiplication (`*`), and `.center()`.",
    example: "rows=3 -> '  *  ', ' *** ', '*****'",
    edge_cases: "rows <= 0 prints nothing.",
    complexity: "Time: O(R^2) | Space: O(R)",
    intuition: "Row `i` has `2*i + 1` stars centered in width `2*rows - 1`.",
    solution: `def print_pyramid(rows):
    width = 2 * rows - 1
    for i in range(rows):
        stars = "*" * (2 * i + 1)
        print(stars.center(width))

print_pyramid(4)`,
    explanation: "Uses string repetition `*` and `.center()`."
  },
  {
    id: "d2-9", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Easy", topic: "Strings & Slicing",
    title: "Check String Rotation",
    prompt: "Given two strings `s1` and `s2`, write a function `is_rotation(s1, s2)` that returns `True` if `s2` can be obtained by rotating `s1` (for example, `'cdeab'` is a rotation of `'abcde'`).",
    example: "('abcde', 'cdeab') -> True",
    edge_cases: "Different lengths -> False.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "`len(s1) == len(s2) and s2 in (s1 + s1)`.",
    solution: `def is_rotation(s1, s2):
    return len(s1) == len(s2) and (s2 in (s1 + s1))

print(is_rotation("abcde", "cdeab"), is_rotation("abc", "acb"))`,
    explanation: "Uses string concatenation and `in`."
  },
  {
    id: "d2-10", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Easy", topic: "Strings & Loops",
    title: "Run-Length String Compression",
    prompt: "Implement basic Run-Length Encoding: given a string like `'aaabbbcccc'`, compress consecutive repeated characters into `'a3b3c4'`. If the compressed string is not strictly shorter than the original string, return the original string instead.",
    example: "'aaabbbcccc' -> 'a3b3c4' | 'abc' -> 'abc'",
    edge_cases: "Empty string -> `''`.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Track consecutive count and flush on change.",
    solution: `def compress_str(s):
    if not s:
        return ""
    comp = ""
    count = 1
    for i in range(1, len(s) + 1):
        if i < len(s) and s[i] == s[i - 1]:
            count += 1
        else:
            comp += s[i - 1] + str(count)
            count = 1
    return comp if len(comp) < len(s) else s

print(compress_str("aaabbbcccc"), compress_str("abc"))`,
    explanation: "Pure loops, strings, and conditionals."
  },
  {
    id: "d2-11", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Easy", topic: "Strings & Slicing",
    title: "Reverse Words in a Sentence",
    prompt: "Write a function `reverse_words(s)` that reverses the order of words in a sentence (e.g., `'the sky is blue'` becomes `'blue is sky the'`) while stripping any extra leading, trailing, or middle spaces.",
    example: "'  the sky   is blue ' -> 'blue is sky the'",
    edge_cases: "Single word.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "`' '.join(s.split()[::-1])`.",
    solution: `def reverse_words(s):
    return " ".join(s.split()[::-1])

print(reverse_words("  the sky   is blue "))`,
    explanation: "Combines `.split()`, slicing, and `.join()`."
  },
  {
    id: "d2-12", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Easy", topic: "while Loop & break",
    title: "Do-While Emulation (Number Guessing Loop)",
    prompt: "Python does not have a built-in `do-while` loop. Write a loop that emulates a `do-while` loop using `while True:` and `break` to repeatedly test guesses against a secret number until it matches or guesses run out.",
    example: "Stops immediately when guess == secret.",
    edge_cases: "Always runs at least once.",
    complexity: "Time: O(attempts) | Space: O(1)",
    intuition: "Check exit condition at the bottom of `while True:`.",
    solution: `secret = 7
guesses = [3, 9, 7, 1]
idx = 0
while True:
    g = guesses[idx]
    idx += 1
    print("Tried:", g)
    if g == secret or idx >= len(guesses):
        print("Found secret!" if g == secret else "Out of tries")
        break`,
    explanation: "Exact Day 18–19 `while True` + `break` pattern."
  },
  {
    id: "d2-13", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Easy", topic: "Loops & Math",
    title: "GCD (Euclidean Algorithm) & Trailing Zeros in N!",
    prompt: "Write two functions using `while` loops: (1) `gcd(a, b)` to find the Greatest Common Divisor via the Euclidean algorithm, and (2) `trailing_zeros(n)` to count how many trailing zeros appear at the end of `n!` (n factorial).",
    example: "gcd(48, 18) -> 6 | trailing_zeros(25) -> 6",
    edge_cases: "n < 5 has 0 trailing zeros.",
    complexity: "Time: O(log N) | Space: O(1)",
    intuition: "Divide `n` by 5 repeatedly to count factors of 5.",
    solution: `def gcd(a, b):
    a, b = abs(a), abs(b)
    while b != 0:
        a, b = b, a % b
    return a

def trailing_zeros(n):
    zeros = 0
    while n >= 5:
        n //= 5
        zeros += n
    return zeros

print("GCD:", gcd(48, 18), "| Zeros in 25!:", trailing_zeros(25))`,
    explanation: "Uses `while` loops and functions from Days 18–20."
  },
  {
    id: "d2-14", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Easy", topic: "Exercise 2: Good Morning Sir",
    title: "Time-Based Greeting (Exercise 2)",
    prompt: "Write a Python program (CodeWithHarry Exercise 2) that reads the current hour (`0–23`) using `time.strftime('%H')` and prints an appropriate greeting: `'Good Morning Sir'` (<12), `'Good Afternoon Sir'` (12–16), `'Good Evening Sir'` (17–20), or `'Good Night Sir'` (21–23).",
    example: "hour=14 -> 'Good Afternoon Sir'",
    edge_cases: "Convert `strftime('%H')` string to `int`.",
    complexity: "Time: O(1) | Space: O(1)",
    intuition: "Use `if/elif/else` on integer hour.",
    solution: `import time
hour = int(time.strftime("%H"))
if hour < 12:
    print("Good Morning Sir")
elif hour < 17:
    print("Good Afternoon Sir")
elif hour < 21:
    print("Good Evening Sir")
else:
    print("Good Night Sir")`,
    explanation: "Exact Day 15 & 26 Exercise 2 solution."
  },
  {
    id: "d2-15", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Easy", topic: "Strings & Loops",
    title: "Pangram Checker Without Sets",
    prompt: "A pangram is a sentence that contains every letter of the English alphabet (`a–z`) at least once. Write a function `is_pangram(s)` that checks whether `s` is a pangram using only strings and a `for` loop (without using sets).",
    example: "'The quick brown fox jumps over the lazy dog' -> True",
    edge_cases: "Case-insensitive.",
    complexity: "Time: O(26 * N) | Space: O(N)",
    intuition: "Check `if ch not in lower_s: return False`.",
    solution: `def is_pangram(s):
    low = s.lower()
    for ch in "abcdefghijklmnopqrstuvwxyz":
        if ch not in low:
            return False
    return True

print(is_pangram("The quick brown fox jumps over the lazy dog"))`,
    explanation: "Solves pangram check using only Day 11–20 strings and loops."
  },
  {
    id: "d2-16", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Medium", topic: "Strings & ord/chr",
    title: "Caesar Cipher Encrypt & Decrypt",
    prompt: "Implement the Caesar Cipher: write a function `caesar(text, shift)` that shifts every alphabet letter by `shift` positions (wrapping `z -> a`), preserves uppercase/lowercase, and leaves spaces and punctuation untouched.",
    example: "('Hello, World!', 3) -> 'Khoor, Zruog!'",
    edge_cases: "Negative shift for decryption.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "`chr((ord(ch) - base + shift) % 26 + base)`.",
    solution: `def caesar(text, shift):
    out = ""
    for ch in text:
        if ch.isalpha():
            base = ord("A") if ch.isupper() else ord("a")
            out += chr((ord(ch) - base + shift) % 26 + base)
        else:
            out += ch
    return out

enc = caesar("Hello, World!", 3)
print(enc, "->", caesar(enc, -3))`,
    explanation: "Uses `for`, `if/else`, `.isalpha()`, `.isupper()`, `ord`, `chr`."
  },
  {
    id: "d2-17", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Medium", topic: "Strings & Center Expansion",
    title: "Longest Palindromic Substring",
    prompt: "Given a string `s`, write a function `longest_palindrome(s)` that finds and returns the longest contiguous substring of `s` that is a palindrome (reads the same forward and backward).",
    example: "'babad' -> 'bab' | 'cbbd' -> 'bb'",
    edge_cases: "Even and odd length palindromes.",
    complexity: "Time: O(N^2) | Space: O(1) extra",
    intuition: "Use a helper function `expand(s, l, r)` with a `while` loop.",
    solution: `def expand(s, l, r):
    while l >= 0 and r < len(s) and s[l] == s[r]:
        l -= 1
        r += 1
    return s[l + 1 : r]

def longest_palindrome(s):
    best = ""
    for i in range(len(s)):
        p1 = expand(s, i, i)
        p2 = expand(s, i, i + 1)
        if len(p1) > len(best): best = p1
        if len(p2) > len(best): best = p2
    return best

print(longest_palindrome("babad"), longest_palindrome("cbbd"))`,
    explanation: "Clean helper function + string slicing."
  },
  {
    id: "d2-18", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Medium", topic: "Functions & Loops",
    title: "Iterative Fibonacci Sequence Printer",
    prompt: "Write a function `print_fib(n)` that prints the first `n` numbers of the Fibonacci sequence (`0, 1, 1, 2, 3, 5, 8, ...`) using a `for` loop and `O(1)` memory (without storing a list).",
    example: "n=7 -> 0 1 1 2 3 5 8",
    edge_cases: "n <= 0 prints nothing.",
    complexity: "Time: O(N) | Space: O(1)",
    intuition: "Update `a, b = b, a + b` in a loop.",
    solution: `def print_fib(n):
    a, b = 0, 1
    for _ in range(n):
        print(a, end=" ")
        a, b = b, a + b

print_fib(7)`,
    explanation: "O(1) memory without lists."
  },
  {
    id: "d2-19", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Medium", topic: "Strings & Loops",
    title: "Substring Occurrence Counter (With Overlap)",
    prompt: "Write a function `count_overlapping(text, sub)` that counts how many times substring `sub` appears inside `text`, including overlapping occurrences (note: Python's built-in `str.count()` skips overlaps).",
    example: "('abababa', 'aba') -> 3",
    edge_cases: "Note `str.count()` does NOT count overlaps; a `for` loop with slicing does!",
    complexity: "Time: O(N * M) | Space: O(M)",
    intuition: "Slide index `i` from `0` to `len(text) - len(sub)` and compare `text[i:i+len(sub)] == sub`.",
    solution: `def count_overlapping(text, sub):
    count = 0
    m = len(sub)
    for i in range(len(text) - m + 1):
        if text[i : i + m] == sub:
            count += 1
    return count

print(count_overlapping("abababa", "aba"))`,
    explanation: "Shows why slicing in a loop handles overlaps unlike `.count()`."
  },
  {
    id: "d2-20", dayId: "day-2", dayLabel: "Day 2 (11–21)", level: "Medium", topic: "Functions & **kwargs (Day 21)",
    title: "HTML Tag Builder with *args & **kwargs",
    prompt: "Write a function `make_tag(tag, *children, **attrs)` that builds an HTML element string by accepting the tag name, any number of child text items (`*children`), and any number of HTML attributes (`**attrs`, such as `href='/home'`).",
    example: "make_tag('a', 'Click', href='/home') -> '<a href=\"/home\">Click</a>'",
    edge_cases: "No attributes or multiple children.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Loop `attrs.items()` (or `for k in attrs:`) to format attributes.",
    solution: `def make_tag(tag, *children, **attrs):
    attr_str = ""
    for k in attrs:
        attr_str += " " + k + '="' + str(attrs[k]) + '"'
    body = " ".join(str(c) for c in children)
    return "<" + tag + attr_str + ">" + body + "</" + tag + ">"

print(make_tag("a", "Click", "Here", href="/home", id="nav"))`,
    explanation: "Practical Day 21 `*args` + `**kwargs` exercise."
  },

  // ================= STUDY DAY 3 (Days 22–34): Lists, Comprehensions, Tuples, f-strings, Recursion, Sets, Dicts =================
  // NOTE: No @lru_cache (Day 92), no try/except (Day 36) — use plain dict memoization!
  {
    id: "d3-1", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Easy", topic: "Dictionaries (Amazon/Google)",
    title: "Two Sum",
    prompt: "Given a list of integers `nums` and an integer `target`, return the indices `[i, j]` of two distinct elements in `nums` that add up to `target`. Solve this in `O(N)` time using a dictionary.",
    example: "nums=[2,7,11,15], target=9 -> [0,1]",
    edge_cases: "Duplicate values `[3,3], 6` -> `[0,1]`.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Store `{val: idx}` in a dict; check `target - val in seen` first.",
    solution: `def two_sum(nums, target):
    seen = {}
    for i in range(len(nums)):
        need = target - nums[i]
        if need in seen:
            return [seen[need], i]
        seen[nums[i]] = i
    return []

print(two_sum([3, 3], 6))`,
    explanation: "O(N) dictionary lookup."
  },
  {
    id: "d3-2", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Easy", topic: "Dictionaries",
    title: "Valid Anagram (Using Plain Dict)",
    prompt: "Given two strings `s` and `t`, write a function `is_anagram(s, t)` that returns `True` if `t` is an anagram of `s` (contains the exact same characters with the exact same frequencies) using a plain dictionary.",
    example: "'anagram', 'nagaram' -> True",
    edge_cases: "Different lengths -> False.",
    complexity: "Time: O(N) | Space: O(K)",
    intuition: "Count chars in `s` with `d.get(ch, 0) + 1`, then decrement for `t`.",
    solution: `def is_anagram(s, t):
    if len(s) != len(t):
        return False
    freq = {}
    for ch in s:
        freq[ch] = freq.get(ch, 0) + 1
    for ch in t:
        if freq.get(ch, 0) == 0:
            return False
        freq[ch] -= 1
    return True

print(is_anagram("anagram", "nagaram"), is_anagram("rat", "car"))`,
    explanation: "Uses Day 33–34 `dict.get()` without external imports."
  },
  {
    id: "d3-3", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Easy", topic: "Lists",
    title: "Second Largest Distinct Element",
    prompt: "Given a list of integers `nums`, find and return the second largest distinct number in a single pass (`O(N)` time, `O(1)` space). If fewer than 2 distinct numbers exist, return `None`.",
    example: "[10, 20, 20, 5] -> 10 | [7, 7] -> None",
    edge_cases: "Negative numbers, all equal.",
    complexity: "Time: O(N) | Space: O(1)",
    intuition: "Track `first` and `second` in one pass.",
    solution: `def second_largest(nums):
    first = second = float("-inf")
    for x in nums:
        if x > first:
            second, first = first, x
        elif first > x > second:
            second = x
    return None if second == float("-inf") else second

print(second_largest([10, 20, 20, 5]), second_largest([7, 7]))`,
    explanation: "Handles duplicates cleanly."
  },
  {
    id: "d3-4", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Easy", topic: "Dicts & Sets",
    title: "Deduplicate List Preserving Order",
    prompt: "Write a function `dedup(items)` that removes all duplicate elements from a list while preserving the exact order in which each element first appeared.",
    example: "[3, 1, 2, 3, 2, 4] -> [3, 1, 2, 4]",
    edge_cases: "Empty list.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "`list(dict.fromkeys(items))`.",
    solution: `def dedup(items):
    return list(dict.fromkeys(items))

print(dedup([3, 1, 2, 3, 2, 4]))`,
    explanation: "Uses dict insertion-order preservation."
  },
  {
    id: "d3-5", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Medium", topic: "Dictionaries & Lists",
    title: "Group Anagrams",
    prompt: "Given a list of strings `strs`, group all anagrams together into sublists (for example, `'eat'`, `'tea'`, and `'ate'` belong in the same group) using a dictionary and `sorted()`.",
    example: "['eat','tea','tan','ate','nat','bat'] -> [['eat','tea','ate'],['tan','nat'],['bat']]",
    edge_cases: "Empty strings.",
    complexity: "Time: O(N * K log K) | Space: O(N * K)",
    intuition: "Use `groups.setdefault(key, []).append(word)`.",
    solution: `def group_anagrams(strs):
    groups = {}
    for w in strs:
        key = "".join(sorted(w))
        groups.setdefault(key, []).append(w)
    return list(groups.values())

print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))`,
    explanation: "Uses `dict.setdefault()` from Day 34."
  },
  {
    id: "d3-6", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Easy", topic: "Lists & Slicing",
    title: "Rotate List Right by K Steps",
    prompt: "Write a function `rotate_right(nums, k)` that rotates the elements of a list `nums` to the right by `k` positions, handling cases where `k` is larger than the length of the list.",
    example: "[1,2,3,4,5], k=2 -> [4,5,1,2,3]",
    edge_cases: "k >= len(nums), empty list.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "`k %= len(nums)`, then `nums[-k:] + nums[:-k]`.",
    solution: `def rotate_right(nums, k):
    if not nums: return []
    k %= len(nums)
    return nums[-k:] + nums[:-k] if k else nums[:]

print(rotate_right([1, 2, 3, 4, 5], 7))`,
    explanation: "Clean list slicing."
  },
  {
    id: "d3-7", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Easy", topic: "Lists & Math",
    title: "Missing Number in 0..N",
    prompt: "Given a list `nums` containing `n` distinct integers taken from the range `0` to `n`, find and return the single missing number in `O(N)` time and `O(1)` extra space.",
    example: "[3, 0, 1] -> 2",
    edge_cases: "Missing 0 or n.",
    complexity: "Time: O(N) | Space: O(1)",
    intuition: "`n*(n+1)//2 - sum(nums)`.",
    solution: `def missing_number(nums):
    n = len(nums)
    return n * (n + 1) // 2 - sum(nums)

print(missing_number([3, 0, 1]))`,
    explanation: "O(1) space Gauss formula."
  },
  {
    id: "d3-8", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Easy", topic: "Lists & Two Pointers",
    title: "Move All Zeros to End In-Place",
    prompt: "Given a list of integers `nums`, move all `0`s to the end of the list in-place while maintaining the relative order of all non-zero elements.",
    example: "[0, 1, 0, 3, 12] -> [1, 3, 12, 0, 0]",
    edge_cases: "All zeros, no zeros.",
    complexity: "Time: O(N) | Space: O(1)",
    intuition: "Swap non-zero at `read` with `write` pointer.",
    solution: `def move_zeros(nums):
    w = 0
    for r in range(len(nums)):
        if nums[r] != 0:
            nums[w], nums[r] = nums[r], nums[w]
            w += 1
    return nums

print(move_zeros([0, 1, 0, 3, 12]))`,
    explanation: "In-place O(N) time."
  },
  {
    id: "d3-9", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Easy", topic: "Dictionaries",
    title: "First Non-Repeating Character",
    prompt: "Given a string `s`, find the first character that appears only once in the entire string and return its 0-based index. If every character repeats, return `-1`.",
    example: "'loveleetcode' -> 2",
    edge_cases: "All repeating -> -1.",
    complexity: "Time: O(N) | Space: O(K)",
    intuition: "Build frequency dict then scan `s`.",
    solution: `def first_unique(s):
    freq = {}
    for ch in s: freq[ch] = freq.get(ch, 0) + 1
    for i in range(len(s)):
        if freq[s[i]] == 1: return i
    return -1

print(first_unique("loveleetcode"))`,
    explanation: "Two passes with plain dict."
  },
  {
    id: "d3-10", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Easy", topic: "Dictionaries",
    title: "Merge Two Dicts Summing Shared Keys",
    prompt: "Write a function `merge_sum(d1, d2)` that merges two dictionaries of `{key: count}` pairs. If a key exists in both dictionaries, its values should be summed together.",
    example: "{'a':2,'b':3}, {'b':4,'c':1} -> {'a':2,'b':7,'c':1}",
    edge_cases: "Empty dicts.",
    complexity: "Time: O(N+M) | Space: O(N+M)",
    intuition: "Copy `d1` and accumulate `d2` via `.get(k, 0)`.",
    solution: `def merge_sum(d1, d2):
    res = d1.copy()
    for k, v in d2.items():
        res[k] = res.get(k, 0) + v
    return res

print(merge_sum({'a': 2, 'b': 3}, {'b': 4, 'c': 1}))`,
    explanation: "Uses `dict.copy()` and `dict.items()`."
  },
  {
    id: "d3-11", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Easy", topic: "Sets (Day 31–32)",
    title: "Intersection & Symmetric Difference of Two Lists",
    prompt: "Given two lists `a` and `b`, write a function `set_compare(a, b)` that returns a tuple of two sorted lists: (1) elements present in BOTH lists, and (2) elements present in ONLY ONE of the two lists, using Python `set` operators (`&` and `^`).",
    example: "[1,2,3], [2,3,4] -> ([2,3], [1,4])",
    edge_cases: "Disjoint lists.",
    complexity: "Time: O(N log N) | Space: O(N)",
    intuition: "Convert to sets and use `&` and `^`.",
    solution: `def set_compare(a, b):
    sa, sb = set(a), set(b)
    return sorted(sa & sb), sorted(sa ^ sb)

print(set_compare([1, 2, 3], [2, 3, 4]))`,
    explanation: "Day 31–32 set operations."
  },
  {
    id: "d3-12", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Easy", topic: "Tuples & f-strings",
    title: "Multi-Key Sort & f-String Report",
    prompt: "Given a list of `(name, score)` tuples, sort the students by score in descending order (highest first), breaking ties by student name in ascending alphabetical order, and format each entry using an f-string.",
    example: "[('Bob',90),('Alice',90),('Zoe',85)] -> Alice: 90, Bob: 90, Zoe: 85",
    edge_cases: "Tied scores.",
    complexity: "Time: O(N log N) | Space: O(N)",
    intuition: "`sorted(rows, key=lambda x: (-x[1], x[0]))`.",
    solution: `def rank_students(rows):
    ranked = sorted(rows, key=lambda x: (-x[1], x[0]))
    return [f"{name}: {score}" for name, score in ranked]

print(rank_students([('Bob', 90), ('Alice', 90), ('Zoe', 85)]))`,
    explanation: "Combines tuples, sorting, list comprehension, and f-strings."
  },
  {
    id: "d3-13", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Easy", topic: "Dictionaries",
    title: "Invert a Dictionary (Handle Duplicate Values)",
    prompt: "Write a function `invert_dict(d)` that swaps keys and values of a dictionary (`{k: v}` -> `{v: [k1, k2, ...]}`). Because multiple keys can share the same value, store keys in a list for each value.",
    example: "{'a':1, 'b':2, 'c':1} -> {1:['a','c'], 2:['b']}",
    edge_cases: "Empty dict.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Use `inv.setdefault(v, []).append(k)`.",
    solution: `def invert_dict(d):
    inv = {}
    for k, v in d.items():
        inv.setdefault(v, []).append(k)
    return inv

print(invert_dict({'a': 1, 'b': 2, 'c': 1}))`,
    explanation: "Plain `dict.setdefault()` avoids losing duplicate values."
  },
  {
    id: "d3-14", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Easy", topic: "Recursion (Day 30)",
    title: "Recursive Fast Power(x, n)",
    prompt: "Write a recursive function `fast_pow(x, n)` that computes `x` raised to the integer power `n` (`x^n`) in `O(log N)` time using exponentiation by squaring, supporting positive, zero, and negative exponents.",
    example: "fast_pow(2, 10) -> 1024",
    edge_cases: "n = 0 -> 1; negative n -> `1 / fast_pow(x, -n)`.",
    complexity: "Time: O(log N) | Space: O(log N)",
    intuition: "Halve `n` at each recursive call.",
    solution: `def fast_pow(x, n):
    if n < 0: return 1 / fast_pow(x, -n)
    if n == 0: return 1
    half = fast_pow(x, n // 2)
    return half * half if n % 2 == 0 else half * half * x

print(fast_pow(2, 10), fast_pow(2, -2))`,
    explanation: "Pure Day 30 recursion."
  },
  {
    id: "d3-15", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Medium", topic: "Lists & Prefix",
    title: "Product of Array Except Self",
    prompt: "Given an integer list `nums`, return a new list `ans` where `ans[i]` equals the product of all elements of `nums` except `nums[i]`. Solve this in `O(N)` time WITHOUT using the division operator (`/`).",
    example: "[1, 2, 3, 4] -> [24, 12, 8, 6]",
    edge_cases: "Contains zeros.",
    complexity: "Time: O(N) | Space: O(1) extra",
    intuition: "Prefix product pass + suffix product pass.",
    solution: `def product_except_self(nums):
    n = len(nums); ans = [1] * n
    pre = 1
    for i in range(n): ans[i] = pre; pre *= nums[i]
    suf = 1
    for i in range(n - 1, -1, -1): ans[i] *= suf; suf *= nums[i]
    return ans

print(product_except_self([1, 2, 3, 4]))`,
    explanation: "Uses only lists and loops."
  },
  {
    id: "d3-16", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Medium", topic: "Dictionaries & Sorting",
    title: "Top K Frequent Elements (Dict + Sort)",
    prompt: "Given an integer list `nums` and an integer `k`, return the `k` most frequent elements in `nums` using a frequency dictionary and `sorted()`.",
    example: "[1,1,1,2,2,3], k=2 -> [1, 2]",
    edge_cases: "k == unique count.",
    complexity: "Time: O(N log N) | Space: O(N)",
    intuition: "Count into `freq` dict, sort `.items()` by `-count`, slice `[:k]`.",
    solution: `def top_k_frequent(nums, k):
    freq = {}
    for x in nums: freq[x] = freq.get(x, 0) + 1
    ranked = sorted(freq.items(), key=lambda pair: -pair[1])
    return [x for x, _ in ranked[:k]]

print(top_k_frequent([1, 1, 1, 2, 2, 3], 2))`,
    explanation: "Uses Day 33–34 dicts + Day 22 list comprehension."
  },
  {
    id: "d3-17", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Medium", topic: "Lists (Kadane's Algo)",
    title: "Maximum Subarray Sum",
    prompt: "Given a non-empty list of integers `nums` (which may include negative numbers), find the contiguous subarray with the largest possible sum using Kadane's Algorithm in `O(N)` time.",
    example: "[-2,1,-3,4,-1,2,1,-5,4] -> 6",
    edge_cases: "All negative numbers.",
    complexity: "Time: O(N) | Space: O(1)",
    intuition: "`cur = max(x, cur + x)`.",
    solution: `def max_subarray(nums):
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best

print(max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]))`,
    explanation: "O(N) list scan."
  },
  {
    id: "d3-18", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Medium", topic: "Sets (Day 31)",
    title: "Longest Consecutive Sequence",
    prompt: "Given an unsorted list of integers `nums`, find the length of the longest sequence of consecutive integers (e.g., `1, 2, 3, 4`) in `O(N)` time using a Python `set`.",
    example: "[100, 4, 200, 1, 3, 2] -> 4",
    edge_cases: "Duplicates, empty list.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Start counting only at sequence starts (`x - 1 not in s`).",
    solution: `def longest_consecutive(nums):
    s = set(nums); best = 0
    for x in s:
        if x - 1 not in s:
            y = x
            while y in s: y += 1
            best = max(best, y - x)
    return best

print(longest_consecutive([100, 4, 200, 1, 3, 2]))`,
    explanation: "Pure `set` O(1) lookup."
  },
  {
    id: "d3-19", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Medium", topic: "Lists & Two Pointers",
    title: "3Sum (Unique Triplets Summing to Zero)",
    prompt: "Given an integer list `nums`, find all unique triplets `[a, b, c]` such that `a + b + c == 0`. Your output must not contain duplicate triplets.",
    example: "[-1, 0, 1, 2, -1, -4] -> [[-1, -1, 2], [-1, 0, 1]]",
    edge_cases: "Skip duplicates.",
    complexity: "Time: O(N^2) | Space: O(1) extra",
    intuition: "Sort list, fix `a`, run two pointers `l, r`.",
    solution: `def three_sum(nums):
    nums.sort(); res = []
    for i in range(len(nums)):
        if i > 0 and nums[i] == nums[i - 1]: continue
        l, r = i + 1, len(nums) - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if s < 0: l += 1
            elif s > 0: r -= 1
            else:
                res.append([nums[i], nums[l], nums[r]]); l += 1
                while l < r and nums[l] == nums[l - 1]: l += 1
    return res

print(three_sum([-1, 0, 1, 2, -1, -4]))`,
    explanation: "Uses `list.sort()` and two pointers."
  },
  {
    id: "d3-20", dayId: "day-3", dayLabel: "Day 3 (22–34)", level: "Medium", topic: "Recursion + Dict Memo (Day 30 & 33)",
    title: "Climbing Stairs (Recursion with Dict Memoization)",
    prompt: "You are climbing a staircase with `n` steps and can take either 1 or 2 steps at a time. Write a recursive function `climb_stairs(n, memo=None)` that counts the distinct ways to reach the top using a `memo` dictionary to avoid redundant calls.",
    example: "n=10 -> 89",
    edge_cases: "n <= 2 -> n.",
    complexity: "Time: O(N) | Space: O(N)",
    intuition: "Store computed results in `memo[n]`.",
    solution: `def climb_stairs(n, memo=None):
    if memo is None: memo = {}
    if n <= 2: return n
    if n not in memo:
        memo[n] = climb_stairs(n - 1, memo) + climb_stairs(n - 2, memo)
    return memo[n]

print(climb_stairs(10))`,
    explanation: "Combines Day 30 recursion with Day 33 dictionary memoization."
  }
);
