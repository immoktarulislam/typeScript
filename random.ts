// let num1: number[] = [10, 20, 30, 40, 50];
// console.log(num1);
// console.log(typeof num1);

//....object use case..............
// let stu1: { name: string, age: number, class1: boolean } =
//     { name: `afrin`, age: 12, class1: true };
// console.log(stu1);

//...array+obj.........
// let users1: { name: string; age: number }[] = [{ name: `abir`, age: 22 },
// { name: `sabir`, age: 23 },
// { name: `mabir`, age: 32 },
// ]
// console.log(users1);

const users: { name: string, age: number }[] = [
    { name: `ayesha`, age: 21 },
    { name: `salma`, age: 22 },
    { name: `habiba`, age: 16 },
    { name: `nafisha`, age: 12 },
]

console.log(users);


//array-->string+number......array er moddhe string o number add korar way...........
// const shopList: [string, number] = [`iPhone`, 145000];
// console.log(shopList);

//... object-->optional properties...... ? ei mark ta dele optional kaz korbey,
// const book: { name: string, auther: string, pages: number, price: number, rating?: string }
//     = {
//     name: `islam poriciti`, auther: `A Maududi`, pages: 65, price: 34, //rating: `5 star` //
// }
// console.log(book);

//.... function .ts...
// function add(a: number, b: number): number {
//     return a + b
// }
// // const result: number = add(7, 7);
// console.log(add(7, 7));
//ekahnne params er moddhe type put korte hobbey
//return er type put korte hobbey
//out put e type put kora ota optional

//Ex--2.....multi params with multi data type....
// function calculate(numbers: number[], tax: number, accountant: string) {
//     return false
// }
// console.log(calculate([25, 45, 69], 0.3, `sabir`));
