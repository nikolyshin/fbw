import { useState } from 'react';
import { ReactComponent as DeliveryIcon } from './img/delivery.svg';
import { ReactComponent as ProfileIcon } from './img/profile.svg';
import { ReactComponent as StatsIcon } from './img/stats.svg';
import { ReactComponent as GoodListIcon } from './img/goodList.svg';
import { ReactComponent as DashBoardIcon } from './img/dashBoard.svg';
import { ReactComponent as LogoutIcon } from './img/logout.svg';

import style from './AppHeader.module.scss';
import ButtonHeader from '../ButtonHeader/ButtonHeader';
import ModalLogout from '../ModalLogout';

const AppHeader = ({ user }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const menuItems = [
    {
      text: 'Статистика',
      key: 'dashBoard',
      img: <DashBoardIcon />,
      link: '/'
    },
    {
      text: 'Товары',
      key: 'goodList',
      img: <GoodListIcon />,
      link: '/goodlist'
    },
    {
      text: 'Планирование',
      key: 'stats',
      img: <StatsIcon />,
      link: '/stats'
    },
    {
      text: 'Список поставок',
      key: 'delivery',
      img: <DeliveryIcon />,
      link: '/delivery'
    },
    {
      text: 'Личный кабинет',
      key: 'lk',
      img: <ProfileIcon />,
      link: '/lk'
    }
  ];

  return (
    <>
      <ModalLogout show={isModalVisible} setShow={setIsModalVisible} />
      <div className={style.wrapper}>
        <div className={style.user}>
          <img src="/logo.png" alt="main logo" width={100} />
          {user?.username}
        </div>
        <div className={style.buttonsWrapper}>
          {menuItems.map((item) => (
            <ButtonHeader
              key={item.key}
              text={item.text}
              link={item.link}
              img={item.img}
            />
          ))}
        </div>

        <button
          className={style.buttonLogout}
          onClick={() => {
            setIsModalVisible(true);
          }}
        >
          <div className={style.content}>
            <LogoutIcon />
            <span> Выйти</span>
          </div>
        </button>
      </div>
    </>
  );
};

export default AppHeader;
