import { useState } from 'react';
import Button from './Button';

export default function ProductCard({ obra }) {
  const [mostrarDetalles, setMostrarDetalles] = useState(false);
  const { titulo, autor, imagen, anio, tecnica, descripcion } = obra;

  return (
    <article className="group overflow-hidden rounded-3xl border border-(--line) bg-(--paper-2) shadow-[0_12px_28px_rgba(21,32,27,0.08)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(21,32,27,0.12)]">
      <div className="overflow-hidden">
        <img src={imagen} alt={titulo} className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-105" />
      </div>
      <div className="space-y-2 p-5">
        <p className="text-xs uppercase tracking-[0.28em] text-(--clay)" style={{ fontFamily: 'var(--font-mono)' }}>
          Obra destacada
        </p>
        <h3 className="text-2xl font-semibold text-(--ink)" style={{ fontFamily: 'var(--font-display)' }}>
          {titulo}
        </h3>
        <p className="text-sm text-(--ink)/75">{autor}</p>
        <p className="text-sm text-(--ink)/70">{anio} ~ {tecnica}</p>
        <div className="pt-2">
          <Button
            texto={mostrarDetalles ? 'Ocultar' : 'Ver más'}
            onClick={() => setMostrarDetalles((valor) => !valor)}
            color="bg-(--pine)"
          />
        </div>
        {mostrarDetalles && (
          <p className="rounded-2xl border border-(--line) bg-white/60 p-4 text-sm leading-relaxed text-(--ink)/80">
            {descripcion}
          </p>
        )}
      </div>
    </article>
  );
}