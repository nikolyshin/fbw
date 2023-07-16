import { Spin } from 'antd';
import { useEffect } from 'react';
import { useState } from 'react';
import CustomLoading from '../../../CustomLoading';
import FormWbKeys from '../../components/FormWbKeys/FormWbKeys';
import ModalSuccess from '../../../ModalSuccess/ModalSuccess';
import style from './CabinetsPage.module.scss';
import {
  fetchGetCompaniesWbKeys,
  fetchGetCompaniesWbKeysStatus
} from '../../../../api';
import LKLayout from '../LKLayout/LKLayout';
import { titleStyle } from '../../../helpers';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const CabinetsPage = () => {
  const { user } = useSelector((store) => store.user);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [companiesWbKeys, setCompaniesWbKeys] = useState([]);

  const getStatus = async (data) => {
    try {
      setLoading(true);

      const res = await fetchGetCompaniesWbKeysStatus({
        company_id: user.company?.id,
        wbkey_id: data.id
      });
      if (res.status === 200) {
        setCompaniesWbKeys((prev) => {
          return prev.map((item) => {
            if (item.id === data.id) {
              return {
                ...res.data,
                ...data
              };
            } else {
              return item;
            }
          });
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

  const getCabinets = async () => {
    try {
      setLoading(true);
      const res = await fetchGetCompaniesWbKeys({
        company_id: user.company?.id
      });
      if (res.status === 200) {
        setCompaniesWbKeys(res.data);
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

  useEffect(() => {
    if (user?.role !== 'Администратор') {
      navigate('/personal');
    }
    if (user?.company?.id) {
      getCabinets();
    }
  }, [user]);

  return (
    <LKLayout user={user}>
      <div className={style.titleWrapper}>
        <h1 style={{ ...titleStyle }}>Кабинеты</h1>
        <a
          href="https://disk.yandex.ru/i/PkES4ru01t1aTg"
          target="_blank"
          rel="noreferrer"
        >
          Инструкция по добавлению
        </a>
      </div>

      <Spin indicator={<CustomLoading />} spinning={loading}>
        <div className={style.wrapper}>
          {user?.role === 'Администратор' ? (
            <FormWbKeys
              user={user}
              companiesWbKeys={companiesWbKeys}
              setCompaniesWbKeys={setCompaniesWbKeys}
              setError={setError}
              setLoading={setLoading}
            />
          ) : (
            <p>Ваши права не позволяют изменять данные</p>
          )}
        </div>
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

export default CabinetsPage;
