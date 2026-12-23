// 49: § 60 TKG also applies when moving abroad (Verbraucherzentrale), old text said the opposite
const fs=require('fs');const s=JSON.parse(fs.readFileSync('scripts/out/map/src/49.json','utf8'));
const R={
ar:['فالانتقال إلى الخارج ليس سببًا تلقائيًا لإنهاء العقد مبكرًا','وإذا انتقلت إلى الخارج فيمكنك عادةً إنهاء العقد قبل موعده بإشعار مدته شهر واحد، لأن مزود الخدمة لا يستطيع توفيرها هناك'],
de:['ein Umzug ins Ausland ist kein automatischer Grund, den Vertrag vorzeitig zu beenden','bei einem Umzug ins Ausland können Sie den Vertrag meist mit einem Monat Frist vorzeitig beenden, weil der Anbieter dort nicht liefern kann'],
en:['moving abroad is not an automatic reason to end the contract early',"if you move abroad, you can usually end the contract early with one month's notice, because the provider cannot supply the service there"],
es:['mudarte al extranjero no es un motivo automático para terminar el contrato antes','si te mudas al extranjero, normalmente puedes terminar el contrato antes con un mes de preaviso, porque el proveedor no puede prestar el servicio allí'],
fa:['مهاجرت به خارج دلیل خودکار برای پایان زودهنگام قرارداد نیست','اگر به خارج از آلمان بروید، معمولاً می‌توانید قرارداد را با اخطار یک‌ماهه زودتر پایان دهید، چون شرکت نمی‌تواند خدمات را آنجا ارائه کند'],
fr:["partir à l'étranger n'est pas un motif automatique de fin anticipée du contrat","si vous partez à l'étranger, vous pouvez en général résilier avant la fin avec un mois de préavis, car le fournisseur ne peut pas y assurer le service"],
hi:['विदेश जाना अनुबंध जल्दी खत्म करने का अपने-आप कोई कारण नहीं है','विदेश जाने पर आप आमतौर पर एक महीने के नोटिस के साथ अनुबंध समय से पहले खत्म कर सकते हैं, क्योंकि कंपनी वहाँ सेवा नहीं दे सकती'],
pt:['mudar para o exterior não é um motivo automático para encerrar o contrato antes','se você se mudar para o exterior, normalmente pode encerrar o contrato antes com um mês de aviso, porque o provedor não consegue prestar o serviço lá'],
ru:['переезд за границу не является автоматической причиной досрочно закончить контракт','при переезде за границу контракт обычно можно расторгнуть досрочно, предупредив за один месяц, потому что провайдер не может оказывать услугу там'],
tr:['yurt dışına taşınmak sözleşmeyi erken bitirmek için otomatik bir sebep değildir','yurt dışına taşınırsan sözleşmeyi genellikle bir ay önceden bildirerek erken bitirebilirsin, çünkü sağlayıcı orada hizmet veremez'],
ur:['بیرون ملک جانا معاہدہ قبل از وقت ختم کرنے کی خودکار وجہ نہیں','بیرون ملک جانے پر آپ عموماً ایک ماہ کے نوٹس کے ساتھ معاہدہ وقت سے پہلے ختم کر سکتے ہیں، کیونکہ کمپنی وہاں سروس فراہم نہیں کر سکتی'],
zh:['搬到国外并不会自动成为提前终止合约的理由','如果搬到国外，您通常可以提前一个月通知解约，因为供应商无法在那里提供服务']};
const U={49:{}};const out={};
for(const l in R){const o=l==='ar'&&!s.translations.ar?s:s.translations[l];const [a,b]=R[l];if(o.content.split(a).length!==2)throw l;out[l]={title:o.title,summary:o.summary,content:o.content.replace(a,()=>b)}}
module.exports=out;console.log(Object.keys(out).length,'locales');fs.writeFileSync('scripts/out/map/r10fix/preview.json',JSON.stringify(out));
