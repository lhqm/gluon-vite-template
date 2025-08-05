<script setup>
import {onMounted, ref} from 'vue'

defineProps({
  msg: String,
  info: Object
})

const count = ref(0)
</script>

<template>
  <h1>{{ msg }}</h1>
  <p>Runtime Environment：</p>
  <span class="label-green">自选择内核:{{info.browserType}}</span>
  <span class="label-green">自选择浏览器:{{info.product}}</span>
  <span class="label-green">内核版本:{{info.browser}}</span>
  <span class="label-yellow">JS执行引擎:{{info.browserType === 'firefox' ? 'SpiderMonkey' : 'V8'}}</span>
  <span class="label-yellow">Node运行时版本:{{info.node}}</span>
  <div class="card">
    <button type="button" @click="count++">count is {{ count }}</button>
    <p>
      Edit
      <code>components/HelloWorld.vue</code> to test HMR
    </p>
  </div>

  <p>
    Check out
    <a href="https://vuejs.org/guide/quick-start.html#local" target="_blank"
      >create-vue</a
    >, the official Vue + Vite starter
  </p>
  <p>
    Learn more about IDE Support for Vue in the
    <a
      href="https://vuejs.org/guide/scaling-up/tooling.html#ide-support"
      target="_blank"
      >Vue Docs Scaling up Guide</a
    >.
  </p>
  <p class="read-the-docs">Click on the Vite and Vue logos to learn more</p>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
.label-green{
  background-color: rgba(38, 190, 124, 0.4);
  border-radius: 3px;
  margin-right: .5rem;
}
.label-yellow{
  background-color: rgb(208, 197, 5, 0.4);
  border-radius: 3px;
  margin-right: .5rem;
}
</style>
