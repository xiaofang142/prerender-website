<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import AppIcon from '../components/AppIcon.vue'
import { computed } from 'vue'

const { t, tm, rt } = useI18n()

const INSTALL_CMD = 'curl -fsSL https://prerender.websitetool.cn/install.sh | bash'

function copyCmd() {
  navigator.clipboard.writeText(INSTALL_CMD)
}

const tags = computed(() => tm('installation.quickStart.tags') as unknown as string[])

const steps = computed(() =>
  tm('installation.quickStart.steps') as unknown as { title: string; desc: string }[],
)

const reqRows = computed(() =>
  tm('installation.requirements.rows') as unknown as {
    component: string
    minimum: string
    recommended: string
  }[],
)

const SCRIPTS = ['build.sh', 'install.sh', 'start.sh']

const scriptRows = computed(() => {
  const rows = tm('installation.scripts.rows') as unknown as Record<string, { role: string; desc: string }>
  return SCRIPTS.map((script) => ({
    script,
    role: String(rt(rows[script]?.role ?? '')),
    desc: String(rt(rows[script]?.desc ?? '')),
  }))
})

const SVC_ACTIONS: { action: string; cmd: string }[] = [
  { action: 'start', cmd: './start.sh start' },
  { action: 'restart', cmd: './start.sh restart' },
  { action: 'stop', cmd: './start.sh stop' },
  { action: 'status', cmd: './start.sh status' },
]

const svcActions = computed(() =>
  SVC_ACTIONS.map(({ action, cmd }) => ({
    action,
    cmd,
    title: t(`installation.services.actions.${action}`),
  })),
)

const svcPorts = computed(() =>
  tm('installation.services.rows') as unknown as { service: string; port: string; desc: string }[],
)

const fwRows = computed(() =>
  tm('installation.firewall.rows') as unknown as {
    port: string
    service: string
    required: string
    openToPublic: boolean
  }[],
)

// 系统防火墙命令本身无中文文案，保持静态数据
const selfFirewall = [
  { os: 'Ubuntu / Debian (ufw)', cmd: 'sudo ufw allow 9597/tcp\nsudo ufw allow 9598/tcp\nsudo ufw reload' },
  { os: 'CentOS / RHEL (firewalld)', cmd: 'sudo firewall-cmd --add-port=9597/tcp --permanent\nsudo firewall-cmd --add-port=9598/tcp --permanent\nsudo firewall-cmd --reload' },
  { os: 'Linux (iptables)', cmd: 'sudo iptables -A INPUT -p tcp --dport 9597 -j ACCEPT\nsudo iptables -A INPUT -p tcp --dport 9598 -j ACCEPT' },
]

const CLOUD_GUIDES = [
  {
    key: 'aliyun',
    ports: '9597, 9598',
    protocol: 'TCP',
    link: 'https://help.aliyun.com/document_detail/25471.html',
  },
  {
    key: 'tencent',
    ports: '9597, 9598',
    protocol: 'TCP',
    link: 'https://cloud.tencent.com/document/product/213/39739',
  },
  {
    key: 'aws',
    ports: '9597, 9598',
    protocol: 'TCP',
    link: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html',
  },
  {
    key: 'huawei',
    ports: '9597, 9598',
    protocol: 'TCP',
    link: 'https://support.huaweicloud.com/usermanual-ecs/ecs_03_0142.html',
  },
] as const

const cloudGuides = computed(() =>
  CLOUD_GUIDES.map(({ key, ports, protocol, link }) => ({
    platform: t(`installation.firewall.cloudGuides.${key}.platform`),
    step: t(`installation.firewall.cloudGuides.${key}.step`),
    ports,
    protocol,
    link,
  })),
)

const verifyCards = computed(() => [
  { title: t('installation.verify.status.title'), code: './start.sh status' },
  {
    title: t('installation.verify.health.title'),
    code: `curl http://localhost:9598/api/v1/health\n${t('installation.verify.health.expect')}`,
  },
  {
    title: t('installation.verify.version.title'),
    code: `curl http://localhost:9598/api/v1/version\n${t('installation.verify.version.expect')}`,
  },
  { title: t('installation.verify.console.title'), code: t('installation.verify.console.code') },
])
</script>

<template>
  <div class="install-page">
    <!-- Hero -->
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">05 — Install</p>
        <h1 class="page-title gradient-text">{{ $t('installation.hero.title') }}</h1>
        <p class="page-subtitle">{{ $t('installation.hero.subtitle') }}</p>
      </div>
    </section>

    <!-- One-Click Install -->
    <section class="section">
      <div class="container">
        <div class="install-card">
          <div class="card-label">{{ $t('installation.quickStart.label') }}</div>
          <div class="command-box">
            <code>{{ INSTALL_CMD }}</code>
            <button class="copy-btn" @click="copyCmd">{{ $t('installation.quickStart.copy') }}</button>
          </div>
          <div class="auto-detect">
            <p>{{ $t('installation.quickStart.autoDetectLabel') }}</p>
            <span v-for="tag in tags" :key="tag" class="tag">{{ tag }}</span>
          </div>
        </div>

        <div class="steps">
          <div v-for="(step, i) in steps" :key="i" class="step">
            <div class="step-num">{{ i + 1 }}</div>
            <div>
              <h3>{{ step.title }}</h3>
              <p>{{ step.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- System Requirements -->
    <section class="section dark">
      <div class="container">
        <h2 class="section-title">{{ $t('installation.requirements.title') }}</h2>
        <p class="section-desc">{{ $t('installation.requirements.subtitle') }}</p>
        <div class="req-table">
          <div class="req-row header">
            <span>{{ $t('installation.requirements.columns.component') }}</span>
            <span>{{ $t('installation.requirements.columns.minimum') }}</span>
            <span>{{ $t('installation.requirements.columns.recommended') }}</span>
          </div>
          <div v-for="r in reqRows" :key="r.component" class="req-row">
            <span class="req-label">{{ r.component }}</span>
            <span>{{ r.minimum }}</span>
            <span class="req-rec">{{ r.recommended }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Script System -->
    <section class="section">
      <div class="container">
        <h2 class="section-title">{{ $t('installation.scripts.title') }}</h2>
        <p class="section-desc">{{ $t('installation.scripts.subtitle') }}</p>
        <div class="script-table">
          <div class="script-row header">
            <span>{{ $t('installation.scripts.columns.script') }}</span>
            <span>{{ $t('installation.scripts.columns.role') }}</span>
            <span>{{ $t('installation.scripts.columns.function') }}</span>
          </div>
          <div v-for="s in scriptRows" :key="s.script" class="script-row">
            <span class="script-name">{{ s.script }}</span>
            <span class="script-role">{{ s.role }}</span>
            <span>{{ s.desc }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Directory Structure -->
    <section class="section dark">
      <div class="container">
        <h2 class="section-title">{{ $t('installation.directory.title') }}</h2>
        <p class="section-desc">{{ $t('installation.directory.subtitle') }}</p>
        <div class="cmd-card dir-card"><pre><code>{{ $t('installation.directory.tree') }}</code></pre></div>
      </div>
    </section>

    <!-- Service Management -->
    <section class="section">
      <div class="container">
        <h2 class="section-title">{{ $t('installation.services.title') }}</h2>
        <p class="section-desc">{{ $t('installation.services.subtitle') }}</p>
        <div class="svc-grid">
          <div v-for="a in svcActions" :key="a.action" class="svc-card">
            <div class="svc-icon"><AppIcon name="terminal" :size="20" /></div>
            <h4>{{ a.title }}</h4>
            <code>{{ a.cmd }}</code>
          </div>
        </div>

        <h3 class="sub-title">{{ $t('installation.services.portsTitle') }}</h3>
        <div class="port-table">
          <div class="port-row header">
            <span>{{ $t('installation.services.columns.service') }}</span>
            <span>{{ $t('installation.services.columns.port') }}</span>
            <span>{{ $t('installation.services.columns.desc') }}</span>
          </div>
          <div v-for="sp in svcPorts" :key="sp.port" class="port-row">
            <span>{{ sp.service }}</span>
            <span class="port">{{ sp.port }}</span>
            <span>{{ sp.desc }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Firewall Config -->
    <section class="section dark">
      <div class="container">
        <h2 class="section-title">{{ $t('installation.firewall.title') }}</h2>
        <p class="section-desc">{{ $t('installation.firewall.subtitle') }}</p>

        <div class="port-table">
          <div class="port-row header">
            <span>{{ $t('installation.firewall.columns.port') }}</span>
            <span>{{ $t('installation.firewall.columns.service') }}</span>
            <span>{{ $t('installation.firewall.columns.required') }}</span>
          </div>
          <div v-for="row in fwRows" :key="row.port" class="port-row">
            <span class="port">{{ row.port }}</span>
            <span>{{ row.service }}</span>
            <span :class="row.openToPublic ? 'yes' : 'no'">{{ row.required }}</span>
          </div>
        </div>

        <h3 class="sub-title">{{ $t('installation.firewall.systemTitle') }}</h3>
        <div v-for="fw in selfFirewall" :key="fw.os" class="cmd-card">
          <h4>{{ fw.os }}</h4>
          <pre><code>{{ fw.cmd }}</code></pre>
        </div>

        <h3 class="sub-title">{{ $t('installation.firewall.cloudTitle') }}</h3>
        <div class="cloud-grid">
          <div v-for="g in cloudGuides" :key="g.platform" class="cloud-card">
            <h4>{{ g.platform }}</h4>
            <p><strong>{{ $t('installation.firewall.actionLabel') }}</strong> {{ g.step }}</p>
            <p><strong>{{ $t('installation.firewall.portsLabel') }}</strong> {{ g.ports }} / {{ g.protocol }}</p>
            <a :href="g.link" target="_blank">{{ $t('installation.firewall.viewDocs') }}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Verify -->
    <section class="section">
      <div class="container">
        <h2 class="section-title">{{ $t('installation.verify.title') }}</h2>
        <p class="section-desc">{{ $t('installation.verify.subtitle') }}</p>

        <div v-for="(card, i) in verifyCards" :key="i" class="cmd-card">
          <h4>{{ card.title }}</h4>
          <pre><code>{{ card.code }}</code></pre>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.section { padding: 60px 0; }
.section.dark { background: rgba(5, 8, 12, 0.35); border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle); }

.install-card {
  max-width: 820px; margin: 0 auto 44px;
  background: linear-gradient(180deg, rgba(255,255,255,0.025), rgba(255,255,255,0) 40%), var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: 16px; padding: 26px 28px;
}
.card-label {
  font-family: var(--font-mono); font-size: 0.68rem; color: var(--accent);
  text-transform: uppercase; letter-spacing: 0.14em; margin-bottom: 14px;
}
.command-box {
  display: flex; gap: 12px; align-items: center;
  background: var(--bg-inset); border: 1px solid var(--border-subtle);
  border-radius: 10px; padding: 14px 16px; margin-bottom: 16px;
}
.command-box code {
  flex: 1; min-width: 0; font-size: 0.82rem; color: var(--text-primary); background: none;
  border: none; padding: 0; font-family: var(--font-mono); word-break: break-all;
}
.copy-btn {
  background: var(--accent); color: #04120c; border: none;
  padding: 7px 15px; border-radius: 7px; cursor: pointer; font-weight: 600; font-size: 0.8rem;
  transition: background var(--transition-fast);
}
.copy-btn:hover { background: var(--accent-hover); }

.auto-detect { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
.auto-detect p { color: var(--text-tertiary); font-size: 0.82rem; margin: 0; }
.auto-detect .tag {
  background: rgba(255,255,255,0.025); color: var(--text-secondary);
  border: 1px solid var(--border-subtle); padding: 3px 10px; border-radius: 999px; font-size: 0.76rem;
}

.steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin-top: 34px; padding-top: 28px; border-top: 1px solid var(--border-subtle); max-width: 1040px; margin-left: auto; margin-right: auto; }
.step { display: flex; gap: 14px; align-items: flex-start; }
.step-num {
  width: 30px; height: 30px; min-width: 30px;
  background: rgba(69,227,164,0.06); color: var(--accent); font-weight: 500;
  border: 1px solid rgba(69,227,164,0.25); font-family: var(--font-mono);
  border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 0.76rem;
}
.step h3 { font-size: 1.1rem; margin-bottom: 4px; }
.step p { font-size: 0.9rem; color: var(--text-secondary); }

.section-title { font-size: 2rem; text-align: center; margin-bottom: 12px; }
.section-desc { text-align: center; color: var(--text-secondary); margin-bottom: 32px; }
.sub-title { font-size: 1.3rem; margin: 40px 0 20px; color: var(--text-primary); }

.port-table { margin-bottom: 32px; }
.port-row { display: grid; grid-template-columns: 120px 1fr 100px; gap: 16px; padding: 14px 20px; border-bottom: 1px solid rgba(69,227,164,0.12); }
.port-row.header { color: var(--accent); font-weight: bold; border-bottom: 2px solid var(--accent); }
.port { font-weight: bold; color: var(--accent); font-family: monospace; }
.yes { color: #52c41a; }
.no { color: var(--text-secondary); }

.cmd-card {
  background: rgba(0,0,0,0.5); border: 1px solid rgba(69,227,164,0.2);
  border-radius: 8px; padding: 20px; margin-bottom: 16px;
}
.cmd-card h4 { font-size: 1rem; margin-bottom: 12px; color: var(--accent); }
.cmd-card pre { margin: 0; }
.cmd-card code { font-size: 0.9rem; color: var(--accent); white-space: pre-wrap; }

.cloud-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; }
.cloud-card {
  background: rgba(26,26,46,0.8); border: 1px solid rgba(69,227,164,0.2);
  border-radius: 8px; padding: 20px; transition: all 0.3s;
}
.cloud-card:hover { border-color: var(--accent); }
.cloud-card h4 { color: var(--accent); margin-bottom: 12px; }
.cloud-card p { font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 6px; }
.cloud-card a { color: var(--accent-red); font-size: 0.9rem; }

/* System Requirements */
.req-table { max-width: 800px; margin: 0 auto; }
.req-row { display: grid; grid-template-columns: 120px 1fr 1fr; gap: 16px; padding: 14px 20px; border-bottom: 1px solid rgba(69,227,164,0.12); }
.req-row.header { color: var(--accent); font-weight: bold; border-bottom: 2px solid var(--accent); }
.req-label { font-weight: bold; color: var(--text-primary); }
.req-rec { color: var(--accent); }

/* Script System */
.script-table { max-width: 800px; margin: 0 auto; }
.script-row { display: grid; grid-template-columns: 120px 160px 1fr; gap: 16px; padding: 14px 20px; border-bottom: 1px solid rgba(69,227,164,0.12); }
.script-row.header { color: var(--accent); font-weight: bold; border-bottom: 2px solid var(--accent); }
.script-name { font-family: 'Courier New', monospace; color: var(--accent); font-weight: bold; }
.script-role { color: var(--text-primary); }

/* Directory Structure */
.dir-card pre { max-height: 400px; overflow-y: auto; }

/* Service Management */
.svc-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 40px; }
.svc-card {
  background: rgba(26,26,46,0.8); border: 1px solid rgba(69,227,164,0.2);
  border-radius: 8px; padding: 24px 20px; text-align: center; transition: all 0.3s;
}
.svc-card:hover { border-color: var(--accent); transform: translateY(-2px); }
.svc-icon { font-size: 2rem; margin-bottom: 8px; }
.svc-card h4 { font-size: 1rem; margin-bottom: 12px; color: var(--text-primary); }
.svc-card code { font-size: 0.85rem; color: var(--accent); background: rgba(0,0,0,0.4); padding: 6px 12px; border-radius: 4px; }

@media (max-width: 768px) {
  .command-box { flex-direction: column; align-items: stretch; }
  .command-box code { text-align: left; }
  .steps { grid-template-columns: 1fr; gap: 18px; }
  .port-row { grid-template-columns: 1fr 1fr; font-size: 0.9rem; }
  .req-row { grid-template-columns: 1fr; font-size: 0.9rem; gap: 4px; }
  .req-row.header { display: none; }
  .req-row .req-label::before { content: '组件: '; color: var(--text-secondary); }
  .script-row { grid-template-columns: 1fr; font-size: 0.9rem; gap: 4px; }
  .script-row.header { display: none; }
  .svc-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
