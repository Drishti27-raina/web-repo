<?php
session_start();
require_once "db_connect.php";

if (isset($_SESSION["username"])) {
    header("Location: welcome.php");
    exit();
}

$error = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $email    = trim($_POST["email"]);
    $password = $_POST["password"];

    $stmt = $conn->prepare("SELECT id, username, password FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($user = $result->fetch_assoc()) {
        // Verify entered password against stored hash
        if (password_verify($password, $user["password"])) {
            $_SESSION["user_id"]  = $user["id"];
            $_SESSION["username"] = $user["username"];
            header("Location: welcome.php");
            exit();
        } else {
            $error = "Incorrect password.";
        }
    } else {
        $error = "No account found with that email.";
    }
    $stmt->close();
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - Practical 12</title>
    <style>
        body { font-family: -apple-system, sans-serif; background: #f1f5f9; display: flex; justify-content: center; padding-top: 50px; }
        .card { background: #fff; width: 400px; padding: 28px; border-radius: 10px; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
        h2 { margin-top: 0; color: #1e3a8a; text-align: center; }
        input { width: 100%; box-sizing: border-box; padding: 10px; margin: 8px 0 14px; border: 1px solid #cbd5e1; border-radius: 6px; }
        button { width: 100%; background: #16a34a; color: #fff; border: none; padding: 11px; border-radius: 6px; font-weight: 600; cursor: pointer; }
        .err { color: #dc2626; font-weight: 600; text-align: center; margin-bottom: 12px; }
        p { text-align: center; font-size: 14px; }
    </style>
</head>
<body>
    <div class="card">
        <h2>Student Login</h2>
        <?php if ($error) echo "<div class='err'>" . htmlspecialchars($error) . "</div>"; ?>
        <form method="post">
            <label>Email</label>
            <input type="email" name="email" required>
            <label>Password</label>
            <input type="password" name="password" required>
            <button type="submit">Login</button>
        </form>
        <p>New user? <a href="register_auth.php">Create an account</a></p>
    </div>
</body>
</html>
