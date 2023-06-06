import { Button } from 'antd';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import style from './LKLayout.module.scss';

const buttons = [
  {
    text: 'Мои данные',
    key: 'personal',
    link: '/personal',
    onlyAdmin: false
  },
  {
    text: 'Тарифы и оплата',
    key: 'subscription',
    link: '/subscription',
    onlyAdmin: true
  },
  {
    text: 'Кабинеты',
    key: 'cabinets',
    link: '/cabinets',
    onlyAdmin: true
  },
  {
    text: 'Менеджеры',
    key: 'managers',
    link: '/managers',
    onlyAdmin: true
  }
];

const LKLayout = ({ user, children }) => {
  const buttonsForShow = useMemo(() => {
    if (user?.role !== 'Администратор') {
      return buttons.filter((item) => !item.onlyAdmin);
    } else return buttons;
  }, [user]);

  return (
    <div className={style.wrapper}>
      <div className={style.left}>
        <div className={style.buttonsWrapper}>
          {buttonsForShow.map((item) => (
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
