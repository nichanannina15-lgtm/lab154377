//สร้างพิมพ์เขียว
class Car {
    constructor(brand, color) {
        this.brand = brand
        this.color = color
    }
    //properties
    get brandName() {
        return this.brand
    }
    get colorName() {
        return this.color
    }
    drive() {
        console.log("แต๊กกกๆๆๆๆๆ")
    }
}

//สร้างobject
var myCar = new Car("vespa", "cyan")
console.log(myCar.brandName, myCar.colorName)
myCar.drive()

var myCar2 = new Car("forzaaaa", "white")
myCar2.piston = "4 piston"
console.log(myCar2.brandname, myCar2.colorName, myCar2.piston)