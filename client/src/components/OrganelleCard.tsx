import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface OrganelleCardProps {
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
}

export default function OrganelleCard({ title, description, imageSrc, imageAlt }: OrganelleCardProps) {
  return (
    <Card className="h-full" data-testid={`card-organelle-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {imageSrc && (
          <figure className="space-y-2">
            <img
              src={imageSrc}
              alt={imageAlt || title}
              className="w-full h-48 object-contain rounded-lg bg-white"
              data-testid={`img-${title.toLowerCase().replace(/\s+/g, '-')}`}
            />
          </figure>
        )}
        <p className="text-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}
