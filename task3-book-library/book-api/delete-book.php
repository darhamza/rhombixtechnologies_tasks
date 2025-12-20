<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS, DELETE");
header("Access-Control-Allow-Headers: Content-Type");

include "db.php";

$data = json_decode(file_get_contents("php://input"), true);
$id = (int)($data['id'] ?? 0);

if ($id <= 0) {
    echo json_encode(["message" => "Invalid book ID"]);
    exit;
}

$sql = "DELETE FROM books WHERE id=$id";

if(mysqli_query($conn, $sql)){
    echo json_encode(["message"=>"Book deleted successfully"]);
}else{
    echo json_encode(["message"=>"Failed to delete book"]);
}
?>
