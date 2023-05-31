import { Button, Spin } from 'antd';
import { useEffect } from 'react';
import { useState } from 'react';
import {
  fetchGetCompaniesWbKeys,
  fetchGetCompaniesWbKeysStatus,
  fetchUsersList
} from '../../../../api';
import CustomLoading from '../../../CustomLoading';
import ModalSuccess from '../../../ModalSuccess/ModalSuccess';
import style from './TarifsPage.module.scss';
import { dateFormat, titleStyle } from '../../../helpers';
import LKLayout from '../LKLayout/LKLayout';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';

const buttons = [
  {
    name: '1 месяц',
    value: '1'
  },
  {
    name: '3 месяца',
    value: '3'
  },
  {
    name: '6 месяцев',
    value: '6'
  },
  {
    name: '1 год',
    value: '365'
  }
];

const TarifsPage = ({ user, setUser }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const [companiesWbKeys, setCompaniesWbKeys] = useState([]);
  const [usersList, setUsersList] = useState([]);

  const getStatus = async (data) => {
    try {
      setLoading(true);

      const res = await fetchGetCompaniesWbKeysStatus({
        company_id: user.company?.id,
        wbkey_id: data.id
      });
      if (res.status === 200) {
        setCompaniesWbKeys((prev) => [...prev, { ...res.data, ...data }]);
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const getCabinets = async () => {
    try {
      setLoading(true);
      const res = await fetchGetCompaniesWbKeys({
        company_id: user.company?.id
      });
      if (res.status === 200) {
        res.data.forEach((el) => {
          getStatus(el);
        });
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const getUsersList = async () => {
    try {
      setLoading(true);
      const res = await fetchUsersList({ company_id: user.company?.id });
      if (res.status === 200) {
        setUsersList(res.data);
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role !== 'Администратор') {
      navigate('/personal');
    }
    if (user?.company?.id) {
      getCabinets();
      getUsersList();
    }
  }, [user]);

  return (
    <LKLayout user={user}>
      <h1 style={{ ...titleStyle, marginBottom: '30px' }}>Тарифы и оплата</h1>
      <Spin indicator={<CustomLoading />} spinning={loading}>
        <div className={style.currentTarif}>
          <span className={style.text}>
            Текущий тариф: <p className={style.extraText}>Лайт</p>
          </span>
          <span className={style.text}>
            Дата окончания:{' '}
            <p className={style.extraText}>
              {dayjs(user?.subscription_expiration).format('DD MMMM YYYY')}
            </p>
          </span>
          <span className={style.text}>
            Доступных ключей:{' '}
            <p className={style.extraText}>
              {user?.wb_keys?.length}{' '}
              {user?.api_key_limit ? `из ${user?.api_key_limit}` : ''}
            </p>
          </span>
        </div>
        {/* <div className={style.othersTarif}>
          <h2 className={style.subHeader}>Выберите свой план</h2>
          <div className={style.buttonsWrapper}>
            {buttons.map((item) => (
              <Button block key={item.value}>
                {item.name}
              </Button>
            ))}
          </div>
          <div className={style.promo}>
            {buttons.map((item) => (
              <Button block key={item.value}>
                {item.name}
              </Button>
            ))}
          </div>
        </div> */}
      </Spin>
      <ModalSuccess
        type="error"
        show={!!error}
        setShow={setError}
        title="Произошла ошибка"
        subtitle={error}
      />
    </LKLayout>
  );
};

export default TarifsPage;
