const legendValues = [
  { value: 1000000000, label: "1B" },
  { value: 100000000, label: "100M" },
  { value: 10000000, label: "10M" },
];

export const SizeLegend = ({ sizeScale }) => {
  // radius of the biggest circle – used to place lines and labels
  const maxRadius = sizeScale(legendValues[0].value);
  const lineEnd = maxRadius + 40;

  return (
    <g style={{ color: "rgb(79, 76, 76)" }}>
      <text
        x={-maxRadius + 12}
        y={-maxRadius * 2 - 15}
        fontSize={12}
        fill="currentColor"
      >
        Population
      </text>

      {legendValues.map((item) => {
        const r = sizeScale(item.value);
        return (
          <g key={item.label}>
            {/* circle sits on the bottom line (y = 0) */}
            <circle cx={0} cy={-r} r={r} fill="none" stroke="currentColor" />
            {/* line from the top of the circle to the label */}
            <line
              x1={0}
              y1={-r * 2}
              x2={lineEnd}
              y2={-r * 2}
              stroke="currentColor"
            />
            <text
              x={lineEnd + 5}
              y={-r * 2}
              fontSize={11}
              fill="currentColor"
              dominantBaseline="middle"
            >
              {item.label}
            </text>
          </g>
        );
      })}
    </g>
  );
};
