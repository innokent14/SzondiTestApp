import { Link } from 'react-router-dom';
import './AboutAutor.css';
import logo from '../../assets/kesha_logo.png';

export default function AboutAutor() {
  return (
    <>
      <h1>Об авторе</h1>

      <div class="container">
        <header>
          <div>
            <img class="avatar" src={logo} alt="1-1k.png" />
          </div>
          <h1>Громенков Иннокентий</h1>
          <p class="subtitle">Ученик 11.1 класса лицея №101</p>
        </header>

        <div class="content">
          <section class="about">
            <h2>Обо мне</h2>
            <p>Меня зовут Громенков Иннокентий, я учусь в 11.1 классе лицея №101.</p>
            <p>
              Я увлекаюсь программированием и информационными технологиями, постоянно изучаю новые
              технологии и frameworks.
            </p>
            <p>
              Данное приложение является моим школьным проектом, в котором я применил свои знания и
              навыки в области веб-разработки и психологии.
            </p>
          </section>

          <section class="details">
            <div class="card">
              <h3>
                <i>🎓</i> Образование
              </h3>
              <p>Лицей №101, 11.1 класс</p>
              <p>Профиль: физико-математический</p>
            </div>

            <div class="card">
              <h3>
                <i>💻</i> Навыки
              </h3>
              <p>Программирование на JavaScript, Python</p>
              <p>Веб-разработка (HTML, CSS, React)</p>
              <p>Работа с базами данных</p>
            </div>

            <div class="card">
              <h3>
                <i>🚀</i> Проекты
              </h3>
              <p>Данное приложение - школьный проект</p>
              <p>Несколько веб-приложений на React</p>
              <p>Мобильное приложение с использованием Tauri</p>
            </div>
          </section>
        </div>

        <footer>
          <p>© 2023 Громенков Иннокентий. Все права защищены.</p>
        </footer>
      </div>

      <Link to="/">{'<--'}</Link>
    </>
  );
}
