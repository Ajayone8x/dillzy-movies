export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-mesh">
      <h1 className="font-display text-6xl md:text-8xl tracking-wider text-glow mb-4">
        404
      </h1>
      <p className="font-heading text-xl text-text-secondary mb-8">
        Title not found
      </p>
      <a
        href="/"
        className="px-6 py-3 rounded-full bg-gradient-to-r from-accent-red to-accent-purple text-white font-heading font-semibold hover:shadow-lg hover:shadow-accent-red/30 transition-all"
      >
        Go Home
      </a>
    </div>
  );
}
