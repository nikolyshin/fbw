import { Form, Input, Modal, Select } from 'antd';
import style from './CreateManager.module.scss';
import { useForm } from 'antd/lib/form/Form';

const { Option } = Select;

const CreateManager = ({ open, onCreate, onCancel, wbKeys }) => {
  const [form] = useForm();

  return (
    <Modal
      visible={open}
      title="Создание нового пользователя"
      okText="Создать"
      width={700}
      onCancel={onCancel}
      onOk={() => {
        form
          .validateFields()
          .then((values) => {
            form.resetFields();
            onCreate(values);
          })
          .catch((info) => {
            console.log('Validate Failed:', info);
          });
      }}
    >
      <Form form={form} name="form_in_modal">
        <div className={style.managerWrapper}>
          <div>
            <span className={style.label}>Логин</span>
            <Form.Item name={'username'}>
              <Input className="inputLogin" />
            </Form.Item>
          </div>
          <div>
            <span className={style.label}>Email</span>
            <Form.Item
              name={'email'}
              rules={[
                {
                  required: true,
                  message: 'Введите Email!'
                }
              ]}
            >
              <Input className="inputLogin" />
            </Form.Item>
          </div>
          <div>
            <span className={style.label}>Фамилия</span>
            <Form.Item
              name={'last_name'}
              rules={[
                {
                  required: true,
                  message: 'Введите фамилию!'
                }
              ]}
            >
              <Input className="inputLogin" />
            </Form.Item>
          </div>
          <div>
            <span className={style.label}>Имя</span>
            <Form.Item
              name={'first_name'}
              rules={[
                {
                  required: true,
                  message: 'Введите имя!'
                }
              ]}
            >
              <Input className="inputLogin" />
            </Form.Item>
          </div>
          <div>
            <span className={style.label}>Отчество</span>
            <Form.Item name={'middle_name'}>
              <Input className="inputLogin" />
            </Form.Item>
          </div>
          <div>
            <span className={style.label}>Доступные кабинеты</span>
            <Form.Item name={'wb_keys'}>
              <Select
                mode="multiple"
                maxTagCount={0}
                maxTagPlaceholder={(data) => {
                  return `Выбрано: ${data.length}`;
                }}
                showArrow
                showSearch={false}
                bordered={false}
                className="customSelect"
                // defaultValue={{ ...restField }}
                placeholder="Выберите из списка"
                style={{
                  width: 200
                }}
                // onChange={setCurrentWbKey}
              >
                {wbKeys?.wb_keys?.map((item) => (
                  <Option key={item.id} value={item.id}>
                    {item.name}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </div>
        </div>
      </Form>
    </Modal>
  );
};

export default CreateManager;
