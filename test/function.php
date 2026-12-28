
<?php

$fee = 500;
$charges = 200;
$transCharges = 100;

function calculatefee($transport, $people, $fee, $charges, $transCharges) {

    if ($transport === 'bus') {
        return $people * ($fee + $charges);
    } else {
        return $people * ($fee + $transCharges);
    }

}

$busTotal = calculatefee('bus', 3, $fee, $charges, $transCharges);

$privateTotal = calculatefee('private', 3, $fee, $charges, $transCharges);

echo "Bus total for 3 people: ₹" . $busTotal . "<br>";

echo "Private total for 3 people: ₹" . $privateTotal;

?>