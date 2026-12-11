import {initPage} from '../../../src/shared/page.js';
import {mountPracticeRound} from '../../../src/shared/practice_round.js';
import {build} from './questions.js';
initPage();
const mode=document.body.dataset.mode;
mountPracticeRound({buildRound:()=>build(mode),submitMeta:{subject:'Englisch',grade:6,topic:'test-2',exercise:{future:'Test 2 · Will-Future',pronouns:'Test 2 · Possessive Pronouns',write:'Test 2 · Vocabulary schreiben',cloze:'Test 2 · Vocabulary Lückensätze',quiz:'Test 2 · Vocabulary Quiz 20'}[mode]}});
