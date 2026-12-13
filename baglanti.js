const SUPABASE_ADRES = "https://pubikziykynafkvevqnh.supabase.co";
const SUPABASE_ANAHTAR = "sb_publishable_37vUK2OkR81l1ra5RHHKDw_qbnrPsv1";

const db = supabase.createClient(SUPABASE_ADRES, SUPABASE_ANAHTAR);

function yazi(deger) {
  return String(deger ?? "").replace(/[&<>"']/g, (h) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[h]);
}

async function kullaniciyiAl() {
  const cevap = await db.auth.getUser();
  return cevap.data.user;
}

async function menuyuGuncelle() {
  const kullanici = await kullaniciyiAl();
  const link = document.getElementById("girisLinki");

  if (kullanici && link) {
    link.textContent = "Çıkış";
    link.href = "#";
    link.addEventListener("click", async (e) => {
      e.preventDefault();
      await db.auth.signOut();
      location.href = "index.html";
    });
  }
}

menuyuGuncelle();
