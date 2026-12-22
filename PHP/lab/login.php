<?php
$name = $email = $age = $msg = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // 1. Clean inputs
    $name  = htmlspecialchars(trim($_POST["name"] ?? ""), ENT_QUOTES, 'UTF-8');
    $email = filter_var(trim($_POST["email"] ?? ""), FILTER_SANITIZE_EMAIL);
    $age   = filter_var(trim($_POST["age"] ?? ""), FILTER_SANITIZE_NUMBER_INT);

    // 2. Validate inputs
    if (empty($name) || !preg_match("/^[a-zA-Z ]+$/", $name)) {
        $msg = "Error: Enter a valid name (letters only).";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $msg = "Error: Enter a valid email.";
    } elseif (filter_var($age, FILTER_VALIDATE_INT, ["options" => ["min_range" => 1, "max_range" => 120]]) === false) {
        $msg = "Error: Age must be between 1 and 120.";
    } else {
        $msg = "Success! Welcome, $name ($email), Age: $age";
    }
}
?>
<!DOCTYPE html>
<html>
<head>
    <title>Form Validation & Sanitization</title>
</head>
<body>
    <h2>User Registration</h2>

    <!-- Show Error or Success Message -->
    <?php if ($msg): ?>
        <p><strong><?php echo htmlspecialchars($msg, ENT_QUOTES, 'UTF-8'); ?></strong></p>
    <?php endif; ?>

    <form method="post" action="<?php echo htmlspecialchars($_SERVER["PHP_SELF"]); ?>">
        Name: <input type="text" name="name" value="<?php echo $name; ?>"><br><br>
        Email: <input type="text" name="email" value="<?php echo htmlspecialchars($email); ?>"><br><br>
        Age: <input type="text" name="age" value="<?php echo htmlspecialchars($age); ?>"><br><br>
        <button type="submit">Submit</button>
    </form>
</body>
</html>
