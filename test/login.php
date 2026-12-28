
<?php
session_start();

if (isset($_POST["login"])) {

    if (!empty($_POST["username"]) && !empty($_POST["rollno"])) {

        $_SESSION["username"] = $_POST["username"];
        $_SESSION["rollno"] = $_POST["rollno"];

        header("Location: dashboard.php");
        exit();

    } else {
        $error = "Username or roll number is empty";
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Login Page</title>
</head>
<body>

    <h1>Login Page</h1>

    <form action="login.php" method="POST">

        Enter your name:
        <input type="text" name="username" required><br>

        Enter your roll number:
        <input type="text" name="rollno" required><br>

        <button type="submit" name="login">Login</button>

    </form>

    <?php if (!empty($error)) echo htmlspecialchars($error); ?>

</body>
</html>
