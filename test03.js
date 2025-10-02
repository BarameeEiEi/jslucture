//Operator

//Arithmetic Operater
//+ - * / % ** 
console.log(10 ** 2)

//Increment Operater เพิ่มตัวเองทีละ 1, decreament Operater ลดตัวเองทีละ 1
//++, --

//Comparison Operater
//> < >= <= == != ไม่คำนึงถึงชนิดข้อมูล
// === !== คำนึงถึงชนิดข้อมูล
console.log(10 == '10') //true
console.log(10 === '10') //false
console.log("----------------------------")

//logical Operater
// && || !

//Nullish Coalescing Operater
// ?? ดูว่าหน้าเครื่องหมาย เป็น Null หรือ undefined หรือไม่
let x = null
let y = 20
let z
console.log(x ?? 'hello')
console.log(y ?? 'hi')
console.log(z ?? 'wow')

//Ternary Operater
//condition ? true : false
//เงื่ยนไข ? ทำ/ได้เมื่อเงื่อนไขเป็นจริง : ทำได้/ได้เมื่อเงื่อนไขเป็นจริง
console.log(10 < 20 ?  'Hello....' : 'Hey....')
console.log(300 < 200 ? 'wow' : 400 < 300 ? 'Hi' : 'Bye')

// Assignment Operater
// = += -= *= /= %= **=