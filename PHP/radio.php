<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <form action="radio.php" method="post">
    <input type="radio"  name="defence" value="army" >ARMY<br>
    <input type="radio"  name="defence" value="air" >AIR FORCE<br>
    <input type="radio"  name="defence" value="navy" >NAVY<br>
    <input type="submit" name="confirm" value="confirm">
    </form>

</body>
</html>

<?php


if(isset ($_POST["confirm"])){

    $defence=null;
    if(isset($_POST["defence"])){
        $defence=$_POST["defence"];
    }
    // if($defence=="army"){
    //     echo "You selected army to serve";
    // }
    // elseif ($defence=="air"){
    //     echo "You selected air force to serve";
    // }
    // elseif ($defence=="navy"){
    //     echo"You selected navy to serve";
    // }
    // else{
    //     echo "Select something to serve";
    // }


    //using switch

    switch($defence){
        case "army":
            echo "You selcted ARMY ";
            break;
        case "air":
            echo "You selcted AIR FORCE ";
            break;
        case "navy":
            echo "You selcted NAVY ";
            break;  
        default:
             echo "please select something";
             break;      
    }
    


}

?>