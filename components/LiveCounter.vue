<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <div class="live-counter">
    <div class="live-counter__value">{{ count }}</div>
    <button type="button" @click="count++">Нажми меня</button>
    <p class="live-counter__hint">
      Клик меняешь данные (<code>count</code>) — интерфейс пересчитывается сам.
    </p>
  </div>
</template>

<style scoped>
.live-counter {
  border: 1px solid rgba(148, 163, 184, 0.45);
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  background: rgba(15, 23, 42, 0.04);
}
.live-counter__value {
  font-size: 3rem;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 12px;
}
.live-counter button {
  cursor: pointer;
  border: 0;
  border-radius: 999px;
  padding: 10px 22px;
  font-size: 1rem;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(90deg, #06b6d4, #8b5cf6);
}
.live-counter__hint {
  margin-top: 12px;
  font-size: 0.85em;
  opacity: 0.75;
}
</style>
