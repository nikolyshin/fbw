import { Alert, Button, Form, Image, Input, Modal, Select, Spin } from 'antd';
import dayjs from 'dayjs';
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
            item && (
              <div
                style={{
                  'align-self': 'end',
                  'grid-column-start': [
                    'wb_key_name',
                    'Наименование',
                    'media_url',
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
                  {item.type === 'textArea' && (
                    <TextArea
                      className={'inputLogin'}
                      style={{
                        height: 120
                      }}
                    />
                  )}
                  {item.type === 'img' && (
                    <Image
                      height={200}
                      src={item.value}
                      fallback="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMIAAADDCAYAAADQvc6UAAABRWlDQ1BJQ0MgUHJvZmlsZQAAKJFjYGASSSwoyGFhYGDIzSspCnJ3UoiIjFJgf8LAwSDCIMogwMCcmFxc4BgQ4ANUwgCjUcG3awyMIPqyLsis7PPOq3QdDFcvjV3jOD1boQVTPQrgSkktTgbSf4A4LbmgqISBgTEFyFYuLykAsTuAbJEioKOA7DkgdjqEvQHEToKwj4DVhAQ5A9k3gGyB5IxEoBmML4BsnSQk8XQkNtReEOBxcfXxUQg1Mjc0dyHgXNJBSWpFCYh2zi+oLMpMzyhRcASGUqqCZ16yno6CkYGRAQMDKMwhqj/fAIcloxgHQqxAjIHBEugw5sUIsSQpBobtQPdLciLEVJYzMPBHMDBsayhILEqEO4DxG0txmrERhM29nYGBddr//5/DGRjYNRkY/l7////39v///y4Dmn+LgeHANwDrkl1AuO+pmgAAADhlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAAqACAAQAAAABAAAAwqADAAQAAAABAAAAwwAAAAD9b/HnAAAHlklEQVR4Ae3dP3PTWBSGcbGzM6GCKqlIBRV0dHRJFarQ0eUT8LH4BnRU0NHR0UEFVdIlFRV7TzRksomPY8uykTk/zewQfKw/9znv4yvJynLv4uLiV2dBoDiBf4qP3/ARuCRABEFAoBEgghggQAQZQKAnYEaQBAQaASKIAQJEkAEEegJmBElAoBEgghggQAQZQKAnYEaQBAQaASKIAQJEkAEEegJmBElAoBEgghggQAQZQKAnYEaQBAQaASKIAQJEkAEEegJmBElAoBEgghggQAQZQKAnYEaQBAQaASKIAQJEkAEEegJmBElAoBEgghggQAQZQKAnYEaQBAQaASKIAQJEkAEEegJmBElAoBEgghggQAQZQKAnYEaQBAQaASKIAQJEkAEEegJmBElAoBEgghggQAQZQKAnYEaQBAQaASKIAQJEkAEEegJmBElAoBEgghggQAQZQKAnYEaQBAQaASKIAQJEkAEEegJmBElAoBEgghggQAQZQKAnYEaQBAQaASKIAQJEkAEEegJmBElAoBEgghggQAQZQKAnYEaQBAQaASKIAQJEkAEEegJmBElAoBEgghggQAQZQKAnYEaQBAQaASKIAQJEkAEEegJmBElAoBEgghggQAQZQKAnYEaQBAQaASKIAQJEkAEEegJmBElAoBEgghgg0Aj8i0JO4OzsrPv69Wv+hi2qPHr0qNvf39+iI97soRIh4f3z58/u7du3SXX7Xt7Z2enevHmzfQe+oSN2apSAPj09TSrb+XKI/f379+08+A0cNRE2ANkupk+ACNPvkSPcAAEibACyXUyfABGm3yNHuAECRNgAZLuYPgEirKlHu7u7XdyytGwHAd8jjNyng4OD7vnz51dbPT8/7z58+NB9+/bt6jU/TI+AGWHEnrx48eJ/EsSmHzx40L18+fLyzxF3ZVMjEyDCiEDjMYZZS5wiPXnyZFbJaxMhQIQRGzHvWR7XCyOCXsOmiDAi1HmPMMQjDpbpEiDCiL358eNHurW/5SnWdIBbXiDCiA38/Pnzrce2YyZ4//59F3ePLNMl4PbpiL2J0L979+7yDtHDhw8vtzzvdGnEXdvUigSIsCLAWavHp/+qM0BcXMd/q25n1vF57TYBp0a3mUzilePj4+7k5KSLb6gt6ydAhPUzXnoPR0dHl79WGTNCfBnn1uvSCJdegQhLI1vvCk+fPu2ePXt2tZOYEV6/fn31dz+shwAR1sP1cqvLntbEN9MxA9xcYjsxS1jWR4AIa2Ibzx0tc44fYX/16lV6NDFLXH+YL32jwiACRBiEbf5KcXoTIsQSpzXx4N28Ja4BQoK7rgXiydbHjx/P25TaQAJEGAguWy0+2Q8PD6/Ki4R8EVl+bzBOnZY95fq9rj9zAkTI2SxdidBHqG9+skdw43borCXO/ZcJdraPWdv22uIEiLA4q7nvvCug8WTqzQveOH26fodo7g6uFe/a17W3+nFBAkRYENRdb1vkkz1CH9cPsVy/jrhr27PqMYvENYNlHAIesRiBYwRy0V+8iXP8+/fvX11Mr7L7ECueb/r48eMqm7FuI2BGWDEG8cm+7G3NEOfmdcTQw4h9/55lhm7DekRYKQPZF2ArbXTAyu4kDYB2YxUzwg0gi/41ztHnfQG26HbGel/crVrm7tNY+/1btkOEAZ2M05r4FB7r9GbAIdxaZYrHdOsgJ/wCEQY0J74TmOKnbxxT9n3FgGGWWsVdowHtjt9Nnvf7yQM2aZU/TIAIAxrw6dOnAWtZZcoEnBpNuTuObWMEiLAx1HY0ZQJEmHJ3HNvGCBBhY6jtaMoEiJB0Z29vL6ls58vxPcO8/zfrdo5qvKO+d3Fx8Wu8zf1dW4p/cPzLly/dtv9Ts/EbcvGAHhHyfBIhZ6NSiIBTo0LNNtScABFyNiqFCBChULMNNSdAhJyNSiECRCjUbEPNCRAhZ6NSiAARCjXbUHMCRMjZqBQiQIRCzTbUnAARcjYqhQgQoVCzDTUnQIScjUohAkQo1GxDzQkQIWejUogAEQo121BzAkTI2agUIkCEQs021JwAEXI2KoUIEKFQsw01J0CEnI1KIQJEKNRsQ80JECFno1KIABEKNdtQcwJEyNmoFCJAhELNNtScABFyNiqFCBChULMNNSdAhJyNSiECRCjUbEPNCRAhZ6NSiAARCjXbUHMCRMjZqBQiQIRCzTbUnAARcjYqhQgQoVCzDTUnQIScjUohAkQo1GxDzQkQIWejUogAEQo121BzAkTI2agUIkCEQs021JwAEXI2KoUIEKFQsw01J0CEnI1KIQJEKNRsQ80JECFno1KIABEKNdtQcwJEyNmoFCJAhELNNtScABFyNiqFCBChULMNNSdAhJyNSiECRCjUbEPNCRAhZ6NSiAARCjXbUHMCRMjZqBQiQIRCzTbUnAARcjYqhQgQoVCzDTUnQIScjUohAkQo1GxDzQkQIWejUogAEQo121BzAkTI2agUIkCEQs021JwAEXI2KoUIEKFQsw01J0CEnI1KIQJEKNRsQ80JECFno1KIABEKNdtQcwJEyNmoFCJAhELNNtScABFyNiqFCBChULMNNSdAhJyNSiEC/wGgKKC4YMA4TAAAAABJRU5ErkJggg=="
                    />
                  )}
                  {item.type === 'input' && (
                    <Input
                      className={'inputLogin'}
                      disabled={
                        ![
                          'Описание',
                          'Наименование',
                          'price',
                          'multiplicity',
                          'discount',
                          'self_stock',
                          'order_execution_time',
                          'purchase_price'
                        ].includes(item.name || item[0])
                      }
                    />
                  )}
                  {item.type === 'select' && (
                    <Select
                      placeholder="Выберите статус"
                      //size="small"
                      style={{
                        width: '100%',
                        border: '1px solid #d9d9d9',
                        'border-radius': '8px'
                      }}
                      options={[
                        {
                          value: 'TOP',
                          label: 'TOP'
                        },
                        {
                          value: 'MAIN',
                          label: 'MAIN'
                        },
                        {
                          value: 'TAIL',
                          label: 'TAIL'
                        }
                      ]}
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
      open={visible}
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
                        {dayjs(item.run_dt).format('DD.MM.YYYY HH.mm')}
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
                      type:
                        Object.keys(item)[0] === 'Описание'
                          ? 'textArea'
                          : 'input',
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
