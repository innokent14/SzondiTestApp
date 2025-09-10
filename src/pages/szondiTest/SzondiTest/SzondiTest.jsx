import { useState } from 'react';
import SzondyTestCard from '../SzondiTestCard/SzondiTestCard';
import './SzondiTest.css'

function getImageUrl(fileName) {
  return new URL(`../../../assets/${fileName}`, import.meta.url);
}

const cards = [
  { fileName: '1-1k.png', radical: 'k' },
  { fileName: '1-2s.png', radical: 's' },
  { fileName: '1-3p.png', radical: 'p' },
  { fileName: '1-4d.png', radical: 'd' },
  { fileName: '1-5h.png', radical: 'h' },
  { fileName: '1-6e.png', radical: 'e' },
  { fileName: '1-7m.png', radical: 'm' },
  { fileName: '1-8hy.png', radical: 'hy' },

  { fileName: '2-8k.png', radical: 'k' },
  { fileName: '2-2m.png', radical: 'm' },
  { fileName: '2-3e.png', radical: 'e' },
  { fileName: '2-4h.png', radical: 'h' },
  { fileName: '2-5d.png', radical: 'd' },
  { fileName: '2-6p.png', radical: 'p' },
  { fileName: '2-7s.png', radical: 's' },
  { fileName: '2-1hy.png', radical: 'hy' },

  { fileName: '3-1h.png', radical: 'h' },
  { fileName: '3-2e.png', radical: 'e' },
  { fileName: '3-3s.png', radical: 's' },
  { fileName: '3-4m.png', radical: 'm' },
  { fileName: '3-5k.png', radical: 'k' },
  { fileName: '3-6d.png', radical: 'd' },
  { fileName: '3-8p.png', radical: 'p' },
  { fileName: '3-7hy.png', radical: 'hy' },

  { fileName: '4-1p.png', radical: 'p' },
  { fileName: '4-2hy.png', radical: 'hy' },
  { fileName: '4-3d.png', radical: 'd' },
  { fileName: '4-4k.png', radical: 'k' },
  { fileName: '4-5m.png', radical: 'm' },
  { fileName: '4-6s.png', radical: 's' },
  { fileName: '4-7e.png', radical: 'e' },
  { fileName: '4-8h.png', radical: 'h' },

  { fileName: '5-1e.png', radical: 'e' },
  { fileName: '5-2d.png', radical: 'd' },
  { fileName: '5-4p.png', radical: 'p' },
  { fileName: '5-3hy.png', radical: 'hy' },
  { fileName: '5-5s.png', radical: 's' },
  { fileName: '5-6k.png', radical: 'k' },
  { fileName: '5-7h.png', radical: 'h' },
  { fileName: '5-8m.png', radical: 'm' },

  { fileName: '6-1m.png', radical: 'm' },
  { fileName: '6-2h.png', radical: 'h' },
  { fileName: '6-3k.png', radical: 'k' },
  { fileName: '6-4s.png', radical: 's' },
  { fileName: '6-5p.png', radical: 'p' },
  { fileName: '6-6hy.png', radical: 'hy' },
  { fileName: '6-7d.png', radical: 'd' },
  { fileName: '6-8e.png', radical: 'e' },
];

function newSet(count) {
  const start = 8 * Number(count);
  var ans = [];

  for (var i = 0; i < 8; i++) {
    var c = cards[start + i];
    c['selected'] = false;
    ans.push(c);
  }
  return ans;
}

var setCounter = 0;
var clickCounter = 0;

const clickOnCartHolder = (
  setNewValue,
  setNewValueText,
  setAppState,
  catdRender,
  testResult,
  event,
) => {
  const radical = event.target.dataset.radical;
  const selected = event.target.dataset.selected;

  if (selected === 'false') {
    clickCounter++;

    var newValue = [];
    for (var i of catdRender) {
      if (i.radical === radical) {
        newValue.push({ fileName: i.fileName, radical: i.radical, selected: true });
      } else {
        newValue.push(i);
      }

      setNewValue(newValue);
    }

    if (clickCounter % 4 <= 2 && clickCounter % 4 !== 0) {
      testResult[radical][1]++;
    } else {
      testResult[radical][0]++;
    }

    if (clickCounter % 4 === 0) {
      setCounter++;

      if (clickCounter === 24) {
        clickCounter = 0;
        setCounter = 0;
        setAppState('result');
      } else {
        setNewValue(newSet(setCounter));
      }
    }

    hinitText(setNewValueText);
  }
};

function hinitText(fun) {
  if (clickCounter % 4 < 2) {
    fun(
      <h3 className='hinit'>
        Сhoose two portraits that you like the <span style={{ color: '#7bd050ff' }}>most</span>
      </h3>,
    );
  } else {
    fun(
      <h3 className='hinit'>
        choose two portraits that you find <span style={{ color: '#d05052ff' }}>least</span>{' '}
        pleasant
      </h3>,
    );
  }
}

function SzondiTest({ setAppState, testResult }) {
  const [catdRender, setCatdRender] = useState(newSet(setCounter));
  const [whatIChoice, setWhatIChoice] = useState(
    <h3 className='hinit'>
      Сhoose two portraits that you like the <span style={{ color: '#7bd050ff' }}>most</span>
    </h3>,
  );
  return (
    <>
      <h1 className='title'>Leopold Szondi Test </h1>

      {whatIChoice}

      <ul
        className="grid-container"
        onClick={(event) =>
          clickOnCartHolder(
            setCatdRender,
            setWhatIChoice,
            setAppState,
            catdRender,
            testResult,
            event,
          )
        }
      >
        {catdRender.map((card) => (
          <SzondyTestCard
            selected={card.selected}
            src={getImageUrl(card.fileName)}
            key={card.radical}
            id={card.radical}
          />
        ))}
      </ul>
    </>
  );
}

export { SzondiTest };
