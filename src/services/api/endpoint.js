// crudService.js

import apiClient from "../../utils/helpers"

// POST
export const postData = async (url, data) => {
  try {
    const response = await apiClient.post(url, data);
    console.log(response);
    return response.data;
  } catch (error) {
     throw error;
  }
};

// GET
export const getData = async (url, token = null) => {
  try {
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    console.error('[GET] Error:', error.response?.data || error.message);
    throw error;
  }
};

// PUT / PATCH
export const updateData = async (url, data, token = null) => {
  try {
    const response = await apiClient.put(url, data);
    return response.data;
  } catch (error) {
    console.error('[PUT] Error:', error.response?.data || error.message);
    throw error;
  }
};
