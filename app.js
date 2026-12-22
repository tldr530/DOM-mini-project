const likeBtn = document.querySelector(".likeBtn");
const count = document.querySelector(".count");

let counts = 0;

likeBtn.addEventListener("click", function () {
  likeBtn.textContent = "♥︎ Liked";
  counts = counts + 1;
  count.textContent = counts;
});
