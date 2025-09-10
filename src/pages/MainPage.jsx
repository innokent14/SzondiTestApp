import { invoke } from '@tauri-apps/api/core';
import { useEffect, useState } from 'react';
import {
  combinationOne,
  combinationTwo,
  combinationThree,
  combinationFour,
  combinationEight,
} from './szondiTest/SzondiTestResult/interpretation.js';
import { Link } from 'react-router-dom';

import './MainPage.css';
import HistoryRes from './HistoryRes/HistoryRes.jsx';

function test() {
  let ans = {
    name: 123,
    Hrinsatm: 100,
  };
  invoke('save_result', { text: ans });
}

const MainPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setLoading(true);
      // Важно: используем await для получения данных
      const result = await invoke('get_result');

      // Убедимся, что результат является массивом
      const dataArray = Array.isArray(result) ? result : [];

      setData(dataArray);
      setError(null);
    } catch (err) {
      console.error('Ошибка при загрузке данных:', err);
      setError('Не удалось загрузить данные');
      setData([]);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <div>Загрузка...</div>;
  }

  if (error) {
    return <div>Ошибка: {error}</div>;
  }

  return (
    <>
      <h1 className="title">Тест Леопольда Сонди</h1>
      <Link to="/Test" className="test-link">
        Пройти тест
      </Link>

      <Link to="/AboutSzondi" className="test-link">
        О тесте
      </Link>

      <Link to="/AboutAutor" className="test-link">
        Об авторе
      </Link>

      <div className="shift">------------- History -------------</div>

      <div className="history">
        {/* Проверяем, что data является массивом перед использованием forEach */}
        {Array.isArray(data) && data.map((item, index) => <HistoryRes key={index} data={item} />)}
      </div>
    </>
  );
};

export default MainPage;
