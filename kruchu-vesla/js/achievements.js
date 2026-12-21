// Добавляйте карточки спортсменов сюда. Для фото используйте файл из assets/images.
// Пример структуры: { name: "", competition: "", result: "", photo: "athlete.jpg" }.
const athleteResults = [];

const resultsContainer = document.querySelector("[data-athlete-results]");
const emptyResults = document.querySelector("[data-athlete-empty]");

for (const athlete of athleteResults) {
  const card = document.createElement("article");
  card.className = "card athlete-card";

  if (athlete.photo) {
    const photo = document.createElement("img");
    photo.src = "../assets/images/" + athlete.photo;
    photo.alt = athlete.name;
    photo.loading = "lazy";
    card.append(photo);
  }

  const name = document.createElement("h3");
  name.textContent = athlete.name;
  const competition = document.createElement("p");
  competition.textContent = athlete.competition;
  const result = document.createElement("p");
  result.textContent = athlete.result;
  card.append(name, competition, result);
  resultsContainer.append(card);
}

emptyResults.hidden = athleteResults.length > 0;
