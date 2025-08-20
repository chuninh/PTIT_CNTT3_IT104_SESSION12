
type ColorBoxProps = {
  color: string;
};

const ColorBox = ({ color }: ColorBoxProps) => {
  return (
    <div style={{ textAlign: "center", margin: "20px" }}>
      <div
        style={{
          width: "200px",
          height: "200px",
          backgroundColor: color,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          fontWeight: "bold",
          margin: "0 auto",
        }}
      >
        Box
      </div>
      <p>{color}</p>
    </div>
  );
};

export default ColorBox;
