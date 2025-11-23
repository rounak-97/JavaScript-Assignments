/*

Capitalize the first letter of each sentence in an array 

Input: ["hello world.", "welcome to javascript.", "have a nice day!"] 
Expected Output: ['Hello world.', 'Welcome to javascript.', 'Have a nice day!']

*/

function capitalizeSentences(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        let sentence = arr[i];
        let firstLetter = sentence.charAt(0).toUpperCase();
        let rest = sentence.slice(1);
        result.push(firstLetter + rest);
    }

    return result;  
}
// Example usage:
let input = ["hello world.", "welcome to javascript.", "have a nice day!"];

// Calling the function
let output = capitalizeSentences(input);

// Printing the output
console.log(output); // ['Hello world.', 'Welcome to javascript.', 'Have a nice day!']