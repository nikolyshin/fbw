import { Button } from 'antd';
import { Link } from 'react-router-dom';
import style from './LKLayout.module.scss';

const buttons = [
  {
    text: 'Мои данные',
    key: 'moi-dannye',
    link: '/moi-dannye'
  },
  {
    text: 'Тарифы и оплата',
    key: 'tarify',
    link: '/tarify'
  },
  {
    text: 'Кабинеты',
    key: 'cabinety',
    link: '/cabinety'
  },
  {
    text: 'Менеджеры',
    key: 'menedgery',
    link: '/menedgery'
  }
];

const LKLayout = ({ children }) => {
  return (
    <div className={style.wrapper}>
      <div className={style.left}>
        <div className={style.buttonsWrapper}>
          {buttons.map((item) => (
            <Link to={item.link}>
              <Button block key={item.key}>
                {item.text}
              </Button>
            </Link>
          ))}
        </div>
      </div>
      <div className={style.right}>{children}</div>
    </div>
  );
};

export default LKLayout;
