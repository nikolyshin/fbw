import { useEffect, useState } from 'react';
import { ReactComponent as SettingsIcon } from './img/settings.svg';
import { fetchGetCompaniesLimits } from '../../../../api';
import style from './Rest.module.scss';
import { limits } from '../../../helpers';
import ModalLimits from '../ModalLimits/ModalLimits';

const Rest = () => {
  const [error, setError] = useState(null);
  const [companies, setCompanies] = useState(null);
  const [loading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);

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

  useEffect(() => {
    getCompanies();
  }, []);

  return (
    <>
      {!!companies && (
        <div className={style.wrapper} onClick={() => setOpenModal(true)}>
          <SettingsIcon />
          <span className={style.title}>Лимиты остатков</span>
          <div className={style.progressWrapper}>
            {limits.map((item) => (
              <div
                key={item}
                style={{ backgroundColor: companies[`${item}_color`] }}
                className={style.progress}
              >
                {companies[item]}
              </div>
            ))}
          </div>
        </div>
      )}
      {!!openModal && (
        <ModalLimits
          open={openModal}
          setOpen={setOpenModal}
          companies={companies}
          setCompanies={setCompanies}
        />
      )}
    </>
  );
};

export default Rest;
