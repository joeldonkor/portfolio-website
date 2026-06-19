export const metadata = {
  title: "404 — Page not found",
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <a
        href="/"
        className="absolute top-8 font-mono text-xl font-bold tracking-tight text-foreground"
      >
        joel<span className="text-accent">.dev</span>
      </a>

      <p className="font-mono text-sm uppercase tracking-[0.3em] text-accent">
        Error 404
      </p>
      <h1 className="mt-4 text-6xl font-bold tracking-tight text-foreground sm:text-8xl">
        Lost in space
      </h1>
      <p className="mt-5 max-w-md text-base text-muted-foreground sm:text-lg">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
        Let&apos;s get you back on track.
      </p>

      <a
        href="/"
        className="mt-9 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
      >
        ← Back home
      </a>
    </main>
  );
}
