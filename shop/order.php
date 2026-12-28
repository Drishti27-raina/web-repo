<?php
require "db.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!is_array($data) || empty($data["items"]) || !is_array($data["items"])) {
    reply(false, "Your cart is empty.", [], 400);
}

$name = field($data, "name", 100);
$email = field($data, "email", 150);
$phone = field($data, "phone", 10);
$address = field($data, "address", 500);

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || !preg_match('/^[0-9]{10}$/', $phone)) {
    reply(false, "Please check your email and phone number.", [], 400);
}

// Prices come from the database, never from the browser
$find = $conn->prepare("SELECT name, price FROM products WHERE id = ?");
$items = [];
$total = 0;

foreach ($data["items"] as $item) {
    $id = (string) ($item["id"] ?? "");
    $quantity = (int) ($item["quantity"] ?? 0);

    $find->bind_param("s", $id);
    $find->execute();
    $product = $find->get_result()->fetch_assoc();

    if (!$product || $quantity < 1 || $quantity > 99) {
        reply(false, "An item in your cart is not valid.", [], 400);
    }

    $items[] = ["id" => $id, "name" => $product["name"], "quantity" => $quantity, "price" => $product["price"]];
    $total += $product["price"] * $quantity;
}

// Save the order and its items together
$conn->begin_transaction();

$stmt = $conn->prepare("INSERT INTO orders (name, email, phone, address, total) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("ssssi", $name, $email, $phone, $address, $total);
$stmt->execute();
$orderId = $conn->insert_id;

$stmt = $conn->prepare("INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)");

foreach ($items as $item) {
    $stmt->bind_param("isii", $orderId, $item["id"], $item["quantity"], $item["price"]);
    $stmt->execute();
}

$conn->commit();

reply(true, "Order placed.", ["order" => [
    "id" => "DL" . $orderId,
    "customer" => $name,
    "total" => $total,
    "items" => $items
]]);
