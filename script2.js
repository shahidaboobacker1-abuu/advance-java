// fetch 

async function justpromise(){
    const data = await fetch("https://jsonplaceholder.typicode.com/users")
    const txt = await data.json();
    console.log(txt);
    txt.forEach(user => {
        console.log(`name: ${user.name}`);
    });
}
justpromise();