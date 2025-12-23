// ============ ARRAYS BASIC  ===========

let arry = [];

let arryString = ["Hello", "Student", "JavaScript"];

let arryNumber = [30, 50, 30];

let arryBoolean = [true, false];

let arryMix = ["hello", "student", 30, 40, true, false];


// ============= QUALIFICATIONS ============

let arryQualification = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil", "PhD"];

document.write("<h2>Qualifications</h2>");

for (let i = 0; i < arryQualification.length; i++) {
    document.write(`${i + 1}  ${arryQualification[i]}  <br>`);
}


// =============== STUDENTS RESULT ==============

let students = ["Ali", "Zain", "Ahmed"];
let scores = [420, 350, 480];
let totalMarks = 500;

for (let i = 0; i < scores.length; i++) {
    let percentage = (scores[i] / totalMarks) * 100;
    document.write(
        "Score of " + students[i] + " is " + scores[i] +
        ". Percentage: " + percentage + "%<br>"
    );
}


// ============= COLORS ARRAY =============

let colors = ["red", "blue", "green", "yellow"];
console.log(colors);

let newColorStart = prompt("Enter color to add at start");
colors.unshift(newColorStart);
console.log(colors);

let newColorEnd = prompt("Enter color to add at end");
colors.push(newColorEnd);
console.log(colors);

colors.shift();
console.log(colors);

colors.pop();
console.log(colors);

let index = +prompt("Enter index to add color");
let colorName = prompt("Enter color name");
colors.splice(index, 0, colorName);
console.log(colors);

let delIndex = +prompt("Enter index to delete color");
let delCount = +prompt("How many colors to delete");
colors.splice(delIndex, delCount);
console.log(colors);


// ========== CITIES COPY ==========


let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
let selectedCities = cities.slice(0, 3);
console.log(selectedCities);


// ========== JOIN ARRAY ==========

let arrys = ["this", "is", "my cat"];
let singleString = arrys.join(" ");
console.log(singleString);


// ========= FIFO =========

let fifoArray = [];

fifoArray.push("first");
fifoArray.push("second");
fifoArray.push("third");
fifoArray.push("fourth");

let fifoFirst = fifoArray.shift();
console.log(fifoFirst);
console.log(fifoArray);


// ========== LIFO =========

let lifoArray = [];

lifoArray.unshift("first");
lifoArray.unshift("second");
lifoArray.unshift("third");
lifoArray.unshift("fourth");

let lifoFirst = lifoArray.pop();
console.log(lifoFirst);
console.log(lifoArray);


// =============== DROPDOWN ===============

let manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

document.write("<select>");

for (let brand of manufacturers) {
    document.write("<option>" + brand + "</option>");
}

document.write("</select>");



