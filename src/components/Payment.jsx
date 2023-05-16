import { Button } from 'antd';
import { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { titleStyle } from './helpers';

const Payment = () => {
  let router = useLocation();

  const text = useMemo(() => {
    if (router.pathname === '/payment-result') {
      return 'Выполняется процесс оплаты.';
    } else if (router.pathname === '/payment-success') {
      return 'Ваша подписка успешно оплачена.';
    } else if (router.pathname === '/payment-fail') {
      return 'Проблема при оплате подписки, попробуйте оплатить снова.';
    }
  }, [router]);

  return (
    <>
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
    </>
  );
};

export default Payment;
