<?php

include("database.php");

$username="Drishti";
$email="raghav@gmail.com";
$hash=password_hash("5657",PASSWORD_DEFAULT);

$sql="INSERT INTO users (username,email,password_hash) VALUES('$username','$email','$hash')";
try{
    mysqli_query($conn,$sql);
    echo"Values inserted successfulyy!! .<br>";
}
catch(mysqli_sql_exception $e){
    echo $e->getMessage();
}
mysqli_close($conn);
?>