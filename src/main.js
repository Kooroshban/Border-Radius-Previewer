const rediuseEl = document.getElementById("rediuse");
const inputRediuseEl = document.getElementById("inputRediuse");
const numberEl = document.getElementById("number");
const CopyEl = document.getElementById("Copy");
const borderRadidsEl = document.getElementById("borderRadids");
const cssEl = document.getElementById("css");

inputRediuseEl.addEventListener("input", (e) => {
  let percent = e.target.value;
  console.log(percent);
  borderRadidsEl.style.borderRadius = `${percent}px`;
  cssEl.innerHTML = `border-radius: ${percent}px`;
  rediuseEl.innerText = `${percent}`;
});

CopyEl.addEventListener("click", () => {

    navigator.clipboard.writeText(cssEl.textContent);
});
