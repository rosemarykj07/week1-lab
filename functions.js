function sayHello(person){
    return "hello! " + person;
}

console.log(sayHello("aneeta"));
console.log(sayHello("amal"));
console.log(sayHello("gaby"));

// Arrow function

const sayHi = (person)=>{
    return "hi " + person + "!";
}

console.log(sayHi("gaby"));

const double = (n)=> n*2;
console.log(double(7));

