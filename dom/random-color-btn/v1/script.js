const btn = document.querySelector(".btn");
function randomHSL() {
  console.log("clicked!");
  return `hsl(${Math.floor(Math.random() * 361)}, 80%, 80%)`;
}
btn.addEventListener("click", () => {
  btn.style.backgroundColor = randomHSL();
});
