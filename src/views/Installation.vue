<script setup lang="ts">
const cloudGuides = [
  { platform: '阿里云 ECS', step: '安全组 → 入方向 → 添加规则', ports: '9597, 9598', protocol: 'TCP', link: 'https://help.aliyun.com/document_detail/25471.html' },
  { platform: '腾讯云 CVM', step: '安全组 → 入站规则 → 添加规则', ports: '9597, 9598', protocol: 'TCP', link: 'https://cloud.tencent.com/document/product/213/39739' },
  { platform: 'AWS EC2', step: '安全组 → 入站规则 → 添加规则', ports: '9597, 9598', protocol: 'TCP', link: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html' },
  { platform: '华为云 ECS', step: '安全组 → 入方向 → 添加规则', ports: '9597, 9598', protocol: 'TCP', link: 'https://support.huaweicloud.com/usermanual-ecs/ecs_03_0142.html' },
]

const selfFirewall = [
  { os: 'Ubuntu / Debian (ufw)', cmd: 'sudo ufw allow 9597/tcp\nsudo ufw allow 9598/tcp\nsudo ufw reload' },
  { os: 'CentOS / RHEL (firewalld)', cmd: 'sudo firewall-cmd --add-port=9597/tcp --permanent\nsudo firewall-cmd --add-port=9598/tcp --permanent\nsudo firewall-cmd --reload' },
  { os: 'Linux (iptables)', cmd: 'sudo iptables -A INPUT -p tcp --dport 9597 -j ACCEPT\nsudo iptables -A INPUT -p tcp --dport 9598 -j ACCEPT' },
]

function copyCmd() {
  navigator.clipboard.writeText('curl -fsSL https://prerender.websitetool.cn/install.sh | bash')
}
</script>

<template>
  <div class="install-page">
    <!-- Hero -->
    <section class="hero">
      <h1 class="gradient-text">一键安装</h1>
      <p class="subtitle">复制命令到服务器终端，自动完成部署</p>
    </section>

    <!-- One-Click Install -->
    <section class="section">
      <div class="container">
        <div class="install-card">
          <div class="card-label">🚀 一分钟部署</div>
          <div class="command-box">
            <code>curl -fsSL https://prerender.websitetool.cn/install.sh | bash</code>
            <button class="copy-btn" @click="copyCmd">复制</button>
          </div>
          <div class="auto-detect">
            <p>脚本自动检测：</p>
            <span class="tag">有 Docker → Docker Compose</span>
            <span class="tag">有 Go + Node → 源码构建</span>
            <span class="tag">纯净环境 → 预编译二进制</span>
          </div>
        </div>

        <div class="steps">
          <div class="step">
            <div class="step-num">1</div>
            <div>
              <h3>连接服务器</h3>
              <p>SSH 登录到你的 Linux 服务器</p>
            </div>
          </div>
          <div class="step">
            <div class="step-num">2</div>
            <div>
              <h3>粘贴命令</h3>
              <p>粘贴上面的一键安装命令，回车执行</p>
            </div>
          </div>
          <div class="step">
            <div class="step-num">3</div>
            <div>
              <h3>开放端口</h3>
              <p>按下方指引配置防火墙 / 安全组</p>
            </div>
          </div>
          <div class="step">
            <div class="step-num">4</div>
            <div>
              <h3>访问控制台</h3>
              <p>浏览器打开 http://服务器IP:9597</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Firewall Config -->
    <section class="section dark">
      <div class="container">
        <h2 class="section-title">防火墙端口配置</h2>
        <p class="section-desc">安装后需开放以下端口才能正常访问管理控制台和 API</p>

        <div class="port-table">
          <div class="port-row header"><span>端口</span><span>服务</span><span>必需?</span></div>
          <div class="port-row"><span class="port">9597</span><span>管理控制台 (Web)</span><span class="yes">✅ 必需</span></div>
          <div class="port-row"><span class="port">9598</span><span>API 服务</span><span class="yes">✅ 必需</span></div>
          <div class="port-row"><span class="port">6379</span><span>Redis</span><span class="no">内网即可</span></div>
          <div class="port-row"><span class="port">80/443</span><span>Nginx (可选)</span><span class="no">按需</span></div>
        </div>

        <h3 class="sub-title">系统防火墙</h3>
        <div v-for="fw in selfFirewall" :key="fw.os" class="cmd-card">
          <h4>{{ fw.os }}</h4>
          <pre><code>{{ fw.cmd }}</code></pre>
        </div>

        <h3 class="sub-title">云平台安全组</h3>
        <div class="cloud-grid">
          <div v-for="g in cloudGuides" :key="g.platform" class="cloud-card">
            <h4>{{ g.platform }}</h4>
            <p><strong>操作:</strong> {{ g.step }}</p>
            <p><strong>端口:</strong> {{ g.ports }} / {{ g.protocol }}</p>
            <a :href="g.link" target="_blank">查看文档 →</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Verify -->
    <section class="section">
      <div class="container">
        <h2 class="section-title">验证安装</h2>
        <p class="section-desc">执行以下命令确认服务正常运行</p>
        <div class="cmd-card">
          <pre><code># 检查服务状态
curl http://localhost:9598/api/v1/health

# 预期返回:
# {"code":200,"message":"success","data":{"status":"running","redis_status":"connected"}}

# 访问管理控制台
# 浏览器打开: http://你的服务器IP:9597
# 默认账号: admin / 123456</code></pre>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero { padding: 60px 20px; text-align: center; }
.hero h1 { font-size: 3rem; margin-bottom: 12px; }
.subtitle { font-size: 1.2rem; color: var(--cyber-text-secondary); }

.section { padding: 60px 0; }
.section.dark { background: rgba(0,0,0,0.2); }

.install-card {
  max-width: 750px; margin: 0 auto 48px;
  background: rgba(0,255,136,0.06); border: 1px solid var(--cyber-primary);
  border-radius: 12px; padding: 32px;
}
.card-label { font-size: 0.85rem; color: var(--cyber-primary); text-transform: uppercase; letter-spacing: 2px; margin-bottom: 16px; }

.command-box {
  display: flex; gap: 12px; align-items: center;
  background: rgba(0,0,0,0.6); border-radius: 8px; padding: 16px 20px; margin-bottom: 16px;
}
.command-box code { flex: 1; font-size: 1rem; color: var(--cyber-primary); font-family: 'Courier New', monospace; }
.copy-btn {
  background: var(--cyber-primary); color: #000; border: none;
  padding: 8px 20px; border-radius: 4px; cursor: pointer; font-weight: bold;
}
.copy-btn:hover { box-shadow: 0 0 15px var(--cyber-primary); }

.auto-detect { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
.auto-detect p { color: var(--cyber-text-secondary); font-size: 0.9rem; margin: 0; }
.tag {
  background: rgba(0,255,136,0.12); color: var(--cyber-primary);
  padding: 4px 12px; border-radius: 4px; font-size: 0.85rem;
}

.steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; margin-top: 32px; }
.step { display: flex; gap: 16px; align-items: flex-start; }
.step-num {
  width: 40px; height: 40px; min-width: 40px;
  background: var(--cyber-primary); color: #000; font-weight: bold;
  border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.2rem;
}
.step h3 { font-size: 1.1rem; margin-bottom: 4px; }
.step p { font-size: 0.9rem; color: var(--cyber-text-secondary); }

.section-title { font-size: 2rem; text-align: center; margin-bottom: 12px; }
.section-desc { text-align: center; color: var(--cyber-text-secondary); margin-bottom: 32px; }
.sub-title { font-size: 1.3rem; margin: 40px 0 20px; color: var(--cyber-text-primary); }

.port-table { margin-bottom: 32px; }
.port-row { display: grid; grid-template-columns: 120px 1fr 100px; gap: 16px; padding: 14px 20px; border-bottom: 1px solid rgba(0,255,136,0.12); }
.port-row.header { color: var(--cyber-primary); font-weight: bold; border-bottom: 2px solid var(--cyber-primary); }
.port { font-weight: bold; color: var(--cyber-primary); font-family: monospace; }
.yes { color: #52c41a; }
.no { color: var(--cyber-text-secondary); }

.cmd-card {
  background: rgba(0,0,0,0.5); border: 1px solid rgba(0,255,136,0.2);
  border-radius: 8px; padding: 20px; margin-bottom: 16px;
}
.cmd-card h4 { font-size: 1rem; margin-bottom: 12px; color: var(--cyber-primary); }
.cmd-card pre { margin: 0; }
.cmd-card code { font-size: 0.9rem; color: var(--cyber-primary); white-space: pre-wrap; }

.cloud-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; }
.cloud-card {
  background: rgba(26,26,46,0.8); border: 1px solid rgba(0,255,136,0.2);
  border-radius: 8px; padding: 20px; transition: all 0.3s;
}
.cloud-card:hover { border-color: var(--cyber-primary); }
.cloud-card h4 { color: var(--cyber-primary); margin-bottom: 12px; }
.cloud-card p { font-size: 0.9rem; color: var(--cyber-text-secondary); margin-bottom: 6px; }
.cloud-card a { color: var(--cyber-accent); font-size: 0.9rem; }

@media (max-width: 768px) {
  .command-box { flex-direction: column; }
  .command-box code { text-align: center; }
  .port-row { grid-template-columns: 1fr 1fr; font-size: 0.9rem; }
}
</style>
