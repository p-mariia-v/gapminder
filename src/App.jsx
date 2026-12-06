import "./App.css";
import { data } from "./data/data";
import { scaleLinear, scaleSqrt, scaleOrdinal, extent, min, max } from "d3";
import { AxisBottom } from "./components/AxisBottom";
import { AxisLeft } from "./components/AxisLeft";

const width = 850;
const height = 500;

const margin = { left: 30, top: 30, right: 30, bottom: 30 };
const boundsWidth = width - margin.left - margin.right;
const boundsHeight = height - margin.bottom - margin.top;

const continents = ["Africa", "Americas", "Asia", "Europe", "Oceania"];
const continentColors = ["#E69F00", "#D55E00", "#009E73", "#0072B2", "#CC79A7"];

function App() {
  const xScale = scaleLinear()
    .domain([0, max(data, (d) => d.gdpPercap)])
    .nice()
    .range([0, boundsWidth]); //extent finds the smallest and largest value in a list and gives them back as a pair: [min, max]
  const yScale = scaleLinear()
    .domain([min(data, (d) => d.lifeExp) - 4, max(data, (d) => d.lifeExp)])
    .nice()
    .range([boundsHeight, 0]);
  const sizeScale = scaleSqrt()
    .domain(extent(data, (d) => d.pop))
    .range([2, 30]);

  const colorScale = scaleOrdinal().domain(continents).range(continentColors);

  return (
    <>
      <div>
        <h1>Does money really make us live longer?</h1>
        <h3>
          Wealth is associated with longer lives, but beyond a certain point,
          more money doesn't necessarily mean many more years of life
        </h3>
        <svg width={width} height={height} className="chart">
          <g transform={`translate(${margin.left}, ${margin.top})`}>
            {data.map((d, i) => (
              <circle
                key={i}
                cx={xScale(d.gdpPercap)}
                cy={yScale(d.lifeExp)}
                r={sizeScale(d.pop)}
                fill={colorScale(d.continent)}
                opacity={0.5}
              />
            ))}
          </g>
          <g
            transform={`translate(${margin.left}, ${boundsHeight + margin.top})`}
          >
            <AxisBottom
              xScale={xScale.nice()}
              pixelsPerTick={60}
              boundsHeight={boundsHeight}
            />
          </g>
          <g transform={`translate(${margin.left}, ${margin.top})`}>
            <AxisLeft
              yScale={yScale.nice()}
              pixelsPerTick={40}
              boundsWidth={boundsWidth}
            />
          </g>
        </svg>
      </div>
    </>
  );
}

export default App;
