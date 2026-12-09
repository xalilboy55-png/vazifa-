// Sahifa — umumiy skript

// Kitoblar ro'yxati
const KITOBLAR = [
  { nomi: "O'tkan kunlar", muallif: "Abdulla Qodiriy", narx: 65000, toifa: "badiiy" },
  { nomi: "Mehrobdan chayon", muallif: "Abdulla Qodiriy", narx: 60000, toifa: "badiiy" },
  { nomi: "Kecha va kunduz", muallif: "Cho'lpon", narx: 55000, toifa: "badiiy" },
  { nomi: "Ufq", muallif: "Said Ahmad", narx: 62000, toifa: "badiiy" },
  { nomi: "Shum bola", muallif: "G'afur G'ulom", narx: 45000, toifa: "bolalar" },
  { nomi: "Sariq devni minib", muallif: "Xudoyberdi To'xtaboyev", narx: 50000, toifa: "bolalar" },
  { nomi: "Dunyoning ishlari", muallif: "O'tkir Hoshimov", narx: 48000, toifa: "badiiy" },
  { nomi: "Alkimyogar", muallif: "Paulo Koelo", narx: 58000, toifa: "badiiy" },
  { nomi: "Qisqacha vaqt tarixi", muallif: "Stiven Xoking", narx: 70000, toifa: "ilmiy" },
  { nomi: "Sapiens", muallif: "Yuval Noy Harari", narx: 75000, toifa: "ilmiy" },
  { nomi: "Boy ota, kambag'al ota", muallif: "Robert Kiyosaki", narx: 52000, toifa: "biznes" },
  { nomi: "Atom odatlar", muallif: "Jeyms Klir", narx: 59000, toifa: "biznes" },
];

const narxFormat = (n) => n.toLocaleString("ru-RU").replace(/ /g, " ") + " so'm";

function kartochka(k) {
  return `
    <article class="card">
      <div class="rasm">RASM<br>kitob muqovasi</div>
      <div class="card-body">
        <h3 class="card-title">${k.nomi}</h3>
        <p class="card-author">${k.muallif}</p>
        <div class="card-foot">
          <span class="price">${narxFormat(k.narx)}</span>
          <button class="btn btn-secondary savatga">Savatga</button>
        </div>
      </div>
    </article>`;
}

// Savat (localStorage'da saqlanadi)
function savatniOqi() {
  try { return Number(localStorage.getItem("savat")) || 0; } catch { return 0; }
}
function savatniYoz(n) {
  try { localStorage.setItem("savat", n); } catch {}
}
function savatniKorsat() {
  const el = document.getElementById("savat");
  if (el) el.textContent = `Savat (${savatniOqi()})`;
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".savatga");
  if (!btn) return;
  savatniYoz(savatniOqi() + 1);
  savatniKorsat();
  btn.textContent = "Qo'shildi ✓";
  btn.classList.add("added");
  setTimeout(() => { btn.textContent = "Savatga"; btn.classList.remove("added"); }, 1200);
});

// Bosh sahifa: yangi kitoblar
const yangi = document.getElementById("yangi-kitoblar");
if (yangi) yangi.innerHTML = [0, 2, 4, 5].map((i) => kartochka(KITOBLAR[i])).join("");

// Katalog: qidiruv, toifa, sahifalash
const katalog = document.getElementById("katalog");
if (katalog) {
  const HAR_SAHIFA = 8;
  let toifa = "hammasi", sahifa = 1, soz = "";
  const qidiruv = document.getElementById("qidiruv");
  const bosh = document.getElementById("bosh");
  const pager = document.getElementById("pager");

  function chiz() {
    const royxat = KITOBLAR.filter((k) =>
      (toifa === "hammasi" || k.toifa === toifa) &&
      (k.nomi + " " + k.muallif).toLowerCase().includes(soz)
    );
    const jami = Math.max(1, Math.ceil(royxat.length / HAR_SAHIFA));
    if (sahifa > jami) sahifa = jami;
    katalog.innerHTML = royxat.slice((sahifa - 1) * HAR_SAHIFA, sahifa * HAR_SAHIFA).map(kartochka).join("");
    bosh.style.display = royxat.length ? "none" : "block";

    let html = "";
    for (let i = 1; i <= jami; i++) html += `<button data-p="${i}" class="${i === sahifa ? "active" : ""}">${i}</button>`;
    if (sahifa < jami) html += `<button data-p="${sahifa + 1}">Keyingi</button>`;
    pager.innerHTML = royxat.length ? html : "";
  }

  qidiruv.addEventListener("input", () => { soz = qidiruv.value.trim().toLowerCase(); sahifa = 1; chiz(); });
  document.querySelectorAll(".chip").forEach((c) =>
    c.addEventListener("click", () => {
      document.querySelector(".chip.active").classList.remove("active");
      c.classList.add("active");
      toifa = c.dataset.toifa; sahifa = 1; chiz();
    })
  );
  pager.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) { sahifa = Number(b.dataset.p); chiz(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  });
  chiz();
}

// Aloqa formasi
const forma = document.getElementById("forma");
if (forma) {
  forma.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("forma-ok").style.display = "block";
    forma.reset();
  });
}

savatniKorsat();
