const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)],pad=n=>String(n).padStart(2,'0'),params=new URLSearchParams(location.search)
let track=Object.hasOwn(tracks,params.get('track'))?params.get('track'):'research'
const nav=['modeling','work','experience','editions','lab','contact'], labels=en?['Modeling','Work','Experience','Collections','Data lab','Contact']:['金融建模','研究作品','实习与科研','岗位选集','数据实验室','联系我']
const exp=[
['huaan','2026.07 – 10',L('华安证券研究所 · 研究实习','Hua An Securities · Research intern'),L('半导体与有色金属　/　五个研究案例','Semiconductors and metals · 5 cases'),L('我在有色组协助首席分析师研究存储芯片行业。沿着从设计到封测的生产流程，我梳理了 11 个设备环节和 12 类材料，再结合长鑫科技的公开披露，核对出货量、售价和盈利变化。我也参与了有色公司中报分析及业绩会纪要整理。','I supported the chief analyst on the metals team’s electronics coverage. I mapped 11 equipment categories and 12 material groups across memory chip production, then reviewed CXMT’s filings to analyze shipment volumes, pricing and margins. I also helped review interim reports and earnings calls for metals companies.')],
['ra','2026.02 –',L('本科研究助理 · 文献与理论','Research assistant · Literature'),L('风险投资的治理机制，如何随投资阶段变化？','How does governance change across the VC cycle?'),L('在厦门大学参与传统与加密 VC 比较研究。我按理论机制、样本、方法和局限整理文献，参与中英文框架与研究稿整理，把筛选、代币与股权安排、锁仓和退出放回各自阶段。','At Xiamen University, I support comparative research on traditional and crypto VC. I categorize studies by mechanism, sample, method and limitations and contribute to a bilingual framework spanning screening, hybrid contracts, lockups and exits.'),L('投前筛选 → 投资契约 → 投后治理','Screening → Contracting → Governance')],
['crypto-data','2026.02 –',L('本科研究助理 · 数据与工具','Research assistant · Data and tools'),L('转入交易所，是否就意味着出售？','Does an exchange transfer establish a sale?'),L('我参与机构、项目、交易三层字段设计与研究工具迭代，核对时间、币种、方向及来源。计划解锁、实际到账和转入交易所分别记录。没有成交证据时，出售状态保留未知。','I helped define institution, project and transaction fields and refine research tools. We verify time, currency, direction and source. Scheduled releases, receipts and exchange transfers are separate observations. Sales remain unknown without execution evidence.'),L('字段定义 → 来源核验 → 事件标记','Field definitions → Source checks → Event labels')]]
const heading=(tag,title)=>`<div class="heading"><small>${tag}</small><h2>${title}</h2></div>`
const tabs=(a,fn,idx=0)=>`<div class="tabs">${a.map((s,i)=>`<button aria-pressed="${i===idx}" onclick="switchTab(this);${fn}(${i})">${s}</button>`).join('')}</div>`
function switchTab(b){for(let n of b.parentElement.children)n.setAttribute('aria-pressed',n===b)}
const pdf=(n,label)=>`<a class="primary" href="assets/${n}.pdf" target="_blank" rel="noopener">${label} ↗</a>`
const line=(v1,v2,yrs,lo,hi,labels)=>`<div class="legend">● ${labels[0]}　 <span>◆ ${labels[1]}</span></div><svg class="chart" viewBox="0 0 400 175" role="img" aria-label="${labels.join(' / ')}">${[20,54,88,122,150].map(y=>`<path d="M23 ${y} H377" stroke="#d9e1db"/>`).join('')}${[v1,v2].map((a,k)=>{let pts=a.map((v,i)=>[30+340*i/(a.length-1),145-(v-lo)/(hi-lo)*123]);return `<g fill="${k?'#b35732':'#006f60'}"><polyline points="${pts.join(' ')}" stroke="currentColor" style="color:${k?'#b35732':'#006f60'}" stroke-width="2.6" fill="none" stroke-dasharray="${k?'6 3':'none'}"/>${pts.map(([x,y],i)=>`<g transform="translate(${x} ${y})">${k?'<rect x="-3.5" y="-3.5" width="7" height="7" transform="rotate(45)"/>':'<circle r="4"/>'}<text y="${a[i]>(k?v1:v2)[i]?-10:18}">${a[i].toFixed(yrs.length===5?3:2)}%</text></g>`).join('')}</g>`}).join('')}${yrs.map((y,i)=>`<text x="${30+340*i/(yrs.length-1)}" y="172" fill="#48636a">${y}</text>`).join('')}</svg>`
const bank=()=>line([.953,.996,.914,.817,.752],[.534,.573,.598,.604,.638],[2020,2021,2022,2023,2024],.45,1.04,en?['ICBC','Bank of Qingdao']:['工商银行','青岛银行'])
const bars=(labels,vs,unit='%',scale=Math.max(...vs.map(Math.abs)))=>`<div class="bars">${labels.map((s,i)=>`<div>${s}<b>${vs[i]}${unit}</b><div class="track"><i style="width:${Math.abs(vs[i])/scale*100}%;background:${vs[i]<0?'#b35732':'#087568'}"></i></div></div>`).join('')}</div>`
function exhibit(i){
if(i===12){
 const gains=[-0.0377,0.0361,0.1169,0.1554]
 return `<small>${L('各年 MSPE 相对改善率 · 正值表示误差下降','Annual MSPE reduction · positive means lower error')}</small>
 <div class="diverge">${gains.map((v,j)=>`<div>${2019+j}<span><i style="width:${Math.abs(v)*300}%;${v<0?'right:50%;background:#b35732':'left:50%'}"></i></span><b style="width:6em">${v>0?'+':''}${v.toFixed(4)}%</b></div>`).join('')}</div>`
}
if(i===2)return bank()
if(i===3)return line([28.69,31.47,31.90],[31.64,30.28,30.35],['FY23','FY24','FY25'],28,32.5,['F&N','Nestlé Malaysia'])
if(i===5)return '<small>'+L('预警期方差降幅','Variance reduction · alerts')+'</small>'+bars(en?['1:1 hedge','Rolling OLS','Climate OLS']:['一比一套保','常规滚动 OLS','气候条件 OLS'],[9.3401,43.0457,42.7720])
if(i===7)return `<div class="diverge">${(en?['Software','Auto repair','Illustration']:['软件工程','汽车维修','插画']).map((n,j)=>{let v=[5.83,2.44,-11.61][j];return `<div>${n}<span><i style="width:${Math.abs(v)*4}%;${v<0?'right:50%;background:#b35732':'left:50%'}"></i></span><b>${v>0?'+':''}${v}%</b></div>`}).join('')}</div>`
if(i===1)return '<small>'+L('样本内日波动率','Daily volatility')+'</small>'+bars(en?['ICBC alone','Minimum variance']:['单持工行','最小方差组合'],[1.3619,1.2228], '%',1.5)
if(i===8)return `<div class="cash"><span>${L('应收周转天数','Collection period')}<strong>+10 ${L('天','days')}</strong></span>→<span>${L('期末现金','Closing cash')}<strong>${rows[7][2]}</strong></span></div>`
if(i===6)return bars(['Historical','Delta-normal','Monte Carlo'],[54.03,49.23,50.04],'m USD')
if(i===4)return bars(['W1','W2','W3','W4','W5'],[1.72,2.57,1.38,-.79,-.71])
if(i===13)return bars(['<0.10','0.10–0.25','0.25–0.50','0.50–1','1–2','≥2'],[1454,1629,1279,1245,736,555],'')
return `<div class="stat">${rows[i-1][2]}</div>`}
const card=i=>{let [cat,t,m,s,,,code]=rows[i-1];return `<button class="card" onclick="openCase(${i})"><small>${cat} <span>${code}</span></small><h3>${t}</h3><div class="art">${exhibit(i)}</div><p>${s}</p><b>${L('查看分析','Read study')}　↗</b></button>`}
function bankNote(i){$('#banknote').textContent=[rows[1][3],L('工行净利润率提高，但资产利用率从 2.65% 降到 1.68%，抵消了前者的改善。','ICBC’s asset utilization fell from 2.65% to 1.68%, offsetting the higher net profit margin.'),rows[1][4]][i]}
const linkList=ids=>ids.map(i=>`<button class="listItem" onclick="openCase(${i})"><small>${pad(i)}</small><span>${rows[i-1][1]}</span><b>↗</b></button>`).join('')
$('main').innerHTML=`<header><div class="container top"><a class="brand" href="#home"><i>ZY</i>Zane Yang</a><nav>${nav.map((x,i)=>`<a href="#${x}">${labels[i]}</a>`).join('')}</nav><a class="lang" href="${en?'index':'en'}.html" onclick="this.href=otherPage()">${en?'中文':'EN'} ↗</a><button id="menu" aria-label="Menu" onclick="$('nav').classList.toggle('on')">☰</button></div></header>
<section id="home"><div class="container hero"><div class="bio"><div class="person"><img src="assets/profile.png" alt="Zane Yang"><div><small>FINANCE　 /　 RESEARCH　 /　 DATA</small><h1>${L('杨子敬','Zane Yang')} <em>${L('Zane Yang','杨子敬')}</em></h1></div></div>
<p class="school">${L('厦门大学　·　金融学本科','Finance undergraduate · Xiamen University')}</p>
<h2>${L('从财报读懂企业，<br>用数据检验判断。','Reading companies. <br>Testing assumptions.')}</h2>
<p>${L('我在华安证券研究所参与半导体与有色金属研究，现参与风险投资研究。','I supported semiconductor and metals research at Hua An Securities. I now work on venture capital research.')}</p>
<a href="#huaan-chain" class="ha-intro">${L('华安证券实习 · 存储产业链与长鑫科技','Hua An internship · Memory chips and CXMT')} ↘</a>
<div class="actions"><a class="primary" href="#editions">${L('按岗位看作品','Browse by role')}　↓</a><a href="#modeling">${L('金融建模与 Python','Modeling lab')}　↘</a></div></div>
<div class="paper"><small>${L('银行研究','BANK RESEARCH')}　 /　 2020 — 2024 <button onclick="openCase(2)" aria-label="${rows[1][1]}">↗</button></small><h3>${rows[1][1]}</h3>${bank()}${tabs(en?['ROA gap','Drivers','My role']:['差距变化','原因拆解','我的工作'],'bankNote')}<p id="banknote" aria-live="polite"></p></div></div>
<div class="container creds"><span>CGPA　<strong>3.76 / 4.00</strong></span><span>Dean’s List　<strong>× 2</strong></span><span>2026 ICM　<strong>Honorable Mention</strong></span></div></section>
<section id="work" class="container section">${heading('01　 /　 SELECTED WORK',L('精选研究','Selected studies'))}<div class="grid">${[1,8,5,3,7,2].map(card).join('')}</div><details id="all"><summary>${L('浏览全部 16 件作品','Browse all 16 studies')}　＋</summary><div class="all">${linkList(rows.map((_,i)=>i+1))}</div></details></section>
<section id="experience" class="band"><div class="container section">${heading('02　 /　 EXPERIENCE',L('实习与科研','Research experience'))}${exp.map(([id,date,title,q,detail,flow])=>`<details id="${id}"${id==="huaan"?" open":""}><summary><small>${date}</small><strong>${title}</strong><span>${q}</span></summary><div class="exp"><p>${detail}</p>${flow?`<b>${flow}</b>`:''}</div></details>`).join('')}</div></section>
<section id="editions" class="section container">${heading('03　 /　 COLLECTIONS',L('按岗位读三页','Three studies for each role'))}${tabs(names,'changeRole',Object.keys(tracks).indexOf(track))}<div id="shelf"></div></section>
<section id="lab" class="dark"><div class="section container">${heading('04　 /　 DATA LAB',L('复核笔记','Research checks'))}${tabs(en?['Sample selection','Portfolio weights','Cash scenarios','AI costs']:['检验样本','组合权重','回款情景','AI 成本'],'lab')}<div id="bench"></div></div></section>
<section class="section container" id="product">${heading('05　 /　 PRODUCT NOTES',L('从用户需求到产品设计','From user needs to design'))}<div class="grid">${[[L('食刻','SHIKE'),L('怎样处理未计价的 AI 调用？','How do we handle unpriced calls?'),L('我参与周报指标和成本核对设计。免费与缺价分开记录，目标变更按历史快照计算。','I helped design reporting and cost checks. Separate missing prices from free calls and preserve historical targets.'),"lab(3);location.hash='lab'"],[L('拾礼','Shili'),L('偏好属于谁？','Whose preference is it?'),L('我参与偏好提取与原文核验流程设计。用虚构对话演示如何纠正说话人归属。','I helped design preference extraction and citation checks. A fictional dialogue illustrates speaker correction.'),"demo()"],['Brandstorm',L('先简化哪一步？','What should we simplify?'),rows[10][3],'openCase(11)']].map(([tag,t,s,act])=>`<button class="card" onclick="${act}"><small>${tag}</small><h3>${t}</h3><p>${s}</p><b>${L('查看示例','View example')} ↗</b></button>`).join('')}</div></section>
<footer class="dark" id="contact"><div class="container section"><div>${heading('06　 /　 CONTACT',L('联系杨子敬','Contact Zane'))}<p>${L('厦门大学 · 金融学本科 · 预计 2028 年完成学业','Xiamen University · Finance · Expected completion 2028')}</p><p>Distinction Award　 /　 Dean’s List 202504 & 202604</p><div class="actions"><a href="mailto:3296294528@qq.com">3296294528@qq.com ↗</a><a href="https://github.com/zane-158dou">GitHub ↗</a><a href="#home">↑ ${L('顶部','Top')}</a></div></div><aside>${['zh','en'].map((lang,i)=>`<a href="assets/qr-${lang}.png" download><img src="assets/qr-${lang}.png" alt="QR ${lang}">${i?'EN':'中文'} ↓</a>`).join('')}<p>${L('下载网站二维码','Download website QR codes')}</p></aside></div></footer>`
bankNote(0)
$('nav').onclick=()=>$('nav').classList.remove('on')
function changeRole(i){track=Object.keys(tracks)[i];sync();shelf()}
function shelf(){$('#shelf').innerHTML=`<div>${linkList(tracks[track])}</div><div class="book"><small>${names[Object.keys(tracks).indexOf(track)]}</small>${pdf(track,L('打开三页作品集 · PDF','Open Chinese PDF · 3 pages'))}</div>`}
shelf()
function sync(key){let u=new URL(location.href);u.searchParams.set('track',track);if(key)u.searchParams.set('project',key);else u.searchParams.delete('project');try{history.replaceState(null,'',u)}catch{}}
const dialog=$('dialog')
function modal(content){dialog.innerHTML=`<button class="close" aria-label="Close" onclick="dialog.close()">×</button>${content}`;dialog.showModal();dialog.scrollTop=0}
dialog.onclose=()=>sync()
dialog.onclick=e=>{if(e.target===dialog&& (e.clientX<dialog.getBoundingClientRect().left||e.clientX>dialog.getBoundingClientRect().right))dialog.close()}
function otherPage(key){
 const u=new URL(en?'index.html':'en.html',location.href)
 if(params.has('track')||track!=='research')u.searchParams.set('track',track)
 let course=new URL(location.href).searchParams.get('course')
 if(course)u.searchParams.set('course',course)
 if(key)u.searchParams.set('project',key)
 u.hash=location.hash||'#home'
 return u.href
}
function openCase(i){
let [cat,t,m,s,d,limit,code]=rows[i-1];sync(keys[i-1])
modal(`<small>${cat}　/　${code}</small><h2>${t}</h2><p>${s}</p>${[13,5,6,1].includes(i)?`<button class="labgo" onclick="dialog.close();choose(${[13,5,6,1].indexOf(i)},true);mRoot.scrollIntoView()">${L('打开交互模型','Open interactive model')} ↗</button>`:''}<div class="art">${exhibit(i)}</div>${i===13?L('单位为百万份，横条显示记录数','Millions of units · bars show record counts'):''}<b>${L('方法与分工','Method & contribution')}</b><p>${d}</p><b>${L('结论边界','Scope')}</b><p>${limit}</p>${i===12?`<p><small>${L('数据取自 Ltifi 等（2026）。图表来自含 AI 辅助内容的研究练习，PDF 仅展示个人提案。','Data from Ltifi et al. (2026). Figures come from an AI-assisted study exercise. The PDF covers my proposal only.')} <a href="https://doi.org/10.5281/zenodo.21592983">Zenodo ↗</a></small></p>`:''}${pdf(pad(i),L('阅读作品选页 · PDF','Read one-page study · Chinese PDF'))} <a class="other" href="${otherPage(keys[i-1])}">${en?'中文':'EN'} ↗</a>`)}
function demo(){modal(`<small>${L('虚构对话 · 流程示意','Fictional dialogue · Prototype')}</small><h2>${L('谁喜欢咖啡？','Who likes coffee?')}</h2><p>${L('送礼人：“我喜欢咖啡。”','Giver: “I love coffee.”')}</p><p>${L('收礼人：“最近每周都去徒步。”','Recipient: “I hike every weekend.”')}</p><p id="gift">${L('待核验推荐：咖啡豆','Unverified suggestion: coffee beans')}</p><button class="primary" onclick="$('#gift').textContent=this.dataset.text;this.hidden=true" data-text="${L('咖啡偏好来自送礼人。改为询问收礼人是否需要徒步装备。','Coffee belongs to the giver. Ask the recipient whether they need hiking gear.')}">${L('核对原话','Check attribution')}</button>`)}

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
lab(0)
