const API_URL = process.env.REACT_APP_API_URL;

export async function getSeadmed() {
  const res = await fetch(`${API_URL}/seade`);
  if (!res.ok) throw new Error("error");
  return res.json();
}

export async function getAktiivsedSeadmed() {
  const res = await fetch(`${API_URL}/seade/aktiivsed`);
  return res.json();
}

export async function getHooldustVajavad() {
  const res = await fetch(`${API_URL}/seade/hooldusvajavad`);
  return res.json();
}

export async function lisaSeade(data: any) {
  const res = await fetch(`${API_URL}/seade`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || "error");
  }
  return res.json();
}
