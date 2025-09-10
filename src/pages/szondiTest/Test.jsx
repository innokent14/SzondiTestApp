import { Link } from 'react-router-dom';
import { SzondiTest } from './SzondiTest/SzondiTest';
import SzondiTestResult from './SzondiTestResult/SzondiTestResult';
import { useRef, useState } from 'react';
import './Test.css';

// function a (list) {
//     var set = []

//     for (var i of list) {
//         set.push(<SzondiTestCarte
//             src={'/src/assets/Szondi/'+i['fileName']}
//             id={i['radical']}/>)

//     }
//     return set
// }

// var setCounter = 0;
// var clickCounter = 0;
// const choiceCard = (event) => {
//     clickCounter ++

//     if (clickCounter === 4) {
//         clickCounter = 0
//         setCounter ++
//         newSet(setCounter)
//         alert('123')
//     }

//     console.log(event.target)

//     const radical = event.target.dataset.radical

//     testResult[radical]++
//     console.log(testResult[radical])
// }

const Test = () => {
  const testResult = useRef({
    h: [0, 0], // S
    s: [0, 0],

    e: [0, 0], // P
    hy: [0, 0],

    k: [0, 0], // Sch
    p: [0, 0],

    d: [0, 0], // m
    m: [0, 0],
  });

  const [appState, setAppState] = useState('test');
  return (
    <>
      {appState === 'test' ? (
        <SzondiTest setAppState={setAppState} testResult={testResult.current} />
      ) : null}
      {appState === 'result' ? <SzondiTestResult className='res' testResult={testResult.current} /> : null}

      {/* <Link to="/"> {'<-- Go back'}</Link> */}
      <Link to="/">{'<--'}</Link>
    </>
  );
};

export default Test;
