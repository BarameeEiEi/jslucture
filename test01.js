//เรียก Single line comment

/*
    Multi
    line
    comment -.-
*/

//คำสั่งสำหรับ Dev. ในการ Debug ค่าใดๆ ออกมา
console.log("AAA...${10+10} true")
console.log('BBB...${10+10}')
console.log(`CCC...${10+10} ${true}`)
//Number
console.log(111)        //integer
console.log(234.23424)  //float
//Boolean
console.log(true)
console.log(false)
//Null
console.log(null)
//array คือ ข้อมูลหลายๆ ข้อมูลที่มี index number กำกับ
console.log([10, 20, 30, 40, 50])
console.log([111, 222, 'AAA', true])
console.log([111, 222, 'AAA', true ,['A','B','C'],{
    name:'AAA',
    age:20
},null])
//Object คือ มัข้อมูลหลายๆข้อมูล โดยจะมีรูปแบบเป็น key : value
console.log({
    name: "AAA",
    age: 20,
    food:['KFC','Pizza','Sushi'],
    isMarried: true,
    address: {
        city: 'Bangkok',
        country: 'Thailand'
    }
})
//undefine
let x //สร้างตัวแปร x
console.log(x)