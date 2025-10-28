const API_URL = process.env.REACT_APP_API_URL;

export async function getKoikMaksmataArved() {
  const res = await fetch(`${API_URL}/arve/unpaid`);
  if (!res.ok) throw new Error("error");
}

export async function getMaksetahtaegUletatud() {
  const res = await fetch(`${API_URL}/api/arve/unpaid/overdue`);
  return res.json();
}
