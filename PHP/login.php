<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <form action="login.php" method="post">
        <label>Username:</label>
        <input type="text" name="username"><br>
        <label>Password:</label>
        <input type="password" name="password"><br>
        <input type="submit"  name="submit" value="Log in"><br>


    </form>
</body>
</html>

<?php


 
 foreach($_POST as $key => $value){
    echo "{$key} => {$value} <br>";
 }

if(isset($_POST["submit"])){
    $user=$_POST["username"];
    $pass=$_POST["password"];
    
    if(empty($user)){
        echo"HEY GIRL! ENTER YOUR NAME";

    }
    elseif (empty($pass)){
        echo"HEY GIRL! ENTER YOUR PASSWORD";
        
    }
    else{
        echo"HELLO 😍 {$user}";

    }
}
?>