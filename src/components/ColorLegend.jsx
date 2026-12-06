export const ColorLegend = ({ continents, colorScale }) => {
  return (
    <div className="color-legend">
      {continents.map((continent) => (
        <div key={continent} className="color-legend-item">
          <div
            className="color-legend-dot"
            style={{ backgroundColor: colorScale(continent) }}
          />
          {continent}
        </div>
      ))}
    </div>
  );
};
