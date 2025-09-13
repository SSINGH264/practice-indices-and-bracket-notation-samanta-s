// Task 1: Create a multi-dimensional array with nine books and/or movies of your choice. 

let disneyMovies = [
  ["Pinocchio", "Dumbo", "Sleeping Beauty"],
  ["Bambi", "Cinderella", "Peter Pan"],
  ["101 Dalmatians", "The Jungle Book", "The Little Mermaid"]
  ];

  // Task 2: Access and log all the elements in the array using bracket notation with numbers.

console.log(disneyMovies[0][0]);
console.log(disneyMovies[0][1]);
console.log(disneyMovies[0][2]);
console.log(disneyMovies[1][0]);
console.log(disneyMovies[1][1]);
console.log(disneyMovies[1][2]);
console.log(disneyMovies[2][0]);
console.log(disneyMovies[2][1]);
console.log(disneyMovies[2][2]);

//Task 3: Access and log all the elements in the array using bracket notation with variables as indices. Use the variables row and item.

let row, item; // variables to be used as indicies

row = 0; item = 0;                          //first row
console.log(disneyMovies[row][item]); 
row = 0; item = 1;
console.log(disneyMovies[row][item]);
row = 0; item = 2;
console.log(disneyMovies[row][item]);

row = 1; item = 0;                          //second row
console.log(disneyMovies[row][item]);
row = 1; item = 1;
console.log(disneyMovies[row][item]);
row = 1; item = 2;
console.log(disneyMovies[row][item]);

row = 2; item = 0;                          //third row
console.log(disneyMovies[row][item]);
row = 2; item = 1;
console.log(disneyMovies[row][item]);
row = 2; item = 2;
console.log(disneyMovies[row][item]);

// Task 4: Write a loop that prints all the items on the second shelf.

let movieShelfIndex = 1; // second shelf

for (let item = 0; item < disneyMovies[movieShelfIndex].length; item++) {
  console.log(disneyMovies[movieShelfIndex][item])
};