import axios from 'axios'
import Vue from 'vue'
import router from '../router'

// 自动区分开发/生产环境：
// - 本地开发时（npm run dev）：baseURL = 'http://localhost:8080'，Vite proxy 做转发
// - 生产部署时（vite build）：baseURL = ''（空），Nginx 代理 /api 到后端
const BASE_URL = import.meta.env.DEV ? 'http://localhost:8080' : ''
const API_PREFIX = '/api'

// 内部 API - 被就诊记录列表/表单/详情等页面使用
const api = axios.create({ baseURL: BASE_URL + API_PREFIX, timeout: 15000 })

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = 'Bearer ' + token
  return config
})

api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      router.push('/login')
      Vue.prototype.$message.error('登录已过期，请重新登录')
    } else {
      Vue.prototype.$message.error(err.response?.data?.error || '请求失败')
    }
    return Promise.reject(err)
  }
)

// 外部 HTTP - 被登录/注册/用户管理等页面使用，直接拼接完整路径
const http = axios.create({ baseURL: BASE_URL, timeout: 15000 })

http.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = 'Bearer ' + token
  return config
})

http.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      router.push('/login')
    }
    return Promise.reject(err)
  }
)

export { api, http }
export default api

Vue.prototype.$api = api
Vue.prototype.$http = http