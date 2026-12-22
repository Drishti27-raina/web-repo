<?php
$host = "127.0.0.1";
$user = "root";
$pass = "root"; // Enter your MySQL root password here if set
$dbname = "student_db";



try {
    $conn = new mysqli($host, $user, $pass, $dbname);
   
} catch (mysqli_sql_exception $e) {
    die("Database Connection Failed: " . $e->getMessage());
}
?>
