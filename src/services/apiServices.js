
import {postData} from "./api/endpoint"
import axios from "axios";

const baseURL = "http://192.168.1.239:3000/api"
const headers = (token) => {
    return{
      headers: {
        'Content-Type': 'application/json',
        'Authorization':`Bearer ${token}`
      }
    }
}

export const createUser = async (user,authToken=null) => {
  try {
    const data = await postData('/auth/signup', user, authToken);
    return data
  } catch (error) {
    throw error
  }
};

export const getProducts = async(token) => {
  try{
      const response = await axios.get(`${baseURL}/products`,headers(token))
      return response.data
  }catch(error){
    throw error;
  }
}

export const getProduct = async(token,id) => {
  try{
      const response = await axios.get(`${baseURL}/products/${id}`,headers(token))
      return response.data
  }catch(error){
    throw error;
  }
}

export const placeBid = async(token,data) => {
  try{
      const response = await axios.post(`${baseURL}/bids`,data,headers(token))
      return response.data
  }catch(error){
    throw error;
  }
}

export const getBidsByUser = async(token,id) => {
  try{
      const response = await axios.get(`${baseURL}/bids/my-bids/${id}`,headers(token))
      return response.data
  }catch(error){
    throw error;
  }
}

export const getWonBidsByUser = async(token,id) => {
  try{
      const response = await axios.get(`${baseURL}/bids/bid-won/${id}`,headers(token))
      return response.data
  }catch(error){
    throw error;
  }
}


export const updateUser = async(id,data,token) => {
  try{
      const response = await axios.patch(`${baseURL}/user/${id}`, data,headers(token))
      return response.data
  }catch(error){
    throw error;
  }
}

export const bidWonByUser = async(id,token) => {
  try{
      const response = await axios.get(`${baseURL}/bids/bid-won/${id}`,headers(token))
      return response.data
  }catch(error){
    throw error;
  }
}
