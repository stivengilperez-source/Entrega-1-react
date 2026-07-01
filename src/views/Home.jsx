import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import Button from '../components/Button';

export default function Home({ obras }) {
  const irAGaleria = () => {
    document.getElementById('galeria')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen text-(--ink)">
      <Navbar />

      <main className="mx-auto flex max-w-6xl flex-1 flex-col px-6 py-10">
        <div className="mb-8 max-w-3xl space-y-4 rounded-[28px] border border-(--line) bg-[linear-gradient(135deg,var(--paper)_0%,var(--paper-2)_100%)] p-6 shadow-[0_12px_28px_rgba(21,32,27,0.06)]">
          <p className="text-xs uppercase tracking-[0.32em] text-(--pine)" style={{ fontFamily: 'var(--font-mono)' }}>
            Selección curada
          </p>
          <h2 className="text-4xl font-semibold text-(--ink) md:text-5xl" style={{ fontFamily: 'var(--font-display)' }}>
            Galería destacada
          </h2>
          <p className="max-w-2xl text-base text-(--ink)/75">
            Colección destacada.
          </p>
          <div className="pt-2">
            <Button texto="Ver obras" onClick={irAGaleria} color="bg-(--marigold)" className="text-(--ink)" />
          </div>
        </div>

        <div id="galeria" className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {obras.map((obra) => (
            <ProductCard key={obra.id} obra={obra} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}