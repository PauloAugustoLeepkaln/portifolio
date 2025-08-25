export default function Card({ imagem, titulo }) {
  return (
    <div style={styles.card}>
      <img src={imagem} alt={titulo} style={styles.image}/>
      <h2>{titulo}</h2>
    </div>
  )
}

const styles = {
  card: {
    border: "10px solid #ccc",
    borderRadius: "10px",
    padding: "15px",
    margin: "20px auto",
    maxWidth: "400px",
    textAlign: "center",
  },
    image: {
    margin: "0 auto",
    maxWidth: "100%",
    borderRadius: "8px"
}
}
