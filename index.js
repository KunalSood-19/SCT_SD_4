async function scrape() {
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();

  let html = "";
  data.products.forEach(p => {
    html += `<div>
      <h3>${p.title}</h3>
      <p>Price: $${p.price}</p>
      <p>Rating: ${p.rating}</p>
    </div>`;
  });

  document.getElementById("output").innerHTML = html;
}