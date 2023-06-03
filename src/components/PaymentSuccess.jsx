import { Button, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { fetchPaymentSuccess } from '../api';
import CustomLoading from './CustomLoading';
import { titleStyle } from './helpers';

const PaymentSuccess = () => {
  let router = useLocation();
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState('');
  const [showButton, setShowButton] = useState(false);

  const getPaymentSuccess = async () => {
    try {
      setLoading(true);
      const res = await fetchPaymentSuccess(router.search);
      if ([208, 226, 203].includes(res.status)) {
        setText('Ваша подписка успешно оплачена.');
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
    getPaymentSuccess();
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

export default PaymentSuccess;
