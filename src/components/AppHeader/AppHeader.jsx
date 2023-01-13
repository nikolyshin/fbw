import './AppHeader.scss';
import { useState } from 'react';
import { ReactComponent as DeliveryIcon } from './img/delivery.svg';
import { ReactComponent as StatsIcon } from './img/stats.svg';
import { ReactComponent as GoodListIcon } from './img/goodList.svg';
import { ReactComponent as DashBoardIcon } from './img/dashBoard.svg';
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
    }
  ];

  return (
    <>
      <ModalLogout show={isModalVisible} setShow={setIsModalVisible} />
      <div className={'wrapper'}>
        <div className="user">
          <p>{user?.username}</p>
          {user?.companies.map((company, index) => (
            <p key={index}>{company.name}</p>
          ))}
        </div>
        <div className="buttonsWrapper">
          {menuItems.map((item) => (
            <ButtonHeader
              key={item.key}
              text={item.text}
              link={item.link}
              img={item.img}
            />
          ))}
        </div>

        <ButtonHeader
          text="Выйти"
          onClick={() => {
            setIsModalVisible(true);
          }}
        />
      </div>
    </>
  );
};

export default AppHeader;
