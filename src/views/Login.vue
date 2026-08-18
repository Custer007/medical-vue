<template>
  <div class="login-page">
    <div class="login-box">
      <h2>个人就医管理系统</h2>
      <p class="subtitle">
        个人病历管理
      </p>
      <el-form
        ref="form"
        :model="form"
        label-position="top"
        size="medium"
        @submit.native.prevent
      >
        <el-form-item label="用户名/身份证">
          <el-input
            v-model="form.username"
            placeholder="请输入用户名或身份证号"
            prefix-icon="el-icon-user"
          />
        </el-form-item>
        <el-form-item label="密码">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="请输入密码"
            prefix-icon="el-icon-lock"
            @keyup.enter.native="handleLogin"
          />
        </el-form-item>
        <el-button
          native-type="button"
          type="primary"
          style="width:100%;margin-bottom:12px;"
          :loading="loading"
          @click="handleLogin"
        >
          {{ loading ? '登录中...' : '登录' }}
        </el-button>
        <div style="text-align:center;">
          没有账号？<el-button
            type="text"
            @click="$router.push('/register')"
          >
            注册
          </el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return { loading: false, form: { username: '', password: '' } }
  },
  methods: {
    async handleLogin() {
      if (!this.form.username || !this.form.password) {
        this.$message.warning('请输入用户名和密码')
        return
      }
      this.loading = true
      try {
        const res = await this.$http.post('/api/auth/login', this.form)
        localStorage.setItem('token', res.data.token)
        localStorage.setItem('user', JSON.stringify(res.data))
        this.$message.success('登录成功')
        this.$router.push('/')
      } catch (e) {
        this.$message.error(e.response?.data?.error || '登录失败')
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.login-page {
  display: flex; align-items: center; justify-content: center;
  min-height: 100vh; background: linear-gradient(135deg, #409EFF, #8B5CF6);
}
.login-box {
  background: #fff; border-radius: 12px; padding: 32px 24px;
  width: 360px; max-width: 90vw; box-shadow: 0 8px 24px rgba(0,0,0,0.15);
}
.login-box h2 { text-align: center; margin-bottom: 4px; font-size: 22px; }
.login-box .subtitle { text-align: center; color: #909399; margin-bottom: 24px; font-size: 13px; }
</style>