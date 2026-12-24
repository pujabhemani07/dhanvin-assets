(()=>{'use strict';
const defs=[
{id:'swp',title:'SWP Calculator',desc:'Estimate how a withdrawal plan may affect your invested corpus.',category:'Investment',icon:'fa-arrow-trend-down',fields:[['corpus','Starting corpus (₹)',1000000],['withdrawal','Monthly withdrawal (₹)',10000],['rate','Assumed annual return (%)',8],['years','Withdrawal period (years)',10]]},
{id:'sip',title:'SIP Calculator',desc:'Project the potential value of regular monthly investments.',category:'Investment',icon:'fa-calendar-check',fields:[['monthly','Monthly SIP (₹)',5000],['rate','Assumed annual return (%)',12],['years','Investment period (years)',15]]},
{id:'fd',title:'FD Calculator',desc:'Estimate fixed-deposit maturity using a compounding frequency.',category:'Savings',icon:'fa-building-columns',fields:[['principal','Deposit amount (₹)',100000],['rate','Annual interest rate (%)',7],['years','Deposit period (years)',3],['frequency','Compounding periods per year',4]]},
{id:'rd',title:'RD Calculator',desc:'Estimate maturity from regular monthly deposits.',category:'Savings',icon:'fa-piggy-bank',fields:[['monthly','Monthly deposit (₹)',5000],['rate','Assumed annual interest (%)',6.5],['years','Deposit period (years)',2]]},
{id:'compound-interest',title:'Compound Interest Calculator',desc:'See how a one-time principal may grow through compounding.',category:'Savings',icon:'fa-chart-line',fields:[['principal','Principal amount (₹)',100000],['rate','Annual interest rate (%)',8],['years','Investment period (years)',10],['frequency','Compounds per year',4]]},
{id:'ppf',title:'PPF Calculator',desc:'Explore a simplified long-term Public Provident Fund projection.',category:'Savings',icon:'fa-landmark',fields:[['annual','Annual contribution (₹)',150000],['rate','Assumed annual interest (%)',7.1],['years','Projection period (years)',15],['balance','Current PPF balance (₹)',0]]},
{id:'retirement',title:'Retirement Calculator',desc:'Estimate a future corpus target and indicative monthly saving.',category:'Retirement',icon:'fa-umbrella',fields:[['age','Current age',30],['retireAge','Planned retirement age',60],['expense','Current monthly expenses (₹)',50000],['inflation','Assumed annual inflation (%)',6],['rate','Assumed pre-retirement return (%)',10]]},
{id:'lumpsum',title:'Lumpsum Calculator',desc:'Project the future value of a one-time investment.',category:'Investment',icon:'fa-coins',fields:[['principal','Investment amount (₹)',100000],['rate','Assumed annual return (%)',12],['years','Investment period (years)',10]]},
{id:'cagr',title:'CAGR Calculator',desc:'Calculate the annualised growth rate between two values.',category:'Investment',icon:'fa-arrow-trend-up',fields:[['initial','Starting value (₹)',100000],['final','Ending value (₹)',200000],['years','Holding period (years)',5]]},
{id:'mutual-fund',title:'Mutual Fund Calculator',desc:'Estimate a SIP or lump-sum mutual fund scenario.',category:'Investment',icon:'fa-chart-pie',fields:[['mode','Calculation type',1],['amount','Monthly SIP / lump-sum amount (₹)',5000],['rate','Assumed annual return (%)',12],['years','Investment period (years)',10]]},
{id:'elss',title:'ELSS Calculator',desc:'Illustrate the potential value of a monthly ELSS investment.',category:'Investment',icon:'fa-file-invoice-dollar',fields:[['monthly','Monthly ELSS SIP (₹)',5000],['rate','Assumed annual return (%)',12],['years','Projection period (years)',3]]}
];
const money=n=>'₹'+Math.round(Number.isFinite(n)?n:0).toLocaleString('en-IN');
const fmt=n=>money(n);
const rateText=n=>Number(n).toFixed(2)+'%';
function calc(id,v){
 const months=Math.round(v.years*12), monthlyRate=v.rate/1200;
 let future=0,invested=0,note='';
 switch(id){
 case'swp':{
  let balance=v.corpus,paid=0,done=0;
  for(let i=0;i<months;i++){
   balance*=1+monthlyRate;
   const actualWithdrawal=Math.min(v.withdrawal,balance);
   balance-=actualWithdrawal;paid+=actualWithdrawal;done++;
   if(balance<=0.005){balance=0;break;}
  }
  return {value:money(balance),stats:[['Starting corpus',money(v.corpus)],['Withdrawals actually funded',money(paid)]],note:balance===0?'The projected corpus is exhausted within the selected period. The final withdrawal is limited to the balance available after that month’s growth.':'Estimated remaining corpus after the selected monthly withdrawals. Assumes a constant return and month-end withdrawals.'};
 }
 case'sip':
 case'rd':
 case'elss':
  invested=v.monthly*months;
  future=monthlyRate===0?invested:v.monthly*((Math.pow(1+monthlyRate,months)-1)/monthlyRate);
  note=id==='rd'?'Simplified monthly deposit model using a monthly rate derived from the annual assumption. Bank RD conventions may differ.':id==='elss'?'Illustrative SIP-style projection only. ELSS lock-in, tax eligibility and scheme-specific returns are not modelled.':'Assumes monthly deposits at month-end and a constant monthly rate derived from the annual return assumption.';
  break;
 case'fd':
 case'compound-interest':
  invested=v.principal;
  future=v.principal*Math.pow(1+v.rate/100/v.frequency,v.frequency*v.years);
  note='Assumes the entered nominal annual rate is compounded at the selected frequency. Tax and institution-specific terms are excluded.';
  break;
 case'lumpsum':
  invested=v.principal;future=v.principal*Math.pow(1+v.rate/100,v.years);
  note='Assumes a constant effective annual return with annual compounding. Actual investment values can fluctuate.';
  break;
 case'ppf':{
  future=v.balance;
  for(let y=0;y<v.years;y++)future=(future+v.annual)*(1+v.rate/100);
  invested=v.balance+v.annual*v.years;
  note='Simplified illustration: each annual contribution is treated as invested at the start of the year and earns the assumed annual rate. Actual PPF interest is calculated monthly on eligible balances and credited annually; contribution timing and scheme rules affect results.';
  break;
 }
 case'retirement':{
  const years=Math.max(0,v.retireAge-v.age),futureExpense=v.expense*Math.pow(1+v.inflation/100,years),annual=futureExpense*12,target=annual*25;
  const m=years*12,rr=v.rate/1200;
  const saving=m===0?null:(rr===0?target/m:target*rr/(Math.pow(1+rr,m)-1));
  return {value:money(target),stats:[['Estimated monthly expense at retirement',money(futureExpense)],...(saving===null?[]:[['Indicative monthly saving',money(saving)]])],note:saving===null?'You selected retirement at your current age, so there is no accumulation period for a monthly saving estimate. The target shown is the estimated corpus needed now. Uses a 25× projected annual-expense heuristic; actual retirement needs may differ.':'Uses a 25× projected annual-expense heuristic (equivalent to a 4% initial withdrawal assumption). It does not model a year-by-year retirement drawdown, taxes or changing returns.'};
 }
 case'cagr':
  return {value:rateText((Math.pow(v.final/v.initial,1/v.years)-1)*100),stats:[['Starting value',money(v.initial)],['Ending value',money(v.final)]],note:'Annualised compound growth rate over the entered period. It does not describe the path or volatility between the two values.'};
 case'mutual-fund':
  if(v.mode===2){invested=v.amount;future=v.amount*Math.pow(1+v.rate/100,v.years);note='Lump-sum illustration using annual compounding. Actual mutual fund returns are market-linked and not guaranteed.';}
  else{invested=v.amount*months;future=monthlyRate===0?invested:v.amount*((Math.pow(1+monthlyRate,months)-1)/monthlyRate);note='SIP illustration assuming month-end instalments and a constant monthly rate. Actual mutual fund returns are market-linked and not guaranteed.';}
  break;
 }
 return {value:money(future),stats:[['Total invested / principal',money(invested)],['Estimated gain / interest',money(future-invested)]],note};
}
function validate(d,v){
 for(const [key,label] of d.fields){
  const x=v[key];if(!Number.isFinite(x)||x<0||x>1e12)return 'Enter valid non-negative values for all fields.';
 }
 if(d.fields.some(f=>f[0]==='years')&&(v.years<=0||v.years>100))return 'The period must be greater than 0 and no more than 100 years.';
 if(['age','retireAge'].some(k=>d.fields.some(f=>f[0]===k))&&[v.age,v.retireAge].some(x=>x!==undefined&&!Number.isInteger(x)))return 'Age must be entered as a whole number of years.';
 if(['fd','compound-interest'].includes(d.id)&&(!Number.isInteger(v.frequency)||v.frequency<1||v.frequency>365))return 'Compounding frequency must be a whole number from 1 to 365.';
 if(['rate','inflation'].some(k=>d.fields.some(f=>f[0]===k))&&[v.rate,v.inflation].some(x=>x!==undefined&&x>1000))return 'Please enter a realistic percentage within the supported limit.';
 if(d.id==='cagr'&&(v.initial<=0||v.final<=0))return 'Starting and ending values must be greater than zero.';
 if(d.id==='retirement'&&(v.age<18||v.age>100||v.retireAge>100||v.retireAge<v.age))return 'Enter a current age from 18 to 100 and a retirement age at least as high as your current age.';
 if(d.id==='mutual-fund'&&![1,2].includes(v.mode))return 'Choose SIP or lump-sum calculation.';
 if(d.id==='swp'&&v.corpus<=0)return 'Starting corpus must be greater than zero.';
 return '';
}
const host=document.getElementById('calculator-suite-root');if(!host)return;
const categories=['All','Investment','Savings','Retirement'];
const filters=document.createElement('div');filters.className='calc-filters';filters.setAttribute('aria-label','Filter calculators by category');
const requestedCategory=new URLSearchParams(location.search).get('category');
let active=categories.includes(requestedCategory)?requestedCategory:'All',query='';
const count=document.createElement('span');count.className='calc-count';
const grid=document.createElement('div');grid.className='calc-grid';
const cards=[];
defs.forEach((d,i)=>{
 const card=document.createElement('article');card.className='calc-card';card.id=d.id;card.dataset.category=d.category;card.dataset.search=(d.title+' '+d.desc+' '+d.category).toLowerCase();
 const head=document.createElement('div');head.className='calc-card-head';
 const icon=document.createElement('span');icon.className='calc-icon';icon.innerHTML='<i class="fa-solid '+d.icon+'" aria-hidden="true"></i>';
 const meta=document.createElement('div');meta.className='calc-card-meta';
 const title=document.createElement('h2');title.textContent=d.title;
 const desc=document.createElement('p');desc.textContent=d.desc;
 const tag=document.createElement('span');tag.className='calc-tag';tag.textContent=d.category;
 meta.append(title,desc,tag);head.append(icon,meta);
 const form=document.createElement('form');form.noValidate=true;
 const fields=document.createElement('div');fields.className='calc-fields';
 d.fields.forEach(f=>{
  const label=document.createElement('label');label.className='calc-field';label.textContent=f[1];
  let input;
  if(f[0]==='mode'){
   input=document.createElement('select');[['1','SIP (monthly investment)'],['2','Lump sum (one-time investment)']].forEach(([value,text])=>{const option=document.createElement('option');option.value=value;option.textContent=text;input.append(option)});
  }else{
   input=document.createElement('input');input.type='number';input.min='0';input.step=['frequency','age','retireAge'].includes(f[0])?'1':'any';input.inputMode='decimal';input.value=f[2];
  }
  input.name=f[0];input.id='calc-'+d.id+'-'+f[0];input.defaultValue=String(f[2]);input.required=true;label.htmlFor=input.id;label.append(input);fields.append(label);
 });
 const actions=document.createElement('div');actions.className='calc-actions';
 const submit=document.createElement('button');submit.type='submit';submit.className='calc-submit';submit.innerHTML='Calculate estimate <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>';
 const reset=document.createElement('button');reset.type='button';reset.className='calc-reset';reset.textContent='Reset';
 actions.append(submit,reset);
 const output=document.createElement('div');output.className='calc-result';output.setAttribute('aria-live','polite');
 form.append(fields,actions,output);
 form.addEventListener('submit',e=>{
  e.preventDefault();const blank=d.fields.some(f=>form.elements[f[0]].value.trim()==='');
  const v=Object.fromEntries(d.fields.map(f=>[f[0],Number(form.elements[f[0]].value)]));
  const error=blank?'Complete every field before calculating.':validate(d,v);output.classList.add('is-visible');
  if(error){output.replaceChildren();const msg=document.createElement('span');msg.className='calc-result-note';msg.textContent=error;output.append(msg);return;}
  const res=calc(d.id,v);output.replaceChildren();
  const label=document.createElement('span');label.className='calc-result-label';label.textContent='Illustrative projected result';
  const value=document.createElement('strong');value.className='calc-result-value';value.textContent=res.value;
  const stats=document.createElement('div');stats.className='calc-result-stats';
  res.stats.forEach(([name,val])=>{const item=document.createElement('div');item.className='calc-stat';const s=document.createElement('span');s.textContent=name;const b=document.createElement('strong');b.textContent=val;item.append(s,b);stats.append(item)});
  const note=document.createElement('small');note.className='calc-result-note';note.textContent=res.note;
  output.append(label,value,stats,note);
 });
 reset.addEventListener('click',()=>{d.fields.forEach(f=>{const input=form.elements[f[0]];if(input)input.value=String(f[2]);});output.classList.remove('is-visible');output.replaceChildren()});
 card.append(head,form);grid.append(card);cards.push(card);
});
categories.forEach(cat=>{
 const button=document.createElement('button');button.type='button';button.className='calc-filter';button.textContent=cat;button.setAttribute('aria-pressed',String(cat===active));
 button.addEventListener('click',()=>{active=cat;filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===active)));render()});filters.append(button);
});
host.append(filters,count,grid);
function render(){
 let shown=0;
 cards.forEach(card=>{const matchCategory=active==='All'||card.dataset.category===active;const matchQuery=card.dataset.search.includes(query);const show=matchCategory&&matchQuery;card.hidden=!show;if(show)shown++});
 count.textContent=shown+' of '+defs.length+' calculators';
 let empty=grid.querySelector('.calc-empty');if(!shown){if(!empty){empty=document.createElement('div');empty.className='calc-empty';empty.textContent='No calculators match your search. Try another name or category.';grid.append(empty)}}else if(empty)empty.remove();
}
render();
const search=document.getElementById('calc-search');if(search)search.addEventListener('input',()=>{query=search.value.trim().toLowerCase();render()});
if(location.hash){const target=document.getElementById(location.hash.slice(1));if(target)setTimeout(()=>target.scrollIntoView({behavior:'smooth',block:'start'}),120)}else if(active!=='All'){setTimeout(()=>host.scrollIntoView({behavior:'smooth',block:'start'}),180)}
})();