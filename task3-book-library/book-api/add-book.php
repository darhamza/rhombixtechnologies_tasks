<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

include "db.php";

// Get POST data
$data = json_decode(file_get_contents("php://input"), true);

$title = $data['title'] ?? '';
$author = $data['author'] ?? '';
$category = $data['category'] ?? '';
$isbn = $data['isbn'] ?? '';
$total_copies = $data['total_copies'] ?? 0;

$sql = "INSERT INTO books (title, author, category, isbn, total_copies)
        VALUES ('$title', '$author', '$category', '$isbn', $total_copies)";

if(mysqli_query($conn, $sql)){
    echo json_encode(["message"=>"Book added successfully"]);
}else{
    echo json_encode(["message"=>"Failed to add book"]);
}
?>
