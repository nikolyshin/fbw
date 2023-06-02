import { Button, Spin } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { fetchPaymentSuccess } from '../api';
import CustomLoading from './CustomLoading';
import { titleStyle } from './helpers';
import ModalSuccess from './ModalSuccess/ModalSuccess';

const Payment = () => {
  let router = useLocation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const getPaymentSuccess = async () => {
    try {
      setLoading(true);
      const res = await fetchPaymentSuccess(router.search);
      if (res.status === 200) {
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const text = useMemo(() => {
    if (router.pathname === '/payment-result') {
      return 'Выполняется процесс оплаты.';
    } else if (router.pathname === '/payment-success') {
      return 'Ваша подписка успешно оплачена.';
    } else if (router.pathname === '/payment-fail') {
      return 'Проблема при оплате подписки, попробуйте оплатить снова.';
    }
  }, [router]);

  useEffect(() => {
    if (router.pathname === '/payment-success') {
      getPaymentSuccess();
    }
  }, [router]);

  return (
    <Spin indicator={<CustomLoading />} spinning={loading}>
      <h1 style={{ ...titleStyle }}>Статус оплаты</h1>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px'
        }}
      >
        <p style={{ ...titleStyle }}>{text}</p>
        <Link to="/">
          <Button type="primary">Перейти в сервис</Button>
        </Link>
      </div>
      <ModalSuccess
        type="error"
        show={!!error}
        setShow={setError}
        title="Произошла ошибка"
        subtitle={error}
      />
    </Spin>
  );
};

export default Payment;
