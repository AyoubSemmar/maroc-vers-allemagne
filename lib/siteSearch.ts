/** One thing a reader can find: k = kind, h = address, t = title, d = description, c = topic or level. */
export type SearchEntry = { k: 'page' | 'tool' | 'lesson' | 'guide'; h: string; t: string; d?: string; c?: string }

// Words that mean the same for a reader: any word of a line also finds the others.
// Written as they look after fold() below (no accents, small letters).
const SAME = [
  'nurse nursing pflege pflegefachkraft krankenschwester infirmier infirmiere enfermera enfermero enfermeiro hemsire медсестра медсестер nurs perawat infermier ممرض ممرضه تمريض پرستار پرستاری نرس نرسنگ नर्स 护士 护理',
  'doctor arzt medecin medico doktor врач лікар dokter mjek طبيب پزشک ڈاکٹر डॉक्टर 医生 approbation',
  'salary wage pay income gehalt lohn netto brutto salaire sueldo salario maas зарплата gaji paga راتب رواتب حقوق تنخواہ वेतन 工资 薪资',
  'tax taxes steuer steuererklarung impot impots impuesto impuestos imposto vergi налог податок pajak tatim ضريبه ضرائب ماليات ٹیکس टैक्स कर 税',
  'rent flat apartment housing room miete zimmer chambre habitacion quarto oda комната кімната kamar dhome غرفه اتاق کمرہ कमरा wohnung loyer logement alquiler piso aluguel kira ev аренда жилье квартира житло оренда sewa kos qira banese سكن كراء ايجار اجاره مسكن کرایہ किराया घर 租房 房租 住房',
  'visa visum vize виза віза vize viza تاشيره فيزا ويزا ویزا वीज़ा 签证',
  'blocked sperrkonto bloque bloqueado bloke блокированный блокований diblokir bllokuar مجمد مسدود بلاک 冻结 保证金',
  'insurance krankenversicherung krankenkasse versicherung assurance seguro sigorta страховка страхування asuransi sigurim تامين بيمه انشورنس बीमा 保险',
  'citizenship passport einburgerung staatsangehorigkeit nationalite citoyennete ciudadania nacionalidad cidadania vatandaslik гражданство громадянство kewarganegaraan shtetesi جنسيه تابعيت شہریت नागरिकता 入籍 国籍',
  'license licence driving fuhrerschein permis conducir carnet carteira ehliyet права водительские водійські sim patente رخصه سياقه قياده گواهينامه لائسنس लाइसेंस 驾照',
  'recognition diploma diplome equivalence equivalencia ekuivalence penyetaraan ijazah нострификация нострифікація эквивалентность anerkennung reconnaissance reconocimiento homologacion reconhecimento denklik признание визнання pengakuan njohje معادله اعتراف تاييد مدرک मान्यता 学历认证 认证',
  'family spouse wife husband familiennachzug familie famille conjoint familia esposa aile esi семья сімья keluarga familje عائله زوجه زوج خانواده همسر خاندان परिवार 家庭 配偶 团聚',
  'job work arbeit stelle emploi travail trabajo empleo emprego trabalho is работа робота kerja lowongan pune عمل وظيفه شغل کار نوکری नौकरी 工作 找工作',
  'study university studium student students studierende etudiant etudiante estudiante estudante ogrenci студент студентов студентів mahasiswa pelajar studi studenti طالب طلاب دانشجو طالبعلم छात्र 学生 uni universite etudes universidad estudiar universidade estudar universite okumak учеба университет навчання університет kuliah universitas universitet studime دراسه جامعه تحصيل دانشگاه یونیورسٹی पढ़ाई विश्वविद्यालय 留学 大学',
  'apprenticeship training ausbildung apprentissage formation formacion aprendizaje formacao egitim обучение навчання pelatihan vokasi trajnim تدريب تكوين اوسبيلدونغ آموزش आउसबिल्डुंग 职业培训 双元制',
  'child children kindergeld kita enfant enfants hijo hijos filho filhos cocuk ребенок дети дитина діти anak femije طفل اطفال كودک بچه بچے बच्चा बच्चे 孩子 儿童',
  'letter anschreiben motivation lettre carta mektup письмо лист surat leter رساله نامه خط पत्र 信 求职信',
  'cv resume lebenslauf curriculum ozgecmis резюме سيره رزومه سی 简历',
  'bank account konto banque compte banco cuenta conta banka hesap банк счет рахунок rekening llogari بنك حساب بانک بینک बैंक खाता 银行 账户',
  'internship praktikum stage practicas estagio staj практика стажировка стажування magang praktike تدريب كارآموزی انٹرنشپ इंटर्नशिप 实习',
].map((l) => l.split(' ').filter(Boolean))

export function fold(s: string): string {
  return s
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/ß/g, 'ss').replace(/ı/g, 'i')
    .replace(/[أإآٱ]/g, 'ا').replace(/[ىی]/g, 'ي').replace(/ة/g, 'ه').replace(/ک/g, 'ك')
}

// Arabic "the" at the start of a word is left out, so that السكن finds سكن.
const words = (s: string) => (s.match(/[\p{L}\p{N}]+/gu) ?? []).map((w) => (/^(ال|وال|بال|لل)[\u0600-\u06ff]{3,}/.test(w) ? w.replace(/^(وال|بال|ال|لل)/, '') : w))
// Pages for one country come after the general page, unless the country was typed.
const COUNTRY = /m[oa]ro[ck]|marru|magreb|марокк|المغرب|مغرب|مراكش|مراکش|मोरक्को|摩洛哥|egypt|egipt|egito|misir|mesir|египет|єгип|مصر|मिस्र|埃及|indi[ae]|inde\b|hindistan|инди|індії|الهند|هند|भारत|印度|pakistan|пакистан|باكستان|पाकिस्तान|巴基斯坦|bangladesh|бангладеш|بنغلاديش|بنجلاديش|बांग्लादेश|孟加拉|turk[iee]|turqu|турц|туреч|تركيا|تركيه|तुर्की|土耳其|tunis|тунис|туніс|تونس|algeri|algerie|argel|cezayir|aljazair|алжир|الجزائر|indones|индонез|індонез|اندونيسيا|इंडोनेशिया|印度尼西亚|印尼|\biran|иран|іран|ايران|ईरान|伊朗|nigeria|philippin|filipin|filipina|brasil|brazil|brezilya|ghana|kenya|cameroon|cameroun|vietnam|nepal|ital[iy]|china|senegal|непал|итал|італ|китай|نيبال|نپال|ايطاليا|الصين|چين|السنغال|नेपाल|चीन|इटली|尼泊尔|意大利|中国|塞内加尔|albani|shqip|ukrain|usa\b/
// Little words that say nothing about the topic.
const SMALL = new Set(('a an and the in of for to is my how what do i can with on at from ' +
  'der die das ein eine und in fur im ist mit wie ich auf zu ' + 'le la les un une des de du et en pour au aux dans comment est je mon ' +
  'el los las una y para como con mi del ' + 'o os as um uma e em no na do da por ' + 've ile bir icin nasil ' + 'и в на для как с по к ' + 'і у та як з до ' +
  'di ke dan yang untuk cara ' + 'ne per dhe te nje si ' + 'في من الي علي و كيف ما هو ' + 'در به از و براي ' + 'germany deutschland allemagne alemania alemanha almanya almanyada германия германии германию німеччина німеччині jerman gjermani المانيا مانيا آلمان جرمني').split(/\s+/).map(fold))

const hasCjk = (s: string) => /[\u3400-\u9fff]/.test(s)

type Ready = { e: SearchEntry; t: string; tw: string[]; l: boolean; c: string; d: string }
const ready = new WeakMap<SearchEntry[], Ready[]>()
function prepare(index: SearchEntry[]): Ready[] {
  let r = ready.get(index)
  if (!r) {
    r = index.map((e) => {
      const t = fold(e.t)
      return { e, t, tw: words(t), l: COUNTRY.test(t), c: fold(e.c ?? ''), d: fold(e.d ?? '') }
    })
    ready.set(index, r)
  }
  return r
}

// How well one word fits one entry: whole word in the title, start of a word, inside a word, topic, description.
function fit(x: Ready, w: string): number {
  if (hasCjk(w)) return x.t.includes(w) ? 10 : x.c.includes(w) ? 4 : x.d.includes(w) ? 2 : 0
  if (x.tw.includes(w)) return 10
  if (w.length >= 3 && x.tw.some((v) => v.startsWith(w) || (v.length >= 5 && w.startsWith(v)))) return 7
  if (w.length >= 5 && x.t.includes(w)) return 5
  if (w.length >= 2 && x.c.includes(w)) return 4
  if (w.length >= 3 && x.d.includes(w)) return 2
  return 0
}

/** `exact` is false when no entry has all the words and the list shows the closest ones. */
export function searchSite(index: SearchEntry[], query: string): { hits: SearchEntry[]; exact: boolean } {
  const q = fold(query).trim()
  const all = words(q)
  if (!all.length) return { hits: [], exact: true }
  let terms = all.filter((w) => !SMALL.has(w))
  if (!terms.length) terms = all
  const groups = terms.map((w) => ({
    w,
    same: SAME.filter((g) => g.some((s) => s === w || (w.length >= 4 && s.length >= 4 && (s.startsWith(w) || w.startsWith(s))))).flat().filter((s) => s !== w && (s.length >= 4 || hasCjk(s))),
  }))
  const local = COUNTRY.test(q)
  const scored = prepare(index).map((x) => {
    let score = 0
    let found = 0
    for (const g of groups) {
      let best = fit(x, g.w)
      if (best < 10) for (const s of g.same) best = Math.max(best, fit(x, s) * 0.7)
      if (best) found++
      score += best
    }
    if (terms.length > 1 && x.t.includes(q)) score += 8
    // Tools and topic pages answer faster than an article with the same words.
    if (score && x.e.k === 'tool') score += 3
    if (score && x.e.k === 'page') score += 4
    if (score && x.l && !local) score -= 3
    return { e: x.e, score, found }
  })
  const by = (a: { score: number }, b: { score: number }) => b.score - a.score
  const full = scored.filter((s) => s.found === groups.length).sort(by)
  if (full.length) return { hits: full.map((s) => s.e), exact: true }
  const near = scored.filter((s) => s.found > 0 && s.score >= 4).sort((a, b) => b.found - a.found || by(a, b)).slice(0, 12)
  return { hits: near.map((s) => s.e), exact: false }
}
