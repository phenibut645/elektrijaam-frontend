import React, { useEffect, useState } from "react";
import { getSeadmed } from "../api/seadmedApi";

export default function SeadmedList() {
  const [seadmed, setSeadmed] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSeadmed()
      .then(setSeadmed)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Laadimine...</p>;

  return (
    <div>
      <h2>Seadmete loend</h2>
      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>Nimetamine</th>
            <th>Tootja</th>
            <th>Järgmine ТО</th>
            <th>Hind</th>
            <th>Jääk</th>
            <th>Aktiivselt</th>
          </tr>
        </thead>
        <tbody>
          {seadmed.map((s) => (
            <tr key={s.id}>
              <td>{s.nimetus}</td>
              <td>{s.tootja}</td>
              <td>{new Date(s.jargmineHooldus).toLocaleDateString()}</td>
              <td>{s.soetusmaksumus} €</td>
              <td>{s.jaakmaksumus} €</td>
              <td>{s.aktiivne ? "Jah" : "Ei"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
