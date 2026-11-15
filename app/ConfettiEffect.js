"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// O confete é decorativo: carregá-lo à parte tira a biblioteca do JavaScript crítico.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function ConfettiEffect() {
  const [size, setSize] = useState(null);

  useEffect(() => {
    function updateSize() {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    }

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  if (!size) return null;

  return (
    <Confetti
      width={size.width}
      height={size.height}
      recycle={false}
      numberOfPieces={500}
      style={{ position: "fixed", top: 0, left: 0, pointerEvents: "none" }}
    />
  );
}
