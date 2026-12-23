export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="tone-light py-0">
      <div className="container-page pt-12 pb-10 md:pt-20 md:pb-14">
      <h1 className="max-w-[16ch] text-5xl leading-[1.02] md:text-[80px]">{title}</h1>
      {intro && <p className="mt-6 max-w-[60ch] text-lg text-shadow">{intro}</p>}
      </div>
    </header>
  );
}
