<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = (int)($data['id'] ?? 0);
$title = $data['title'] ?? '';
$author = $data['author'] ?? '';
$category = $data['category'] ?? '';
$total_copies = (int)($data['total_copies'] ?? 0);

if ($id <= 0) {
    echo json_encode(["message" => "Invalid ID"]);
    exit;
}

$sql = "UPDATE books 
        SET title='$title',
            author='$author',
            category='$category',
            total_copies=$total_copies
        WHERE id=$id";

if (mysqli_query($conn, $sql)) {
    echo json_encode(["message" => "Book updated successfully"]);
} else {
    echo json_encode(["message" => "Update failed"]);
}
?>
