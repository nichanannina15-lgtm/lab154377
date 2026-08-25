//นำเข้าcssตามด้วยjs
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import "./style.css";

class Bmi {

    constructor(weight, height) {
        this.w = weight
        this.h = height
    }
    get weight() {
        return this.w
    }
    get height() {
        return this.h
    }

    calBMI() {
        let bmi = this.w / (this.h * this.h)
        //letคือไม่อยากให้ใครเห็นเป็นlocalvariable
        return bmi
        //returnเป็นบรรทัดสุดท้ายของการทำงานหลังจากนี้เเล้วจะไม่ทำงาน
    }
    //ต่อไปเขียน if ไว้แปลความค่าตัวแปรโดยใช้function
    classBMI(numBmi) {
        if (numBmi < 18.5) {
            return "โอม"
        } else if (numBmi < 22.9) {
            return "มิก"
        } else if (numBmi < 24.9) {
            return "หมูพี"
        } else if (numBmi < 29.9) {
            return "จ๊อบก่อนกินข้าว"
        } else {
            return "จ๊อบ"
        }
    }
}

//ประกาศตัวแปรปุ่ม"btnbmi
var btnBmi = document.getElementById("btnBmi")

btnBmi.addEventListener("click", () => {
    //การกดต้องใส่evenให้มันคือการclick(ให้เเสดงผลเมื่อกด) arrow funtion ()=>{} 
    console.log("hey");
    //.valueหมายถึงค่าที่กรอกเข้าไปในinput
    var weight = document.getElementById("weight").value
    var height = document.getElementById("height").value
    if (height > 3) {
        alert("กรุณากรอกความสูงหน่วยเป็นเมตร เช่นห์1.67")
        //ต้องแก้ในconsolelogด้วยเพราะมันก็ยังคำนวณอยู่ดีโดยการย้ายการคำนวณทั้งหมดมาใส่ไว้ในelse
    } else {
        //letคือปล่อยให้เเสดงผล
        // let num_bmi = calBMI(weight, height)
        // let txt_bmi = classBMI(num_bmi)
        let num_bmi = new Bmi(weight, height)
        let bmi = num_bmi.calBMI()
        //ในวงเล้บคือmethodเอามาเก็บไว้ในตัวแปรbmi
        let txt_bmi = num_bmi.classBMI(bmi)

        console.log(num_bmi)
        //เรียกproptiesของob่
        console.log(num_bmi.weight, num_bmi.height, bmi)
        console.log(txt_bmi)

        if (num_bmi < 23) {
            document.getElementById('txtBmi').innerHTML = '<h1 class="badge text-bg-success" style="display:block">' + txt_bmi + '</h1>'
            document.getElementById('num_bmi').innerHTML = '<h1 class="badge text-bg-success" style="display:block">(bmi ' + bmi.toFixed(2) + ')</h1>'
            document.getElementById('pic_bmi').innerHTML = '<img src = "https://i.pinimg.com/736x/5e/2b/52/5e2b525965b57f485eacf491787c6397.jpg">'
        } else {
            document.getElementById('txtBmi').innerHTML = '<h1 class="badge text-bg-danger" style="display:block">' + txt_bmi + '</h1>'
            document.getElementById('num_bmi').innerHTML = '<h1 class="badge text-bg-danger" style="display:block">(bmi ' + bmi.toFixed(2) + ')</h1>'
            document.getElementById('pic_bmi').innerHTML = '<img src = "https://i.pinimg.com/736x/d7/84/e6/d784e6d7bf7d39b5ac855b0e2c6855f9.jpg">'
        }


        //ถ้าอยากให้มันเเสดงผลเเยกตามclassก็เขียนifซ้อนเข้าไป
        //กำลังเอาค่าที่userกรอกมาใส่ในfuction
        //ที่ต้องใช้weightheightเพราะว่ามันเป็นตัวแปรที่เราประกาศให้userกรอกคนละตัวกับที่ให้เก็บค่าไว้
        // console.log(weight, height)
        // console.log("BMI", num_bmi, txt_bmi)
    }

})



