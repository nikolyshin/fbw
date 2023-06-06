import { Button, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { fetchPaymentError } from '../api';
import CustomLoading from './CustomLoading';
import { titleStyle } from './helpers';

const PaymentError = () => {
  let router = useLocation();
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState('');
  const [showButton, setShowButton] = useState(false);

  const getPayment = async () => {
    try {
      setLoading(true);
      const res = await fetchPaymentError(router.search);
      if (res.status === 501) {
        setText('Проблема при оплате подписки, попробуйте оплатить снова.');
        setShowButton(true);
      } else {
        setText(`${res.status} Какая-то ошибка`);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPayment();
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
        {!!showButton && (
          <Link to="/">
            <Button type="primary">Перейти в сервис</Button>
          </Link>
        )}
      </div>
    </Spin>
  );
};

export default PaymentError;
