import './SzondiTestResultTable.css';
import React from 'react';

const windowWidth = window.innerWidth / 1.3;
const widthForOne = windowWidth / 8;
const columnWidth = (widthForOne / 3) * 2;
const padding = widthForOne - columnWidth;
const height = 300;
const columnHeight = height / 2 - 50;

function toFormat(result) {
  function numberCut(num, sign) {
    var res = '';

    if (num <= 1) {
      res = '0';
    } else if (num <= 3) {
      res = sign;
    } else {
      res = sign + '!'.repeat(num - 3);
    }
    return res;
  }

  var ans = {};

  for (var i in result) {
    ans[i] = [numberCut(result[i][0], '-'), numberCut(result[i][1], '+')];
  }

  return ans;
}

const downColumn = (result) => {
  const getColor = (n) => {
    if (n === 1) {
      return '#7cdea3ff';
    } else if (n === 2 || n === 3) {
      return '#7dc1eeff';
    } else if (n === 4 || n === 5 || n === 6) {
      return '#BA94F2';
    }
  };

  const getColumn = (count, orientation, id) => {
    return (
      <>
        <g key={id}>
          <rect
            style={{ fill: getColor(count) }}
            className="bar"
            ry={5}
            x={widthForOne * i - columnWidth / 2}
            y={
              orientation === '+'
                ? height / 2 - (columnHeight / 6) * Number(count) - 5
                : height / 2 + 7
            }
            width={columnWidth}
            height={(columnHeight / 6) * Number(count)}
          />

          <text
            x={widthForOne * i - columnWidth / 4}
            y={
              orientation === '+'
                ? height / 2 - (columnHeight / 6) * Number(count) + 10
                : height / 2 + (columnHeight / 6) * Number(count) + 6
            }
            fill={'#060626ff'}
            fontSize={'19px'}
          >
            {count === 0 ? '' : count}
          </text>
        </g>
      </>
    );
  };

  var draw = [];

  var i = 0;
  for (var r in result) {
    var count = result[r];
    draw.push(getColumn(count[0], '-', i), getColumn(count[1], '+', i));
    i++;
  }

  i = 0;
  var a = toFormat(result);
  for (var j in a) {
    draw.push(
      <text x={widthForOne * i - columnWidth / 2} y={15} fill="#cff5fbff">
        {' '}
        {j} {a[j][1]}
      </text>,
      <text x={widthForOne * i - columnWidth / 2} y={height - 15} fill="#cdf1f7ff">
        {' '}
        {j} {a[j][0]}
      </text>,
    );
    i++;
  }

  return draw;
};

export default function SzondiTestResultTable({ result }) {
  return (
    <>
      <div className="chart-container" >
        <svg width="100%" height="100%" className='svg-table' style={{ width: windowWidth, height: height }}>
          <g transform="translate(20, 10)">
            {downColumn(result)}

            <rect
              key="line"
              className="bar"
              x={0 - columnWidth}
              y={height / 2}
              width={windowWidth}
              height="3"
              style={{ fill: '#1d5693ff' }}
            />
          </g>
        </svg>
      </div>

      
    </>
  );
}
