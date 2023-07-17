import { Button, Drawer, Modal, Select } from 'antd';
import style from './ModalLeft.module.scss';
import CustomButton from '../../../CustomButton/CustomButton';
import Rest from '../Rest/Rest';
import SelectColumns from '../../../SelectColumns';
import { useState } from 'react';
import Input from 'rc-input';
import { fetchSetFiltersPresets } from '../../../../api';
import { useDispatch, useSelector } from 'react-redux';
import {
  setColumnsSelectOrders,
  setColumnsSelectWh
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
  loadingColumns
}) => {
  const { columnsSelectWh, columnsSelectOrders } = useSelector(
    (store) => store.plane
  );
  const dispatch = useDispatch();
  const { user } = useSelector((store) => store.user);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [inputValue, setInputValue] = useState('');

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

  return (
    <>
      <Drawer
        title={title}
        placement={placement}
        onClose={onClose}
        open={open}
        key="drawerLeft"
      >
        <Select
          maxTagCount={0}
          // maxTagPlaceholder={(data) => `${item.title}: ${data.length}`}
          // loading={loading}
          allowClear
          showArrow
          showSearch={false}
          // value={item}
          placeholder="Сохранённые фильтры"
          style={{
            width: 180
          }}
          onChange={(value) => {}}
          options={[
            { value: 'all', label: 'Выбрать все' },
            { value: 'none', label: 'Снять все' }
            // ...item?.filters
          ]}
        />
        <div className={style.columnsSelectWrapper}>
          <div className={style.wrapper}>
            <span className={style.title}>Столбцы:</span>
            <SelectColumns
              loading={loadingColumns}
              columnsAll={columnsAll}
              columnsSelect={columnsSelectOrders}
              setColumnsSelect={(data) => {
                dispatch(setColumnsSelectOrders(data));
              }}
            />
          </div>
          <div className={style.wrapper}>
            {columnsAll2 && (
              <>
                <span className={style.title}>Склады:</span>
                <SelectColumns
                  loading={loadingColumns}
                  columnsAll={columnsAll2}
                  columnsSelect={columnsSelectWh}
                  setColumnsSelect={(data) => {
                    dispatch(setColumnsSelectWh(data));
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
            onClick={onClick}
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
