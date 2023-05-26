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

const CabinetsPage = ({ user }) => {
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

  useEffect(() => {
    if (user?.company?.id) {
      getCabinets();
    }
  }, [user]);

  return (
    <LKLayout>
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
            <p></p>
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
