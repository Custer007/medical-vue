<template>
  <div>
    <!-- 管理员选就诊人弹窗 -->

    <el-card
      shadow="never"
      style="margin-bottom:12px;"
    >
      <el-button
        type="text"
        @click="$router.push('/records')"
      >
        &larr; 返回
      </el-button>
      <span style="margin-left:12px;font-size:16px;font-weight:600;">{{ isEdit ? '编辑记录' : '新增记录' }}</span>
    </el-card>

    <!-- 管理员选就诊人弹窗 -->
    <el-dialog
      v-model:visible="patientDialogVisible"
      title="选择就诊人"
      width="400px"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :show-close="false"
      :modal="false"
      :lock-scroll="false"
    >
      <div style="display:flex;align-items:center;justify-content:center;gap:8px;padding:20px 0;">
        <span style="font-size:14px;color:#606266;white-space:nowrap;">就诊人：</span>
        <el-select
          v-model="form.userId"
          placeholder="请选择就诊人"
          style="width:200px;"
          size="medium"
        >
          <el-option
            v-for="p in patients"
            :key="p.id"
            :label="p.name"
            :value="p.id"
          />
        </el-select>
      </div>
      <template #footer>
        <span>
          <el-button @click="$router.push('/records')">取消</el-button>
          <el-button
            type="primary"
            @click="confirmPatient"
          >确定</el-button>
        </span>
      </template>
    </el-dialog>

    <div style="max-width:900px;">
      <el-card
        shadow="never"
        class="section-card"
      >
        <template #header>
          <div>基本信息</div>
        </template>
        <el-form
          ref="form1"
          :model="form"
          label-position="right"
          label-width="80px"
          size="small"
        >
          <el-row :gutter="10">
            <el-col :span="24">
              <el-form-item
                label="就诊人"
                required
              >
                <el-input
                  :value="patientName"
                  disabled
                  style="width:100%;"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="12">
              <el-form-item
                label="就诊日期"
                required
              >
                <el-date-picker
                  v-model="form.visitDate"
                  type="date"
                  value-format="yyyy-MM-dd"
                  style="width:100%;"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item
                label="医院"
                required
              >
                <el-input
                  v-model="form.hospital"
                  style="width:100%;"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="12">
              <el-form-item label="科室">
                <el-input
                  v-model="form.department"
                  style="width:100%;"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="医生">
                <el-input
                  v-model="form.doctor"
                  style="width:100%;"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="24">
              <el-form-item label="标签">
                <el-input
                  v-model="form.tags"
                  placeholder="感冒,复查,体检"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </el-card>

      <el-card
        shadow="never"
        class="section-card"
      >
        <template #header>
          <div>就诊详情</div>
        </template>
        <el-form
          ref="form2"
          :model="form"
          label-position="top"
          size="small"
        >
          <el-form-item label="诊断">
            <el-input
              v-model="form.diagnosis"
              type="textarea"
              :rows="3"
            />
          </el-form-item>
          <el-form-item label="症状">
            <el-input
              v-model="form.symptoms"
              type="textarea"
              :rows="3"
            />
          </el-form-item>
          <el-form-item label="用药">
            <el-input
              v-model="form.medications"
              type="textarea"
              :rows="3"
            />
          </el-form-item>
          <el-form-item label="备注">
            <el-input
              v-model="form.notes"
              type="textarea"
              :rows="2"
            />
          </el-form-item>
        </el-form>
      </el-card>

      <el-card
        shadow="never"
        class="section-card"
      >
        <template #header>
          <div>体征指标（选填）</div>
        </template>
        <el-form
          ref="form3"
          :model="form"
          label-position="right"
          label-width="55px"
          size="small"
        >
          <el-row :gutter="10">
            <el-col :span="8">
              <el-form-item label="收缩压(mmHg)">
                <el-input-number
                  v-model="form.systolicBp"
                  :min="0"
                  :max="300"
                  style="width:100%;"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="舒张压(mmHg)">
                <el-input-number
                  v-model="form.diastolicBp"
                  :min="0"
                  :max="200"
                  style="width:100%;"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="心率(次/分)">
                <el-input-number
                  v-model="form.heartRate"
                  :min="0"
                  :max="300"
                  style="width:100%;"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="8">
              <el-form-item label="体温(℃)">
                <el-input-number
                  v-model="form.temperature"
                  :min="30"
                  :max="45"
                  :step="0.1"
                  style="width:100%;"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="体重(kg)">
                <el-input-number
                  v-model="form.weight"
                  :min="0"
                  :max="300"
                  :step="0.1"
                  style="width:100%;"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="血糖(mmol/L)">
                <el-input-number
                  v-model="form.bloodSugar"
                  :min="0"
                  :max="50"
                  :step="0.1"
                  style="width:100%;"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </el-card>

      <el-card
        shadow="never"
        class="section-card"
      >
        <template #header>
          <div>图片附件</div>
        </template>
        <el-upload
          ref="upload"
          :file-list="fileList"
          :auto-upload="false"
          :multiple="true"
          accept="image/*"
          list-type="picture-card"
          :on-preview="handleFilePreview"
        >
          <i class="el-icon-plus" />
        </el-upload>
      </el-card>

      <div style="display:flex;gap:12px;">
        <el-button
          type="primary"
          :loading="saving"
          style="flex:1;"
          @click="handleSave"
        >
          {{ saving ? '保存中...' : '保存' }}
        </el-button>
        <el-button
          style="flex:1;"
          @click="$router.push('/records')"
        >
          返回
        </el-button>
      </div>
    </div>

    <el-dialog
      v-model:visible="previewVisible"
      title="预览"
      width="90%"
    >
      <img
        :src="previewUrl"
        style="width:100%;"
      >
    </el-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isEdit: false, recordId: null, saving: false,
      // 就诊人选择（仅管理员新增时）
      patients: [],
      patientName: '',
      patientDialogVisible: false,
      
      form: { visitDate: '', hospital: '', department: '', doctor: '', diagnosis: '', symptoms: '',
              medications: '', notes: '', tags: '', systolicBp: null, diastolicBp: null,
              heartRate: null, temperature: null, weight: null, bloodSugar: null, userId: null },
      fileList: [], previewVisible: false, previewUrl: ''
    }
  },
  created() {
    const id = this.$route.params.id
    if (id) {
      this.isEdit = true; this.recordId = Number(id)
      this.loadRecord(this.recordId)
      this.loadAttachments(this.recordId)
    } else {
      this.form.visitDate = new Date().toISOString().slice(0,10)
      this.checkAdminForPatientSelect()
    }
  },
  methods: {
        checkAdminForPatientSelect() {
      const user = JSON.parse(localStorage.getItem('user') || '{}')
      if (user.role === 'ADMIN') {
        this.$http.get('/api/patients').then(res => {
          this.patients = res.data
          if (this.patients.length > 0) {
            this.patientName = this.patients[0].name
            this.form.userId = this.patients[0].id
          }
        })
      } else {
        this.patientName = user.realName || user.username || ''
        this.form.userId = user.userId
      }
    },
    confirmPatient() {
      if (!this.form.userId) {
        this.$message.warning('请选择就诊人')
        return
      }
      const p = this.patients.find(x => x.id === this.form.userId)
      this.patientName = p ? p.name : ''
      this.patientDialogVisible = false
    },

    
    async loadRecord(id) {
      const r = (await this.$api.get('/records/' + id)).data
      Object.assign(this.form, r)
      this.patientName = r.patientName || ''
    },
    async loadAttachments(id) {
      const res = await this.$api.get('/records/' + id + '/attachments')
      this.fileList = res.data.map(a => ({ name: a.originalName, url: '/uploads/' + a.fileName, isExisting: true }))
    },
    handleFilePreview(f) { if (f.url) { this.previewUrl = f.url; this.previewVisible = true } },
    async handleSave() {
      this.saving = true
      try {
        if (this.isEdit) await this.$api.put('/records/' + this.recordId, this.form)
        else { const res = await this.$api.post('/records', this.form); this.recordId = res.data.id }
        if (this.$refs.upload) {
          for (const f of this.$refs.upload.uploadFiles) {
            if (f.raw) { const fd = new FormData(); fd.append('file', f.raw); await this.$api.post('/records/' + this.recordId + '/attachments', fd) }
          }
        }
        this.$message.success('保存成功'); this.$router.push('/records')
      } catch { this.$message.error('保存失败') } finally { this.saving = false }
    }
  }
}
</script>

<style scoped>
.section-card { margin-bottom: 12px; }


</style>