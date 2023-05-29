import { Button } from 'antd';
import { Link } from 'react-router-dom';
import style from './LKLayout.module.scss';

const buttons = [
  {
    text: 'Мои данные',
    key: 'personal',
    link: '/personal'
  },
  {
    text: 'Тарифы и оплата',
    key: 'subscription',
    link: '/subscription'
  },
  {
    text: 'Кабинеты',
    key: 'cabinets',
    link: '/cabinets'
  },
  {
    text: 'Менеджеры',
    key: 'managers',
    link: '/managers'
  }
];

const LKLayout = ({ children }) => {
  return (
    <div className={style.wrapper}>
      <div className={style.left}>
        <div className={style.buttonsWrapper}>
          {buttons.map((item) => (
            <Link key={item.key} to={item.link}>
              <Button block>{item.text}</Button>
            </Link>
          ))}
        </div>
      </div>
      <div className={style.right}>{children}</div>
    </div>
  );
};

export default LKLayout;
