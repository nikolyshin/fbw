import { Alert, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchUsersConfirm } from '../api';
import CustomLoading from './CustomLoading';
import { titleStyle } from './helpers';

const Confirm = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [cookies, setCookie] = useCookies();
  const navigate = useNavigate();

  const getConfirm = async () => {
    try {
      setLoading(true);
      const res = await fetchUsersConfirm({ code: id });
      if (res.status === 200) {
        setCookie('token', res.data?.access, { maxAge: 86400, path: '/' });
        navigate('/');
      } else {
        setError(...Object.values(res.data));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      getConfirm();
    }
  }, [id]);

  return (
    <>
      <h1 style={{ ...titleStyle }}>Подтверждение</h1>
      <Spin indicator={<CustomLoading />} spinning={loading}>
        {!!error && (
          <Alert
            style={{ marginTop: '16px' }}
            closable
            message={error}
            type="error"
          />
        )}
      </Spin>
    </>
  );
};

export default Confirm;
