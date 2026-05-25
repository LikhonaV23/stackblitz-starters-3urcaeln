"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [anime, setAnime] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchAnime() {
      try {
        const res = await fetch("https://api.jikan.moe/v4/top/anime");
        const data = await res.json();
        setAnime(data.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    }

    fetchAnime();
  }, []);

  const filteredAnime = anime.filter(a =>
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main style={{
      minHeight: "100vh",
      background: "#0f0f0f",
      color: "white",
      fontFamily: "Arial",
      padding: "30px"
    }}>

      <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>
        🔥 FireAnime (Live)
      </h1>

      <input
        placeholder="Search anime..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "100%",
          maxWidth: "300px",
          marginBottom: "25px",
          borderRadius: "8px",
          border: "none"
        }}
      />

      {loading ? (
        <p>Loading anime...</p>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "20px"
        }}>
          {filteredAnime.map((a) => (
            <div key={a.mal_id} style={{
              background: "#1a1a1a",
              borderRadius: "12px",
              overflow: "hidden"
            }}>
              <img
                src={a.images.jpg.image_url}
                alt={a.title}
                style={{ width: "100%", height: "250px", objectFit: "cover" }}
              />
              <div style={{ padding: "10px" }}>
                <h3 style={{ fontSize: "14px" }}>{a.title}</h3>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}