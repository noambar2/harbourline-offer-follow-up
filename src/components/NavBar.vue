<script setup lang="ts">
import { ref } from 'vue'
import AppIcon from './AppIcon.vue'
import { role, roleLabels, type Role } from '@/stores/role'

const roles = Object.keys(roleLabels) as Role[]

// The search is part of the shared top bar; this mockup has no applicant records to open from it.
const navQuery = ref('')

function onSearch() {
  navQuery.value = ''
}
</script>

<template>
  <header class="navbar">
    <RouterLink to="/" class="logo" aria-label="Harbourline Admissions · Offer follow-up">
      <svg class="mark" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="currentColor" />
        <path d="M10 8v13M22 8v13M10 14.5h12" stroke="#fff" stroke-width="3" stroke-linecap="round" />
        <path d="M7 25.5c1.5-1.3 3-1.3 4.5 0s3 1.3 4.5 0 3-1.3 4.5 0 3 1.3 4.5 0" stroke="#5fc4e8" stroke-width="1.8" fill="none" stroke-linecap="round" />
      </svg>
      <span>Harbourline <b>Admissions</b></span>
    </RouterLink>
    <span class="product">Offer follow-up</span>
    <div class="actions">
      <div class="role-switch" title="This mockup has no login — pick a role to see the screens as that role">
        <span>View as:</span>
        <button v-for="r in roles" :key="r" :class="{ active: role === r }" @click="role = r">
          {{ roleLabels[r] }}
        </button>
      </div>
      <form class="search nav-search" @submit.prevent="onSearch">
        <AppIcon name="search" :size="18" />
        <input v-model="navQuery" type="text" placeholder="Search by ID or name" />
      </form>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 48px;
  height: 56px;
  padding: 0 20px;
  background: var(--c-surface);
}
.logo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  font-weight: 600;
  color: var(--c-brand);
  text-decoration: none;
  white-space: nowrap;
}
.logo b {
  font-weight: 700;
}
.product {
  margin-inline-start: -32px;
  padding-inline-start: 16px;
  border-inline-start: 1px solid var(--c-border);
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
  color: var(--c-primary-dark);
  white-space: nowrap;
}
.actions {
  margin-inline-start: auto;
  display: flex;
  align-items: center;
  gap: 10px;
}
.role-switch {
  display: flex;
  align-items: center;
  gap: 2px;
  height: 32px;
  padding: 0 4px 0 10px;
  border: 1px dashed #b9c6ea;
  border-radius: 16px;
  font-size: 12px;
  color: var(--c-muted);
}
.role-switch span {
  margin-inline-end: 4px;
  white-space: nowrap;
}
.role-switch button {
  height: 24px;
  white-space: nowrap;
  padding: 0 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  color: var(--c-muted-2);
}
.role-switch button.active {
  background: var(--c-primary);
  color: #fff;
}
.nav-search {
  width: 240px;
}
</style>
