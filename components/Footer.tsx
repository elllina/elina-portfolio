export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-display text-sm text-gray-600">
          Elina Sargsyan<span className="text-violet-600">.</span>
        </div>
        <p className="text-xs text-gray-700 font-mono">
          Built with Claude Code in 1 day · Next.js + Tailwind
        </p>
        <p className="text-xs text-gray-700">
          © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
