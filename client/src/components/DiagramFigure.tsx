interface DiagramFigureProps {
  src: string;
  alt: string;
  caption: string;
  className?: string;
}

export default function DiagramFigure({ src, alt, caption, className = "" }: DiagramFigureProps) {
  return (
    <figure className={`my-8 ${className}`} data-testid="figure-diagram">
      <div className="rounded-lg overflow-hidden shadow-sm bg-white p-4">
        <img
          src={src}
          alt={alt}
          className="w-full h-auto mx-auto"
          data-testid="img-diagram"
        />
      </div>
      <figcaption className="text-sm text-muted-foreground italic mt-3 text-center" data-testid="text-caption">
        {caption}
      </figcaption>
    </figure>
  );
}
