import { message } from 'antd'
import axios from 'axios'
import { config } from 'process'



const instance = axios.create({
  baseURL: '/api',
  timeout: 8000,
  timeoutErrorMessage: '请求超时',
  withCredentials: true
})

instance.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = "Token: " + token
    }
    return {...config}
  },
  error => {
    return Promise.reject(error)
  }
)

instance.interceptors.response.use(
  response => {
    const data = response.data
    if (data.code === 500001) {
      message.error(data.msg)
      localStorage.removeItem('token')
      location.href = '/login'
    }else if(data != 0){
      message.error(data.msg);
      return Promise.reject(data)
    }
    return data.data
  }
)
