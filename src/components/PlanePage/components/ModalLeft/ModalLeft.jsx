import { Button, Drawer, Modal, Select } from 'antd';
import style from './ModalLeft.module.scss';
import CustomButton from '../../../CustomButton/CustomButton';
import Rest from '../Rest/Rest';
import SelectColumns from '../../../SelectColumns';
import { useEffect, useRef, useState } from 'react';
import Input from 'rc-input';
import {
  fetchSetFiltersPresets,
  fetchUpdateFiltersPresets
} from '../../../../api';
import { useDispatch, useSelector } from 'react-redux';
import {
  setColumnsSelectOrders,
  setColumnsSelectWh,
  setSelectedPresets
} from '../../../../app/slices/planeReducer';

const ModalLeft = ({
  open,
  title = 'Настройки',
  placement = 'left',
  onClose,
  clearFilters,
  onClick,
  columnsAll,
  columnsAll2,
  loadingColumns,
  filtersPresets
}) => {
  const { selectedPresets, columnsSelectWh, columnsSelectOrders } = useSelector(
    (store) => store.plane
  );

  const dispatch = useDispatch();
  const { user } = useSelector((store) => store.user);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const selected = useRef(selectedPresets);
  const [templateColumnsOrders, setTemplateColumnsOrders] =
    useState(columnsAll);
  const [templateColumnsWh, setTemplateColumnsWh] = useState(columnsAll2);
  const [error, setError] = useState(false);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    setTemplateColumnsWh(columnsAll2);
  }, [columnsAll2]);

  const setFiltersPresets = async () => {
    try {
      setLoading(true);
      const res = await fetchSetFiltersPresets({
        raw_jsonb: {
          columnsOrders: {
            ...columnsSelectOrders
          },
          columnsWh: {
            ...columnsSelectWh
          }
        },
        manual: true,
        name: inputValue,
        user: user.id
      });
      if (res.status === 200) {
        // setFiltersPresets(res.data.results);
      } else {
        setError(...Object.values(res.data));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const updateFiltersPresets = async () => {
    try {
      setLoading(true);
      const res = await fetchUpdateFiltersPresets({
        id: selected.current.id,
        data: {
          raw_jsonb: {
            columnsOrders: {
              ...columnsSelectOrders
            },
            columnsWh: {
              ...columnsSelectWh
            }
          },
          manual: true,
          name: selectedPresets?.name,
          user: user.id
        }
      });
      if (res.status === 200) {
        // setFiltersPresets(res.data.results);
      } else {
        setError(...Object.values(res.data));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Drawer
        title={title}
        placement={placement}
        onClose={onClose}
        open={open}
        size="large"
        key="drawerLeft"
      >
        <Select
          maxTagCount={0}
          // maxTagPlaceholder={(data) => `${item.title}: ${data.length}`}
          // loading={loading}
          allowClear
          showArrow
          showSearch={false}
          value={selectedPresets?.id}
          placeholder="Сохранённые фильтры"
          style={{
            width: 180
          }}
          onChange={(value) => {
            const saved = filtersPresets.find((item) => item.id === value);
            selected.current = saved;
            setTemplateColumnsOrders(
              Object.values(saved.raw_jsonb.columnsOrders)
            );
            setTemplateColumnsWh(Object.values(saved.raw_jsonb.columnsWh));
          }}
          options={filtersPresets.map((item) => {
            return {
              value: item.id,
              label: item.name
            };
          })}
        />
        <div className={style.columnsSelectWrapper}>
          <div className={style.wrapper}>
            <span className={style.title}>Столбцы:</span>
            <SelectColumns
              // loading={loadingColumns}
              columnsAll={columnsAll}
              columnsSelect={templateColumnsOrders}
              setColumnsSelect={(data) => {
                setTemplateColumnsOrders(data);
              }}
            />
          </div>
          <div className={style.wrapper}>
            {columnsAll2 && (
              <>
                <span className={style.title}>Склады:</span>
                <SelectColumns
                  // loading={loadingColumns}
                  columnsAll={columnsAll2}
                  columnsSelect={templateColumnsWh}
                  setColumnsSelect={(data) => {
                    setTemplateColumnsWh(data);
                  }}
                />
              </>
            )}
          </div>
        </div>
        <Rest />
        <div className={style.footer}>
          <CustomButton
            type="primary"
            color="green"
            text="Применить"
            onClick={() => {
              dispatch(setSelectedPresets(selected.current));
              dispatch(setColumnsSelectOrders(templateColumnsOrders));
              dispatch(setColumnsSelectWh(templateColumnsWh));
              updateFiltersPresets();
              onClose();
            }}
          />
          <Button
            onClick={() => {
              setShowModal(true);
            }}
          >
            Сохранить фильтр
          </Button>
          <Button onClick={clearFilters}>Сбросить всё</Button>
        </div>
        <Modal
          loading={loading}
          title="Название фильтра"
          open={showModal}
          onOk={() => {
            setFiltersPresets();
            setShowModal(false);
          }}
          onCancel={() => {
            setShowModal(false);
          }}
        >
          <Input
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
            }}
            className="inputLogin"
          />
        </Modal>
      </Drawer>
    </>
  );
};

export default ModalLeft;
