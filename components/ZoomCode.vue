<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue'

const zoomed = ref(false)
const copied = ref(false)
const rootEl = ref<HTMLElement | null>(null)
const downPos = ref<{ x: number, y: number } | null>(null)
let copiedTimer: ReturnType<typeof setTimeout> | undefined

function onPointerDown(e: PointerEvent) {
  downPos.value = { x: e.clientX, y: e.clientY }
}
// Slidev отключает шорткаты (стрелки) при фокусе на BUTTON/A.
// После взаимодействий с кодом возвращаем фокус на BODY и сбрасываем
// выделение, иначе стрелки дальше не листают слайды.
function releaseFocus() {
  window.getSelection()?.removeAllRanges()
  const a = document.activeElement as HTMLElement | null
  if (a && a !== document.body)
    a.blur()
}
function open(e?: Event) {
  // Клик по любой кнопке (копирование) не должен открывать зум.
  if ((e?.target as HTMLElement | undefined)?.closest?.('button'))
    return
  // Не увеличиваем после drag: пользователь выделял текст для копирования.
  // Обычный клик (без движения) увеличивает, даже если старое выделение ещё висит.
  const me = e as MouseEvent | undefined
  const moved = downPos.value && me
    ? Math.abs(me.clientX - downPos.value.x) + Math.abs(me.clientY - downPos.value.y)
    : 0
  const sel = window.getSelection()
  if (sel && sel.toString().trim() && moved > 6)
    return
  zoomed.value = true
  nextTick(releaseFocus)
}
function close() {
  zoomed.value = false
  releaseFocus()
}
function onBoxClick(e: MouseEvent) {
  const moved = downPos.value
    ? Math.abs(e.clientX - downPos.value.x) + Math.abs(e.clientY - downPos.value.y)
    : 0
  if (moved <= 6)
    releaseFocus()
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
}
async function copyCode() {
  const pre = rootEl.value?.querySelector('pre')
  const text = pre?.innerText || pre?.textContent || ''
  if (!text)
    return
  try {
    await navigator.clipboard.writeText(text)
  }
  catch {
    const ta = document.createElement('textarea')
    ta.value = text
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
  copied.value = true
  clearTimeout(copiedTimer)
  copiedTimer = setTimeout(() => (copied.value = false), 1600)
  releaseFocus()
}

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  clearTimeout(copiedTimer)
})
</script>

<template>
  <div ref="rootEl" class="zoom-root">
    <div class="zoom-preview" title="Клик — увеличить (выделение текста работает как обычно)" @mousedown="onPointerDown" @click.stop="open">
      <span class="zoom-hint">клик — увеличить</span>
      <button
        type="button"
        class="zoom-copy"
        title="Скопировать код"
        @click.stop.prevent="copyCode"
      >
        {{ copied ? 'Скопировано ✓' : 'Копировать' }}
      </button>
      <slot />
    </div>

    <div v-if="zoomed" class="zoom-overlay" @click.stop="close">
      <div class="zoom-box" @mousedown="onPointerDown" @click.stop="onBoxClick">
        <div class="zoom-actions">
          <button
            type="button"
            class="zoom-btn"
            @click.stop.prevent="copyCode"
          >
            {{ copied ? 'Скопировано ✓' : 'Копировать' }}
          </button>
          <button type="button" class="zoom-btn" @click.stop="close">✕ Esc</button>
        </div>
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.zoom-preview {
  position: relative;
  cursor: zoom-in;
  border-radius: 12px;
  transition: outline-color 0.15s ease;
  outline: 2px solid transparent;
  outline-offset: 2px;
}
.zoom-preview:hover {
  outline-color: rgba(34, 211, 238, 0.55);
}
/* Slidev добавляет к блоку свою кнопку Copy в верхний правый угол:
   прячем её внутри ZoomCode, чтобы не пересекалась с нашими кнопками. */
.zoom-preview :deep(.slidev-code-copy),
.zoom-box :deep(.slidev-code-copy) {
  display: none !important;
}
.zoom-hint {
  position: absolute;
  top: 8px;
  right: 10px;
  z-index: 2;
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(5, 8, 22, 0.75);
  color: #a5f3fc;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s ease;
}
.zoom-preview:hover .zoom-hint {
  opacity: 1;
}
.zoom-copy {
  position: absolute;
  top: 8px;
  left: 10px;
  z-index: 2;
  padding: 3px 12px;
  border-radius: 999px;
  border: 1px solid rgba(103, 232, 249, 0.5);
  background: rgba(5, 8, 22, 0.8);
  color: #e0f2fe;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.15s ease;
}
.zoom-preview:hover .zoom-copy {
  opacity: 1;
}
.zoom-copy:hover {
  background: rgba(8, 47, 73, 0.95);
}
.zoom-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 28px;
  background: rgba(3, 5, 14, 0.88);
  backdrop-filter: blur(4px);
  cursor: zoom-out;
}
.zoom-box {
  position: relative;
  width: 96%;
  max-height: 100%;
  overflow: auto;
  cursor: default;
}
.zoom-box :deep(pre) {
  font-size: 1.45rem;
  line-height: 1.65;
  padding: 28px 32px;
  border-radius: 16px;
  border: 1px solid rgba(103, 232, 249, 0.35);
  max-height: calc(100vh - 120px);
  overflow: auto;
}
.zoom-actions {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 2;
  display: flex;
  gap: 8px;
}
.zoom-btn {
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid rgba(103, 232, 249, 0.5);
  background: rgba(5, 8, 22, 0.85);
  color: #e0f2fe;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
}
.zoom-btn:hover {
  background: rgba(8, 47, 73, 0.95);
}
@media (prefers-reduced-motion: reduce) {
  .zoom-preview,
  .zoom-hint,
  .zoom-copy {
    transition: none;
  }
}
</style>
