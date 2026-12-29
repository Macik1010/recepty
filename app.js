
let recepty = [];

async function start() {
  const odpoved = await fetch("recepty.json", { cache: "no-cache" });
  recepty = await odpoved.json();
  console.log(recepty);
  zobrazRecepty();
}

function tagyHtml(tagy) {
  return tagy.map(t => `<span class="tag">${t}</span>`).join("");
}

function zobrazRecept(r) {
  const div = document.createElement("div");
  div.className = "karta";

  div.innerHTML = `
    <img class="recept-obrazek" src="${r.obrazek}" alt="${r.nazev}">
    <h3>${r.nazev}</h3>
    <p class="cas">${r.cas} min</p>
    ${r.casPripravy && r.casPripravy !== "0"
      ? `<p class="cas">Doba přípravy: ${r.casPripravy}</p>`
      : ""}
    <div class="tagy">${tagyHtml(r.tagy)}</div>
  `;

  div.addEventListener("click", () => {
    zobrazDetail(r);
  });

  return div;
}

function zobrazDetail(r) {
  let porce = r.pocetPorci;

  let embedUrl = "";
  if (r.odkaz) {
    const cistaUrl = r.odkaz.split("?")[0].replace(/\/$/, "");
    embedUrl = `${cistaUrl}/embed`;
  }

  document.getElementById("recept-detail").innerHTML = `
    <header class="detail-hlavicka">

      <div class="detail-title-row">
        <h2>${r.nazev}</h2>
        <div class="tagy">${tagyHtml(r.tagy)}</div>
      </div>

      <p class="cas">${r.cas} min</p>

      ${r.casPripravy && r.casPripravy !== "0"
        ? `<p class="cas">Doba přípravy: ${r.casPripravy}</p>`
        : ""}

      <div class="porce">
        <button id="serv-btn-decrease">−</button>
        <span id="serv-text"></span>
        <button id="serv-btn-increase">+</button>
      </div>

    </header>

    <div class="detail-telo">
      <section>
        <h3>Ingredience</h3>
        <ul id="ingredience-seznam"></ul>
      </section>

      <section>
        <h3>Postup</h3>
        <ol>${r.postup.map(krok => `<li>${krok}</li>`).join("")}</ol>
      </section>

      <section>
        ${r.odkaz
        ? `<section class="video-sekce">
            <h3>Video postup</h3>
            <iframe
              src="${embedUrl}"
              width="400"
              height="650"
              frameborder="0"
              scrolling="no"
              allowtransparency="true"
              allowfullscreen="true"
              style="max-width: 100%; border-radius: 12px; border: 1px solid #ddd;">
            </iframe>
          </section>`
        : ""}
      </section>
    </div>
  `;

  const seznam = document.getElementById("ingredience-seznam");
  const text = document.getElementById("serv-text");
  const plus = document.getElementById("serv-btn-increase");
  const minus = document.getElementById("serv-btn-decrease");

  function prekresli() {
    const koeficient = porce / r.pocetPorci;

    seznam.innerHTML = r.ingredience
      .map(i => `
        <li>
          ${i.pocet === 0
            ? "+"
            : Math.round(i.pocet * koeficient * 100) / 100}
          ${i.jednotka} ${i.nazev}
        </li>
      `)
      .join("");

    text.textContent = `Počet porcí: ${porce}`;
    minus.disabled = porce <= 1;
  }

  plus.addEventListener("click", () => {
    porce++;
    prekresli();
  });

  minus.addEventListener("click", () => {
    if (porce > 1) {
      porce--;
      prekresli();
    }
  });

  prekresli();

  document.getElementById("recept-dialog").showModal();
}

function bezDiakritiky(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function zobrazRecepty(string = "") {
  const receptyDiv = document.getElementById("recepty");
  receptyDiv.innerHTML = "";

  const hledanyText = bezDiakritiky(string.toLowerCase().trim());

  for (const r of recepty) {
    if (hledanyText) {
      const nazev = bezDiakritiky(r.nazev.toLowerCase());

      const nazevSpravne = nazev.includes(hledanyText);

      const tagSpravne = r.tagy.some(tag =>
        bezDiakritiky(tag.toLowerCase()).includes(hledanyText)
      );

      if (!nazevSpravne && !tagSpravne) continue;
    }

    const div = zobrazRecept(r);
    receptyDiv.appendChild(div);
  }
}

function vyhledejRecepty(string) {
  zobrazRecepty(string);
}

document.getElementById("search").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    vyhledejRecepty(e.target.value);
  }
});

document.getElementById("search").addEventListener("input", (e) => {
  vyhledejRecepty(e.target.value);
});

document.getElementById("close-btn").addEventListener("click", () => {
  document.getElementById("recept-dialog").close();
});

start();
