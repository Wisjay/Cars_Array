
let cars = ["Toyota", "Honda", "Mazda", "Mitsubishi", "Tesla", "Lexus"];


document.getElementById("firstCar").textContent = "First Car: " + cars[0];
document.getElementById("lastCar").textContent = "Last Car: " + cars[cars.length - 1];


cars.push("mercedes-benz");


let carList = document.getElementById("carList");

for (let i = 0; i < cars.length; i++) {
    let listItem = document.createElement("li");
    listItem.textContent = cars[i];
    carList.appendChild(listItem);
}


console.log("First item:", cars[0]);
console.log("Last item:", cars[cars.length - 2]); 
console.log("Updated array:", cars);

for (let i = 0; i < cars.length; i++) {
    console.log(cars[i]);
}