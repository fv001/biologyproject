import SectionLayout from "@/components/SectionLayout";
import SubSection from "@/components/SubSection";
import DiagramFigure from "@/components/DiagramFigure";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import glucoseImg from "@assets/generated_images/Glucose_molecular_structure_5b87d323.png";
import proteinImg from "@assets/generated_images/Protein_alpha_helix_structure_a568e191.png";
import dnaImg from "@assets/generated_images/DNA_double_helix_structure_16e2d954.png";
import lipidImg from "@assets/generated_images/Lipid_triglyceride_structure_b91b8530.png";

export default function Biomolecules() {
  return (
    <SectionLayout id="biomolecules" title="Biomolecules">
      <p className="text-lg text-foreground leading-relaxed mb-8">
        Biomolecules are organic molecules essential for life. They are the building blocks of cells and perform various critical functions in living organisms.
      </p>

      <SubSection title="Carbohydrates">
        <p className="text-lg text-foreground leading-relaxed">
          Carbohydrates are organic compounds composed of carbon, hydrogen, and oxygen, typically in a 1:2:1 ratio (CH₂O)ₙ.
        </p>
        
        <DiagramFigure
          src={glucoseImg}
          alt="Glucose molecular structure"
          caption="Figure 1: Chemical structure of glucose (C₆H₁₂O₆), a simple sugar"
        />
        
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-xl">Structure & Function</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <strong className="text-foreground">Structure:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li><strong>Monosaccharides:</strong> Simple sugars (glucose, fructose, galactose)</li>
                <li><strong>Disaccharides:</strong> Two monosaccharides linked (sucrose, lactose, maltose)</li>
                <li><strong>Polysaccharides:</strong> Long chains of sugars (starch, glycogen, cellulose)</li>
              </ul>
            </div>
            <div>
              <strong className="text-foreground">Functions:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li>Primary source of energy (glucose metabolism)</li>
                <li>Energy storage (starch in plants, glycogen in animals)</li>
                <li>Structural support (cellulose in plant cell walls)</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </SubSection>

      <SubSection title="Proteins">
        <p className="text-lg text-foreground leading-relaxed">
          Proteins are complex macromolecules made up of amino acid chains. They are essential for virtually every cellular process.
        </p>
        
        <DiagramFigure
          src={proteinImg}
          alt="Protein alpha helix structure"
          caption="Figure 2: Alpha helix, a common secondary structure in proteins"
        />
        
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-xl">Structure & Function</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <strong className="text-foreground">Structure:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li><strong>Primary:</strong> Linear sequence of amino acids</li>
                <li><strong>Secondary:</strong> Alpha helices and beta sheets</li>
                <li><strong>Tertiary:</strong> 3D folding of the polypeptide chain</li>
                <li><strong>Quaternary:</strong> Multiple polypeptide chains together</li>
              </ul>
            </div>
            <div>
              <strong className="text-foreground">Functions:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li>Enzymes (catalyze biochemical reactions)</li>
                <li>Structural components (collagen, keratin)</li>
                <li>Transport (hemoglobin carries oxygen)</li>
                <li>Defense (antibodies in immune system)</li>
                <li>Cell signaling (hormones like insulin)</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </SubSection>

      <SubSection title="Lipids">
        <p className="text-lg text-foreground leading-relaxed">
          Lipids are hydrophobic or amphipathic molecules that include fats, oils, waxes, phospholipids, and steroids.
        </p>
        
        <DiagramFigure
          src={lipidImg}
          alt="Lipid triglyceride structure"
          caption="Figure 3: Structure of a triglyceride (fat molecule)"
        />
        
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-xl">Structure & Function</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <strong className="text-foreground">Types:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li><strong>Triglycerides:</strong> Fats and oils (energy storage)</li>
                <li><strong>Phospholipids:</strong> Major component of cell membranes</li>
                <li><strong>Steroids:</strong> Including cholesterol and hormones</li>
                <li><strong>Waxes:</strong> Protective coatings</li>
              </ul>
            </div>
            <div>
              <strong className="text-foreground">Functions:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li>Long-term energy storage</li>
                <li>Cell membrane structure (phospholipid bilayer)</li>
                <li>Insulation and protection</li>
                <li>Signaling molecules (steroid hormones)</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </SubSection>

      <SubSection title="Nucleic Acids">
        <p className="text-lg text-foreground leading-relaxed">
          Nucleic acids are polymers of nucleotides that store and transmit genetic information. The two main types are DNA and RNA.
        </p>
        
        <DiagramFigure
          src={dnaImg}
          alt="DNA double helix structure"
          caption="Figure 4: DNA double helix showing complementary base pairing"
        />
        
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-xl">Structure & Function</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <strong className="text-foreground">Structure:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li><strong>DNA:</strong> Double helix, deoxyribose sugar, bases: A, T, G, C</li>
                <li><strong>RNA:</strong> Single strand, ribose sugar, bases: A, U, G, C</li>
                <li>Nucleotides consist of: sugar, phosphate group, nitrogenous base</li>
              </ul>
            </div>
            <div>
              <strong className="text-foreground">Functions:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li>DNA stores genetic information</li>
                <li>RNA transmits genetic information and synthesizes proteins</li>
                <li>Base pairing: A-T (or A-U in RNA) and G-C</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </SubSection>

      <SubSection title="Enzymes">
        <p className="text-lg text-foreground leading-relaxed">
          Enzymes are biological catalysts, typically proteins, that speed up chemical reactions without being consumed in the process.
        </p>
        
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-xl">Properties & Function</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <strong className="text-foreground">Key Features:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li><strong>Specificity:</strong> Each enzyme catalyzes a specific reaction</li>
                <li><strong>Active site:</strong> Region where substrate binds</li>
                <li><strong>Lock and key model:</strong> Enzyme-substrate complementarity</li>
                <li><strong>Reusable:</strong> Not consumed in the reaction</li>
              </ul>
            </div>
            <div>
              <strong className="text-foreground">Factors Affecting Activity:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li>Temperature (optimal around 37°C for human enzymes)</li>
                <li>pH (each enzyme has optimal pH)</li>
                <li>Substrate concentration</li>
                <li>Enzyme concentration</li>
                <li>Presence of inhibitors or activators</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </SubSection>
    </SectionLayout>
  );
}
