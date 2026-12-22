<?php
session_start();

if (isset($_POST["logout"])) {
    session_unset();
    session_destroy();
    header("Location: sessionLogin.php");
    exit();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Home</title>
</head>
<body>
    <h3>Welcome, <?php echo $_SESSION["username"] ?? "Guest"; ?>!</h3>
    <form action="session.php" method="post">
        <button type="submit" name="logout" value="logout">LOGout</button>
    </form>
</body>
</html>
