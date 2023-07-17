import { InputNumber, Popover } from 'antd';
import { useState } from 'react';
import style from './Surcharge.module.scss';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  getSurcharge,
  setSurcharge
} from '../../../../app/slices/planeReducer';

const Surcharge = () => {
  const dispatch = useDispatch();
  const { surcharge } = useSelector((store) => store.plane);
  const [loadingSurcharge, setLoadingSurcharge] = useState(false);

  useEffect(() => {
    if (!surcharge) {
      dispatch(getSurcharge());
    }
  }, []);

  return (
    surcharge !== null && (
      <div className={style.wrapper}>
        <span className={style.title}>
          Надбавка:{' '}
          <Popover
            content="Процент прогронизуемого роста продаж на товар, мы советуем ставить 20%"
            title="Надбавка"
          >
            <div className={style.question}>?</div>
          </Popover>
        </span>
        <div className={style.inputWrapper}>
          <InputNumber
            disabled={loadingSurcharge}
            controls={false}
            style={{ width: '80px' }}
            min={0}
            defaultValue={surcharge}
            onBlur={(e) => {
              dispatch(setSurcharge({ value: e.target.value }));
            }}
            onPressEnter={(e) => {
              dispatch(setSurcharge({ value: e.target.value }));
            }}
          />
          %
        </div>
      </div>
    )
  );
};

export default Surcharge;
