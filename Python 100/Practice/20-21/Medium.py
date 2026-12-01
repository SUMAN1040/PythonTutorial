# Create a function find_min_max(*args) that returns both the smallest and largest numbers.
# def find_min_max(*args):
#     # return min(args), max(args)
#     if not args:
#         return None, None

#     smallest = args[0]
#     largest = args[0]

#     for i in range [1 :]:
#         if num < smallest:
#             smallest = num
#         if num > largest:
#             largest = num
#     return smallest, largest

# print(find_min_max(1, 2, 3, 4, 5, 6, 7, 8, 9, 10))



# Create a function average(*args) that calculates the average of any number of values. Handle the case when no values are provided.

# def average(*args):
#     total = sum(args)
#     count = len(args)
#     if count == 0:
#         return 0
#     return total / count

# print(average(1, 3, 5, 8))



# Create a function palindrome(text) that checks whether a string is a palindrome. Ignore spaces and uppercase/lowercase differences.
# def palindrome(text):
#     text = text.replace(" ", "").lower()
#     return text == text[::-1]

# print(palindrome("A man a plan a canal Panama"))


# Create a function armstrong(n) that checks whether a number is an Armstrong number.
# def armstrong(n):
#     order = len(str(n))

#     total = 0
#     for i in str(n):
#         total += int(i) ** order
#     return total == n

# print(armstrong(15))



# Create a function fibonacci(n) that returns the first N Fibonacci numbers as a list.
# def fibonacci(n):
#     if n <= 0:
#         return []
#     elif n == 1:
#         return [0]

#     result = []
#     a, b = 0, 1
#     for _ in range(n):
#         result.append(a)
#         a, b = b, a + b
#     return result

# print(fibonacci(10))


# Create a function remove_duplicates(numbers) that removes duplicate elements from a list while preserving the original order.
# def remove_duplicates(numbers):
#     seen = set()
#     result = []
#     for num in numbers:
#         if num not in seen:
#             seen.add(num)
#             result.append(num)
#     return result

# print(remove_duplicates([1, 2, 2, 3, 4, 4, 5, 5, 5, 6, 7, 7, 8, 9, 9, 10]))



# Create a function calculate(*args, operation="sum") that can calculate sum, product, minimum or maximum.
# def calculate(*args, operation="sum"):
#     if operation == "sum":
#         return sum(args)
#     elif operation == "product":
#         result = 1
#         for i in args:
#             result *= i
#         return result
#     elif operation == "minimum":
#         return min(args)
#     elif operation == "maximum":
#         return max(args)
#     else:
#         return "Invalid operation"

# print(calculate(1, 2, 3, 4, 5, 6, 7, 8, 9, 10))




# Create a function student_report(name, **marks) that calculates total marks, average and grade.
# def student_report(name, **marks):
#     total = sum(marks.values())
#     average = total / len(marks)
#     if average >= 90:
#         grade = "A"
#     elif average >= 80:
#         grade = "B"
#     elif average >= 70:
#         grade = "C"
#     elif average >= 60:
#         grade = "D"
#     else:
#         grade = "F"
#     return name, total, average, grade

# print(student_report("John", math=90, science=80, english=70))




# Create a function filter_even(*args) that returns a list containing only even numbers.
# def filter_even(*args):
#     result = []
#     for i in args:
#         if i % 2 == 0:
#             result.append(i)
#     return result

# print(filter_even(1, 2, 3, 4, 5, 6, 7, 8, 9, 10))



# Create a function recursive_factorial(n) that calculates factorial using recursion.
def recursive_factorial(n):
    if n == 0:
        return 1
    else:
        return n * recursive_factorial(n - 1)

print(recursive_factorial(5))