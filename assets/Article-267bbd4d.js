import{d as C,m as T,u as k,c as a,p as R,a as y,b as e,f as S,w as g,t as r,l as L,F as W,h as H,i as M,o as p,e as u,k as I,_ as D}from"./index-cb47f0db.js";function F(f,m){var o;return((o=c[f])==null?void 0:o[m])??null}const c={"spa-seo":{date:"2026-01-01",zh:{title:"前后端分离架构下的SEO挑战",subtitle:"SPA应用如何解决搜索引擎爬虫兼容性问题",category:"SEO优化",content:`
      <h2>前后端分离架构的SEO困境</h2>
      <p>在现代化的Web开发中，前后端分离架构（SPA - 单页应用）已成为主流。React、Vue、Angular等框架带来了极佳的开发体验，但同时也带来了显著的SEO挑战。</p>

      <h3>爬虫兼容性问题</h3>
      <p>搜索引擎爬虫无法执行JavaScript，这意味着传统搜索引擎爬虫难以解析动态生成的内容。</p>
      <ul>
        <li>首屏加载延迟：SPA应用需要先加载JavaScript再渲染内容，影响爬虫抓取效率</li>
        <li>内容索引不完整：动态路由和异步加载的内容可能无法被完整索引</li>
        <li>元数据更新滞后：页面标题和描述等元数据可能无法及时更新</li>
      </ul>

      <h3>Prerender Shield的解决方案</h3>
      <p>Prerender Shield通过智能识别搜索引擎爬虫，自动将动态页面渲染为静态HTML返回，从根本上解决了这个问题。</p>

      <h3>实现原理</h3>
      <p>当检测到搜索引擎爬虫访问时，Prerender Shield会：</p>
      <ol>
        <li>拦截爬虫请求</li>
        <li>使用Headless Chromium渲染完整页面</li>
        <li>提取渲染后的HTML内容</li>
        <li>返回静态HTML给爬虫</li>
      </ol>
    `},en:{title:"SEO Challenges in Frontend-Backend Separation",subtitle:"How SPA applications can solve search engine crawler compatibility issues",category:"SEO",content:`
      <h2>The SEO Dilemma of Frontend-Backend Separation</h2>
      <p>In modern web development, frontend-backend separation (SPA - Single Page Application) has become the mainstream architecture. Frameworks like React, Vue and Angular deliver an excellent development experience, but they also introduce significant SEO challenges.</p>

      <h3>Crawler Compatibility Issues</h3>
      <p>Search engine crawlers cannot execute JavaScript, which means traditional crawlers struggle to parse dynamically generated content.</p>
      <ul>
        <li>First-paint delay: SPAs must load JavaScript before rendering content, hurting crawl efficiency</li>
        <li>Incomplete indexing: dynamic routes and asynchronously loaded content may never be fully indexed</li>
        <li>Stale metadata: page titles and descriptions may not update in time</li>
      </ul>

      <h3>The Prerender Shield Solution</h3>
      <p>Prerender Shield intelligently identifies search engine crawlers and automatically renders dynamic pages into static HTML, solving the problem at its root.</p>

      <h3>How It Works</h3>
      <p>When a search engine crawler is detected, Prerender Shield will:</p>
      <ol>
        <li>Intercept the crawler request</li>
        <li>Render the full page with Headless Chromium</li>
        <li>Extract the rendered HTML content</li>
        <li>Return the static HTML to the crawler</li>
      </ol>
    `}},"prerender-tech":{date:"2026-01-02",zh:{title:"预渲染技术原理解析",subtitle:"如何实现高效的页面预渲染",category:"预渲染技术",content:`
      <h2>预渲染技术概述</h2>
      <p>预渲染是一种将动态Web应用在服务器端渲染为静态HTML的技术，目的是提高SEO效果和首屏加载速度。</p>

      <h3>核心技术原理</h3>
      <p>Prerender Shield采用Headless Chromium作为渲染引擎，确保渲染结果与真实浏览器完全一致。</p>

      <h3>渲染流程</h3>
      <ol>
        <li><strong>请求拦截</strong>：识别搜索引擎爬虫请求</li>
        <li><strong>实例获取</strong>：从Chromium实例池获取可用实例</li>
        <li><strong>页面加载</strong>：使用Chromium加载目标页面</li>
        <li><strong>内容渲染</strong>：等待页面完全渲染，包括异步数据加载</li>
        <li><strong>HTML提取</strong>：提取渲染后的完整HTML内容</li>
        <li><strong>资源清理</strong>：释放Chromium实例资源</li>
      </ol>

      <h3>性能优化</h3>
      <p>Prerender Shield通过实例池管理、并发控制、智能缓存等技术，确保高性能渲染。</p>
    `},en:{title:"How Prerendering Works",subtitle:"How to achieve efficient page prerendering",category:"Prerendering",content:`
      <h2>Prerendering Overview</h2>
      <p>Prerendering renders dynamic web applications into static HTML on the server side, aiming to improve SEO and first-screen load speed.</p>

      <h3>Core Technology</h3>
      <p>Prerender Shield uses Headless Chromium as its rendering engine, ensuring results identical to a real browser.</p>

      <h3>Rendering Pipeline</h3>
      <ol>
        <li><strong>Request interception</strong>: identify search engine crawler requests</li>
        <li><strong>Instance acquisition</strong>: get an available instance from the Chromium pool</li>
        <li><strong>Page loading</strong>: load the target page with Chromium</li>
        <li><strong>Content rendering</strong>: wait for full render, including async data loads</li>
        <li><strong>HTML extraction</strong>: extract the complete rendered HTML</li>
        <li><strong>Cleanup</strong>: release the Chromium instance resources</li>
      </ol>

      <h3>Performance Optimization</h3>
      <p>Prerender Shield ensures high-performance rendering through instance pool management, concurrency control and intelligent caching.</p>
    `}},"security-threats":{date:"2026-01-03",zh:{title:"OWASP Top 10安全威胁防护",subtitle:"企业级Web应用安全防护指南",category:"安全防护",content:`
      <h2>OWASP Top 10 安全威胁</h2>
      <p>OWASP Top 10是Web应用安全领域最重要的标准之一，列出了最常见和最危险的安全威胁。</p>

      <h3>主要威胁类型</h3>

      <h4>1. 注入攻击</h4>
      <p>通过正则匹配和语法分析，检测并拦截SQL注入、NoSQL注入和命令注入攻击。</p>

      <h4>2. 跨站脚本(XSS)</h4>
      <p>实现输入过滤和输出编码，防止存储型XSS、反射型XSS和DOM XSS攻击。</p>

      <h4>3. 跨站请求伪造(CSRF)</h4>
      <p>通过令牌验证和Origin检查，防止CSRF攻击。</p>

      <h4>4. 不安全反序列化</h4>
      <p>实现类型安全检查和序列化白名单，防止不安全反序列化攻击。</p>

      <h4>5. 敏感数据泄露</h4>
      <p>实现数据加密和安全头配置，防止敏感数据泄露。</p>

      <h3>Prerender Shield的防护能力</h3>
      <p>Prerender Shield提供企业级安全防护，全面覆盖OWASP Top 10威胁。</p>
    `},en:{title:"Protecting Against OWASP Top 10 Threats",subtitle:"An enterprise-grade web application security guide",category:"Security",content:`
      <h2>OWASP Top 10 Security Threats</h2>
      <p>The OWASP Top 10 is one of the most important standards in web application security, listing the most common and dangerous threats.</p>

      <h3>Major Threat Types</h3>

      <h4>1. Injection Attacks</h4>
      <p>Detects and blocks SQL injection, NoSQL injection and command injection via pattern matching and syntax analysis.</p>

      <h4>2. Cross-Site Scripting (XSS)</h4>
      <p>Input filtering and output encoding prevent stored XSS, reflected XSS and DOM-based XSS attacks.</p>

      <h4>3. Cross-Site Request Forgery (CSRF)</h4>
      <p>Token validation and Origin checking defend against CSRF attacks.</p>

      <h4>4. Insecure Deserialization</h4>
      <p>Type-safety checks and serialization whitelists prevent insecure deserialization attacks.</p>

      <h4>5. Sensitive Data Exposure</h4>
      <p>Data encryption and security header configuration prevent sensitive data leakage.</p>

      <h3>Prerender Shield Protection</h3>
      <p>Prerender Shield provides enterprise-grade security with full coverage of the OWASP Top 10 threats.</p>
    `}},"waf-firewall":{date:"2026-01-04",zh:{title:"WAF防火墙工作原理",subtitle:"Web应用防火墙技术详解",category:"WAF防火墙",content:`
      <h2>WAF防火墙概述</h2>
      <p>Web应用防火墙（WAF）是保护Web应用免受恶意攻击的安全系统。</p>

      <h3>核心功能</h3>
      <ul>
        <li><strong>请求过滤</strong>：过滤恶意请求和非法数据</li>
        <li><strong>攻击检测</strong>：实时检测各类Web攻击</li>
        <li><strong>访问控制</strong>：基于IP、地理位置的访问控制</li>
        <li><strong>日志审计</strong>：记录安全事件，支持溯源分析</li>
      </ul>

      <h3>Prerender Shield的WAF特性</h3>
      <p>Prerender Shield将WAF功能与预渲染深度集成，提供一体化安全解决方案。</p>
    `},en:{title:"How WAF Firewalls Work",subtitle:"A deep dive into web application firewall technology",category:"WAF",content:`
      <h2>WAF Overview</h2>
      <p>A Web Application Firewall (WAF) is a security system that protects web applications from malicious attacks.</p>

      <h3>Core Functions</h3>
      <ul>
        <li><strong>Request filtering</strong>: filter malicious requests and invalid data</li>
        <li><strong>Attack detection</strong>: detect web attacks in real time</li>
        <li><strong>Access control</strong>: IP- and geolocation-based access control</li>
        <li><strong>Audit logging</strong>: record security events for forensic analysis</li>
      </ul>

      <h3>Prerender Shield WAF Features</h3>
      <p>Prerender Shield deeply integrates WAF capabilities with prerendering, delivering an all-in-one security solution.</p>
    `}},"crawler-identification":{date:"2026-01-05",zh:{title:"搜索引擎爬虫智能识别",subtitle:"如何准确识别和区分爬虫请求",category:"爬虫识别",content:`
      <h2>爬虫识别技术</h2>
      <p>Prerender Shield采用多种技术智能识别搜索引擎爬虫。</p>

      <h3>识别方法</h3>
      <ol>
        <li><strong>User-Agent分析</strong>：识别Googlebot、Bingbot等知名爬虫</li>
        <li><strong>行为模式检测</strong>：基于请求频率、路径模式进行智能识别</li>
        <li><strong>IP反查</strong>：验证爬虫IP是否属于搜索引擎</li>
        <li><strong>DNS验证</strong>：通过DNS查询确认爬虫身份</li>
      </ol>

      <h3>支持的爬虫</h3>
      <p>支持Google、Bing、百度、360、搜狗等主流搜索引擎爬虫识别。</p>
    `},en:{title:"Intelligent Search Engine Bot Detection",subtitle:"How to accurately identify and classify crawler traffic",category:"Bot Detection",content:`
      <h2>Bot Detection Technology</h2>
      <p>Prerender Shield combines multiple techniques to intelligently identify search engine crawlers.</p>

      <h3>Detection Methods</h3>
      <ol>
        <li><strong>User-Agent analysis</strong>: recognize known crawlers such as Googlebot and Bingbot</li>
        <li><strong>Behavioral detection</strong>: intelligent identification based on request frequency and path patterns</li>
        <li><strong>Reverse IP lookup</strong>: verify whether crawler IPs belong to search engines</li>
        <li><strong>DNS verification</strong>: confirm crawler identity through DNS queries</li>
      </ol>

      <h3>Supported Crawlers</h3>
      <p>Supports crawler identification for Google, Bing, Baidu, 360, Sogou and other major search engines.</p>
    `}},"smart-routing":{date:"2026-01-06",zh:{title:"智能流量路由系统",subtitle:"按需渲染，智能分配请求",category:"智能路由",content:`
      <h2>智能流量路由</h2>
      <p>Prerender Shield通过智能流量路由，实现资源的按需分配。</p>

      <h3>路由策略</h3>
      <ul>
        <li><strong>爬虫请求</strong> → 渲染预热 → 返回静态HTML</li>
        <li><strong>普通用户请求</strong> → 直接转发 → 原样响应</li>
        <li><strong>API请求</strong> → 安全检查 → 转发或拦截</li>
      </ul>

      <h3>优势</h3>
      <p>避免资源浪费，只对需要预渲染的请求进行渲染，提高系统效率。</p>
    `},en:{title:"Smart Traffic Routing",subtitle:"Render on demand, route requests intelligently",category:"Smart Routing",content:`
      <h2>Smart Traffic Routing</h2>
      <p>Prerender Shield allocates resources on demand through smart traffic routing.</p>

      <h3>Routing Strategies</h3>
      <ul>
        <li><strong>Crawler requests</strong> → render/warm cache → return static HTML</li>
        <li><strong>Normal user requests</strong> → direct proxy → pass-through response</li>
        <li><strong>API requests</strong> → security checks → forward or block</li>
      </ul>

      <h3>Benefits</h3>
      <p>Avoids wasted resources by rendering only requests that need prerendering, improving overall system efficiency.</p>
    `}},"rendering-warming":{date:"2026-01-07",zh:{title:"页面渲染预热机制",subtitle:"主动预热，提升缓存命中率",category:"渲染预热",content:`
      <h2>渲染预热机制</h2>
      <p>Prerender Shield支持主动预热机制，提前渲染页面，提升缓存命中率。</p>

      <h3>预热方式</h3>
      <ol>
        <li><strong>Sitemap解析</strong>：自动解析sitemap.xml，批量预热</li>
        <li><strong>API预热</strong>：通过API接口主动触发预热</li>
        <li><strong>定时任务</strong>：配置定时预热任务</li>
      </ol>

      <h3>优势</h3>
      <p>确保页面在用户访问前已完成渲染，提升用户体验和SEO效果。</p>
    `},en:{title:"Page Render Warming",subtitle:"Proactive warming for higher cache hit rates",category:"Cache Warming",content:`
      <h2>Render Warming</h2>
      <p>Prerender Shield supports proactive warming that pre-renders pages ahead of time to boost cache hit rates.</p>

      <h3>Warming Methods</h3>
      <ol>
        <li><strong>Sitemap parsing</strong>: automatically parse sitemap.xml for batch warming</li>
        <li><strong>API warming</strong>: trigger warming on demand via API</li>
        <li><strong>Scheduled jobs</strong>: configure recurring warm-up tasks</li>
      </ol>

      <h3>Benefits</h3>
      <p>Ensures pages are fully rendered before users arrive, improving both user experience and SEO.</p>
    `}},"headless-chromium":{date:"2026-01-08",zh:{title:"Headless Chromium渲染引擎",subtitle:"使用无头浏览器实现完美渲染",category:"技术文档",content:`
      <h2>Headless Chromium</h2>
      <p>Prerender Shield使用Headless Chromium作为渲染引擎，确保渲染结果与真实浏览器完全一致。</p>

      <h3>技术特点</h3>
      <ul>
        <li><strong>标准浏览器引擎</strong>：使用Chrome内核，渲染结果完全一致</li>
        <li><strong>实例池管理</strong>：复用Chromium实例，降低内存消耗</li>
        <li><strong>并发控制</strong>：智能并发限制，防止资源耗尽</li>
        <li><strong>超时机制</strong>：可配置渲染超时，避免长时间阻塞</li>
      </ul>

      <h3>使用场景</h3>
      <p>适用于React、Vue、Angular等框架开发的前端应用。</p>
    `},en:{title:"The Headless Chromium Rendering Engine",subtitle:"Pixel-perfect rendering with a headless browser",category:"Documentation",content:`
      <h2>Headless Chromium</h2>
      <p>Prerender Shield uses Headless Chromium as its rendering engine, ensuring output identical to a real browser.</p>

      <h3>Technical Highlights</h3>
      <ul>
        <li><strong>Standard browser engine</strong>: Chrome kernel guarantees identical rendering</li>
        <li><strong>Instance pooling</strong>: reuse Chromium instances to reduce memory consumption</li>
        <li><strong>Concurrency control</strong>: intelligent limits prevent resource exhaustion</li>
        <li><strong>Timeouts</strong>: configurable render timeouts avoid long blocking</li>
      </ul>

      <h3>Use Cases</h3>
      <p>Ideal for frontend applications built with React, Vue, Angular and similar frameworks.</p>
    `}},"redis-cache":{date:"2026-01-09",zh:{title:"Redis 缓存与预热系统",subtitle:"单级 Redis 缓存 + TTL 分级 + 条件响应",category:"技术文档",content:`
      <h2>Redis 缓存系统</h2>
      <p>Prerender Shield 采用 Redis 单级缓存架构：渲染输出与 UA 无关，统一写入 @desktop 单桶，存量旧键读取时自动回退。</p>

      <h3>缓存策略</h3>
      <ul>
        <li>TTL 分级规则：URL 通配 pattern → 站点 CacheTTL → 默认 24h</li>
        <li>条件响应：弱 ETag / Last-Modified，命中 If-None-Match 返回 304 无 body，并支持 gzip</li>
        <li>软过期降级供数：过期条目短暂保留，后台重渲期间先返回旧内容</li>
        <li>预热机制：sitemap 解析批量预热，支持 Cron 定时与手动触发</li>
      </ul>
    `},en:{title:"Redis Caching & Warmup",subtitle:"Single-tier Redis cache with tiered TTL and conditional responses",category:"Documentation",content:`
      <h2>Redis Cache System</h2>
      <p>Prerender Shield uses a single-tier Redis cache: render output is UA-independent and stored in a single @desktop bucket, with legacy keys falling back on read.</p>

      <h3>Caching Strategies</h3>
      <ul>
        <li>Tiered TTL rules: URL pattern → site CacheTTL → default 24h</li>
        <li>Conditional responses: weak ETag / Last-Modified, 304 without body on If-None-Match, plus gzip</li>
        <li>Stale-while-revalidate serving: expired entries serve stale content while re-rendering</li>
        <li>Warming: sitemap parsing for batch warmup, with Cron schedules and manual triggers</li>
      </ul>
    `}},"open-source":{date:"2026-01-10",zh:{title:"开源自托管优势",subtitle:"完全自主可控的部署方案",category:"部署指南",content:`
      <h2>开源自托管</h2>
      <p>Prerender Shield完全开源，支持私有化部署，数据完全自主可控。</p>

      <h3>开源优势</h3>
      <ul>
        <li><strong>零成本</strong>：免费使用，无商业授权费用</li>
        <li><strong>完全可控</strong>：私有化部署，数据不出本地</li>
        <li><strong>定制灵活</strong>：可根据需求自由定制</li>
        <li><strong>社区支持</strong>：活跃的开源社区支持</li>
      </ul>

      <h3>部署方式</h3>
      <p>支持一键脚本安装，快速部署到您的服务器。</p>
    `},en:{title:"The Open-Source Self-Hosting Advantage",subtitle:"A deployment model you fully control",category:"Deployment",content:`
      <h2>Open-Source Self-Hosting</h2>
      <p>Prerender Shield is fully open source and supports private deployment — your data stays under your control.</p>

      <h3>Open-Source Benefits</h3>
      <ul>
        <li><strong>Zero cost</strong>: free to use, no licensing fees</li>
        <li><strong>Full control</strong>: private deployment, data never leaves your servers</li>
        <li><strong>Flexible customization</strong>: adapt it freely to your needs</li>
        <li><strong>Community support</strong>: backed by an active open-source community</li>
      </ul>

      <h3>Deployment</h3>
      <p>One-click script installation gets you up and running quickly.</p>
    `}},"system-requirements":{date:"2026-06-10",zh:{title:"系统要求与部署方案",subtitle:"硬件要求、脚本体系与目录结构详解",category:"部署指南",content:`
      <h2>系统要求</h2>
      <p>Prerender Shield 支持主流 Linux 发行版和 macOS，推荐 Ubuntu 22.04 LTS。</p>

      <h3>硬件最低要求</h3>
      <ul>
        <li><strong>CPU</strong>：2 核（推荐 4 核）</li>
        <li><strong>内存</strong>：4 GB（推荐 8 GB）</li>
        <li><strong>磁盘</strong>：10 GB（推荐 20 GB SSD）</li>
        <li><strong>架构</strong>：x86_64 或 arm64</li>
      </ul>

      <h3>三阶段部署体系</h3>
      <p>Prerender Shield 采用三阶段部署模式，提供了完整的脚本支持：</p>
      <ol>
        <li><strong>build.sh</strong>（开发者构建脚本）：检查 Go/Node 环境，构建前端和后端，生成多平台二进制文件</li>
        <li><strong>install.sh</strong>（用户安装脚本）：检测操作系统和架构，安装 Redis 和 Chromium，交互式配置</li>
        <li><strong>start.sh</strong>（用户启动脚本）：支持 start/stop/restart/status 命令，内置健康检查</li>
      </ol>

      <h3>目录结构</h3>
      <pre>prerender-shield/
├── bin/              # 构建产物（多平台二进制）
├── cmd/api/main.go   # 主程序入口
├── configs/          # 配置模板
├── data/             # 运行时数据（日志、PID）
├── web/              # 前端源码
├── build.sh          # 构建脚本
├── install.sh        # 安装脚本
└── start.sh          # 启动脚本</pre>
    `},en:{title:"System Requirements & Deployment",subtitle:"Hardware requirements, script suite and directory layout explained",category:"Deployment",content:`
      <h2>System Requirements</h2>
      <p>Prerender Shield supports mainstream Linux distributions and macOS; Ubuntu 22.04 LTS is recommended.</p>

      <h3>Minimum Hardware Requirements</h3>
      <ul>
        <li><strong>CPU</strong>: 2 cores (4 recommended)</li>
        <li><strong>Memory</strong>: 4 GB (8 GB recommended)</li>
        <li><strong>Disk</strong>: 10 GB (20 GB SSD recommended)</li>
        <li><strong>Architecture</strong>: x86_64 or arm64</li>
      </ul>

      <h3>Three-Stage Deployment Suite</h3>
      <p>Prerender Shield follows a three-stage deployment model with complete script support:</p>
      <ol>
        <li><strong>build.sh</strong> (developer build script): verifies the Go/Node toolchain, builds frontend and backend, produces multi-platform binaries</li>
        <li><strong>install.sh</strong> (user install script): detects OS and architecture, installs Redis and Chromium, interactive configuration</li>
        <li><strong>start.sh</strong> (user runtime script): start/stop/restart/status commands with built-in health checks</li>
      </ol>

      <h3>Directory Layout</h3>
      <pre>prerender-shield/
├── bin/              # Build artifacts (multi-platform binaries)
├── cmd/api/main.go   # Main entry point
├── configs/          # Configuration templates
├── data/             # Runtime data (logs, PID)
├── web/              # Frontend source
├── build.sh          # Build script
├── install.sh        # Install script
└── start.sh          # Startup script</pre>
    `}},"config-management":{date:"2026-06-10",zh:{title:"配置管理与动态更新",subtitle:"YAML 配置、环境变量与热重载",category:"运维指南",content:`
      <h2>配置管理</h2>
      <p>Prerender Shield 提供灵活的配置管理方式，支持静态配置文件与动态运行时更新。</p>

      <h3>配置文件体系</h3>
      <ul>
        <li><strong>主配置文件</strong>：./config/config.yml — 包含所有核心配置</li>
        <li><strong>站点配置</strong>：存储在 Redis 中 — 动态配置，支持热更新</li>
        <li><strong>环境变量</strong>：11 个环境变量用于敏感配置覆盖</li>
      </ul>

      <h3>配置示例</h3>
      <pre>server:
  address: 0.0.0.0
  api_port: 9598
  console_port: 9597

cache:
  type: redis
  redis_url: "localhost:6379"
  memory_size: 1000

monitoring:
  enabled: true
  prometheus_address: ":9090"</pre>

      <h3>动态配置更新</h3>
      <p>无需重启服务即可生效：</p>
      <ol>
        <li><strong>管理界面更新</strong>：登录 Web 控制台直接修改</li>
        <li><strong>API 更新</strong>：使用 PUT /api/v1/system/config 接口</li>
        <li><strong>配置文件更新</strong>：修改 YAML 文件后系统自动检测并加载</li>
        <li><strong>热重载</strong>：规则引擎支持热加载，修改规则无需重启</li>
      </ol>

      <h3>配置加密</h3>
      <p>v3.0.0 引入 AES-256-GCM 配置加密，对配置文件中的敏感字段（密码、密钥等）进行自动加密存储。</p>
    `},en:{title:"Configuration Management & Dynamic Updates",subtitle:"YAML config, environment variables and hot reload",category:"Operations",content:`
      <h2>Configuration Management</h2>
      <p>Prerender Shield offers flexible configuration management supporting both static config files and dynamic runtime updates.</p>

      <h3>Configuration Sources</h3>
      <ul>
        <li><strong>Main config file</strong>: ./config/config.yml — contains all core settings</li>
        <li><strong>Site configs</strong>: stored in Redis — dynamic, hot-reloadable</li>
        <li><strong>Environment variables</strong>: 11 env vars override sensitive settings</li>
      </ul>

      <h3>Config Example</h3>
      <pre>server:
  address: 0.0.0.0
  api_port: 9598
  console_port: 9597

cache:
  type: redis
  redis_url: "localhost:6379"
  memory_size: 1000

monitoring:
  enabled: true
  prometheus_address: ":9090"</pre>

      <h3>Dynamic Updates</h3>
      <p>Takes effect without restarting the service:</p>
      <ol>
        <li><strong>Admin console</strong>: edit directly in the web console</li>
        <li><strong>API updates</strong>: use the PUT /api/v1/system/config endpoint</li>
        <li><strong>File updates</strong>: YAML changes are auto-detected and loaded</li>
        <li><strong>Hot reload</strong>: the rule engine hot-reloads rule changes without restart</li>
      </ol>

      <h3>Config Encryption</h3>
      <p>v3.0.0 introduces AES-256-GCM configuration encryption, automatically encrypting sensitive fields (passwords, keys) in config files.</p>
    `}}},O={class:"article-page"},B={class:"page-hero"},x={class:"container"},E={class:"breadcrumb"},q={class:"current"},z={class:"page-title gradient-text"},N={class:"page-subtitle"},G={class:"article-meta"},U={class:"meta-item"},$={key:0,class:"meta-item"},V={class:"article-content-section"},X={class:"container"},j={class:"article-layout"},J={class:"article-main"},Q={class:"cyber-card article-card"},Y=["innerHTML"],K={class:"article-sidebar"},Z={class:"cyber-card"},ee={class:"sidebar-title"},te={class:"related-list"},ie={class:"cta-section"},re={class:"container"},ne={class:"cyber-card"},oe={class:"cta-title"},se={class:"cta-description"},le={class:"cta-actions"},ae={href:"https://gitee.com/xhpmayun/prerender-shield",target:"_blank",rel:"noopener",class:"cyber-button"},ce=C({__name:"Article",setup(f){const m=T(),{t:o,locale:P}=k(),d=a(()=>m.params.id||""),h=a(()=>P.value==="en"?"en":"zh"),w=a(()=>{const t=d.value;return!!c[t]}),l=a(()=>{const t=d.value;return F(t,h.value)||{title:o("common.articleNotFound"),subtitle:"",category:o("common.uncategorized"),content:`<p>${o("common.articleNotFoundDesc",{id:t})}</p><p>${o("common.articleNotFoundHint")}</p>`}}),b=a(()=>{var t;return((t=c[d.value])==null?void 0:t.date)??""}),_=["spa-seo","prerender-tech","security-threats","system-requirements","config-management"],A=a(()=>{var n;const t=(n=c[d.value])==null?void 0:n[h.value].category;return _.map(i=>{var s,v;return{id:i,title:((s=c[i])==null?void 0:s[h.value].title)??"",category:((v=c[i])==null?void 0:v[h.value].category)??""}}).sort((i,s)=>+(s.category===t)-+(i.category===t))});return R(l,t=>{if(t&&t.title){document.title=w.value?`${t.title} - Prerender Shield`:`${o("common.articleNotFound")} - Prerender Shield`;const n=document.querySelector('meta[name="keywords"]'),i=document.querySelector('meta[name="description"]');n&&n.setAttribute("content",`${t.category}, ${t.title}, Prerender Shield`),i&&i.setAttribute("content",t.subtitle||t.title)}},{immediate:!0}),(t,n)=>{const i=M("router-link");return p(),y("div",O,[e("section",B,[e("div",x,[e("div",E,[S(i,{to:"/"},{default:g(()=>[u(r(t.$t("nav.home")),1)]),_:1}),n[0]||(n[0]=e("span",null,"/",-1)),S(i,{to:"/tech-principle"},{default:g(()=>[u(r(t.$t("nav.techPrinciple")),1)]),_:1}),n[1]||(n[1]=e("span",null,"/",-1)),e("span",q,r(l.value.title),1)]),e("h1",z,r(l.value.title),1),e("p",N,r(l.value.subtitle),1),e("div",G,[e("span",U,r(l.value.category),1),b.value?(p(),y("span",$,r(b.value),1)):L("",!0)])])]),e("section",V,[e("div",X,[e("div",j,[e("div",J,[e("div",Q,[e("div",{class:"article-body",innerHTML:l.value.content},null,8,Y)])]),e("aside",K,[e("div",Z,[e("h3",ee,r(t.$t("common.relatedArticles")),1),e("div",te,[(p(!0),y(W,null,H(A.value,s=>(p(),I(i,{key:s.id,to:`/article/${s.id}`,class:"related-item"},{default:g(()=>[u(r(s.title),1)]),_:2},1032,["to"]))),128))])])])])])]),e("section",ie,[e("div",re,[e("div",ne,[e("h2",oe,r(t.$t("common.ctaTitle")),1),e("p",se,r(t.$t("common.ctaDescription")),1),e("div",le,[S(i,{to:"/installation",class:"cyber-button"},{default:g(()=>[u(r(t.$t("common.startInstall")),1)]),_:1}),e("a",ae,r(t.$t("common.viewSource")),1)])])])])])}}});const he=D(ce,[["__scopeId","data-v-e7a754fa"]]);export{he as default};
