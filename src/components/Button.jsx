export default function Button({ texto, onClick, color = 'bg-[var(--pine)]', className = '' }) {
  return (
    <button 
      type="button"
      onClick={onClick}
      className={`${color} inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[var(--moss)] focus:ring-offset-2 focus:ring-offset-white ${className}`}
    >
      {texto}
    </button>
  );
}