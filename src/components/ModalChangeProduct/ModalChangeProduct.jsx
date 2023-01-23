import { Alert, Button, Form, Input, Modal, Space, Spin } from 'antd';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { fetchGoodsBackup } from '../../api';
import { names } from '../helpers';
import style from './ModalChangeProduct.module.scss';
import cn from 'classnames';
import CustomLoading from '../CustomLoading';

const { TextArea } = Input;

const ModalChangeProduct = ({
  id,
  loading,
  error,
  visible,
  onCancel,
  onFinish,
  fields,
  characteristics
}) => {
  const [draft, setDraft] = useState([]);
  const [currentDraft, setCurrentDraft] = useState([]);
  const [step, setStep] = useState(0);

  useEffect(() => {});

  const formItems = (array = [], step) => {
    return (
      <div className={style.contentWrapper}>
        {array.map(
          (item, i) =>
            item &&
            !['characteristics', 'id', 'link', 'stock_color'].includes(
              item[0]
            ) && (
              <div
                style={{
                  'grid-column-start': [
                    'brand',
                    'subject',
                    'category',
                    'name',
                    'Описание'
                  ].includes(item.name)
                    ? 'span 12'
                    : 'span 4'
                }}
                key={i}
              >
                <span className={style.label}>
                  {step === 0
                    ? names[item.name] || item.name
                    : names[item[0]] || item[0]}
                </span>
                <Form.Item name={step === 0 ? item.name : item[0]}>
                  {(item.name || item[0]) !== 'Описание' ? (
                    <Input
                      className={'inputLogin'}
                      disabled={
                        ![
                          'Описание',
                          'Наименование',
                          'price',
                          'discount_price',
                          'multiplicity',
                          'discount'
                        ].includes(item.name || item[0])
                      }
                    />
                  ) : (
                    <TextArea
                      className={'inputLogin'}
                      style={{
                        height: 120
                      }}
                    />
                  )}
                </Form.Item>
              </div>
            )
        )}
      </div>
    );
  };

  const [form] = Form.useForm();
  const [form2] = Form.useForm();

  const getBackup = async () => {
    try {
      const res = await fetchGoodsBackup({ id });
      if (res.status === 200) {
        setDraft(res.data);
      } else {
        console.log(...Object.values(res.data));
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (id) {
      getBackup();
    }
  }, [id]);

  return (
    <Modal
      width={680}
      visible={visible}
      title={step === 0 ? 'Изменение товара' : 'Драфт товара'}
      okText={step === 0 ? 'Изменить' : 'Отправить повторно'}
      cancelText="Отмена"
      onCancel={onCancel}
      onOk={() => {
        form
          .validateFields()
          .then((values) => {
            form2
              .validateFields()
              .then((values2) => {
                onFinish({
                  ...values,
                  characteristics: Object.entries(values2).map((item) => {
                    let obj = {};
                    obj[item[0]] = item[1];
                    return obj;
                  })
                });
              })
              .catch((info) => {
                console.log('Validate Failed:', info);
              });
          })
          .catch((info) => {
            console.log('Validate Failed:', info);
          });
      }}
    >
      <Spin indicator={<CustomLoading />} spinning={loading}>
        <div className={style.wrapper}>
          {!!draft?.length && (
            <div className={style.draftWrapper}>
              <span className={style.draftTitle}>Последнее изменение</span>
              <div className={style.buttonsWrapper}>
                {draft?.map((item) => (
                  <button
                    className={cn(style.draftButton, {
                      [style.active]: currentDraft?.id === item.id,
                      [style.error]: item.description
                    })}
                    key={item.id}
                    onClick={() => {
                      setCurrentDraft(item);
                      setStep(1);
                    }}
                  >
                    <div className={style.content}>
                      <span>
                        {moment(item.run_dt).format('DD.MM.YYYY HH.mm')}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
              {step === 1 && currentDraft.description && (
                <span>{currentDraft.description}</span>
              )}
            </div>
          )}
          <Form
            form={form}
            className={style.form}
            fields={
              step === 0
                ? fields
                : Object.entries(currentDraft?.backup_data).map((item) => {
                    return { name: item[0], value: item[1] };
                  })
            }
          >
            {formItems(
              step === 0 ? fields : Object.entries(currentDraft?.backup_data),
              step
            )}
          </Form>

          <Form
            form={form2}
            fields={
              step === 0
                ? characteristics
                : currentDraft?.backup_data?.characteristics?.map((item) => {
                    return {
                      name: Object.keys(item)[0],
                      value: Object.values(item)[0]
                    };
                  })
            }
          >
            <p style={{ fontSize: '24px', textAlign: 'center' }}>
              Характеристики
            </p>
            {formItems(
              step === 0
                ? characteristics
                : currentDraft?.backup_data?.characteristics?.map((item) => {
                    return {
                      name: Object.keys(item)[0],
                      value: Object.values(item)[0]
                    };
                  }),
              0
            )}
          </Form>

          {step === 1 && (
            <Button
              type="primary"
              htmlType="submit"
              onClick={() => {
                setStep(0);
              }}
            >
              Вернуться назад
            </Button>
          )}
        </div>
        {!!error && <Alert closable message={error} type="error" />}
      </Spin>
    </Modal>
  );
};

export default ModalChangeProduct;
