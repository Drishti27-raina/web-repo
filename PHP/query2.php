<?php
include("database.php");
$sql="SELECT user_id,username,email ,created_at from users";
$result=mysqli_query($conn,$sql);
if(mysqli_num_rows($result)>0){
    while($row=mysqli_fetch_assoc($result)){
        echo "Id:".$row["user_id"]."|";
        echo "Username:".$row["username"]."|";
        echo "Email:".$row["email"]."|" ."<br>";
        
    }
}
else{
    echo "No user found";
}
mysqli_close($conn);

?>