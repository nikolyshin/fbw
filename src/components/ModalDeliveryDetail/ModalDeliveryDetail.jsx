import { Button, InputNumber, Modal, Table, Tooltip } from 'antd';
import { dateFormatReverse, names } from '../helpers';
import { utils, writeFileXLSX } from 'xlsx';
import dayjs from 'dayjs';
import CustomLoading from '../CustomLoading/CustomLoading';

const ModalDeliveryDetail = ({
  row,
  show,
  setShow,
  data,
  changeDetail,
  loading
}) => {
  const handleOk = () => {
    setShow(false);
  };

  const handleCancel = () => {
    setShow(false);
  };

  const columns = [
    {
      title: names.brand,
      width: 100,
      dataIndex: 'brand',
      key: 'brand'
    },
    {
      title: names.article,
      width: 200,
      dataIndex: 'article',
      key: 'article'
    },
    {
      title: names.item_name,
      width: 200,
      dataIndex: 'item_name',
      key: 'item_name'
    },
    {
      title: names.subject,
      width: 150,
      dataIndex: 'subject',
      key: 'subject',
      render: (text) => <Tooltip title={text}>{text}</Tooltip>
    },
    {
      title: names.quantity,
      dataIndex: 'quantity',
      key: 'quantity',
      width: 100,
      render: (_, record) => (
        <InputNumber
          controls={false}
          disabled={row?.income_id || row?.status !== 'Заказано у поставщика'}
          placeholder="Введите количество"
          defaultValue={record.quantity}
          onPressEnter={(e) => {
            if (e.target.value) {
              changeDetail({
                productId: record.id,
                quantity: e.target.value
              });
            }
          }}
          onBlur={(e) => {
            if (e.target.value) {
              changeDetail({
                productId: record.id,
                quantity: e.target.value
              });
            }
          }}
        />
      )
    }
  ];

  return (
    <>
      <Modal
        width={1000}
        title="Список поставок"
        footer={null}
        open={show}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <Table
          loading={{
            spinning: loading,
            indicator: <CustomLoading />
          }}
          size="small"
          bordered
          columns={columns}
          dataSource={data}
          pagination={false}
        />
        <div style={{ display: 'flex', gap: '16px' }}>
          <Button
            block
            style={{ marginTop: '30px' }}
            type="primary"
            htmlType="submit"
            onClick={() => {
              const filteredDetail = data.map((item) => {
                return {
                  barcode: item.barcode,
                  quantity: item.quantity,
                  article: item.article,
                  name: item.item_name
                };
              });
              const wb = utils.book_new();
              const ws = utils.json_to_sheet(filteredDetail, {
                origin: 'A2',
                skipHeader: true
              });
              utils.sheet_add_aoa(ws, [
                ['Баркод', 'Количество', 'Артикул', 'Товар']
              ]);
              utils.book_append_sheet(wb, ws);
              const name = `${row.wb_key_name}_${
                row.plan_date
                  ? dayjs(row.plan_date).format(dateFormatReverse) + '_'
                  : ''
              }${row.warehouse_name}.xlsx`;
              writeFileXLSX(wb, name);
            }}
          >
            Выгрузить для Поставщика
          </Button>
          <Button
            block
            style={{ marginTop: '30px' }}
            type="primary"
            htmlType="submit"
            onClick={() => {
              const filteredDetail = data.map((item) => {
                return {
                  barcode: item.barcode,
                  quantity: item.quantity
                  // article: item.article,
                  // name: item.item_name
                };
              });
              const wb = utils.book_new();
              const ws = utils.json_to_sheet(filteredDetail, {
                origin: 'A2',
                skipHeader: true
              });
              utils.sheet_add_aoa(ws, [['Баркод', 'Количество']]);
              utils.book_append_sheet(wb, ws);
              const name = `${row.wb_key_name}_${
                row.plan_date
                  ? dayjs(row.plan_date).format(dateFormatReverse) + '_'
                  : ''
              }${row.warehouse_name}.xlsx`;
              writeFileXLSX(wb, name);
            }}
          >
            Выгрузить для WB
          </Button>
        </div>
      </Modal>
    </>
  );
};

export default ModalDeliveryDetail;
