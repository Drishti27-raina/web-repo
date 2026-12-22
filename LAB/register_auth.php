<?php
require_once "db_connect.php";
$message = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $username = trim($_POST["username"]);
    $email    = trim($_POST["email"]);
    $password = $_POST["password"];

    if (strlen($username) < 3 || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 6) {
        $message = "Please enter valid details (password at least 6 characters).";
    } else {
        // Hash password securely before storing in MySQL
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

        try {
            $stmt = $conn->prepare("INSERT INTO users (username, email, password) VALUES (?, ?, ?)");
            $stmt->bind_param("sss", $username, $email, $hashedPassword);
            $stmt->execute();
            $stmt->close();
            $message = "Registration successful! You can now log in.";
        } catch (mysqli_sql_exception $e) {
            $message = "Username or Email already exists.";
        }
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Register - Practical 12</title>
    <style>
        body { font-family: -apple-system, sans-serif; background: #f1f5f9; display: flex; justify-content: center; padding-top: 50px; }
        .card { background: #fff; width: 400px; padding: 28px; border-radius: 10px; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
        h2 { margin-top: 0; color: #1e3a8a; text-align: center; }
        input { width: 100%; box-sizing: border-box; padding: 10px; margin: 8px 0 14px; border: 1px solid #cbd5e1; border-radius: 6px; }
        button { width: 100%; background: #2563eb; color: #fff; border: none; padding: 11px; border-radius: 6px; font-weight: 600; cursor: pointer; }
        .msg { color: #1e3a8a; font-weight: 600; text-align: center; margin-bottom: 12px; }
        p { text-align: center; font-size: 14px; }
    </style>
</head>
<body>
    <div class="card">
        <h2>Create Account</h2>
        <?php if ($message) echo "<div class='msg'>" . htmlspecialchars($message) . "</div>"; ?>
        <form method="post">
            <label>Username</label>
            <input type="text" name="username" required>
            <label>Email</label>
            <input type="email" name="email" required>
            <label>Password</label>
            <input type="password" name="password" required>
            <button type="submit">Register</button>
        </form>
        <p>Already registered? <a href="login.php">Login here</a></p>
    </div>
</body>
</html>
