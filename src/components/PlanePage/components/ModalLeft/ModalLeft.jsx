import { Button, Drawer, Select } from 'antd';
import style from './ModalLeft.module.scss';
import CustomButton from '../../../CustomButton/CustomButton';
import Rest from '../Rest/Rest';
import SelectColumns from '../../../SelectColumns';

const ModalLeft = ({
  open,
  title = 'Настройки',
  placement = 'left',
  onClose,
  clearFilters,
  onClick,
  companies,
  setCompanies,
  columnsAll,
  columnsAll2,
  columnsSelect,
  columnsSelect2,
  setColumnsSelect,
  setColumnsSelect2,
  loadingColumns
}) => {
  return (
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
            columnsSelect={columnsSelect}
            setColumnsSelect={setColumnsSelect}
          />
        </div>
        <div className={style.wrapper}>
          {columnsAll2 && (
            <>
              <span className={style.title}>Склады:</span>
              <SelectColumns
                loading={loadingColumns}
                columnsAll={columnsAll2}
                columnsSelect={columnsSelect2}
                setColumnsSelect={setColumnsSelect2}
              />
            </>
          )}
        </div>
      </div>
      <Rest companies={companies} setCompanies={setCompanies} />
      <div className={style.footer}>
        <CustomButton
          type="primary"
          color="green"
          text="Применить"
          onClick={onClick}
        />
        <Button onClick={onClose}>Сохранить фильтр</Button>
        <Button onClick={clearFilters}>Сбросить всё</Button>
      </div>
    </Drawer>
  );
};

export default ModalLeft;
