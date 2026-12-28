<?php

if ($_SERVER['REQUEST_METHOD'] === 'GET') {

    $rollno = $_GET['rollno'] ?? '';

    echo "Student Roll Number: " . htmlspecialchars($rollno);

}

?>