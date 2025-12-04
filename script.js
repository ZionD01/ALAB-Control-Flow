// Develop a simple program that generates recommendations based on a set of input data and several conditions

// Part 1: Growing Pains:
// create a program that advises a group of environmental scientists how to handle the growth and spread of a unique plant species under their supervision. You must develop a growth control system that will monitor and predict the plant growth, making decisions based on the available space and potential growth.

// Area in which plants are contained: 78.5375 square meters
// Each plant requires a minimum space of 0.8 square meters

// Area Starts w/ 20 plants & double in number every week

const PI = 3.1415;

const radius = 5; // meters

const maximumCapacity = PI * radius * radius; // The area in which the plants are contained

let plantContainer = 0.8; //square meters


console.log(`This is the total plant space area: ${maximumCapacity}`); // = 78.53750000000001 square meters



// ---

let numberOfPlants = 20; // The area is starting with 20 plants.

let squareMeters = plantContainer * numberOfPlants;

let week1 = 20; // plants
let week2 = 40; // plants
let week3 = 80; // plants



if (squareMeters >= maximumCapacity * 0.8) { // 80% +

    console.log("Pruned");

} else if (squareMeters > maximumCapacity * 0.5) { // 50% - 80%

    console.log("Monitored");

} else if (squareMeters < maximumCapacity * 0.5) { // > 50%

    console.log("Planted");
}


// ---


