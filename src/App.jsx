import './App.css'
import { data } from './data/data'
import{scaleLinear, scaleSqrt, extent} from "d3"

const width = 1000;
const height = 600;

const margin = {left:30, top:30, right:30, bottom:30}
const boundsWidth = width - margin.left - margin.right;
const boundsHeight = height - margin.bottom - margin.top;


function App() {

  const xScale = scaleLinear().domain(extent(data, d => d.gdpPercap)).range([0, boundsWidth]); //extent finds the smallest and largest value in a list and gives them back as a pair: [min, max]
  const yScale = scaleLinear().domain(extent(data, d => d.lifeExp)).range([boundsHeight, 0]);
  const sizeScale = scaleSqrt()
    .domain(extent(data, d => d.pop))
    .range([2, 30]);

  return (
    <>
      <svg width={width} height={height} className='chart'>
      <g transform={`translate(${margin.left}, ${margin.top})`}>
        {data.map((d, i) => (
            <circle
              key={i}
              cx={xScale(d.gdpPercap)}
              cy={yScale(d.lifeExp)}
              r={sizeScale(d.pop)}
              fill = "red"
              opacity={0.7}
            />
            ))}
          </g>
      </svg>
    </>
  )
}

export default App
