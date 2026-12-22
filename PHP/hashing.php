<?php
$password="drTHEgreat";
$hash=password_hash($password,PASSWORD_DEFAULT);
echo $hash."<br>";
if(password_verify("DRthegreat",$hash)){
    echo "You are logged in";
}
else{
    echo"incorrect password";
}
?>