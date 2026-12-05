import { useState } from "react";

export default function ContadorCondicional({ ativo }) {
  if (ativo) {
    const [contador] = useState(0);
    return contador;
  }

  return null;
}
