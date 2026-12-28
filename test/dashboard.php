
<?php

session_start();

if (!isset($_SESSION["username"])) {
    header("Location: login.php");
    exit();
}

echo "Welcome " . htmlspecialchars($_SESSION["username"]) . "<br>";
echo "Roll Number: " . htmlspecialchars($_SESSION["rollno"]) . "<br>";

?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Dashboard</title>
</head>
<body>

    <h1>Student Dashboard</h1>

    <form action="logout.php" method="POST">
        <button type="submit" name="logout">Logout</button>
    </form>

</body>
</html>
