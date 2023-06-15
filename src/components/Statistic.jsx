import { useEffect, useMemo, useState, memo } from 'react';
import { Table } from 'antd';
import {
  dateFormat,
  defaultPagination,
  names,
  sortDirections,
  tableHeight,
  titleStyle
} from './helpers';
import PageHeader from './PageHeader/PageHeader';
import ModalSuccess from './ModalSuccess/ModalSuccess';
import CustomLoading from './CustomLoading/CustomLoading';
import dayjs from 'dayjs';
import { resize } from './resize';
import ResizableTitle from './ResizableTitle';
import { fetchGoods, fetchGoodsFilters } from '../api';
import { useRef } from 'react';

const paginationSave = 'dashboardPagination';
const filtersSave = 'dashboardFilters';

const Statistic = memo(() => {
  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState([
    dayjs().subtract(1, 'days'),
    dayjs().subtract(1, 'days')
  ]);
  const [loadingFilters, setLoadingFilters] = useState(false);
  const [error, setError] = useState('');
  const [goods, setGoods] = useState([]);
  const [filters, setFilters] = useState(null);
  const [currentFilters, setCurrentFilters] = useState(
    JSON.parse(localStorage.getItem(filtersSave)) || []
  );
  const [currentOrdering, setCurrentOrdering] = useState(null);
  const [columns, setColumns] = useState([]);
  const [columnsSelect, setColumnsSelect] = useState([]);
  const [pagination, setPagination] = useState(
    JSON.parse(localStorage.getItem(paginationSave)) || defaultPagination
  );
  const needUpdateColumns = useRef(true);

  const arrDates = useMemo(() => {
    needUpdateColumns.current = true;
    let currentDate = date[0] || null;
    const endOfRange = date[1] || null;
    const ranges = [];
    while (currentDate.isBefore(endOfRange) || currentDate.isSame(endOfRange)) {
      ranges.push(currentDate.format());
      currentDate = currentDate.add(1, 'days');
    }
    return ranges;
  }, [date]);

  const getListFilters = async () => {
    try {
      setLoadingFilters(true);
      const res = await fetchGoodsFilters();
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

  const getList = async () => {
    try {
      setLoading(true);
      const res = await fetchGoods({
        date_from: dayjs(date[0]).format(dateFormat),
        date_to: dayjs(date[1]).format(dateFormat),
        ordering: currentOrdering,
        limit: pagination?.pageSize,
        offset: (pagination?.current - 1) * pagination?.pageSize || null,

        // filters
        category__in: currentFilters?.category,
        wb_key__in: currentFilters?.wb_key,
        brand__in: currentFilters?.brand,
        subject__in: currentFilters?.subject
      });
      if (res.status === 200) {
        const arr = [];
        res.data?.results.forEach((item) => {
          const obj = { ...item };
          item.days.forEach((el) => {
            obj[`${el.date}`] = el.sales;
          });
          arr.push(obj);
        });

        setGoods(arr);
        setPagination((prev) => {
          return {
            ...prev,
            current: pagination?.current,
            total: Math.ceil(res.data?.count),
            pageSize: pagination?.pageSize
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
    if (date) {
      getList();
    }
  }, [
    date,
    currentFilters,
    currentOrdering,
    pagination.current,
    pagination.pageSize
  ]);

  useEffect(() => {
    getListFilters();
  }, []);

  useEffect(() => {
    if (columns.length && needUpdateColumns.current) {
      setColumnsSelect(columns.map((item) => item.dataIndex));
      needUpdateColumns.current = false;
    }
  }, [columns]);

  useEffect(() => {
    setColumns([
      {
        title: names.wb_key,
        dataIndex: 'wb_key',
        key: 'wb_key',
        width: 130,
        sorter: true,
        filterSearch: true,
        filteredValue: currentFilters.wb_key || null,
        fixed: 'left',
        filters: filters?.wb_keys?.map((item) => {
          return { text: item, value: item };
        })
      },
      {
        title: names.category,
        dataIndex: 'category',
        key: 'category',
        sorter: true,
        filterSearch: true,
        filteredValue: currentFilters.category || null,
        width: 120,
        fixed: 'left',
        filters: filters?.categories?.map((item) => {
          return { text: item, value: item };
        })
      },
      {
        title: names.subject,
        dataIndex: 'subject',
        key: 'subject',
        sorter: true,
        filterSearch: true,
        filteredValue: currentFilters.subject || null,
        width: 145,
        fixed: 'left',
        filters: filters?.subjects?.map((item) => {
          return { text: item, value: item };
        })
      },
      {
        title: names.brand,
        dataIndex: 'brand',
        key: 'brand',
        width: 100,
        filteredValue: currentFilters.brand || null,
        sorter: true,
        filterSearch: true,
        fixed: 'left',
        filters: filters?.brands?.map((item) => {
          return { text: item, value: item };
        })
      },
      {
        title: 'Заказы',
        dataIndex: 'sales',
        key: 'sales',
        width: 90,
        fixed: 'left',
        sorter: true
      },
      ...arrDates.map((day) => {
        return {
          key: day,
          title: dayjs(day).format('DD-MM'),
          dataIndex: dayjs(day).format(dateFormat),
          width: 55
        };
      })
    ]);
  }, [filters, arrDates, currentFilters]);

  return (
    <>
      <h1 style={{ ...titleStyle }}>Статистика</h1>
      <PageHeader
        date={date}
        setDate={setDate}
        loadingColumns={loading || loadingFilters}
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
        size="small"
        scroll={{ x: 0, y: tableHeight }}
        components={{
          header: {
            cell: ResizableTitle
          }
        }}
        pagination={pagination}
        sticky={{ offsetHeader: 100 }}
        columns={resize({
          columns: columns.filter((item) =>
            columnsSelect.includes(item.dataIndex)
          ),
          setColumns: setColumns
        })}
        onChange={setCurrentData}
        dataSource={goods}
      />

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

export default Statistic;
