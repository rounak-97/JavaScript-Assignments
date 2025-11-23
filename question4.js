/*

print the lat and lng using destructuring: 
    
const newEmployeeDetails= {     
    id: 1,    
    name: "Leanne Graham",     
    username: "Bret", 
    email: "mailto:sincere@april.biz",  
    address: {     
        street: "Kulas Light",     
        suite: "Apt. 556",     
        city: "Gwenborough",     
        zipcode: "92998-3874",     
        geo: {         
            lat: "-37.3159",         
            lng: "81.1496"       
        }     
    },     
    phone: "1-770-736-8031 x56442",     
    website: "hildegard.org",     
    company: {     
        name: "Romaguera-Crona",       
        catchPhrase: "Multi-layered client-server neural-net",       
        bs: "harness real-time e-markets"     
    }
}

*/


// CODE STARTS HERE ----> 

// Method 1: Destructuring to extract lat and lng
const newEmployeeDetails= {     
    id: 1,    
    name: "Leanne Graham",     
    username: "Bret", 
    email: "mailto:sincere@april.biz",  
    address: {
        street: "Kulas Light",
        suite: "Apt. 556",
        city: "Gwenborough",
        zipcode: "92998-3874",
        geo: {         
            lat: "-37.3159",
            lng: "81.1496"
        }
    },
    phone: "1-770-736-8031 x56442",
    website: "hildegard.org",
    company: {
        name: "Romaguera-Crona",
        catchPhrase: "Multi-layered client-server neural-net",
        bs: "harness real-time e-markets"
    }
}

const { address: { geo: { lat, lng } } } = newEmployeeDetails;

console.log("\nUsing Destructuring:");
console.log("Latitude:", lat);
console.log("Longitude:", lng);


// Method 2: Direct access without destructuring
const latitude = newEmployeeDetails.address.geo.lat;
const longitude = newEmployeeDetails.address.geo.lng;
console.log("\nUsing Direct Access:");
console.log("Latitude:", latitude);
console.log("Longitude:", longitude);

// CODE ENDS HERE ---->