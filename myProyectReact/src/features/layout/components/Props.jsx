import React from "react";

export const Props = () => {
  return (
    <div style={{ backgroundColor: "#f8f9fa", padding: "60px 20px" }}>

      {/* TÍTULO */}
      <h1 style={{ textAlign: "center", fontWeight: "bold", marginBottom: "20px" }}>
        Props React
      </h1>

      {/* DESCRIPCIÓN */}
      <p
        style={{
          textAlign: "center",
          maxWidth: "700px",
          margin: "0 auto 60px auto",
          color: "#555",
          fontSize: "18px"
        }}
      >
        Este componente demuestra el uso de props en React. Cada Avatar recibe datos desde el componente padre,
        permitiendo reutilizar el mismo componente con diferente información.
      </p>

      {/* AVATARES */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "80px",
          flexWrap: "wrap"
        }}
      >

        <div style={{ textAlign: "center" }}>
          <img
            src="https://i.pinimg.com/736x/49/36/12/4936120b982fa7b32a408fe14af4208f.jpg"
            alt="Bachira"
            style={{
              width: "130px",
              height: "130px",
              borderRadius: "50%",
              objectFit: "cover"
            }}
          />
          <h3 style={{ marginTop: "15px" }}>Meguru Bachira</h3>
        </div>

        <div style={{ textAlign: "center" }}>
          <img
            src="https://i.pinimg.com/736x/f0/75/a8/f075a8d635627abd3571e2dbe50c3815.jpg"
            alt="Aklilu Lemma"
            style={{
              width: "130px",
              height: "130px",
              borderRadius: "50%",
              objectFit: "cover"
            }}
          />
          <h3 style={{ marginTop: "15px" }}>Tokita Ohma</h3>
        </div>

        <div style={{ textAlign: "center" }}>
          <img
            src="https://i.pinimg.com/1200x/5b/5c/13/5b5c133297a0d72f14f583892a0ec2f1.jpg"
            alt="Lin Lanying"
            style={{
              width: "130px",
              height: "130px",
              borderRadius: "50%",
              objectFit: "cover"
            }}
          />
          <h3 style={{ marginTop: "15px" }}>Ken Kaneki</h3>
        </div>

      </div>

    </div>
  );
};