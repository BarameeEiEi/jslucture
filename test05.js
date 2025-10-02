//for-in กับ Object
//การใช้งาน Object ในการเข้าถึงแต่ละข้อมูล
let obj = {
  name: "Gun",
  age: 30,
  city: ["Bangkok", "London"],
  food: {
    favorite: "Pizza",
    dislike: "Burger"
  }
};

//การใช้งาน Object
console.log(obj.name);
console.log(obj.age);
console.log(obj.city);
console.log(obj.city[0]);
console.log(obj.city[1]);
console.log(obj.food)
console.log(obj.food.favorite)
obj.name = "Sombat";
obj.age = 20;
obj.city[0] = "New york";
obj.city[1] = "England";
console.log(obj.name);
console.log(obj.age);
console.log(obj.city);
console.log(obj.city[0]);
console.log(obj.city[1]);
console.log('----------------------------------')

//การเข้าถึงทุกข้อมูลใน Object -> for-in
for (let xxx in obj) {
    console.log(xxx)
    console.log(obj[xxx])
}


