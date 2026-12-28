<?php 
$student=['Drishti','Raghav','khushboo','Mehak','Shashi','Radhay'];
$details=["name"=>"laksh",
           "rollno"=>"2512010","department"=>"cse","sem"=>"3rd"];
$all=[["Name"=>"d","marks"=>98],["name"=>"r","marks"=>99],["name"=>"s","marks"=>97]];
foreach($details as $key=>$value){
    echo $key ."=".$value."<br>";
}  
echo count($student)."<br>";
echo in_array("Drishti",$student,true)."<br>";
array_push($student,"Ankush");
print_r($student);
$total=0;
for($i=0;$i<3;$i++){
    $total+=$all[$i]["marks"];
}
$avg=(float)$total/3;
echo $avg;






?>