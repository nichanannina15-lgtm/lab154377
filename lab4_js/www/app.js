var fname = "nino";
var lname = 'oreo'

var num1 = 123
var num2 = 67.67

var bol = false



if (bol) {
    console.log("yes")
}

//  window.alert(fname) 
//  document.getElementById("divName").innerText = fname + '  ' + lname
//  console.log(fname + "  " + lname)
//  console.log(num1 + num2)
//  console.log(fname + num1)
//  console.log(arr[0] + "  " + arr[1])

var arr = ["ninooreo", "smoothie", 67, true]
console.log("arr", arr[0])
var stdObj = {
    fname: "nino",
    lname: "oreosmoothie",
    id: 660410035
}
console.log("obj: ", stdObj.fname)

//global viriable
const x = "ninop"
console.log(x)

function showName(name) {
    console.log("tellmeyourfavcolorwannaknow" + name)

}

showName("yungtarr");

function addNumber(num) {
    let result = 20 + 20 + 20 + 7 + num
    return result

}

let res = addNumber(67)
console.log(res)

// arrow function 
let addNumber2 = (num) => {
    let result = 20 + 20 + 20 + 7 + num
    return result

}
let res2 = addNumber2(5)
console.log(res2)
//function () {}
var score = 40
if (score <= 50) {
    console.log("f")
} else if (score <= 70) {
    console.log("B")
} else {
    console.log("A")
}

//loop
//ต้องกำหนดค่าเริ่มต้น + condition + step 
//loopfor
for (let i = 0; i < 10; i++) {
    console.log(i)
}
//ประกาศi=0,iน้อยกว่า10ไว้เชคสถานะ,ให้ iบวก

var arr2 = ["nino", "oreoo", 97, true]

arr2.forEach((x) => {
    console.log(x)
})
//แยกitemเอามาเเทนเเล้วก็printxมาใส่เรื่อยๆ 
//Array = กล่องใบเดียวที่สามารถเก็บข้อมูลได้หลายชิ้น และแต่ละชิ้นอาจเป็นคนละชนิดข้อมูลก็ได้

arr2.forEach(function (x) { console.log(x) })
//callbackfuntionต้องมีวงเล็บไว้เหมือนเดิมให้เลือกจะใข้fuuntionหรือสัญลักษณ์ 