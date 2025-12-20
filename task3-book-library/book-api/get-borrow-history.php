<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include "db.php";

$sql = "SELECT bh.id, b.title, bh.borrower_name, bh.borrowed_at
        FROM borrow_history bh
        JOIN books b ON bh.book_id = b.id
        ORDER BY bh.borrowed_at DESC";

$result = mysqli_query($conn, $sql);
$history = [];
while($row = mysqli_fetch_assoc($result)){
    $history[] = $row;
}

echo json_encode($history);
?>
