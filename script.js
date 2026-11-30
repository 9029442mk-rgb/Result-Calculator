
const inputs = [
    "english",
    "maths",
    "science",
    "computer",
    "punjabi"
];

// Select all input elements
const fields = inputs.map(id =>
    document.getElementById(id)
);

// Live progress bar
fields.forEach(input => {
    input.addEventListener("input", updateProgress);
});

function updateProgress() {

    let completed = 0;

    fields.forEach(input => {

        let value = input.value;

        if (
            value.trim() !== "" &&
            Number(value) >= 0 &&
            Number(value) <= 100
        ) {
            completed++;
        }

    });

    let percent = (completed / 5) * 100;

    document.getElementById("progress").style.width =
        percent + "%";

    document.getElementById("progressText").innerText =
        completed + "/5";
}


// Calculate button
document.getElementById("calculate")
.addEventListener("click", calculateResult);

function calculateResult() {

    let marks = [];

    // Get marks from all inputs
    for (let input of fields) {

        let value = input.value;

        if (value.trim() === "") {
            alert("Please enter all subject marks!");
            return;
        }

        let number = Number(value);

        if (!Number.isFinite(number) ||
            number < 0 || number > 100) {
            alert("Enter valid marks between 0 and 100!");
            return;
        }

        marks.push(number);
    }

    // Calculate total
    let total = 0;

    for (let mark of marks) {
        total = total + mark;
    }

    // Calculate percentage
    let percentage = total / 5;

    // Calculate grade
    let grade;

    if (percentage >= 90) {
        grade = "A Grade";
    }
    else if (percentage >= 75) {
        grade = "B Grade";
    }
    else if (percentage >= 60) {
        grade = "C Grade";
    }
    else {
        grade = "D Grade";
    }

    // Display result
    document.getElementById("total").innerText =
        total + "/500";

    document.getElementById("percentage").innerText =
        percentage.toFixed(2) + "%";

    document.getElementById("grade").innerText =
        grade;

    let status = document.getElementById("status");

    if (percentage >= 33) {
        status.innerText = "Congratulations! You Passed!";
        status.style.background = "#e7f8ed";
        status.style.color = "#23834b";
    }
    else {
        status.innerText = "You Failed. Keep Practising!";
        status.style.background = "#ffe8e8";
        status.style.color = "#c03939";
    }

    document.getElementById("result")
    .classList.remove("hidden");
}


// Reset button
document.getElementById("reset")
.addEventListener("click", function() {

    fields.forEach(input => {
        input.value = "";
    });

    document.getElementById("progress").style.width =
        "0%";

    document.getElementById("progressText").innerText =
        "0/5";

    document.getElementById("result")
    .classList.add("hidden");

});