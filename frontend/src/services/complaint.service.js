const RAW_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim();
const API_BASE_URL = RAW_BASE_URL.replace(/\/+$/, '');

export const COMPLAINT_CATEGORIES = [
  'Classroom',
  'Laboratory',
  'Library',
  'Washroom',
  'Electricity',
  'Internet',
  'Other',
];

export const COMPLAINT_STATUSES = ['Pending', 'In Progress', 'Resolved'];

const buildUrl = (path) => `${API_BASE_URL}${path}`;

const handleResponse = async (response) => {
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const message =
      (payload && payload.message) ||
      `Request failed with status ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    error.details = payload?.errors || null;
    throw error;
  }

  return payload;
};

export const createComplaint = async (complaintData) => {
  const response = await fetch(buildUrl('/api/complaints'), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(complaintData),
  });
  return handleResponse(response);
};

export const getComplaints = async ({
  rollNumber = '',
  category = '',
  status = '',
} = {}) => {
  const params = new URLSearchParams();
  if (rollNumber.trim()) params.append('rollNumber', rollNumber.trim());
  if (category && category !== 'All') params.append('category', category);
  if (status && status !== 'All') params.append('status', status);

  const queryString = params.toString();
  const path = queryString
    ? `/api/complaints?${queryString}`
    : '/api/complaints';

  const response = await fetch(buildUrl(path));
  return handleResponse(response);
};

export const getComplaintById = async (id) => {
  const response = await fetch(buildUrl(`/api/complaints/${id}`));
  return handleResponse(response);
};

export const updateComplaint = async (id, updates) => {
  const response = await fetch(buildUrl(`/api/complaints/${id}`), {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updates),
  });
  return handleResponse(response);
};

export const deleteComplaint = async (id) => {
  const response = await fetch(buildUrl(`/api/complaints/${id}`), {
    method: 'DELETE',
  });
  return handleResponse(response);
};
