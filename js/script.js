// Campus Life Super App
// API integration and event-driven programming

const jokeButton = document.getElementById("jokeBtn");

if (jokeButton) {
  jokeButton.addEventListener("click", async function () {
    try {
      const response = await fetch(
        "https://api.chucknorris.io/jokes/random"
      );

      const joke = await response.json();

      document.getElementById("jokeDisplay").innerHTML =
        joke.value;

    } catch (error) {

      document.getElementById("jokeDisplay").innerHTML =
        "Unable to load joke right now.";

      console.log(error);
    }
  });
}