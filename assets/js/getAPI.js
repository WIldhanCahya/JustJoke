
// DOM
let btn = document.getElementById("btn");
let content = document.getElementById("content");
let btnBg = document.querySelectorAll('.btn-bg')


// LocalStorage
const bg = localStorage.getItem('bg')
const txtColor = localStorage.getItem('txtColor')
document.body.style.backgroundColor = bg
content.style.color = txtColor


// API
const getData = async () => {
  let btnCounter = 0;
  try {
    const res = await fetch(
      "https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist,explicit"
    );
    const data = await res.json();
    if (data.joke) {
      content.textContent = data.joke;
      btn.textContent = "Haha Funny";
      btn.addEventListener("click", () => {
        location.reload();
      });
    } else {
      content.textContent = data.setup;
    }

    btn.addEventListener("click", () => {
      if (btnCounter == 1) {
        location.reload();
      } else {
        btnCounter = 1;
        content.textContent = data.delivery;
        btn.textContent = "Haha Funny";
      }
    });
  } catch (error) {
    location.reload();
    console.log(error);
  }
};


btnBg.forEach(button => {
  button.addEventListener("click", (style) => {

    const color = window.getComputedStyle(style.target)
    console.log(color.backgroundColor)
    document.body.style.backgroundColor = color.backgroundColor
    localStorage.setItem('bg', color.backgroundColor)

  if (color.color) {
    localStorage.setItem('txtColor', color.color)
    content.style.color = color.color
  } else if (color.border) {
    button.style.border = color.border
  }

})
})

getData();

