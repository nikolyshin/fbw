import { useState } from 'react';
import { ReactComponent as DeliveryIcon } from './img/delivery.svg';
import { ReactComponent as Logo } from './img/logo.svg';
import { ReactComponent as ProfileIcon } from './img/profile.svg';
import { ReactComponent as StatsIcon } from './img/stats.svg';
import { ReactComponent as GoodListIcon } from './img/goodList.svg';
import { ReactComponent as DashBoardIcon } from './img/dashBoard.svg';
import { ReactComponent as LogoutIcon } from './img/logout.svg';

import style from './AppHeader.module.scss';
import ButtonHeader from '../ButtonHeader/ButtonHeader';
import ModalLogout from '../ModalLogout';
import { useSelector } from 'react-redux';

const AppHeader = () => {
  const { user } = useSelector((store) => store.user);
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
      key: 'personal',
      img: <ProfileIcon />,
      link: '/personal'
    }
  ];

  return (
    <>
      <ModalLogout show={isModalVisible} setShow={setIsModalVisible} />
      <div className={style.wrapper}>
        <Logo style={{ width: '200px' }} />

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
        <div className={style.rightWrapper}>
          {!!user && (
            <span className={style.user}>
              {user?.last_name} {user?.first_name[0] + '.'}{' '}
              {user?.middle_name[0] ? user?.middle_name[0] + '.' : ''}
            </span>
          )}
          <button
            className={style.buttonLogout}
            onClick={() => {
              setIsModalVisible(true);
            }}
          >
            <LogoutIcon />
            <span>Выйти</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default AppHeader;
