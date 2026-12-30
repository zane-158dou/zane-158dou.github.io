// Public examples rebuilt from issuer filings. All capacity inputs are illustrative.
;(() => {
  const entry = document.getElementById('huaan')
  const panel = entry.querySelector('.exp')
  const labels = en ? ['Gross margin','AI memory','Rare earths'] : ['盈利质量','AI 服务器','稀土收入']
  const anchors = ['huaan','huaan-memory','huaan-metals']
  const source = (file, page, label) =>
    `<a class="ha-source" href="https://static.cninfo.com.cn/finalpage/${file}.PDF#page=${page}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
  const cases = [
    {
      tag: L('长鑫科技　/　2024–2025','CXMT　/　2024–2025'),
      title: L('毛利率转正，转销起了多大作用？','When did gross margin turn positive?'),
      text: L('以前计提过跌价准备的存货售出时，相关准备转销，冲减当期营业成本。我对照招股书中的两组毛利率，发现 2024 年剔除转销后仍为负，2025 年两种口径都为正。',
        'Selling inventory written down in earlier periods lowers the cost recognized at sale. I compared both margins in the prospectus. Excluding that effect, gross margin was still negative in 2024 and turned positive in 2025.'),
      result: L('转销对毛利率的影响从 9.61 缩至 3.18 个百分点。','The gap narrowed from 9.61 to 3.18 percentage points.'),
      cite: source('2026-07-22/1225435990',255,L('招股说明书 · PDF 第 255 页','Prospectus · PDF p. 255')),
      chart: margins
    },
    {
      tag: L('DRAM　/　假设配置','DRAM　/　ILLUSTRATIVE INPUTS'),
      title: L('同一台服务器，内存为什么会多算？','Where can memory demand be counted twice?'),
      text: L('我先把通用服务器和 AI 服务器分开，再拆出主机内存与加速卡上的高带宽内存（HBM）。如果供应商给的整机容量已含 HBM，再加一次就会高估需求。',
        'I separated conventional and AI servers, then split host memory from high-bandwidth memory (HBM) on accelerators. If a system total already includes HBM, adding the accelerator figure again overstates demand.'),
      result: L('先核对每台的容量范围，再乘以对应的出货量。','Check what each capacity figure includes before scaling by shipments.'),
      cite: L('示例仅演示容量换算，未使用公司预测。','Hypothetical server configuration for illustration.'),
      chart: memory
    },
    {
      tag: L('北方稀土　/　2025','CHINA NORTHERN RARE EARTH　/　2025'),
      title: L('同一份年报，两张表为何相差 1.64 亿元？','Why do two tables differ by RMB 164.5m?'),
      text: L('整理跨年收入时，我先对齐产品分类。以 2025 年为例，分产品表把“应用产品及其他”合并列示。附注把其中的“其他”单列，补回这一项，两边的金额就能对上。',
        'I aligned product categories across years. In 2025 the product table groups applications with “Other”. The notes list “Other” separately. Adding it back reconciles the two totals.'),
      result: L('分类变化会影响同比，比较前要先还原上年的范围。','Rebuild the prior-year categories before calculating growth.'),
      cite: [source('2026-04-18/1225118607',24,L('年报 · PDF 第 24 页','Annual report · PDF p. 24')),
             source('2026-04-18/1225118607',194,L('附注 · 第 194 页','Notes · p. 194'))].join('　'),
      chart: metals
    }
  ]
  function margins() {
    const names = en ? ['Reported','Excl. effect'] : ['综合毛利率','剔除转销']
    const row = (v,i) => `<div class="ha-rate"><span>${names[i]}</span>
      <div aria-hidden="true"><i style="left:${(10+Math.min(0,v))/55*100}%;width:${Math.abs(v)/55*100}%"></i></div>
      <strong>${v.toFixed(2).replace('-','−')}%</strong></div>`
    return [[2024,5.58,-4.03],[2025,40.99,37.81]].map(([year,a,b]) =>
      `<div class="ha-year"><b>${year}</b><span>${L('相差 ','Gap ')}${(a-b).toFixed(2)}${L(' 个百分点',' pp')}</span></div>
       ${row(a,0)}${row(b,1)}`).join('')
  }
  function memory() {
    return `<div class="ha-year"><b>${L('单台 AI 服务器','One AI server')}</b><span>GB</span></div>
      <div class="ha-stack"><span>${L('主机','Host')} 1,024</span><span>HBM 512</span></div>
      <p>${L('8 张加速卡 × 每张 64 GB = 512 GB HBM','8 accelerators × 64 GB = 512 GB of HBM')}</p>
      <label class="ha-check"><input type="checkbox" checked>${L('数据源的容量已含 HBM','Source capacity includes HBM')}</label>
      <output aria-live="polite"></output>`
  }
  function computeMemory() {
    const included = panel.querySelector('input').checked
    panel.querySelector('output').textContent = included
      ? L('整机 1,536 GB，再加 512 GB 会重复。','1,536 GB total. Adding 512 GB would double-count HBM.')
      : L('主机 1,024 + HBM 512 = 1,536 GB','1,024 host + 512 HBM = 1,536 GB')
  }
  function metals() {
    const rows = [
      [L('主要产品','Main products'),'32,637.397'],
      [L('应用产品及其他','Applications & other'),'+ 449.815'],
      [L('分产品表小计','Product subtotal'),'33,087.212'],
      [L('附注中的稀土产品','Rare earth products in notes'),'− 32,922.713'],
      [L('差额与附注“其他”一致','Difference = “Other”'),'164.499']
    ]
    return `<div class="ha-year"><b>${L('收入核对','Revenue reconciliation')}</b><span>${L('百万元','RMB m')}</span></div>
      ${rows.map(([k,v])=>`<div class="ha-amount"><span>${k}</span><strong>${v}</strong></div>`).join('')}
      <p>${L('按原始金额计算，各项独立四舍五入。','Totals use unrounded figures.')}</p>`
  }
  const intro = panel.querySelector('p')
  panel.replaceChildren(intro)
  panel.insertAdjacentHTML('beforeend', `
    <div class="tabs" role="group" aria-label="${L('选择实习案例','Select an internship case')}">
      ${labels.map((label,i)=>`<button type="button" data-case="${i}" aria-controls="ha-study">${label}</button>`).join('')}
    </div>
    <article id="ha-study"></article>
    <p class="ha-note">${L('以上为个人复盘，数据来自公开披露或假设示例。','My own analysis using public filings and illustrative inputs.')}</p>`)
  const buttons = [...panel.querySelectorAll('[data-case]')]
  function showCase(i) {
    const c=cases[i]
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
    panel.querySelector('article').innerHTML = `
      <div class="ha-copy"><small>${c.tag}</small><h3 aria-live="polite">${c.title}</h3>
      <p>${c.text}</p><strong>${c.result}</strong><div class="ha-ref">${c.cite}</div></div>
      <div class="ha-figure">${c.chart()}</div>`
    const input=panel.querySelector('input')
    if(input) {
      input.addEventListener('change',computeMemory)
      computeMemory()
    }
  }
  buttons.forEach((b,i)=>b.addEventListener('click',()=>{
    showCase(i)
    const u=new URL(location.href)
    u.hash=anchors[i]
    u.searchParams.delete('project')
    history.replaceState(null,'',u)
  }))
  function openAnchor() {
    const i=anchors.indexOf(location.hash.slice(1))
    if(i<0) return
    entry.open=true
    showCase(i)
    if(i>0) entry.scrollIntoView({behavior:'instant'})
  }
  showCase(0)
  openAnchor()
  window.addEventListener('hashchange',openAnchor)
  document.querySelectorAll('a[href="#huaan"]').forEach(a=>a.addEventListener('click',()=>{
    entry.open=true
    showCase(0)
  }))
})()
