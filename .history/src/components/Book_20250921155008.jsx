import React from "react";

export default function Book({ title, price, image, url }) {
  return (
    <div
      style={{
        width: "220px",
        height: "320px",
        borderRadius: "16px",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#fdf6f0",
        boxShadow: "0 4px 8px rgba(0,0,0,0.08)",
      }}
    >
      <img
        src={image}
        alt={title}
        style={{ maxWidth: "100%", maxHeight: "140px", objectFit: "contain" }}
      />
      <h3 style={{ fontSize: "15px", fontWeight: "bold", textAlign: "center" }}>
        {title}
      </h3>
      <p style={{ fontSize: "13px", color: "#8b6f47" }}>{price}</p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          fontSize: "13px",
          background: "#b08968",
          color: "white",
          padding: "6px 10px",
          borderRadius: "8px",
          textDecoration: "none",
        }}
      >
        Learn more
      </a>
    </div>
  );
}
