<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <form action="sanitize.php" method="post">
        <label>Username:</label>
        <input type="text" name="username" ><br>
        <label>Age:</label>
        <input type="text" name="age" ><br>
        <label>Email:</label>
        <input type="text" name="email" ><br>
        <input type="submit" name="login">

    </form>
    
</body>
</html>
<?php
if (isset($_POST["login"])) {
    $username = filter_input(INPUT_POST, "username", FILTER_SANITIZE_SPECIAL_CHARS);
    echo "Your name is: {$username} <br>";

    $age = filter_input(INPUT_POST, "age", FILTER_VALIDATE_INT);
    if ($age === false) {
        echo "Enter valid age<br>";
    } else {
        echo "Your age is $age<br>";
    }

    $email = filter_input(INPUT_POST, "email", FILTER_VALIDATE_EMAIL);
    if ($email === false) {
        echo "Enter valid email <br>";
    } else {
        echo "Your email is $email";
    }
}
?>
