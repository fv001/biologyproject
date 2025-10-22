import SectionLayout from "@/components/SectionLayout";
import SubSection from "@/components/SubSection";
import DiagramFigure from "@/components/DiagramFigure";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import millerUreyImg from "@assets/generated_images/Miller-Urey_experiment_apparatus_9f9582e5.png";
import fossilImg from "@assets/generated_images/Fossil_layers_geological_strata_419d6b41.png";
import homologousImg from "@assets/generated_images/Homologous_structures_comparison_5f7b5b64.png";
import humanEvolutionImg from "@assets/generated_images/Human_evolution_timeline_d86a30d9.png";

export default function Evolution() {
  return (
    <SectionLayout id="evolution" title="Evolution">
      <p className="text-lg text-foreground leading-relaxed mb-8">
        Evolution is the process by which populations of organisms change over successive generations through genetic variation and natural selection.
      </p>

      <SubSection title="Origin of Life">
        <p className="text-lg text-foreground leading-relaxed">
          The origin of life on Earth is believed to have occurred approximately 3.5-4 billion years ago. Several hypotheses attempt to explain how life began from non-living matter.
        </p>
        
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-xl">Miller-Urey Experiment (1953)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground">
              Stanley Miller and Harold Urey conducted a groundbreaking experiment to simulate conditions on early Earth and test the hypothesis of chemical evolution.
            </p>
            
            <DiagramFigure
              src={millerUreyImg}
              alt="Miller-Urey experiment apparatus"
              caption="Figure 1: The Miller-Urey apparatus simulating early Earth conditions"
            />
            
            <div>
              <strong className="text-foreground">Experimental Setup:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li>Mixture of gases: methane (CH₄), ammonia (NH₃), hydrogen (H₂), and water vapor</li>
                <li>Electric sparks simulated lightning</li>
                <li>Apparatus heated to simulate atmospheric conditions</li>
              </ul>
            </div>
            
            <div>
              <strong className="text-foreground">Results:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li>Formation of simple organic compounds including amino acids</li>
                <li>Demonstrated that organic molecules could form from inorganic precursors</li>
                <li>Supported the theory of chemical evolution</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </SubSection>

      <SubSection title="Theories of Evolution">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-xl">Lamarckism (Jean-Baptiste Lamarck, 1809)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-foreground">
              Lamarck proposed the theory of inheritance of acquired characteristics.
            </p>
            <div>
              <strong className="text-foreground">Key Principles:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li><strong>Use and Disuse:</strong> Organs that are used extensively develop more; those not used deteriorate</li>
                <li><strong>Inheritance of Acquired Traits:</strong> Characteristics acquired during an organism's lifetime are passed to offspring</li>
                <li>Example: Giraffes stretched their necks to reach high leaves, and this trait was inherited</li>
              </ul>
              <p className="text-muted-foreground mt-2 italic">
                Note: This theory has been largely disproven as acquired characteristics are not inherited genetically.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-xl">Darwinism (Charles Darwin, 1859)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-foreground">
              Darwin's theory of evolution by natural selection, presented in "On the Origin of Species."
            </p>
            <div>
              <strong className="text-foreground">Key Principles:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li><strong>Variation:</strong> Individuals in a population show variation in traits</li>
                <li><strong>Overproduction:</strong> More offspring are produced than can survive</li>
                <li><strong>Struggle for Existence:</strong> Competition for limited resources</li>
                <li><strong>Survival of the Fittest:</strong> Individuals with advantageous traits survive and reproduce</li>
                <li><strong>Inheritance:</strong> Favorable traits are passed to the next generation</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Modern Synthetic Theory (Neo-Darwinism)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-foreground">
              Combines Darwin's natural selection with modern genetics (Mendelian genetics and molecular biology).
            </p>
            <div>
              <strong className="text-foreground">Key Components:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li><strong>Genetic Variation:</strong> Mutations and genetic recombination create variation</li>
                <li><strong>Natural Selection:</strong> Acts on genetic variations</li>
                <li><strong>Gene Pool:</strong> All genes in a population</li>
                <li><strong>Reproductive Isolation:</strong> Can lead to new species</li>
                <li>Incorporates population genetics and DNA evidence</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </SubSection>

      <SubSection title="Evidence of Evolution">
        <p className="text-lg text-foreground leading-relaxed mb-6">
          Multiple lines of evidence support the theory of evolution:
        </p>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-xl">1. Fossil Evidence</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground">
              Fossils are preserved remains or traces of organisms from the past, providing a record of evolutionary history.
            </p>
            
            <DiagramFigure
              src={fossilImg}
              alt="Fossil layers in geological strata"
              caption="Figure 2: Geological strata showing fossil layers from different time periods"
            />
            
            <ul className="list-disc list-inside space-y-2 text-foreground">
              <li>Fossils in lower (older) rock layers are simpler than those in upper (younger) layers</li>
              <li>Transitional fossils show intermediate forms between groups (e.g., Archaeopteryx)</li>
              <li>Fossil record shows gradual changes over time</li>
              <li>Dating techniques confirm age and sequence</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-xl">2. Comparative Anatomy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground">
              Study of similarities and differences in the anatomy of different species.
            </p>
            
            <DiagramFigure
              src={homologousImg}
              alt="Homologous structures in vertebrates"
              caption="Figure 3: Homologous structures showing similar bone patterns in different vertebrates"
            />
            
            <div>
              <strong className="text-foreground">Homologous Structures:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li>Similar structure, different functions (common ancestry)</li>
                <li>Example: Human arm, bat wing, whale flipper, cat leg - same bone pattern</li>
              </ul>
            </div>
            
            <div>
              <strong className="text-foreground">Analogous Structures:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li>Similar function, different structure (convergent evolution)</li>
                <li>Example: Bird wing and insect wing</li>
              </ul>
            </div>
            
            <div>
              <strong className="text-foreground">Vestigial Structures:</strong>
              <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-foreground">
                <li>Reduced or non-functional remnants of structures</li>
                <li>Example: Human appendix, wisdom teeth, tailbone</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-xl">3. Embryology</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground mb-3">
              Study of embryonic development shows similarities among different species.
            </p>
            <ul className="list-disc list-inside space-y-2 text-foreground">
              <li>Vertebrate embryos show similar early developmental stages</li>
              <li>All vertebrate embryos have gill slits and tails at some stage</li>
              <li>Similarities suggest common ancestry</li>
              <li>"Ontogeny recapitulates phylogeny" - development mirrors evolution</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">4. Molecular Evidence</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground mb-3">
              DNA and protein comparisons reveal evolutionary relationships.
            </p>
            <ul className="list-disc list-inside space-y-2 text-foreground">
              <li>DNA sequences show greater similarity in closely related species</li>
              <li>Universal genetic code suggests common origin of life</li>
              <li>Cytochrome c protein comparison shows evolutionary distances</li>
              <li>Molecular clocks estimate divergence times</li>
              <li>All organisms use same DNA → RNA → Protein system</li>
            </ul>
          </CardContent>
        </Card>
      </SubSection>

      <SubSection title="Human Evolution">
        <p className="text-lg text-foreground leading-relaxed">
          Human evolution is the evolutionary process that led to the emergence of modern humans (Homo sapiens).
        </p>
        
        <DiagramFigure
          src={humanEvolutionImg}
          alt="Human evolution timeline"
          caption="Figure 4: Timeline of human evolution showing progression from early hominids to modern humans"
        />
        
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-xl">Key Stages in Human Evolution</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <strong className="text-foreground">Australopithecus (4-2 million years ago):</strong>
              <ul className="list-disc list-inside ml-4 mt-1 text-foreground">
                <li>Walked upright (bipedal)</li>
                <li>Small brain (400-550 cc)</li>
                <li>Example: "Lucy" (A. afarensis)</li>
              </ul>
            </div>
            
            <div>
              <strong className="text-foreground">Homo habilis (2.4-1.4 million years ago):</strong>
              <ul className="list-disc list-inside ml-4 mt-1 text-foreground">
                <li>"Handy man" - first tool maker</li>
                <li>Brain size: 600-750 cc</li>
                <li>Lived in Africa</li>
              </ul>
            </div>
            
            <div>
              <strong className="text-foreground">Homo erectus (1.9 million - 110,000 years ago):</strong>
              <ul className="list-disc list-inside ml-4 mt-1 text-foreground">
                <li>"Upright man"</li>
                <li>Brain size: 900-1100 cc</li>
                <li>Used fire, advanced tools</li>
                <li>Migrated out of Africa</li>
              </ul>
            </div>
            
            <div>
              <strong className="text-foreground">Homo neanderthalensis (400,000-40,000 years ago):</strong>
              <ul className="list-disc list-inside ml-4 mt-1 text-foreground">
                <li>Neanderthals</li>
                <li>Brain size: 1400-1600 cc</li>
                <li>Lived in Europe and Asia</li>
                <li>Buried their dead, used tools</li>
              </ul>
            </div>
            
            <div>
              <strong className="text-foreground">Homo sapiens (300,000 years ago - present):</strong>
              <ul className="list-disc list-inside ml-4 mt-1 text-foreground">
                <li>"Wise man" - modern humans</li>
                <li>Brain size: 1300-1500 cc</li>
                <li>Language, art, complex tools</li>
                <li>Spread across the globe</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-xl">Characteristics of Human Evolution</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-foreground">
              <li><strong>Bipedalism:</strong> Walking on two legs freed hands for tool use</li>
              <li><strong>Increasing Brain Size:</strong> Development of intelligence and language</li>
              <li><strong>Tool Making:</strong> From simple stone tools to complex technology</li>
              <li><strong>Social Behavior:</strong> Cooperative hunting, communication, culture</li>
              <li><strong>Reduced Jaw and Teeth:</strong> Adaptation to cooked food</li>
              <li><strong>Loss of Body Hair:</strong> Better thermoregulation</li>
            </ul>
          </CardContent>
        </Card>
      </SubSection>
    </SectionLayout>
  );
}
