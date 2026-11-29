# def average(a, b):
#     print((a + b) / 2)

# average(2, 3)
# average(1, 5)

# def name(fname, mname = " Kumar", lname = " Dey"):
#     print("Full Name: ", fname + mname + lname)

# name("Suman")


# average(b = 9, a = 21)


'''
*numbers is a variable-length positional argument (commonly called *args). It collects any number of positional arguments passed to average1 into a tuple—in this case, (4, 5).

print(type(numbers)) will output: <class 'tuple'>

print(sum/len(numbers)) will output: 4.5 (a float).
'''
def average1(*numbers):
    print(type(numbers))
    sum = 0
    for i in numbers:
        sum = sum + i
    # print(sum/len(numbers))
    return sum/len(numbers)

avg = average1(4, 5, 6, 7, 8, 9, 10)
print(avg)



'''
**name is a variable-length keyword argument (commonly called **kwargs). It collects any number of key=value arguments into a dict—in this case, {'fname': 'Suman', 'mname': 'Kumar', 'lname': 'Dey'}.
'''
# def name(**name):
#     print("Hello", name["fname"], name["mname"], name["lname"]) 
# name(fname = "Suman", mname = "Kumar", lname = "Dey")