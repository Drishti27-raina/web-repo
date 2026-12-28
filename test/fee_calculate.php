<?php 

$name="Drishti";
$department="cse";
$fee=25000;
$sem=3;
$discount=10;
function calculateTution( int $fee,$sem=2){
    return $fee*$sem;
}
function calculateDiscount( int $fee, $discount){
    return (float)($fee*$discount)/100;
}
function calculateFinalFee( int $toatlfee,$discount){
    return $toatlfee-$discount;
}
function displayStudent( string $name, string $department){
    echo "Name : {$name} <br> Department:{$department} <br>";
}
function Reciept( string $name, float $total){
    echo "Name : {$name} <br> Total fee:{$total} <br>";
}

$Tution=calculateTution($fee,2);
$Discount_applied=calculateDiscount($Tution,10);
$Finalfee=calculateFinalFee($Tution,$Discount_applied);
displayStudent("Drishti Raina","CSE");
Reciept("Drishti Raina",$Finalfee);





?>