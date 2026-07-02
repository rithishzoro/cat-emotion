const series = [
  {
    name: "The Wire",
    location: "Baltimore",
    lengthInHours: 60,
    genres: ["action", "thriller", "detective", "suspense"],
  },
  {
    name: "Game of Thromes",
    location: "Westeros and Essos",
    lengthInHours: 70.25,
    genres: ["fantasy", "action", "tragedy"],
  },
  {
    name: "Friends",
    location: "New York",
    lengthInHours: 85,
    genres: ["comedy", "romance", "drama"],
  },
  {
    name: "The Walking Dead",
    location: "Atlanta",
    lengthInHours: 131,
    genres: ["zombie", "apocalypse", "thriller", "suspense"],
  },
  {
    name: "The Big Bang Theory",
    location: "Pasadena",
    lengthInHours: 139.66,
    genres: ["comedy", "nerd", "romance"],
  },
];

/*
Challenge:
1. Use the .filter() method to create an array
   of all of the thrillers.
*/

// const array = [1, 2, 4, 56, 70, 100, 31];

// const tasks = [
//   { id: 1, title: "learn html", completed: true },
//   { id: 2, title: "learn css", completed: true },
//   { id: 3, title: "learn js", completed: false },
//   { id: 4, title: "learn reactJS", completed: false },
// ];

// let numbers = array.filter(function (num) {
//   return num > 20;
// });
// console.log(numbers);

// const finishedTask = tasks.filter(function (task) {
//   return task.completed === false;
// });
// console.log(finishedTask);

const shows = series.filter(function(show){
  return show.genres.includes("thriller")
})
console.log(shows)

// const array = [1, 2, 4, 56, 70, 100, 31];
// console.log(array.includes(70));
