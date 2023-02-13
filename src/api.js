import axios from 'axios';
import Cookies from 'js-cookie';
import qs from 'qs';

const client = axios.create({
  baseURL: 'https://mp-log.ru/api/v1',
  paramsSerializer: (params) => {
    return qs.stringify(params, { arrayFormat: 'comma', skipNulls: true });
  }
});

client.interceptors.response.use(
  (r) => r,
  (e) => {
    if (e.response.status == 401) {
      localStorage.clear();
      Cookies.remove('token');
      window.location.reload();
    }
    return Promise.resolve(e.response);
  }
);

client.interceptors.request.use(
  (config) => {
    if (Cookies.get('token')) {
      config.headers['Authorization'] = `Bearer ${Cookies.get('token')}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const fetchToken = (data) => {
  return client.post(`/token/`, data).then((response) => {
    return { data: response.data, status: response.status };
  });
};

export const fetchGoods = (data) => {
  return client
    .get(`/goods/category/sales/`, {
      params: data
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchGoodsFilters = (data) => {
  return client
    .get(`/goods/category/sales/filters/`, {
      params: data
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchGoodsList = (data) => {
  return client
    .get(`/goods/`, {
      params: data
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchGoodsListFilters = (data) => {
  return client
    .get(`/goods/filters/`, {
      params: data
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchEditProduct = (id, data) => {
  return client.patch(`/goods/${id}/`, data).then((response) => {
    return { data: response.data, status: response.status };
  });
};

export const fetchGoodsBackup = (id) => {
  return client
    .get(`/goods/${id.id}/backups/`, {
      params: id
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchUsers = (data) => {
  return client
    .get(`/users/me`, {
      params: data
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchUsersList = (data) => {
  return client
    .get(`/users/list`, {
      params: data
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchWarehousesOrders = (data) => {
  return client
    .get(`/goods/warehouses/orders/`, {
      params: data
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchOrdersFilters = (data) => {
  return client
    .get(`/goods/warehouses/filters/`, {
      params: data
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchWarehousesBackground = (data) => {
  return client
    .get(`/goods/warehouses/background/`, {
      params: data
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchWarehouses = (data) => {
  return client
    .get(`/goods/warehouses/wh_list`, {
      params: data
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchGoodsIncomes = (data) => {
  return client
    .get(`/goods/incomes/`, {
      params: data
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchGoodsIncomesFilters = (data) => {
  return client
    .get(`/goods/incomes/filters`, {
      params: data
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchGetGoodsIncomes = (id, data) => {
  return client
    .get(`/goods/incomes/${id}/`, {
      params: data
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};
export const fetchDeleteGoodsIncomes = (id) => {
  return client.delete(`/goods/incomes/${id}/`).then((response) => {
    return { data: response.data, status: response.status };
  });
};

export const fetchSetStatus = (id, data) => {
  return client.patch(`/goods/incomes/${id}/`, data).then((response) => {
    return { data: response.data, status: response.status };
  });
};

export const fetchWarehousesCreateIncomes = (data) => {
  return client
    .post(`/goods/warehouses/create_incomes/`, data)
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchWarehousesCreateIncomesBackup = (data) => {
  return client
    .post(`/goods/warehouses/create_incomes_backup/`, data)
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchRegistration = (data) => {
  return client.post(`/users/registration`, data).then((response) => {
    return { data: response.data, status: response.status };
  });
};

export const fetchGetCompaniesLimits = (data) => {
  return client
    .get(`/companies/limits`, {
      params: data
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchGetCompaniesWbKeys = (data) => {
  return client
    .get(`/companies/wbkeys`, {
      params: data
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchSetCompaniesLimits = (data) => {
  return client.patch('/companies/limits', data).then((response) => {
    return { data: response.data, status: response.status };
  });
};

export const fetchGetDataImportStatus = (data) => {
  return client
    .get(`/wb_api/data_import_status`, {
      params: data
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchGetCompaniesSurcharge = (data) => {
  return client
    .get(`/companies/surcharge`, {
      params: data
    })
    .then((response) => {
      return { data: response.data, status: response.status };
    });
};

export const fetchPatchCompaniesSurcharge = (data) => {
  return client.patch('/companies/surcharge', data).then((response) => {
    return { data: response.data, status: response.status };
  });
};
