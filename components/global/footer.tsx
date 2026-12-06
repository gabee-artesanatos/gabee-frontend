export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-center px-6 py-8 text-center sm:px-10 lg:px-14">
        <p className="text-sm text-foreground/90">
          <span className="font-heading font-semibold tracking-tight text-foreground">
            Gabee
          </span>
          <span aria-hidden="true" className="mx-1.5 text-primary">
            •
          </span>
          <span className="font-sans">Memórias para guardar.</span>
        </p>
      </div>
    </footer>
  );
}
