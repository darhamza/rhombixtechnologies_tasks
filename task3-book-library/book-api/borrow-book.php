<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$conn = new mysqli("localhost", "root", "", "book_library");

if ($conn->connect_error) {
    echo json_encode(["db_error" => $conn->connect_error]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["error" => "No JSON received"]);
    exit;
}

$book_id = (int)($data['book_id'] ?? 0);
$borrower_name = trim($data['borrower_name'] ?? '');

if ($book_id === 0 || $borrower_name === '') {
    echo json_encode(["error" => "Invalid input", "data" => $data]);
    exit;
}

$stmt = $conn->prepare(
    "INSERT INTO borrow_history (book_id, borrower_name) VALUES (?, ?)"
);

if (!$stmt) {
    echo json_encode(["prepare_error" => $conn->error]);
    exit;
}

$stmt->bind_param("is", $book_id, $borrower_name);

if ($stmt->execute()) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["execute_error" => $stmt->error]);
}
