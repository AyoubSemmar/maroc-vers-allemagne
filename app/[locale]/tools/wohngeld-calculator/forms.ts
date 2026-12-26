// Official Wohngeld pages of the 16 states: [state, information page, online application, PDF application].
// Opened December 2026, except Saarland (its site blocks automated access).
export const FORMS: [string, string | null, string | null, string | null][] = [
  ['Baden-Württemberg', 'https://mlw.baden-wuerttemberg.de/de/bauen-wohnen/wohnungsbau/wohngeld', 'https://www.service-bw.de/zufi/leistungen/96', 'https://sbwmedia.landbw.de/documents/komm.one/liferay/Antrag%20auf%20Mietzuschuss%20barrierefrei.pdf'],
  ['Bayern', 'https://bauministerium.bayern.de/wohnen/wohnraum_nutzen/wohngeld/', 'https://www.bayernportal.de/dokumente/onlineservice/41887779239', 'https://www.stmb.bayern.de/assets/stmi/wohnen/wohngeld/35_mz_antrag_bildschirm.pdf'],
  ['Berlin', 'https://www.berlin.de/sen/stadt/service/formularcenter/bereich-wohnen/', 'https://liste-antraege.bda.service.berlin.de/intelliform/forms/default/bda/mietzuschuss/index', 'https://www.berlin.de/sen/stadt/_assets/service/formular-center/bereich-wohnen/bauwohnwog1-1.pdf'],
  ['Brandenburg', 'https://mil.brandenburg.de/mil/de/themen/wohnen/wohn-und-mietrecht/wohngeld/', 'https://afm.brandenburg.de/intelliform/forms/mil/wohngeld/mietzuschuss/index', 'https://mil.brandenburg.de/sixcms/media.php/9/Mietzuschuss_nach_WoGG_BUND.pdf'],
  ['Bremen', 'https://www.service.bremen.de/dienstleistungen/wohngeld-erstmalig-oder-neu-beantragen-10796', 'https://serviceportal.gemeinsamonline.de/Onlinedienste/Service/Entry/WOGEMIZUEA', 'https://bau.bremen.de/sixcms/media.php/13/Antrag%20auf%20Mietzuschuss.pdf'],
  ['Hamburg', 'https://www.hamburg.de/politik-und-verwaltung/behoerden/behoerde-fuer-stadtentwicklung-und-wohnen/themen/wohnen/wohnfoerderung/wohngeld/auf-einen-blick-189990', 'https://www.hamburg.de/politik-und-verwaltung/behoerden/behoerde-fuer-stadtentwicklung-und-wohnen/themen/wohnen/wohnfoerderung/wohngeld/online-antrag-190002', 'https://dokumente.hamburg.de/resource/blob/466462/293f758e969d4d6ba1b20c2f0c807d68/dl-wohngeldantrag-fuer-den-mietzuschuss-data.pdf'],
  ['Hessen', 'https://wirtschaft.hessen.de/wohnen-bauen/bezahlbarer-wohnraum-in-hessen/wohngeld', 'https://serviceportal.gemeinsamonline.de/Onlinedienste/Service/List?id=3', null],
  ['Mecklenburg-Vorpommern', 'https://www.mv-serviceportal.de/leistung/109769681', 'https://www.mv-serviceportal.de/leistung/109769681', null],
  ['Niedersachsen', 'https://www.mw.niedersachsen.de/startseite/themen/bauen_wohnen/wohngeld/wohngeld-217036.html', null, null],
  ['Nordrhein-Westfalen', 'https://www.mhkbd.nrw/themenportal/wohngeld', 'https://www.wohngeldrechner.nrw.de', 'https://www.mhkbd.nrw/system/files/media/document/file/mietzuschuss-nach-dem-wohngeldgesetz-bund-bf-v2.3.pdf'],
  ['Rheinland-Pfalz', null, null, 'https://fm.rlp.de/fileadmin/04/Service/Vordrucke/Antrag_auf_Mietzuschuss.pdf'],
  ['Saarland', 'https://www.saarland.de/mibs/DE/portale/bauenundwohnen/informationen/wohnungsbaufoerderung/wohngeld', null, null],
  ['Sachsen', 'https://www.bauen-wohnen.sachsen.de/wohngeld-5990.html', 'https://amt24.sachsen.de/zufi/leistungen/6000071', 'https://fs.egov.sachsen.de/formserv/findform?shortname=SMI_Wohngeld_MZ_LZ&formtecid=2&areashortname=14262000_Wohngeld'],
  ['Sachsen-Anhalt', 'https://mid.sachsen-anhalt.de/bauen-und-wohnen/wohnen/page/wohngeld', null, 'https://mid.sachsen-anhalt.de/api/media/251001.pdf?collection=document'],
  ['Schleswig-Holstein', 'https://www.schleswig-holstein.de/DE/landesregierung/themen/planen-bauen-wohnen/wohnen/Privatpersonen/wohngeld', null, null],
  ['Thüringen', 'https://thformular.thueringen.de/buerger/?r=Wohngeld', null, 'https://thformular.thueringen.de/thueform/cfs/eject/pdf/4366.pdf?MANDANTID=18&FORMUID=WOHNG-113-DE-FL'],
]
