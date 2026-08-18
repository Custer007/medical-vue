import Vue from 'vue'
import Router from 'vue-router'
import AppLayout from '../layout/AppLayout.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import RecordList from '../views/RecordList.vue'
import RecordForm from '../views/RecordForm.vue'
import RecordDetail from '../views/RecordDetail.vue'
import UserManage from '../views/UserManage.vue'
import RoleManage from '../views/RoleManage.vue'

Vue.use(Router)

const router = new Router({
  mode: 'history',
  routes: [
    { path: '/', redirect: '/records' },
    {
      path: '/records',
      component: AppLayout,
      children: [
        { path: '', name: 'records', component: RecordList },
        { path: 'add', name: 'recordAdd', component: RecordForm },
        { path: 'edit/:id', name: 'recordEdit', component: RecordForm },
        { path: ':id', name: 'recordDetail', component: RecordDetail }
      ]
    },
    {
      path: '/admin',
      component: AppLayout,
      children: [
        { path: 'users', name: 'users', component: UserManage },
        { path: 'roles', name: 'roles', component: RoleManage }
      ]
    },
    { path: '/login', name: 'login', component: Login },
    { path: '/register', name: 'register', component: Register }
  ]
})

router.beforeEach((to, from, next) => {
  const publicPages = ['/login', '/register']
  const loggedIn = localStorage.getItem('token')
  if (!publicPages.includes(to.path) && !loggedIn) next('/login')
  else next()
})

export default router