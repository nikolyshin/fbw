import dayjs from 'dayjs';
import { Button, DatePicker, Select } from 'antd';
import { useState } from 'react';
import { dateFormatReverse } from '../helpers';
import style from './PageHeader.module.scss';
import SelectColumns from '../SelectColumns';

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
  const [openDate, setOpenDate] = useState(false);

  const handlerSetDate = async (date) => {
    console.log(date);
    setDate([dayjs().subtract(date, 'days'), dayjs().subtract(1, 'days')]);
    setOpenDate(false);
  };

  return (
    <div className={style.container}>
      <div className={style.left}>
        <div className={style.wrapper}>
          <span className={style.elementTitle}>Период анализа</span>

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
        <div className={style.wrapper}>
          <span className={style.elementTitle}>Список поставщиков</span>
          <Select
            mode="multiple"
            maxTagCount={0}
            maxTagPlaceholder={(data) => `Выбрано: ${data.length}`}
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
