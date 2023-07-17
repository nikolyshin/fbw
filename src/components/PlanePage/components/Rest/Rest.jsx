import { useEffect, useState } from 'react';
import { ReactComponent as SettingsIcon } from './img/settings.svg';
import style from './Rest.module.scss';
import { limits } from '../../../helpers';
import ModalLimits from '../ModalLimits/ModalLimits';
import { useDispatch, useSelector } from 'react-redux';
import { getCompanies } from '../../../../app/slices/planeReducer';

const Rest = () => {
  const dispatch = useDispatch();
  const { companies } = useSelector((store) => store.plane);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    if (!companies) {
      dispatch(getCompanies());
    }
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
        />
      )}
    </>
  );
};

export default Rest;
