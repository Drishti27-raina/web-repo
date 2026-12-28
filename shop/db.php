<?php
// Change these to match your MySQL login
$host = "localhost";
$user = "root";
$password = "root";
$database = "shop";

// Password for admin.php (choose your own)
$adminPassword = "Drishti27@";

// admin.php shows a normal page, so it skips the JSON rules below
if (!defined("ADMIN_PAGE")) {
    header("Content-Type: application/json");
}

function reply($success, $message, $extra = [], $status = 200) {
    http_response_code($status);
    echo json_encode(["success" => $success, "message" => $message] + $extra);
    exit;
}

// Read a text value, and stop if it is empty or too long
function field($data, $key, $max) {
    $value = $data[$key] ?? "";
    $value = is_string($value) ? trim($value) : "";

    if ($value === "" || mb_strlen($value) > $max) {
        reply(false, "Please check the $key field.", [], 400);
    }
    return $value;
}

// Show a short message to visitors and keep the details in the server log
if (!defined("ADMIN_PAGE")) {

set_exception_handler(function ($error) {
    error_log($error->getMessage());
    reply(false, "Something went wrong. Please try again.", [], 500);
});

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    reply(false, "Invalid request.", [], 405);
}

}

$conn = new mysqli($host, $user, $password, $database);
$conn->set_charset("utf8mb4");
