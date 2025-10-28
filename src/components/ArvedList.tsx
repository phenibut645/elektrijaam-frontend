import React, { useEffect, useState } from "react";
import { getKoikMaksmataArved } from "../api/arvedApi";

export default function ArvedList() {
  const [arved, setArved] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  getKoikMaksmataArved()
    .then(data => {
      if (Array.isArray(data)) setArved(data);
      else setArved([]);
    })
    .catch(err => {
      console.error(err);
      setArved([]);
    })
    .finally(() => setLoading(false));
}, []);


  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ marginTop: 30 }}>
      <h2>Maksmata arved</h2>
      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Tarbijad (kVt)</th>
            <th>Summa (€)</th>
            <th>Tuleb tasuda enne</th>
          </tr>
        </thead>
        <tbody>
          {arved.map((a) => (
            <tr key={a.id}>
              <td>{new Date(a.kuupaev).toLocaleDateString()}</td>
              <td>{a.tarbimiseKogus}</td>
              <td>{a.summa}</td>
              <td>{new Date(a.maksestaatus?.maksetahtaeg).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
