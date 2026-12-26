# One-off: wording that stays right after 31 December 2026, and the rule on shorter rest.
import json,re
def rd(p):
    raw=open(p,'rb').read().decode('utf8');return raw.replace('\r\n','\n'),'\r\n' in raw
def wr(p,s,cr): open(p,'wb').write((s.replace('\n','\r\n') if cr else s).encode('utf8'))
A='The temporary tax cut on fuel ends on 31 December 2026. It was worth about 17 cents per litre, so prices are likely to rise.'
A2='The temporary tax cut on fuel applied until 31 December 2026. It was worth about 17 cents per litre, so prices are likely to be higher in 2027.'
B='The rule that stations may raise prices only once a day at 12:00 ends on 31 December 2026.'
B2='The rule that stations may raise prices only once a day at 12:00 applied until 31 December 2026.'
C=' After work you need 11 hours of rest, in hospitals, restaurants and hotels at least 10.'
C2=C+' The missing hour must be made up later.'
T={
'de':('Der Tankrabatt, also die niedrigere Steuer auf Sprit, galt bis zum 31. Dezember 2026. Er brachte etwa 17 Cent pro Liter. Deshalb sind die Preise 2027 wahrscheinlich höher.','Die Regel, dass Tankstellen die Preise nur einmal am Tag um 12:00 Uhr erhöhen dürfen, galt bis zum 31. Dezember 2026.',' Die fehlende Stunde muss später ausgeglichen werden.'),
'fr':('La baisse temporaire de la taxe sur les carburants s’appliquait jusqu’au 31 décembre 2026. Elle représentait environ 17 centimes par litre : les prix seront donc probablement plus élevés en 2027.','La règle qui limitait les hausses de prix à une par jour, à 12:00, s’appliquait jusqu’au 31 décembre 2026.',' L’heure manquante doit être compensée plus tard.'),
'ar':('كان التخفيض الضريبي المؤقت على الوقود ساريًا حتى 31 ديسمبر 2026. كانت قيمته نحو 17 سنتًا للتر، لذلك من المرجح أن تكون الأسعار أعلى في 2027.','القاعدة التي تسمح للمحطات برفع الأسعار مرة واحدة فقط يوميًا عند الساعة 12:00 كانت سارية حتى 31 ديسمبر 2026.',' ويجب تعويض الساعة الناقصة لاحقًا.'),
'tr':("Yakıttaki geçici vergi indirimi 31 Aralık 2026'ya kadar geçerliydi. İndirim litrede yaklaşık 17 sentti, bu yüzden fiyatlar 2027'de muhtemelen daha yüksek.","İstasyonların fiyatı günde yalnızca bir kez, saat 12:00'de yükseltebilmesi kuralı 31 Aralık 2026'ya kadar geçerliydi.",' Eksik kalan saat daha sonra telafi edilmelidir.'),
'fa':('کاهش موقت مالیات سوخت تا 31 دسامبر 2026 اعتبار داشت. ارزش آن حدود 17 سنت در هر لیتر بود، پس احتمالاً قیمت‌ها در 2027 بالاتر است.','این قاعده که پمپ‌ها فقط روزی یک بار ساعت 12:00 می‌توانند قیمت را بالا ببرند، تا 31 دسامبر 2026 اعتبار داشت.',' ساعت کم‌شده باید بعداً جبران شود.'),
'ru':('Временное снижение налога на топливо действовало до 31 декабря 2026 года. Оно давало около 17 центов на литр, поэтому в 2027 году цены, вероятно, выше.','Правило, по которому заправки могут поднимать цены только раз в день в 12:00, действовало до 31 декабря 2026 года.',' Недостающий час нужно компенсировать позже.'),
'es':('La rebaja temporal del impuesto sobre los carburantes se aplicó hasta el 31 de diciembre de 2026. Suponía unos 17 céntimos por litro, así que es probable que los precios sean más altos en 2027.','La regla de que las gasolineras solo pueden subir los precios una vez al día, a las 12:00, se aplicó hasta el 31 de diciembre de 2026.',' La hora que falta se debe compensar más tarde.'),
'pt':('A redução temporária do imposto sobre combustíveis valeu até 31 de dezembro de 2026. Era de cerca de 17 centavos por litro, então os preços devem ser mais altos em 2027.','A regra de que os postos só podem aumentar preços uma vez por dia, às 12:00, valeu até 31 de dezembro de 2026.',' A hora que falta deve ser compensada depois.'),
'uk':('Тимчасове зниження податку на пальне діяло до 31 грудня 2026 року. Воно давало близько 17 центів на літр, тому у 2027 році ціни, ймовірно, вищі.','Правило, за яким заправки можуть піднімати ціни лише раз на день о 12:00, діяло до 31 грудня 2026 року.',' Годину, якої бракує, потрібно компенсувати пізніше.'),
'sq':('Ulja e përkohshme e tatimit mbi karburantin vlente deri më 31 dhjetor 2026. Ishte rreth 17 cent për litër, prandaj çmimet në 2027 ka gjasa të jenë më të larta.',"Rregulli që pikat e karburantit mund t'i rrisin çmimet vetëm një herë në ditë, në orën 12:00, vlente deri më 31 dhjetor 2026.",' Ora që mungon duhet kompensuar më vonë.'),
'id':('Potongan pajak bahan bakar sementara berlaku sampai 31 Desember 2026. Nilainya sekitar 17 sen per liter, jadi harga pada 2027 kemungkinan lebih tinggi.','Aturan bahwa SPBU hanya boleh menaikkan harga sekali sehari pukul 12:00 berlaku sampai 31 Desember 2026.',' Jam yang kurang harus diganti kemudian.'),
'hi':('ईंधन पर अस्थायी टैक्स कटौती 31 दिसंबर 2026 तक लागू थी। इसका असर लगभग 17 सेंट प्रति लीटर था, इसलिए 2027 में दाम ज़्यादा होने की संभावना है।','यह नियम कि पंप दिन में सिर्फ़ एक बार 12:00 बजे दाम बढ़ा सकते हैं, 31 दिसंबर 2026 तक लागू था।',' कम हुए घंटे की भरपाई बाद में करनी होती है।'),
'ur':('ایندھن پر عارضی ٹیکس کمی 31 دسمبر 2026 تک لاگو تھی۔ یہ تقریباً 17 سینٹ فی لیٹر تھی، اس لیے 2027 میں قیمتیں زیادہ ہونے کا امکان ہے۔','یہ قاعدہ کہ پمپ دن میں صرف ایک بار 12:00 بجے قیمت بڑھا سکتے ہیں، 31 دسمبر 2026 تک لاگو تھا۔',' کم ہونے والا گھنٹہ بعد میں پورا کرنا ہوتا ہے۔'),
'zh':('燃油临时减税的有效期到 2026 年 12 月 31 日为止。减税幅度约为每升 17 欧分，所以 2027 年油价很可能更高。','加油站每天只能在 12:00 涨价一次的规定，有效期到 2026 年 12 月 31 日为止。','少休息的那一小时之后必须补上。'),
}
for tool,subs in {'spritrechner':[(A,A2),(B,B2)],'arbeitszeitrechner':[(C,C2)]}.items():
    p=f'app/[locale]/tools/{tool}/page.tsx';s,cr=rd(p)
    for a,b in subs:
        if b in s: continue
        assert s.count(a)==1,(tool,a); s=s.replace(a,b)
    wr(p,s,cr)
for l,(a,b,c) in T.items():
    p=f'lib/tool-i18n/{l}.json';s,cr=rd(p);m=json.loads(s);f=m['spritrechner'];new={}
    for k,v in f.items(): new.update({A2:a} if k==A else {B2:b} if k==B else {k:v})
    m['spritrechner']=new;new={}
    for k,v in m['arbeitszeitrechner'].items(): new.update({k+' The missing hour must be made up later.':v.rstrip()+c} if k.endswith(C) else {k:v})
    m['arbeitszeitrechner']=new
    wr(p,json.dumps(m,ensure_ascii=False,indent=1)+('\n' if s.endswith('\n') else ''),cr)
