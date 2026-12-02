const difGif = document.querySelector("#difGif");

const difGifs = {
  january: "https://tinyurl.com/4azxttwu",
  february: "https://tinyurl.com/4bersdhn",
  march: "https://tinyurl.com/28n9m9ak",
  april: "https://tinyurl.com/2kbx748d",
  may: "https://tinyurl.com/559byz4z",
  june: "https://tinyurl.com/8d58xzpy",
  july: "https://tinyurl.com/3ns2wdk5",
  august: "https://tinyurl.com/43xtfxnb",
  september: "https://tinyurl.com/3knejurc",
  october: "https://tinyurl.com/ynkxddra",
  november: "https://tinyurl.com/y28sb2b5",
  december: "https://tinyurl.com/3tub9xfv",
};

const months = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

const result = document.querySelector("#results");

function checkMonth() {
  let month = prompt("Which month would you like to check?");

  while (
    month !== null &&
    (month.trim() === "" || !months.includes(month.trim().toLowerCase()))
  ) {
    if (month === null) {
      result.innerText = "Please enter a valid month to continue.";
    } else {
      result.innerText = "That is not a valid month. Please try again.";
      month = prompt("Invald input. Enter a month");
    }

    if (month === null) {
      result.innerText = "Please enter a valid month to continue";
      return;
    }
  }

  month = month.trim().toLowerCase();

  let days;

  if (month === "february") {
    days = 28;
  } else if (
    month === "april" ||
    month === "june" ||
    month === "september" ||
    month === "november"
  ) {
    days = 30;
  } else {
    days = 31;
  }

  const formatMonth = month.charAt(0).toUpperCase() + month.slice(1);

  result.innerText = `${formatMonth} has ${days} days`;

  difGif.src = difGifs[month];
  difGif.style.display = "block";
}

checkMonth();
