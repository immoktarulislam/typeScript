"use strict";
//...two type data in array............
// let shopItem: [string, number] = [`vivo`, 45000];
// console.log(shopItem);
//... union type holo: ekti variable/params e ekadhik nirdisto type er jekono ekti value nete parbey
//...dhoro ekta function ache je number ba string id nebe...//
// function printId(id: string | number) {
//     console.log(id);
// }
// // printId(101)
// printId(`i can`)
// printId(true)
//... er asol power--> narrowing e...//
// function printId(id: string | number) {
//     console.log(id.toUpperCase());
// }
// // printId(101)
// printId(`zaman`)
//*** ekahnne e eber powerful --> type narrowing er kaz..... ja du rokom data deley ts error nebe na */
// function printId(id: string | number) {
//     if (typeof id === `string`) {
//         console.log(id.toUpperCase());
//     }
//     else {
//         console.log(id.toFixed(2));
//     }
// }
// printId(125)
// printId(`arslan2026`)
//এখন TypeScript বুঝতে পারছে:
//........string হলে → string-এর কাজ
// .......number হলে → number-এর কাজ
