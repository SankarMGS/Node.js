//Create a function to split the string by a delimitar 

function splitString (str, delimiter){
    return str.split(delimiter);
}


//create a function to print salary of emp from array 

function showMeRealSalary(emps, empName){
    for(let i=0; i<emps.length; i++){
        if (emps[i].name === empName){
            console.log(`${empName}'s salary is: ${emps[i].salary}`);
            return;
        }
    }
}


// //class variable in js
this.tax =100;

//Increase salary of employee by a certain percentage
function increaseSalary(emps, percentage){
    for(let i=0; i<emps.length; i++){
        emps[i].salary += emps[i].salary * (percentage/100) //+ this.tax;
    }
}

//syntax2 for function = function is created as a variable
var increaseSalaryV2 = function(emps, percentage){
    for(let i=0; i<emps.length; i++){
        emps[i].salary += emps[i].salary * (percentage/100) //+ this.tax;
    }
}

//Syntax3 for function = arrow function - Very imp in modern JS/CAPM
var increaseSalaryV3 = (emps, percentage) =>{
    var total=0;
    for(let i=0; i<emps.length; i++){
        emps[i].salary += emps[i].salary * (percentage/100) + this.tax;
        total += emps[i].salary;
    }
    console.log(`Total Salary after increase: ${total}`);
}

//Variable, we create for named-functions
var emps = [
    {name: 'Gowri Sankar', salary: 100000},
    {name: 'Ram Naidu',    salary: 50000},
    {name: 'Esse G',       salary: 200000}
];

//I can call any where in the class (Named Function)
showMeRealSalary(emps, 'Esse G');
console.log("Before salary increase");
console.log(emps);


//I can call any where in the class (Named Function)
increaseSalaryV3(emps, 10);
console.log("After salary increase; ");
console.log(emps);


//map function - calculate the total salary of all employees
//a map function creates a new array by applying a function to each element of the original array
var salaries = emps.map(emp => emp.salary);
console.log("Salary array: " + salaries);


//Reduce function - calculate the sum of all salaries
salesTotal = salaries.reduce((total, salary) => total + salary, 0);
console.log("Total all salaries: " + salesTotal);






























