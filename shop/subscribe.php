<?php
require "db.php";

$email = field($_POST, "email", 150);

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    reply(false, "Please enter a valid email.", [], 400);
}

// IGNORE skips an email that is already saved
$stmt = $conn->prepare("INSERT IGNORE INTO subscribers (email) VALUES (?)");
$stmt->bind_param("s", $email);
$stmt->execute();

reply(true, "Thank you for subscribing!");
