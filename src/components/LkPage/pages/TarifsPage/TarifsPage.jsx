import { Button, Spin } from 'antd';
import { useEffect } from 'react';
import { useState } from 'react';
import { fetchPayment } from '../../../../api';
import CustomLoading from '../../../CustomLoading';
import ModalSuccess from '../../../ModalSuccess/ModalSuccess';
import style from './TarifsPage.module.scss';
import { titleStyle } from '../../../helpers';
import LKLayout from '../LKLayout/LKLayout';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';
import CustomButton from '../../../CustomButton/CustomButton';
import { useSelector } from 'react-redux';

const buttons = [
  {
    name: '1 месяц',
    value: '1',
    disabled: false
  },
  {
    name: '3 месяца',
    value: '3',
    disabled: true
  },
  {
    name: '6 месяцев',
    value: '6',
    disabled: true
  },
  {
    name: '1 год',
    value: '365',
    disabled: true
  }
];

const TarifsPage = () => {
  const { user } = useSelector((store) => store.user);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const [payment, setPayment] = useState([]);

  const getPayment = async () => {
    try {
      setLoading(true);
      const res = await fetchPayment();
      if (res.status === 200) {
        setPayment(res.data);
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
    getPayment();
  }, []);

  useEffect(() => {
    if (user?.role !== 'Администратор') {
      navigate('/personal');
    }
  }, [user]);

  return (
    <LKLayout user={user}>
      <h1 style={{ ...titleStyle, marginBottom: '30px' }}>Тарифы и оплата</h1>
      <Spin indicator={<CustomLoading />} spinning={loading}>
        <div className={style.currentTarif}>
          <span className={style.text}>
            Текущий тариф: <p className={style.extraText}>Лайт</p>
          </span>
          <span className={style.text}>
            Дата окончания:{' '}
            <p className={style.extraText}>
              {dayjs(user?.subscription_expiration).format('DD MMMM YYYY')}
            </p>
          </span>
          <span className={style.text}>
            Доступных ключей:{' '}
            <p className={style.extraText}>
              {user?.wb_keys?.length}{' '}
              {user?.api_key_limit ? `из ${user?.api_key_limit}` : ''}
            </p>
          </span>
        </div>
        <div className={style.othersTarif}>
          <h2 className={style.subHeader}>Выберите свой план</h2>
          <div className={style.buttonsWrapper}>
            {buttons.map((item) => (
              <Button block key={item.value} disabled={item.disabled}>
                {item.name}
              </Button>
            ))}
          </div>
        </div>
        {!!payment[0] && (
          <div className={style.payment}>
            <p className={style.paymentTitle}>{payment[0].name}</p>
            <div className={style.paymentDescription}>
              <p>{payment[0].left_description}</p>
              <p className={style.right_description}>
                {payment[0].right_description}
              </p>
            </div>
            <div className={style.paymentFooter}>
              <span className={style.priceWrapper}>
                <p className={style.price}> {`${payment[0].sum} ₽`}</p>
                <p className={style.descriptionPrice}>в месяц</p>
              </span>
              <CustomButton
                type="primary"
                color="green"
                text="Оплатить подписку"
                href={payment[0].pay_src}
              />
            </div>
          </div>
        )}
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

export default TarifsPage;
