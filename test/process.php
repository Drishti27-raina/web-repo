<?php 
if($_SERVER['REQUEST_METHOD']==='POST'){
    $name=$_POST['name'];
    $roll=$_POST['rollno'];
    $department=$_POST['department'];
    $sem=$_POST['sem'];
 
   echo "<h1>STUDENT DETAILS </h1>";
  echo "Name: " . htmlspecialchars($name) . "<br>";
echo "Roll No: " . htmlspecialchars($roll) . "<br>";
echo "Department: " . htmlspecialchars($department) . "<br>";
echo "Semester: " . htmlspecialchars($sem) . "<br>";
}
echo $_SERVER['SERVER_NAME'];
echo $_SERVER['SERVER_PORT'];
echo $_SERVER['REQUEST_METHOD'];
echo $_SERVER['PHP_SELF'];







?>