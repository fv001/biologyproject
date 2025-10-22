interface SubSectionProps {
  title: string;
  children: React.ReactNode;
}

export default function SubSection({ title, children }: SubSectionProps) {
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-semibold text-foreground mb-4" data-testid={`heading-${title.toLowerCase().replace(/\s+/g, '-')}`}>
        {title}
      </h2>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );
}
