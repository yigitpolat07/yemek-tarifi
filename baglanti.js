const SUPABASE_ADRES = "https://pubikziykynafkvevqnh.supabase.co";
const SUPABASE_ANAHTAR = "sb_publishable_37vUK2OkR81l1ra5RHHKDw_qbnrPsv1";

const db = supabase.createClient(SUPABASE_ADRES, SUPABASE_ANAHTAR);

function yazi(deger) {
  return String(deger ?? "").replace(/[&<>"']/g, (h) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[h]);
}
