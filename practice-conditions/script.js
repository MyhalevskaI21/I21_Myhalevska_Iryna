//----------Завдання 1.----------

{
let colors = ["red" , "green", "blue" , "yellow", "purple"];
 console.log(colors)
console.log(colors[0])
console.log(colors[2])
console.log(colors[colors.length - 1])
console.log(colors.length)

}

//----------Завдання 2.----------
{
let numbers = [10,20,30,40,50];
numbers[0] = 100;
numbers[2] = 300;
console.log(numbers)
}
//----------Завдання 3.----------
{
let fruits = ["apple" , "banana" , "orange"];
console.log(fruits)
 
fruits.push("kiwi")
console.log(fruits)
fruits.unshift("mango")
console.log(fruits)
fruits.pop()
console.log(fruits)
fruits.shift()
console.log(fruits)
}

//----------Завдання 4.----------
{let numbers = [5,10,15,20,25];
let sum = 0;
for (const num of numbers){
console.log(num);
sum += num;

} 

console.log("сума:"+ sum);
}

//----------Завдання 5.----------

{
let student = {
name: "василь",
surname: "стус",
age:"17",
group:"І21",
isStudent:true
}
console.log(student);
console.log(student.name);
console.log(student.surname);
console.log(student.age);
console.log(student.group);
console.log(student.isStudent);
}

//----------Завдання 6.----------

{
let phone = {
brand: "Apple",
model:"iPhone 15",
price:30000
}
phone.model = "iPhone 16";
phone.price = 35000;
phone.color = "Black";
phone.memory = 256;
delete phone.price
console.log(phone)
}

//----------Завдання 7.----------
{
    let products = [
{name: "laptop", price: 25000},
{name:"phone", price: 15000},
{name: "Monitor", price: 8000}
    ];
for (const product of products) {
    console.log(product.name + "-" + product.price + "грн")
}

}

