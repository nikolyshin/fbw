import { Select } from 'antd';

const SelectColumns = ({
  columnsAll,
  columnsSelect,
  setColumnsSelect,
  loading
}) => {
  return (
    <Select
      mode="multiple"
      maxTagCount={0}
      maxTagPlaceholder={(data) => `Выбрано: ${data.length}`}
      loading={loading}
      allowClear
      showArrow
      showSearch={false}
      value={columnsSelect}
      placeholder="Выбрать столбцы"
      style={{
        width: 180
      }}
      onChange={(value) => {
        if (value.includes('all')) {
          setColumnsSelect(columnsAll.map((item) => item.dataIndex));
        } else if (value.includes('none')) {
          setColumnsSelect([]);
        } else {
          setColumnsSelect(
            columnsAll
              .filter((item) => value.includes(item.dataIndex))
              .map((item) => item.dataIndex)
          );
        }
      }}
      options={[
        { value: 'all', label: 'Выбрать все' },
        { value: 'none', label: 'Снять все' },
        ...columnsAll.map((item) => {
          return { value: item.dataIndex, label: item.title };
        })
      ]}
    />
  );
};

export default SelectColumns;
