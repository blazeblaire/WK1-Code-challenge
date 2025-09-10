// Challenge 1: Student Grade Generator
// Write a program that prompts the user to input student marks

function gradegenerator(marks) {
    const input = ("Enter marks: ");
    const score = Number(marks);

    let grade;
    if (marks >= 0 && marks < 40) {
        grade = "E";

    } else if (marks >= 40 && marks <= 49) {
        grade = "D";

    } else if (marks >= 49 && marks <= 59) {
        grade = "C"
    } else if (marks >= 60 && marks <= 79) {
        grade = "B"
    } else if (marks >= 79 && marks <= 100) {
        grade = "A"
    }

    console.log(`You've got an ${grade}`);
}
gradegenerator(30);