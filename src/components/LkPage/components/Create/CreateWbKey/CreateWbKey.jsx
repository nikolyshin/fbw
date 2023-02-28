import { Form, Input, Modal } from 'antd';
import style from './CreateWbKey.module.scss';
import { useForm } from 'antd/lib/form/Form';

const CreateWbKey = ({ open, onCreate, onCancel }) => {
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
        <div className={style.contentWrapper}>
          <div>
            <span className={style.label}>Имя</span>
            <Form.Item
              name="name"
              rules={[
                {
                  required: true,
                  message: 'Введите Имя!'
                }
              ]}
            >
              <Input className="inputLogin" />
            </Form.Item>
          </div>
          <div>
            <span className={style.label}>API_KEY</span>
            <Form.Item
              name="api_key"
              rules={[
                {
                  required: true,
                  message: 'Введите API_KEY!'
                }
              ]}
            >
              <Input className="inputLogin" />
            </Form.Item>
          </div>

          <div>
            <span className={style.label}>STAT_KEY</span>
            <Form.Item
              name="stat_key"
              rules={[
                {
                  required: true,
                  message: 'Введите STAT_KEY!'
                }
              ]}
            >
              <Input className="inputLogin" />
            </Form.Item>
          </div>
        </div>
      </Form>
    </Modal>
  );
};

export default CreateWbKey;
