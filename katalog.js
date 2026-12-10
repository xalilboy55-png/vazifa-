// 2-o'quvchi · katalog.html — toifa bosilsa, kitoblar saralanadi
// KITOBLAR va kartochka() script.js dan olinadi

{
  const katalog = document.getElementById("katalog");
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
