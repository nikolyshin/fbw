import { Button } from 'antd';
import { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { titleStyle } from './helpers';

const Payment = () => {
  let router = useLocation();

  const text = useMemo(() => {
    if (router.pathname === '/payment-result') {
      return 'Выполняется процесс оплаты.';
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
