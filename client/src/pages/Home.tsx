import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Microscope, Dna, Binary, Users } from "lucide-react";

export default function Home() {
  const sections = [
    {
      id: "cells",
      title: "Cells",
      description: "Explore cell theory, structure, and organelles",
      icon: Microscope,
      path: "/cells",
    },
    {
      id: "biomolecules",
      title: "Biomolecules",
      description: "Learn about carbohydrates, proteins, lipids, and nucleic acids",
      icon: Dna,
      path: "/biomolecules",
    },
    {
      id: "cell-division",
      title: "Cell Division",
      description: "Understand mitosis, meiosis, and the cell cycle",
      icon: Binary,
      path: "/cell-division",
    },
    {
      id: "evolution",
      title: "Evolution",
      description: "Discover theories, evidence, and human evolution",
      icon: Users,
      path: "/evolution",
    },
  ];

  return (
    <div className="min-h-screen py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-foreground mb-4" data-testid="heading-main-title">
            Cells & Evolution
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-subtitle">
            A First-Year Biology Study Guide
          </p>
          <p className="text-lg text-foreground mt-6 max-w-3xl mx-auto leading-relaxed" data-testid="text-description">
            Welcome to this comprehensive educational resource covering fundamental concepts in cell biology and evolution. 
            Explore the building blocks of life, from molecular structures to evolutionary processes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections.map((section) => (
            <Link key={section.id} href={section.path}>
              <Card 
                className="h-full hover-elevate active-elevate-2 cursor-pointer transition-shadow"
                data-testid={`card-section-${section.id}`}
              >
                <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <section.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">{section.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {section.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
