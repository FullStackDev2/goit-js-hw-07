const categories = document.querySelectorAll("#categories .item");

console.log(`Number of categories: ${categories.length}`);

categories.forEach((yeniliste) => {
  const baslik = yeniliste.querySelector("h2").textContent;
  const elementSelect  = yeniliste.querySelectorAll("ul li").length;

  console.log(`Category: ${baslik}`);
  console.log(`Elements: ${elementSelect}`);
});
