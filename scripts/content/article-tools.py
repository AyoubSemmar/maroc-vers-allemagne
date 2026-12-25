# Which tool fits which article? Writes lib/articleTools.json {article id: tool}.
#   python -X utf8 scripts/content/article-tools.py <folder with cats.json> <folder live-en>
# Rules look at the English title, first match wins; articles that are not in the
# file fall back to their category (components/articles/RelevantToolCta.tsx).
import json,re,sys,collections
arts=json.load(open(sys.argv[1]+'/cats.json',encoding='utf-8'))
R=[
 (r'^(Nursing|Logistics|Cooking & Hospitality) Ausbildung|Ausbildung (Germany )?2027: (Pay|Training|Salary|Hairdresser|Construction|Medical Assistant|Dental Assistant|Licence, Pay)|Duales Studium vs|School-Based vs Dual','ausbSalary'),
 (r'Chancenkarte.*(EU Citizens)','eligibilityChecker'),(r'Chancenkarte|Opportunity Card|Job Seeker Visa','chancenkarte'),
 (r'Relocating.*Family|Relocation Budget|USA vs Germany|Retiring|as a Couple','livingCost'),
 (r'Blue Card Permanent|Niederlassungserlaubnis|Citizenship|Einbürgerung|Daueraufenthalt|Spouse.*Citizen','residenceDates'),
 (r'& Blue Card|Pay, Blue Card','blueCard'),(r'EU Blue Card|Skilled Worker Visa|Work Visa from|Skilled Immigration|Visa Sponsorship|Highest-Paying|Student Visa to Work|Post-Study|Job-Seeker Permit After|In-Demand Jobs','blueCard'),
 (r'Refused|Rejected|Visa Appointment|Embassy|iDATA|TLScontact','visaInterview'),
 (r'Student Visa|Blocked Account|Sperrkonto','sperrkonto'),
 (r'Salary per Month|Azubi Housing|BAB 2027|Ausbildung Over|Elterngeld During|Trainee Payslip','ausbSalary'),
 (r'Übernahme|After Ausbildung in|Switch Jobs After','residenceDates'),
 (r'Lohnabrechnung Ausbildung|Steuerklasse Ausbildung|Social Security Contributions','ausbSalary'),
 (r'Steuererklärung|Tax Refund|ELSTER|Werbungskosten|Tax Return|Tax Deadlines|Tax Filing|Beginner.s Guide for Newcomers|Double Taxation|Freistellung|Side Income','taxRefund'),
 (r'Interview','interviewPrep'),
 (r'Lebenslauf|CV |Bewerbung|Bewerbungsfoto|LinkedIn|Europass|Work References|Arbeitszeugnis|Job Search Sites|Applying (in|by)|Job from Abroad|Find a Job|Agentur für|Personalvermittlung|Rejection Letters|Without German|Without a Degree|Professional Network|Get a Job','cv'),
 (r'Anschreiben','anschreiben'),(r'Motivationsschreiben','anschreiben'),
 (r'Salary|Brutto|Payslip|Minijob|Werkstudent|Tax Class|Steuerklasse|Church Tax|Part-Time (Jobs|Work)|Overtime & Breaks|Farm Work|Employer on|Pay by Sector','bruttoNetto'),
 (r'Quit Ausbildung|Kündigung|Lost Job|Phone Contract|Electricity|Moving Out|Tenant Rights|Residence Permit 2027|Aufenthaltstitel|Ausländerbehörde|Fiktionsbescheinigung|Wohnungsgeber|Kaution|Notice Periods|Arbeitslosengeld|Switch German Health|Insurance Claim|Leaving Germany|Mietvertrag|Nebenkosten|Rundfunk|Post and Pack|Mobbing|Discrimination|Workers. Rights|Rechtsschutz|Dismiss|Rufnummer','germanLetters'),
 (r'Grade System|GPA','gradeConverter'),(r'Anabin|Anerkennung|Recogni|Approbation|Zeugnisbewertung|ZAB|Fachsprachprüfung','anerkennung'),
 (r'Goethe|telc|DTZ|German Level|B1 or B2|Learn German|Integrationskurs|Learning German|TestDaF|German Exam|German for Nurses|Studienkolleg','learnGerman'),
 (r'IELTS|University|Universities|Bachelor|Master.s|PhD|English-Taught|uni-assist|Study Medicine|Study in Germany for Free|DAAD|Scholarship','gradeConverter'),
 (r'Health Insurance|Krankenka|Krankenversich|Familienversicherung|GKV|PKV|Hausarzt|Dental|Therapist|Notaufnahme|Doctor|Kinderarzt|Hospital|Pflegeversicherung|Aging Reserve|Pharmac|116117|KSK','healthInsurance'),
 (r'Driving Lic|Driving Theory|Driving Permit|Foreign Licence|Car in Germany|Owning a Car|Used Car|Car Insurance|Berufskraftfahrer','license'),
 (r'Furnished|WG-Gesucht|Rental Scams|Apartment|Student Housing|Without a Permanent|Mietschulden','furnishedHousing'),
 (r'Cost of|Cheapest|Rent Prices|Living in|Budget|Wohngeld|WBS|Save Money|Student Life|Muslim-Friendly|German States','livingCost'),
 (r'Spouse Visa|Family Reunification|Parents to Germany|Your Children|Visa|Documents|Apostille|Attestation|APS|Translations|Führungszeugnis|Marriage|Birth Certificate|Consulate|Anmeldung|Bürgeramt|Westbalkan|Au Pair|Working Holiday|Moving to Germany Timeline|First Week|First 30 Days|Passport','documentChecklist'),
 (r'Eligible|Moving to Germany from|Dual Citizenship','eligibilityChecker'),
]
BY_ID={214:'eligibilityChecker',242:'germanLetters',159:'blueCard',155:'blueCard',142:'blueCard',150:'residenceDates',194:'blueCard',209:'eligibilityChecker',593:'learnGerman',599:'learnGerman',385:'livingCost',
 14:'livingCost',61:'livingCost',606:'livingCost',522:'livingCost',57:'furnishedHousing',62:'bruttoNetto',35:'bruttoNetto',420:'visaInterview',432:'visaInterview',431:'visaInterview',417:'documentChecklist',12:'livingCost',
 555:'healthInsurance',85:'healthInsurance',255:'healthInsurance',377:'healthInsurance',549:'healthInsurance',163:'bruttoNetto',248:'documentChecklist',419:'documentChecklist',457:'bruttoNetto',454:'bruttoNetto',607:'documentChecklist',608:'livingCost',
 353:'livingCost',355:'livingCost',357:'livingCost',362:'livingCost',379:'livingCost',127:'livingCost',130:'livingCost',92:'documentChecklist',560:'bruttoNetto',98:'taxRefund',504:'documentChecklist',507:'ausbSalary',68:'ausbSalary',58:'livingCost',
 44:'bruttoNetto',139:'bruttoNetto',416:'bruttoNetto',426:'bruttoNetto',544:'bruttoNetto',545:'bruttoNetto',553:'bruttoNetto',181:'bruttoNetto',188:'interviewPrep',180:'cv',484:'ausbSalary',5:'ausbSalary',409:'ausbSalary',499:'ausbSalary',
 6:'cv',9:'cv',479:'documentChecklist',480:'learnGerman',507:'cv',37:'livingCost',173:'livingCost',368:'livingCost',495:'ausbSalary',490:'ausbSalary'}
out={};fall=collections.Counter();miss=[]
for a in arts:
    try: t=json.load(open(f"{sys.argv[2]}/{a['id']}.json",encoding='utf-8')).get('title')
    except FileNotFoundError: continue
    if not t: continue
    k=BY_ID.get(a['id']) or next((x for p,x in R if re.search(p,t)),None)
    if k: out[a['id']]=k
    else: fall[a['category']]+=1; miss.append(f"{a['id']} {a['category']}: {t[:52]}")
if a: json.dump({str(k):v for k,v in sorted(out.items())},open('lib/articleTools.json','w',encoding='utf-8',newline='\n'),indent=0); 
c=collections.Counter(out.values()); print(len(out),dict(c)); print('category decides',dict(fall))
if '-v' in sys.argv: print('\n'.join(miss))
if '-t' in sys.argv:
    T={a['id']:json.load(open(f"{sys.argv[2]}/{a['id']}.json",encoding='utf-8'))['title'] for a in arts if a['id'] in out}
    g=collections.defaultdict(list)
    for i,k in out.items(): g[k].append(T[i][:38])
    for k,v in g.items(): print('##',k,'; '.join(v))
