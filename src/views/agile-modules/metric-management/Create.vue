<script setup lang="ts">
/**
 * 指标管理 - 新增页
 * 路由：/metric-management/create
 */
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage, type FormInstance, type FormRules } from 'element-plus';
import { createMetric } from './api';
import type { MetricFormModel } from './types';
import {
  METRIC_CATEGORIES,
  METRIC_UNITS,
  METRIC_OWNERS,
  METRIC_STATUSES,
  DIMENSION_OPTIONS,
} from './constants';

const router = useRouter();

const submitting = ref(false);
const formRef = ref<FormInstance | null>(null);

const form = reactive<MetricFormModel>({
  code: '',
  name: '',
  category: '',
  unit: '',
  status: 'draft',
  owner: '',
  definition: '',
  formula: '',
  dimensions: [],
});

const rules: FormRules = {
  code: [{ required: true, message: '请输入指标编码', trigger: 'blur' }],
  name: [{ required: true, message: '请输入指标名称', trigger: 'blur' }],
  category: [{ required: true, message: '请选择分类', trigger: 'change' }],
  unit: [{ required: true, message: '请选择单位', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
  owner: [{ required: true, message: '请选择负责人', trigger: 'change' }],
  definition: [{ required: true, message: '请输入业务定义', trigger: 'blur' }],
  formula: [{ required: true, message: '请输入计算口径', trigger: 'blur' }],
};

const handleSubmit = async () => {
  if (!formRef.value) return;
  await formRef.value.validate(async (valid) => {
    if (!valid) return;
    submitting.value = true;
    try {
      const created = await createMetric(form);
      ElMessage.success('新增成功');
      router.push({ name: 'MetricDetail', params: { code: created.code } });
    } catch (err) {
      ElMessage.error((err as Error).message || '新增失败');
    } finally {
      submitting.value = false;
    }
  });
};

const handleCancel = () => {
  router.back();
};
</script>

<template>
  <div class="metric-create">
    <el-card shadow="never" class="form-card">
      <template #header>
        <div class="card-header">
          <el-button link @click="handleCancel">← 返回</el-button>
          <span class="card-title">新增指标</span>
        </div>
      </template>

      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="120px"
        class="metric-form"
      >
        <el-form-item label="指标编码" prop="code">
          <el-input v-model="form.code" placeholder="请输入指标编码，如 MTR_0001" />
        </el-form-item>
        <el-form-item label="指标名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入指标名称" />
        </el-form-item>
        <el-form-item label="分类" prop="category">
          <el-select v-model="form.category" placeholder="请选择分类" style="width: 100%">
            <el-option
              v-for="item in METRIC_CATEGORIES"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="单位" prop="unit">
          <el-select v-model="form.unit" placeholder="请选择单位" style="width: 100%">
            <el-option
              v-for="item in METRIC_UNITS"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" placeholder="请选择状态" style="width: 100%">
            <el-option
              v-for="item in METRIC_STATUSES"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="负责人" prop="owner">
          <el-select v-model="form.owner" placeholder="请选择负责人" style="width: 100%">
            <el-option
              v-for="item in METRIC_OWNERS"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="业务定义" prop="definition">
          <el-input
            v-model="form.definition"
            type="textarea"
            :rows="3"
            placeholder="请输入业务定义"
          />
        </el-form-item>
        <el-form-item label="计算口径" prop="formula">
          <el-input
            v-model="form.formula"
            type="textarea"
            :rows="3"
            placeholder="请输入计算口径"
          />
        </el-form-item>
        <el-form-item label="关联维度">
          <el-select
            v-model="form.dimensions"
            multiple
            placeholder="请选择关联维度"
            style="width: 100%"
          >
            <el-option
              v-for="item in DIMENSION_OPTIONS"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="submitting" @click="handleSubmit">提交</el-button>
          <el-button @click="handleCancel">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.metric-create {
  padding: 16px;

  .form-card {
    .card-header {
      display: flex;
      align-items: center;
      gap: 12px;

      .card-title {
        font-size: 16px;
        font-weight: 600;
      }
    }
  }

  .metric-form {
    max-width: 720px;
  }
}
</style>
