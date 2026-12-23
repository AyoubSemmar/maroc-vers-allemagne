// Corrections found while writing batch 31: 156 + 34 (§ 18 (4)/(5) AufenthG: six months), 560 (§ 7 BEEG), 82 (Elterngeld net), 81 (net of 1,100 gross)
const fs=require('fs');const U={};const S={};
const src=i=>S[i]=S[i]||JSON.parse(fs.readFileSync('scripts/out/map/src/'+i+'.json','utf8'));
const get=(i,l)=>l==='ar'?src(i):src(i).translations[l];
const W={};
function put(i,l,a,b){const k=i+l;const o=get(i,l);W[k]=W[k]||{i,l,o,c:o.content,f:o.faqs.map(x=>({q:x.q,a:x.a}))};const w=W[k];const n=w.c.split(a).length-1;if(n===1){w.c=w.c.replace(a,()=>b);return}const h=w.f.filter(x=>x.a.includes(a));if(n+h.length!==1)throw new Error(i+' '+l+' matches '+(n+h.length)+': '+a);h[0].a=h[0].a.replace(a,()=>b)}
// 156
const A={ar:['عقد أقصر مضافًا إليها ثلاثة أشهر','عقد أقصر مضافًا إليها ستة أشهر'],de:['eines kürzeren Vertrags plus drei Monate','eines kürzeren Vertrags plus sechs Monate'],en:['a shorter contract plus three months','a shorter contract plus six months'],es:['un contrato más corto más tres meses','un contrato más corto más seis meses'],fa:['کوتاه‌تر به‌علاوه سه ماه','کوتاه‌تر به‌علاوه شش ماه'],fr:["un contrat plus court augmentée de trois mois","un contrat plus court augmentée de six mois"],hi:['जमा तीन महीने','जमा छह महीने'],id:['lebih pendek ditambah tiga bulan','lebih pendek ditambah enam bulan'],pt:['mais curto mais três meses','mais curto mais seis meses'],ru:['контракта плюс три месяца','контракта плюс шесть месяцев'],sq:['më të shkurtër plus tre muaj','më të shkurtër plus gjashtë muaj'],tr:['sözleşme süresi artı üç ay','sözleşme süresi artı altı ay'],uk:['контракту плюс три місяці','контракту плюс шість місяців'],ur:['معاہدے کی مدت جمع تین ماہ','معاہدے کی مدت جمع چھ ماہ'],zh:['合同期限加三个月','合同期限加六个月']};
for(const l in A)put(156,l,...A[l]);
// 34
const B={ar:['لكنه يمنحك عادةً وقتًا لإيجاد عمل جديد','لكن مع تصريح العمل يجب أن تبقى لك ستة أشهر على الأقل بعد نهاية العمل، دون تجاوز تاريخ انتهاء بطاقتك'],
de:['gibt Ihnen aber meist Zeit, eine neue Stelle zu finden','bei einem Arbeitstitel müssen Ihnen aber mindestens sechs Monate ab Ende der Beschäftigung bleiben, höchstens bis zum Ablaufdatum Ihrer Karte'],
en:['but usually gives you time to find a new job','but with a work permit at least six months must remain after the job ends, never beyond the date on your card'],
fr:["mais vous laisse généralement du temps pour trouver un nouvel emploi","mais avec un titre de travail, il doit vous rester au moins six mois après la fin de l'emploi, sans dépasser la date de votre carte"],
es:['pero normalmente te da tiempo para encontrar un nuevo empleo','pero con un permiso de trabajo deben quedarte al menos seis meses tras el fin del empleo, sin superar la fecha de tu tarjeta'],
tr:['ancak genellikle yeni iş bulmanız için süre tanır','ancak çalışma izninde, iş bittikten sonra en az altı ay kalmalıdır; kartınızdaki tarih aşılmaz'],
fa:['اما معمولاً به شما فرصت پیدا کردن شغل جدید می‌دهد','اما با مجوز کار باید دست‌کم شش ماه پس از پایان کار برایتان باقی بماند، البته نه بیشتر از تاریخ روی کارت شما'],
pt:['mas geralmente lhe dá tempo para encontrar um novo emprego','mas, com uma autorização de trabalho, devem restar pelo menos seis meses após o fim do emprego, sem passar da data do seu cartão'],
ru:['но обычно даёт время найти новую работу','но при разрешении для работы после окончания работы должно оставаться не менее шести месяцев, но не дольше даты на вашей карте'],
hi:['लेकिन आमतौर पर नई नौकरी खोजने का समय देता है','लेकिन वर्क परमिट पर नौकरी खत्म होने के बाद कम से कम छह महीने बचने चाहिए, पर आपके कार्ड की तारीख से आगे नहीं'],
ur:['مگر عموماً نئی ملازمت ڈھونڈنے کا وقت دیتا ہے','مگر کام کے اجازت نامے پر ملازمت ختم ہونے کے بعد کم از کم چھ ماہ باقی رہنے چاہئیں، لیکن آپ کے کارڈ کی تاریخ سے آگے نہیں'],
zh:['但通常会给你时间寻找新工作','但对于工作许可，工作结束后必须至少保留六个月，且不超过你卡上的到期日']};
for(const l in B)put(34,l,...B[l]);
// 560
const C={ar:['فإن الشهرين الأول والثاني يضيعان','فإن الشهر الأول يضيع'],fr:['les mois un et deux sont perdus','le premier mois est perdu'],en:['and months one and two are lost','and month one is lost'],de:['sind die Monate eins und zwei verloren','ist der erste Monat verloren'],es:['los meses uno y dos se pierden','el primer mes se pierde'],tr:['birinci ve ikinci aylar kaybolur','birinci ay kaybolur']};
for(const l in C)put(560,l,...C[l]);
// 81: 1,100 gross = about 867 net; 90 % = 780
const L12=['ar','fr','en','de','es','tr','fa','pt','ru','hi','ur','zh'];
for(const l of L12){const c=get(81,l).content;const ls=c.split('\n').filter(x=>/(?<!\d)880(?!\d)/.test(x)||/(?<!\d)792(?!\d)/.test(x));if(ls.length!==2)throw new Error('81 '+l+' '+ls.length);for(const x of ls)put(81,l,x,x.replace(/(?<!\d)880(?!\d)/,'867').replace(/(?<!\d)792(?!\d)/,'780'))}
// 82
const D={ar:'**مثال:** إذا كان الصافي في كشف راتب أميرة 850 يورو، يحسب المكتب «صافي Elterngeld» معيارياً يبلغ نحو 750 يورو. وتبلغ نسبتها عندئذ نحو 79.5%، أي نحو **595 يورو شهرياً**.',
fr:'**Exemple :** avec 850 € net sur la fiche de paie d\'Amira, le service calcule un « net Elterngeld » standardisé d\'environ 750 €. Son taux est alors d\'environ 79,5 %, soit à peu près **595 € par mois**.',
en:'**Example:** with €850 net on Amira\'s payslip, the office calculates a standardised "Elterngeld net" of about €750. Her rate is then about 79.5%, so she gets roughly **€595 a month**.',
de:'**Beispiel:** Bei 850 € netto auf Amiras Gehaltsabrechnung berechnet die Elterngeldstelle ein standardisiertes „Elterngeld-Netto“ von etwa 750 €. Ihr Satz liegt dann bei etwa 79,5 %, also bekommt sie rund **595 € im Monat**.',
es:'**Ejemplo:** con 850 € netos en la nómina de Amira, la oficina calcula un "Elterngeld neto" estandarizado de unos 750 €. Su porcentaje es entonces de aproximadamente el 79,5 %, es decir, unos **595 € al mes**.',
tr:'**Örnek:** Amira\'nın maaş bordrosunda 850 € net varsa daire, yaklaşık 750 € tutarında standart bir "Elterngeld neti" hesaplar. Oranı o zaman yaklaşık %79,5 olur, yani ayda yaklaşık **595 €** alır.',
fa:'**مثال:** اگر خالص فیش حقوقی امیره 850 یورو باشد، اداره یک «Elterngeld خالص» استاندارد حدود 750 یورو محاسبه می‌کند. نرخ او در این حالت حدود 79.5 درصد است، یعنی تقریباً **595 یورو در ماه**.',
pt:'**Exemplo:** com 850 € líquidos no contracheque de Amira, a repartição calcula um "Elterngeld líquido" padronizado de cerca de 750 €. A taxa dela é então de cerca de 79,5 %, ou seja, aproximadamente **595 € por mês**.',
ru:'**Пример:** если в расчётном листке Амиры 850 евро чистыми, ведомство рассчитывает стандартизированный «чистый доход для Elterngeld», около 750 евро. Тогда её ставка составляет около 79,5%, то есть примерно **595 евро в месяц**.',
hi:'**उदाहरण:** Amira की वेतन पर्ची पर €850 नेट हो, तो कार्यालय लगभग €750 का मानकीकृत "Elterngeld नेट" निकालता है। तब उसकी दर लगभग 79.5% होती है, यानी लगभग **€595 प्रति माह**।',
ur:'**مثال:** اگر امیرہ کی تنخواہ کی پرچی پر 850 یورو خالص ہوں تو دفتر تقریباً 750 یورو کا معیاری "Elterngeld خالص" شمار کرتا ہے۔ تب اس کی شرح تقریباً 79.5% بنتی ہے، یعنی تقریباً **595 یورو ماہانہ**۔',
zh:'**示例：** 如果Amira工资单上的净收入为850欧元，办公室会算出约750欧元的标准化“Elterngeld净额”。这时她的比例约为79.5%，即每月约**595欧元**。'};
const N={ar:' ويشرح دليلنا',fr:' Notre guide',en:' Our guide',de:' Unser Ratgeber',es:' Nuestra guía',tr:' [Ausbildung s',fa:' راهنمای ما',pt:' Nosso guia',ru:' Наш гид',hi:' हमारी गाइड',ur:' ہماری گائیڈ',zh:'我们的指南'};
for(const l of L12){const o=get(82,l);const x=o.content.split('\n').filter(x=>/(?<!\d)630(?!\d)/.test(x));if(x.length!==1)throw new Error('82 '+l);const p=x[0].indexOf(N[l]);if(p<50)throw new Error('82 cut '+l);put(82,l,x[0],D[l]+x[0].slice(p));
 const f=o.faqs.filter(f=>/(?<!\d)630(?!\d)/.test(f.a));if(f.length!==1)throw new Error('82 faq '+l);put(82,l,f[0].a,f[0].a.replace(/(?<!\d)630(?!\d)/,'595'))}
for(const k in W){const w=W[k];U[w.i]=U[w.i]||{date:'2026-12-23',locales:{}};const u=U[w.i].locales[w.l]={};if(w.c!==w.o.content)u.content=w.c;if(w.f.some((f,n)=>f.a!==w.o.faqs[n].a))u.faqsReplace=w.f}
fs.writeFileSync('scripts/out/map/r8fix3/upgrades/r8fix3.json',JSON.stringify(U,null,1));
for(const i in U)console.log(i,Object.keys(U[i].locales).map(l=>l+(U[i].locales[l].faqsReplace?'+faq':'')).join(','));
// numbers before/after
const nums=t=>(t.match(/\d[\d.,  ]*\d|\d/g)||[]);
for(const i in U)for(const l in U[i].locales){const u=U[i].locales[l],o=get(i,l);const a=nums(o.content).length,b=nums(u.content||o.content).length;if(a!==b&&i!=='82')console.log('number count',i,l,a,b)}
console.log(U[81].locales.en.content.match(/.{0,60}867.{0,40}|.{0,40}780.{0,40}/g),U[82].locales.zh.content.match(/\*\*示例.*/)[0],U[82].locales.tr.content.match(/\*\*Örnek:\*\* Amira.*/)[0]);
