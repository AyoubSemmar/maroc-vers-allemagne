"""Adds the texts of the practice exam b1-2 (Goethe/ÖSD format) to lib/tool-i18n and links the exam. Run once, after the A1 build."""
import json, re, io
T = 'lib/tool-i18n/%s.json'
A2T = "German A2 Practice Test with Answers (Goethe Format)"
A2M = "German A2 Practice Test with Answers (Goethe A2 Format) | GoGermany"
A2D = "Free A2 practice test in the format of the Goethe-Zertifikat A2: reading, listening, writing and speaking, with answers and reasons. Online or as PDF."
B1S = "A full test in the format of the telc B1 exam. Do it online and see at once why an answer is right, or print it."
TEL = "German A2 Practice Test with Answers (telc Format)"
HUB = "Full tests in the format of the A1 and A2 (Goethe, telc), telc B1, telc B2 and DTZ exams. Free, without an account."
HUB2 = "Full tests in the format of the A1, A2 and B1 (Goethe, telc), telc B2 and DTZ exams. Free, without an account."
PASS = "Each part has 100 points and is passed with 60. In reading and in listening that is 18 of 30 right answers. You can also take the parts one by one."
b1 = lambda s: s.replace('A2', 'B1')
AND = {'ar': ('A1 وA2 (Goethe وtelc) وtelc B1 و', 'A1 وA2 وB1 (Goethe وtelc) و'), 'fr': ('A1 et A2 (Goethe, telc), telc B1,', 'A1, A2 et B1 (Goethe, telc),'),
 'de': ('A1 und A2 (Goethe, telc), telc B1,', 'A1, A2 und B1 (Goethe, telc),'), 'es': ('A1 y A2 (Goethe, telc), telc B1,', 'A1, A2 y B1 (Goethe, telc),'),
 'tr': ('A1 ve A2 (Goethe, telc), telc B1,', 'A1, A2 ve B1 (Goethe, telc),'), 'fa': ('A1 و A2 (Goethe، telc)، telc B1،', 'A1، A2 و B1 (Goethe، telc)،'),
 'pt': ('A1 e A2 (Goethe, telc), telc B1,', 'A1, A2 e B1 (Goethe, telc),'), 'ru': ('A1 и A2 (Goethe, telc), telc B1,', 'A1, A2 и B1 (Goethe, telc),'),
 'hi': ('A1 और A2 (Goethe, telc), telc B1,', 'A1, A2 और B1 (Goethe, telc),'), 'ur': ('A1 اور A2 (Goethe، telc)، telc B1،', 'A1، A2 اور B1 (Goethe، telc)،'),
 'zh': ('A1 和 A2（Goethe、telc）、telc B1、', 'A1、A2 和 B1（Goethe、telc）、'), 'uk': ('A1 і A2 (Goethe, telc), telc B1,', 'A1, A2 і B1 (Goethe, telc),'),
 'sq': ('A1 dhe A2 (Goethe, telc), telc B1,', 'A1, A2 dhe B1 (Goethe, telc),'), 'id': ('A1 dan A2 (Goethe, telc), telc B1,', 'A1, A2, dan B1 (Goethe, telc),')}
P = {
 'ar': 'لكل جزء 100 نقطة، وتنجح فيه بـ 60 نقطة. في القراءة والاستماع يعني ذلك 18 إجابة صحيحة من 30. ويمكنك أيضًا تقديم كل جزء على حدة.',
 'fr': 'Chaque épreuve est notée sur 100 points et réussie avec 60. En lecture et en écoute, cela fait 18 bonnes réponses sur 30. Vous pouvez aussi passer les épreuves séparément.',
 'de': 'Jeder Teil hat 100 Punkte und ist mit 60 bestanden. Beim Lesen und beim Hören sind das 18 von 30 richtigen Antworten. Du kannst die Teile auch einzeln ablegen.',
 'es': 'Cada parte vale 100 puntos y se aprueba con 60. En lectura y en audición son 18 de 30 respuestas correctas. También puedes presentar las partes por separado.',
 'tr': 'Her bölüm 100 puandır ve 60 puanla geçilir. Okuma ve dinlemede bu, 30 sorudan 18 doğru cevap demektir. Bölümlere ayrı ayrı da girebilirsin.',
 'fa': 'هر بخش ۱۰۰ امتیاز دارد و با ۶۰ امتیاز قبول می‌شوید. در خواندن و شنیدن یعنی ۱۸ پاسخ درست از ۳۰. می‌توانید بخش‌ها را جداگانه هم امتحان بدهید.',
 'pt': 'Cada parte vale 100 pontos e você passa com 60. Na leitura e na audição, são 18 de 30 respostas certas. Você também pode fazer as partes separadamente.',
 'ru': 'Каждая часть оценивается в 100 баллов и считается сданной с 60. В чтении и аудировании это 18 верных ответов из 30. Части можно сдавать и по отдельности.',
 'hi': 'हर भाग के 100 अंक हैं और 60 पर आप पास होते हैं। पढ़ने और सुनने में यह 30 में से 18 सही जवाब हैं। आप हर भाग की परीक्षा अलग से भी दे सकते हैं।',
 'ur': 'ہر حصے کے 100 نمبر ہیں اور 60 پر آپ پاس ہوتے ہیں۔ پڑھنے اور سننے میں یہ 30 میں سے 18 درست جوابات ہیں۔ آپ ہر حصہ الگ سے بھی دے سکتے ہیں۔',
 'zh': '每个部分满分 100 分，60 分及格。阅读和听力相当于 30 题答对 18 题。各部分也可以分开报考。',
 'uk': 'Кожна частина оцінюється у 100 балів і вважається складеною з 60. У читанні й аудіюванні це 18 правильних відповідей із 30. Частини можна складати й окремо.',
 'sq': 'Çdo pjesë ka 100 pikë dhe kalohet me 60. Në lexim dhe në dëgjim kjo është 18 përgjigje të sakta nga 30. Pjesët mund t’i japësh edhe veç e veç.',
 'id': 'Setiap bagian bernilai 100 poin dan lulus dengan 60. Untuk membaca dan menyimak, itu berarti 18 dari 30 jawaban benar. Setiap bagian juga bisa diambil terpisah.'}
OLDM = "B1 German Practice Test with Answers (telc B1 Format) | GoGermany"
for l, (a, b) in AND.items():
    s = open(T % l, encoding='utf8', newline='').read(); nl = '\r\n' if '\r\n' in s else '\n'
    j = json.loads(s); t = j['german-practice-test']
    assert t[HUB].count(a) == 1, (l, t[HUB]); assert 'telc B1' in t[B1S], l
    sub = t[B1S].replace('telc B1', 'Goethe B1')
    new = {b1(A2T): b1(t[A2T]), b1(A2M): b1(t[A2M]), b1(A2D): b1(t[A2D]), b1(TEL): b1(t[TEL]), B1S.replace('telc B1', 'Goethe B1'): sub, PASS: P[l], HUB2: t[HUB].replace(a, b)}
    assert not any('A2' in v for k, v in new.items() if k != HUB2), l
    t.update(new); t.pop(HUB)
    ind = re.match(r'\{\r?\n( +)', s); out = json.dumps(j, ensure_ascii=False, indent=len(ind[1]) if ind else None)
    if s.endswith('\n'): out += '\n'
    open(T % l, 'w', encoding='utf8', newline='').write(out.replace('\n', nl) if nl != '\n' else out)
    print(l, new[b1(A2T)], '|', new[HUB2])
def sub1(p, *r):
    s = open(p, encoding='utf8', newline='').read()
    for a, b in r:
        assert s.count(a) == 1, (p, a, s.count(a)); s = s.replace(a, b)
    open(p, 'w', encoding='utf8', newline='').write(s)
X = 'app/[locale]/tools/german-practice-test/'
E = open(X + 'exams.ts', encoding='utf8', newline='').read(); n = '\r\n' if '\r\n' in E else '\n'
entry = n.join(["  'b1-2': {", "    pass: { en: '%s' } as L3," % PASS,
 "    exam: b12 as unknown as Exam, official: 'https://www.goethe.de/pro/relaunch/prf/de/Durchfuehrungsbestimmungen_B1.pdf', article: 601,",
 "    meta: { en: '%s' } as L3," % b1(A2M), "    desc: { en: '%s' } as L3," % b1(A2D), "    title: { en: '%s' } as L3," % b1(A2T),
 "    sub: { en: '%s' } as L3," % B1S.replace('telc B1', 'Goethe B1'), "  },", "  b2: {"])
sub1(X + 'exams.ts', ("import b2 from", "import b12 from '@/lib/exams/b1-2.json'" + n + "import b2 from"), (n + "  b2: {", n + entry), ("title: { en: 'German B1 Practice Test with Answers' }", "title: { en: '%s' }" % b1(TEL)))
sub1(X + 'page.tsx', (HUB, HUB2))
sub1('components/learn-german/PracticeExams.tsx', ("B1: ['b1', 'dtz']", "B1: ['b1', 'b1-2', 'dtz']"))
sub1('app/sitemap.ts', ("'a2-2', 'b1', 'b2'", "'a2-2', 'b1', 'b1-2', 'b2'"))
