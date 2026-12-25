# Texts of the website: repairs per language

Folder: `scripts/content/texts-langfix/` (in the worktree). Your language is named in your prompt.

Write ONE file: `<loc>.json`, flat: `{ "dotted.key": "new text", … }`. Only keys that change. The texts of the site are in `messages/<loc>.json` and `messages/en.json` (nested; the numbers in a dotted key are array positions). Never edit the messages files.

What goes into your file:
1. **Every key of `en.json` in this folder**, translated from this new English. The old texts spoke only to Moroccans (Bac, Académie, maroc.diplo.de). Use the usual word for the school-leaving certificate that readers of your language understand (no French school words, except in fr and ar where "Baccalauréat (Bac)" / "البكالوريا" may stand in brackets beside a general word). Keep `{grade}`.
2. **Leftover English**: the keys for your language in `_leftover.json`. Translate those that are really English sentences or labels. Names, German terms and `tag` labels that are the same word in your language stay as they are (leave them out of your file).
3. **The mistakes for your language listed below**, everywhere they occur in `messages/<loc>.json` (search for them; list every changed key with its full new text).
4. **Example names**: `anschreiben.form.fullNamePh` and `profile.name.firstPlaceholder` get a usual name of your language (de: neutral, for example "Maria Costa").

Rules: write for a person, short and simple. Never change numbers, `{placeholders}`, `**bold**`, links or emoji. Keep length close to the old text (buttons and labels must stay short). German terms that people meet in Germany stay German.

Write the file with a script (Node or Python, UTF-8), then check: valid JSON, every key exists in messages/<loc>.json or in this folder's en.json, the same `{placeholders}` as in the English text. Keep your helper scripts in your own subfolder of the session scratchpad. No paid APIs, no commits, no other files. Report in under 80 words.

## Mistakes per language
- **tr**: "bir sorunum var" (WhatsApp) → "bir sorum var"; "Çalışın, öğrenin, yaşayın Almanya'da" → "Almanya'da çalışın, okuyun, yaşayın"; "Almanca öğren ücretsiz" → "Ücretsiz Almanca öğren"; "tuition" → "öğrenim ücreti" (semester fee = "dönem ücreti"); "güvenlik depozitou" → "depozito"; "hayatta kalabilir miyim" → "geçinebilir miyim"; "2027'da" → "2027'de", "2027'dan" → "2027'den".
- **fa**: every "۲۰۲۶"/2026 that means the current year → 2027 (compare with en.json; leave "last updated July 2026"); fixed €80 Schengen fee → `{visaFee}` where English has it; "مدرک … را می‌شناسد" → "به رسمیت می‌شناسد"; "سؤالات متکرر" → "سؤالات متداول"; "حاسبه" → "محاسبه‌گر"; "انتقال شما به آلمان" → "مهاجرت به آلمان"; "بیمه سلامت" → "بیمه درمانی".
- **ur**: "سطریں" for course levels → "درجے"; "صحت کی بیمہ" → "ہیلتھ انشورنس" (with correct grammar around it); "ہمیں … رہنمائی" → "ہم آپ کی رہنمائی کریں گے".
- **hi**: "मेरे पास … एक सवाल है" → "मेरा … एक सवाल है"; "जर्मनी में आपका कदम" → "जर्मनी जाने की आपकी तैयारी"; "ट्यूशन" → "ट्यूशन फ़ीस"; "संयोजन" for verb conjugation → "क्रिया-रूप" (tax-class combination 3/5 stays).
- **ru**: "стажёр" for a trainee → "ученик (Azubi)" (natural grammar); "живущего в {city}" → wording that needs no case, for example "город: {city}"; wrong plurals ("2 часов", "1 ошибка найдено"): add ICU forms one/few/many/other where the text uses `{…, plural, …}`, or a wording that needs no plural.
- **uk**: "Гостинність" as a trade → "Готельно-ресторанна справа"; "абітурієнти" for job, housing or Ausbildung applicants → "кандидати" (for university applicants it is right); ICU plurals as for Russian.
- **pt** (Brazil): "Hospitalidade" → "Hotelaria e gastronomia"; "treinamento vocacional" → "formação profissional"; "mensalidade" for the semester fee → "taxa semestral" (tuition itself = "mensalidade" is right); "depósito de segurança" → "caução"; "Marque a consulta" → "Agende o horário".
- **es**: "muy temprano" → "con mucha antelación"; use "tú" everywhere (no "usted"); keep "visa".
- **sq**: "Mikpritje" as a trade → "Hoteleri dhe gastronomi"; "praktikant" for a trainee → "nxënës (Azubi)", plural "nxënës"; internship ("Praktikum") stays "praktikë".
- **id**: "peserta magang"/"program magang" for Ausbildung → "peserta Ausbildung"/"program Ausbildung" (a compulsory internship in a study course stays "magang"); "uang sekolah (uang sekolah)" → once.
- **de**: "Interview-Vorbereitung" → "Vorbereitung aufs Vorstellungsgespräch" (in menus: "Vorstellungsgespräch üben"); the student visa guide (`visaGuide.*`) is mostly English: translate it completely, "Sie".
- **fr**: the home page (`landing.*`) mixes "tu" and "vous": use "vous" in all of `landing.*`.
- **ar**: Ausbildung is written four ways: "أوسبيلدونغ (Ausbildung)" at the first mention in a text, "التدريب المهني" as the general word instead of the Maghreb word "التكوين (المهني)"; "الباك" → "الثانوية العامة (البكالوريا)".
- **zh**: use 您 everywhere, not 你 (the greeting 你好 stays); `writingExercise.tryAnotherToday` is English.
