<template>
  <div class="reg-page">
    <div class="reg-box">
      <h2>注册账号</h2>
      <el-form
        ref="form"
        :model="form"
        label-position="top"
        size="small"
        @submit.native.prevent
      >
        <el-form-item
          label="用户名"
          required
        >
          <el-input
            v-model="form.username"
            placeholder="请设置登录用户名"
          />
        </el-form-item>
        <el-form-item
          label="密码"
          required
        >
          <el-input
            v-model="form.password"
            type="password"
            placeholder="请设置登录密码"
          />
        </el-form-item>
        <el-divider />
        <el-row :gutter="12">
          <el-col :span="12">
            <el-form-item label="姓名">
              <el-input
                v-model="form.realName"
                placeholder="真实姓名"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="性别">
              <el-select
                v-model="form.gender"
                placeholder="选择"
                style="width:100%;"
              >
                <el-option
                  label="男"
                  value="男"
                /><el-option
                  label="女"
                  value="女"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="出生日期">
          <el-date-picker
            v-model="form.birthDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="选择日期"
            style="width:100%;"
          />
        </el-form-item>
        <el-form-item
          label="身份证号"
          required
        >
          <el-input
            v-model="form.idCard"
            placeholder="18位身份证号"
          />
        </el-form-item>
        <el-form-item label="手机号">
          <el-input
            v-model="form.phone"
            placeholder="11位手机号"
          />
        </el-form-item>
        <el-button
          native-type="button"
          type="primary"
          style="width:100%;margin-bottom:12px;"
          :loading="loading"
          @click="handleRegister"
        >
          {{ loading ? '注册中...' : '注册' }}
        </el-button>
        <div style="text-align:center;">
          已有账号？<el-button
            type="text"
            @click="$router.push('/login')"
          >
            去登录
          </el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      loading: false,
      form: { username: '', password: '', realName: '', gender: '', birthDate: '', idCard: '', phone: '' }
    }
  },
  methods: {
    async handleRegister() {
      if (!this.form.username || !this.form.password) {
        this.$message.warning('用户名和密码为必填')
        return
      }
      this.loading = true
      try {
        await this.$http.post('/api/auth/register', this.form)
        this.$message.success('注册成功，请登录')
        this.$router.push('/login')
      } catch (e) {
        this.$message.error(e.response?.data?.error || '注册失败')
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.reg-page {
  display: flex; align-items: center; justify-content: center;
  min-height: 100vh; background: linear-gradient(135deg, #409EFF, #8B5CF6);
}
.reg-box {
  background: #fff; border-radius: 12px; padding: 32px 24px;
  width: 480px; max-width: 90vw; box-shadow: 0 8px 24px rgba(0,0,0,0.15);
}
.reg-box h2 { text-align: center; margin-bottom: 20px; }
</style>