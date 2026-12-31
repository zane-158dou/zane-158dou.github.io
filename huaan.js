// Public examples rebuilt from issuer filings. All capacity inputs are illustrative.
;(() => {
  const entry = document.getElementById('huaan')
  const panel = entry.querySelector('.exp')
  const labels = en ? ['Gross margin','AI memory','Rare earths','Memory supply','CXMT'] : ['盈利质量','AI 服务器','稀土收入','存储产业链','长鑫科技']
  const anchors = ['huaan','huaan-memory','huaan-metals','huaan-chain','huaan-cxmt']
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
    },
    {
      tag: L('存储产业链　/　DRAM','MEMORY SUPPLY CHAIN　/　DRAM'),
      title: L('投片量没变，产出为什么会增加？','Can the same wafer count yield more memory?'),
      text: L('我把存储芯片生产拆成设计、晶圆制造、测试和封装。追踪产能时，我先看每片晶圆能切出多少颗裸片，再看有多少通过测试、每颗能存多少数据。','I mapped memory production from chip design through fabrication, testing and packaging. To understand capacity, I looked at how many dies fit on a wafer, how many pass testing and how many bits each holds.'),
      result: L('拖动良率滑块或切换单颗容量，观察一片晶圆的合格位元产出。','Adjust yield or capacity per die to see how much memory passes wafer testing.'),
      cite: L('每片假设有 100 颗裸片，固定数量以观察良率和容量的影响。封装损耗与库存另计。','Illustration with 100 dies per wafer. Die count is held fixed to isolate yield and density. Packaging losses and inventory are excluded.'),
      chart: wafer,
      setup: bindWafer
    },
    {
      tag: L('长鑫科技　/　2024–2025','CXMT　/　2024–2025'),
      title: L('哪条产品线带来的新增收入更多？','Which product added more revenue?'),
      text: L('我按产品核对了出货容量、平均售价和收入。DDR 在 2025 年增速最快，但 LPDDR 的上年收入基数更大。切换指标可以看到，两条产品线的排名会交换。','I compared bit shipments, average prices and revenue by product. DDR grew faster in 2025, but LPDDR started from a much larger base. Switching metrics reverses their ranking.'),
      result: L('按招股书复算，LPDDR 比 DDR 多贡献了 45.48 亿元新增收入。','LPDDR added RMB 4.55 billion more revenue than DDR, based on the prospectus.'),
      cite: [source('2026-07-22/1225435990',250,L('招股书 · 分产品收入','Revenue · p. 250')),
             source('2026-07-22/1225435990',252,L('销量与价格','Volume and price · p. 252'))].join('　'),
      chart: products,
      setup: bindProducts
    }
  ]
  function controlGroup(items, label, group) {
    return `<div class="ha-pick" role="group" aria-label="${label}" data-pick="${group}">${items.map((item,i)=>
      `<button type="button" aria-pressed="${i===0}">${item}</button>`).join('')}</div>`
  }
  function choose(group,onChange) {
    const options=[...panel.querySelectorAll('[data-pick="'+group+'"] button')]
    options.forEach((el,i)=>el.addEventListener('click',()=>{
      options.forEach(b=>b.setAttribute('aria-pressed',String(b===el)))
      onChange(i)
    }))
  }
  function wafer() {
    const dies=[4,6,8,10,10,12,12,10,10,8,6,4].map((n,y)=>
      Array.from({length:n},(_,x)=>`<rect x="${(12-n)*5+x*10+6}" y="${y*10+6}" width="9" height="9" rx="1.2"/>`).join('')).join('')
    return `<div class="ha-dies">
      <svg viewBox="0 0 131 131" aria-hidden="true">
        <circle cx="65.5" cy="65.5" r="64.5" stroke="#bed2d3" fill="#f4f7f6"/>
        ${dies}
      </svg>
      <div><small>${L('每片合格产出','OUTPUT PER WAFER')}</small>
      <output id="ha-bits" aria-live="polite"></output><p id="ha-formula"></p></div>
    </div>
    <label class="ha-control" for="ha-yield">${L('晶圆测试良率','Wafer test yield')}<strong id="ha-value"></strong></label>
    <input id="ha-yield" type="range" min="50" max="100" value="90">
    <div class="ha-control">${L('单颗容量','Per die')}${controlGroup(['8 Gb','16 Gb'],L('单颗容量','Capacity per die'),'density')}</div>
    <p>${L('绿色方块代表合格裸片。8 Gb 等于 1 GB。','Green dies passed testing. 8 Gb equals 1 GB.')}</p>`
  }
  function bindWafer() {
    let density=8
    const slider=panel.querySelector('#ha-yield')
    const dies=panel.querySelectorAll('.ha-dies rect')
    function render() {
      const good=Number(slider.value)
      // A fixed permutation keeps the same dies lit when yield rises.
      dies.forEach((d,i)=>d.setAttribute('fill',(i*37)%100<good?'#007264':'#c9d3d8'))
      panel.querySelector('#ha-value').textContent=good+'%'
      slider.setAttribute('aria-valuetext',good+'%')
      panel.querySelector('#ha-bits').textContent=(good*density/8)+' GB'
      panel.querySelector('#ha-formula').textContent=good+L(' 颗',' dies')+' × '+density+' Gb = '+good*density+' Gb'
    }
    slider.addEventListener('input',render)
    choose('density',i=>{density=[8,16][i];render()})
    render()
  }
  let metric = params.get('metric')==='growth' ? 1 : 0
  function products(){
    return controlGroup(en?['Added revenue','Growth rate']:['新增收入','收入增速'],L('产品比较指标','Comparison metric'),'metric')+
      '<div id="ha-bars" aria-live="polite"></div>'
  }
  const hero=document.getElementById('hero-chart')
  hero.innerHTML=products().replace('id="ha-bars"','id="overview"')
  const amounts=[[317397.33,1953128.56],[1979825.86,4070354.50]]
  const money=n=>(n/(en?100000:10000)).toFixed(2)
  function renderMetric(){
    const values=amounts.map(([a,b])=>metric?(b/a-1)*100:b-a)
    const unit=metric?'%':L('亿元','RMB bn')
    const bars=values.map((v,j)=>`<div class="ha-product">
      <div><strong>${['DDR','LPDDR'][j]}</strong><strong>+${metric?v.toFixed(2)+'%':money(v)}</strong></div>
      <div aria-hidden="true"><i style="width:${100*v/Math.max(...values)}%"></i></div>
      <p>${amounts[j].map(money).join(' → ')} ${L('亿元','RMB bn')}</p>
    </div>`).join('')
    const note=metric?L('DDR 增速更快。切换到新增收入，看看上年基数如何改变排名。','DDR grew faster. Compare the absolute gains to see how the starting point matters.'):
      L('DDR 增速更快，但 LPDDR 上年基数更大，新增收入多出 <strong>45.48 亿元</strong>。','DDR grew faster. From a larger base, LPDDR added <strong>RMB 4.55 billion</strong> more revenue.')
    const output=panel.querySelector('#ha-bars')
    if(output)output.innerHTML=`<div class="ha-year"><b>2025 / 2024</b><span>${unit}</span></div>${bars}
      <p>${metric?L('同比增速 = 新增收入 ÷ 上年收入','Growth = increase ÷ prior-year revenue'):L('新增收入 = 本年收入 − 上年收入','Increase = current revenue − prior-year revenue')}</p>
      <p>${L('按原始金额计算，各项显示值独立保留两位小数。','Figures are rounded after calculation.')}</p>`
    hero.querySelector('#overview').innerHTML=`<div class="unit">${metric?L('同比增长','Year over year'):unit}</div>${bars}<p>${note}</p>`
    document.querySelectorAll('[data-pick="metric"]').forEach(group=>{
      Array.from(group.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(j===metric)))
    })
  }
  function setMetric(i){
    metric=i
    const url=new URL(location.href)
    if(i)url.searchParams.set('metric','growth')
    else url.searchParams.delete('metric')
    history.replaceState(history.state,'',url)
    renderMetric()
  }
  hero.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>setMetric(i))
  renderMetric()
  function bindProducts(){
    choose('metric',setMetric)
    renderMetric()
  }
  function studyNotes(i) {
    const filing='2026-07-22/1225435990'
    const label=i===3 ? L('从晶圆设计到封测，逐步看产出','From circuit design to final testing') : L('从产品收入到归母利润，核对三组数字','Three checks from sales to attributable profit')
    const notes=i===3 ? [
      [L('设计与制造','Design and fabrication'),
       L('DRAM 存储单元用电容保存电荷。单元面积缩小时，电容结构向纵深发展。研究刻蚀与薄膜沉积设备时，我重点看孔深、形貌和膜厚是否均匀。','As DRAM cells shrink, their capacitors extend vertically. I linked etch and deposition tools to the depth and profile of capacitor holes and to film uniformity.')],
      [L('晶圆测试','Wafer testing'),
       L('测试找出坏位后，部分缺陷可以用备用行列修复。如果拿到的已经是修复后的合格裸片数，再乘一次良率就会低估产出。','Spare rows or columns can replace some faulty cells. Applying yield again to a count of good dies after repair understates output.')],
      [L('堆叠与封测','Stacking and testing'),
       L('HBM 需要把多颗裸片垂直连接。我把裸片测试、堆叠和成品测试分开，检查哪一步限制交付。晶圆测试通过后，还要看封装良率和客户认证。','HBM stacks several dies. I considered die testing, stacking and final tests separately. Assembly yield and customer qualification still matter after wafer sorting.')]
    ] : [
      [L('销量 × 售价','Bit volume × price'),
       L('2025 年 DDR 销量按容量增长 282.22%，均价增长 61.00%。把两个增长因子相乘，可复算约 515.37% 的收入增幅，与披露值只差约 0.01 个百分点。','DDR bit sales rose 282.22% and average prices rose 61.00% in 2025. Multiplying the growth factors gives 515.37% revenue growth, within 0.01 percentage point of the filing.'),
       source(filing,252,L('量价表 · 第 252 页','Volume and price · p. 252'))],
      [L('服务器收入占比','Server revenue share'),
       L('2025 年，服务器占主要 DRAM 产品收入的 26.51%。若分母改用公司全部营业收入，占比为 25.84%。服务器收入还包括通用服务器。','Servers accounted for 26.51% of major DRAM sales in 2025, or 25.84% of total company revenue. This category includes conventional servers.'),
       source(filing,249,L('营业收入 · 第 249 页','Revenue · p. 249'))+'　'+source(filing,251,L('应用 · 第 251 页','Applications · p. 251'))],
      [L('利润归属','Profit attribution'),
       L('2025 年合并净利润为 71.44 亿元，扣除少数股东损益 52.69 亿元后，归母净利润为 18.75 亿元。归母占比随各子公司的盈利变化。','Of RMB 7.144bn in 2025 net income, RMB 5.269bn was attributable to non-controlling interests and RMB 1.875bn was attributable to the parent. The split varies with subsidiary earnings.'),
       source(filing,209,L('合并利润表 · 第 209 页','Income statement · p. 209'))]
    ]
    const study=panel.querySelector('article')
    study.insertAdjacentHTML('beforeend',`<div class="ha-deeper">
      <button type="button" aria-expanded="false" aria-controls="ha-notes">${label}</button>
      <div id="ha-notes" hidden>${notes.map(([heading,body,cite],j)=>`<div><strong>0${j+1}　${heading}</strong><p>${body}</p><div class="ha-ref">${cite||''}</div></div>`).join('')}</div>
    </div>`)
    const toggle=study.querySelector('.ha-deeper button')
    const content=study.querySelector('#ha-notes')
    toggle.addEventListener('click',()=>{
      content.hidden=!content.hidden
      toggle.setAttribute('aria-expanded',String(!content.hidden))
    })
  }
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
      ${[3,4,0,1,2].map(i=>`<button type="button" data-case="${i}" aria-controls="ha-study">${labels[i]}</button>`).join('')}
    </div>
    <article id="ha-study"></article>
    <p class="ha-note">${L('以上为个人复盘，数据来自公开披露或假设示例。','My own analysis using public filings and illustrative inputs.')}</p>`)
  const buttons = [...panel.querySelectorAll('[data-case]')]
  function showCase(i) {
    const c=cases[i]
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.case)===i)))
    panel.querySelector('article').innerHTML = `
      <div class="ha-copy"><small>${c.tag}</small><h3 aria-live="polite">${c.title}</h3>
      <p>${c.text}</p><strong>${c.result}</strong><div class="ha-ref">${c.cite}</div></div>
      <div class="ha-figure">${c.chart()}</div>`
    c.setup?.()
    if(i===3 || i===4) studyNotes(i)
    const input=panel.querySelector('input[type=checkbox]')
    if(input) {
      input.addEventListener('change',computeMemory)
      computeMemory()
    }
  }
  buttons.forEach(b=>b.addEventListener('click',()=>{
    const i=Number(b.dataset.case)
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
  showCase(params.get('project')==='huaan' ? 0 : 3)
  openAnchor()
  window.addEventListener('hashchange',()=>{if(!dialog.open)openAnchor()})
  document.querySelectorAll('.ha-intro').forEach(a=>a.addEventListener('click',()=>{
    entry.open=true
    if(location.hash===a.hash)openAnchor()
  }))
})()
