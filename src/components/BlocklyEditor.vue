<template>
  <div ref="blocklyDiv" class="blockly-container"></div>
</template>

<script lang="ts" setup>
  import { onMounted, onBeforeUnmount, ref } from 'vue';
  import * as Blockly from 'blockly';
  import '@/blockly/blocks';
  import { toolbox } from '@/blockly/toolbox';
  import { blokitoTheme } from '@/blockly/theme';

  const blocklyDiv = ref<HTMLDivElement | null>(null);
  let workspace: Blockly.WorkspaceSvg | null = null;

  const emit = defineEmits<{
    change: [workspace: Blockly.WorkspaceSvg]
  }>();

  onMounted(() => {
    if (!blocklyDiv.value) return;

    workspace = Blockly.inject(blocklyDiv.value, {
      toolbox,
      theme: blokitoTheme,
      trashcan: true,
      zoom: { controls: true, wheel: true },
      grid: { spacing: 20, length: 3, colour: '#ccc', snap: true },
    });

    workspace.addChangeListener(() => {
      if (workspace) emit('change', workspace);
    });
  });

  onBeforeUnmount(() => {
    workspace?.dispose();
  });

  defineExpose({ getWorkspace: () => workspace });
</script>

<style scoped>
.blockly-container {
  height: 100%;
  width: 100%;
}
</style>