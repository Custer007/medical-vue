<template>
  <div>
    <el-card
      shadow="never"
      style="margin-bottom:16px;"
    >
      <template #header>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span>就诊记录</span>
          <el-button
            type="primary"
            size="small"
            icon="el-icon-plus"
            @click="$router.push('/records/add')"
          >
            新增记录
          </el-button>
        </div>
      </template>
      <el-form
        :inline="true"
        size="small"
        :model="searchForm"
      >
        <el-form-item label="关键词">
          <el-input
            v-model="searchForm.keyword"
            placeholder="诊断/症状/用药"
            clearable
            style="width:160px;"
          />
        </el-form-item>
        <el-form-item label="医院">
          <el-input
            v-model="searchForm.hospital"
            placeholder="医院名称(模糊)"
            clearable
            style="width:150px;"
          />
        </el-form-item>
        <el-form-item label="医生">
          <el-input
            v-model="searchForm.doctor"
            placeholder="医生姓名"
            clearable
            style="width:130px;"
          />
        </el-form-item>
      </el-form>
      <el-form
        :inline="true"
        size="small"
        :model="searchForm"
        style="margin-top:-10px;"
      >
        <el-form-item label="开始日期">
          <el-date-picker
            v-model="searchForm.startDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="选择日期"
            style="width:140px;"
          />
        </el-form-item>
        <el-form-item label="结束日期">
          <el-date-picker
            v-model="searchForm.endDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="选择日期"
            style="width:140px;"
          />
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            @click="search"
          >
            查询
          </el-button>
          <el-button @click="resetSearch">
            重置
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never">
      <el-table
        v-loading="loading"
        :data="records"
        border
        stripe
        size="small"
        style="width:100%;"
        header-cell-class-name="table-header"
      >
        <el-table-column
          prop="visitDate"
          label="就诊日期"
          width="105"
        />
        <el-table-column
          prop="hospital"
          label="医院"
          min-width="130"
        />
        <el-table-column
          prop="department"
          label="科室"
          width="100"
        />
        <el-table-column
          prop="doctor"
          label="医生"
          width="80"
        />
        <el-table-column
          prop="patientName"
          label="就诊人"
          width="100"
        />
        <el-table-column
          label="标签"
          width="140"
        >
          <template #default="s">
            <el-tag
              v-for="t in splitTags(s.row.tags)"
              :key="t"
              size="mini"
              type="primary"
              style="margin-right:2px;"
            >
              {{ t }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="temperature"
          label="体温(℃)"
          width="100"
        />
        <el-table-column
          prop="heartRate"
          label="心率(次/分)"
          width="120"
        />
        <el-table-column
          prop="systolicBp"
          label="收缩压(mmHg)"
          width="120"
        />
        <el-table-column
          prop="diastolicBp"
          label="舒张压(mmHg)"
          width="120"
        />
        <el-table-column
          prop="bloodSugar"
          label="血糖(mmol/L)"
          width="120"
        />
        <el-table-column
          label="操作"
          width="150"
          fixed="right"
        >
          <template #default="s">
            <el-button
              type="text"
              size="mini"
              @click.stop="$router.push('/records/' + s.row.id)"
            >
              查看
            </el-button>
            <el-button
              type="text"
              size="mini"
              @click.stop="$router.push('/records/edit/' + s.row.id)"
            >
              编辑
            </el-button>
            <el-button
              type="text"
              size="mini"
              style="color:#e74c3c;"
              @click.stop="handleDelete(s.row.id)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        :current-page="page"
        :page-sizes="[5, 10, 20, 50]"
        :page-size="size"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        style="margin-top:16px;text-align:right;"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </el-card>
  </div>
</template>

<script>
export default {
  data() {
    return {
      records: [], loading: false, total: 0, page: 1, size: 10,
      searchForm: { keyword: '', hospital: '', doctor: '', startDate: '', endDate: '' }
    }
  },
  created() { this.fetchData() },
  methods: {
    async fetchData() {
      this.loading = true
      try {
        const params = { page: this.page, size: this.size }
        if (this.searchForm.keyword) params.keyword = this.searchForm.keyword
        if (this.searchForm.hospital) params.hospital = this.searchForm.hospital
        if (this.searchForm.doctor) params.doctor = this.searchForm.doctor
        if (this.searchForm.startDate) params.startDate = this.searchForm.startDate
        if (this.searchForm.endDate) params.endDate = this.searchForm.endDate
        const res = await this.$api.get('/records', { params })
        this.records = res.data.records
        this.total = res.data.total
      } finally { this.loading = false }
    },
    goDetail(row) { this.$router.push('/records/' + row.id) },
    handleSizeChange(val) { this.size = val; this.page = 1; this.fetchData() },
    handleCurrentChange(val) { this.page = val; this.fetchData() },
    search() { this.page = 1; this.fetchData() },
    resetSearch() {
      this.searchForm = { keyword: '', hospital: '', doctor: '', startDate: '', endDate: '' }
      this.page = 1; this.fetchData()
    },
    splitTags(t) { return t ? t.split(',').map(x => x.trim()) : [] },
    async handleDelete(id) {
      try {
        await this.$confirm('确认删除？', '提示', { type: 'warning' })
        await this.$api.delete('/records/' + id)
        this.$message.success('已删除'); this.fetchData()
      } catch {}
    },
  }
}
</script>

<style>
.el-table .table-header { background-color: #d6e8ff !important; color: #303133; font-weight: 600; }
.el-table .table-header .cell { white-space: nowrap !important; word-break: keep-all !important; }
</style>
