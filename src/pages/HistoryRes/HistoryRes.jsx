import SzondiTestResult from '../szondiTest/SzondiTestResult/SzondiTestResult';
import './HistoryRes.css';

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

export default function (data) {
  function get_r(r) {
    if (data['data']['k']) {
      return (
        numberCut(Number(JSON.stringify(data['data'][r])), '+') +
        '/' +
        numberCut(Number(JSON.stringify(data['data'][r][1])), '-')
      );
    } else {
      return '';
    }
  }

  return (
    <>
      <div className="tile">
        {`h: ${get_r('h')}  s: ${get_r('s')}  e: ${get_r('e')}  hy: ${get_r('hy')}`}
        <br />
        {`k: ${get_r('k')}  p: ${get_r('p')}  d: ${get_r('d')}  m: ${get_r('m')} `}
      </div>
    </>
  );
}
