<?php 
setcookie("fav_food","Parantha",time()+(86400),"/");

if(isset($_COOKIE["fav_food"])){
    echo "Buy some hot {$_COOKIE["fav_food"]} <br>";
}
else{
    echo "OOPS !! no favorite foodd known";
}
$timestamp=time();
echo $timestamp;//in milliseconds till jan 1 1970 milliseconds are used because time can be added ,subtracted,multiplied easily
echo date("Y-m-d H:i:s",$timestamp);  //in readable format
?>