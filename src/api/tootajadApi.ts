const API_URL = process.env.REACT_APP_API_URL;

export async function getTootajad(page: number = 1) {
  const res = await fetch(`${API_URL}/tootajad?page=${page}`);
  if (!res.ok) throw new Error("error");
  return res.json();
}
