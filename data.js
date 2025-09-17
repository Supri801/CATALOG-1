const fs = require('fs');


fs.readFile('data.json', 'utf8', (err, data) => {
    if (err) {
        console.error("Error reading file:", err);
        return;
    }
    try {
        const params = JSON.parse(data); 

        const { a, b, c, n, x } = params;

        const y = a * Math.pow(x, n) + b * Math.pow(x, n - 4) + c;

        console.log("The value of y is:", y);

        const subtraction = y - c;
        console.log("Result of y - c is:", subtraction);

        console.log("The value of c is:", c);

    } catch (parseErr) {
        console.error("Error parsing JSON:", parseErr);
    }
});