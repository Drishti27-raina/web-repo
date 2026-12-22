<?php

$db_user="root";
$db_pass="root";
$db_server="localhost";
$db_name="student_db";
try{
    $conn=mysqli_connect($db_server,$db_user,$db_pass,$db_name);
    echo "You are connected <br>";
}
catch(mysqli_sql_exception $e){
    echo "You are not connected :".$e->getMessage()."<br>";
}


?>