export default function Navbar() {
  const irAInicio = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-40 border-b border-(--line) bg-[rgba(246,242,233,0.88)] px-6 py-4 text-(--ink) backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight text-(--pine)" style={{ fontFamily: 'var(--font-display)' }}>
          Art4
        </h1>
        <button
          type="button"
          onClick={irAInicio}
          className="rounded-full bg-(--pine) px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-(--moss)"
        >
          Inicio
        </button>
      </div>
    </nav>
  );
}