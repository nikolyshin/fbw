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
      maxTagPlaceholder={(data) => {
        return `Выбрано: ${data.length}`;
      }}
      loading={loading}
      allowClear
      showArrow
      showSearch={false}
      value={columnsSelect.map((item) => item.dataIndex)}
      placeholder="Выбрать столбцы"
      style={{
        width: 180
      }}
      onChange={(value) => {
        if (value.includes('all')) {
          setColumnsSelect(columnsAll);
        } else if (value.includes('none')) {
          setColumnsSelect([]);
        } else {
          let items = columnsAll.filter((item) =>
            value.includes(item.dataIndex)
          );

          setColumnsSelect(items);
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
