// exeption handeling
try {
    let age = -12;
    if(age < 0){
        throw new Error("Age cannot be negative...")
    }
    console.log("Your age is:", age)
}
catch (error){
    console.log("custome Error:", error.message);
}