import {
  fetchGetCompaniesLimits,
  fetchGoodsWarehousesExport,
  fetchOrdersFilters,
  fetchWarehouses,
  fetchWarehousesCreateIncomes,
  fetchWarehousesOrders
} from '../../api';
import { useEffect, useState, memo } from 'react';
import { Table, InputNumber, Button, Tooltip, Image } from 'antd';
import dayjs from 'dayjs';
import style from './Plane.module.scss';
import {
  dateFormat,
  defaultPagination,
  names,
  sortDirections,
  tableHeight,
  titleStyle
} from '../helpers';
import FilterRange from '../FilterRange';
import PageHeader from '../PageHeader/PageHeader';
import ModalSuccess from '../ModalSuccess/ModalSuccess';
import CustomLoading from '../CustomLoading/CustomLoading';
import Rest from './components/Rest/Rest';
import { useRef } from 'react';

const paginationSave = 'statsPagination';
const filtersSave = 'statsFilters';

const Plane = memo(({ user }) => {
  const [date, setDate] = useState([
    dayjs().subtract(30, 'days'),
    dayjs().subtract(1, 'days')
  ]);
  const [showModal, setShowModal] = useState(false);
  const [planIncomes, setPlanIncomes] = useState(
    JSON.parse(localStorage.getItem('planIncomes')) || 14
  );
  const [surcharge, setSurcharge] = useState(null);
  const [currentFilters, setCurrentFilters] = useState(
    JSON.parse(localStorage.getItem(filtersSave)) || []
  );
  const [currentOrdering, setCurrentOrdering] = useState({
    field: 'orders',
    order: 'descend'
  });
  const [pagination, setPagination] = useState(
    JSON.parse(localStorage.getItem(paginationSave)) || defaultPagination
  );
  const [companies, setCompanies] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingExport, setLoadingExport] = useState(false);
  const [loadingWh, setLoadingWh] = useState(false);
  const [loadingFilters, setLoadingFilters] = useState(false);
  const [error, setError] = useState('');
  const [columnsOrders, setColumnsOrders] = useState([]);
  const [columnsWh, setColumnsWh] = useState([]);
  const [inputsValues, setInputsValues] = useState(
    JSON.parse(localStorage.getItem('incomes')) || []
  );
  const [dataSource, setDataSource] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [columnsSelectOrders, setColumnsSelectOrders] = useState([]);
  const [columnsSelectWh, setColumnsSelectWh] = useState([]);
  const [goods, setGoods] = useState([]);
  const [filters, setFilters] = useState(null);
  const firstRenderColumnsOrders = useRef(true);
  const firstRenderColumnsWh = useRef(true);

  const clearFact = () => {
    localStorage.removeItem('incomes');
    setInputsValues([]);
    setDataSource([]);
  };

  const handlerCreateIncomes = async ({ value, record, item }) => {
    let items = JSON.parse(localStorage.getItem('incomes')) || [];

    let index = items.findIndex(
      (element) =>
        element.item_id === record.id &&
        element.warehouse_name === item.name &&
        element.warehouse_id === item.id
    );
    if (index !== -1) {
      value ? (items[index].quantity = value) : items.splice(index, 1);
    } else {
      items.push({
        item_id: record.id,
        quantity: value,
        warehouse_id: item.id,
        warehouse_name: item.name
      });
    }

    localStorage.setItem('incomes', JSON.stringify(items));
    setInputsValues(items);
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

  const setCurrentData = async (pagination, filters, sorter) => {
    setCurrentOrdering(sorter);
    setCurrentFilters(filters);
    setPagination(pagination);
    localStorage.setItem(filtersSave, JSON.stringify(filters));
    localStorage.setItem(paginationSave, JSON.stringify(pagination));
  };

  const getOrders = async () => {
    try {
      setLoading(true);
      const res = await fetchWarehousesOrders({
        offset: (pagination?.current - 1) * pagination?.pageSize || null,
        plan_period: planIncomes,
        limit: pagination?.pageSize,
        date_from: dayjs(date[0]).format(dateFormat),
        date_to: dayjs(date[1]).format(dateFormat),

        //sort
        ordering: currentOrdering.order
          ? `${currentOrdering.order === 'ascend' ? '' : '-'}${
              currentOrdering.field
            }`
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
        setGoods(res.data?.results);
        setPagination((prev) => {
          return {
            ...prev,
            pageSize: pagination?.pageSize,
            current: pagination?.current,
            total: Math.ceil(res.data?.count)
          };
        });
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const getFilters = async () => {
    try {
      setLoadingFilters(true);
      const res = await fetchOrdersFilters({
        date_from: dayjs(date[0]).format(dateFormat),
        date_to: dayjs(date[1]).format(dateFormat)
      });
      if (res.status === 200) {
        setFilters(res.data);
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingFilters(false);
    }
  };

  const getWarehouses = async () => {
    try {
      setLoadingWh(true);
      const res = await fetchWarehouses({
        date_from: dayjs(date[0]).format(dateFormat),
        date_to: dayjs(date[1]).format(dateFormat)
      });
      if (res.status === 200) {
        setWarehouses(res.data);
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingWh(false);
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

  useEffect(() => {
    getCompanies();
  }, []);

  useEffect(() => {
    getOrders();
  }, [
    date,
    companies,
    planIncomes,
    surcharge,
    currentFilters,
    currentOrdering,
    pagination.current,
    pagination.pageSize
  ]);

  useEffect(() => {
    getFilters();
  }, []);

  useEffect(() => {
    getWarehouses();
  }, []);

  useEffect(() => {
    const arr = [];
    goods?.forEach((item) => {
      const obj = { ...item };
      const findedItem = inputsValues.filter(
        (inputValue) => inputValue.item_id === item.id
      );
      item.stocks.forEach((el) => {
        obj[`orders_${el.warehouse_name}`] = el.orders;
        obj[`sales_${el.warehouse_name}`] = el.sales;
        obj[`count_${el.warehouse_name}`] = el.quantity;
        obj[`days_${el.warehouse_name}`] = el.days;
        obj[`days_with_stock_${el.warehouse_name}`] = el.days_with_stock;
        obj[`percent_days_with_stocks_${el.warehouse_name}`] =
          Math.round(100 - el.percent_days_with_stocks) + '%';
        obj[`stock_color_${el.warehouse_name}`] = el.stock_color;
        obj[`plane_${el.warehouse_name}`] = el.incomes_plan;
        obj[`on_build_goods_${el.warehouse_name}`] = el.on_build_goods;
        obj[`on_road_goods_${el.warehouse_name}`] = el.on_road_goods;
      });
      findedItem.forEach((element) => {
        obj[`fact_${element.warehouse_name}`] = element.quantity || '';
      });

      arr.push(obj);
    });
    setDataSource(arr);
  }, [goods, inputsValues]);

  useEffect(() => {
    setColumnsOrders([
      {
        title: 'Фото',
        dataIndex: 'media_url',
        fixed: 'left',
        render: (media_url) => (
          <Image
            height={30}
            src={media_url}
            fallback="data:image/png;base64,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"
          />
        ),
        width: 60
      },
      {
        title: names.wb_key,
        dataIndex: 'wb_key',
        fixed: 'left',
        width: 130,
        sorter: true,
        filterSearch: true,
        filteredValue: currentFilters.wb_key || null,
        filters: filters?.wb_key_names?.map((item) => {
          return { text: item, value: item };
        }),
        sortOrder:
          currentOrdering.field === 'wb_key' ? currentOrdering.order : null
      },
      {
        title: names.category,
        dataIndex: 'category',
        fixed: 'left',
        sorter: true,
        width: 120,
        filterSearch: true,
        filteredValue: currentFilters.category || null,
        filters: filters?.categories?.map((item) => {
          return { text: item, value: item };
        }),
        render: (text) => <Tooltip title={text}>{text}</Tooltip>,
        sortOrder:
          currentOrdering.field === 'category' ? currentOrdering.order : null
      },
      {
        title: names.subject,
        dataIndex: 'subject',
        fixed: 'left',
        sorter: true,
        width: 145,
        filterSearch: true,
        filteredValue: currentFilters.subject || null,
        filters: filters?.subjects?.map((item) => {
          return { text: item, value: item };
        }),
        render: (text) => <Tooltip title={text}>{text}</Tooltip>,
        sortOrder:
          currentOrdering.field === 'subject' ? currentOrdering.order : null
      },
      {
        title: names.article_1c,
        dataIndex: 'article_1c',
        fixed: 'left',
        sorter: true,
        filterSearch: true,
        filteredValue: currentFilters.article_1c || null,
        filters: filters?.articles_1c?.map((item) => {
          return { text: item, value: item };
        }),
        width: 200,
        render: (text) => <Tooltip title={text}>{text}</Tooltip>,
        sortOrder:
          currentOrdering.field === 'article_1c' ? currentOrdering.order : null
      },
      {
        title: names.brand,
        dataIndex: 'brand',
        sorter: true,
        filterSearch: true,
        filteredValue: currentFilters.brand || null,
        filters: filters?.brands?.map((item) => {
          return { text: item, value: item };
        }),
        width: 150,
        sortOrder:
          currentOrdering.field === 'brand' ? currentOrdering.order : null
      },
      {
        title: names.barcode,
        filterSearch: true,
        sorter: true,
        filteredValue: currentFilters.barcode || null,
        filters: filters?.barcodes?.map((item) => {
          return { text: item, value: item };
        }),
        dataIndex: 'barcode',
        width: 150,
        sortOrder:
          currentOrdering.field === 'barcode' ? currentOrdering.order : null
      },

      {
        title: names.article_wb,
        dataIndex: 'article_wb',
        filterSearch: true,
        sorter: true,
        filteredValue: currentFilters.article_wb || null,
        filters: filters?.articles_wb?.map((item) => {
          return { text: item, value: item };
        }),
        width: 95,
        render: (text) => (
          <a
            href={`https://www.wildberries.ru/catalog/${text}/detail.aspx`}
            target="_blank"
            rel="noreferrer"
          >
            {text}
          </a>
        ),
        sortOrder:
          currentOrdering.field === 'article_wb' ? currentOrdering.order : null
      },
      {
        title: names.stock_fbo,
        dataIndex: 'stock_fbo',
        filteredValue: currentFilters.stock_fbo || null,
        filterDropdown: (props) => (
          <FilterRange
            {...props}
            min={filters?.stock_fbo?.min_value}
            max={filters?.stock_fbo?.max_value}
          />
        ),
        sorter: true,
        width: 85,
        sortOrder:
          currentOrdering.field === 'stock_fbo' ? currentOrdering.order : null
      },
      {
        title: names.stock_fbs,
        dataIndex: 'stock_fbs',
        filteredValue: currentFilters.stock_fbs || null,
        filterDropdown: (props) => (
          <FilterRange
            {...props}
            min={filters?.stock_fbs?.min_value}
            max={filters?.stock_fbs?.max_value}
          />
        ),
        sorter: true,
        width: 85,
        sortOrder:
          currentOrdering.field === 'stock_fbs' ? currentOrdering.order : null
      },
      {
        title: 'Свой остаток',
        dataIndex: 'self_stock',
        sorter: true,
        width: 100,
        sortOrder:
          currentOrdering.field === 'self_stock' ? currentOrdering.order : null
      },
      {
        title: names.orders,
        dataIndex: 'orders',
        sorter: true,
        width: 85,
        sortOrder:
          currentOrdering.field === 'orders' ? currentOrdering.order : null
      },
      {
        title: 'Выкупы',
        dataIndex: 'sales',
        sorter: true,
        width: 85,
        sortOrder:
          currentOrdering.field === 'sales' ? currentOrdering.order : null
      }
    ]);
  }, [filters, currentFilters]);

  useEffect(() => {
    setColumnsWh(
      warehouses.map((item) => {
        return {
          title: item.name,
          dataIndex: `warehouse_${item.name}`,
          children: [
            {
              title: 'Штук',
              dataIndex: `count_${item.name}`,
              width: 60,
              onCell: () => ({
                style: {
                  borderLeft: '2px solid #48566A'
                }
              })
            },
            {
              title: 'В днях',
              dataIndex: `days_${item.name}`,
              width: 60,
              onCell: (record) => ({
                style: {
                  background: record[`stock_color_${item.name}`]
                }
              })
            },
            // {
            //   title: 'Д/О',
            //   dataIndex: `days_with_stock_${item.name}`,
            //   width: 50
            // },
            {
              title: 'OOS',
              dataIndex: `percent_days_with_stocks_${item.name}`,
              width: 50
            },

            {
              title: 'Зак',
              dataIndex: `orders_${item.name}`,
              width: 50
            },
            // пока не надо
            // {
            //   title: 'Вык',
            //   dataIndex: `sales_${item.name}`,
            //   width: 50
            // },
            {
              title: 'План',
              dataIndex: `plane_${item.name}`,
              width: 50,
              onCell: () => ({
                style: { background: '#DAE2D7' }
              })
            },
            {
              title: 'Факт',
              dataIndex: `fact_${item.name}`,
              width: 50,
              className: 'inputColumn',
              onCell: () => ({
                style: { background: 'rgba(231, 237, 165, 0.37)' }
              }),
              render: (data, record) => (
                <InputNumber
                  key={record.id}
                  className={style.inputFact}
                  controls={false}
                  min={0}
                  defaultValue={data}
                  onChange={(value) => {
                    handlerCreateIncomes({ value, record, item });
                  }}
                />
              )
            },
            {
              title: 'Сборка',
              dataIndex: `on_build_goods_${item.name}`,
              width: 70,
              onCell: () => ({
                style: {
                  fontWeight: 'bold',
                  background: 'white'
                  // Дмитрий Воропаев, не знаю какой цвет поставить
                }
              })
            },
            {
              title: 'В пути',
              dataIndex: `on_road_goods_${item.name}`,
              width: 60,
              onCell: () => ({
                style: {
                  fontWeight: 'bold',
                  background: 'white'
                  // Дмитрий Воропаев, не знаю какой цвет поставить
                }
              })
            }
          ]
        };
      })
    );
  }, [warehouses]);

  useEffect(() => {
    if (columnsOrders.length && firstRenderColumnsOrders.current) {
      setColumnsSelectOrders(columnsOrders.map((item) => item.dataIndex));
      firstRenderColumnsOrders.current = false;
    }
  }, [columnsOrders]);

  useEffect(() => {
    if (columnsWh.length && firstRenderColumnsWh.current) {
      setColumnsSelectWh(columnsWh.map((item) => item.dataIndex));
      firstRenderColumnsWh.current = false;
    }
  }, [columnsWh]);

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
        plan_period: planIncomes,
        limit: pagination?.pageSize,
        date_from: dayjs(date[0]).format(dateFormat),
        date_to: dayjs(date[1]).format(dateFormat),

        //sort
        ordering: currentOrdering.order
          ? `${currentOrdering.order === 'ascend' ? '' : '-'}${
              currentOrdering.field
            }`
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

  return (
    <>
      <div className={style.titleWrapper}>
        <h1 style={{ ...titleStyle }}>Планирование</h1>
        <div className={style.right}>
          <Button
            type="primary"
            loading={loadingExport}
            onClick={() => {
              exportWarehousesFile();
            }}
          >
            Экспорт
          </Button>

          <Button type="primary" onClick={createIncomes}>
            Создать отгрузку
          </Button>
          <Rest companies={companies} setCompanies={setCompanies} />
        </div>
      </div>

      <PageHeader
        date={date}
        setDate={setDate}
        loadingColumns={loading || loadingFilters || loadingWh}
        columnsAll={columnsOrders}
        columnsSelect={columnsSelectOrders}
        setColumnsSelect={setColumnsSelectOrders}
        columnsAll2={columnsWh}
        columnsSelect2={columnsSelectWh}
        setColumnsSelect2={setColumnsSelectWh}
        planIncomes={planIncomes}
        surcharge={surcharge}
        setPlanIncomes={setPlanIncomes}
        setSurcharge={setSurcharge}
        clearFilters={() => {
          setCurrentFilters([]);
          localStorage.removeItem(filtersSave);
        }}
      />

      <Table
        loading={{
          spinning: loading || loadingFilters || loadingWh,
          indicator: <CustomLoading />
        }}
        sortDirections={sortDirections}
        size="small"
        scroll={{ x: 0, y: tableHeight }}
        sticky={{ offsetHeader: 0 }}
        pagination={pagination}
        onChange={setCurrentData}
        columns={[
          ...columnsOrders.filter((item) =>
            columnsSelectOrders.includes(item.dataIndex)
          ),
          ...columnsWh.filter((item) =>
            columnsSelectWh.includes(item.dataIndex)
          )
        ]}
        dataSource={dataSource}
      />
      <div className={style.footer}>
        <Button onClick={planeToFact}>{`План -> Факт`}</Button>
        <Button onClick={clearFact}>Очистить факт</Button>
        {/* <Switch defaultChecked onChange={onChange} /> */}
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
    </>
  );
});

export default Plane;
