// 1-o'quvchi · Sahifa — umumiy skript (kitoblar, kartochka, savat)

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

savatniKorsat();
