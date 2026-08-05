<template>
  <div class="metric-form">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="rules"
      label-width="120px"
      class="max-w-2xl"
      @submit.prevent="handleSubmit"
    >
      <el-form-item label="指标编码" prop="code">
        <el-input
          v-model="formData.code"
          :disabled="isEdit"
          placeholder="请输入指标编码，如 M_001"
          maxlength="20"
          show-word-limit
        />
      </el-form-item>

      <el-form-item label="指标名称" prop="name">
        <el-input
          v-model="formData.name"
          placeholder="请输入指标名称"
          maxlength="50"
          show-word-limit
        />
      </el-form-item>

      <el-form-item label="分类" prop="category">
        <el-select v-model="formData.category" placeholder="请选择分类" class="w-full">
          <el-option
            v-for="item in CATEGORY_OPTIONS"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="单位" prop="unit">
        <el-select v-model="formData.unit" placeholder="请选择单位" class="w-full">
          <el-option
            v-for="item in UNIT_OPTIONS"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="状态" prop="status">
        <el-select v-model="formData.status" placeholder="请选择状态" class="w-full">
          <el-option label="草稿" value="draft" />
          <el-option label="已发布" value="published" />
          <el-option label="已归档" value="archived" />
        </el-select>
      </el-form-item>

      <el-form-item label="负责人" prop="owner">
        <el-select v-model="formData.owner" placeholder="请选择负责人" class="w-full">
          <el-option
            v-for="item in OWNER_OPTIONS"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="业务定义" prop="definition">
        <el-input
          v-model="formData.definition"
          type="textarea"
          :rows="4"
          placeholder="请输入业务定义（10-500 字符）"
          maxlength="500"
          show-word-limit
        />
      </el-form-item>

      <el-form-item label="计算口径" prop="formula">
        <el-input
          v-model="formData.formula"
          type="textarea"
          :rows="4"
          placeholder="请输入计算公式 / SQL 片段（10-1000 字符）"
          maxlength="1000"
          show-word-limit
        />
      </el-form-item>

      <el-form-item label="关联维度" prop="dimensions">
        <el-select
          v-model="formData.dimensions"
          multiple
          placeholder="请选择关联维度（至多 10 项）"
          class="w-full"
          :multiple-limit="10"
        >
          <el-option
            v-for="item in DIMENSION_OPTIONS"
            :key="item.dimCode"
            :label="item.dimName"
            :value="item.dimCode"
          />
        </el-select>
      </el-form-item>

      <el-form-item>
        <div class="flex gap-4">
          <el-button
            type="primary"
            :loading="submitting"
            :disabled="submitting"
            @click="handleSubmit"
          >
            {{ isEdit ? '保存' : '提交' }}
          </el-button>
          <el-button :disabled="submitting" @click="handleCancel">取消</el-button>
        </div>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage, type FormInstance, type FormRules } from 'element-plus';
import {
  CATEGORY_OPTIONS,
  UNIT_OPTIONS,
  OWNER_OPTIONS,
  DIMENSION_OPTIONS,
  createMetric,
  updateMetric,
  type MetricItem,
} from '@/api/metrics';

interface Props {
  /** 是否为编辑模式 */
  isEdit: boolean;
  /** 编辑模式下预填的数据 */
  initialData?: MetricItem | null;
}

const props = withDefaults(defineProps<Props>(), {
  initialData: null,
});

const router = useRouter();
const formRef = ref<FormInstance>();
const submitting = ref(false);

const formData = reactive({
  code: props.initialData?.code ?? '',
  name: props.initialData?.name ?? '',
  category: props.initialData?.category ?? '',
  unit: props.initialData?.unit ?? '',
  status: props.initialData?.status ?? 'draft',
  owner: props.initialData?.owner ?? '',
  definition: props.initialData?.definition ?? '',
  formula: props.initialData?.formula ?? '',
  dimensions: props.initialData?.dimensions.map((d) => d.dimCode) ?? [],
});

const rules: FormRules = {
  code: [
    { required: true, message: '请输入指标编码', trigger: 'blur' },
    { pattern: /^[A-Za-z0-9_]+$/, message: '仅支持字母、数字、下划线', trigger: 'blur' },
  ],
  name: [
    { required: true, message: '请输入指标名称', trigger: 'blur' },
    { min: 2, max: 50, message: '长度需在 2-50 字符之间', trigger: 'blur' },
  ],
  category: [{ required: true, message: '请选择分类', trigger: 'change' }],
  unit: [{ required: true, message: '请选择单位', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
  owner: [{ required: true, message: '请选择负责人', trigger: 'change' }],
  definition: [
    { required: true, message: '请输入业务定义', trigger: 'blur' },
    { min: 10, max: 500, message: '长度需在 10-500 字符之间', trigger: 'blur' },
  ],
  formula: [
    { required: true, message: '请输入计算口径', trigger: 'blur' },
    { min: 10, max: 1000, message: '长度需在 10-1000 字符之间', trigger: 'blur' },
  ],
  dimensions: [
    {
      type: 'array',
      max: 10,
      message: '至多选择 10 个维度',
      trigger: 'change',
    },
  ],
};

const handleSubmit = async () => {
  if (submitting.value) return;
  if (!formRef.value) return;

  const valid = await formRef.value.validate().catch(() => false);
  if (!valid) {
    // 滚动到第一个错误字段
    const firstError = formRef.value?.fields.find((f) => f.validateState === 'error');
    firstError?.$el?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
    return;
  }

  submitting.value = true;
  try {
    const payload = {
      name: formData.name,
      category: formData.category,
      unit: formData.unit,
      status: formData.status,
      owner: formData.owner,
      definition: formData.definition,
      formula: formData.formula,
      dimensions: formData.dimensions.map((dimCode) => {
        const dim = DIMENSION_OPTIONS.find((d) => d.dimCode === dimCode);
        return { dimCode, dimName: dim?.dimName ?? dimCode };
      }),
    };

    if (props.isEdit && props.initialData) {
      await updateMetric(props.initialData.code, payload);
      ElMessage.success('保存成功');
      router.push(`/metric-management/${props.initialData.code}`);
    } else {
      const created = await createMetric({ ...payload, code: formData.code });
      ElMessage.success('创建成功');
      router.push(`/metric-management/${created.code}`);
    }
  } catch (err) {
    console.error('提交失败:', err);
    ElMessage.error('提交失败，请稍后重试');
  } finally {
    submitting.value = false;
  }
};

const handleCancel = () => {
  if (props.isEdit && props.initialData) {
    router.push(`/metric-management/${props.initialData.code}`);
  } else {
    router.push('/metric-management');
  }
};
</script>

<style scoped>
.metric-form {
  width: 100%;
}
</style>