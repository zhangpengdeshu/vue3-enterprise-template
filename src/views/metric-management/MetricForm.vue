<template>
  <div class="metric-form">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="120px"
      class="max-w-2xl"
      @submit.prevent
    >
      <el-form-item label="指标编码" prop="code">
        <el-input
          v-model="formData.code"
          :disabled="isEditMode"
          placeholder="请输入指标编码"
          maxlength="50"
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
            v-for="item in METRIC_CATEGORIES"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="单位" prop="unit">
        <el-select v-model="formData.unit" placeholder="请选择单位" class="w-full">
          <el-option
            v-for="item in METRIC_UNITS"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="状态" prop="status">
        <el-select v-model="formData.status" placeholder="请选择状态" class="w-full">
          <el-option
            v-for="item in METRIC_STATUSES"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="负责人" prop="owner">
        <el-select v-model="formData.owner" placeholder="请选择负责人" class="w-full">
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
        >
          <el-option
            v-for="item in METRIC_DIMENSIONS"
            :key="item.dimCode"
            :label="item.dimName"
            :value="item.dimCode"
          />
        </el-select>
      </el-form-item>

      <el-form-item>
        <div class="flex gap-4">
          <el-button type="primary" :loading="submitting" @click="handleSubmit">
            {{ isEditMode ? '保存' : '提交' }}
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
  METRIC_CATEGORIES,
  METRIC_UNITS,
  METRIC_OWNERS,
  METRIC_STATUSES,
  METRIC_DIMENSIONS,
} from './constants';
import { createMetric, updateMetric } from './mock';

/** 组件 props */
const props = defineProps<{
  /** 是否为编辑模式 */
  isEditMode: boolean;
  /** 编辑模式下预填的数据 */
  initialData?: {
    code: string;
    name: string;
    category: string;
    unit: string;
    status: string;
    owner: string;
    definition: string;
    formula: string;
    dimensions: string[];
  } | null;
}>();

const router = useRouter();

/** 表单引用 */
const formRef = ref<FormInstance>();

/** 提交 loading */
const submitting = ref(false);

/** 表单数据 */
const formData = reactive({
  code: '',
  name: '',
  category: '',
  unit: '',
  status: 'draft',
  owner: '',
  definition: '',
  formula: '',
  dimensions: [] as string[],
});

/** 编辑模式下预填数据 */
if (props.isEditMode && props.initialData) {
  Object.assign(formData, props.initialData);
}

/** 表单校验规则 */
const formRules: FormRules = {
  code: [
    { required: true, message: '请输入指标编码', trigger: 'blur' },
    { min: 2, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur' },
  ],
  name: [
    { required: true, message: '请输入指标名称', trigger: 'blur' },
    { min: 2, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur' },
  ],
  category: [{ required: true, message: '请选择分类', trigger: 'change' }],
  unit: [{ required: true, message: '请选择单位', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
  owner: [{ required: true, message: '请选择负责人', trigger: 'change' }],
  definition: [
    { required: true, message: '请输入业务定义', trigger: 'blur' },
    { min: 10, max: 500, message: '长度在 10 到 500 个字符', trigger: 'blur' },
  ],
  formula: [
    { required: true, message: '请输入计算口径', trigger: 'blur' },
    { min: 10, max: 1000, message: '长度在 10 到 1000 个字符', trigger: 'blur' },
  ],
  dimensions: [
    {
      validator: (_rule, value: string[], callback) => {
        if (value && value.length > 10) {
          callback(new Error('至多选择 10 个维度'));
        } else {
          callback();
        }
      },
      trigger: 'change',
    },
  ],
};

/** 提交处理 */
const handleSubmit = async () => {
  if (!formRef.value) return;
  try {
    await formRef.value.validate();
  } catch {
    // 校验失败，滚动到第一个错误字段
    const firstErrorField = Object.keys(formRef.value.fields)[0];
    if (firstErrorField) {
      formRef.value.scrollToField(firstErrorField);
    }
    return;
  }

  submitting.value = true;
  try {
    const payload = {
      code: formData.code,
      name: formData.name,
      category: formData.category,
      unit: formData.unit,
      status: formData.status as 'draft' | 'published' | 'archived',
      owner: formData.owner,
      definition: formData.definition,
      formula: formData.formula,
      dimensions: formData.dimensions.map((dimCode) => {
        const dim = METRIC_DIMENSIONS.find((item) => item.dimCode === dimCode);
        return { dimCode, dimName: dim?.dimName ?? dimCode };
      }),
    };

    if (props.isEditMode) {
      await updateMetric(formData.code, payload);
      ElMessage.success('保存成功');
      router.push(`/metric-management/${formData.code}`);
    } else {
      const created = await createMetric(payload);
      ElMessage.success('创建成功');
      router.push(`/metric-management/${created.code}`);
    }
  } catch (error) {
    console.error('提交失败:', error);
    ElMessage.error(props.isEditMode ? '保存失败，请重试' : '创建失败，请重试');
  } finally {
    submitting.value = false;
  }
};

/** 取消处理 */
const handleCancel = () => {
  if (props.isEditMode) {
    router.push(`/metric-management/${formData.code}`);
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