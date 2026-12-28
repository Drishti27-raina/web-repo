```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>College Trip Registration</title>
</head>
<body>

    <h1>College Trip Registration</h1>

    <form action="process.php" method="POST">

        <label for="name">Name:</label>
        <input type="text" id="name" name="name"
               placeholder="Enter your name" required>
        <br><br>

        <label for="rollno">Roll No:</label>
        <input type="text" id="rollno" name="rollno"
               placeholder="Enter your roll number" required>
        <br><br>

        <label for="department">Department:</label>
        <select name="department" id="department" required>
            <option value="" disabled selected>
                Select your department
            </option>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="CIVIL">CIVIL</option>
            <option value="MCE">MCE</option>
        </select>
        <br><br>

        <label>Going on a trip?</label>
        <input type="radio" name="trip" value="yes" required> YES
        <input type="radio" name="trip" value="no"> NO
        <br><br>

        <label for="people">Number of people:</label>
        <input type="number" id="people" name="people"
               min="1" max="20" value="1" required>
        <br><br>

        <label>Transport preference:</label>
        <input type="radio" name="transport" value="bus" required> BUS
        <input type="radio" name="transport" value="private"> PRIVATE
        <br><br>

        <button type="submit" name="submit">SUBMIT</button>

    </form>

</body>
</html>
```