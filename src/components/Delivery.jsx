import {
  fetchDeleteGoodsIncomes,
  fetchGetGoodsIncomes,
  fetchGoodsIncomes,
  fetchGoodsIncomesFilters,
  fetchSetStatus
} from '../api';
import { useEffect, useRef, useState, memo } from 'react';
import { Table, Select, DatePicker, InputNumber, Popconfirm } from 'antd';
import FilterRangeDate from './FilterRangeDate';
import {
  dateFormat,
  dateFormatReverse,
  defaultPagination,
  names,
  sortDirections,
  tableHeight,
  titleStyle
} from './helpers';
import ModalDeliveryDetail from './ModalDeliveryDetail/ModalDeliveryDetail';
import ResizableTitle from './ResizableTitle';
import { resize } from './resize';
import PageHeader from './PageHeader/PageHeader';
import ModalSuccess from './ModalSuccess/ModalSuccess';
import CustomLoading from './CustomLoading/CustomLoading';
import dayjs from 'dayjs';

const paginationSave = 'deliveryPagination';
const filtersSave = 'deliveryFilters';

const Delivery = memo(() => {
  const [loading, setLoading] = useState(false);
  const [loadingFilters, setLoadingFilters] = useState(false);
  const currentRow = useRef(null);
  const [error, setError] = useState('');
  const [openModalDetail, setOpenModalDetail] = useState(false);
  const [goods, setGoods] = useState([]);
  const [detail, setDetail] = useState([]);
  const [columns, setColumns] = useState([]);
  const [columnsSelect, setColumnsSelect] = useState([]);
  const [filters, setFilters] = useState(null);
  const [currentFilters, setCurrentFilters] = useState(
    JSON.parse(localStorage.getItem(filtersSave)) || []
  );
  const [currentOrdering, setCurrentOrdering] = useState(null);
  const [pagination, setPagination] = useState(
    JSON.parse(localStorage.getItem(paginationSave)) || defaultPagination
  );
  const firstRenderColumns = useRef(true);

  const getDetail = async ({ id, openModal = false }) => {
    try {
      setLoading(true);
      const res = await fetchGetGoodsIncomes(id);
      if (res.status === 200) {
        setDetail(res.data?.incomes);
        if (openModal) {
          setOpenModalDetail(true);
        }
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  const changeDetail = async ({
    id,
    income_id,
    status,
    plan_date,
    quantity,
    productId
  }) => {
    try {
      setLoading(true);
      const res = await fetchSetStatus(id || currentRow.current.id, {
        income_id,
        status,
        plan_date,
        ...(quantity && { incomes: [{ id: productId, quantity }] })
      });
      if (res.status === 200) {
        setGoods((prev) => {
          return prev.map((item) =>
            item.id === res.data?.id ? res.data : item
          );
        });
        setDetail(res.data.incomes);
      } else {
        setError(...Object.values(res.data));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const getGoodsListFilters = async () => {
    try {
      setLoadingFilters(true);
      const res = await fetchGoodsIncomesFilters();
      if (res.status === 200) {
        setFilters(res.data);
      } else {
        setError(...Object.values(res.data));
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
      const res = await fetchGoodsIncomes({
        limit: pagination?.pageSize,
        //sort
        ordering: currentOrdering,

        //filters
        warehouse_name__in: currentFilters?.warehouse_name,
        status__in: currentFilters?.status,

        //filters range
        date_from: currentFilters?.date
          ? dayjs(currentFilters?.date[0]).format(dateFormat)
          : null,
        date_to: currentFilters?.date
          ? dayjs(currentFilters?.date[1]).format(dateFormat)
          : null,
        offset: (pagination?.current - 1) * pagination?.pageSize || null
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

  const incomeDelete = async (key) => {
    try {
      setLoading(true);
      const res = await fetchDeleteGoodsIncomes(key);
      if (res.status === 204) {
        setGoods((prevElement) =>
          prevElement.filter((item) => item.id !== key)
        );
      } else {
        setError(...Object.values(res.data));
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
        width: 100,
        dataIndex: 'wb_key_name',
        key: 'wb_key_name'
      },
      {
        title: names.date,
        width: 100,
        dataIndex: 'date',
        key: 'date',
        filteredValue: currentFilters.date || null,
        filterDropdown: (props) => (
          <FilterRangeDate
            {...props}
            min={filters?.date?.min_value}
            max={filters?.date?.max_value}
          />
        ),
        render: (date) => (
          <span>{date ? dayjs(date).format(dateFormatReverse) : null}</span>
        )
      },
      {
        title: names.warehouse_name,
        dataIndex: 'warehouse_name',
        key: 'warehouse_name',
        width: 90,
        filterSearch: true,
        filteredValue: currentFilters.warehouse_name || null,
        filters: filters?.warehouse_name?.map((item) => {
          return { text: item, value: item };
        })
      },
      {
        title: names.quantity,
        width: 70,
        dataIndex: 'quantity',
        key: 'quantity'
      },
      {
        title: names.date_close,
        width: 100,
        dataIndex: 'date_close',
        key: 'date_close',
        filteredValue: currentFilters.date_close || null,
        render: (date) => (
          <p>{date ? dayjs(date).format(dateFormatReverse) : null}</p>
        ),
        filterDropdown: (props) => (
          <FilterRangeDate
            {...props}
            min={filters?.date?.min_value}
            max={filters?.date?.max_value}
          />
        )
      },
      {
        title: names.income_id,
        width: 150,
        dataIndex: 'income_id',
        key: 'income_id',
        render: (_, record) => (
          <InputNumber
            key={record.id}
            size="small"
            style={{
              width: '100%'
            }}
            controls={false}
            placeholder={names.income_id}
            defaultValue={record.income_id}
            onPressEnter={(e) => {
              changeDetail({ id: record.id, income_id: e.target?.value });
            }}
            onBlur={(e) => {
              changeDetail({ id: record.id, income_id: e.target?.value });
            }}
          />
        )
      },
      {
        title: names.plan_date,
        dataIndex: 'plan_date',
        key: 'plan_date',
        width: 150,
        render: (_, record) => (
          <DatePicker
            key={record.id}
            size="small"
            style={{
              width: '100%'
            }}
            defaultValue={
              record.plan_date ? dayjs(record.plan_date, dateFormat) : null
            }
            format={dateFormatReverse}
            onChange={(value) => {
              changeDetail({
                id: record.id,
                plan_date: value ? dayjs(value).format(dateFormat) : null
              });
            }}
            placeholder="Выберите время"
          />
        )
      },
      {
        title: names.status,
        dataIndex: 'status',
        key: 'status',
        width: 220,
        filterSearch: true,
        filteredValue: currentFilters.status || null,
        filters: Object.entries(filters?.status || []).map((item) => {
          return { text: item[1], value: item[0] };
        }),
        render: (_, record) => (
          <Select
            key={record.id}
            defaultValue={record.status}
            placeholder="Выберите статус"
            size="small"
            style={{
              width: '100%'
            }}
            onChange={(value) => {
              changeDetail({ id: record.id, status: value });
            }}
            options={Object.entries(filters?.status || []).map((item, i) => {
              return {
                value: item[0],
                label: item[1]
              };
            })}
          />
        )
      },
      {
        title: names.actions,
        width: 50,
        dataIndex: 'actions',
        key: 'actions',
        render: (_, record) => (
          <Popconfirm
            title="Удалить поставку?"
            onConfirm={() => incomeDelete(record.id)}
          >
            <a>Удалить</a>
          </Popconfirm>
        )
      }
    ]);
  }, [filters, currentFilters]);

  return (
    <>
      <h1 style={{ ...titleStyle }}>Список поставок</h1>
      <PageHeader
        loadingColumns={loading}
        columnsAll={columns}
        columnsSelect={columnsSelect}
        setColumnsSelect={setColumnsSelect}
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
        components={{
          header: {
            cell: ResizableTitle
          }
        }}
        size="small"
        sticky={{ offsetHeader: 100 }}
        columns={resize({
          columns: columns.filter((item) =>
            columnsSelect.includes(item.dataIndex)
          ),
          setColumns: setColumns
        })}
        scroll={{ x: 0, y: tableHeight }}
        dataSource={goods}
        pagination={pagination}
        onChange={setCurrentData}
        onRow={(record) => {
          return {
            onDoubleClick: () => {
              currentRow.current = record;
              getDetail({ id: record.id, openModal: true });
            }
          };
        }}
      />

      {openModalDetail && (
        <ModalDeliveryDetail
          row={currentRow.current}
          data={detail}
          loading={loading}
          show={openModalDetail}
          changeDetail={changeDetail}
          setShow={setOpenModalDetail}
        />
      )}
      <ModalSuccess
        type="error"
        show={!!error}
        setShow={setError}
        title="Произошла ошибка"
        subtitle={error}
      />
    </>
  );
});

export default Delivery;
