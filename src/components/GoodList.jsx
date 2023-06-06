import {
  fetchEditProduct,
  fetchGoodsList,
  fetchGoodsListFilters
} from '../api';
import { useEffect, useState, useRef, memo } from 'react';
import { Table } from 'antd';
import ResizableTitle from './ResizableTitle';
import { resize } from './resize';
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
  const [currentOrdering, setCurrentOrdering] = useState(null);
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
        price: data.price,
        multiplicity: data.multiplicity,
        discount: data.discount,
        discount_price: data.discount_price,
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
    let ordering;
    if (!!sorter) {
      ordering = sorter.order
        ? `${sorter.order === 'ascend' ? '' : '-'}${sorter.field}`
        : null;
    }
    setCurrentOrdering(ordering);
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
        ordering: currentOrdering,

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
        title: names.wb_key_name,
        dataIndex: 'wb_key_name',
        key: 'wb_key_name',
        filterSearch: true,
        filteredValue: currentFilters.wb_key_name || null,
        filters: filters?.wb_key_names?.map((item) => {
          return { text: item, value: item };
        }),
        sorter: true,
        width: 130
      },
      {
        title: names.category,
        dataIndex: 'category',
        key: 'category',
        filterSearch: true,
        filteredValue: currentFilters.category || null,
        filters: filters?.categories?.map((item) => {
          return { text: item, value: item };
        }),
        sorter: true,
        width: 120
      },
      {
        title: names.brand,
        dataIndex: 'brand',
        key: 'brand',
        filterSearch: true,
        filteredValue: currentFilters.brand || null,
        filters: filters?.brands?.map((item) => {
          return { text: item, value: item };
        }),
        sorter: true,
        width: 100
      },
      {
        title: names.name,
        dataIndex: 'name',
        key: 'name',
        width: 120
      },
      {
        title: names.subject,
        dataIndex: 'subject',
        key: 'subject',
        filterSearch: true,
        filteredValue: currentFilters.subject || null,
        filters: filters?.subjects?.map((item) => {
          return { text: item, value: item };
        }),
        sorter: true,
        width: 145
      },
      {
        title: names.article_1c,
        dataIndex: 'article_1c',
        key: 'article_1c',
        filterSearch: true,
        filteredValue: currentFilters.article_1c || null,
        filters: filters?.articles_1c?.map((item) => {
          return { text: item, value: item };
        }),
        sorter: true,
        width: 180
      },
      {
        title: names.article_wb,
        dataIndex: 'article_wb',
        key: 'article_wb',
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
        )
      },
      {
        title: names.barcode,
        dataIndex: 'barcode',
        key: 'barcode',
        filterSearch: true,
        filteredValue: currentFilters.barcode || null,
        filters: filters?.barcodes?.map((item) => {
          return { text: item, value: item };
        }),
        sorter: true,
        width: 120
      },
      {
        title: names.multiplicity,
        dataIndex: 'multiplicity',
        key: 'multiplicity',
        filteredValue: currentFilters.multiplicity || null,
        filterDropdown: (props) => (
          <FilterRange
            {...props}
            min={filters?.multiplicity?.min_value}
            max={filters?.multiplicity?.max_value}
          />
        ),
        sorter: true,
        width: 100
      },
      {
        title: names.stock_fbo,
        dataIndex: 'stock_fbo',
        key: 'stock_fbo',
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
        width: 85
      },
      {
        title: names.stock_fbs,
        dataIndex: 'stock_fbs',
        key: 'stock_fbs',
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
        width: 85
      },
      {
        title: names.discount_price,
        dataIndex: 'discount_price',
        key: 'discount_price',
        sorter: true,
        width: 160,
        filteredValue: currentFilters.discount_price || null,
        filterDropdown: (props) => (
          <FilterRange
            {...props}
            min={filters?.discount_price?.min_value}
            max={filters?.discount_price?.max_value}
          />
        )
      },
      {
        title: names.price,
        dataIndex: 'price',
        key: 'price',
        sorter: true,
        width: 160,
        filteredValue: currentFilters.price || null,
        filterDropdown: (props) => (
          <FilterRange
            {...props}
            min={filters?.price?.min_value}
            max={filters?.price?.max_value}
          />
        )
      },
      {
        title: names.discount,
        dataIndex: 'discount',
        key: 'discount',
        sorter: true,
        width: 110,
        filteredValue: currentFilters.discount || null,
        filterDropdown: (props) => (
          <FilterRange
            {...props}
            min={filters?.discount?.min_value}
            max={filters?.discount?.max_value}
          />
        )
      },
      {
        title: 'Группа приоритета',
        dataIndex: 'priority_group',
        key: 'priority_group',
        width: 100
      },
      {
        title: 'Новинка',
        dataIndex: 'new',
        key: 'new',
        width: 70,
        render: (text) => <p>{text ? 'Да' : 'Нет'}</p>
      },
      {
        title: 'Срок исполнения заказа поставщиком',
        dataIndex: 'order_execution_time',
        key: 'order_execution_time',
        width: 100
      },
      {
        title: 'Закупочная цена',
        dataIndex: 'purchase_price',
        key: 'purchase_price',
        width: 120
      },
      {
        title: 'Остаток на своем складе',
        dataIndex: 'self_stock',
        key: 'self_stock',
        width: 100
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
        components={{
          header: {
            cell: ResizableTitle
          }
        }}
        columns={resize({
          columns: columns.filter((item) =>
            columnsSelect.includes(item.dataIndex)
          ),
          setColumns: setColumns
        })}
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
                    name: Object.keys(item)[0],
                    value: Object.values(item)[0]
                  };
                }),
                data: Object.entries(record).map((item) => {
                  return (
                    !['characteristics', 'id', 'link', 'stock_color'].includes(
                      item[0]
                    ) && {
                      name: item[0],
                      value: item[1],
                      label: names[item[0]]
                    }
                  );
                })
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
