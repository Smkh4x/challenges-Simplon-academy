///// Level 1
// MO ES-SAFY
function sayHello(): void{
    for(let i = 0; i < 3 ; i++){
    console.log("Hello World!");
    }
}
sayHello();

function greet(name: string){
    console.log(`Hello ${name}`);
}
greet("ali");

function sum1(a: number, b: number): number{
    return a + b;
}
console.log(sum1(2,2));

function ex4(age: number): boolean{
    if(age >= 18) return true;
    return false;
}
console.log(ex4(18))

function doubleNum(a: number): number{
    return a * 2;
}
console.log(doubleNum(5))


// Level 2

function getGRade(nums: number): void{
    
    if(nums >= 16){
        console.log("A")
    }else if (nums >= 14){
        console.log("B")
    }else if (nums >= 12){
        console.log("C")
    } else if(nums >= 10){
        console.log("D")
    }else {
        console.log("F")
    }
}
getGRade(17)

function max(a: number, b: number): number {
    if(a > b){
        return a
    }else {
        return b
    }
}
console.log(max(7,7))

function isEven(){
    for(let i = 1; i < 10 ; i++){
        let result = i % 2;
        if(result === 0) console.log(`${i} is even: ${true}`)
            else console.log(`${i} is even: ${false}`)
    }
}
isEven()

 
function getDiscount(price: number, hasCard: boolean): number{
    let takhfid = 20 / 100;
    if(hasCard) return price - price * takhfid;
    return price;
}
console.log(getDiscount(80, true));
 
 
function repeat(text: string, temps: number): void{
    let limit_user = 0;
    while(limit_user !== temps){
        limit_user++;
        console.log(text);
    }
}
repeat("hello!", 3)
repeat("TypeScript!", 2)
 
 
let a1 = 3;
let b1 = 5;

let temp = a1 // temp = 3 
a1 = b1 // a = 5
b1 = temp // b = 3

console.log(a1,b1)
 
 
function sumArray(): number{
    let nums: number[] = [1,2,3,4]
    let x = 0;
    for(let sum of nums){
        x += sum;   
    }
    return x
}
console.log(sumArray())
 
//// Problem solving
 
let a: number = 10;
let b: number = 20;

a = a + b // a = 30 and b = 0
b = a - b // b = 10 because a = 30 - b = 20
a = a - b // a = 20 becaouse a = 30 - b = 10

console.log(`a = ${a}, b = ${b}`)

 
 
function reverseString(reverse: string): string{
    let rev = '';
    for(let i = reverse.length - 1; i >= 0; i--){ //reverse.length = input - 1 y3ni ayb9a mn lkher
        rev += reverse[i]
        
    }
    return rev

}
console.log(reverseString('hwllo'))
 
 
function countVowels(input: string){
    let vowels: string[]=['a','e','i','o','u']
    let res: number = 0
    for(let i = 0; i < vowels.length; i++){
        for(let find of vowels){
            if(find === input[i]){
                res ++;
            }    
        }
    }
    console.log(`${input}  => `,res)
}
countVowels("xyz")
 
 
function fizzBuzz(n: number) {
    
    for (let i = 1; i <= n; i++) {
        if(i % 3 === 0 && i % 5 === 0){
            console.log("FizzBuzz")
        }else if (i % 3 === 0){
            console.log("Fizz")
        } else if (i % 5 === 0){
            console.log("Buzz")
        } else {
            console.log(i)
        }
    }
};

fizzBuzz(15)
 
 
function findMinMax(){
    const findMinMax: number[] = [3,5,7,1,9];
    let Min: number = 0
    for(let i = 0; i < findMinMax.length; i++){
        for(let find of findMinMax){
            if(find < i){
                Min = i = find
            }
        }
    }
    return Min
}
console.log(findMinMax())
 
//////// jem3a
 

const student: any = {
    name: "youssef",
    age: 19,
    city:"fhih ben salah",
    isActive: true,
    hobbies:["artist", "programmer", "youtuber"],
    address:{
        street:"olad sidi chennane",
        zip: 2300,
        country: "morocco"
    }
};


console.log(student.name)
console.log(student.address.country)
console.log(student.hobbies[1])
student.city = "Rabat"
student.email = "youssef@gmail.com"
delete student.isActive

console.log(student)
 
 
let numbers: number[] = [10, 20, 30, 40, 50];
numbers.push(60) 
numbers.unshift(5)
numbers.pop()
numbers.shift()
numbers.includes(30)
console.log(numbers)

console.log(numbers.includes(30))

console.log(numbers.length)
 
    let prices: Record < string, number > = {
    bread: 5,
    milk: 12,
    eggs: 15,
    rice: 25,
    sugar: 10
    };

    for (let [item, price] of Object.entries(prices)) {
    console.log(item, price);
    }
    let sum = Object.values(prices).reduce((total, price) => total + price, 0);

console.log("Sum:", sum);