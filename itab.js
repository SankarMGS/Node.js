//Create a employee internal table which contains data of many employees.
var aEmployees = [
  {
    "id": 1,
    "name": "Gowri Sankar",
    "position": "SAP BTP Developer",
    "empActive": true,
    "age": 26,
    "salary": 100007,
    "sex": "M"
  },
  {
    "id": 2,
    "name": "Rocky Bhai",
    "position": "Developer",
    "empActive": true,
    "age": 30,
    "salary": 150000,
    "sex": "M"
  },
  {
    "id": 3,
    "name": "Prabhas",
    "position": "IT",
    "empActive": true,
    "age": 42,
    "salary": 10000000,
    "sex": "M"
  },
  {
    "id": 4,
    "name": "Ninathara",
    "position": "SAP SD",
    "empActive": false,
    "age": 32,
    "salary": 1500000,
    "sex": "F"
  }
]

//print the salary of Prabhas
console.log(aEmployees[0].salary); 


//using the loop
/* //Syntax1
for (var i=0; i<aEmployees.length; i++){
    console.log(aEmployees[i].name + " - " + aEmployees[i].position +" - " +aEmployees[i].salary);
} */

//Syntax2
for (var i=0; i<aEmployees.length; i++){
    if(aEmployees[i].name === "Gowri Sankar"){
      console.log(aEmployees[i].name +" - "+aEmployees[i].salary+ " - "+aEmployees[i].position);
    }
    //own code
    else{
      console.log("Employee was not in the record")
    }
    aEmployees[i].starEmployee = true;
    //It will come out of the loop and not loop further employees once Gowri Sankar is found. So, we remove break, the loop will continues for every emps
    break;
  }
  console.log(aEmployees[0]); //output: starEmployee: true, property is added in 0 index.
  //console.log(aEmployees)


//Loop data using a funtion with build-in-funtion foreach
aEmployees.forEach(
  //If aEmployees has 5 index records, this function will be called 5 times.
  //Every time one record will be passed to this function

  function(spiderman){
    console.log(spiderman.name + " - "+ spiderman.position);
  }
)











