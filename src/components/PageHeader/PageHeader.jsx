import moment from 'moment';
import { Button, DatePicker, Form, InputNumber, Popover, Select } from 'antd';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  fetchGetCompaniesLimits,
  fetchGetDataImportStatus,
  fetchSetCompaniesLimits
} from '../../api';
import { dateFormatReverse, dateTimeFormat } from '../helpers';
import style from './PageHeader.module.scss';
import SelectColumns from '../SelectColumns';
import { useRef } from 'react';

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
  setColumnsSelect2
}) => {
  const import_statuses = {
    '/': 'SALES_IMPORT',
    '/goodlist': 'GOODS_IMPORT',
    '/stats': 'ORDERS_IMPORT',
    '/delivery': 'INCOMES_IMPORT'
  };

  const limits = ['first', 'second', 'third', 'fourth', 'fifth'];
  let router = useLocation();
  const [error, setError] = useState(null);
  const [companies, setCompanies] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState([]);
  const [openDate, setOpenDate] = useState(false);

  useEffect(() => {
    getStatus({ type: import_statuses[router.pathname || '/'] });
  }, [router, currentWbKey]);

  const getStatus = async ({ type }) => {
    try {
      setLoading(true);
      const res = await fetchGetDataImportStatus({
        type,
        wb_keys: currentWbKey
      });
      if (res.status === 200) {
        setStatus(res.data);
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const getCompanies = async () => {
    try {
      setLoading(true);
      const res = await fetchGetCompaniesLimits();
      if (res.status === 200) {
        setCompanies(res.data);
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const sendCompanies = async (data) => {
    try {
      setLoading(true);
      const res = await fetchSetCompaniesLimits(data);
      if (res.status === 200) {
        setCompanies((prev) => {
          return { ...prev, ...res.data };
        });
      } else {
        setError(res?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  useEffect(() => {
    getCompanies();
  }, []);

  const handlerSetDate = async (date) => {
    setDate([moment().subtract(date, 'days'), moment().subtract(1, 'days')]);
    setOpenDate(false);
  };

  return (
    <div className={style.container}>
      <div className={style.left}>
        <div className={style.wrapper}>
          <span className={style.elementTitle}>Последнее обновление</span>{' '}
          <div className={style.wrapperLastUpdate}>
            {moment(status.run_dt).format(dateTimeFormat)}
          </div>
        </div>
        <div className={style.wrapper}>
          <span className={style.elementTitle}>Период анализа</span>

          <RangePicker
            value={[
              date ? moment(date[0], dateFormatReverse) : null,
              date ? moment(date[1], dateFormatReverse) : null
            ]}
            open={openDate}
            allowClear={false}
            disabledDate={(current) =>
              current && current > moment().subtract(1, 'days')
            }
            width={260}
            onOpenChange={setOpenDate}
            separator="-"
            style={{ fontSize: '14px', width: 240 }}
            format={dateFormatReverse}
            onChange={setDate}
            placeholder={['Дата старта', 'Дата конца']}
            renderExtraFooter={() => {
              return (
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
              );
            }}
          />
        </div>
        {companies && (
          <div className={style.wrapper}>
            <span className={style.elementTitle}>Остатки на складе</span>
            <div className={style.progressWrapper}>
              {limits.map((item, i) => (
                <Popover
                  className={style.customPopover}
                  key={i}
                  title="Изменение лимита"
                  content={
                    <Form
                      className={style.boxLimits}
                      onFinish={(data) => {
                        sendCompanies({ [item]: data.input });
                      }}
                      onFinishFailed={onFinishFailed}
                    >
                      <Form.Item
                        name="input"
                        rules={[
                          {
                            required: true,
                            message: 'Введите значение!'
                          }
                        ]}
                        initialValue={companies[item]}
                      >
                        <InputNumber min={0} />
                      </Form.Item>

                      <Form.Item>
                        <Button type="primary" htmlType="submit">
                          Ок
                        </Button>
                      </Form.Item>
                    </Form>
                  }
                >
                  <div
                    style={{ backgroundColor: companies[`${item}_color`] }}
                    className={style.progress}
                  >
                    {companies[item]}
                  </div>
                </Popover>
              ))}
            </div>
          </div>
        )}
        <div className={style.wrapper}>
          <span className={style.elementTitle}>Список поставщиков</span>
          <Select
            mode="multiple"
            maxTagCount={0}
            maxTagPlaceholder={(data) => {
              return `Выбрано: ${data.length}`;
            }}
            showArrow
            showSearch={false}
            bordered={false}
            className="customSelect"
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
      </div>

      <div className={style.right}>
        <div className={style.wrapper}>
          <span className={style.elementTitle}>Фильтр столбцов</span>
          <SelectColumns
            loading={loadingColumns}
            columnsAll={columnsAll}
            columnsSelect={columnsSelect}
            setColumnsSelect={setColumnsSelect}
          />
        </div>
        <div className={style.wrapper}>
          {columnsAll2 && (
            <>
              <span className={style.elementTitle}>Выбрать склад</span>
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
