// ===== 21C: for...of, .includes(), .join() =====
const tags = ["Alvarez", "Chen", "Legre", "Okafor", "Wells"];

// 1. for...of: each one, no counting
for (const tag of tags) {
  console.log(tag);
}

// 2. .includes(): is it there? Whole item, exact letters.
console.log(tags.includes("Wells"));
console.log(tags.includes("wells"));
console.log(tags.includes("Leg"));
console.log("/feedback?rating=4".includes("?"));

// 3. .join(): glue the items into one string
console.log(tags.join(", "));
console.log(tags.join(""));
console.log([].join(", ") === "");

// hasTag(list, word): true if the exact word is in the list
function hasTag(list, word) {
  return list.includes(word);
}

// describeList(list): items separated by " and "
function describeList(list) {
  return list.join(" and ");
}

// Console checks:
// hasTag(["Wells", "Chen"], "Wells")   -> true
// hasTag(["Wells", "Chen"], "wells")   -> false
// describeList(["a", "b", "c"])        -> "a and b and c"
// describeList([])                     -> ""

// ===== 21D: cards from an array, with a filter =====
const lessons = [
  { name: "Lesson 16 - Real form controls", tags: ["html", "forms"] },
  { name: "Lesson 17 - Custom properties and states", tags: ["css"] },
  { name: "Lesson 18 - Functions that return", tags: ["js"] },
  { name: "Lesson 19 - Tables, Grid, objects", tags: ["html", "css", "js"] },
  { name: "Lesson 20 - Sending data to a server", tags: ["node", "forms", "js"] },
  { name: "Lesson 21 - Loops and array methods", tags: ["html", "css", "js"] }
];

const cardsBox = document.querySelector("#cards");
const countLine = document.querySelector("#count-line");
const tagFilter = document.querySelector("#tag-filter");

// Builds one card and returns it. Touches nothing on the page.
function makeCard(lesson) {
  const card = document.createElement("article");
  card.className = "card";

  const heading = document.createElement("h3");
  heading.textContent = lesson.name;

  const tagLine = document.createElement("p");
  tagLine.className = "tags";
  tagLine.textContent = "Tags: " + lesson.tags.join(", ");

  card.append(heading, tagLine);
  return card;
}

// Rebuilds the grid for the chosen tag and writes the count line.
function showLessons(tag) {
  cardsBox.textContent = "";
  let shown = 0;

  for (const lesson of lessons) {
    if (tag === "all" || lesson.tags.includes(tag)) {
      cardsBox.append(makeCard(lesson));
      shown = shown + 1;
    }
  }

  countLine.textContent = shown + " of " + lessons.length + " lessons shown";
}

tagFilter.addEventListener("change", function () {
  showLessons(tagFilter.value);
});

showLessons("all");
