import dayjs from 'dayjs';
import { Button, DatePicker, Input, InputNumber, Popover, Select } from 'antd';
import { useState } from 'react';
import style from './PlaneHeader.module.scss';
import { useEffect } from 'react';
import {
  fetchWarehousesCreateIncomes,
  fetchGoodsWarehousesExport,
  fetchGetFiltersPresets
} from '../../../../api';
import { dateFormat, dateFormatReverse } from '../../../helpers';
import ModalSuccess from '../../../ModalSuccess/ModalSuccess';
import CustomButton from '../../../CustomButton/CustomButton';
import ModalLeft from '../ModalLeft/ModalLeft';
import { useDispatch, useSelector } from 'react-redux';
import {
  setColumnsSelectOrders,
  setColumnsSelectWh,
  setPlaneDate,
  setSearch,
  setSelectedPresets,
  updatePlaneIncomes
} from '../../../../app/slices/planeReducer';
import SelectFilters from '../SelectFilters/SelectFilters';
import Surcharge from '../Surcharge/Surcharge';

const { RangePicker } = DatePicker;
const { Search } = Input;

const PlaneHeader = ({
  clearFilters,
  setInputsValues,
  setDataSource,
  currentFilters,
  pagination,
  dataSource,
  columnsWh,
  setCurrentFilters,
  onClick,
  columnsAll,
  columnsAll2
}) => {
  const dispatch = useDispatch();
  const {
    selectedPresets,
    search,
    date,
    planeIncomes,
    ordering,
    columnsSelectWh,
    columnsSelectOrders
  } = useSelector((store) => store.plane);
  const { user } = useSelector((store) => store.user);
  const [openDate, setOpenDate] = useState(false);
  const [loadingIncomes, setLoadingIncomes] = useState(false);
  const [loadingFiltersPresets, setLoadingFiltersPresets] = useState(false);
  const [filtersPresets, setFiltersPresets] = useState([]);
  const [error, setError] = useState('');
  const [loadingExport, setLoadingExport] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [openDrawer, setOpenDrawer] = useState(false);

  const handlerSetDate = async (date) => {
    dispatch(
      setPlaneDate([
        dayjs().subtract(date, 'days'),
        dayjs().subtract(1, 'days')
      ])
    );
    setOpenDate(false);
  };

  const getFiltersPresets = async () => {
    try {
      setLoadingFiltersPresets(true);
      const res = await fetchGetFiltersPresets();
      if (res.status === 200) {
        setFiltersPresets(res.data.results);
      } else {
        setError(...Object.values(res.data));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingFiltersPresets(false);
    }
  };

  useEffect(() => {
    getFiltersPresets();
  }, []);

  const clearFact = () => {
    localStorage.removeItem('incomes');
    setInputsValues([]);
    setDataSource([]);
  };

  const planeToFact = async () => {
    const arr = [];
    const items = [];
    const selectedNames = columnsWh
      .filter((el) => columnsSelectWh.some((item) => item === el.dataIndex))
      .map((elem) => elem.title);
    dataSource?.forEach((item) => {
      const obj = { ...item };
      item.stocks.forEach((el) => {
        if (selectedNames.includes(el.warehouse_name)) {
          obj[`fact_${el.warehouse_name}`] = el.incomes_plan;

          items.push({
            item_id: item.id,
            quantity: el.incomes_plan,
            warehouse_id: el.warehouse_id,
            warehouse_name: el.warehouse_name
          });
        }
      });

      // arr.push(obj);
    });
    localStorage.setItem('incomes', JSON.stringify(items));
    setInputsValues(items);
    setDataSource(arr);
  };

  const exportWarehousesFile = async () => {
    const selectedNames = columnsWh
      .filter((el) => columnsSelectWh.some((item) => item === el.dataIndex))
      .map((elem) => elem.title);
    try {
      setLoadingExport(true);
      const res = await fetchGoodsWarehousesExport({
        columns: columnsSelectOrders,
        warehouses: selectedNames,

        wb_keys: user.wb_keys.map((item) => Number(item.id)),
        offset: (pagination?.current - 1) * pagination?.pageSize || null,
        plan_period: planeIncomes,
        limit: pagination?.pageSize,
        date_from: dayjs(date[0]).format(dateFormat),
        date_to: dayjs(date[1]).format(dateFormat),

        //sort
        ordering: ordering.order
          ? `${ordering.order === 'ascend' ? '' : '-'}${ordering.field}`
          : null,

        // filters
        category__in: currentFilters?.category,
        wb_key__in: currentFilters?.wb_key,
        brand__in: currentFilters?.brand,
        subject__in: currentFilters?.subject,
        article_1c__in: currentFilters?.article_1c,
        article_wb__in: currentFilters?.article_wb,
        barcode__in: currentFilters?.barcode,
        stock_fbo__range: currentFilters?.stock_fbo,
        stock_fbs__range: currentFilters?.stock_fbs
      });
      if (res.status === 200) {
        const url = window.URL.createObjectURL(new Blob([res.data]));
        const link = document.createElement('a');
        link.href = url;

        link.download = 'planirovanie.xlsx';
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

  const createIncomes = async () => {
    let incomes = JSON.parse(localStorage.getItem('incomes')) || [];
    const selectedNames = columnsWh
      .filter((el) => columnsSelectWh.some((item) => item === el.dataIndex))
      .map((elem) => elem.title);
    try {
      setLoading(true);
      const res = await fetchWarehousesCreateIncomes(
        incomes.filter(
          (item) => item.quantity && selectedNames.includes(item.warehouse_name)
        )
      );
      if (res.status === 201) {
        setShowModal(true);
        clearFact();
      } else {
        setError(true);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className={style.container}>
        <div className={style.top}>
          <div className={style.left}>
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
                onChange={(data) => dispatch(setPlaneDate(data))}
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

            <Surcharge />

            <div className={style.wrapper}>
              <span className={style.title}>
                Отгрузить на{' '}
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
                  value={planeIncomes}
                  onBlur={(e) => {
                    localStorage.setItem(
                      'planIncomes',
                      JSON.stringify(e.target.value)
                    );
                    dispatch(updatePlaneIncomes(e.target.value));
                  }}
                  onPressEnter={(e) => {
                    localStorage.setItem(
                      'planIncomes',
                      JSON.stringify(e.target.value)
                    );
                    dispatch(updatePlaneIncomes(e.target.value));
                  }}
                />
                дней
              </div>
            </div>
          </div>

          <div className={style.right}>
            <SelectFilters
              currentFilters={currentFilters}
              setCurrentFilters={setCurrentFilters}
            />
          </div>
        </div>
        <div className={style.bottom}>
          <div className={style.left}>
            <Select
              maxTagCount={0}
              loading={loadingFiltersPresets}
              allowClear
              showArrow
              showSearch={false}
              value={selectedPresets?.id}
              placeholder="По умолчанию"
              style={{
                width: 180
              }}
              onChange={(value) => {
                const saved = filtersPresets.find((item) => item.id === value);
                dispatch(setSelectedPresets(saved));
                dispatch(
                  setColumnsSelectOrders(
                    Object.values(saved.raw_jsonb.columnsOrders)
                  )
                );
                dispatch(
                  setColumnsSelectWh(Object.values(saved.raw_jsonb.columnsWh))
                );
              }}
              options={filtersPresets.map((item) => {
                return {
                  value: item.id,
                  label: item.name
                };
              })}
            />
            <Button
              onClick={() => {
                setOpenDrawer(true);
              }}
            >
              Настройки
            </Button>
            <CustomButton
              type="primary"
              color="green"
              text="Рассчитать"
              onClick={onClick}
            />
          </div>
          <div div className={style.centre}>
            <Search
              placeholder="Артикул/Баркод/WB ID"
              enterButton
              value={search}
              onChange={(e) => dispatch(setSearch(e.target.value))}
              onSearch={onClick}
            />
          </div>
          <div div className={style.right}>
            <Button
              type="primary"
              loading={loadingExport}
              onClick={exportWarehousesFile}
            >
              Экспорт
            </Button>
            <Button onClick={planeToFact}>{`План -> Факт`}</Button>
            <Button type="primary" onClick={createIncomes}>
              Создать отгрузку
            </Button>
            <Button onClick={clearFact}>Очистить факт</Button>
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
      <ModalSuccess
        show={showModal}
        setShow={setShowModal}
        title="Отгрузка успешно создана"
      />
      <ModalLeft
        title="Настройки"
        placement="left"
        open={openDrawer}
        onClose={() => {
          setOpenDrawer(false);
        }}
        filtersPresets={filtersPresets}
        clearFilters={clearFilters}
        onClick={onClick}
        columnsAll={columnsAll}
        columnsAll2={columnsAll2}
        loadingColumns
      />
    </>
  );
};

export default PlaneHeader;
