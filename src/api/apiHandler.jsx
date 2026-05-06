import { axiosClient } from "./apiClient";

// ─── Auth ──────────────────────────────────────────────
export const register = async (data) => {
    try { return await axiosClient.post('auth/register', data); }
    catch (error) { throw error; }
};

export const login = async (data) => {
    try { return await axiosClient.post('auth/login', data); }
    catch (error) { throw error; }
};

export const logout = async () => {
    try { return await axiosClient.post('auth/logout'); }
    catch (error) { throw error; }
};

export const getUserDetails = async () => {
    try { return await axiosClient.get('auth/get-user-details'); }
    catch (error) { throw error; }
};

// ─── Tasks ─────────────────────────────────────────────
export const createTask = async (data) => {
    try { return await axiosClient.post('task/create', data); }
    catch (error) { throw error; }
};

export const getTaskList = async (params) => {
    try { return await axiosClient.get('task/list', { params }); }
    catch (error) { throw error; }
};

export const updateTask = async (id, data) => {
    try { return await axiosClient.put(`task/update/${id}`, data); }
    catch (error) { throw error; }
};

export const toggleTask = async (id) => {
    try { return await axiosClient.patch(`task/toggle/${id}`); }
    catch (error) { throw error; }
};

export const deleteTask = async (id) => {
    try { return await axiosClient.delete(`task/delete/${id}`); }
    catch (error) { throw error; }
};
