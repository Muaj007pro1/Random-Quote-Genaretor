// ======= SELECT HTML ELEMENTS =======
const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const button = document.getElementById("button");

// ======= COPY QUOTES ARRAY =======
// We make a copy to shuffle and remove used quotes
let quotesQueue = [...quotes];

// ======= FUNCTION TO GET RANDOM QUOTE WITHOUT REPEAT =======
function getQuote() {
  if (quotesQueue.length === 0) {
    // All quotes used, reset the queue
    quotesQueue = [...quotes];
    alert("All quotes have been shown! Resetting...");
  }

  // Pick random index from remaining quotes
  const randomIndex = Math.floor(Math.random() * quotesQueue.length);
  const selectedQuote = quotesQueue[randomIndex];

  // Show the quote
  quoteElement.textContent = selectedQuote.quote;
  authorElement.textContent = "— " + selectedQuote.author;

  // Remove used quote from the queue
  quotesQueue.splice(randomIndex, 1);
}

// ======= INITIAL QUOTE =======
getQuote();

// ======= BUTTON EVENT =======
button.addEventListener("click", getQuote);