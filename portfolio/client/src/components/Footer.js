// client/src/components/Footer.js
import React from "react";

const style = {
  wrapper: {
    background: "#07070b",
    color: "rgba(245,242,236,0.18)",
    textAlign: "center",
    padding: "1.5rem",
    fontSize: "0.6rem",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    borderTop: "1px solid rgba(245,242,236,0.06)",
  },
};

export default function Footer() {
  return (
    <footer style={style.wrapper}>
      Poojitha Sree Avulapati &nbsp;·&nbsp; Vijayawada, Andhra Pradesh
      &nbsp;·&nbsp; B.Sc. CS, KL University &nbsp;·&nbsp; 2027
    </footer>
  );
}
