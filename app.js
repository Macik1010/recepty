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

function zobrazDetail(r) {
  document.getElementById("recept-detail").innerHTML = `
    <h2>${r.nazev}</h2>
    <p>${r.cas} min</p>
    <h3>Ingredience</h3>
    <p>${r.ingredience.join(", ")}</p>
    <h3>Postup</h3>
    <p>${r.postup}</p>
  `;
  document.getElementById("recept-dialog").showModal();
}

function bezDiakritiky(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function zobrazRecepty(string) 
{
    const receptyDiv = document.getElementById("recepty");
    receptyDiv.innerHTML = "";

    for (const r of recepty)
    {
        if (string)
        {
            const nazev = bezDiakritiky(r.nazev.toLowerCase());
            const str = bezDiakritiky(string.toLowerCase());

            const nazevSpravne = nazev.includes(str);
            let tagSpravne = false;

            for (const tag of r.tagy)
            {
                tagSpravne = bezDiakritiky(tag.toLowerCase()).includes(str);
                if (tagSpravne) break;
            }

            if (!nazevSpravne && !tagSpravne) continue;
        }
        
        const div = zobrazRecept(r);
        receptyDiv.appendChild(div);
    }
}

function vyhledejRecepty(string) 
{
    zobrazRecepty(string);
}

document.getElementById("search-btn").addEventListener("click", () => {
    vyhledejRecepty(document.getElementById("search").value);
});

document.getElementById("search").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        vyhledejRecepty(e.target.value);
    }
});

document.getElementById("close-btn").addEventListener("click", () => {
    document.getElementById("recept-dialog").close();
});

start();
