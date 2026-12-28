<?php
$Names=['Drishti','Raina','From','Jammu'];
echo"<h1> Attend your rollcalls</h1>";
for($i=0;$i<=10;$i++){

    echo "Student {$i} .<br>";

}
echo "<h1> Countdown </h1>";
$i=10;
while($i>=1){
    echo "Student {$i} .<br>";
    $i--;
}
$i=0;
do{
    echo"Hola Drishti";
}
while($i>10);
echo "<h1> Skipping 4</h1>";
for($i=0;$i<10;$i++){
    if($i==4){
        echo"hlo";
        continue;
    }
}

foreach($Names as $name){
    echo "{$name} .<br>";
}




?>