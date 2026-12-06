# Create a function subtract(a, b) that returns the difference. Call it using positional arguments.
# def subtract(a, b):
#     return a - b

# print(subtract(10, 20))



# Create a function student(name, course) and call it using keyword arguments.
# def student(name, course):
#     return name + ": " + course

# print(student(name = "Suman", course = "Python"))



# Create a function power(base, exponent=2) that returns the power of a number.
# def power(base, exponent = 3):
#     return base ** exponent

# print(power(3, 4))



# Create a function simple_interest(p, r, t) that calculates simple interest. Give t a default value of 1.
# def simple_interest(p, r, t):
#     return (p * r * t) / 100

# print(simple_interest(1000, 4, 2))



# Create a function factorial(n) that calculates the factorial of a number.
# def factorial(n):
#     fact = 1
#     for i in range(1, n + 1):
#         fact *= i
#     return fact

# print(factorial(5))




# Create a function count_vowels(text) that returns the number of vowels in a string.
# def count_vowels(text):
#     vowels = "aeiouAEIOU"
#     count = 0

#     for i in range(len(text)):
#         if text[i] in vowels:
#             count += 1
#     return count

# print(count_vowels("Hello World"))



# Create a function sum_numbers(*args) that accepts any number of numbers and returns their sum.
# def sum_numbers(*args):
#     total = 0
#     for i in args:
#         total += i
#     return total

# print(sum_numbers(10, 20, 30, 40, 50))



# Create a function display_info(**kwargs) that accepts any number of keyword arguments and displays them.
# def display_info(**kwargs):
#     for key, value in kwargs.items():
#         print(key , ": ", value)

# display_info(name = "Suman Kumar Dey", Age = 23, course = "BTech")


# Create a function is_prime(n) that returns whether a number is prime.
# def is_prime(n):
#     if n > 1:
#         for i in range(2, n):
#             if n % i == 0:
#                 return False
#         return True
#     return False

# print(is_prime(10))




# Create a function calculator(a, b, operation) that performs addition, subtraction, multiplication or division depending on the operation passed.
def calculator(a, b, operation):
    if operation == "add":
        return a + b
    elif operation == "subtract":
        return a - b
    elif operation == "multiply":
        return a * b
    elif operation == "division":
        return a / b
    else:
        return "Invalid operation"

print(calculator(10, 20, "add"))