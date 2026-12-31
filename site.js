const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)],pad=n=>String(n).padStart(2,'0'),params=new URLSearchParams(location.search)
let track=Object.hasOwn(tracks,params.get('track'))?params.get('track'):'research'
const nav=['editions','experience','work','modeling','contact']
const labels=en?['Collections','Experience','Studies','Models','Contact']:['岗位选集','实习与科研','研究作品','交互模型','联系']
const exp=[
['huaan','2026.07 – 10',L('华安证券研究所 · 研究实习','Hua An Securities · Research intern'),L('半导体与有色金属　/　五个研究案例','Semiconductors and metals · 5 cases'),L('我在有色组协助首席分析师研究存储芯片，梳理了从设计到封测的 11 个设备环节和 12 类材料，再结合长鑫科技的公开披露，核对出货量、售价和盈利变化。我也参与了有色公司中报分析及业绩会纪要整理。','I supported the chief analyst on the metals team’s electronics coverage. I mapped 11 equipment categories and 12 material groups across memory chip production, then reviewed CXMT’s filings to analyze shipment volumes, pricing and margins. I also helped review interim reports and earnings calls for metals companies.')],
['ra','2026.02 –',L('本科研究助理 · 文献与理论','Research assistant · Literature'),L('风险投资的治理机制，如何随投资阶段变化？','How does governance change across the VC cycle?'),L('在厦门大学参与传统与加密 VC 比较研究。我按理论机制、样本、方法和局限整理文献，参与中英文框架与研究稿整理，把筛选、代币与股权安排、锁仓和退出放回各自阶段。','At Xiamen University, I support comparative research on traditional and crypto VC. I categorize studies by mechanism, sample, method and limitations and contribute to a bilingual framework spanning screening, hybrid contracts, lockups and exits.'),L('投前筛选 → 投资契约 → 投后治理','Screening → Contracting → Governance')],
['crypto-data','2026.02 –',L('本科研究助理 · 数据与工具','Research assistant · Data and tools'),L('转入交易所，是否就意味着出售？','Does an exchange transfer establish a sale?'),L('我参与机构、项目、交易三层字段设计与研究工具迭代，核对时间、币种、方向及来源。计划解锁、实际到账和转入交易所分别记录。没有成交证据时，出售状态保留未知。','I helped define institution, project and transaction fields and refine research tools. We verify time, currency, direction and source. Scheduled releases, receipts and exchange transfers are separate observations. Sales remain unknown without execution evidence.'),L('字段定义 → 来源核验 → 事件标记','Field definitions → Source checks → Event labels')]]
const heading=(tag,title)=>`<div class="heading"><small>${tag}</small><h2>${title}</h2></div>`
const tabs=(a,fn,idx=0)=>`<div class="tabs">${a.map((s,i)=>`<button aria-pressed="${i===idx}" onclick="switchTab(this);${fn}(${i})">${s}</button>`).join('')}</div>`
function switchTab(b){for(let n of b.parentElement.children)n.setAttribute('aria-pressed',n===b)}
const pdf=(n,label)=>`<a class="primary" href="assets/${n}.pdf" target="_blank" rel="noopener">${label} ↗</a>`
const line=(v1,v2,yrs,lo,hi,labels)=>`<div class="legend">● ${labels[0]}　 <span>◆ ${labels[1]}</span></div><svg class="chart" viewBox="0 0 400 175" role="img" aria-label="${labels.join(' / ')}">${[20,54,88,122,150].map(y=>`<path d="M23 ${y} H377" stroke="#d9e1db"/>`).join('')}${[v1,v2].map((a,k)=>{let pts=a.map((v,i)=>[30+340*i/(a.length-1),145-(v-lo)/(hi-lo)*123]);return `<g fill="${k?'#a44f2e':'#006f60'}"><polyline points="${pts.join(' ')}" stroke="currentColor" style="color:${k?'#a44f2e':'#006f60'}" stroke-width="2.6" fill="none" stroke-dasharray="${k?'6 3':'none'}"/>${pts.map(([x,y],i)=>`<g transform="translate(${x} ${y})">${k?'<rect x="-3.5" y="-3.5" width="7" height="7" transform="rotate(45)"/>':'<circle r="4"/>'}<text y="${a[i]>(k?v1:v2)[i]?-10:18}">${a[i].toFixed(yrs.length===5?3:2)}%</text></g>`).join('')}</g>`}).join('')}${yrs.map((y,i)=>`<text x="${30+340*i/(yrs.length-1)}" y="172" fill="#48636a">${y}</text>`).join('')}</svg><details class="values"><summary>${L('查看逐年数据','Annual figures')}</summary>
<table><thead><tr><th>${L('年份','Year')}</th>${labels.map(l=>`<th>${l}</th>`).join('')}</tr></thead>
<tbody>${yrs.map((y,j)=>`<tr><th>${y}</th><td>${v1[j]}%</td><td>${v2[j]}%</td></tr>`).join('')}</tbody></table></details>`
const bank=()=>line([.953,.996,.914,.817,.752],[.534,.573,.598,.604,.638],[2020,2021,2022,2023,2024],.45,1.04,en?['ICBC','Bank of Qingdao']:['工商银行','青岛银行'])
const bars=(labels,vs,unit='%',scale=Math.max(...vs.map(Math.abs)))=>`<div class="bars">${labels.map((s,i)=>`<div>${s}<b>${vs[i]}${unit}</b><div class="track"><i style="width:${Math.abs(vs[i])/scale*100}%;background:${vs[i]<0?'#a44f2e':'#087568'}"></i></div></div>`).join('')}</div>`
function exhibit(i){
if(i===12){
 const gains=[-0.0377,0.0361,0.1169,0.1554]
 return `<small>${L('各年 MSPE 相对改善率 · 正值表示误差下降','Annual MSPE reduction · positive means lower error')}</small>
 <div class="diverge">${gains.map((v,j)=>`<div>${2019+j}<span><i style="width:${Math.abs(v)*300}%;${v<0?'right:50%;background:#a44f2e':'left:50%'}"></i></span><b style="width:6em">${v>0?'+':''}${v.toFixed(4)}%</b></div>`).join('')}</div>`
}
if(i===2)return bank()
if(i===3)return line([28.69,31.47,31.90],[31.64,30.28,30.35],['FY23','FY24','FY25'],28,32.5,['F&N','Nestlé Malaysia'])
if(i===5)return '<small>'+L('预警期方差降幅','Variance reduction · alerts')+'</small>'+bars(en?['1:1 hedge','Rolling OLS','Climate OLS']:['一比一套保','常规滚动 OLS','气候条件 OLS'],[9.3401,43.0457,42.7720])
if(i===7)return `<div class="diverge">${(en?['Software','Auto repair','Illustration']:['软件工程','汽车维修','插画']).map((n,j)=>{let v=[5.83,2.44,-11.61][j];return `<div>${n}<span><i style="width:${Math.abs(v)*4}%;${v<0?'right:50%;background:#a44f2e':'left:50%'}"></i></span><b>${v>0?'+':''}${v}%</b></div>`}).join('')}</div>`
if(i===1)return '<small>'+L('样本内日波动率','Daily volatility')+'</small>'+bars(en?['ICBC alone','Minimum variance']:['单持工行','最小方差组合'],[1.3619,1.2228], '%',1.5)
if(i===8)return `<div class="cash"><span>${L('应收周转天数','Collection period')}<strong>+10 ${L('天','days')}</strong></span>→<span>${L('期末现金','Closing cash')}<strong>${rows[7][2]}</strong></span></div>`
if(i===6)return bars(['Historical','Delta-normal','Monte Carlo'],[54.03,49.23,50.04],'m USD')
if(i===4)return bars(['W1','W2','W3','W4','W5'],[1.72,2.57,1.38,-.79,-.71])
if(i===13)return bars(['<0.10','0.10–0.25','0.25–0.50','0.50–1','1–2','≥2'],[1454,1629,1279,1245,736,555],'')
return `<div class="stat">${rows[i-1][2]}</div>`}

// Project numbers match the existing one-page PDFs.
const blurbs = en ? [
  'Compare 167 Excel results with an AI reproduction.',
  'Check five years of ratios and the asset denominator.',
  'Trace rebates to the notes before comparing margins.',
  'Rebuild five weeks of simulated returns.',
  'Compare hedges over the same alert intervals.',
  'Estimate the same exposure three ways.',
  'Map occupational demand to enrollment scenarios.',
  'Connect collection periods to closing cash.',
  'Check the limits of export share as evidence.',
  'Separate the overseas budget from reported data.',
  'Translate survey responses into a product hypothesis.',
  'Test the timing of a news signal out of sample.',
  'Measure how top sellers skew the average.',
  'Review a correlation based on just 24 paired returns.',
  'Account for six years excluded by a log transform.',
  'Map equipment to sourcing, production and service.'
] : [
  '逐项比对 Excel 与 AI 复现的 167 对数值。',
  '复核工行五年经营比率的资产分母。',
  '追到返利附注，统一费用分类后再比较。',
  '从模拟交易台账复核五周收益。',
  '在相同的预警区间比较套保策略。',
  '用三种方法估计同一组头寸的风险。',
  '将职业需求变化映射到招生情景。',
  '沿营运资本变动追踪期末现金。',
  '用贸易数据核对出口份额的解释范围。',
  '区分已披露的支出与海外扩张预算。',
  '从问卷中提炼可验证的产品假设。',
  '在样本外比较不同新闻时点的预测误差。',
  '量化少数畅销游戏对样本均值的影响。',
  '复核 24 对月收益，说明短样本的局限。',
  '逐年核对取对数后减少的六个观测。',
  '沿供给、生产与销售服务拆解经营指标。'
]
const roleNotes = en ? [
  'Check the basis for comparing companies and markets.',
  'Connect financial disclosures to cash flow and budgets.',
  'Reproduce a portfolio and stress-test its risk.',
  'Trace a result back to the sample and its assumptions.'
] : ['看我如何核对可比口径','从财报附注追到现金流和预算','复算组合，再检验风险敞口','从结论回到样本和模型假设']
const chapters = en?['Case studies','Research library','Product notes']:['代表作','研究目录','产品实践']
const roleIds = Object.keys(tracks)
const dialog = $('dialog')
const entryLink = (i,page=0)=>`<a class="listItem" href="${page?('?track='+track+'&project='+keys[i-1]+'#editions'):('?project='+keys[i-1]+'#work')}" data-project="${i}">
  <small>${page?L('第 '+page+' 页','Page '+page):pad(i)}</small>
  <span><strong>${rows[i-1][1]}</strong>${page?`<em>${blurbs[i-1]}</em>`:''}</span><b aria-hidden="true">→</b></a>`
const highlights = [
  [8,L('回款慢十天，现金会怎样？','What if customers pay ten days later?'),L('竞赛情景','Case competition'),L('我参与测算应收账款周转对期末现金的影响。','I helped model the cash impact of a longer collection period.')],
  [5,rows[4][1],L('团队课程','Team study'),L('我参与设计研究框架。预警期内，气候策略未见显著改善。','I helped design the comparison. Climate data showed no significant gain during alerts.')],
  [12,rows[11][1],L('个人提案与复盘','Proposal & review'),L('我逐年扩展训练窗口。新闻再滞后一天，改善就消失了。','I checked the timing with expanding windows. The gain disappeared with another day of lag.')]
]
const metricsText = [L('−4.30 亿元','−RMB 430m'),L('−0.2737 个百分点','−0.2737 pp'),L('0.0599%','0.0599%')]
const captions=[L('科大讯飞 · 2027 年末现金较基准','iFLYTEK · 2027 cash vs baseline'),L('预警期方差降幅 · 气候策略减常规策略','Variance reduction · climate minus baseline'),L('加入新闻后样本外预测误差降幅','Out-of-sample MSPE reduction')]
const cards=highlights.map(([i,t,type,detail],j)=>`<a class="card" href="?project=${keys[i-1]}#work" data-project="${i}">
  <small>${type}<span>${rows[i-1][6]}</span></small><h3>${t}</h3>
  <div class="pull"><strong>${metricsText[j]}</strong>${captions[j]}</div>
  <p>${detail}</p><b>${L('阅读分析','Read study')}　→</b></a>`).join('')
const groupIds=[[2,3,8,10,16],[1,4,5,6,14],[7,9,11,12,13,15]]
const groupLabels=en?['Companies & industries','Investments & risk','Data & applied studies']:['公司与行业','投资与风险','数据与应用']
const productItems=[
  [L('食刻','SHIKE'),L('没有单价的调用能记为免费吗？','Is an unpriced request free?'),L('我参与周报指标和成本核对设计。用虚构记录区分缺价与零价。','I helped design reporting checks. Fictional records illustrate missing and zero prices.'),'href="?check=cost#lab" data-check="3"'],
  [L('拾礼','Shili'),L('偏好属于谁？','Whose preference is it?'),L('我参与偏好提取与原文核验流程设计。通过虚构对话核对说话人。','I helped design a citation check. A fictional exchange shows how it works.'),'href="?project=gift#product" data-project="gift"'],
  ['Brandstorm',rows[10][1],rows[10][3],'href="?project=survey#product" data-project="11"']
]
const email='3296294528@qq.com'
const contents=`<a class="skip" href="#home">${L('跳到正文','Skip to content')}</a>
<header><div class="container top">
  <a class="brand" href="#home"><i>ZY</i>Zane Yang</a>
  <a class="lang" href="${en?'index':'en'}.html" onclick="this.href=otherPage()">${en?'中文':'EN'}</a>
  <button id="menu" aria-expanded="false" aria-controls="links" aria-label="${L('导航菜单','Navigation menu')}">☰</button>
  <nav id="links" aria-label="${L('主导航','Main navigation')}">${nav.map((id,i)=>`<a href="#${id}">${labels[i]}</a>`).join('')}</nav>
</div></header>
<section id="home" tabindex="-1"><div class="container hero">
 <div class="bio">
  <div class="person"><img src="assets/avatar.jpg" alt="" width="78" height="78"><div>
  <h1>${L('杨子敬','Zane Yang')} <em>${L('Zane Yang','杨子敬')}</em></h1>
  <p class="school">${L('厦门大学 · 金融学本科 · 预计 2028 年 6 月毕业','Finance · Xiamen University · June 2028 (expected)')}</p></div></div>
  <h2>${L('从财报读懂企业，<br>用数据检验判断。','Reading companies.<br>Testing assumptions.')}</h2>
  <p>${L('我在华安证券研究所参与半导体与有色金属研究<span class="extra">，核对存储芯片的销量、售价与收入</span>。现参与风险投资研究。','I supported semiconductor and metals research at Hua An Securities. I now study venture capital.')}</p>
  <div class="actions"><a class="primary" href="#editions">${L('按岗位看作品','Browse by role')}　↓</a><a class="quiet" href="#experience">${L('查看实习复盘','Internship cases')}　→</a></div>
 </div>
 <article class="paper">
  <small><span>${L('长鑫科技　/　个人复盘','CXMT　/　CASE STUDY')}</span><span>2025 vs 2024</span></small>
  <h3>${L('增速更快，新增收入就更多吗？','Which product added more revenue?')}</h3>
  <div class="compare" id="hero-chart"></div>
  <div class="paperfoot"><a href="#huaan-cxmt" class="ha-intro">${L('查看量价拆解','Check volume and price')}　→</a>
  <a target="_blank" rel="noopener" href="https://static.cninfo.com.cn/finalpage/2026-07-22/1225435990.PDF#page=250">${L('招股书 · 第 250 页','Prospectus · p. 250')} ↗</a></div>
 </article>
</div><div class="container creds"><span>CGPA <strong>3.76 / 4.00</strong></span><span>Dean’s List <strong>× 2</strong></span><span>2026 ICM <strong>Honorable Mention</strong></span></div></section>
<section id="editions" class="section container">${heading('01　 /　 COLLECTIONS',L('按岗位看作品','Browse by role'))}
${tabs(names,'changeRole',roleIds.indexOf(track))}<div id="shelf"></div></section>
<section id="experience" class="band"><div class="container section">${heading('02　 /　 EXPERIENCE',L('实习与科研','Research experience'))}
${exp.map(([id,date,title,q,detail,flow])=>`<details id="${id}"${id==='huaan'?' open':''}><summary><small>${date}</small><strong>${title}</strong><span>${q}</span></summary><div class="exp"><p>${detail}</p>${flow?`<b>${flow}</b>`:''}</div></details>`).join('')}</div></section>
<section id="work" class="container section">${heading('03　 /　 SELECTED STUDIES',L('研究作品','Selected studies'))}
 <div class="grid">${cards}</div>
 <details id="all"><summary>${L('浏览全部 16 件作品','Explore all 16 studies')}</summary>
 <div class="catalog">${groupIds.map((ids,j)=>`<div><h3>${groupLabels[j]}</h3>${ids.map(i=>entryLink(i)).join('')}</div>`).join('')}</div></details>
 <div id="product"><h3>${chapters[2]}</h3><div class="grid">${productItems.map(([tag,t,s,attrs])=>`<a class="card" ${attrs}><small>${tag}</small><h3>${t}</h3><p>${s}</p><b>${L('查看示例','View example')}　→</b></a>`).join('')}</div></div>
</section>
<section class="dark" id="lab"><div class="section container">${heading('04B　 /　 RESEARCH CHECKS',L('复核笔记','Research checks'))}
${tabs(en?['Sample selection','Portfolio weights','Cash scenarios','AI costs']:['检验样本','组合权重','回款情景','AI 成本'],'selectCheck')}
<div id="bench"></div></div></section>
<footer id="contact"><div class="container section"><div>${heading('05　 /　 CONTACT',L('联系杨子敬','Contact Zane'))}
<p>${L('厦门大学 · 金融学本科 · 预计 2028 年 6 月毕业','Xiamen University · Finance · Expected June 2028')}</p>
<p>Distinction Award　 /　 Dean’s List 202504 & 202604</p>
<div class="actions"><a class="primary" href="mailto:${email}">${email} ↗</a><button onclick="copyText(email)">${L('复制邮箱','Copy email')}</button><a href="https://github.com/zane-158dou">GitHub ↗</a><a href="#home">↑ ${L('顶部','Top')}</a></div></div>
<aside>${['zh','en'].map((lang,i)=>`<a href="assets/qr-${lang}.png" download><img src="assets/qr-${lang}.png" alt="">${i?'EN':'中文'} ↓</a>`).join('')}<p>${L('下载网站二维码','Download site QR codes')}</p></aside></div></footer>`
$('main').innerHTML=contents
$('main').before($('.skip'),$('header'))
function changeRole(i){
 track=roleIds[i]
 const u=new URL(location.href)
 u.searchParams.set('track',track)
 u.hash='editions'
 history.replaceState(null,'',u)
 shelf()
}
function roleUrl(){return '?track='+track+'#editions'}
function shelf(){
 const index=roleIds.indexOf(track)
 switchTab($$('#editions .tabs button')[index])
 $('#shelf').innerHTML=`<div class="book"><small>${names[index]}</small><h3 aria-live="polite">${roleNotes[index]}</h3>
 ${pdf(track,L('打开作品集 · 中文 PDF · 3 页','Open Chinese PDF · 3 pages'))}
 <button class="share" onclick="copyText(new URL(roleUrl(),location.href).href)">${L('复制选集链接','Copy collection link')}</button></div>
 <div>${tracks[track].map((i,j)=>entryLink(i,j+1)).join('')}</div>`
}
shelf()
let timer
async function copyText(value){
 const n=dialog.open?$('#dialogNotice'):$('#notice')
 clearTimeout(timer)
 try{await navigator.clipboard.writeText(value);n.textContent=L('已复制','Copied')}
 catch{n.textContent=L('请手动复制 ','Copy manually ')+value}
 timer=setTimeout(()=>n.textContent='',6000)
}

let test=0
function lab(i){test=i;$$('#lab .tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));let a=[15,1,8,0][i]
let opts=(en?[['Linear','Log specification'],['ICBC only','Minimum variance'],['Slower collection','Higher expenses'],['Unpriced','Price supplied']]:[['线性规格','混合对数'],['单持工行','最小方差'],['回款变慢','费用率上升'],['存在缺价','补齐价格']])[i]
$('#bench').innerHTML=`<div><h3>${a?rows[a-1][1]:L('没有价格的请求能记为免费吗？','Is an unpriced request free?')}</h3><p>${[L('香港外资净流入 · 1982–2024','Hong Kong FDI · 1982–2024'),L('样本内日波动率 · 60 对收益','In-sample daily volatility · 60 paired returns'),L('2027 年团队情景 · 分别与基准比较','2027 team scenarios · separate baseline comparisons'),L('食刻 · 虚构数据，非实际运营记录','SHIKE · fictional data only')][i]}</p>${tabs(opts,'run',i<2?1:0)}${a?`<button class="more" onclick="openCase(${a})">${L('研究详情','Study notes')} ↗</button>`:''}</div><div id="result" aria-live="polite"></div>`;run(i<2?1:0)}
function run(v){
let n,desc,body=''
if(test===0){n=v?'37 / 43':'43 / 43';desc=v?L('1985 年外资净流入占比为负，另五年 GDP 增长率为负。取对数后无法纳入。','FDI share was negative in 1985 and GDP growth was negative in five other years. Their real logs are undefined.'):L('六个负值均有原始记录，线性模型保留全部年份。','All six negatives are observed. The linear model retains every year.')
body='<div class="years">'+Array.from({length:43},(_,j)=>`<span class="${v&&[1985,1998,2009,2019,2020,2022].includes(j+1982)?'omit':''}">${j+1982}</span>`).join('')+'</div>'}
if(test===1){n=v?'1.2228%':'1.3619%';desc=v?L('相对单持工行，样本内日波动率降低约 10.2%。','Daily volatility fell about 10.2% relative to ICBC alone.'):L('基准持仓。按不含股息的日收益计算。','Baseline holding using daily returns excluding dividends.');body=bars(en?['ICBC','Hainan Rubber']:['工商银行','海南橡胶'],v?[88.32,11.68]:[100,0], '%',100)}
if(test===2){n=v?L('−0.95 亿元','−RMB 95m'):L('−4.30 亿元','−RMB 430m');desc=v?L('销售与管理费用率合计上升 0.5 个百分点，归母净利润预计减少约 0.95 亿元。','A 0.5 percentage point rise in combined selling and administrative expense ratios reduces attributable profit by about RMB 95m.'):rows[7][3];body='<b>'+ (v?L('归母净利润变化','Change in attributable profit'):L('年末现金变化','Change in closing cash'))+'</b>'}
if(test===3){n=v?'¥ 0.13':'¥ 0.10';body=`<b>${v?L('完整金额 · 6/6','Total · 6/6'):L('已知小计 · 5/6','Known subtotal · 5/6')}</b><p>A　3 × ¥0.02　　B　1 × ¥0.04<br>C　1 × ¥0.00　　D　1 × ${v?'¥0.03':'?'}</p>`;desc=L('免费请求已有零价记录。缺价时只报已知小计，补齐 D 的单价后再汇总。','Free calls have a recorded zero price. Report a subtotal until D has a price.')}
$('#result').innerHTML=`<strong>${n}</strong>${body}<p>${desc}</p>`}


const checkNames=['sample','weights','cash','cost']
const checkCases=[15,1,8]
function selectCheck(i){
 const u=new URL(location.href)
 u.searchParams.set('check',checkNames[i]);u.hash='lab'
 history.replaceState(history.state,'',u)
 lab(i)
}
function focusSection(el){
 el.tabIndex=-1
 el.focus({preventScroll:true})
 el.scrollIntoView({behavior:'instant'})
}
function otherPage(){
 const u=new URL(location.href)
 u.pathname=en?'/index.html':'/en.html'
 return u.href
}
function modal(content){
 dialog.innerHTML=`<button class="close" aria-label="${L('关闭','Close')}" onclick="closeStudy()">×</button>${content}`
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 $('.close').focus()
}
const modelCases=[13,5,6,1]
let returnControl
function openCase(i,trigger=document.activeElement){
 returnControl=trigger
 const key=i==='gift'?i:keys[i-1]
 const u=new URL(location.href)
 u.searchParams.set('project',key)
 history.pushState({study:key},'',u)
 showStudy(key)
}
const legacyProjects={'ml-notebook':'ml-report','ml-presentation':'ml-report','ie-presentation':'ie-report'}
function showStudy(key){
 if(key==='gift')return demo()
 const i=1+keys.indexOf(Object.hasOwn(legacyProjects,key)?legacyProjects[key]:key)
 if(!i)return
 const [cat,t,m,s,d,limit,code]=rows[i-1]
 const model=modelCases.indexOf(i), check=checkCases.indexOf(i)
 const takeaway=i===1?L('两张表共 167 对数值，在显示精度内全部一致。','All 167 comparisons matched at the precision shown.'):s
 const extra=i===12?L('数据取自 Ltifi 等（2026）。图表来自含 AI 辅助内容的研究练习，PDF 仅展示个人提案。','Data from Ltifi et al. (2026). This exercise used AI assistance. The PDF covers my proposal only.'):''
 modal(`<small>${cat}　/　${code}</small><h2 id="case-title">${t}</h2>
 <p class="takeaway">${takeaway}</p>
 <b>${L('方法与分工','Method & contribution')}</b><p>${d}</p>
 <div class="art">${i===1?'<strong>Table 0　91　 /　 Table 4　76</strong><p>'+s+'</p>':''}${exhibit(i)}
 ${i===13?L('区间单位为百万份，横条显示记录数','Millions of units · bars show record counts'):''}</div>
 <b>${L('结论边界','Scope')}</b><p>${limit}</p>
 ${extra?`<p>${extra} <a href="https://doi.org/10.5281/zenodo.21592983">Zenodo ↗</a></p>`:''}
 <div class="dialoglinks">
 ${model>=0?`<button onclick="explore('course',${model},${i})">${L('打开交互模型','Open interactive model')} →</button>`:''}
 ${check>=0?`<button onclick="explore('check',${check},${i})">${L('查看复核笔记','Research checks')} →</button>`:''}</div>
 <div class="actions">${pdf(pad(i),L('阅读中文选页 · 1 页 PDF','Chinese PDF · 1 page'))}
 <button onclick="copyText(location.href)">${L('复制链接','Copy link')}</button><a href="${otherPage()}">${en?'中文':'EN'}</a></div>
 <div role="status" id="dialogNotice"></div>`)
}
function closeStudy(){
 if(history.state?.study){history.back();return}
 dialog.close()
 const u=new URL(location.href)
 const i=1+keys.indexOf(u.searchParams.get('project'))
 u.searchParams.delete('project')
 if(!u.hash || u.hash==='#home')u.hash=tracks[track].includes(i)?'editions':'work'
 history.replaceState(null,'',u)
 focusSection(document.getElementById(u.hash.slice(1))||$('#work'))
}
dialog.oncancel=e=>{e.preventDefault();closeStudy()}
dialog.onclick=e=>{
 if(e.target!==dialog)return
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeStudy()
}
function explore(type,n,i){
 dialog.close()
 const u=new URL(location.href)
 u.searchParams.delete('project')
 u.searchParams.set(type,type==='course'?modules[n][0]:checkNames[n])
 u.hash=type==='course'?'modeling':'lab'
 history.pushState({origin:i},'',u)
 if(type==='course')choose(n)
 else lab(n)
 addReturn(type)
 focusSection((type==='course'?mRoot:$('#lab')).querySelector('h2'))
}
function addReturn(type){
 const parent=type==='course'?mRoot:$('#lab')
 parent.querySelector('.back-study')?.remove()
 const btn=document.createElement('button')
 btn.className='back-study'
 btn.textContent=L('← 返回作品','← Back to study')
 btn.onclick=()=>history.back()
 parent.querySelector('.heading').prepend(btn)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-project],a[data-check]')
 if(!a||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.button!==0)return
 e.preventDefault()
 if(a.hasAttribute('data-project'))openCase(a.dataset.project==='gift'?'gift':Number(a.dataset.project),a)
 else{selectCheck(Number(a.dataset.check));focusSection($('#lab h2'))}
})


function demo(){modal(`<small>${L('虚构对话 · 流程示意','Fictional dialogue · Prototype')}</small><h2 id="case-title">${L('谁喜欢咖啡？','Who likes coffee?')}</h2><p>${L('送礼人：“我喜欢咖啡。”','Giver: “I love coffee.”')}</p><p>${L('收礼人：“最近每周都去徒步。”','Recipient: “I hike every weekend.”')}</p><p id="gift" aria-live="polite">${L('待核验推荐：咖啡豆','Unverified suggestion: coffee beans')}</p><button class="primary" onclick="$('#gift').textContent=this.dataset.text;this.hidden=true" data-text="${L('咖啡偏好来自送礼人。改为询问收礼人是否需要徒步装备。','Coffee belongs to the giver. Ask the recipient whether they need hiking gear.')}">${L('核对原话','Check attribution')}</button>`)}
