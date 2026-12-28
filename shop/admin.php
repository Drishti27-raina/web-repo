<?php
define("ADMIN_PAGE", true);
require "db.php";

session_start();

$error = "";

if (isset($_POST["logout"])) {
    $_SESSION = [];
    session_destroy();
    header("Location: admin.php");
    exit;
}

if (isset($_POST["password"])) {
    if ($adminPassword === "") {
        $error = "Set \$adminPassword in db.php first.";
    } elseif (hash_equals($adminPassword, (string) $_POST["password"])) {
        session_regenerate_id(true);
        $_SESSION["admin"] = true;
        header("Location: admin.php");
        exit;
    } else {
        sleep(1);
        $error = "Wrong password.";
    }
}

$loggedIn = !empty($_SESSION["admin"]);

// Print rows as a table. htmlspecialchars stops visitors' text from running as code.
function showTable($conn, $title, $sql) {
    $result = $conn->query($sql);
    echo "<h2>" . htmlspecialchars($title) . "</h2>";

    if ($result->num_rows === 0) {
        echo "<p>Nothing yet.</p>";
        return;
    }

    echo "<div class='wrap'><table><tr>";
    foreach ($result->fetch_fields() as $column) {
        echo "<th>" . htmlspecialchars($column->name) . "</th>";
    }
    echo "</tr>";

    while ($row = $result->fetch_row()) {
        echo "<tr>";
        foreach ($row as $value) {
            echo "<td>" . nl2br(htmlspecialchars((string) $value)) . "</td>";
        }
        echo "</tr>";
    }
    echo "</table></div>";
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin | Drishya Luxe</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 30px; color: #222; }
        input, button { padding: 8px 12px; font-size: 15px; }
        .wrap { overflow-x: auto; }
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #ccc; padding: 8px; text-align: left; vertical-align: top; }
        th { background: #f2f2f2; }
        .error { color: #c00; }
    </style>
</head>
<body>
    <h1>Drishya Luxe Admin</h1>

<?php if (!$loggedIn): ?>
    <form method="post">
        <input type="password" name="password" placeholder="Admin password" required>
        <button type="submit">Log in</button>
    </form>
    <p class="error"><?= htmlspecialchars($error) ?></p>
<?php else: ?>
    <form method="post">
        <button type="submit" name="logout">Log out</button>
    </form>
<?php
    $conn = new mysqli($host, $user, $password, $database);
    $conn->set_charset("utf8mb4");

    showTable($conn, "Orders", "SELECT o.id, o.name, o.email, o.phone, o.address,
        GROUP_CONCAT(CONCAT(p.name, ' x ', i.quantity) SEPARATOR '\\n') AS items,
        o.total, o.created_at
        FROM orders o
        JOIN order_items i ON i.order_id = o.id
        JOIN products p ON p.id = i.product_id
        GROUP BY o.id ORDER BY o.id DESC");

    showTable($conn, "Messages", "SELECT name, email, subject, message, created_at FROM messages ORDER BY id DESC");

    showTable($conn, "Subscribers", "SELECT email, created_at FROM subscribers ORDER BY id DESC");
?>
<?php endif; ?>
</body>
</html>
