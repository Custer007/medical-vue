<template>
  <div v-loading="loading">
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
      <span style="margin-left:12px;font-size:16px;font-weight:600;">就诊详情</span>
    </el-card>

    <div style="max-width:900px;">
      <!-- 就诊人姓名 -->
      <div style="display:flex;align-items:center;gap:8px;padding:12px 16px;background:#f9fafc;margin-bottom:12px;border-radius:4px;">
        <span style="font-size:14px;color:#606266;white-space:nowrap;">就诊人姓名：</span>
        <span style="font-size:14px;font-weight:500;color:#303133;">{{ form.patientName }}</span>
      </div>

      <el-card
        shadow="never"
        class="section-card"
      >
        <template #header>
          <div>基本信息</div>
        </template>
        <el-form
          label-position="right"
          label-width="80px"
          size="small"
        >
          <el-row :gutter="10">
            <el-col :span="12">
              <el-form-item label="就诊日期">
                <el-date-picker
                  v-model="form.visitDate"
                  type="date"
                  value-format="yyyy-MM-dd"
                  disabled
                  style="width:100%;"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="医院">
                <el-input
                  v-model="form.hospital"
                  disabled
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
                  disabled
                  style="width:100%;"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="医生">
                <el-input
                  v-model="form.doctor"
                  disabled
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
                  disabled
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
          label-position="top"
          size="small"
        >
          <el-form-item label="诊断">
            <el-input
              v-model="form.diagnosis"
              type="textarea"
              :rows="3"
              disabled
            />
          </el-form-item>
          <el-form-item label="症状">
            <el-input
              v-model="form.symptoms"
              type="textarea"
              :rows="3"
              disabled
            />
          </el-form-item>
          <el-form-item label="用药">
            <el-input
              v-model="form.medications"
              type="textarea"
              :rows="3"
              disabled
            />
          </el-form-item>
          <el-form-item label="备注">
            <el-input
              v-model="form.notes"
              type="textarea"
              :rows="2"
              disabled
            />
          </el-form-item>
        </el-form>
      </el-card>

      <el-card
        shadow="never"
        class="section-card"
      >
        <template #header>
          <div>体征指标</div>
        </template>
        <el-form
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
                  disabled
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
                  disabled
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
                  disabled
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
                  disabled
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
                  disabled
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
                  disabled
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
        <div
          v-if="fileList.length > 0"
          style="display:flex;flex-wrap:wrap;gap:10px;"
        >
          <div
            v-for="f in fileList"
            :key="f.id"
            style="width:120px;text-align:center;"
          >
            <img
              :src="f.url"
              style="width:100%;height:auto;border-radius:6px;cursor:pointer;"
              @click="previewUrl=f.url;previewVisible=true"
            >
            <div style="font-size:12px;color:#909399;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
              {{ f.name }}
            </div>
          </div>
        </div>
        <el-empty
          v-else
          description="暂无附件"
        />
      </el-card>

      <div style="text-align:center;">
        <el-button @click="$router.push('/records')">
          返回列表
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
      loading: false, recordId: null,
      form: { visitDate: '', hospital: '', department: '', doctor: '', diagnosis: '', symptoms: '',
              medications: '', notes: '', tags: '', systolicBp: null, diastolicBp: null,
              heartRate: null, temperature: null, weight: null, bloodSugar: null, patientName: '' },
      fileList: [], previewVisible: false, previewUrl: ''
    }
  },
  created() { this.fetchDetail() },
  methods: {
    async fetchDetail() {
      this.recordId = Number(this.$route.params.id)
      this.loading = true
      try {
        const [res, attRes] = await Promise.all([
          this.$api.get('/records/' + this.recordId),
          this.$api.get('/records/' + this.recordId + '/attachments')
        ])
        Object.assign(this.form, res.data)
        this.fileList = attRes.data.map(a => ({ id: a.id, name: a.originalName, url: '/uploads/' + a.fileName }))
      } catch { this.$message.error('加载失败'); this.$router.push('/records') }
      finally { this.loading = false }
    }
  }
}
</script>

<style scoped>
.section-card { margin-bottom: 12px; }
</style>
