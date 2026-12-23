// Corrections found while writing batch 30: 111 (search time § 16a (4)), 124 (AFBG § 8 (3): three years), 410 (waiting list), 411 (only Tangier legalises)
const fs=require('fs');const U={};
const src=i=>JSON.parse(fs.readFileSync('scripts/out/map/src/'+i+'.json','utf8'));
const get=(s,l)=>l==='ar'?s:s.translations[l];
function put(i,l,edits){const o=get(S[i],l);let c=o.content;const f=o.faqs.map(x=>({q:x.q,a:x.a}));let fc=false;
 for(const [a,b] of edits){let n=c.split(a).length-1;if(n===1)c=c.replace(a,()=>b);else{const h=f.filter(x=>x.a.includes(a));if(n+h.length!==1)throw new Error(i+' '+l+' matches '+(n+h.length)+': '+a);h[0].a=h[0].a.replace(a,()=>b);fc=true}}
 U[i]=U[i]||{date:'2026-12-23',locales:{}};U[i].locales[l]={};if(c!==o.content)U[i].locales[l].content=c;if(fc)U[i].locales[l].faqsReplace=f}
const S={111:src(111),124:src(124),410:src(410),411:src(411)};
// 124
const A={en:['or after 15 months of lawful residence with employment','or, with most other permits, after a total of three years in Germany with lawful work'],
ar:['أو بعد 15 شهراً من الإقامة القانونية مع العمل','أو، مع معظم أنواع الإقامة الأخرى، بعد ما مجموعه ثلاث سنوات في ألمانيا مع عمل قانوني'],
de:['oder nach 15 Monaten rechtmäßigem Aufenthalt mit Beschäftigung','oder, mit den meisten anderen Titeln, nach insgesamt drei Jahren in Deutschland mit rechtmäßiger Erwerbstätigkeit'],
fr:['ou après 15 mois de séjour légal avec emploi','ou, avec la plupart des autres titres, après trois ans au total en Allemagne avec un travail légal'],
es:['o tras 15 meses de residencia legal con empleo','o, con la mayoría de los demás permisos, tras un total de tres años en Alemania con trabajo legal'],
tr:['veya çalışmayla birlikte 15 aylık yasal ikametten sonra','veya diğer izinlerin çoğunda, Almanya\'da yasal çalışmayla geçen toplam üç yıldan sonra'],
fa:['یا پس از 15 ماه اقامت قانونی همراه با اشتغال','یا، با بیشتر مجوزهای دیگر، پس از مجموعاً سه سال حضور در آلمان همراه با کار قانونی'],
pt:['ou após 15 meses de residência legal com emprego','ou, com a maioria das outras autorizações, após um total de três anos na Alemanha com trabalho legal'],
ru:['или после 15 месяцев законного проживания с работой','или, с большинством других разрешений, после трёх лет в Германии в общей сложности с законной работой'],
hi:['या रोज़गार के साथ 15 महीने के वैध निवास के बाद','या, ज़्यादातर दूसरे परमिट पर, जर्मनी में वैध काम के साथ कुल तीन साल के बाद'],
ur:['یا ملازمت کے ساتھ 15 ماہ کی قانونی رہائش کے بعد','یا، زیادہ تر دوسرے اجازت ناموں پر، جرمنی میں قانونی کام کے ساتھ کل تین سال کے بعد'],
zh:['或合法居留15个月并就业后即有资格','或者（持大多数其他居留许可时）在德国合法工作并居留累计满三年后，即有资格']};
for(const l in A)put(124,l,[A[l]]);
// 111: sentence added at the end of the "office can shorten" point
const L='https://www.gesetze-im-internet.de/aufenthg_2004/__16a.html';
const B={en:['Ask for every decision in writing.','If you are **not responsible** for the end of the training, for example because the company closed, the office must first give you up to **six months** to look for another training place (§ 16a (4)). If you quit by your own choice, do not count on this.'],
ar:['اطلب كل قرار كتابةً.','وإذا **لم تكن مسؤولاً** عن انتهاء التكوين، مثلاً لأن الشركة أغلقت، فعلى المكتب أن يمنحك أولاً مدة تصل إلى **ستة أشهر** للبحث عن مكان تكوين آخر (§ 16a الفقرة 4). أما إذا تركت التكوين باختيارك، فلا تعتمد على ذلك.'],
de:['Lassen Sie sich jede Entscheidung schriftlich geben.','Wenn Sie das Ende der Ausbildung **nicht zu vertreten** haben, zum Beispiel weil der Betrieb schließt, muss die Behörde Ihnen vorher bis zu **sechs Monate** Zeit geben, einen anderen Ausbildungsplatz zu suchen (§ 16a Abs. 4). Wenn Sie aus eigenem Entschluss kündigen, verlassen Sie sich nicht darauf.'],
fr:['Demandez chaque décision par écrit.','Si vous n\'êtes **pas responsable** de la fin de la formation, par exemple parce que l\'entreprise ferme, le service doit d\'abord vous laisser jusqu\'à **six mois** pour chercher une autre place de formation (§ 16a al. 4). Si vous démissionnez par choix, ne comptez pas dessus.'],
es:['Pide por escrito cada decisión.','Si **no eres responsable** del final de la formación, por ejemplo porque la empresa cierra, la oficina debe darte antes hasta **seis meses** para buscar otra plaza de formación (§ 16a, apdo. 4). Si renuncias por decisión propia, no cuentes con ello.'],
tr:['Her karar için yazılı belge isteyin.','Eğitimin bitmesinden **siz sorumlu değilseniz**, örneğin şirket kapandıysa, daire size önce başka bir eğitim yeri aramanız için **altı aya kadar** süre vermek zorundadır (§ 16a fıkra 4). Kendi isteğinizle ayrılırsanız buna güvenmeyin.'],
fa:['هر تصمیم را کتباً بخواهید.','اگر پایان آموزش **تقصیر شما نباشد**، مثلاً چون شرکت تعطیل شده است، اداره باید ابتدا تا **شش ماه** به شما فرصت بدهد که جای آموزشی دیگری پیدا کنید (§ 16a بند 4). اگر با تصمیم خودتان انصراف دهید، روی این مهلت حساب نکنید.'],
pt:['Peça por escrito cada decisão.','Se você **não for responsável** pelo fim da formação, por exemplo porque a empresa fechou, a repartição deve antes lhe dar até **seis meses** para procurar outra vaga de formação (§ 16a, parágrafo 4). Se você sair por escolha própria, não conte com isso.'],
ru:['Требуйте каждое решение в письменном виде.','Если обучение закончилось **не по вашей вине**, например компания закрылась, ведомство должно сначала дать вам до **шести месяцев** на поиск другого места обучения (§ 16a абз. 4). Если вы уходите по собственному желанию, не рассчитывайте на это.'],
hi:['हर निर्णय लिखित में माँगें।','अगर प्रशिक्षण खत्म होने के लिए **आप ज़िम्मेदार नहीं हैं**, जैसे कंपनी बंद हो गई, तो कार्यालय को पहले आपको दूसरी प्रशिक्षण जगह खोजने के लिए **छह महीने तक** का समय देना होगा (§ 16a (4))। अगर आप अपनी मर्ज़ी से छोड़ते हैं, तो इस पर भरोसा न करें।'],
ur:['ہر فیصلہ تحریری مانگیں۔','اگر تربیت ختم ہونے کے **ذمہ دار آپ نہیں ہیں**، مثلاً کمپنی بند ہو گئی، تو دفتر کو پہلے آپ کو دوسری تربیتی جگہ تلاش کرنے کے لیے **چھ ماہ تک** کا وقت دینا ہوگا (§ 16a (4))۔ اگر آپ اپنی مرضی سے چھوڑتے ہیں تو اس پر بھروسا نہ کریں۔'],
zh:['每一项决定都要求以书面形式作出。','如果培训结束**不是你的责任**，例如公司关闭，管理局必须先给你最多**六个月**的时间寻找新的培训名额（第16a条第4款）。如果是你自己选择退出，就不要指望这一点。']};
for(const l in B){const o=get(S[111],l),n=o.content.split(B[l][0]).length-1;if(n!==1)throw new Error('111 '+l+' '+n);put(111,l,[[B[l][0],B[l][0]+(l==='zh'?'':' ')+B[l][1]]])}
// 410
put(410,'en',[["| Ausbildung, recognition of qualifications | Check the current embassy table | TLScontact Rabat |","| Ausbildung, recognition of qualifications | Appointment waiting list of the embassy. With the fast-track procedure (§ 81a): directly at TLScontact | TLScontact Rabat or the embassy, as your confirmation says |"]]);
put(410,'fr',[["| Consulter le tableau actuel de l'ambassade | TLScontact Rabat |","| Liste d'attente de l'ambassade pour les rendez-vous. Avec la procédure accélérée (§ 81a) : directement chez TLScontact | TLScontact Rabat ou l'ambassade, selon votre confirmation |"]]);
put(410,'de',[["| Aktuelle Botschaftstabelle prüfen | TLScontact Rabat |","| Termin-Warteliste der Botschaft. Mit dem beschleunigten Verfahren (§ 81a): direkt bei TLScontact | TLScontact Rabat oder Botschaft, je nach Terminbestätigung |"]]);
put(410,'ar',[["| راجع جدول السفارة الحالي | TLScontact الرباط |","| قائمة انتظار المواعيد لدى السفارة. ومع المسطرة السريعة (§ 81a): مباشرة لدى TLScontact | TLScontact الرباط أو السفارة، حسب رسالة التأكيد |"]]);
// 411
const D='https://rabat.diplo.de/ma-de/service/2658518-2658518';
put(411,'en',[
["Casablanca-Settat region | Legalise documents issued in its district, certify signatures, help German citizens. No visas |","Casablanca-Settat region | Certify signatures, help German citizens. No legalisation of Moroccan documents at present, no visas |"],
["the honorary consuls in Casablanca and Tangier can legalise documents, but **only documents issued in their own district**.",`at present, only the honorary consul in **Tangier** may legalise Moroccan documents, says the [embassy](${D}), and **only documents issued in the consul's own district**. The honorary consul in Casablanca may not.`],
["The honorary consul can legalise some documents issued in that district and help German citizens, but cannot","The honorary consul can help German citizens, but at present may not legalise Moroccan documents, and cannot"],
["by the honorary consuls in Casablanca or Tangier.","by the honorary consul in Tangier."]]);
put(411,'fr',[
["Région Casablanca-Settat | Légaliser les documents délivrés dans sa circonscription, certifier des signatures, aider les citoyens allemands. Pas de visas |","Région Casablanca-Settat | Certifier des signatures, aider les citoyens allemands. Actuellement pas de légalisation de documents marocains, pas de visas |"],
["les consuls honoraires de Casablanca et de Tanger peuvent légaliser des documents, mais **uniquement ceux délivrés dans leur propre circonscription**.",`actuellement, seul le consul honoraire de **Tanger** peut légaliser des documents marocains, indique l'[ambassade](${D}), et **uniquement ceux délivrés dans sa propre circonscription**. Le consul honoraire de Casablanca ne le peut pas.`],
["Il peut légaliser certains documents délivrés dans ce ressort et aider les citoyens allemands, mais il ne délivre","Il peut aider les citoyens allemands, mais ne peut pas actuellement légaliser de documents marocains. Il ne délivre"],
["par les consuls honoraires de Casablanca ou de Tanger.","par le consul honoraire de Tanger."]]);
put(411,'de',[
["Region Casablanca-Settat | Im eigenen Bezirk ausgestellte Urkunden legalisieren, Unterschriften beglaubigen, deutschen Staatsangehörigen helfen. Keine Visa |","Region Casablanca-Settat | Unterschriften beglaubigen, deutschen Staatsangehörigen helfen. Zurzeit keine Legalisation marokkanischer Urkunden, keine Visa |"],
["Die Honorarkonsuln in Casablanca und Tanger können Urkunden legalisieren, **aber nur solche, die in ihrem eigenen Bezirk ausgestellt wurden**.",`Zurzeit darf laut [Botschaft](${D}) nur der Honorarkonsul in **Tanger** marokkanische Urkunden legalisieren, und **nur solche, die in seinem eigenen Bezirk ausgestellt wurden**. Der Honorarkonsul in Casablanca darf das nicht.`],
["Er kann einige in diesem Bezirk ausgestellte Urkunden legalisieren und deutschen Staatsangehörigen helfen, stellt aber weder","Er kann deutschen Staatsangehörigen helfen, darf aber zurzeit keine marokkanischen Urkunden legalisieren. Er stellt weder"],
["auch von den Honorarkonsuln in Casablanca oder Tanger.","auch vom Honorarkonsul in Tanger."],
["bei Urkunden aus ihrem Bezirk","bei Urkunden aus dessen Bezirk"]]);
put(411,'ar',[
["جهة الدار البيضاء-سطات | تصديق الوثائق الصادرة في دائرته، والمصادقة على التوقيعات، ومساعدة المواطنين الألمان. بدون تأشيرات |","جهة الدار البيضاء-سطات | المصادقة على التوقيعات، ومساعدة المواطنين الألمان. لا يصدّق الوثائق المغربية حالياً، وبدون تأشيرات |"],
["يمكن للقنصلين الفخريين في الدار البيضاء وطنجة تصديق الوثائق، لكن **فقط الوثائق الصادرة في دائرتيهما**.",`حسب [السفارة](${D})، القنصل الفخري في **طنجة** هو وحده المخوّل حالياً بتصديق الوثائق المغربية، و**فقط الوثائق الصادرة في دائرته**. أما القنصل الفخري في الدار البيضاء فلا يمكنه ذلك.`],
["يستطيع القنصل الفخري تصديق بعض الوثائق الصادرة في تلك الدائرة ومساعدة المواطنين الألمان، لكنه لا يصدر","يستطيع القنصل الفخري مساعدة المواطنين الألمان، لكنه غير مخوّل حالياً بتصديق الوثائق المغربية، ولا يصدر"],
["أو القنصلان الفخريان في الدار البيضاء أو طنجة بالنسبة للوثائق الصادرة في دائرتيهما.","أو القنصل الفخري في طنجة بالنسبة للوثائق الصادرة في دائرته."]]);
fs.writeFileSync('scripts/out/map/r8fix/upgrades/r8fix.json',JSON.stringify(U,null,1));
for(const i in U)console.log(i,Object.keys(U[i].locales).length,'languages');
