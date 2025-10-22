import DiagramFigure from '../DiagramFigure';

export default function DiagramFigureExample() {
  return (
    <div className="max-w-2xl">
      <DiagramFigure
        src="https://via.placeholder.com/800x600/e0e0e0/666666?text=Diagram"
        alt="Example diagram"
        caption="Figure 1: Example biological diagram with caption"
      />
    </div>
  );
}
