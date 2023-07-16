import { Alert, Form, Input, Modal, Select, Spin } from 'antd';
import style from './CreateManager.module.scss';
import { useForm } from 'antd/lib/form/Form';
import { useState } from 'react';
import { fetchCreateCompaniesUsers } from '../../../../../api';
import CustomLoading from '../../../../CustomLoading';
import { addToUsersList } from '../../../../../app/slices/usersListReducer';
import { useDispatch } from 'react-redux';

const CreateManager = ({ open, onCancel, companiesWbKeys, user }) => {
  const dispatch = useDispatch();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form] = useForm();

  const onCreate = async (data) => {
    try {
      setLoading(true);
      const res = await fetchCreateCompaniesUsers({
        company_id: user.company?.id,
        data
      });
      if (res.status === 201) {
        dispatch(addToUsersList(res.data));
        form.resetFields();
        onCancel();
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
    <Modal
      open={open}
      title="Добавить менеджера"
      okText="Добавить"
      width={700}
      onCancel={onCancel}
      onOk={() => {
        form
          .validateFields()
          .then((values) => {
            onCreate(values);
          })
          .catch((info) => {
            console.log('Validate Failed:', info);
          });
      }}
    >
      <Spin indicator={<CustomLoading />} spinning={loading}>
        <Form form={form} name="form_in_modal">
          <div className={style.managerWrapper}>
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
              <span className={style.label}>Telegram/Whatsapp</span>
              <Form.Item name={'social_name'}>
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
                  placeholder="Выберите из списка"
                  style={{
                    width: 200
                  }}
                  options={companiesWbKeys?.map((item) => {
                    return { value: item.id, label: item.name };
                  })}
                />
              </Form.Item>
            </div>
          </div>
        </Form>
        {!!error && (
          <Alert
            className={style.alert}
            closable
            message={error}
            type="error"
          />
        )}
      </Spin>
    </Modal>
  );
};

export default CreateManager;
