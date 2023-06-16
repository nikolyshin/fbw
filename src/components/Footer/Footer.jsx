import { fetchGetDataImportStatus } from '../../api';
import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import style from './Footer.module.scss';
import { dateTimeFormat } from '../helpers';
import { useLocation } from 'react-router-dom';
import { useCookies } from 'react-cookie';

const import_statuses = {
  '/': 'SALES_IMPORT',
  '/goodlist': 'GOODS_IMPORT',
  '/stats': 'ORDERS_IMPORT',
  '/delivery': 'INCOMES_IMPORT'
};

const Footer = () => {
  let router = useLocation();
  const [status, setStatus] = useState([]);
  const [cookie] = useCookies(['token']);

  const getStatus = async ({ type }) => {
    try {
      // setLoading(true);
      const res = await fetchGetDataImportStatus({
        type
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
    if (cookie.token) {
      getStatus({ type: import_statuses[router.pathname || '/'] });
    }
  }, [router]);

  return (
    <footer className={style.wrapper}>
      <span className={style.copiright}>
        MP-LOG ©{new Date().getFullYear()}
      </span>
      <span className={style.lastUpdate}>
        Последнее обновление:
        <p className={style.text}>
          {dayjs(status.run_dt).format(dateTimeFormat)}
        </p>
      </span>
      <button
        style={{ display: 'none' }}
        onClick={() => {
          throw new Error();
        }}
      >
        Break the world
      </button>
    </footer>
  );
};

export default Footer;
