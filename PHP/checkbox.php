<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
      
   <form method="post" action="checkbox.php">
    <input type="checkbox" name="pink" >PINK<br>
    <input type="checkbox" name="purple" >PURPLE<br>
    <input type="checkbox" name="green" >GREEN<br>
    <input type="submit" name="submit"><br>

   </form>

</body>
</html>

<?php

 if(isset($_POST["submit"])){
    if (isset($_POST["pink"])){
        echo"pink <br>";
    }
    if(isset($_POST["purple"])){
        echo "purple <br>";
    }
    if(isset($_POST["green"])){
        echo "green <br>";
    }
    if(empty($_POST["pink"])){
        echo" NO pink";
    }
    if(empty($_POST["purple"])){
        echo" NO purple";
    }
    if(empty($_POST["green"])){
        echo" NO green";
    }
 }


?>