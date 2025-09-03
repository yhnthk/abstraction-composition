// // abstraction & composition
// class Animal {
//     constructor() {
//         if (new.target === Animal) {
//             throw new Error("animal adalah");
//         }
//     }

//     makesound() {
//         throw new Error("harus diimplementasi");
//     }
// }

// class Dog extends Animal {
//     makesound() {
//         return "woof";
//     }
// }

// class Cat extends Animal {
//     makesound() {
//         return "miaw";
//     }
// }

// let d = new Dog();
// console.log(d.makesound());

// let b = new Cat();
// console.log(b.makesound());

class Engine {
    start() {
        console.log("mesin nyala");
    }
}
class GPS {
    navigasi() {
        console.log("navigasi..");
    }
}
class Car {
    constructor() {
        this.engine = new Engine();
        this.gps = new GPS();
    }
    drive() {
        this.engine.start();
        this.gps.navigasi();
        console.log("mobil jalan");
    }
}
let car = new Car();

car.drive();
