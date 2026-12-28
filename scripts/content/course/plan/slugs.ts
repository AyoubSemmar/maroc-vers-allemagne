// Writes the grammar page addresses of today, so that new lesson titles don't change them.
import fs from 'node:fs'
import { grammarTopics } from '../../../../lib/german-data/grammar-topics'
fs.writeFileSync('lib/german-data/grammar-slugs.json', JSON.stringify(Object.fromEntries(grammarTopics.map((t) => [t.lessonId, t.slug])), null, 1) + '\n')
console.log(grammarTopics.length)
