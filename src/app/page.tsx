import Game from "@/components/Game";

// Server component: rendered once at build time (static export).
export default function Page() {
  return (
    <main className="page">
      <header className="intro">
        <h1>Sheepdog</h1>
        <p>Move your pointer: the dog follows it and the sheep scatter.</p>
      </header>
      <Game />
    </main>
  );
}
