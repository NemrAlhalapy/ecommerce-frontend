import { useCallback, useEffect, useState } from 'react';

/**
 * Hook عام لإدارة موارد الأدمن (categories, colors, sizes, products...).
 * يتوقع كائن api فيه: list, create, update, remove
 */
export function useAdminResource(api, { listKey } = {}) {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const extractList = (data) => {
    if (listKey) return data[listKey] || [];
    const firstArrayKey = Object.keys(data).find((k) => Array.isArray(data[k]));
    return firstArrayKey ? data[firstArrayKey] : [];
  };

  const refresh = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { data } = await api.list();
      setItems(extractList(data));
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ أثناء تحميل البيانات');
    } finally {
      setIsLoading(false);
    }
  }, [api]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const create = async (payload) => {
    const { data } = await api.create(payload);
    await refresh();
    return data;
  };

  const update = async (id, payload) => {
    const { data } = await api.update(id, payload);
    await refresh();
    return data;
  };

  const remove = async (id) => {
    await api.remove(id);
    await refresh();
  };

  return { items, isLoading, error, refresh, create, update, remove };
}
