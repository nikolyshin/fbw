import { fetchGetDataImportStatus } from '../../api';
import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import style from './Footer.module.scss';
import { dateTimeFormat } from '../helpers';
import { useLocation } from 'react-router-dom';

const import_statuses = {
  '/': 'SALES_IMPORT',
  '/goodlist': 'GOODS_IMPORT',
  '/stats': 'ORDERS_IMPORT',
  '/delivery': 'INCOMES_IMPORT'
};

const Footer = ({ currentWbKey }) => {
  let router = useLocation();
  const [status, setStatus] = useState([]);

  const getStatus = async ({ type }) => {
    try {
      // setLoading(true);
      const res = await fetchGetDataImportStatus({
        type,
        wb_keys: currentWbKey
      });
      if (res.status === 200) {
        setStatus(res.data);
      } else {
        // setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      // setLoading(false);
    }
  };

  useEffect(() => {
    getStatus({ type: import_statuses[router.pathname || '/'] });
  }, [router, currentWbKey]);

  return (
    <footer className={style.wrapper}>
      <span className={style.copiright}>
        MP-LOG ©{new Date().getFullYear()}
      </span>
      <div className={style.lastUpdate}>
        <span className={style.title}>Последнее обновление:</span>
        <span className={style.text}>
          {dayjs(status.run_dt).format(dateTimeFormat)}
        </span>
      </div>
    </footer>
  );
};

export default Footer;
