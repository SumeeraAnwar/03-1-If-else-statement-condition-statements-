// Question:01 Speed Limit Warning
// Given a speed, print:

// "Too slow" if below 30
// "Safe speed" if between 30 and 60
// "Speeding" if between 61 and 100
// "Dangerously fast" if over 100

var speed = prompt("Enter your speed:");
speed = Number(speed);

if(speed < 30){
    console.log("Too slow");
}else if(speed >= 30 && speed <= 60){
    console.log("Safe speed");
}else if(speed >= 61 && speed <= 100){
    console.log("Speeding");
}else {
    console.log("Dangerously");
}




// Question: 02 Library Book Return Fine
// Given number of late days, calculate the fine:

// 0 days: $0
// 1–5 days: $1 per day
// 6–10 days: $2 per day
// 11+ days: $5 per day

var days = prompt("Enter your late days:");
days = Number(days);

if (days === 0){
    console.log("0$ fine");
}else if (days > 0 && days <= 5) {
    console.log("$1 per day fine " , "total fine == >" + 1 * days);
}else if(days >= 6 && days <=10){
    console.log("$2 per day fine" , "total fine == >" + 2 * days);
}else if (days >= 11){
    console.log("$5 per day fine", "total fine ==>" + 5 * days);
}else {
    console.log("Invalid numbers");
}




// Question: 3  Event Entry Eligibility
// Check if a person (with age and ticket) can enter:
// Must be 18 or older
// Must have a valid ticket

var age = prompt("Enter your age:");
var ticket = prompt("Do you have a ticket? (yes/no)");
 
age = Number(age);

if(age >= 18 && ticket === "yes"){
    console.log("You eligible for this show.");
}else {
    console.log("You are illegible for this show.");
}



// Question: 4 Smartphone Battery Status
// Given battery percentage, print:

// 80–100: "Fully charged"
// 50–79: "Good battery"
// 20–49: "Low battery"
// Below 20: "Charge now!"


var percentage = prompt("Enter your battery percentage:");
percentage = Number(percentage);

if (percentage >= 80 && percentage <= 100){
    console.log("Fully charged.");
}else if(percentage >= 50 && percentage <= 79){
    console.log("Good battery.");
}else if(percentage >= 20 && percentage <= 49){
    console.log("Low battery.");
}else {
    console.log("Charge now.");
}



// Question: 5  Discount Eligibility
// Given customer type and age, apply discount:
// Student: 20%
// Senior (60+): 30%
// Others: 0%


var type = prompt("Enter your customer type (student,senior,others):")
var age1 = prompt("Enter your age:")
var discount = 0;
age1 = Number(age1);

if(type === "student"){
    discount = 20;
}else if(type === "senior" && age1 >= 60){
    discount = 30;
}else {
    discount = 0;
}
console.log("Your discount:" + discount + "%");



// Question: 6 Clothing Recommendation
// Based on temperature (°C), suggest clothing:

// Below 10: "Heavy jacket"
// 10–20: "Sweater"
// 21–30: "T-shirt"
// Above 30: "Light clothes"

var temperature1 = prompt("Enter temperture in (C°)");
var printmsg = " ";
temperature1 = Number(temperature1);

if(temperature1 < 10){
    printmsg = ("Heavy jackets")
}else if(temperature1 >= 10 && temperature1 <= 20){
    printmsg = ("Sweater")
}else if(temperature1 >= 21 && temperature1 <= 30){
    printmsg = ("T-shirts")
}else {
    printmsg = ("Light clothes")
}
console.log("Clothing Recommendation Based on temperature (°C):" + printmsg);




// Question: 7 Water Intake Reminder
// Based on activity level, suggest water intake:
// Sedentary: 2L
// Moderate: 2.5L
// Active: 3L+

var level = prompt("Enter your water intake level (sedentary, moderate ,active:");
var water = " ";
if (level === "sedentary"){
    water = "2L water";
}else if(level === "moderate"){
    water = "2.5L water"
}else if(level === "active"){
    water = "3L or more"
}else {
    water = "Invalid input"
}
console.log("Water intake:" + water);



// Question:8 Exam Result Evaluation
// Given three subject marks, print:

// "Pass" if all marks are 40 or above
// "Fail" if any mark is below 

var marks1 = prompt("Enter your first subject 1:");
var marks2 = prompt("Enter your first subject 2:");
var marks3 = prompt("Enter your first subject 3:");
var Result =" ";

marks1 = Number(marks1);
marks2 = Number(marks2);
marks3 = Number(marks3);

if(marks1 >= 40 &&  marks2 >= 40 &&  marks3 >= 40){
    Result = "Pass";
}else {
    Result = "Fail";
}
console.log("Your result" +" " + Result);




// Question:9 App Theme Selection
// Based on time of day (0–23), select theme:

// 6–17: Light Mode
// Otherwise: Dark Mode

var time = prompt("Enter your current time (1-24)");
time = Number(time);

var theme = " ";
if(time >= 6 && time <= 17){
    theme = "Light mode"
}else {
    theme = "Dark theme"
}
console.log("Current time:" + " " + theme);



// Question: 10 Meal Type Identifier
// Based on time of day (0–23), identify meal:
// 6–10: Breakfast
// 12–14: Lunch
// 18–21: Dinner
// Any other time: Snack

var time1 = prompt("Enter your meal time of the day (0-23)");
time1 = Number(time1);
var meal = " ";

if(time1 >= 6 && time1 <= 10){
    meal = "Breakfast"
}else if(time1 >= 12 && time1 <= 14){
    meal = "Lunch"
}else if(time1 >= 18 && time1 <= 21){
    meal = "Dinner"
}else {
    meal = "Snack"
}
console.log("Your Meal time of the day:" + " " + meal);

