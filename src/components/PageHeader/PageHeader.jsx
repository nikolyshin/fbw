import dayjs from 'dayjs';
import { Button, DatePicker, InputNumber, Popover, Select } from 'antd';
import { useState } from 'react';
import { dateFormatReverse } from '../helpers';
import style from './PageHeader.module.scss';
import SelectColumns from '../SelectColumns';
import {
  fetchGetCompaniesSurcharge,
  fetchPatchCompaniesSurcharge
} from '../../api';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const { RangePicker } = DatePicker;
const { Option } = Select;

const PageHeader = ({
  date,
  setDate,
  wbKeys = [],
  currentWbKey,
  setCurrentWbKey,
  loadingColumns,
  columnsAll,
  columnsSelect,
  setColumnsSelect,
  columnsAll2 = null,
  columnsSelect2,
  setColumnsSelect2,
  surcharge,
  setSurcharge,
  planIncomes,
  setPlanIncomes
}) => {
  let router = useLocation();
  const [openDate, setOpenDate] = useState(false);
  const [loadingIncomes, setLoadingIncomes] = useState(false);
  const [loadingSurcharge, setLoadingSurcharge] = useState(false);
  const [error, setError] = useState('');

  const handlerSetDate = async (date) => {
    setDate([dayjs().subtract(date, 'days'), dayjs().subtract(1, 'days')]);
    setOpenDate(false);
  };

  const sendSurcharge = async (data) => {
    try {
      setLoadingSurcharge(true);
      const res = await fetchPatchCompaniesSurcharge(data);
      if (res.status === 200) {
        setSurcharge(res.data.value);
      } else {
        setError(...Object.values(res.data));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingSurcharge(false);
    }
  };

  const getSurcharge = async () => {
    try {
      setLoadingIncomes(true);
      const res = await fetchGetCompaniesSurcharge();
      if (res.status === 200) {
        setSurcharge(res.data.value);
      } else {
        setError(...Object.values(res.data));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingIncomes(false);
    }
  };

  useEffect(() => {
    if (router.pathname === '/stats') {
      getSurcharge();
    }
  }, [router]);

  return (
    <div className={style.container}>
      <div className={style.left}>
        {(router.pathname === '/stats' || router.pathname === '/') && (
          <div className={style.wrapper}>
            <div className={style.title}>
              Период анализа
              <Popover content="Выбираем дату начала и дату конца для анализа" title="Период анализа">
                <div className={style.question}>?</div>
              </Popover>
            </div>
  
            <RangePicker
              value={[
                date ? dayjs(date[0], dateFormatReverse) : null,
                date ? dayjs(date[1], dateFormatReverse) : null
              ]}
              open={openDate}
              allowClear={false}
              disabledDate={(current) =>
                current && current > dayjs().subtract(1, 'days')
              }
              width={260}
              onOpenChange={setOpenDate}
              separator="-"
              style={{ fontSize: '14px', width: 240 }}
              format={dateFormatReverse}
              onChange={setDate}
              placeholder={['Дата старта', 'Дата конца']}
              renderExtraFooter={() => (
                <div className={style.footerWrapper}>
                  <Button
                    type="primary"
                    onClick={() => {
                      handlerSetDate(7);
                    }}
                  >
                    7 дней
                  </Button>
                  <Button
                    type="primary"
                    onClick={() => {
                      handlerSetDate(14);
                    }}
                  >
                    14 дней
                  </Button>
                  <Button
                    type="primary"
                    onClick={() => {
                      handlerSetDate(30);
                    }}
                  >
                    30 дней
                  </Button>
                  <Button
                    type="primary"
                    onClick={() => {
                      handlerSetDate(45);
                    }}
                  >
                    45 дней
                  </Button>
                </div>
              )}
            />
          </div>
        )}
        <div className={style.wrapper}>
          <span className={style.title}>
            Список поставщиков{' '}
            <Popover content="При выборе поставщика мы ограничиваем данные в рамках данного поставщика" title="Список поставщиков">
              <div className={style.question}>?</div>
            </Popover>
          </span>
          <Select
            mode="multiple"
            maxTagCount={0}
            maxTagPlaceholder={(data) => `Выбрано: ${data.length}`}
            showArrow
            showSearch={false}
            defaultValue={currentWbKey}
            placeholder="Выберите из списка"
            style={{
              width: 200
            }}
            onChange={setCurrentWbKey}
          >
            {wbKeys.map((item) => (
              <Option key={item.id} value={item.id}>
                {item.name}
              </Option>
            ))}
          </Select>
        </div>

        {router.pathname === '/stats' && surcharge !== null && (
          <div className={style.wrapper}>
            <span className={style.title}>
              Надбавка:{' '}
              <Popover content="Процент прогронизуемого роста продаж на товар, мы советуем ставить 20%" title="Надбавка">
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
                  sendSurcharge({ value: e.target.value });
                }}
                onPressEnter={(e) => {
                  sendSurcharge({ value: e.target.value });
                }}
              />
              %
            </div>
          </div>
        )}
        {router.pathname === '/stats' && (
          <div className={style.wrapper}>
            <span className={style.title}>
              Планируем поставку на{' '}
              <Popover content="Это срок на который будет производится расчет заказов , с учетом данных заказов по выбранному периоду анализа" title="Планируем поставку на">
                <div className={style.question}>?</div>
              </Popover>
            </span>
            <div className={style.inputWrapper}>
              <InputNumber
                disabled={loadingIncomes}
                controls={false}
                style={{ width: '80px' }}
                min={0}
                value={planIncomes}
                onBlur={(e) => {
                  localStorage.setItem(
                    'planIncomes',
                    JSON.stringify(e.target.value)
                  );
                  setPlanIncomes(e.target.value);
                }}
                onPressEnter={(e) => {
                  localStorage.setItem(
                    'planIncomes',
                    JSON.stringify(e.target.value)
                  );
                  setPlanIncomes(e.target.value);
                }}
              />
              дней
            </div>
          </div>
        )}
      </div>

      <div className={style.right}>
        <div className={style.wrapperRow}>
          <span className={style.title}>Столбцы:</span>
          <SelectColumns
            loading={loadingColumns}
            columnsAll={columnsAll}
            columnsSelect={columnsSelect}
            setColumnsSelect={setColumnsSelect}
          />
        </div>
        <div className={style.wrapperRow}>
          {columnsAll2 && (
            <>
              <span className={style.title}>Склады:</span>
              <SelectColumns
                loading={loadingColumns}
                columnsAll={columnsAll2}
                columnsSelect={columnsSelect2}
                setColumnsSelect={setColumnsSelect2}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PageHeader;
