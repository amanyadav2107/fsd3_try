const RAW_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim();
const API_BASE_URL = RAW_BASE_URL.replace(/\/+$/, '');

export const getDashboardStats = async () => {
  const response = await fetch(`${API_BASE_URL}/api/dashboard`);
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    throw new Error(
      (payload && payload.message) ||
        `Failed to load dashboard stats (status ${response.status})`
    );
  }

  return {
    total: payload?.total ?? payload?.data?.total ?? 0,
    pending: payload?.pending ?? payload?.data?.pending ?? 0,
    inProgress: payload?.inProgress ?? payload?.data?.inProgress ?? 0,
    resolved: payload?.resolved ?? payload?.data?.resolved ?? 0,
  };
};
