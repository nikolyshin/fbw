import { Select } from 'antd';
import React from 'react';
const { Option } = Select;

const SelectColumns = ({
  columnsAll,
  columnsSelect,
  setColumnsSelect,
  loading
}) => {
  return (
    <Select
      mode="multiple"
      className="customSelect"
      maxTagCount={0}
      maxTagPlaceholder={(data) => {
        return `Выбрано: ${data.length}`;
      }}
      loading={loading}
      allowClear
      showArrow
      showSearch={false}
      bordered={false}
      value={columnsSelect.map((item) => item.dataIndex)}
      placeholder="Выбрать столбцы"
      style={{
        fontSize: '13px',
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
    >
      <Option
        style={{
          fontSize: '13px'
        }}
        value="all"
      >
        Выбрать все
      </Option>
      <Option
        style={{
          fontSize: '13px'
        }}
        value="none"
      >
        Снять все
      </Option>

      {columnsAll.map((item) => (
        <Option
          style={{
            fontSize: '13px'
          }}
          key={item.dataIndex}
          value={item.dataIndex}
        >
          {item.title}
        </Option>
      ))}
    </Select>
  );
};

export default SelectColumns;
