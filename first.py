correct_username = "admin"
correct_password = "1234"
username_attempts = 0
username_correct = False

while username_attempts < 4:
    username = input("Enter username: ")
    if username == correct_username:
        username_correct = True
        break
    else:
        username_attempts += 1
        print("Incorrect username. Try again.")
if username_correct:
    password_attempts = 0
    password_correct = False

    while password_attempts < 4:
        password = input("Enter password: ")
        if password == correct_password:
            password_correct = True
            print("Login Successful.")
            break
        else:
            password_attempts += 1
            print("Incorrect password. Try again.")
    else:
        print("Account locked")
else:
        print("Account locked")

        gjgkk