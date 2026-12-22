<?php
include("database.php");
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <form action="<?php  htmlspecialchars( $_SERVER["PHP_SELF"]) ?> " method="post">
        <h2>REGISTER HERE</h2>
        Username:<br>
        <input type="text" name="username"><br>
        Password:<br>
        <input type="password" name="password"><br>
        Email:<br>
        <input type="email" name="email"><br>
        <button type="submit" name="login">Register</button><br>
    </form>
</body>
</html>
<?php


if($_SERVER["REQUEST_METHOD"]=="POST"){
    $username=filter_input(INPUT_POST,"username",FILTER_SANITIZE_SPECIAL_CHARS);
    $password=filter_input(INPUT_POST,"password",FILTER_SANITIZE_NUMBER_INT);
    $email=filter_input(INPUT_POST,"email",FILTER_SANITIZE_EMAIL);
    


    if(empty($username)){
        echo "Enter username";
    }
    elseif(empty($password)){
        echo "Enter password";
    }
    else{
        $hash=password_hash($password,PASSWORD_DEFAULT);
        $sql="INSERT INTO users(username,password_hash) VALUES('$username','$hash')";
        mysqli_query($conn,$sql);
        echo"Registered successfully";
    }
}
mysqli_close($conn);
?>