import { fetchGoods, fetchGoodsFilters } from '../../api';
import { useEffect, useMemo, useState } from 'react';
import { Table } from 'antd';
import ResizableTitle from '../ResizableTitle';
import { resize } from '../resize';
import { dateFormat, dateFormatReverse, names } from '../helpers';
import PageHeader from '../PageHeader/PageHeader';
import style from './DashBoard.module.scss';
import ModalSuccess from '../ModalSuccess/ModalSuccess';
import CustomLoading from '../CustomLoading/CustomLoading';
import dayjs from 'dayjs';
var isSameOrBefore = require('dayjs/plugin/isSameOrBefore');
dayjs.extend(isSameOrBefore);

const paginationSave = 'dashboardPagination';
const filtersSave = 'dashboardFilters';

const DashBoard = ({
  currentWbKey,
  setCurrentWbKey,
  wbKeys,
  date,
  setDate
}) => {
  const [loading, setLoading] = useState(false);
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
    JSON.parse(localStorage.getItem(paginationSave)) || {
      current: 1,
      pageSize: 50,
      showSizeChanger: true
    }
  );

  const arrDates = useMemo(() => {
    var now = date[0].clone(),
      dates = [];
    console.log(date);
    console.log(dayjs(now).isSameOrBefore(date[1]));

    // while (dayjs(now).isSameOrBefore(date[1])) {
    //   dates.push(now.format(dateFormat));
    //   now.add(1, 'days');
    // }
    return dates;
  }, [date]);

  const getListFilters = async () => {
    try {
      setLoadingFilters(true);
      const res = await fetchGoodsFilters({
        wb_keys: currentWbKey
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
        wb_keys: currentWbKey,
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
    currentWbKey,
    date,
    currentFilters,
    currentOrdering,
    pagination.current,
    pagination.pageSize
  ]);

  useEffect(() => {
    getListFilters();
  }, [currentWbKey]);

  useEffect(() => {
    setColumnsSelect(columns);
  }, [columns]);

  useEffect(() => {
    setColumns([
      {
        title: names.wb_key,
        dataIndex: 'wb_key',
        width: 110,
        sorter: true,
        filterSearch: true,
        filteredValue: currentFilters.wb_key,
        fixed: 'left',
        filters: filters?.wb_keys?.map((item) => {
          return { text: item, value: item };
        })
      },
      {
        title: names.category,
        dataIndex: 'category',
        sorter: true,
        filterSearch: true,
        filteredValue: currentFilters.category,
        width: 130,
        fixed: 'left',
        filters: filters?.categories?.map((item) => {
          return { text: item, value: item };
        })
      },
      {
        title: names.subject,
        dataIndex: 'subject',
        sorter: true,
        filterSearch: true,
        filteredValue: currentFilters.subject,
        width: 130,
        fixed: 'left',
        filters: filters?.subjects?.map((item) => {
          return { text: item, value: item };
        })
      },
      {
        title: names.brand,
        dataIndex: 'brand',
        width: 90,
        filteredValue: currentFilters.brand,
        sorter: true,
        filterSearch: true,
        fixed: 'left',
        filters: filters?.brands?.map((item) => {
          return { text: item, value: item };
        })
      },
      {
        title: names.sales,
        dataIndex: 'sales',
        width: 90,
        fixed: 'left',
        sorter: true
      },
      ...arrDates.map((day, i) => {
        return {
          key: i,
          title: dayjs(day).format(dateFormatReverse),
          dataIndex: dayjs(day).format(dateFormat),
          width: 80
        };
      })
    ]);
  }, [filters, arrDates, currentFilters]);

  return (
    <>
      <h1 className={style.title}>Статистика</h1>
      <PageHeader
        currentWbKey={currentWbKey}
        setCurrentWbKey={setCurrentWbKey}
        date={date}
        wbKeys={wbKeys}
        setDate={setDate}
        loadingColumns={loading || loadingFilters}
        columnsAll={columns}
        columnsSelect={columnsSelect}
        setColumnsSelect={setColumnsSelect}
      />

      <Table
        sortDirections={['descend', 'ascend']}
        loading={{
          spinning: loading || loadingFilters,
          indicator: <CustomLoading />
        }}
        size="small"
        scroll={{ x: 0 }}
        components={{
          header: {
            cell: ResizableTitle
          }
        }}
        pagination={pagination}
        sticky={{ offsetHeader: 100 }}
        columns={resize({
          columns: columnsSelect,
          setColumns: setColumnsSelect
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
};

export default DashBoard;
