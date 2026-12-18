let recepty = [];

async function start() {
  const odpoved = await fetch("recepty.json", { cache: "no-cache" });
  recepty = await odpoved.json();
  console.log(recepty);  
  zobrazRecepty();    
}

function zobrazRecept(r) 
{
    const div = document.createElement("div");
    div.className = "karta";
    div.innerHTML = `
    <h3>${r.nazev}</h3>
    <p>${r.cas} min</p>
    <p>${r.tagy.join(", ")}</p>
    `;

    div.addEventListener("click", () => {
       zobrazDetail(r);
    });

    return div;
}

function zobrazRecepty() 
{
    const receptyDiv = document.getElementById("recepty");
    receptyDiv.innerHTML = "";

    for (const r of recepty)
    {
        const div = zobrazRecept(r);
        receptyDiv.appendChild(div);
    }
}

function zobrazDetail(r) 
{
    const detailDiv = document.getElementById("recept-detail");
    detailDiv.innerHTML = `
        <h2>${r.nazev}</h2>
        <p>${r.cas} min</p>
        <h3>Ingredience</h3>
        <p>${r.ingredience.join(", ")}</p>
        <h3>Postup</h3>
        <p>${r.postup}</p>
    `;
    detailDiv.scrollIntoView();
}

start();
