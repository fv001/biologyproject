import ComparisonTable from '../ComparisonTable';

export default function ComparisonTableExample() {
  const sampleRows = [
    { feature: "Size", prokaryotic: "1-10 μm", eukaryotic: "10-100 μm" },
    { feature: "Nucleus", prokaryotic: "No true nucleus", eukaryotic: "True nucleus present" },
  ];

  return (
    <div className="max-w-3xl">
      <ComparisonTable rows={sampleRows} />
    </div>
  );
}
