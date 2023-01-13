import { Link } from 'react-router-dom';
import Button from '../Button/Button';
import style from './PageNotFound.module.scss';
import { ReactComponent as Logo404 } from './img/404.svg';

const PageNotFound = () => (
  <div className={style.main}>
    <Logo404 />
    <h1 className={style.title}>Страница не найдена</h1>
    <Link to="/">
      <Button type="primary" text="Вернуться на главную" />
    </Link>
  </div>
);

export default PageNotFound;
