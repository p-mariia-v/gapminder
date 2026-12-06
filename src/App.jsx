import "./App.css";
import { data } from "./data/data";
import { scaleLinear, scaleSqrt, scaleOrdinal, extent, min, max } from "d3";
import { useState } from "react";
import { AxisBottom } from "./components/AxisBottom";
import { AxisLeft } from "./components/AxisLeft";
import { SizeLegend } from "./components/SizeLegend";
import { ColorLegend } from "./components/ColorLegend";

const width = 850;
const height = 500;

const margin = { left: 60, top: 10, right: 0, bottom: 60 };
const boundsWidth = width - margin.left - margin.right;
const boundsHeight = height - margin.bottom - margin.top;

const continents = ["Africa", "Asia", "Oceania", "Americas", "Europe"];
const continentColors = ["#9b2226", "#ee9b00", "#94d2bd", "#005f73", "#001219"];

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
    .range([2, 50]);

  const colorScale = scaleOrdinal().domain(continents).range(continentColors);

  const [hovered, setHovered] = useState(null);
  return (
    <>
      <div>
        <h1>Does money really make us live longer?</h1>
        <p>
          Life expectancy varies most among the poorest countries, ranging from
          42 to 67 years. <br />
          But once GDP per capita reaches around $5,000, most countries surpass
          70 years.
        </p>
        <ColorLegend continents={continents} colorScale={colorScale} />

        <div className="chart-wrapper">
          <svg width={width} height={height} className="chart">
            <g transform={`translate(${margin.left}, ${margin.top})`}>
              {[...data]
                .sort((a, b) => b.pop - a.pop)
                .map((d) => (
                  <circle
                    key={d.country}
                    cx={xScale(d.gdpPercap)}
                    cy={yScale(d.lifeExp)}
                    r={sizeScale(d.pop)}
                    fill={colorScale(d.continent)}
                    opacity={hovered === null ? 0.5 : hovered === d ? 1 : 0.15}
                    stroke={hovered === d ? "rgb(79, 76, 76)" : "none"}
                    onMouseEnter={() => setHovered(d)}
                    onMouseLeave={() => setHovered(null)}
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
            <g
              transform={`translate(${margin.left + boundsWidth - 110}, ${margin.top + boundsHeight - 20})`}
            >
              <SizeLegend sizeScale={sizeScale} />
            </g>
          </svg>

          {hovered && (
            <div
              className="tooltip"
              style={{
                left: margin.left + xScale(hovered.gdpPercap),
                top:
                  margin.top + yScale(hovered.lifeExp) - sizeScale(hovered.pop),
              }}
            >
              {hovered.country}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
