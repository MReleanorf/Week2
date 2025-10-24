console.log("String");

//Quotation in String
const someMessage= "It's six o'clock." ;
const anotherMessage= 'Remember to say "please" and "thank you" ';

console.log(someMessage);
console.log(anotherMessage);

const str1='It\'s a great day';//Escapes the single quote inside the string
const str2="He said, \"Hello!\"";
console.log(str1);
console.log(str2);
//  const str2wrong= "He said, "Hello!"";
// console.log(str2wrong);

const multilinerStr= "Line1 \nLine2";
console.log(multilinerStr);
const tabbedStr = "Name: \tJohn";
console.log(tabbedStr);
path= "C:\\Program FIles\\App";
console.log (path);

//Multi-line Strings Template Literals
const multilineStr = `This is line one
This is line two;`

console.log(multilineStr);
//String Interpolation;
const myName = 'John';
const greeting = `Hello, ${myName}!`;
console.log(greeting)

// Concatenation STrings- old way of coding strings
const myName2 = 'Sally';
const greeting2 = 'Hello, ' + myName2 + '!';
console.log(greeting2)

const result = 1 + "2"; //example of type coercion
console.log(result);

const myMsg = "Teapot";
console.log(myMsg.length); //output display should be 6

//Selecting a specific character of a string
console.log(myMsg[0]);//outputs the letter in the index number 2. (JS starts from 0)
console.log(myMsg[1]);
console.log(myMsg[2]);
console.log(myMsg[3]);
console.log(myMsg[4]);
console.log(myMsg[5]);

console.log(myMsg[myMsg.length-1]);//outputs the last letter

console.log(myMsg.at(-1)); //2020 update to output the last letter

const text1 ='"Concentrate all your thoughts';
const text2 =" upon the work in hand. The sun's rays do not burn";
const text3 =' until brought to a focus"';
const text4 ='--Alexander Graham Bell';
const quote =text1 + text2 + text3 + text4;

console.log(text1 + text2 + text3 + text4)
console.log(quote.length);
console.log(quote);

const quote2 = `${text1}${text2}${text3}${text4}`;
console.log(quote2);

