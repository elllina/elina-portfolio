export default function Footer() {
  return (
    <footer className="py-10 border-t border-ink/5">
      <div className="page-container flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-display font-extrabold text-sm text-ink">
          Elina Sargsyan<span className="text-accent">.</span>
        </p>
        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-soft">
          Product strategy · Vision · Execution
        </p>
        <p className="font-mono text-xs text-ink-soft">
          © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
