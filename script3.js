// promise

function forpromise(value)
{
    return new Promise((resolve, reject) => {
        if(typeof value === "number" && !isNaN(value)){
            resolve(value + "it's a number")
        }
        else{
            reject(value + "it's not an number")
        }
    });
}
forpromise(424)
.then((message) => console.log(message))
.catch((error) => console.log(error));