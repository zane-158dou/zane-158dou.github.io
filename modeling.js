const modules=[
 ['python',13,'Machine Learning with Python',L('游戏历史销量估计','Historical game sales')],
 ['palm',5,'Financial Engineering',L('棕榈油期现对冲','Palm oil hedging')],
 ['risk',6,'Risk Management',L('A 股组合风险与对冲','A-share risk and hedging')],
 ['weights',1,'Portfolio Management',L('两股组合与有效前沿','Two-stock efficient frontier')]
]
const mRoot=document.createElement('section')
mRoot.id='modeling';mRoot.className='container section'
$('#lab').before(mRoot)
const order=[3,1,2,0]
const modelPrompts=en?['Adjust scores and inspect the error','Compare strategies during alerts','Test seven market shocks','Change the weights and compare risk']:['调整评分，观察历史估计','对比预警期的套保策略','测试七种市场冲击','调整权重，比较日波动率']
mRoot.innerHTML=`<div class="heading"><small>04A　 /　 INTERACTIVE MODELS</small><h2>${L('交互模型','Interactive models')}</h2></div>
<div class="choices">${order.map(n=>`<button data-model="${n}" aria-controls="study" aria-expanded="false" onclick="toggleModel(${n})">
<small>${rows[modules[n][1]-1][6].split(' ·')[0]} <span aria-hidden="true">＋</span></small><b>${modules[n][3]}</b><span>${modelPrompts[n]}</span></button>`).join('')}</div>
<div id="study" hidden></div>`
let courseIndex=-1
const cachedViews=new Map()
function toggleModel(n){
 choose(n===courseIndex?-1:n,true)
}
let pending
function loadData(){
 if(!pending)pending=new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src='models.js'
  script.onload=()=>typeof M!=='undefined'?resolve():reject()
  script.onerror=reject
  document.head.append(script)
 }).catch(e=>{pending=null;throw e})
 return pending
}
const colors=['#007262','#b15532','#425d82']
const localNames=en?['Critic score','User score','Critic reviews','User reviews','Release year','Platform','Genre']:['媒体评分','玩家评分','媒体评价数','玩家评价数','发行年份','游戏平台','游戏类型']
const stat=(n,v)=>`<div><span>${n}</span><strong>${v}</strong></div>`
const metrics=(...s)=>'<div class="metrics">'+s.join('')+'</div>'
const scaleInput=(id,title,min,max,step,value,fn)=>`<label for="${id}">${title}<output id="${id}Out">${value}</output><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}" oninput="${fn}()"></label>`
const pick=(id,title,values,sel)=>`<label>${title}<select id="${id}" onchange="predict()">${values.map(v=>`<option ${v===sel?'selected':''}>${v}</option>`).join('')}</select></label>`
function part(head,body,cls=''){return `<article class="${cls}"><h4>${head}</h4>${body}</article>`}
const legend=(...labels)=>`<div class="mlegend">${labels.map((label,j)=>`<span style="color:${colors[j]}">${['●','◆','■'][j]} ${label}</span>`).join('')}</div>`
function plot(xmin,xmax,ymin,ymax,draw,xd=0,yd=0,desc=''){
 const x=v=>54+382*(v-xmin)/(xmax-xmin),y=v=>196-175*(v-ymin)/(ymax-ymin)
 let grid=''
 for(let i=0;i<=4;i++){
 let v=ymin+i*(ymax-ymin)/4,t=xmin+i*(xmax-xmin)/4
 grid+=`<path d="M54 ${y(v)}H436" stroke="#d4dfdb"/><text x="45" y="${y(v)+4}" text-anchor="end">${v.toFixed(yd)}</text><text x="${x(t)}" y="218" text-anchor="middle">${t.toFixed(xd)}</text>`
 }
 const path=(a,k=0,dash=false)=>`<polyline fill="none" stroke="${colors[k]}" stroke-width="2.6" stroke-linejoin="round" ${dash?'stroke-dasharray="6 4"':''} points="${a.map(([u,v])=>[x(u),y(v)]).join(' ')}"/>`
 const dot=(u,v,k=0,r=4)=>`<circle cx="${x(u)}" cy="${y(v)}" r="${r}" fill="${colors[k]}" stroke="white" stroke-width="1.5"/>`
 return `<svg class="mplot" viewBox="0 0 464 228" role="img" aria-label="${desc}">${grid}${draw(x,y,path,dot)}</svg>`
}
async function choose(n,update=false,reset=false){
 const root=$('#study')
 if(courseIndex>=0 && $('#results') && !reset){
   cachedViews.set(courseIndex,{nodes:[...root.childNodes],weight,zoomed,priceView})
 }
 if(reset)cachedViews.delete(n)
 courseIndex=n
 if(update){
   const u=new URL(location.href)
   if(n<0)u.searchParams.delete('course')
   else u.searchParams.set('course',modules[n][0])
   u.searchParams.delete('project');u.hash='modeling'
   history.replaceState(history.state,'',u)
 }
 $$('.choices button').forEach(b=>{
   const active=Number(b.dataset.model)===n
   b.setAttribute('aria-expanded',active)
   b.setAttribute('aria-pressed',active)
   b.querySelector('small span').textContent=active?'−':'＋'
 })
 root.hidden=n<0
 root.replaceChildren()
 if(n<0)return
 const saved=cachedViews.get(n)
 if(saved){
   root.replaceChildren(...saved.nodes)
   ;({weight,zoomed,priceView}=saved)
   return
 }
 const [,num,course,name]=modules[n]
 if(typeof M==='undefined'){
   root.innerHTML=`<p role="status">${L('正在载入模型…','Loading model…')}</p>`
   try{await loadData()}catch{
     if(courseIndex===n)root.innerHTML=`<p role="alert">${L('模型暂时无法加载。','Model unavailable.')}</p><button onclick="choose(${n})">${L('重试','Retry')}</button>　${pdf(pad(num),L('阅读中文选页','Chinese PDF'))}`
     return
   }
   if(courseIndex!==n||$('#results'))return
 }
 root.innerHTML=`<div class="studyhead"><div><small>${course}</small><h3>${name}</h3></div>
 <div class="dialoglinks"><button onclick="openCase(${num})">${L('研究摘要与选页','Study & PDF')} →</button>
 <button onclick="choose(${n},false,true);focusSection($('.studyhead h3'))">${L('重置','Reset')}</button></div></div>
 <div id="results"></div><div id="methods"></div>
 <button class="returnModels" onclick="choose(-1,true);$$('.choices button')[${order.indexOf(n)}].focus()">${L('收起模型','Close model')} ↑</button>`
 ;[games,palm,risk,frontier][n]()
}
function notes(text,source){$('#methods').innerHTML=`<p>${text}</p><span>${source}</span>`}
function games(){
 let select=(j,prefix,s)=>pick('g'+j,localNames[j],M.features.filter(k=>k.startsWith(prefix+'_')).map(k=>k.slice(prefix.length+1)),s)
 let form=`<div class="mform">${select(5,'Platform','PS3')}${select(6,'Genre','Action')}${[[40,99,1,80],[1,10,.1,8],[4,110,1,50],[4,1500,1,120],[1994,2016,1,2014]].map((a,i)=>scaleInput('g'+i,localNames[i],...a,'predict')).join('')}</div>`
 let pairs=M.pairs
 let chart=plot(0,1.6,0,1.6,(x,y,path)=>path([[0,0],[1.6,1.6]],1,true)+pairs.map(([v,t])=>`<circle cx="${x(Math.log10(1+v))}" cy="${y(Math.log10(1+t))}" r="2.7" fill="#007262" opacity=".43"/>`).join(''),1,1,L('实际与预测销量散点','Actual vs predicted sales'))
 let gains=M.gain.map((v,i)=>[localNames[i],+(100*v).toFixed(1)]).sort((a,b)=>b[1]-a[1])
 $('#results').innerHTML=part(L('模拟一条游戏与平台记录','Explore a game-platform record'),'<div id="estimate" aria-live="polite"></div><p>'+L('本地复验 · 评分来自发行后，仅作历史估计。','Local reanalysis · uses post-release reviews for retrospective estimates.')+'</p>'+form)+
 part(L('实际销量与模型预测','Observed vs predicted sales'),chart+`<p>${L('横轴实际、纵轴预测。均为 log₁₀(1 + 百万份)，虚线表示完全吻合。右侧畅销作品普遍被低估。','Actual on x, predicted on y. Both use log₁₀(1 + million units). The dashed line indicates parity. The model underestimates many hits.')}</p>`+metrics(stat('MAE · LightGBM',M.mae.toFixed(3)+'m'),stat(L('训练中位数基准 MAE','Median baseline MAE'),M.base.toFixed(3)+'m')))+
 part(L('长尾分布 · 原始销量','Long tail · original sales'),exhibit(13)+`<p>${L('区间单位为百万份，横条为记录数。销量最高的 690 条贡献 54.4% 的总销量。','Bins in millions of units, bars count records. The top 690 records account for 54.4% of sales.')}</p>`)+
 part(L('特征重要性 · 分裂增益占比','Feature importance · gain share'),bars(gains.map(a=>a[0]),gains.map(a=>a[1]))+`<p>${L('按原始字段合并独热编码特征。增益不代表因果效应。','One-hot gains grouped by field. Importance is not causality.')}</p>`)+
 `<details class="wide"><summary>Python　/　${L('训练过程与代码片段','Training workflow and code')}</summary><p>${L('评分数据 → 按发行年份划分 → 类别编码 → 对数销量回归 → 还原销量并计算 MAE。','Rated records → release-year split → one-hot encoding → log-sales regression → inverse transform and MAE.')}</p><pre>import lightgbm as lgb
import numpy as np
import pandas as pd
cols = ["Critic_Score", "User_Score", "Critic_Count", "User_Count",
        "Year_of_Release", "Platform", "Genre"]
train = df.Year_of_Release &lt; 2014
X = pd.get_dummies(df[cols], columns=["Platform", "Genre"], dtype=float)
y = df.Global_Sales
params = dict(objective="regression", learning_rate=.055,
              num_leaves=15, min_data_in_leaf=25, seed=42)
model = lgb.train(params, lgb.Dataset(X[train], np.log1p(y[train])),
                  num_boost_round=120)
pred = np.maximum(0, np.expm1(model.predict(X[~train])))
mae = np.mean(abs(pred - y[~train].to_numpy()))</pre></details>`
 notes(L('本地复验版，区别于原课程随机切分实验。1994–2013 年 6,224 条训练，2014–2016 年 674 条测试，未截顶。评分与评价数属于发行后信息，结果仅演示历史销量估计，参数组合可能超出真实平台生命周期。','Local reanalysis, separate from the original random split. Trained on 6,224 records from 1994–2013 and tested on 674 from 2014–2016, without capping. Post-release reviews make this a retrospective estimate. Hypothetical inputs may fall outside platform lifetimes.'),'G1109　/　LightGBM · 120 trees · 6,898 records')
 predict()
}
function predict(){
 const a=Array.from({length:7},(_,i)=>$('#g'+i).value)
 for(let j=0;j<5;j++)$('#g'+j+'Out').textContent=a[j]
 let z=M.features.map((k,j)=>j<5?+a[j]:Number(k==='Platform_'+a[5]||k==='Genre_'+a[6]))
 let sum=0
 for(let t of M.trees){while(Array.isArray(t))t=t[z[t[0]]<=t[1]?2:3];sum+=t}
 $('#estimate').innerHTML=metrics(stat(L('估计全球销量 · 百万份','Estimated sales · million units'),Math.max(0,Math.expm1(sum)).toFixed(3)))
}
function palm(){
 $('#results').innerHTML=part(L('期现价格与预警时间轴','Cash, futures & advisories'),tabs(en?['Prices','Hedge ratios']:['期现价格','动态套保比率'],'palmPlot')+'<div id="palmPlot"></div>'+scaleInput('mo',L('查看月份','Inspect month'),0,M.monthly.length-1,1,51,'month')+'<div id="moData"></div>')+
 part(L('方差降幅 · 相对未套保','Variance reduction vs unhedged'),tabs(en?['Alert','All','Other']:['预警期','全部区间','非预警期'],'strategy')+'<div id="strat"></div>')
 notes(L('我参与研究框架设计。团队将 168 份公报按马来西亚当地次日生效对齐。滚动窗口 1,200 个区间，样本外预警期有 130 个区间回退到常规模型。月均图仅用于阅读，策略结果按原始区间复核。','I helped design the study. The team applied 168 bulletins from the following local day. With a 1,200-interval rolling window, 130 alert intervals fell back to the standard model. Charts use monthly averages, strategy tests use original intervals.'),'FIN304　/　W1200 · 2019.01 – 2026.12')
 palmPlot(0);strategy(0)
}
let priceView=0
function palmPlot(i){priceView=i;month()}
function month(){
 const j=+$('#mo').value,m=M.monthly,row=m[j],offset=priceView?3:1,values=m.flatMap(r=>r.slice(offset,offset+2))
 $('#moOut').textContent=row[0];$('#mo').setAttribute('aria-valuetext',row[0])
 let names=priceView?(en?['Rolling OLS','Climate OLS']:['常规滚动','气候条件']):(en?['Spot','FCPO']:['现货','FCPO 期货'])
 let lo=priceView?.40:Math.floor(Math.min(...values)/1000)*1000,hi=priceView?.60:Math.ceil(Math.max(...values)/1000)*1000
 $('#palmPlot').innerHTML=legend(...names)+plot(2019,2027,lo,hi,(x,y,path,dot)=>{
 let t=m.map((r,k)=>r[5]?`<rect x="${x(2019+k/12)}" width="4" y="21" height="175" fill="#eae1c8"/>`:'').join('')
 for(let s=0;s<2;s++)t+=path(m.map((r,k)=>[2019+k/12,r[offset+s]]),s,!!s)
 return t+[0,1].map(s=>dot(2019+j/12,row[offset+s],s)).join('')},0,priceView?2:0,names.join(' / '))+`<p>${L('月均值 · 浅金色为含预警区间的月份','Monthly means · gold marks months with alert intervals')} ${priceView?'':'· MYR/t'}</p>`
 $('#moData').innerHTML=metrics(...names.map((n,k)=>stat(n,row[offset+k].toFixed(priceView?3:0))),stat(L('预警区间','Alerts'),row[5]))
}
function strategy(i){
 let [n,v]=M.palm[i]
 $('#strat').innerHTML=bars(en?['Unhedged','1:1','Rolling OLS','Climate OLS']:['未套保','一比一套保','常规滚动 OLS','气候条件 OLS'],v,'% ',50)+metrics(stat(L('样本区间','Intervals'),n),stat(L('气候策略差值','Climate minus base'),(v[3]-v[2]).toFixed(4)+' pp'))+'<p>'+(i?L('对同一批区间比较四组组合损益的方差。','Variance comparison for the same intervals.'):L('单侧 p = 0.7472。预警期内未观察到显著改善。','One-sided p = 0.7472. No significant improvement during alerts.'))+'</p>'
}

function risk(){
 let hist=plot(-70,130,0,Math.ceil(Math.max(...M.hist)/20)*20,(x,y)=>M.hist.map((v,i)=>`<rect fill="${M.edges[i]>=50?'#af5630':'#177668'}" x="${x(M.edges[i])}" y="${y(v)}" width="18" height="${196-y(v)}"/>`).join('')+`<path d="M${x(54.031)} 21V196" stroke="#953d26" stroke-width="2" stroke-dasharray="4 3"/>`,0,0,L('单日损失频数','Frequency of daily losses'))
 $('#results').innerHTML=part(L('五只 A 股 · 持仓分布','Five A-shares · allocation'),tabs(en?['Initial','Ending']:['初始等权','期末权重'],'hold',1)+'<div id="hold"></div>')+
 part(L('441 日损失分布','441-day loss distribution'),hist+'<p>'+L('横轴为损失金额（百万美元），负数为盈利。纵轴为天数。虚线标记历史模拟 99% VaR。','Loss in USD millions vs days. Negative values are gains. Dashed line marks 99% historical VaR.')+'</p>')+
 part(L('单日 99% 风险价值','One-day 99% VaR'),exhibit(6)+metrics(stat(L('历史法与正态法差额','Historical minus normal'),'$4.80m'))+`<p>${L('同一组美元敞口。历史法保留样本尾部，正态法依赖分布假设。模拟工作表保留 1,000 次抽样。','Identical USD exposure. Historical simulation retains observed tails, the normal model assumes a distribution. The workbook stores 1,000 Monte Carlo draws.')}</p>`)+
 part(L('标普 500 冲击 · 七档情景','Seven S&P 500 shocks'),tabs(M.shock.map(row=>(row[0]>0?'+':'')+Math.round(row[0]*100)+'%'),'shock',1)+'<div id="pnl"></div>')
 hold(1);shock(1)
 notes(L('团队课程模拟。期末头寸估值日为 2026 年 10 月 30 日，套保采用 12 月 9 日报价假设。按工作簿线性冲击列示期货与保护性看跌期权的净损益，跨市场基差与汇率风险仍然存在。','Team simulation. Holdings valued on 30 October 2026, hedge quotes dated 9 December. Futures and protective puts follow the workbook’s stress assumptions. Currency and cross-market basis risks remain.'),'FIN303　/　Holdings · Daily_PnL · Risk_Summary · Hedge_Comparison')
}
function hold(j){$('#hold').innerHTML=bars(en?['Zijin Mining','ICBC','Hainan Rubber','BOE','Giant Network']:['紫金矿业','工商银行','海南橡胶','京东方 A','巨人网络'],M.h.map(x=>j?+(100*x).toFixed(2):20),'%',30)+'<p>'+L('模拟本金 10 亿美元，固定股数，期末净值约 15.03 亿美元。','USD 1bn initial capital, fixed shares, ending NAV about USD 1.503bn.')+'</p>'}
function shock(i){
 const row=M.shock[i]
 $('#pnl').innerHTML=`<p>${L('模拟净损益 · 百万美元','Net P&L · USD millions')}</p>`+(en?['Unhedged','Short futures','Protective put']:['未对冲','空头期货','保护性看跌期权']).map((n,j)=>`<div class="pnlrow">${n}<b>${row[j+1]>0?'+':''}${row[j+1].toFixed(4)}</b></div>`).join('')+`<p>${L('期货近乎抵消线性冲击。看跌期权付出权利金，保留部分上涨收益。','Futures nearly offset the modeled move. Puts cost a premium but retain some upside.')}</p>`
}
function frontier(){
 $('#results').innerHTML=part(L('配置两只股票','Set the allocation'),tabs(en?['ICBC','Min variance','Max Sharpe']:['单持工行','最小方差','最大夏普'],'preset',1)+scaleInput('weight',L('海南橡胶权重','Hainan Rubber weight'),0,100,.01,11.68,'dragWeight')+'<div id="weights"></div>')+
 part(L('日风险与收益','Daily risk and return'),tabs(en?['Detail','Full curve']:['局部放大','完整曲线'],'zoomPort')+'<div id="curve"></div>')+
 part(L('Excel 手算与 AI 复现','Excel vs AI reproduction'),metrics(stat('Table 0','91'),stat('Table 4','76'),stat(L('合计对照','Total pairs'),'167'))+'<p>'+L('我负责逐项核对权重、均值、波动率和切线斜率，两张表的可比数值在显示精度内一致。样本内最小方差配置较单持工行日波动率低约 10.2%。','I compared weights, means, volatility and tangent slopes. All comparable values matched at displayed precision. Minimum variance reduced daily volatility about 10.2% relative to ICBC alone.')+'</p>','wide')
 zoomed=true;preset(1)
 notes(L('团队项目 · 2026 年 7 月 27 日至 10 月 27 日的 60 对日收益，未计股息。无风险利率按 1.4% / 252 折算。曲线基于存档样本的均值和协方差，权重限于多头。','Team study · 60 paired daily returns, 27 July–27 October 2026, excluding dividends. Risk-free rate 1.4% / 252. Long-only curve from historical means and covariance.'),'FIN305　/　Summary · Two-stock Portfolios · Table 0 & 4')
}
let weight=0,zoomed=true
function preset(i){weight=[0,M.port[6],M.port[7]][i];$('#weight').value=weight*100;zoomed=true;drawPort()}
function dragWeight(){weight=+$('#weight').value/100;if(weight>.25)zoomed=false;$$('#results article:first-child .tabs button').forEach(b=>b.setAttribute('aria-pressed',false));drawPort()}
function zoomPort(i){zoomed=!i;drawPort()}
function drawPort(){
 let [a,b,s,t,r,rf,min,opt]=M.port
 const pair=w=>[100*Math.sqrt((w*s)**2+((1-w)*t)**2+2*w*(1-w)*s*t*r),100*(w*a+(1-w)*b)]

 switchTab($$('#results article:nth-child(2) .tabs button')[zoomed?0:1])
 let [sd,mu]=pair(weight)
 $('#weightOut').textContent=(weight*100).toFixed(2)+'%'
 $('#weight').setAttribute('aria-valuetext',$('#weightOut').textContent)
 $('#weights').innerHTML=metrics(stat('ICBC',((1-weight)*100).toFixed(2)+'%'),stat(L('相关系数','Correlation'),r.toFixed(4)))+metrics(stat(L('日均收益','Mean return'),mu.toFixed(4)+'%'),stat(L('日波动率','Volatility'),sd.toFixed(4)+'%'),stat(L('日夏普','Sharpe'),((mu-100*rf)/sd).toFixed(4)))
 if(zoomed&&weight>.25){
   $('#curve').innerHTML=`<p role="status">${L('当前权重超出局部范围（0–25%），持仓未变。','Weight outside the 0–25% view. Your allocation is unchanged.')}</p><button class="primary" onclick="zoomPort(1);$(\u0027#results article:nth-child(2) button[aria-pressed=true]\u0027).focus()">${L('查看完整曲线','View full curve')}</button>`
   return
 }
 let bounds=zoomed?[1.2,1.44,.188,.248]:[0,4.8,0,.4]
 let slope=(pair(opt)[1]-100*rf)/pair(opt)[0],start=bounds[0],end=Math.min(bounds[1],(bounds[3]-100*rf)/slope)
 const seg=(l,h)=>Array.from({length:121},(_,i)=>pair(l+(h-l)*i/120))
 $('#curve').innerHTML=plot(...bounds,(x,y,path,dot)=>path(seg(0,min),2,true)+path(seg(min,zoomed?.25:1))+path([start,end].map(v=>[v,rf*100+v*slope]),1,true)+dot(...pair(min))+dot(...pair(opt),1)+dot(sd,mu,2,6),zoomed?2:1,zoomed?3:1,L('有效前沿与资本市场线','Efficient frontier and CML'))+legend(...(en?['Efficient frontier','Capital market line','Selected']:['有效前沿','资本市场线','当前组合']))+'<p>'+L('横轴为日波动率 %，纵轴为日均收益率 %。局部视图展示海南橡胶权重 0–25%，蓝色虚线为非有效段。','Daily volatility (%) on x, mean daily return (%) on y. Detail covers 0–25% in Hainan Rubber. Blue dashes show the inefficient segment.')+'</p>'
}
