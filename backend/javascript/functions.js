// 1. Function Declaration

greet("Devendra Rathore");
function greet(name) {
    console.log("Welcome",name);
    return name;
}
// Most important feature is that we can call it from anywhere either before function or after.




// 2. Function Expression

const sayhello = function(name){
    console.log("Welcome Bro",name);
    return name;
}

sayhello("You are watching my repo. Thank You so much!")

// we can call it only after function is declared



// 3. Arrow Function

const addition = (a,b) =>{
    return a+b
};
console.log(addition(5,10));
