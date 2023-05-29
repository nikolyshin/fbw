import { Alert, Form, InputNumber, Modal } from 'antd';
import { useState } from 'react';
import { useForm } from 'antd/lib/form/Form';
import { fetchSetCompaniesLimits } from '../../../../api';
import style from './ModalLimits.module.scss';
import { limits } from '../../../helpers';

const ModalLimits = ({ open, setOpen, setCompanies, companies }) => {
  const [form] = useForm();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const sendCompanies = async (data) => {
    try {
      setLoading(true);
      const res = await fetchSetCompaniesLimits(data);
      if (res.status === 200) {
        setCompanies((prev) => {
          return { ...prev, ...res.data };
        });
        setOpen(false);
      } else {
        setError(res?.detail);
      }
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      title="Лимиты остатков на складе"
      okText="Сохранить"
      loading={loading}
      width={900}
      onCancel={() => setOpen(false)}
      onOk={() => {
        form
          .validateFields()
          .then((values) => {
            sendCompanies(values);
          })
          .catch((info) => {
            console.log('Validate Failed:', info);
          });
      }}
    >
      <div className={style.wrapper}>
        <img className={style.image} src="/limits.png" alt="limits" />
        <div>
          <div className={style.infoBlock}>
            <div className={style.attention}>i</div>
            Чтобы не пропустить когда товар закончится, вы можете задать лимиты
            для остатков на складе. Каждому лимиту соответствует свой цвет. Если
            значение в этих ячейках в таблице больше этого значения, то ячейка
            «кол-во» окрасится в заданный цвет.
          </div>
          <div className={style.blockForChange}>
            <p className={style.title}>Изменить лимиты:</p>
            <Form form={form} autoComplete="off" className={style.list}>
              {limits.map((item) => (
                <div key={item} className={style.element}>
                  <Form.Item
                    name={`${item}`}
                    rules={[
                      {
                        required: true,
                        message: 'Введите значение!'
                      }
                    ]}
                    initialValue={companies[item]}
                  >
                    <InputNumber
                      controls={false}
                      min={0}
                      style={{ width: '70px' }}
                      bordered={false}
                    />
                  </Form.Item>
                  <div
                    className={style.color}
                    style={{ backgroundColor: companies[`${item}_color`] }}
                  />
                </div>
              ))}
            </Form>
          </div>
        </div>
      </div>

      {!!error && <Alert closable message={error} type="error" />}
    </Modal>
  );
};

export default ModalLimits;
