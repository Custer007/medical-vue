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
      <h1>角色管理</h1>
    </div>
    <div style="padding:12px;">
      <el-button
        type="primary"
        icon="el-icon-plus"
        style="margin-bottom:12px;"
        @click="showAdd"
      >
        新增角色
      </el-button>
      <el-table
        :data="roles"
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
          prop="name"
          label="角色编码"
          width="150"
        />
        <el-table-column
          prop="displayName"
          label="角色名称"
          width="150"
        />
        <el-table-column
          prop="createdAt"
          label="创建时间"
          min-width="180"
        />
        <el-table-column
          label="操作"
          width="120"
        >
          <template #default="s">
            <el-button
              type="text"
              @click="editRole(s.row)"
            >
              编辑
            </el-button>
            <el-button
              type="text"
              style="color:#e74c3c;"
              @click="deleteRole(s.row.id)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog
      v-model:visible="dialogVisible"
      :title="isEdit?'编辑角色':'新增角色'"
      width="450px"
      top="20vh"
      :close-on-click-modal="false"
    >
      <el-form
        :model="editForm"
        label-position="top"
        size="small"
      >
        <el-form-item
          label="角色编码"
          required
        >
          <el-input
            v-model="editForm.name"
            :disabled="isEdit"
            placeholder="ADMIN/PATIENT"
          />
        </el-form-item>
        <el-form-item
          label="角色名称"
          required
        >
          <el-input
            v-model="editForm.displayName"
            placeholder="管理员/就诊人"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span>
          <el-button @click="dialogVisible=false">取消</el-button>
          <el-button
            type="primary"
            @click="saveRole"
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
      roles: [], dialogVisible: false, isEdit: false,
      editForm: { name: '', displayName: '' }
    }
  },
  created() { this.fetchData() },
  methods: {
    fetchData() {
      this.$http.get('/api/admin/roles').then(r => { this.roles = r.data })
    },
    showAdd() {
      this.isEdit = false; this.editForm = { name: '', displayName: '' }; this.dialogVisible = true
    },
    editRole(row) {
      this.isEdit = true; this.editForm = { ...row }; this.dialogVisible = true
    },
    async saveRole() {
      try {
        if (this.isEdit) {
          await this.$http.put('/api/admin/roles/' + this.editForm.id, this.editForm)
          this.$message.success('已更新')
        } else {
          await this.$http.post('/api/admin/roles', this.editForm)
          this.$message.success('已创建')
        }
        this.dialogVisible = false; this.fetchData()
      } catch (e) { this.$message.error(e.response?.data?.error || '操作失败') }
    },
    deleteRole(id) {
      this.$confirm('确认删除角色？', '提示', { type: 'warning' }).then(async () => {
        try {
          await this.$http.delete('/api/admin/roles/' + id)
          this.$message.success('已删除'); this.fetchData()
        } catch (e) {
          this.$message.error(e.response?.data?.error || '操作失败')
        }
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
