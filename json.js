//Project_JSON

 oEmp = {
    "empId"     : 1001,
    "empName"   : "Gowri Sankar",
    "empSalary" : 1000000,
    "empDept"   : "IT",
    "currency"  : "INR",
    "skills"     : ["JavaScript", ".Net","workflow"],
    "address": {
        "street" : "123, MG Road",
        "city": "Banglore",
        "state" : "Karnataka",
        "pinCode" : 70001

    }

}

console.log(oEmp);

//Accessing Properties;
console.log(oEmp.empName); // output : Gowri Sankar
console.log(oEmp.skills[1]);  //output : .Net
console.log(oEmp.address.city) //output : Banglore


//Convert JSON Object to string
var sEmp = JSON.stringify(oEmp);
console.log(sEmp);  //output: JSON String

//Convert String back to JSON
var oEmp2 = JSON.parse(sEmp);
console.log(oEmp2);  //output: JSON Object



//Loopting  each component (property) of JSON object
/* //Syntex 1
for (var prop in oEmp){
    console.log(prop + " : " + oEmp[prop])
    //looping inner JSON Object (JSON inside JSON in address e.g; address : [object Object] Printing props instead of objec Object)
    for (var addProp in oEmp.address){
        console.log(" " + addProp + " : "+ oEmp.address[addProp]);
    }

} */

//Syntex 2
for (var prop in oEmp){
    console.log(prop + " : " + oEmp[prop]);
    //looping inner JSON Object (JSON inside JSON in address e.g; address : [object Object] Printing props instead of objec Object)
    if(prop === "address"){
        //looping inner json object
        console.log("Address Details: "+ JSON.stringify(oEmp[prop]));
    }  
    //output : Address Details: {"street":"123, MG Road","city":"Banglore","state":"Karnataka","pinCode":70001}
}



































































