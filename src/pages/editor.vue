<!-- src/views/EditorView.vue -->
<template>
  <v-container fluid class="fill-height pa-0">
    <BlocklyEditor @change="onWorkspaceChange" />
  </v-container>
</template>

<script setup lang="ts">
import BlocklyEditor from '@/components/BlocklyEditor.vue'
import * as Blockly from 'blockly'

function onWorkspaceChange(workspace: Blockly.WorkspaceSvg) {
  // we'll generate code here later
}
</script>