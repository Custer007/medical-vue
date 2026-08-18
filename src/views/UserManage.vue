<template>
  <div>
    <div class="header-bar">
      <el-button
        type="text"
        style="color:#fff;font-size:14px;"
        @click="$router.push('/')"
      >
        &larr; 返回
      </el-button>
      <h1>用户管理</h1>
    </div>
    <div style="padding:12px;">
      <el-button
        type="primary"
        icon="el-icon-plus"
        style="margin-bottom:12px;"
        @click="showAdd"
      >
        新增用户
      </el-button>
      <el-table
        :data="users"
        border
        stripe
        size="small"
        style="width:100%;"
      >
        <el-table-column
          prop="id"
          label="ID"
          width="60"
        />
        <el-table-column
          prop="username"
          label="用户名"
          width="120"
        />
        <el-table-column
          prop="realName"
          label="姓名"
          width="100"
        />
        <el-table-column
          prop="gender"
          label="性别"
          width="60"
        />
        <el-table-column
          prop="idCard"
          label="身份证号"
          width="180"
        />
        <el-table-column
          prop="phone"
          label="手机号"
          width="130"
        />
        <el-table-column
          prop="roleDisplayName"
          label="角色"
          width="120"
        />
        <el-table-column
          prop="enabled"
          label="状态"
          width="70"
        >
          <template #default="s">
            {{ s.row.enabled ? '启用' : '禁用' }}
          </template>
        </el-table-column>
        <el-table-column
          label="操作"
          min-width="150"
        >
          <template #default="s">
            <el-button
              type="text"
              @click="editUser(s.row)"
            >
              编辑
            </el-button>
            <el-button
              type="text"
              :style="{color:s.row.enabled?'#e6a23c':'#67c23a'}"
              @click="toggleEnabled(s.row)"
            >
              {{ s.row.enabled?'禁用':'启用' }}
            </el-button>
            <el-button
              type="text"
              style="color:#e74c3c;"
              @click="deleteUser(s.row.id)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog
      v-model:visible="dialogVisible"
      :title="isEdit?'编辑用户':'新增用户'"
      width="500px"
      top="5vh"
      :close-on-click-modal="false"
    >
      <el-form
        :model="editForm"
        label-position="top"
        size="small"
      >
        <el-form-item
          label="用户名"
          required
        >
          <el-input
            v-model="editForm.username"
            :disabled="isEdit"
          />
        </el-form-item>
        <el-form-item
          label="密码"
          :required="!isEdit"
        >
          <el-input
            v-model="editForm.password"
            type="password"
            :placeholder="isEdit?'留空则不修改密码':'请输入密码'"
          />
        </el-form-item>
        <el-row :gutter="12">
          <el-col :span="12">
            <el-form-item label="姓名">
              <el-input v-model="editForm.realName" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="性别">
              <el-select
                v-model="editForm.gender"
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
            v-model="editForm.birthDate"
            type="date"
            value-format="yyyy-MM-dd"
            style="width:100%;"
          />
        </el-form-item>
        <el-form-item
          label="身份证号"
          required
        >
          <el-input v-model="editForm.idCard" />
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="editForm.phone" />
        </el-form-item>
        <el-form-item
          label="角色"
          required
        >
          <el-select
            v-model="editForm.roleIds"
            multiple
            style="width:100%;"
            placeholder="请选择角色（可多选）"
          >
            <el-option
              v-for="r in roles"
              :key="r.id"
              :label="r.displayName"
              :value="r.id"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span>
          <el-button @click="dialogVisible=false">取消</el-button>
          <el-button
            type="primary"
            @click="saveUser"
          >{{ isEdit?'保存':'创建' }}</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      users: [], roles: [], dialogVisible: false, isEdit: false,
      editForm: { username: '', password: '', realName: '', gender: '', birthDate: '', idCard: '', phone: '', roleIds: [] }
    }
  },
  created() { this.fetchData() },
  methods: {
    async fetchData() {
      const [u, r] = await Promise.all([
        this.$http.get('/api/admin/users'),
        this.$http.get('/api/admin/roles')
      ])
      this.users = u.data; this.roles = r.data
    },
    showAdd() {
      this.isEdit = false; this.editForm = { username: '', password: '', realName: '', gender: '', birthDate: '', idCard: '', phone: '', roleIds: [] }
      this.dialogVisible = true
    },
        editUser(row) {
      this.isEdit = true
      this.editForm = { ...row, password: '', roleIds: [] }
      this.dialogVisible = true
      this.$http.get('/api/admin/users/' + row.id).then(res => {
        const u = res.data
        const ids = u.roleIds || []
        this.editForm.roleIds = ids.length > 0 ? ids : (u.roleId ? [u.roleId] : [])
      }).catch(() => {})
    },
    async saveUser() {
      try {
        const data = { ...this.editForm }
        if (this.isEdit) {
          await this.$http.put('/api/admin/users/' + data.id, data)
          this.$message.success('已更新')
        } else {
          await this.$http.post('/api/admin/users', data)
          this.$message.success('已创建')
        }
        this.dialogVisible = false; this.fetchData()
      } catch (e) { this.$message.error(e.response?.data?.error || '操作失败') }
    },
    async toggleEnabled(row) {
      const action = row.enabled?'禁用':'启用';
      try {
        await this.$confirm('确认'+action+'用户');
        await this.$http.put('/api/admin/users/' + row.id, {enabled: row.enabled?'0':'1'});
        this.$message.success(action+'成功'); this.fetchData()
      } catch {}
    },
    async deleteUser(id) {
      this.$confirm('确认删除？', '提示', { type: 'warning' }).then(async () => {
        await this.$http.delete('/api/admin/users/' + id)
        this.$message.success('已删除'); this.fetchData()
      }).catch(() => {})
    }
  }
}
</script>

<style scoped>
.header-bar {
  background: linear-gradient(135deg, #409EFF, #8B5CF6);
  color: #fff; padding: 12px 16px;
}
.header-bar h1 { margin: 4px 0 0; font-size: 18px; }
</style>

<style>
.el-dialog__body { max-height: 60vh; overflow-y: auto; }
</style>
