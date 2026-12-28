```php
<?php

$fee = 500;
$charges = 200;
$transCharge = 100;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    // Receive form data
    $name = trim($_POST['name'] ?? '');
    $rollno = trim($_POST['rollno'] ?? '');
    $department = $_POST['department'] ?? '';
    $trip = $_POST['trip'] ?? '';
    $people = $_POST['people'] ?? '';
    $transport = $_POST['transport'] ?? '';

    // Basic server-side validation
    if (
        $name === '' ||
        $rollno === '' ||
        $department === '' ||
        $trip === '' ||
        $transport === '' ||
        !is_numeric($people) ||
        (int)$people < 1 ||
        (int)$people > 20
    ) {
        echo "Please enter all details correctly.";

    } elseif ($trip === 'no') {

        echo "You have not registered for the trip.";

    } elseif ($trip === 'yes') {

        $people = (int)$people;

        // Display student details
        echo "<h2>Trip Registration Successful!</h2>";

        echo "Name: " . htmlspecialchars($name) . "<br>";
        echo "Roll No: " . htmlspecialchars($rollno) . "<br>";
        echo "Department: " . htmlspecialchars($department) . "<br>";
        echo "Total People: {$people}<br>";
        echo "Transport: " . htmlspecialchars($transport) . "<br><hr>";

        // Calculate bus charges
        if ($transport === 'bus') {

            $total = $people * ($fee + $charges);

            echo "Trip fee per person: ₹{$fee}<br>";
            echo "Bus charges per person: ₹{$charges}<br>";

        }

        // Calculate private transport charges
        elseif ($transport === 'private') {

            $total = $people * ($fee + $transCharge);

            echo "Trip fee per person: ₹{$fee}<br>";
            echo "Private transport charges per person: ₹{$transCharge}<br>";

        }

        else {
            echo "Invalid transport selection.";
            exit;
        }

        echo "<hr>";
        echo "<h3>Total amount: ₹{$total}</h3>";

    } else {

        echo "Invalid trip selection.";

    }

}

?>
```