//1-Write a program that allow to user enter number then print it

/*var number=prompt("Enter Number");
console.log("The Numberis:"+number);*/


//2- Write a program that take number from user then print yes if that number can divide by 3 and 4 otherwise print no 

/*var number=prompt("Enter Number");
if( number%3===0 && number%4==0 ){
    console.log("Yes");
}
else{
    console.log("No");
}*/


//3- Write a program that allows the user to insert 2 integers then print the max 

/*var number1=prompt("Enter First Number");
var number2=prompt("Enter Second Number");
if(number1>number2){
    console.log("Max:"+number1);
}
else if(number2>number1){
    console.log("Max:"+number2);
}
else {
    console.log(number1+"equl"+number2);
}*/


//4- Write a program that allows the user to insert an integer then print negative if it is negative number otherwise print positive. 
/*var number=Number(prompt("Enter Number"));
if(number>0){
    console.log("Positive number:"+number);
}
else if(number<0){
    console.log("Negative number:"+number);
}
else {
    console.log("zero");
}*/


// 5- Write a program that take 3 integers from user then print the max element and the min element. 

/* var num1=Number(prompt("first number"));
 var num2=Number(prompt("second number"));
 var num3=Number(prompt("third number"));
if (num1>num2 && num1>num3){
    maxNum=num1;
}
else if(num2>num1 && num2>num3){
    maxNum=num2;
}
else{
    maxNum=num3;
}
if (num1<num2 && num1<num3){
    minNum=num1;
}
else if(num2<num1 && num2<num3){
    minNum=num2;
}
else{
    minNum=num3;
}
console.log("maxnum"+maxNum);
console.log("minnum"+minNum);*/


//6- Write a program that allows the user to insert integer number then check If a number is oven or odd
 
/*var number=Number(prompt("Enter number"));
 if(number===0){
    console.log("not even or odd");
}
 else if (number%2===0){
    console.log("Even:"+number);
}

else{
    console.log("Odd"+number)
}*/


//7-Write a program that take character from user then if it is vowel chars (a,e,I,o,u) then print vowel otherwise print consonant

/*var char = prompt("Enter a one character:");


if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {
        console.log("Vowel");
    } 
  else {
        console.log("Consonant");
    }*/


//9- Write a program that allows user to insert integer then print all numbers between 1 to that’s number 
 
   /* var number=Number(prompt("enter number:"));
 for(var i=1;i<=number;i++){
     console.log(i);
}*/
//10- Write a program that allows user to insert integer then print a multiplication table up to 12. 

/*var number=Number(prompt("enter number:"));
 for(var i=1;i<=12;i++){
    var multiplication=i*number;
     console.log(multiplication);
    }*/
   //11- Write a program that allows to user to insert number then print all even numbers between 1 to this number

/*var number=Number(prompt("enter number:"));
 for(var i=1;i<=number;i++){
     if(i%2===0){
        console.log(i);
 }
 }*/


//12- Write a program that take two integers then print the power.

/*var num1=Number(prompt("Enter first num"));
var num2=Number(prompt("Entersecond num"));
var result=num1**num2;
console.log("result:"+result);*/


//13- Write a program to enter marks of five subjects and calculate total, average and percentage.

/*var sub1 = Number(prompt("Enter marks of Subject 1:"));
var sub2 = Number(prompt("Enter marks of Subject 2:"));
var sub3 = Number(prompt("Enter marks of Subject 3:"));
var sub4 = Number(prompt("Enter marks of Subject 4:"));
var sub5 = Number(prompt("Enter marks of Subject 5:"));
var total = sub1 + sub2 + sub3 + sub4 + sub5;
var percentage = (total / 500) * 100;
var average = total / 5;
console.log("Total Marks = " + total);
console.log("Average Marks = " + average);
console.log("Percentage = " + percentage + "%");
*/

//14- Write a program to input month number and print number of days in that month. 
/*
var month=Number(prompt("enter month number:"));
 var days;
 if(month===1||month===3||month===5||month===7||month===8||month===10||month===12){
     days=31;
     console.log("Days in Month:"+days);
    
 }
 else if(month===4||month===6||month===9||month===11){
     days=30;
     console.log("Days in Month:"+days);
 }
 else if( month===2){
     days=29;
    
     console.log("Days in Month:"+days);
 }
 else{
     console.log("invalid month")
 }*/



//15- Write a program to input marks of five subjects Physics, Chemistry, Biology, Mathematics and Computer  , Find percentage and grade  

/*
var physics = Number(prompt("Enter marks in Physics:"));
var chemistry =Number(prompt("Enter marks in Chemistry:"));
var biology = Number(prompt("Enter marks in Biology:"));
var maths =Number(prompt("Enter marks in Mathematics:"));
var computer =Number(prompt("Enter marks in Computer:"));
var total = physics + chemistry + biology + maths + computer;
var percentage = (total /500) * 100;

var grade;
if (percentage >= 90) {
    grade = "A+";
} else if (percentage >= 80) {
    grade = "A";
} else if (percentage >= 70) {
    grade = "B";
} else if (percentage >= 60) {
    grade = "C";
} else if (percentage >= 50) {
    grade = "D";
} else {
    grade = "F";
}

console.log("Total Marks = " + total);
console.log("Percentage = " + percentage + "%");
console.log("Grade = " + grade);*/


//16- Write a program to print total number of days in month  
/*
var month = Number(prompt("Enter month number (1-12):"));
var days;

switch(month) {
    case 1:     case 3:     case 5:     case 7:     case 8:    case 10:    case 12:        
    days = 31;

    break;

    case 4:   case 6:  case 9:    case 11:
    days = 30;
    break;

    case 2: 
    days = 29;
    break;    
    default:
        console.log("Invalid month");
        
}

if (days !== null) {
    console.log("Number of days in month " + month + " = " + days);
}*/


//17- Write a program to check whether an alphabet is vowel or consonant 
/*
var alphabet=prompt("enter character:");
 switch(alphabet){
     case "a": case "e": case "l": case "o": case "u":  case "A": case "E": case "L": case "O": case "U":
         console.log("vowel");
     break;
     default:
         console.log("consonant");
     break;
 }*/


     //18-Write a program to find maximum between two numbers 
/*
var number1=Number(prompt("enter first number:"));
var number2=Number(prompt("enter second number:"));
var max=number1-number2;
switch (true) {
    case (max > 0):
        console.log(number1 + " is max");
        break;
    case (max === 0):
        console.log(number1 + " and " + number2 + " are equal");
        break;
    default:
        console.log(number2 + " is max");
}*/


//19- Write a program to check whether a number is even or odd  
/*
var number=Number(prompt("enter number:"));
 switch(true){
     case (number===0):
         console.log("not odd or even");
     break;
     case (number%2===0):
         console.log("even");
     break;
     default:
         console.log("odd");
     break;
 }*/
//20- Write a program to check whether a number is positive or negative or zero  

/*
var number=Number(prompt("enter number:"));
 switch (true){
     case(number>0):
     console.log("positive");
     break;
     case(number<0):
     console.log("negative");
     break;
     case(number===0):
     console.log("zero");
     break;
     default:
     console.log("invalied number");
     break;
 }*/


//21- Write a program to create Simple Calculator  
/*
var number1 = Number(prompt("Enter first number:"));
var number2 = Number(prompt("Enter second number:"));
var operator=prompt("Enter operator:");
var result;
switch (operator) {
    case "+":
        result = number1 + number2;
        console.log("Result = " + result);
        break;
    case "-":
        result = number1 - number2;
        console.log("Result = " + result);
        break;
    case "*":
        result = number1 * number2;
        console.log("Result = " + result);
        break;
    case "/":
        if (number2 !== 0) {
            result = number1 / number2;
            console.log("Result = " + result);
        } else {
            console.log("Error: Cannot divide by zero.");
        }
        break;
    default:
        console.log("Invalid operator");
}*/