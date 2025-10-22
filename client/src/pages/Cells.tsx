import SectionLayout from "@/components/SectionLayout";
import SubSection from "@/components/SubSection";
import OrganelleCard from "@/components/OrganelleCard";
import DiagramFigure from "@/components/DiagramFigure";
import ComparisonTable from "@/components/ComparisonTable";

import mitochondriaImg from "@assets/generated_images/Mitochondrion_labeled_diagram_f659360f.png";
import nucleusImg from "@assets/generated_images/Cell_nucleus_labeled_diagram_d0a13fd8.png";
import erImg from "@assets/generated_images/Endoplasmic_reticulum_diagram_1867ac53.png";
import golgiImg from "@assets/generated_images/Golgi_apparatus_diagram_140df4fa.png";
import chloroplastImg from "@assets/generated_images/Chloroplast_labeled_diagram_0833c10c.png";
import membraneImg from "@assets/generated_images/Plasma_membrane_structure_2aaa5c4e.png";
import prokEukImg from "@assets/generated_images/Prokaryotic_vs_Eukaryotic_cells_00b35de5.png";
import lysosomeImg from "@assets/generated_images/Lysosome_structure_diagram_37f8960a.png";
import ribosomeImg from "@assets/generated_images/Ribosome_protein_synthesis_8079393a.png";
import centrosomeImg from "@assets/generated_images/Centrosome_and_centrioles_diagram_0d8e0b9f.png";

export default function Cells() {
  const comparisonRows = [
    {
      feature: "Size",
      prokaryotic: "1-10 μm",
      eukaryotic: "10-100 μm"
    },
    {
      feature: "Nucleus",
      prokaryotic: "No true nucleus (nucleoid region)",
      eukaryotic: "True membrane-bound nucleus"
    },
    {
      feature: "DNA Organization",
      prokaryotic: "Circular DNA, not associated with histones",
      eukaryotic: "Linear DNA with histone proteins"
    },
    {
      feature: "Membrane-bound Organelles",
      prokaryotic: "Absent",
      eukaryotic: "Present (mitochondria, ER, Golgi, etc.)"
    },
    {
      feature: "Cell Wall",
      prokaryotic: "Peptidoglycan (in bacteria)",
      eukaryotic: "Cellulose (plants), chitin (fungi), or absent"
    },
    {
      feature: "Ribosomes",
      prokaryotic: "70S ribosomes",
      eukaryotic: "80S ribosomes"
    },
    {
      feature: "Cell Division",
      prokaryotic: "Binary fission",
      eukaryotic: "Mitosis and meiosis"
    }
  ];

  const organelles = [
    {
      title: "Plasma Membrane",
      description: "A selectively permeable phospholipid bilayer that controls the movement of substances in and out of the cell. Contains embedded proteins for transport and communication.",
      imageSrc: membraneImg,
    },
    {
      title: "Cell Wall",
      description: "A rigid outer layer found in plant cells, fungi, and bacteria. Provides structural support and protection. In plants, composed of cellulose.",
    },
    {
      title: "Nucleus",
      description: "The control center of the cell containing genetic material (DNA). Surrounded by a double membrane with nuclear pores. Contains the nucleolus where ribosomes are assembled.",
      imageSrc: nucleusImg,
    },
    {
      title: "Endoplasmic Reticulum",
      description: "A network of membranous tubules. Rough ER has ribosomes and synthesizes proteins. Smooth ER lacks ribosomes and produces lipids and detoxifies substances.",
      imageSrc: erImg,
    },
    {
      title: "Golgi Apparatus",
      description: "Modifies, packages, and sorts proteins and lipids for transport. Consists of flattened membrane sacs called cisternae.",
      imageSrc: golgiImg,
    },
    {
      title: "Lysosomes",
      description: "Membrane-bound organelles containing digestive enzymes. Break down waste materials, cellular debris, and foreign substances.",
      imageSrc: lysosomeImg,
    },
    {
      title: "Mitochondria",
      description: "The powerhouse of the cell. Site of cellular respiration where ATP is produced. Has its own DNA and double membrane with cristae.",
      imageSrc: mitochondriaImg,
    },
    {
      title: "Plastids (Chloroplasts)",
      description: "Found in plant cells. Chloroplasts contain chlorophyll and are the site of photosynthesis, converting light energy into chemical energy.",
      imageSrc: chloroplastImg,
    },
    {
      title: "Ribosomes",
      description: "Small organelles responsible for protein synthesis. Can be free in cytoplasm or attached to rough ER. Composed of rRNA and proteins.",
      imageSrc: ribosomeImg,
    },
    {
      title: "Centrosome & Centrioles",
      description: "Organizes microtubules and plays a key role in cell division. Centrioles are cylindrical structures found in animal cells that help form spindle fibers.",
      imageSrc: centrosomeImg,
    },
  ];

  return (
    <SectionLayout id="cells" title="Cells">
      <SubSection title="Cell Theory">
        <p className="text-lg text-foreground leading-relaxed">
          Cell theory is one of the fundamental principles of biology, established through the work of several scientists:
        </p>
        <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
          <li>
            <strong>Matthias Schleiden (1838):</strong> Proposed that all plants are made of cells
          </li>
          <li>
            <strong>Theodor Schwann (1839):</strong> Extended the theory to animals, stating all living things are composed of cells
          </li>
          <li>
            <strong>Rudolf Virchow (1855):</strong> Added that all cells arise from pre-existing cells ("Omnis cellula e cellula")
          </li>
        </ul>
        <p className="text-lg text-foreground leading-relaxed mt-4">
          <strong>Modern Cell Theory states:</strong>
        </p>
        <ol className="list-decimal list-inside space-y-2 text-foreground ml-4">
          <li>All living organisms are composed of one or more cells</li>
          <li>The cell is the basic unit of structure and organization in organisms</li>
          <li>All cells arise from pre-existing cells</li>
        </ol>
      </SubSection>

      <SubSection title="Prokaryotic vs Eukaryotic Cells">
        <p className="text-lg text-foreground leading-relaxed">
          Cells are classified into two major groups based on their structural organization:
        </p>
        
        <DiagramFigure
          src={prokEukImg}
          alt="Comparison of prokaryotic and eukaryotic cell structures"
          caption="Figure 1: Structural differences between prokaryotic and eukaryotic cells"
        />
        
        <ComparisonTable rows={comparisonRows} />
      </SubSection>

      <SubSection title="Cell Organelles">
        <p className="text-lg text-foreground leading-relaxed mb-6">
          Organelles are specialized structures within cells that perform specific functions. Here are the major organelles found in eukaryotic cells:
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {organelles.map((organelle) => (
            <OrganelleCard
              key={organelle.title}
              title={organelle.title}
              description={organelle.description}
              imageSrc={organelle.imageSrc}
            />
          ))}
        </div>
      </SubSection>
    </SectionLayout>
  );
}
