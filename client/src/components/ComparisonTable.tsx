import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface ComparisonRow {
  feature: string;
  prokaryotic: string;
  eukaryotic: string;
}

interface ComparisonTableProps {
  rows: ComparisonRow[];
}

export default function ComparisonTable({ rows }: ComparisonTableProps) {
  return (
    <div className="rounded-lg border border-border overflow-hidden my-8">
      <Table data-testid="table-comparison">
        <TableHeader>
          <TableRow className="bg-primary hover:bg-primary">
            <TableHead className="text-primary-foreground font-semibold">Feature</TableHead>
            <TableHead className="text-primary-foreground font-semibold">Prokaryotic Cell</TableHead>
            <TableHead className="text-primary-foreground font-semibold">Eukaryotic Cell</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow key={index} data-testid={`row-${index}`}>
              <TableCell className="font-medium">{row.feature}</TableCell>
              <TableCell>{row.prokaryotic}</TableCell>
              <TableCell>{row.eukaryotic}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
