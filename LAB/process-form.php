<?php
// Initialize variables and error array
$fullname = $email = $phone = $branch = "";
$errors = [];
$isSubmitted = false;

// Helper function to sanitize input against whitespace and XSS
function cleanInput($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
    return $data;
}

// Check if form was submitted via POST
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $fullname = cleanInput($_POST["fullname"] ?? "");
    $email    = cleanInput($_POST["email"] ?? "");
    $phone    = cleanInput($_POST["phone"] ?? "");
    $branch   = cleanInput($_POST["branch"] ?? "");

    // 1. Validate Full Name
    if (empty($fullname)) {
        $errors["fullname"] = "Full name is required.";
    } elseif (strlen($fullname) < 3) {
        $errors["fullname"] = "Name must be at least 3 characters.";
    }

    // 2. Validate Email
    if (empty($email)) {
        $errors["email"] = "Email address is required.";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors["email"] = "Invalid email format.";
    }

    // 3. Validate 10-digit Mobile Number
    if (empty($phone)) {
        $errors["phone"] = "Mobile number is required.";
    } elseif (!preg_match("/^[0-9]{10}$/", $phone)) {
        $errors["phone"] = "Mobile number must be exactly 10 digits.";
    }

    // 4. Validate Branch Selection
    if (empty($branch)) {
        $errors["branch"] = "Please select your department.";
    }

    // If no validation errors exist, mark submission successful
    if (empty($errors)) {
        $isSubmitted = true;
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PHP Server-Side Form Processing - Practical 10</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background-color: #f1f5f9;
            display: flex;
            justify-content: center;
            padding: 40px 16px;
        }
        .card {
            background: #ffffff;
            width: 460px;
            padding: 28px;
            border-radius: 10px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }
        h2 {
            margin-top: 0;
            color: #1e3a8a;
            text-align: center;
        }
        .form-group {
            margin-bottom: 15px;
        }
        label {
            display: block;
            font-weight: 600;
            margin-bottom: 5px;
            color: #1e293b;
        }
        input, select {
            width: 100%;
            box-sizing: border-box;
            padding: 10px;
            border: 1px solid #cbd5e1;
            border-radius: 6px;
            font-size: 15px;
        }
        .error {
            color: #dc2626;
            font-size: 13px;
            display: block;
            margin-top: 4px;
        }
        button {
            width: 100%;
            background-color: #2563eb;
            color: white;
            border: none;
            padding: 12px;
            border-radius: 6px;
            font-size: 15px;
            font-weight: 600;
            cursor: pointer;
        }
        button:hover {
            background-color: #1d4ed8;
        }
        .confirmation-box {
            background-color: #ecfdf5;
            border: 1px solid #6ee7b7;
            color: #065f46;
            padding: 18px;
            border-radius: 8px;
            margin-bottom: 18px;
        }
        .confirmation-box h3 {
            margin-top: 0;
        }
    </style>
</head>
<body>

    <div class="card">
        <h2>Student Registration (PHP Server)</h2>

        <?php if ($isSubmitted): ?>
            <!-- Server-Side Confirmation Message -->
            <div class="confirmation-box">
                <h3>Registration Confirmed!</h3>
                <p>Thank you, <strong><?php echo $fullname; ?></strong>. Your details were validated on the server:</p>
                <ul>
                    <li><strong>Email:</strong> <?php echo $email; ?></li>
                    <li><strong>Phone:</strong> <?php echo $phone; ?></li>
                    <li><strong>Branch:</strong> <?php echo $branch; ?></li>
                </ul>
            </div>
        <?php endif; ?>

        <form action="<?php echo htmlspecialchars($_SERVER["PHP_SELF"]); ?>" method="post" novalidate>
            <div class="form-group">
                <label for="fullname">Full Name</label>
                <input type="text" id="fullname" name="fullname" value="<?php echo $fullname; ?>" placeholder="Enter full name">
                <span class="error"><?php echo $errors["fullname"] ?? ""; ?></span>
            </div>

            <div class="form-group">
                <label for="email">Email Address</label>
                <input type="email" id="email" name="email" value="<?php echo $email; ?>" placeholder="student@example.com">
                <span class="error"><?php echo $errors["email"] ?? ""; ?></span>
            </div>

            <div class="form-group">
                <label for="phone">Mobile Number (10 digits)</label>
                <input type="tel" id="phone" name="phone" value="<?php echo $phone; ?>" placeholder="9876543210">
                <span class="error"><?php echo $errors["phone"] ?? ""; ?></span>
            </div>

            <div class="form-group">
                <label for="branch">Department</label>
                <select id="branch" name="branch">
                    <option value="">-- Select Branch --</option>
                    <option value="CSE" <?php if ($branch === "CSE") echo "selected"; ?>>Computer Science &amp; Engineering (CSE)</option>
                    <option value="ECE" <?php if ($branch === "ECE") echo "selected"; ?>>Electronics &amp; Communication (ECE)</option>
                    <option value="EE"  <?php if ($branch === "EE")  echo "selected"; ?>>Electrical Engineering (EE)</option>
                    <option value="ME"  <?php if ($branch === "ME")  echo "selected"; ?>>Mechanical Engineering (ME)</option>
                </select>
                <span class="error"><?php echo $errors["branch"] ?? ""; ?></span>
            </div>

            <button type="submit">Submit to PHP Server</button>
        </form>
    </div>

</body>
</html>
