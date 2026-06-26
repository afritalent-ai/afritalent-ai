import "./App.css";

const features = [
  {
    icon: "🤖",
    title: "AI智能匹配",
    text: "先进AI算法精准匹配人才与岗位，提高匹配效率90%",
  },
  {
    icon: "🌍",
    title: "全球机会",
    text: "连接全球100+国家和地区，超过10万+优质岗位",
  },
  {
    icon: "🛡",
    title: "认证企业",
    text: "严格审核企业资质，确保岗位真实可靠",
  },
  {
    icon: "⚡",
    title: "快速招聘",
    text: "平均48小时内收到合适候选人，缩短招聘周期70%",
  },
];

const advantages = [
  ["🧠", "AI智能推荐", "基于技能、经验和偏好，智能推荐最合适的机会"],
  ["🌐", "多语言支持", "支持英语、法语、阿拉伯语等多种语言无障碍沟通"],
  ["🎥", "视频面试", "内置视频面试功能，随时随地远程面试"],
  ["🛂", "签证支持", "提供签证信息和申请指导，助力国际就业"],
  ["📄", "在线合同", "电子合同签署，安全便捷有保障"],
  ["🎧", "24/7支持", "全天候客服支持，随时解答您的问题"],
];

const companies = ["Microsoft", "Google", "amazon", "airbnb", "IBM", "Deloitte.", "PayPal", "TATA"];

function App() {
  return (
    <main className="page">
      <header className="navbar">
        <div className="brand">
          <div className="brand-mark">A</div>
          <span>AfriTalent AI</span>
        </div>

        <nav className="nav-links">
          <a className="active">首页</a >
          <a>职位</a >
          <a>雇主</a >
          <a>AI代理</a >
          <a>价格</a >
          <a>关于我们</a >
        </nav>

        <div className="nav-actions">
          <button className="language-btn">🌐 中文⌄</button>
          <button className="login-btn">登录</button>
          <button className="signup-btn">注册</button>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">✦ AI驱动的人才匹配平台</div>

          <h1>
            连接非洲人才
            <br />
            与<span>全球机遇</span>
          </h1>

          <p className="hero-text">
            AI驱动的人才匹配平台，帮助非洲人才找到理想工作，
            助力企业在全球范围内快速招聘优秀人才。
          </p >

          <div className="hero-actions">
            <button className="primary-cta">找工作 →</button>
            <button className="outline-cta">招聘人才 →</button>
          </div>

          <div className="social-proof">
            <div className="avatars">
              <span>👨🏾</span>
              <span>👩🏾</span>
              <span>👨🏿</span>
              <span>👩🏽</span>
            </div>
            <div>
              <strong>10,000+ 人才已找到理想工作</strong>
              <p>500+ 企业正在招聘</p >
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="globe"></div>

          <div className="talent-card card-one">
            <div className="profile">👨🏾‍💻</div>
            <div>
              <h4>Software Engineer</h4>
              <p>🇰🇪 Kenya</p >
              <strong>$2,500/月</strong>
              <span>匹配度 98%</span>
            </div>
          </div>

          <div className="talent-card card-two">
            <div className="profile">👨🏿‍💼</div>
            <div>
              <h4>Data Analyst</h4>
              <p>🇳🇬 Nigeria</p >
              <strong>$1,800/月</strong>
              <span>匹配度 95%</span>
            </div>
          </div>

          <div className="talent-card card-three">
            <div className="profile">👨🏽‍💼</div>
            <div>
              <h4>Product Manager</h4>
              <p>🇿🇦 South Africa</p >
              <strong>$3,200/月</strong>
              <span>匹配度 99%</span>
            </div>
          </div>
        </div>
      </section>

      <section className="feature-panel">
        {features.map((item) => (
          <div className="feature-card" key={item.title}>
            <div className="feature-icon">{item.icon}</div>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p >
            </div>
          </div>
        ))}
      </section>

      <section className="why-section">
        <h2>为什么选择 AfriTalent AI</h2>
        <div className="section-line"></div>

        <div className="advantage-grid">
          {advantages.map(([icon, title, text]) => (
            <div className="advantage-card" key={title}>
              <div className="advantage-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{text}</p >
            </div>
          ))}
        </div>
      </section>

      <section className="stats-bar">
        <div>
          <strong>50,000+</strong>
          <p>注册人才</p >
        </div>
        <div>
          <strong>2,000+</strong>
          <p>合作企业</p >
        </div>
        <div>
          <strong>10,000+</strong>
          <p>活跃职位</p >
        </div>
        <div>
          <strong>100+</strong>
          <p>覆盖国家</p >
        </div>
      </section>

      <section className="company-section">
        <h2>受全球领先企业信赖</h2>
        <p>与世界各地的优秀企业建立合作关系</p >

        <div className="company-logos">
          {companies.map((company) => (
            <span key={company}>{company}</span>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div>
          <div className="footer-brand">
            <div className="brand-mark">A</div>
            <strong>AfriTalent AI</strong>
          </div>
          <p>AI驱动的人才匹配平台，连接非洲人才与全球机遇。</p >
        </div>

        <div>
          <h4>求职者</h4>
          <p>浏览职位</p >
          <p>创建简历</p >
          <p>职业发展</p >
        </div>

        <div>
          <h4>雇主</h4>
          <p>发布职位</p >
          <p>搜索人才</p >
          <p>定价方案</p >
        </div>

        <div>
          <h4>支持</h4>
          <p>帮助中心</p >
          <p>隐私政策</p >
          <p>服务条款</p >
        </div>
      </footer>
    </main>
  );
}

export default App;