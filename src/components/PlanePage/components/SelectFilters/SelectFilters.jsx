import dayjs from 'dayjs';
import { Button, Select } from 'antd';
import { useState } from 'react';
import style from './SelectFilters.module.scss';
import { useEffect } from 'react';
import { fetchOrdersFilters } from '../../../../api';
import { dateFormat, names } from '../../../helpers';
import { useMemo } from 'react';
import { useSelector } from 'react-redux';

const SelectFilters = ({ currentFilters, setCurrentFilters }) => {
  const { date } = useSelector((store) => store.plane);
  const [error, setError] = useState('');
  const [loadingFilters, setLoadingFilters] = useState(false);
  const [filters, setFilters] = useState(null);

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

  useEffect(() => {
    getFilters();
  }, []);

  const filtersList = useMemo(() => {
    return [
      {
        title: names.wb_key,
        value: 'wb_key',
        filters:
          filters?.wb_key_names?.map((item) => {
            return { text: item, value: item };
          }) || []
      },
      {
        title: names.category,
        dataIndex: 'category',
        filters:
          filters?.categories?.map((item) => {
            return { text: item, value: item };
          }) || []
      },
      {
        title: names.subject,
        dataIndex: 'subject',
        filters:
          filters?.subjects?.map((item) => {
            return { text: item, value: item };
          }) || []
      },
      {
        title: names.brand,
        dataIndex: 'brand',
        filters:
          filters?.brands?.map((item) => {
            return { text: item, value: item };
          }) || []
      }
    ];
  }, [filters]);

  return (
    <>
      <div className={style.wrapper}>
        <Button
          onClick={() => {
            setCurrentFilters([]);
            localStorage.removeItem('statsFilters');
          }}
        >
          Сбросить фильтры
        </Button>
        <div className={style.filtersWrapper}>
          {filtersList.map((item) => (
            <>
              <Select
                mode="multiple"
                maxTagCount={0}
                maxTagPlaceholder={(data) => `${item.title}: ${data.length}`}
                // loading={loading}
                allowClear
                showArrow
                showSearch={false}
                value={currentFilters[item.dataIndex]}
                placeholder={item.title}
                style={{
                  width: 180
                }}
                onChange={(value) => {
                  if (value.includes('all')) {
                    setCurrentFilters((prev) => {
                      return {
                        ...prev,
                        [item.dataIndex]: item?.filters?.map((el) => el.value)
                      };
                    });
                  } else if (value.includes('none')) {
                    setCurrentFilters([]);
                  } else {
                    setCurrentFilters((prev) => {
                      return { ...prev, [item.dataIndex]: value };
                    });
                  }
                }}
                options={[
                  { value: 'all', label: 'Выбрать все' },
                  { value: 'none', label: 'Снять все' },
                  ...item?.filters
                ]}
              />
            </>
          ))}
        </div>
      </div>
    </>
  );
};

export default SelectFilters;
