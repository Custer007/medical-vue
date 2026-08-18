<template>
  <el-container style="min-height:100vh;">
    <el-aside
      width="220px"
      class="sidebar"
    >
      <div class="sidebar-title">
        个人就医管理系统
      </div>
      <el-menu
        :router="true"
        :default-active="activePath"
        background-color="#304156"
        text-color="#bfcbd9"
        active-text-color="#409EFF"
      >
        <el-menu-item
          v-if="isAdmin"
          index="/admin/users"
        >
          <i class="el-icon-user" />
          <template #title>
            <span>用户管理</span>
          </template>
        </el-menu-item>

        <el-menu-item
          v-if="isAdmin"
          index="/admin/roles"
        >
          <i class="el-icon-setting" />
          <template #title>
            <span>角色管理</span>
          </template>
        </el-menu-item>

        <el-menu-item index="/records">
          <i class="el-icon-document" />
          <template #title>
            <span>就诊记录</span>
          </template>
        </el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="header">
        <span class="user-name">{{ userName }}</span>
        <span class="user-role">{{ userRole }}</span>
        <el-button
          type="text"
          style="color:#fff;margin-left:12px;"
          @click="handleLogout"
        >
          退出
        </el-button>
      </el-header>
      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
export default {
  computed: {
    isAdmin() {
      try { return JSON.parse(localStorage.getItem('user')||'{}').role === 'ADMIN' }
      catch { return false }
    },
    userName() {
      try { return JSON.parse(localStorage.getItem('user')||'{}').realName || '' }
      catch { return '' }
    },
    userRole() {
      try { return JSON.parse(localStorage.getItem('user')||'{}').roleDisplay || '' }
      catch { return '' }
    },
    activePath() {
      const p = this.$route.path
      if (p.startsWith('/admin/')) return p
      return '/records'
    }
  },
  methods: {
    handleLogout() {
      localStorage.removeItem('token'); localStorage.removeItem('user')
      window.location.href = '/login'
    }
  }
}
</script>

<style scoped>
.sidebar { background: #304156; overflow: auto; }
.sidebar-title { height: 60px; line-height: 60px; text-align: center; color: #fff; font-size: 16px; font-weight: 600; border-bottom: 1px solid rgba(255,255,255,0.1); }
.header { background: linear-gradient(135deg, #409EFF, #8B5CF6); display: flex; align-items: center; justify-content: flex-end; }
.header .user-name { color: #fff; font-size: 14px; font-weight: 500; }
.header .user-role { color: rgba(255,255,255,0.8); font-size: 12px; margin-left: 8px; }
.main-content { background: #f0f2f5; min-height: calc(100vh - 60px); padding: 16px; }
</style>