import SzondiTestResultTable from '../SzondiTestResultTable/SzondiTestResultTable';
import { invoke } from '@tauri-apps/api/core';
import { Link } from 'react-router-dom';
import { open } from '@tauri-apps/plugin-fs';
import {
  combinationOne,
  combinationTwo,
  combinationThree,
  combinationFour,
  combinationEight,
} from './interpretation';
import { useState } from 'react';
import './SzondiTestResult.css';

async function sendResult(res) {
  await invoke('save_result', { text: res });
  res = JSON.stringify(res);

  try {
    await invoke('send_result', { sendMessage: res });
    console.log('send');
  } catch (error) {
    console.error('fail send', error);
  }
}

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

function serchResultDescription(_result) {
  var ans = [];

  function serchDescription(result, desList) {
    var res = [];

    for (var obg of desList) {
      const comb = obg.comb;
      var isValid = true;

      for (var R in comb) {
        if (result[R][0] !== comb[R][0] || result[R][1] !== comb[R][1]) {
          isValid = false;
          break;
        }
      }

      if (isValid) {
        res.push(obg);
      }
    }
    return res;
  }

  ans.push(serchDescription(_result, combinationEight));
  ans.push(serchDescription(_result, combinationFour));
  ans.push(serchDescription(_result, combinationThree));
  ans.push(serchDescription(_result, combinationTwo));
  ans.push(serchDescription(_result, combinationOne));
  return ans;
}

function printResult(res) {
  var ans = [];

  for (var i of res) {
    for (var j of i) {
      ans.push(<p>{j.description}</p>);
    }
  }

  return ans;
}

//! Main
export default function SzondiTestResult({ testResult }) {
  var testDescription = serchResultDescription(toFormat(testResult));

  const _ = useState(sendResult(testResult));

  return (
    <>
      <h2 className="result-h">Result: </h2>

      <SzondiTestResultTable className="table-result" result={testResult} />
      <div className="description"> {printResult(testDescription)} </div>

      <Link to="/">{'<-- На главную'}</Link>
    </>
  );
}
