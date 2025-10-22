interface SectionLayoutProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export default function SectionLayout({ id, title, children }: SectionLayoutProps) {
  return (
    <section id={id} className="py-16 scroll-mt-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-foreground mb-8" data-testid={`heading-${id}`}>
          {title}
        </h1>
        {children}
      </div>
    </section>
  );
}
