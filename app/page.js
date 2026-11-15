import ConfettiEffect from "./ConfettiEffect";

async function getTotalPublicacoes() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      { next: { revalidate: 60 } },
    );
    if (!response.ok) return null;

    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await getTotalPublicacoes();

  return (
    <main className="em-construcao">
      <ConfettiEffect />
      <h1>Estamos em construção</h1>
      <p>
        {total !== null
          ? `O TabNews tem ${total.toLocaleString("pt-BR")} publicações.`
          : "Não foi possível carregar o total de publicações do TabNews."}
      </p>
    </main>
  );
}
