// memoizetion
function memoze()
{                                                                                       
    const cache = {};
     return function(num){
        if(cache[num]){
            console.log("Getting cache....");
            return cache[num];
        }
        else{
            console.log("Completd cache....")
            const result = num + num;
            cache[num] = result;
            return result;
        }
     };
}

const number = memoze();
console.log(number(70));