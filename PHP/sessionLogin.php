<?php
session_start();

if (isset($_POST["submit"])) {
    if (!empty($_POST["username"]) && !empty($_POST["password"])) {
        $_SESSION["username"] = $_POST["username"];
        $_SESSION["password"] = $_POST["password"];
        header("Location: session.php");
        exit();
    } else {
        $error = "Empty username/password";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login</title>
</head>
<body>
    <form action="sessionLogin.php" method="post"> //used action of this page so it saves data and go back to first line 
        <div style="border:1px solid black; padding:10px;">
            Username:<br>
            <input type="text" name="username"><br>
            PASSWORD:<br>
            <input type="password" name="password"><br>
            <button type="submit" name="submit" value="login">LOGIN</button>
        </div>
    </form>
    <?php if (!empty($error)) echo $error; ?>
</body>
</html>
