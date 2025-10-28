import React, { useState } from "react";
import { lisaSeade } from "../api/seadmedApi";

export default function LisaSeadeForm() {
  const [nimetus, setNimetus] = useState("");
  const [tootja, setTootja] = useState("");
  const [hooldus, setHooldus] = useState("");
  const [soetus, setSoetus] = useState("");
  const [jaak, setJaak] = useState("");
  const [aktiivne, setAktiivne] = useState(true);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      await lisaSeade({
        nimetus,
        tootja,
        jargmineHooldus: hooldus,
        soetusmaksumus: parseFloat(soetus),
        jaakmaksumus: parseFloat(jaak),
        aktiivne,
      });

      alert("Seade lisatud!");
      setNimetus(""); setTootja(""); setHooldus(""); setSoetus(""); setJaak("");
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <div style={{ marginTop: 20 }}>
      <h3>Seadme lisamine</h3>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input placeholder="Nimetamine" value={nimetus} onChange={e => setNimetus(e.target.value)} required />
        <input placeholder="Tootja" value={tootja} onChange={e => setTootja(e.target.value)} required />
        <input type="date" value={hooldus} onChange={e => setHooldus(e.target.value)} required />
        <input placeholder="Hind" type="number" value={soetus} onChange={e => setSoetus(e.target.value)} required />
        <input placeholder="Jääk" type="number" value={jaak} onChange={e => setJaak(e.target.value)} required />
        <label>
          Aktiivselt:
          <input type="checkbox" checked={aktiivne} onChange={e => setAktiivne(e.target.checked)} />
        </label>
        <button type="submit">Lisa</button>
      </form>
    </div>
  );
}
