import { Button, Form, InputNumber, Popover } from 'antd';
import { useEffect, useState } from 'react';
import {
  fetchGetCompaniesLimits,
  fetchSetCompaniesLimits
} from '../../../../api';
import style from './Rest.module.scss';

const Rest = ({ setDate }) => {
  const limits = ['first', 'second', 'third', 'fourth', 'fifth'];
  const [error, setError] = useState(null);
  const [companies, setCompanies] = useState(null);
  const [loading, setLoading] = useState(false);

  const getCompanies = async () => {
    try {
      setLoading(true);
      const res = await fetchGetCompaniesLimits();
      if (res.status === 200) {
        setCompanies(res.data);
      } else {
        setError(res.data?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const sendCompanies = async (data) => {
    try {
      setLoading(true);
      const res = await fetchSetCompaniesLimits(data);
      if (res.status === 200) {
        setCompanies((prev) => {
          return { ...prev, ...res.data };
        });
      } else {
        setError(res?.detail);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  useEffect(() => {
    getCompanies();
  }, []);

  return (
    !!companies && (
      <div className={style.rest}>
        <span className={style.title}>Лимиты остатков</span>
        <div className={style.progressWrapper}>
          {limits.map((item, i) => (
            <Popover
              className={style.customPopover}
              key={i}
              title="Изменение лимита"
              content={
                <Form
                  className={style.boxLimits}
                  onFinish={(data) => {
                    sendCompanies({ [item]: data.input });
                  }}
                  onFinishFailed={onFinishFailed}
                >
                  <Form.Item
                    name="input"
                    rules={[
                      {
                        required: true,
                        message: 'Введите значение!'
                      }
                    ]}
                    initialValue={companies[item]}
                  >
                    <InputNumber min={0} />
                  </Form.Item>

                  <Form.Item>
                    <Button type="primary" htmlType="submit">
                      Ок
                    </Button>
                  </Form.Item>
                </Form>
              }
            >
              <div
                style={{ backgroundColor: companies[`${item}_color`] }}
                className={style.progress}
              >
                {companies[item]}
              </div>
            </Popover>
          ))}
        </div>
      </div>
    )
  );
};

export default Rest;
