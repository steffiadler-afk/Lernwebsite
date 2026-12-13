import {initPage} from '../../../src/shared/page.js';
import {mountPracticeRound} from '../../../src/shared/practice_round.js';
import {build} from './questions.js';
import {requireTest2Student} from './identity.js';
if(requireTest2Student()){
initPage();
const mode=document.body.dataset.mode;
mountPracticeRound({immediateFeedback:mode==='future'||mode==='pronouns',showAllSolutions:(['write','cloze','quiz'].includes(mode)||mode.startsWith('mixed-')),buildRound:()=>build(mode),submitMeta:{subject:'Englisch',grade:6,topic:'test-2',exercise:{future:'Test 2 · Will-Future',pronouns:'Test 2 · Possessive Pronouns',write:'Test 2 · Vocabulary schreiben',cloze:'Test 2 · Vocabulary Lückensätze',quiz:'Test 2 · Vocabulary Quiz 20','mixed-a':'Test 2 · Gemischt A · 24 Punkte','mixed-b':'Test 2 · Gemischt B · 24 Punkte','mixed-c':'Test 2 · Gemischt C · 24 Punkte'}[mode]}});

}
