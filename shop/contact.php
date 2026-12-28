<?php
require "db.php";

$name = field($_POST, "name", 100);
$email = field($_POST, "email", 150);
$subject = field($_POST, "subject", 150);
$message = field($_POST, "message", 5000);

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    reply(false, "Please enter a valid email.", [], 400);
}

$stmt = $conn->prepare("INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)");
$stmt->bind_param("ssss", $name, $email, $subject, $message);
$stmt->execute();

reply(true, "Thank you! Your message has been sent.");
