import {
  fetchEditProduct,
  fetchGoodsList,
  fetchGoodsListFilters
} from '../api';
import { useEffect, useState, useRef, memo } from 'react';
import { Table, Image, Tooltip } from 'antd';
import FilterRange from './FilterRange';
import {
  defaultPagination,
  names,
  sortDirections,
  tableHeight,
  titleStyle
} from './helpers';
import PageHeader from './PageHeader/PageHeader';
import ModalSuccess from './ModalSuccess/ModalSuccess';
import ModalChangeProduct from './ModalChangeProduct/ModalChangeProduct';
import CustomLoading from './CustomLoading/CustomLoading';

const paginationSave = 'goodsPagination';
const filtersSave = 'goodsFilters';

const GoodList = memo(({ user }) => {
  const [loading, setLoading] = useState(false);
  const [loadingFilters, setLoadingFilters] = useState(false);
  const [loadingEdit, setLoadingEdit] = useState(false);
  const [errorEdit, setErrorEdit] = useState(null);
  const [error, setError] = useState('');
  const [goods, setGoods] = useState([]);
  const [filters, setFilters] = useState(null);
  const idRef = useRef(null);
  const [modalData, setModalData] = useState({
    data: [],
    visible: false
  });
  const [currentFilters, setCurrentFilters] = useState(
    JSON.parse(localStorage.getItem(filtersSave)) || []
  );
  const [currentOrdering, setCurrentOrdering] = useState({
    field: null,
    order: null
  });
  const [pagination, setPagination] = useState(
    JSON.parse(localStorage.getItem(paginationSave)) || defaultPagination
  );

  const [columns, setColumns] = useState([]);
  const [columnsSelect, setColumnsSelect] = useState([]);
  const firstRenderColumns = useRef(true);

  const onFinish = async (data) => {
    try {
      setLoadingEdit(true);
      const res = await fetchEditProduct(idRef.current, {
        self_stock: data.self_stock,
        purchase_price: data.purchase_price,
        order_execution_time: data.order_execution_time,
        price: data.price,
        multiplicity: data.multiplicity,
        discount: data.discount,
        discount_price: data.discount_price,
        priority_group: data.priority_group,
        characteristics: data.characteristics
      });
      if (res.status === 200) {
        setModalData((prev) => {
          return { ...prev, visible: false };
        });
        setGoods((prev) => {
          return prev.map((item) =>
            item.id === res.data?.id ? res.data : item
          );
        });
      } else {
        setErrorEdit(...Object.values(res.data));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingEdit(false);
    }
  };

  const getGoodsListFilters = async () => {
    try {
      setLoadingFilters(true);
      const res = await fetchGoodsListFilters();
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

  const setCurrentData = async (pagination, filters, sorter) => {
    setCurrentOrdering(sorter);
    setCurrentFilters(filters);
    setPagination(pagination);
    localStorage.setItem(filtersSave, JSON.stringify(filters));
    localStorage.setItem(paginationSave, JSON.stringify(pagination));
  };

  const getGoodsList = async () => {
    try {
      setLoading(true);
      const res = await fetchGoodsList({
        limit: pagination?.pageSize,
        offset: (pagination?.current - 1) * pagination?.pageSize || null,
        //sort
        ordering: currentOrdering.order
          ? `${currentOrdering.order === 'ascend' ? '' : '-'}${
              currentOrdering.field
            }`
          : null,

        //filters
        category__in: currentFilters?.category,
        brand__in: currentFilters?.brand,
        subject__in: currentFilters?.subject,
        article_wb__in: currentFilters?.article_wb,
        article_1c__in: currentFilters?.article_1c,
        barcode__in: currentFilters?.barcode,
        wb_key__in: currentFilters?.wb_key_name,

        //filters range
        discount__range: currentFilters?.discount,
        discount_price__range: currentFilters?.discount_price,
        price__range: currentFilters?.price,
        multiplicity__range: currentFilters?.multiplicity,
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

  useEffect(() => {
    getGoodsListFilters();
  }, []);

  useEffect(() => {
    getGoodsList();
  }, [
    currentFilters,
    currentOrdering,
    pagination.current,
    pagination.pageSize
  ]);

  useEffect(() => {
    if (columns.length && firstRenderColumns.current) {
      setColumnsSelect(columns.map((item) => item.dataIndex));
      firstRenderColumns.current = false;
    }
  }, [columns]);

  useEffect(() => {
    setColumns([
      {
        title: 'Фото',
        dataIndex: 'media_url',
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
        title: names.wb_key_name,
        dataIndex: 'wb_key_name',
        filterSearch: true,
        filteredValue: currentFilters.wb_key_name || null,
        filters: filters?.wb_key_names?.map((item) => {
          return { text: item, value: item };
        }),
        sorter: true,
        width: 130,
        sortOrder:
          currentOrdering.field === 'wb_key_name' ? currentOrdering.order : null
      },
      {
        title: names.category,
        dataIndex: 'category',
        filterSearch: true,
        filteredValue: currentFilters.category || null,
        filters: filters?.categories?.map((item) => {
          return { text: item, value: item };
        }),
        sorter: true,
        width: 120,
        render: (text) => <Tooltip title={text}>{text}</Tooltip>,
        sortOrder:
          currentOrdering.field === 'category' ? currentOrdering.order : null
      },
      {
        title: names.brand,
        dataIndex: 'brand',
        filterSearch: true,
        filteredValue: currentFilters.brand || null,
        filters: filters?.brands?.map((item) => {
          return { text: item, value: item };
        }),
        sorter: true,
        width: 100,
        sortOrder:
          currentOrdering.field === 'brand' ? currentOrdering.order : null
      },
      {
        title: names.name,
        dataIndex: 'name',
        width: 120,
        render: (text) => <Tooltip title={text}>{text}</Tooltip>
      },
      {
        title: names.subject,
        dataIndex: 'subject',
        filterSearch: true,
        filteredValue: currentFilters.subject || null,
        filters: filters?.subjects?.map((item) => {
          return { text: item, value: item };
        }),
        sorter: true,
        width: 145,
        render: (text) => <Tooltip title={text}>{text}</Tooltip>,
        sortOrder:
          currentOrdering.field === 'subject' ? currentOrdering.order : null
      },
      {
        title: names.article_1c,
        dataIndex: 'article_1c',
        filterSearch: true,
        filteredValue: currentFilters.article_1c || null,
        filters: filters?.articles_1c?.map((item) => {
          return { text: item, value: item };
        }),
        sorter: true,
        width: 180,
        render: (text) => <Tooltip title={text}>{text}</Tooltip>,
        sortOrder:
          currentOrdering.field === 'article_1c' ? currentOrdering.order : null
      },
      {
        title: names.article_wb,
        dataIndex: 'article_wb',
        filterSearch: true,
        filteredValue: currentFilters.article_wb || null,
        filters: filters?.articles_wb?.map((item) => {
          return { text: item, value: item };
        }),
        sorter: true,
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
        title: names.barcode,
        dataIndex: 'barcode',
        filterSearch: true,
        filteredValue: currentFilters.barcode || null,
        filters: filters?.barcodes?.map((item) => {
          return { text: item, value: item };
        }),
        sorter: true,
        width: 120,
        sortOrder:
          currentOrdering.field === 'barcode' ? currentOrdering.order : null
      },
      {
        title: names.multiplicity,
        dataIndex: 'multiplicity',
        filteredValue: currentFilters.multiplicity || null,
        filterDropdown: (props) => (
          <FilterRange
            {...props}
            min={filters?.multiplicity?.min_value}
            max={filters?.multiplicity?.max_value}
          />
        ),
        sorter: true,
        width: 120,
        sortOrder:
          currentOrdering.field === 'multiplicity'
            ? currentOrdering.order
            : null
      },
      {
        title: names.stock_fbo,
        dataIndex: 'stock_fbo',
        filterSearch: true,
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
        filterSearch: true,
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
        title: names.discount_price,
        dataIndex: 'discount_price',
        sorter: true,
        width: 160,
        filteredValue: currentFilters.discount_price || null,
        filterDropdown: (props) => (
          <FilterRange
            {...props}
            min={filters?.discount_price?.min_value}
            max={filters?.discount_price?.max_value}
          />
        ),
        sortOrder:
          currentOrdering.field === 'discount_price'
            ? currentOrdering.order
            : null
      },
      {
        title: names.price,
        dataIndex: 'price',
        sorter: true,
        width: 160,
        filteredValue: currentFilters.price || null,
        filterDropdown: (props) => (
          <FilterRange
            {...props}
            min={filters?.price?.min_value}
            max={filters?.price?.max_value}
          />
        ),
        sortOrder:
          currentOrdering.field === 'price' ? currentOrdering.order : null
      },
      {
        title: names.discount,
        dataIndex: 'discount',
        sorter: true,
        width: 110,
        filteredValue: currentFilters.discount || null,
        filterDropdown: (props) => (
          <FilterRange
            {...props}
            min={filters?.discount?.min_value}
            max={filters?.discount?.max_value}
          />
        ),
        sortOrder:
          currentOrdering.field === 'discount' ? currentOrdering.order : null
      },
      {
        title: 'Группа приоритета',
        dataIndex: 'priority_group',
        width: 100
      },
      {
        title: 'Новинка',
        dataIndex: 'new',
        width: 70,
        render: (text) => <p>{text ? 'Да' : 'Нет'}</p>
      },
      {
        title: 'Срок исполнения',
        dataIndex: 'order_execution_time',
        width: 100
      },
      {
        title: 'Закупочная цена',
        dataIndex: 'purchase_price',
        width: 120
      }
    ]);
  }, [filters, currentFilters]);

  return (
    <>
      <h1 style={{ ...titleStyle }}>Товары</h1>
      <PageHeader
        loadingColumns={loading || loadingFilters}
        columnsAll={columns}
        columnsSelect={columnsSelect}
        setColumnsSelect={setColumnsSelect}
        user={user}
        clearFilters={() => {
          setCurrentFilters([]);
          localStorage.removeItem(filtersSave);
        }}
      />

      <Table
        sortDirections={sortDirections}
        loading={{
          spinning: loading || loadingFilters,
          indicator: <CustomLoading />
        }}
        size="small"
        columns={columns.filter((item) =>
          columnsSelect.includes(item.dataIndex)
        )}
        scroll={{ x: 0, y: tableHeight }}
        dataSource={goods}
        sticky={{ offsetHeader: 100 }}
        pagination={pagination}
        onChange={setCurrentData}
        onRow={(record) => {
          return {
            onDoubleClick: () => {
              idRef.current = record.id;
              setModalData({
                visible: true,
                characteristics: record.characteristics.map((item) => {
                  return {
                    type:
                      Object.keys(item)[0] === 'Описание'
                        ? 'textArea'
                        : 'input',
                    name: Object.keys(item)[0],
                    value: Object.values(item)[0]
                  };
                }),
                data: [
                  {
                    type: 'input',
                    name: 'brand',
                    value: record.brand,
                    label: names.brand
                  },
                  {
                    type: 'input',
                    name: 'subject',
                    value: record.subject,
                    label: names.subject
                  },
                  {
                    type: 'input',
                    name: 'category',
                    value: record.category,
                    label: names.category
                  },
                  {
                    type: 'input',
                    name: 'article_wb',
                    value: record.article_wb,
                    label: names.article_wb
                  },
                  {
                    type: 'input',
                    name: 'article_1c',
                    value: record.article_1c,
                    label: names.article_1c
                  },
                  {
                    type: 'input',
                    name: 'barcode',
                    value: record.barcode,
                    label: names.barcode
                  },
                  {
                    type: 'input',
                    name: 'wb_key_name',
                    value: record.wb_key_name,
                    label: names.wb_key_name
                  },
                  {
                    type: 'input',
                    name: 'stock_fbo',
                    value: record.stock_fbo,
                    label: names.stock_fbo
                  },
                  {
                    type: 'input',
                    name: 'stock_fbs',
                    value: record.stock_fbs,
                    label: names.stock_fbs
                  },
                  {
                    type: 'input',
                    name: 'self_stock',
                    value: record.self_stock,
                    label: names.self_stock
                  },
                  {
                    type: 'input',
                    name: 'price',
                    value: record.price,
                    label: names.price
                  },
                  {
                    type: 'input',
                    name: 'discount',
                    value: record.discount,
                    label: names.discount
                  },
                  {
                    type: 'input',
                    name: 'discount_price',
                    value: record.discount_price,
                    label: names.discount_price
                  },
                  {
                    type: 'input',
                    name: 'purchase_price',
                    value: record.purchase_price,
                    label: names.purchase_price
                  },
                  {
                    type: 'select',
                    name: 'priority_group',
                    value: record.priority_group,
                    label: names.priority_group
                  },
                  {
                    type: 'input',
                    name: 'order_execution_time',
                    value: record.order_execution_time,
                    label: names.order_execution_time
                  },
                  {
                    type: 'input',
                    name: 'orders_count_abc',
                    value: record.orders_count_abc,
                    label: names.orders_count_abc
                  },
                  {
                    type: 'input',
                    name: 'marge_abc',
                    value: record.marge_abc,
                    label: names.marge_abc
                  },
                  {
                    type: 'input',
                    name: 'multiplicity',
                    value: record.multiplicity,
                    label: names.multiplicity
                  },
                  {
                    type: 'input',
                    name: 'new',
                    value: record.new ? 'Да' : 'Нет',
                    label: names.new
                  },
                  {
                    type: 'img',
                    name: 'media_url',
                    value: record.media_url,
                    label: 'Изображение'
                  }
                ]
              });
            }
          };
        }}
      />

      <ModalSuccess
        type="error"
        show={!!error}
        setShow={setError}
        title="Произошла ошибка"
        subtitle={error}
      />
      {modalData.visible && (
        <ModalChangeProduct
          id={idRef.current}
          visible={modalData.visible}
          loading={loadingEdit}
          error={errorEdit}
          characteristics={modalData.characteristics}
          fields={modalData.data}
          onFinish={onFinish}
          onCancel={() => {
            setModalData((prev) => {
              return { ...prev, visible: false };
            });
          }}
        />
      )}
    </>
  );
});

export default GoodList;
