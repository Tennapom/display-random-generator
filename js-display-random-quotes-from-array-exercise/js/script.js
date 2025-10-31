"use strict";

const quotes = [
  {
    author: "Oprah Winfrey",
    quote:
      "You define your own life. Don't let other people write your script.",
  },
  {
    author: "Bill Nye",
    quote: "Everyone you meet, knows something you don't.",
  },
  {
    author: "Walt Disney ",
    quote: "The way to get started is to quit talking and begin doing.",
  },
  {
    author: "Nelson Mandela ",
    quote: "It always seems impossible until it's done.",
  },
  {
    author: "Winnie the pooh",
    quote:
      "Sometimes the smallest things take up the most room in your heart..",
  },
];


function getRandomQuote(){
  if (quotes.length ===0) {
    const errorMsg = "No quotes available";
    return "No quotes available";
  }
  const randomIndex = Math.floor(Math.random() * quotes.lenght);
  return quotes[randomIndex];
}



function displayRandomQuote(){
    const randomQuote = getRandomQuote();
    const quoteEl = document.getElementById ("quotes");
}

  if (typeof randomQuote === "string"){
    quoteEl.textContent = randomQuote;
    return;
  }

 let quoteDetails = `
    <p>"${randomQuote.quote}"</p>
    <h4>- ${randomQuote.author}</h4>
  `;
  quoteEl.innerHTML = quoteDetails;
}

  document
  .getElementById("displayQuotesBtn")
  .addEventListner("clik", displayRandomQuote);

