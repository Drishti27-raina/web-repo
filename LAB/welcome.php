<?php
session_start();

// Block access if user is not logged in
if (!isset($_SESSION["username"])) {
    header("Location: login.php");
    exit();
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Protected Dashboard - Practical 12</title>
    <style>
        body { font-family: -apple-system, sans-serif; background: #f1f5f9; display: flex; justify-content: center; padding-top: 60px; }
        .card { background: #fff; width: 440px; padding: 30px; border-radius: 10px; text-align: center; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
        h2 { color: #1e3a8a; }
        a.logout-btn { display: inline-block; margin-top: 16px; background: #ef4444; color: #fff; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-weight: 600; }
    </style>
</head>
<body>
    <div class="card">
        <h2>Welcome, <?php echo htmlspecialchars($_SESSION["username"]); ?>!</h2>
        <p>You are securely logged in using PHP Sessions.</p>
        <p><strong>Session ID:</strong> <?php echo session_id(); ?></p>
        <a href="logout.php" class="logout-btn">Logout</a>
    </div>
</body>
</html>
