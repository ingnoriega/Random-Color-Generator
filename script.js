const handup = document.getElementById("hup");
const hundowm = document.getElementById("hdowm");

const boxup = document.getElementById("cont2");
const boxdown = document.getElementById("cont3");
const inside = document.getElementById("h1-1");
const inside2 = document.getElementById("h1-2");

let contup = 0;
/*------handUp-----------------------------*/
handup.addEventListener("click", function () {
  contup = Math.round(Math.random() * 100);
  console.log(contup);
  boxup.style.backgroundColor =
    "#" + Math.floor(Math.random() * 16777215).toString(16);

  inside.textContent = contup;
  boxup.appendChild(inside);
});

/*------hanDowm-----------------------------*/

hundowm.addEventListener("click", function () {
  contup = contup - 1;

  boxdown.style.backgroundColor =
    "#" + Math.floor(Math.random() * 16777215).toString(16);
  inside2.textContent = contup;
  boxdown.appendChild(inside2);

  console.log(contup);
});
