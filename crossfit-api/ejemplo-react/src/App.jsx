import { useEffect, useState } from "react";

const API_URL = "http://localhost:8080/api/rutinas";

export default function App() {
  const [rutinas, setRutinas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Error al cargar las rutinas");
        return res.json();
      })
      .then((data) => setRutinas(data))
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, []);

  if (cargando) return <p>Cargando rutinas...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Rutinas de CrossFit</h1>
      <ul>
        {rutinas.map((rutina) => (
          <li key={rutina.id}>
            <h2>{rutina.nombre}</h2>
            <p>{rutina.descripcion}</p>
            <p>
              Nivel: {rutina.nivel} — Duración: {rutina.duracionMinutos} min
            </p>
            <ul>
              {rutina.ejercicios.split(";").map((ejercicio, i) => (
                <li key={i}>{ejercicio.trim()}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
