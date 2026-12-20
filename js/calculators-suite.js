(()=>{'use strict';
const defs=[
['swp','SWP Calculator','Withdrawal plan',[['corpus','Starting corpus (₹)',1000000],['withdrawal','Monthly withdrawal (₹)',10000],['rate','Annual return (%)',8],['years','Years',10]]],
['sip','SIP Calculator','Monthly investment growth',[['monthly','Monthly SIP (₹)',5000],['rate','Annual return (%)',12],['years','Years',15]]],
['fd','FD Calculator','Fixed deposit maturity',[['principal','Deposit (₹)',100000],['rate','Annual interest (%)',7],['years','Years',3],['frequency','Compounding per year',4]]],
['rd','RD Calculator','Recurring deposit projection',[['monthly','Monthly deposit (₹)',5000],['rate','Annual interest (%)',6.5],['years','Years',2]]],
['compound-interest','Compound Interest Calculator','Compounding on a principal',[['principal','Principal (₹)',100000],['rate','Annual interest (%)',8],['years','Years',10],['frequency','Compounds per year',4]]],
['ppf','PPF Calculator','Public Provident Fund projection',[['annual','Annual contribution (₹)',150000],['rate','Assumed interest (%)',7.1],['years','Years',15],['balance','Current balance (₹)',0]]],
['retirement','Retirement Calculator','Estimate retirement corpus and saving',[['age','Current age',30],['retireAge','Retirement age',60],['expense','Current monthly expenses (₹)',50000],['inflation','Annual inflation (%)',6],['rate','Pre-retirement return (%)',10]]],
['lumpsum','Lumpsum Calculator','One-time investment projection',[['principal','Investment amount (₹)',100000],['rate','Assumed annual return (%)',12],['years','Years',10]]],
['cagr','CAGR Calculator','Annualized compound growth',[['initial','Starting value (₹)',100000],['final','Ending value (₹)',200000],['years','Years',5]]],
['mutual-fund','Mutual Fund Calculator','SIP or lump-sum estimate',[['mode','SIP (1) / Lumpsum (2)',1],['amount','Monthly SIP / lump sum (₹)',5000],['rate','Assumed annual return (%)',12],['years','Years',10]]],
['elss','ELSS Calculator','ELSS SIP projection',[['monthly','Monthly SIP (₹)',5000],['rate','Assumed annual return (%)',12],['years','Years',3]]],
];
const money=n=>'₹'+Math.round(n).toLocaleString('en-IN');
function result(id,v){let n=v.years*12,r=v.rate/1200,a,invested;
switch(id){
case'swp':{let b=v.corpus;for(let i=0;i<n;i++){b=b*(1+r)-v.withdrawal;if(b<=0)return['Corpus exhausted','The selected withdrawals exceed the projected corpus.'];}return[money(b),'Estimated remaining corpus after withdrawals.'];}
case'sip':a=r?v.monthly*((1+r)**n-1)/r:v.monthly*n;invested=v.monthly*n;break;
case'fd':a=v.principal*(1+v.rate/100/v.frequency)**(v.frequency*v.years);return[money(a),'Interest earned: '+money(a-v.principal)+'. Tax/TDS excluded.'];
case'lumpsum':a=v.principal*(1+v.rate/100)**v.years;return[money(a),'Estimated growth: '+money(a-v.principal)+'.'];
case'rd':a=r?v.monthly*((1+r)**n-1)/r:v.monthly*n;return[money(a),'Deposits: +money(v.monthly*n)+'; estimated interest: '+money(a-v.monthly*n)+'. Simplified monthly compounding.'];
case'compound-interest':a=v.principal*(1+v.rate/100/v.frequency)**(v.frequency*v.years);return[money(a),'Compound interest: '+money(a-v.principal)+'.'];
case'ppf':a=v.balance;for(let i=0;i<v.years;i++)a=(a+v.annual)*(1+v.rate/100);return[money(a),'Simplified annual-compounding estimate; actual PPF interest follows notified rules and monthly balance calculations.'];
case'retirement':{let y=Math.max(0,v.retireAge-v.age),m=v.expense*(1+v.inflation/100)**y,c=m*12*25,rr=v.rate/1200,nn=y*12;if(nn===0)return[money(c),'Retirement age is now. This is the estimated corpus target at retirement; there is no accumulation period left to calculate a monthly saving. Uses a 25× annual expense heuristic.'];let s=rr?c*rr/((1+rr)**nn-1):c/nn;return[money(c),'Projected monthly expense: '+money(m)+'. Indicative monthly saving: '+money(s)+'. Uses a 25× annual expense heuristic.'];}
case'cagr':if(v.initial<=0||v.final<=0)return['Invalid inputs','Starting and ending values must be positive.'];return[((v.final/v.initial)**(1/v.years)*100-100).toFixed(2)+'%','Annualized compound annual growth rate.'];
case'mutual-fund':invested=v.mode===2?v.amount:v.amount*n;a=v.mode===2?v.amount*(1+v.rate/100)**v.years:(r?v.amount*((1+r)**n-1)/r:invested);break;
case'elss':a=r?v.monthly*((1+r)**n-1)/r:v.monthly*n;invested=v.monthly*n;break;
}
return[money(a),'Invested: '+money(invested)+'. Estimated gain: '+money(a-invested)+'. Returns are not guaranteed.'];
}
const host=document.getElementById('calculator-suite-root');if(!host)return;
const index=document.createElement('nav');index.className='calc-index';index.setAttribute('aria-label','Calculator shortcuts');
const grid=document.createElement('div');grid.className='calc-grid';
defs.forEach((d,i)=>{let shortcut=document.createElement('a');shortcut.href='#'+d[0];shortcut.textContent=d[1].replace(' Calculator','');index.append(shortcut);
let card=document.createElement('article');card.className='calc-card';card.id=d[0];let heading=document.createElement('h2');heading.textContent=(i+1)+'. '+d[1];let desc=document.createElement('p');desc.textContent=d[2];let form=document.createElement('form');let fields=document.createElement('div');fields.className='fields';
d[3].forEach(f=>{let label=document.createElement('label');label.textContent=f[1];let input=document.createElement('input');input.type='number';input.min='0';input.step=['frequency','maturity','age','retireAge','mode','kind'].includes(f[0])||(d[0]==='gratuity'&&f[0]==='years')?'1':'any';input.required=true;input.value=f[2];input.name=f[0];label.append(input);fields.append(label)});
let button=document.createElement('button');button.type='submit';button.textContent='Calculate';let output=document.createElement('div');output.className='result';output.setAttribute('aria-live','polite');form.append(fields,button,output);form.addEventListener('submit',e=>{e.preventDefault();let v=Object.fromEntries(d[3].map(f=>[f[0],Number(form.elements[f[0]].value)]));let invalid=d[3].some(f=>!Number.isFinite(v[f[0]])||v[f[0]]<0||v[f[0]]>1e12)||d[3].some(f=>['years','maturity','age','retireAge'].includes(f[0])&&v[f[0]]>100)||d[3].some(f=>['years','maturity','frequency','vol'].includes(f[0])&&v[f[0]]<=0)||d[3].some(f=>['rate','inflation','annuityRate','vol'].includes(f[0])&&v[f[0]]>1000)||d[3].some(f=>f[0]==='frequency'&&v[f[0]]>365)||(d[0]==='retirement'&&(v.age>100||v.retireAge>100))||(d[0]==='swp'&&v.withdrawal<0)||(d[0]==='cagr'&&(v.initial<=0||v.final<=0))||(d[0]==='retirement'&&v.retireAge<v.age)||(d[0]==='ssy'&&v.years>v.maturity)||(d[0]==='fd'&&v.frequency%1!==0)||(d[0]==='compound-interest'&&v.frequency%1!==0)||(d[0]==='mutual-fund'&&![1,2].includes(v.mode));output.style.display='block';if(invalid){output.textContent='Please check your inputs. Check your inputs: periods must be positive, compounding frequency must be a whole number, periods cannot exceed 100 years, values must be within supported limits, and retirement age cannot be below current age.';return;}try{let r=result(d[0],v);let small=document.createElement('small');small.textContent='Estimated result';let strong=document.createElement('strong');strong.textContent=r[0];let note=document.createElement('small');note.textContent=r[1];output.replaceChildren(small,strong,note)}catch(err){output.textContent='Unable to calculate. Please check your inputs.'}});
card.append(heading,desc,form);grid.append(card)});
host.append(index,grid);
if(location.hash)setTimeout(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView(),100);
})();