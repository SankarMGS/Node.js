var aFruits = ['Manago', 'Goa', 'Orange']

console.log(aFruits);

//Accessing Elements
console.log(aFruits[1]);

//Lenght of Array
console.log(aFruits.length);

//Print last element
console.log(aFruits[aFruits.length-3]);

//Add the new Element
aFruits.push('Apple');
console.log(aFruits);

//Remove the Last Element
aFruits.pop();
console.log(aFruits);

//Remove the item from Middle by using splice
aFruits.splice(1,1) //Array: ['Manago', 'Goa', 'Orange']
console.log(aFruits); //output: [ 'Manago', 'Orange' ]

//so now I want to add new fruit, on the remove item Goa. (Middle option) by using splice
aFruits.splice(1,0,'Blueberry');
console.log(aFruits); //output: [ 'Manago', 'Blueberry', 'Orange' ]


//Iterating over the array by using loops
//syntex 1
for (var i=0; i<aFruits.length; i++){
    console.log(aFruits[i]); //output Manago, Blueberry, Orange
}

//syntex 2
for (var fruit of aFruits) {
    console.log(fruit);
}


//String Opertions
console.log("String Opertions" + " - " + "SPLIT str into two variables");

var sName = "Gowri Sankar Prabhash";
console.log(sName);

//String into array - SPLIT str into two variables
var aNameParts = sName.split(" ");
console.log(aNameParts);

//Join array into string
var aJoinedName = aNameParts.join(" ");
console.log(aJoinedName);

//Reverse Array (Last name comes first && First name comes last)
aNameParts.reverse();
console.log(aNameParts); //output: [ 'Sankar', 'Gowri' ]

//sort array
aNameParts.sort();
console.log(aNameParts); //output: [ 'Gowri', 'Sankar' ]


//Convert a string to UPPER Case;
var sUpperCase = sName.toUpperCase(); 
console.log(sUpperCase); //output: GOWRI SANKAR

//Convert a string to lower case
var sLowerCase = sName.toLowerCase();
console.log(sLowerCase); //output: gowri sankar

//Search a string in another string by using indexOf ( it will check the index value in Name; eg, output 7)
var nIndex = sName.indexOf("Sankar");
console.log(nIndex); //output: 6

nIndex = sName.indexOf("Prabhash");
//console.log(nIndex);
if (nIndex === -1){
    console.log(`Prabhash was not found in your name: ${nIndex} `);
}else{
    console.log(`Prabhash was found in your name: ${nIndex}`); //output: Prabhash was found in your name: 13
}



























































































