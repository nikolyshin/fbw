import React, { useState } from 'react';
import { fetchRegistration } from '../../../api';
import { useCookies } from 'react-cookie';
import style from './Registration.module.scss';
import Button from '../../Button/Button';
import { useForm, Controller } from 'react-hook-form';
import Input from '../../Input/Input';

const Registration = ({ setStep }) => {
  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({
    mode: 'onSubmit'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [cookies, setCookie] = useCookies();

  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const res = await fetchRegistration({
        email: data.email,
        username: data.username,
        first_name: data.first_name,
        last_name: data.last_name,
        middle_name: data.middle_name,
        password: data.password
      });
      if (res.status === 200) {
        setCookie('token', res.data?.access);
      } else {
        setError(res.data?.email);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handlerErrorComponent = (key) => {
    return errors[key] ? <span>{errors[key].message}</span> : <></>;
  };

  return (
    <>
      <h1 className={style.title}>Зарегестрироваться</h1>

      <div className={style.wrapper}>
        <form className={style.form} onSubmit={handleSubmit(onSubmit)}>
          <div className={style.contentWrapper}>
            <Button
              type="bordered"
              text="Войти"
              fullWidth={true}
              onClick={() => setStep('login')}
            />
            <Controller
              name="email"
              control={control}
              rules={{
                required: 'Введите Email!'
              }}
              render={({ field }) => {
                return (
                  <Input
                    type="email"
                    placeholder="Введите Email!"
                    value={field.value}
                    label="E-mail"
                    onChange={field.onChange}
                    message={handlerErrorComponent('email')}
                    error={errors?.email}
                  />
                );
              }}
            />
            <Controller
              name="username"
              control={control}
              render={({ field }) => {
                return (
                  <Input
                    label="username"
                    value={field.value}
                    onChange={field.onChange}
                    message={handlerErrorComponent('username')}
                    error={errors?.username}
                  />
                );
              }}
            />
            <Controller
              name="last_name"
              control={control}
              rules={{
                required: 'Введите фамилию!'
              }}
              render={({ field }) => {
                return (
                  <Input
                    placeholder="Введите фамилию!"
                    value={field.value}
                    label="Фамилия*"
                    onChange={field.onChange}
                    message={handlerErrorComponent('last_name')}
                    error={errors?.last_name}
                  />
                );
              }}
            />
            <Controller
              name="first_name"
              control={control}
              rules={{
                required: 'Введите имя!'
              }}
              render={({ field }) => {
                return (
                  <Input
                    placeholder="Введите имя!"
                    value={field.value}
                    label="Имя*"
                    onChange={field.onChange}
                    message={handlerErrorComponent('first_name')}
                    error={errors?.first_name}
                  />
                );
              }}
            />
            <Controller
              name="middle_name"
              control={control}
              render={({ field }) => {
                return (
                  <Input
                    placeholder="Введите Отчество!"
                    value={field.value}
                    label="Отчество"
                    onChange={field.onChange}
                    message={handlerErrorComponent('middle_name')}
                    error={errors?.middle_name}
                  />
                );
              }}
            />
            <Controller
              name="password"
              control={control}
              rules={{
                required: 'Введите пароль!'
              }}
              render={({ field }) => {
                return (
                  <Input
                    type="password"
                    placeholder="Введите пароль!"
                    value={field.value}
                    label="Пароль*"
                    onChange={field.onChange}
                    message={handlerErrorComponent('password')}
                    error={errors?.password}
                  />
                );
              }}
            />
          </div>

          <Button type="primary" text="Зарегестрироваться" fullWidth={true} />
        </form>
      </div>
    </>
  );
};

export default Registration;
