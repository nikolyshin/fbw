import { Spin } from 'antd';
import { useEffect } from 'react';
import { useState } from 'react';
import {
  fetchGetCompaniesWbKeys,
  fetchGetCompaniesWbKeysStatus,
  fetchUsersList
} from '../../../../api';
import CustomLoading from '../../../CustomLoading';
import ModalSuccess from '../../../ModalSuccess/ModalSuccess';
import style from './ManagersPage.module.scss';
import { titleStyle } from '../../../helpers';
import FormManagers from '../../components/FormManagers/FormManagers';
import LKLayout from '../LKLayout/LKLayout';
import { useNavigate } from 'react-router-dom';

const ManagersPage = ({ user }) => {
  const navigate = useNavigate();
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
      <h1 style={{ ...titleStyle, marginBottom: '30px' }}>Менеджеры</h1>
      <Spin indicator={<CustomLoading />} spinning={loading}>
        <div className={style.wrapper}>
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
    </LKLayout>
  );
};

export default ManagersPage;
