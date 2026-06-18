// Destructing (destrukcha), spread, rest
let arr = ["Oysha" , "Aziz" , "Laziz", "Bulut", "Kiyik", "Qilich"];
console.log(arr);
console.log(arr[3]);
console.log((arr[0]));
let [first, second, third] = arr;
console.log(first);

// obj
let acha = {
  name: "Gulchapchap",
  age: 90,
  hobby: "Baqirish",
};
console.log(acha);
console.log(acha.age);

let {name, age, hobby} = acha
console.log(hobby);

// Skip qilish
let fruits = ["apple", "banana", "cherry", "mango"];
let [, b, , c, h = "watermelon"] = fruits;
console.log(b);
console.log(c);
console.log(h);

// default qiymat berish
let obj = {
  name: "qwerty",
  age: 45,
  job: "qwerty",
};

let {ism, yosh, job, favouriteBook = "Nafs muolajasi"} = obj;
console.log(job);
console.log(favouriteBook);
console.log(obj);

// spread - yoyib berish, nusxalash
// Arraylarda

let numbers = [1, 2, 3];
let numbersRes = [...numbers, 4, 5];
console.log(numbersRes);

// Arrayni Nusxalash
let compaines = ["nvidia", "google", "meta"];
let res = [...compaines];
console.log(res);

// Arrayni birlashtrish
let d = [15, 17, 16, 20];
let u = [6, 11, 12];
let f = [...d, ...u];
console.log(f.sort((a, b) => a - b));

// Objectlarda 
let laptop = {
  nameLaptop: 'Asus',
  memoory: '16GB 512GB',
  color: 'midnight',
  screen: '540Hz'
};

let updateLaptop = {
  ...laptop,
  nameLaptop: 'Macbook',
};

console.log(updateLaptop);

// Objectlarni birlashtirish
let obj1 = {flower: 'arxediya'};
let obj2 = {colour: 'red'};
let flowers = { ...obj1, ...obj2};
console.log(flowers);

// function argumenti
let nums = [1, 2, 3, 4];
console.log(Math.max(...nums));

// rest - yegib berish
function add(...numbers){
  return numbers.reduce((acc,curr) => acc + curr, 0);
}
console.log(add(1, 2, 3, 4, 5, 6));

let years = [2000, 2002, 2004, 2006]
let [w, r, ...yearsRes] = years
console.log(w);
console.log(ye);
















