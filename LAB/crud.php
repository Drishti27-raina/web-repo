<?php
require_once "db_connect.php";

$message = "";
$editMode = false;
$editId = 0;
$name = "";
$email = "";
$branch = "";

// 1. CREATE: Insert a new student record
if (isset($_POST["add_student"])) {
    $name   = trim($_POST["name"]);
    $email  = trim($_POST["email"]);
    $branch = trim($_POST["branch"]);

    if (!empty($name) && !empty($email) && !empty($branch)) {
        try {
            $stmt = $conn->prepare("INSERT INTO students_crud (name, email, branch) VALUES (?, ?, ?)");
            $stmt->bind_param("sss", $name, $email, $branch);
            $stmt->execute();
            $stmt->close();
            $message = "Student record added successfully!";
            $name = $email = $branch = "";
        } catch (mysqli_sql_exception $e) {
            $message = "Error: " . $e->getMessage();
        }
    }
}

// 2. DELETE: Delete a student record by ID
if (isset($_GET["delete"])) {
    $id = (int) $_GET["delete"];
    $stmt = $conn->prepare("DELETE FROM students_crud WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $stmt->close();
    header("Location: crud.php?msg=deleted");
    exit();
}

// Load existing record into form when Edit button is clicked
if (isset($_GET["edit"])) {
    $editMode = true;
    $editId = (int) $_GET["edit"];
    $stmt = $conn->prepare("SELECT * FROM students_crud WHERE id = ?");
    $stmt->bind_param("i", $editId);
    $stmt->execute();
    $result = $stmt->get_result();
    if ($row = $result->fetch_assoc()) {
        $name   = $row["name"];
        $email  = $row["email"];
        $branch = $row["branch"];
    }
    $stmt->close();
}

// 3. UPDATE: Save modified student record
if (isset($_POST["update_student"])) {
    $editId = (int) $_POST["id"];
    $name   = trim($_POST["name"]);
    $email  = trim($_POST["email"]);
    $branch = trim($_POST["branch"]);

    $stmt = $conn->prepare("UPDATE students_crud SET name = ?, email = ?, branch = ? WHERE id = ?");
    $stmt->bind_param("sssi", $name, $email, $branch, $editId);
    $stmt->execute();
    $stmt->close();
    header("Location: crud.php?msg=updated");
    exit();
}

if (isset($_GET["msg"])) {
    if ($_GET["msg"] === "deleted") $message = "Student record deleted.";
    if ($_GET["msg"] === "updated") $message = "Student record updated successfully!";
}

// 4. READ: Fetch all student records
$students = $conn->query("SELECT * FROM students_crud ORDER BY id DESC");
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PHP & MySQL CRUD - Practical 11</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background-color: #f1f5f9;
            color: #1e293b;
            padding: 30px 16px;
        }
        .container {
            max-width: 850px;
            margin: 0 auto;
        }
        .card {
            background: #ffffff;
            padding: 24px;
            border-radius: 10px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
            margin-bottom: 24px;
        }
        h2 {
            margin-top: 0;
            color: #1e3a8a;
        }
        .alert {
            background-color: #dbeafe;
            color: #1e3a8a;
            padding: 10px 14px;
            border-radius: 6px;
            margin-bottom: 16px;
            font-weight: 600;
        }
        .form-row {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
        }
        input, select {
            flex: 1;
            min-width: 180px;
            padding: 10px;
            border: 1px solid #cbd5e1;
            border-radius: 6px;
            font-size: 14px;
        }
        button, .btn {
            padding: 10px 16px;
            border: none;
            border-radius: 6px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            text-decoration: none;
            display: inline-block;
        }
        .btn-primary { background-color: #2563eb; color: white; }
        .btn-warning { background-color: #f59e0b; color: white; padding: 6px 10px; }
        .btn-danger  { background-color: #ef4444; color: white; padding: 6px 10px; }
        .btn-cancel  { background-color: #64748b; color: white; }
        table {
            width: 100%;
            border-collapse: collapse;
        }
        th, td {
            padding: 12px;
            border-bottom: 1px solid #e2e8f0;
            text-align: left;
        }
        th {
            background-color: #1e3a8a;
            color: white;
        }
    </style>
</head>
<body>

    <div class="container">
        <!-- Create / Update Form -->
        <div class="card">
            <h2><?php echo $editMode ? "Edit Student Record" : "Add New Student (CRUD)"; ?></h2>

            <?php if (!empty($message)): ?>
                <div class="alert"><?php echo htmlspecialchars($message); ?></div>
            <?php endif; ?>

            <form method="post" action="crud.php" class="form-row">
                <input type="hidden" name="id" value="<?php echo $editId; ?>">

                <input type="text" name="name" placeholder="Student Name" value="<?php echo htmlspecialchars($name); ?>" required>
                <input type="email" name="email" placeholder="Email Address" value="<?php echo htmlspecialchars($email); ?>" required>
                <select name="branch" required>
                    <option value="">Select Branch</option>
                    <option value="CSE" <?php if ($branch === "CSE") echo "selected"; ?>>CSE</option>
                    <option value="ECE" <?php if ($branch === "ECE") echo "selected"; ?>>ECE</option>
                    <option value="EE"  <?php if ($branch === "EE")  echo "selected"; ?>>EE</option>
                    <option value="ME"  <?php if ($branch === "ME")  echo "selected"; ?>>ME</option>
                </select>

                <?php if ($editMode): ?>
                    <button type="submit" name="update_student" class="btn-primary">Update</button>
                    <a href="crud.php" class="btn btn-cancel">Cancel</a>
                <?php else: ?>
                    <button type="submit" name="add_student" class="btn-primary">Add Student</button>
                <?php endif; ?>
            </form>
        </div>

        <!-- Read Table -->
        <div class="card">
            <h2>Registered Students List</h2>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Full Name</th>
                        <th>Email</th>
                        <th>Branch</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <?php if ($students->num_rows > 0): ?>
                        <?php while ($row = $students->fetch_assoc()): ?>
                            <tr>
                                <td><?php echo $row["id"]; ?></td>
                                <td><?php echo htmlspecialchars($row["name"]); ?></td>
                                <td><?php echo htmlspecialchars($row["email"]); ?></td>
                                <td><?php echo htmlspecialchars($row["branch"]); ?></td>
                                <td>
                                    <a href="crud.php?edit=<?php echo $row["id"]; ?>" class="btn btn-warning">Edit</a>
                                    <a href="crud.php?delete=<?php echo $row["id"]; ?>" class="btn btn-danger" onclick="return confirm('Delete this record?');">Delete</a>
                                </td>
                            </tr>
                        <?php endwhile; ?>
                    <?php else: ?>
                        <tr>
                            <td colspan="5">No student records found. Add one above!</td>
                        </tr>
                    <?php endif; ?>
                </tbody>
            </table>
        </div>
    </div>

</body>
</html>
