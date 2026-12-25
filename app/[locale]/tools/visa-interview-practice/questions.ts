import type { L3 } from '@/lib/toolStrings'

export type Purpose = 'study' | 'ausbildung' | 'work'
export type Question = {
  /** Asked for these visas; none = for all. */
  only?: Purpose[]
  de: string
  q: L3
  why: L3
  good: L3
  avoid: L3
}

// Typical questions at German embassies and visa centres. They are not an
// official list: the officer chooses freely.
export const QUESTIONS: Question[] = [
  {
    de: 'Warum möchten Sie nach Deutschland?',
    q: { en: 'Why do you want to go to Germany?' },
    why: { en: 'The officer checks whether your story fits your papers.' },
    good: { en: 'One clear reason that names your university, employer or company and the start date.' },
    avoid: { en: 'General praise such as “Germany is a beautiful country”, or money as the only reason.' },
  },
  {
    de: 'Warum Deutschland und nicht Ihr Heimatland oder ein anderes Land?',
    q: { en: 'Why Germany and not your home country or another country?' },
    why: { en: 'You should show that you compared and decided on purpose.' },
    good: { en: 'One or two facts: this training or course does not exist at home, or your German is already good.' },
    avoid: { en: 'Bad words about your own country or about other embassies that refused you.' },
  },
  {
    de: 'Wo werden Sie wohnen?',
    q: { en: 'Where will you live?' },
    why: { en: 'The officer wants to see that the first weeks are planned.' },
    good: { en: 'The address or the plan for the first month: student hall, room from the employer, family, short-term rental.' },
    avoid: { en: '“I will see when I am there.”' },
  },
  {
    de: 'Wie finanzieren Sie Ihren Aufenthalt?',
    q: { en: 'How will you pay for your stay?' },
    why: { en: 'Without secured living costs there is no visa.' },
    good: { en: 'The source and the amount, exactly as in your documents: blocked account, salary, scholarship or formal obligation letter.' },
    avoid: { en: 'Amounts that differ from your papers, or money borrowed for a few days.' },
  },
  {
    de: 'Haben Sie Familie oder Freunde in Deutschland?',
    q: { en: 'Do you have family or friends in Germany?' },
    why: { en: 'A normal question. Relatives in Germany are not a reason for refusal.' },
    good: { en: 'The truth, short: who it is and in which city. The same as on your form.' },
    avoid: { en: 'Hiding a relative. The office can find out, and false statements can lead to refusal.' },
  },
  {
    de: 'Was machen Sie nach Ihrem Aufenthalt?',
    q: { en: 'What are your plans afterwards?' },
    why: { en: 'Your plan should make sense for your career.' },
    good: { en: 'A realistic next step: work in your field, in Germany or at home. It is legal to stay as a skilled worker after studies or an Ausbildung.' },
    avoid: { en: 'A story you do not believe yourself. Officers hear memorised sentences every day.' },
  },
  {
    only: ['study'],
    de: 'Was möchten Sie studieren und warum dieses Fach?',
    q: { en: 'What do you want to study, and why this subject?' },
    why: { en: 'The subject should follow from your school or first degree.' },
    good: { en: 'The exact name of the course, how it fits your last degree, and one or two modules you know.' },
    avoid: { en: 'Not knowing the name, length or language of your course.' },
  },
  {
    only: ['study'],
    de: 'Warum haben Sie diese Universität gewählt?',
    q: { en: 'Why did you choose this university?' },
    why: { en: 'Real students know their university. The question finds people who only want the visa.' },
    good: { en: 'A focus of the course, the city, the costs or a professor. Look at the website the day before.' },
    avoid: { en: '“An agent chose it for me.”' },
  },
  {
    only: ['study'],
    de: 'Wie sind Ihre Noten, und warum gibt es eine Lücke in Ihrem Lebenslauf?',
    q: { en: 'What were your grades, and why is there a gap in your CV?' },
    why: { en: 'The officer checks whether you can finish the degree.' },
    good: { en: 'Your average, and an honest reason for each gap: work, language course, illness, family.' },
    avoid: { en: 'Excuses, or a gap you notice for the first time in the interview.' },
  },
  {
    only: ['study'],
    de: 'Wie gut ist Ihr Deutsch oder Englisch?',
    q: { en: 'How good is your German or English?' },
    why: { en: 'The language has to fit the course.' },
    good: { en: 'Your certificate and date, and what you do now to improve. For a course in English, a few German sentences make a good impression.' },
    avoid: { en: 'Claiming a level you cannot show in the conversation.' },
  },
  {
    only: ['ausbildung'],
    de: 'Welche Ausbildung machen Sie, und was macht man in diesem Beruf?',
    q: { en: 'Which Ausbildung will you do, and what does one do in this profession?' },
    why: { en: 'This is the most important question for trainees, and it is usually asked in German.' },
    good: { en: 'The name of the profession in German, how long it takes, and three tasks from a normal day.' },
    avoid: { en: 'Only the word “Ausbildung”, or a different profession from the one in your contract.' },
  },
  {
    only: ['ausbildung'],
    de: 'Wie haben Sie den Ausbildungsplatz gefunden?',
    q: { en: 'How did you find the training place?' },
    why: { en: 'The officer wants to rule out bought or fake contracts.' },
    good: { en: 'The true way: job board, application, video interview, and the name of your contact person.' },
    avoid: { en: 'Not knowing the company, or saying you paid somebody for the contract.' },
  },
  {
    only: ['ausbildung'],
    de: 'Wie viel verdienen Sie in der Ausbildung?',
    q: { en: 'How much will you earn during the Ausbildung?' },
    why: { en: 'Your pay is your proof of living costs.' },
    good: { en: 'The gross pay in the first year from your contract, and what covers the gap if it is not enough.' },
    avoid: { en: 'Guessing. Read your contract again the evening before.' },
  },
  {
    only: ['ausbildung'],
    de: 'Warum möchten Sie noch eine Ausbildung machen, obwohl Sie schon studiert oder gearbeitet haben?',
    q: { en: 'Why an Ausbildung if you have already studied or worked?' },
    why: { en: 'A step that looks like a step back needs a reason.' },
    good: { en: 'What the Ausbildung gives you that your degree does not: practice, a recognised profession, a job afterwards.' },
    avoid: { en: '“It was the easiest visa.”' },
  },
  {
    only: ['work'],
    de: 'Was werden Sie in Ihrer neuen Stelle genau machen?',
    q: { en: 'What exactly will you do in your new job?' },
    why: { en: 'The job must match the contract and your qualification.' },
    good: { en: 'Job title, three main tasks, the place of work and the weekly hours, as in the contract.' },
    avoid: { en: 'A description that differs from the form your employer filled in.' },
  },
  {
    only: ['work'],
    de: 'Wie passt Ihre Ausbildung oder Ihr Studium zu dieser Stelle?',
    q: { en: 'How does your training or degree fit this job?' },
    why: { en: 'Skilled worker visas depend on your qualification.' },
    good: { en: 'Your qualification, the recognition letter or the Anabin entry, and the experience you will use.' },
    avoid: { en: 'Naming experience you cannot prove with a reference.' },
  },
  {
    only: ['work'],
    de: 'Wie viel werden Sie verdienen?',
    q: { en: 'How much will you earn?' },
    why: { en: 'For the Blue Card there is a minimum salary. For other permits the pay must be usual for the job.' },
    good: { en: 'The gross amount per month and per year from your contract.' },
    avoid: { en: 'Mixing up gross and net.' },
  },
]
