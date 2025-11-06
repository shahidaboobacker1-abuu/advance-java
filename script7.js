// deeeepcopy

const obj1 = {
    name: "ashpak",
    age: 30,
    address: {
        city: "kunjathor",
        country: "india",
    }
};

const deepcopy = structuredClone(obj1);
deepcopy.name = "irfad",
deepcopy.address.city = "manjeshwer",


console.log("original object: ", obj1);
console.log("deepcopy: ", deepcopy);