<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <form action="conditional.php" method="post">
        <h1>Student Result Management System</h1>
        Name:
        <input type="text" name="name" placeholder="Enter your name" required>
        Science_MArks:
        <input type="number" name="Science" step="0.01" required>
        Hindi_MArks:
        <input type="number" name="Hindi" step="0.01" required>
        Maths_MArks:
        <input type="number" name="Maths"  step="0.01" required>
        <button type="submit" name="Submit" >SUBMIT</button>

        

        


    </form>
    
</body>
</html>
<?php
if($_SERVER["REQUEST_METHOD"]==="POST"){
    $name=$_POST['name'];
    $Science=$_POST['Science'];
    $Hindi=$_POST['Hindi'];
    $Maths=$_POST['Maths'];
    $total=$Science + $Hindi + $Maths;
    $grade=null;
    if($total>=95){
        $grade='A';
    }
    elseif($total>=80){
        $grade='B';

    }
    elseif($total>=65){
        $grade='C';
    }
    elseif($total>=45){
        $grade='D';
    }
    else{
        $grade='E';
    }
    echo "Name= {$name} and your Grade={$grade}";

    
    

}






?>