import {shuffle,choiceOptions} from '../../../src/shared/practice_round.js';
import {words} from './vocabulary.js';
const norm=s=>s.normalize('NFKC').trim().toLowerCase().replace(/[‘’]/g,"'").replace(/[.!?]+$/,'').replace(/\s+/g,' ');
function written(prompt,answer,instruction,hint='',extra=[]){
 const answers=[answer,...extra].map(norm);
 return {type:'text',prompt,answer,instruction,hint,promptLang:'en',answerLang:'en',accept:value=>answers.includes(norm(value))};
}
const futureRows=[
['Tom ___ his grandma tomorrow. (visit)','will visit',"'ll visit"],
['We ___ at home tonight. (stay)','will stay',"'ll stay"],
['I think it ___ tomorrow. (rain)','will rain',"'ll rain"],
['The children ___ the game. (enjoy)','will enjoy',"'ll enjoy"],
['She ___ you after school. (phone)','will phone',"'ll phone"],
['I ___ you with your bag. (help)','will help',"'ll help"],
['They ___ here next week. (be)','will be',"'ll be"],
['You ___ a towel. (need)','will need',"'ll need"],
['He ___ his camera. (not / forget)',"will not forget","won't forget"],
['We ___ late. (not / be)',"will not be","won't be"],
['It ___ cold tomorrow. (not / be)',"will not be","won't be"],
['I ___ in the lake. (not / swim)',"will not swim","won't swim"],
['She ___ her tent. (not / bring)',"will not bring","won't bring"],
['They ___ the deer. (not / feed)',"will not feed","won't feed"],
['Make a question: you / help me tomorrow','Will you help me tomorrow?'],
['Make a question: they / come with us','Will they come with us?'],
['Make a question: he / need a map','Will he need a map?'],
['Make a question: she / visit the farm','Will she visit the farm?'],
['Make a question: it / be sunny tomorrow','Will it be sunny tomorrow?'],
['Make a question: we / see a fox','Will we see a fox?'],
['Answer with a short answer: Will Tom come? (yes)','Yes, he will.'],
['Answer with a short answer: Will the girls swim? (no)',"No, they won't.","No, they will not."],
['Answer with a short answer: Will Anna help? (yes)','Yes, she will.'],
['Answer with a short answer: Will it rain? (no)',"No, it won't.","No, it will not."]
];
const possessiveRows=[
['This is my towel. The towel is ___.','mine'],
['This is your tent. The tent is ___.','yours'],
['This is his torch. The torch is ___.','his'],
['This is her map. The map is ___.','hers'],
['This is our raft. The raft is ___.','ours'],
['These are their boots. The boots are ___.','theirs'],
['This camera belongs to me. It is ___.','mine'],
['This postcard belongs to you. It is ___.','yours'],
['This hat belongs to Ben. It is ___.','his'],
['This penknife belongs to Emma. It is ___.','hers'],
['These bags belong to us. They are ___.','ours'],
['These gloves belong to the children. They are ___.','theirs'],
['I have my book. You have ___.','yours'],
['Sam has his towel. Mia has ___.','hers'],
['We have our tent. They have ___.','theirs'],
['They have their map. We have ___.','ours'],
['You have your camera. I have ___.','mine'],
['Lucy has her torch. Jack has ___.','his']
];
const gaps=[
['The water flows over the rocks and down into the river. We can see a ___.','waterfall','Wasserfall'],
['We need a ___ to find the way.','map','Landkarte'],
['Please put your rubbish in the bin. Don’t leave any ___.','litter','Abfall'],
['Take a ___: it will be dark in the cave.','torch','Taschenlampe'],
['We can cross the river by walking over the ___.','bridge','Brücke'],
['After swimming I dry myself with a ___.','towel','Handtuch'],
['We will sleep in a ___ at the campsite.','tent','Zelt'],
['A ___ is a large area with lots of trees.','forest','Wald'],
['The ___ has four legs and can jump. It often lives near water.','frog','Frosch'],
['The ___ is a bird you often see in towns.','pigeon','Taube'],
['When water freezes, it turns to ___.','ice','gefrorenes Wasser'],
['You can take an information ___ at the tourist office.','leaflet','Informationsblatt'],
['My phone battery is empty. I need to ___ it.','charge','aufladen'],
['The baby is asleep. Please ___ it while I am out.','look after','aufpassen auf'],
['We walked ___ to the lake.','along the path','den Weg entlang'],
['The ghost story was very ___.','scary','gruselig'],
['The ___ lived in a monastery.','monk','Mönch'],
['Please ___ the door before you come in.','knock at','anklopfen an'],
['I can hear someone speaking. Whose ___ is that?','voice','Stimme'],
['She jumped into the cold water to help the child. She was very ___.','brave','mutig'],
['Don’t go onto this land. It is ___.','private','privat'],
['The ___ carries people across the river in his boat.','ferryman','Fährmann'],
['I can’t come today, but I can come ___.','the next day','am nächsten Tag'],
['I feel very cold. I think I am ___.','ill','krank']
];
function translations(n){return shuffle(words).slice(0,n).map(w=>({...written(w.de,w.en,'Übersetze ins Englische.','',w.en==='swimming costume'?['swimsuit']:[]),promptLang:'de'}));}
function cloze(n){return shuffle(gaps).slice(0,n).map(([p,a,h])=>written(p,a,'Schreibe nur die fehlende Vokabel.','Deutscher Hinweis: '+h));}
export function build(mode){
 if(mode==='future')return shuffle(futureRows).slice(0,12).map(([p,a,...alt])=>written(p,a,'Ergänze das Will-Future oder schreibe den geforderten Satz.','',alt));
 if(mode==='pronouns')return shuffle(possessiveRows).slice(0,12).map(([p,a])=>written(p,a,'Ergänze das passende Possessivpronomen: mine, yours, his, hers, ours oder theirs.'));
 if(mode==='write')return translations(16);
 if(mode==='cloze')return cloze(12);
 if(mode==='quiz')return shuffle([...translations(12),...cloze(8)]);
 throw Error('Unbekannte Übung');
}
