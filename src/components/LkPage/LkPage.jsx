import { Spin } from 'antd';
import { useEffect } from 'react';
import { useState } from 'react';
import {
  fetchGetCompaniesWbKeys,
  fetchGetCompaniesWbKeysStatus,
  fetchUsersList
} from '../../api';
import CustomLoading from '../CustomLoading';
import style from './LkPage.module.scss';
import ModalSuccess from '../ModalSuccess/ModalSuccess';
import FormUser from './components/FormUser/FormUser';
import FormWbKeys from './components/FormWbKeys/FormWbKeys';
import FormManagers from './components/FormManagers/FormManagers';
import { titleStyle } from '../helpers';

const LkPage = ({ user, setUser }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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
    if (user?.company?.id) {
      getCabinets();
      getUsersList();
    }
  }, [user]);

  return (
    <>
      <h1 style={{ ...titleStyle }}>Личный кабинет</h1>

      <Spin indicator={<CustomLoading />} spinning={loading}>
        <div className={style.wrapper}>
          {!!user && (
            <FormUser
              user={user}
              setLoading={setLoading}
              setError={setError}
              setUser={setUser}
            />
          )}

          {user?.role === 'Администратор' && (
            <FormWbKeys
              user={user}
              companiesWbKeys={companiesWbKeys}
              setCompaniesWbKeys={setCompaniesWbKeys}
              setError={setError}
              setLoading={setLoading}
            />
          )}

          {user?.role === 'Администратор' && (
            <FormManagers
              usersList={usersList}
              user={user}
              setError={setError}
              companiesWbKeys={companiesWbKeys}
              setLoading={setLoading}
              setUsersList={setUsersList}
            />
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
    </>
  );
};

export default LkPage;
