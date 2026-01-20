const wrapper = document.querySelector(".wrapper"),
  searchInput = wrapper.querySelector("input"),
  synonyms = wrapper.querySelector(".synonyms .list");
(infoText = wrapper.querySelector(".info-text")),
  (volumIcon = wrapper.querySelector(".word i")),
  (removeIcon = wrapper.querySelector(".search span"));
let audio;

function data(result, word) {
  if (result.title) {
    infoText.innerHTML = `Cant find meaning of <span>${word}</span>, please try to search for another word`;
  } else {
    console.log(result);
    wrapper.classList.add("active");
    let definitions = result[0].meanings[0].definitions[0],
      phonetics = `${result[0].meanings[0].partOfSpeech} /${result[0].phonetics[0].text}/`;

    //lets pass the particuler response data to a particuler html element
    document.querySelector(".word p").innerText = result[0].word;
    document.querySelector(".word span").innerText = phonetics;
    document.querySelector(".meaning span").innerText = definitions.definition;
    document.querySelector(".example span").innerText = definitions.example;
    audio = new Audio("https:" + result[0].phonetics[0].audio); // creating new audio obj and passing audio

    if (definitions.synonyms[0] == undefined) {
      //if there is no synonym then hide the synonymos
      synonyms.parentElement.style.display = "none";
    } else {
      synonyms.parentElement.style.display = "block";
      synonyms.innerHTML = "";
      for (let i = 0; i < 5; i++) {
        // getting only five synonymos out of many
        let tag = `<span onclick=search('${definitions.synonyms[i]}')>${definitions.synonyms[i]},</span>`;
        synonyms.insertAdjacentHTML("beforeend", tag); // passing all five synonymos inside synonymos
      }
    }
  }
}

function search(word) {
  searchInput.value = word;
  fetchApi(word);
  wrapper.classList.remove("active");
}

// fetch Api function

function fetchApi(word) {
  wrapper.classList.remove("active");
  infoText.style.color = "#000";
  infoText.innerHTML = `searching the meaning of <span>"${word}"</span>`;
  let url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
  fetch(url)
    .then((res) => res.json())
    .then((result) => data(result, word));
}

searchInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter" && e.target.value) {
    fetchApi(e.target.value);
  }
});

volumIcon.addEventListener("click", () => {
  audio.play();
});

removeIcon.addEventListener("click", () => {
  searchInput.value = "";
  searchInput.focus();
  wrapper.classList.remove("active");
  infoText.style.color = "#000";
  infoText.innerHTML =
    "Type a Word ad press enter to get meaning, example, pronunciation and synonyms of that typed word.";
});

