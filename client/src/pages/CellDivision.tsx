import SectionLayout from "@/components/SectionLayout";
import SubSection from "@/components/SubSection";
import DiagramFigure from "@/components/DiagramFigure";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import mitosisImg from "@assets/generated_images/Mitosis_stages_diagram_c2f37095.png";
import meiosisImg from "@assets/generated_images/Meiosis_process_diagram_1f2cfd84.png";

export default function CellDivision() {
  return (
    <SectionLayout id="cell-division" title="Cell Cycle & Cell Division">
      <p className="text-lg text-foreground leading-relaxed mb-8">
        Cell division is the process by which a parent cell divides into two or more daughter cells. It is essential for growth, repair, and reproduction in living organisms.
      </p>

      <SubSection title="The Cell Cycle">
        <p className="text-lg text-foreground leading-relaxed">
          The cell cycle is the series of events that take place in a cell leading to its division and duplication. It consists of interphase and the mitotic (M) phase.
        </p>
        
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-xl">Interphase</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground">
              Interphase is the longest phase of the cell cycle, during which the cell grows and prepares for division. It consists of three stages:
            </p>
            
            <div className="space-y-3">
              <div>
                <strong className="text-foreground">G₁ Phase (Gap 1):</strong>
                <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                  <li>Cell grows in size</li>
                  <li>Produces RNA and synthesizes proteins</li>
                  <li>Organelles are duplicated</li>
                  <li>Cell carries out normal metabolic activities</li>
                </ul>
              </div>
              
              <div>
                <strong className="text-foreground">S Phase (Synthesis):</strong>
                <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                  <li>DNA replication occurs</li>
                  <li>Each chromosome is duplicated</li>
                  <li>Centrosome duplication begins</li>
                  <li>Cell contains twice the amount of DNA by the end</li>
                </ul>
              </div>
              
              <div>
                <strong className="text-foreground">G₂ Phase (Gap 2):</strong>
                <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                  <li>Further cell growth</li>
                  <li>Protein synthesis continues</li>
                  <li>Cell prepares for mitosis</li>
                  <li>Organelles and molecules required for division are produced</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </SubSection>

      <SubSection title="Mitosis">
        <p className="text-lg text-foreground leading-relaxed">
          Mitosis is the process of nuclear division in eukaryotic cells that produces two identical daughter cells, each with the same number of chromosomes as the parent cell. It is used for growth, repair, and asexual reproduction.
        </p>
        
        <DiagramFigure
          src={mitosisImg}
          alt="Stages of mitosis"
          caption="Figure 1: The four main stages of mitosis - Prophase, Metaphase, Anaphase, and Telophase"
        />
        
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-xl">Stages of Mitosis</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <strong className="text-foreground">1. Prophase:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li>Chromatin condenses into visible chromosomes</li>
                <li>Each chromosome consists of two sister chromatids</li>
                <li>Nuclear envelope begins to break down</li>
                <li>Spindle fibers start to form from centrosomes</li>
              </ul>
            </div>
            
            <div>
              <strong className="text-foreground">2. Metaphase:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li>Chromosomes align at the cell's equator (metaphase plate)</li>
                <li>Spindle fibers attach to kinetochores of chromosomes</li>
                <li>Nuclear envelope is completely dissolved</li>
              </ul>
            </div>
            
            <div>
              <strong className="text-foreground">3. Anaphase:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li>Sister chromatids separate and move to opposite poles</li>
                <li>Spindle fibers shorten, pulling chromatids apart</li>
                <li>Cell elongates</li>
              </ul>
            </div>
            
            <div>
              <strong className="text-foreground">4. Telophase:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li>Chromosomes de-condense back into chromatin</li>
                <li>Nuclear envelopes reform around each set of chromosomes</li>
                <li>Spindle fibers disappear</li>
                <li>Cytokinesis (division of cytoplasm) begins</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-xl">Significance of Mitosis</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-foreground">
              <li>Growth and development of multicellular organisms</li>
              <li>Repair and regeneration of damaged tissues</li>
              <li>Asexual reproduction in some organisms</li>
              <li>Maintains genetic consistency (identical daughter cells)</li>
              <li>Replacement of old or worn-out cells</li>
            </ul>
          </CardContent>
        </Card>
      </SubSection>

      <SubSection title="Meiosis">
        <p className="text-lg text-foreground leading-relaxed">
          Meiosis is a specialized type of cell division that produces four non-identical daughter cells, each with half the number of chromosomes of the parent cell. It is essential for sexual reproduction and genetic diversity.
        </p>
        
        <DiagramFigure
          src={meiosisImg}
          alt="Stages of meiosis"
          caption="Figure 2: Meiosis I and Meiosis II, showing the production of four haploid cells"
        />
        
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-xl">Key Stages</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <strong className="text-foreground">Meiosis I (Reductional Division):</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li><strong>Prophase I:</strong> Homologous chromosomes pair up (synapsis), crossing over occurs</li>
                <li><strong>Metaphase I:</strong> Paired chromosomes align at the equator</li>
                <li><strong>Anaphase I:</strong> Homologous chromosomes separate to opposite poles</li>
                <li><strong>Telophase I:</strong> Two haploid cells form, each with duplicated chromosomes</li>
              </ul>
            </div>
            
            <div>
              <strong className="text-foreground">Meiosis II (Equational Division):</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li><strong>Prophase II:</strong> Chromosomes condense, spindle forms</li>
                <li><strong>Metaphase II:</strong> Chromosomes align at the equator</li>
                <li><strong>Anaphase II:</strong> Sister chromatids separate</li>
                <li><strong>Telophase II:</strong> Four haploid cells form with single-stranded chromosomes</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-xl">Significance of Meiosis</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-foreground">
              <li>Produces gametes (sex cells) for sexual reproduction</li>
              <li>Reduces chromosome number from diploid (2n) to haploid (n)</li>
              <li>Introduces genetic variation through crossing over and independent assortment</li>
              <li>Prevents doubling of chromosomes in each generation</li>
              <li>Essential for evolution and adaptation</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-xl">Mitosis vs Meiosis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <strong className="text-foreground">Mitosis:</strong>
                <ul className="list-disc list-inside ml-4 mt-1 text-foreground">
                  <li>One division, produces 2 cells</li>
                  <li>Daughter cells are genetically identical</li>
                  <li>Maintains chromosome number (diploid → diploid)</li>
                  <li>For growth and repair</li>
                </ul>
              </div>
              <div>
                <strong className="text-foreground">Meiosis:</strong>
                <ul className="list-disc list-inside ml-4 mt-1 text-foreground">
                  <li>Two divisions, produces 4 cells</li>
                  <li>Daughter cells are genetically different</li>
                  <li>Halves chromosome number (diploid → haploid)</li>
                  <li>For sexual reproduction</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </SubSection>
    </SectionLayout>
  );
}
