// 3-o'quvchi · aloqa.html — forma yuborilsa, "Rahmat!" chiqadi
{
  const forma = document.getElementById("forma");
  const ok = document.getElementById("forma-ok");
  forma.addEventListener("submit", (e) => {
    e.preventDefault();
    const ism = document.getElementById("ism").value.trim();
    ok.textContent = `Rahmat, ${ism}! Tez orada siz bilan bog'lanamiz.`;
    ok.style.display = "block";
    forma.reset();
  });
}
