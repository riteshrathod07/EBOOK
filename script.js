let currentPage = 0;

const totalPages = 5;

const pageNames = [
  "Cover",
  "Poem 01",
  "Poem 02",
  "Poem 03",
  "Shayari"
];

function showScreen(screenId) {

  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


function showLetter() {
  showScreen("first-letter");
}


function goToEbook() {

  currentPage = 0;

  showScreen("ebook-section");

  updateBook();
}


function updateBook() {

  const pages = document.querySelectorAll(".book-page");

  pages.forEach((page, index) => {
    page.classList.toggle("active", index === currentPage);
  });

  document.getElementById("pageCounter").textContent =
    `${pageNames[currentPage]} · ${currentPage + 1} / ${totalPages}`;

  document.getElementById("prevPage").disabled =
    currentPage === 0;

  document.getElementById("nextPage").disabled =
    currentPage === totalPages - 1;

  document.getElementById("finishBook").style.display =
    currentPage === totalPages - 1 ? "inline-block" : "none";

}


function changePage(direction) {

  const newPage = currentPage + direction;

  if (newPage < 0 || newPage >= totalPages) {
    return;
  }

  currentPage = newPage;

  updateBook();

  document.querySelector(".book").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

}


function goToFlowers() {
  showScreen("flowers");
}


function revealFinalLetter() {
  showScreen("final-letter");
}


function restartStory() {

  currentPage = 0;

  showScreen("welcome");

}