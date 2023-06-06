import dayjs from 'dayjs';
import { Button, DatePicker, InputNumber, Popover, Upload } from 'antd';
import { useState } from 'react';
import { dateFormatReverse } from '../helpers';
import style from './PageHeader.module.scss';
import SelectColumns from '../SelectColumns';
import {
  fetchGetCompaniesSurcharge,
  fetchGoodsExport,
  fetchGoodsImport,
  fetchPatchCompaniesSurcharge
} from '../../api';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ModalSuccess from '../ModalSuccess/ModalSuccess';

const { RangePicker } = DatePicker;

const PageHeader = ({
  user,
  date,
  setDate,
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
  setPlanIncomes,
  clearFilters
}) => {
  let router = useLocation();
  const [openDate, setOpenDate] = useState(false);
  const [loadingIncomes, setLoadingIncomes] = useState(false);
  const [loadingSurcharge, setLoadingSurcharge] = useState(false);
  const [error, setError] = useState('');
  const [loadingExport, setLoadingExport] = useState(false);
  const [loadingImport, setLoadingImport] = useState(false);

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

  const importFile = async ({ file }) => {
    const formData = new FormData();
    formData.append('file', file);
    try {
      setLoadingImport(true);
      const res = await fetchGoodsImport(formData);
      if (res.status === 200) {
      } else {
        setError(...Object.values(res.data));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingImport(false);
    }
  };

  const exportFile = async () => {
    try {
      setLoadingExport(true);
      const res = await fetchGoodsExport({
        wb_keys: user.wb_keys.map((item) => Number(item.id))
      });
      if (res.status === 200) {
        const url = window.URL.createObjectURL(new Blob([res.data]));
        const link = document.createElement('a');
        link.href = url;

        link.download = 'goodslist.xlsx';
        document.body.appendChild(link);
        link.click();
      } else {
        setError(...Object.values(res.data));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingExport(false);
    }
  };

  useEffect(() => {
    if (router.pathname === '/stats') {
      getSurcharge();
    }
  }, [router]);

  return (
    <>
      <div className={style.container}>
        <div className={style.left}>
          {router.pathname === '/goodlist' && (
            <>
              <Upload
                showUploadList={false}
                maxCount={1}
                beforeUpload={(file) => {
                  importFile({ file });
                  return false;
                }}
              >
                <Button loading={loadingImport} type="primary">
                  Импорт товаров
                </Button>
              </Upload>

              <Button
                type="primary"
                loading={loadingExport}
                onClick={() => {
                  exportFile();
                }}
              >
                Экспорт товаров
              </Button>
            </>
          )}
          {(router.pathname === '/stats' || router.pathname === '/') && (
            <div className={style.wrapper}>
              <div className={style.title}>
                Период анализа
                <Popover
                  content="Выбираем дату начала и дату конца для анализа"
                  title="Период анализа"
                >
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
                style={{ width: 240 }}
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

          {router.pathname === '/stats' && surcharge !== null && (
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
                <Popover
                  content="Это срок на который будет производится расчет заказов, с учетом данных заказов по выбранному периоду анализа"
                  title="Планируем поставку на"
                >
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
          <Button onClick={clearFilters}>Сбросить фильтры</Button>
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
      <ModalSuccess
        type="error"
        show={!!error}
        setShow={setError}
        title="Произошла ошибка"
        subtitle={error}
      />
    </>
  );
};

export default PageHeader;
