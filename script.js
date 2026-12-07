// 1. Ismni let ga saqlash va ekranga chiqarish
let foydalanuvchiIsmi = prompt("1-topshiriq | Ismingizni kiriting:");
alert("Salom, " + foydalanuvchiIsmi);

// 2. Ikkita sonni const ga saqlash va yig'indisini chiqarish
const son1 = Number(prompt("2-topshiriq | Birinchi sonni kiriting:"));
const son2 = Number(prompt("2-topshiriq | Ikkinchi sonni kiriting:"));
const yigindi = son1 + son2;
console.log("2-topshiriq | Yig'indi:", yigindi);

// 3. var bilan yoshni saqlash va 5 ga oshirish
var yosh = Number(prompt("3-topshiriq | Yoshingizni kiriting:"));
yosh = yosh + 5;
console.log("3-topshiriq | 5 yildan keyingi yosh:", yosh);

// 4. let bilan mashina nomini saqlash va o'zgartirish
let mashina = prompt("4-topshiriq | Mashina nomini kiriting:");
mashina = prompt("4-topshiriq | Yangi mashina nomini kiriting:");
console.log("4-topshiriq | Yangi mashina:", mashina);

// 5. let, const va var ni birga ishlatish
let ism = prompt("5-topshiriq | Ism kiriting:");
const shahar = prompt("5-topshiriq | Shahar kiriting:");
var talabaYoshi = Number(prompt("5-topshiriq | Yosh kiriting:"));
console.log("5-topshiriq | Ism:", ism, "| Yosh:", talabaYoshi, "| Shahar:", shahar);
