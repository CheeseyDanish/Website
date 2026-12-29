(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=[{id:`shout`,name:`Shout`,cost:0,cool:9,key:`1`,text:`Dwarfs in the circle run home, and nobody digs there for a while. If there are monsters about, your fighters come instead.`},{id:`sign`,name:`Line`,cost:5,cool:0,key:`2`,text:`Press and drag. The three nearest dwarfs come and dig along the line, whatever is behind it.`},{id:`plug`,name:`Plug`,cost:6,cool:0,key:`3`,paint:!0,text:`Iron on rock, so nobody can dig it. Planks in a tunnel, to stop water and monsters. Press a cave to close all of it, or press a plug to take it away.`},{id:`bomb`,name:`Dynamite`,cost:60,cool:0,key:`4`,text:`Clears 9 squares. Goes off after 3 seconds and leaves a hole without a bottom. Water, lava and monsters go in and never come back. Dwarfs walk around it, and a plug fills it in. The mountain hates it.`},{id:`guard`,name:`Fighter`,cost:60,cool:0,key:`5`,text:`Joins the crew for good. Fighters walk their rounds near the drill and near your outposts, and go after whatever comes close. Press an outpost to hire one for it.`}],t=[{id:`stick`,name:`One stick`,cost:25,cool:0,key:`4`,under:`bomb`,text:`Clears 1 square. Goes off after 3 seconds and leaves a small hole without a bottom.`},{id:`charge`,name:`Planted charge`,cost:50,cool:0,key:`4`,under:`bomb`,text:`A dwarf plants it and runs. It goes off when a monster comes close, or 3 seconds after you press it. Plant it in the rock beside a lake or lava and let that do the work.`},{id:`gate`,name:`Floodgate`,cost:45,cool:0,key:`4`,under:`bomb`,text:`A dwarf builds an iron gate in a tunnel, or in the rock beside a lake or lava. Press it to open and shut it.`},{id:`trap`,name:`Pitfall`,cost:30,cool:0,key:`4`,under:`bomb`,text:`A dwarf digs a hole and puts boards on it. Dwarfs step around the weak board. Monsters do not. Water and lava run into it for ever.`}],n=[`stick`,`bomb`,`charge`,`gate`,`trap`],r=[{id:`post`,name:`Outpost`,cost:60,cool:0,key:`5`,under:`guard`,text:`A dwarf builds it in a tunnel, or in the rock beside one. Two fighters move in, walk their rounds there and heal there.`},{id:`cannon`,name:`Cannon outpost`,cost:150,cool:0,key:`5`,under:`guard`,text:`It shoots at every monster it can see, and it fires dwarfs: press it, then the tunnel they should land in. Rock in between is no problem. On an outpost you have it costs 60 less.`}],i=[`guard`,`post`,`cannon`],a=e=>e&&[n,i].find(t=>t.includes(e))||null,o={hp:45,gunHp:60,round:8,watch:13,more:30,gunMore:50,off:60,hit:7,splash:3.5,near:1.6,gap:2.6,range:11,throw:15,land:5},s={round:9,watch:16},c=[`Fort Beer`,`Post Haste`,`Fort Knocks`,`Camp Soggy`,`Mount Doomed`,`The Last Snack`,`Fort Nightly`,`Beard Point`,`Castle Tiny`,`Camp Regret`,`Fort Unate`,`The Nope`,`Watch Your Step`,`Stone's Throw`,`Fort Sausage`,`The Second Pub`],l=Object.fromEntries([...e,...t,...r].map(e=>[e.id,e])),u={canary:{name:`Canary`,text:`Never digs into a bad cave, unless your line says so. Bad air does nothing.`},lamp:{name:`Lamp helmet`,text:`Digs half again as fast.`},duck:{name:`Rubber duck`,text:`Cannot drown.`},bucket:{name:`Iron bucket`,text:`Walks away from the first thing that should have been the last.`},horns:{name:`Horned helmet`,text:`Is a fighter now, and a good one.`},crown:{name:`Paper crown`,text:`Ore pays double, because royalty said so.`},cook:{name:`Cook's hat`,text:`One more dwarf joins on every floor, for the soup.`}},d=(e,t,n,r)=>({id:e,name:u[e].name,cost:t,most:n,from:r,text:`One dwarf wears it. ${u[e].text}`}),f=[d(`canary`,150,2,1),d(`lamp`,170,3,0),d(`duck`,90,2,0),d(`bucket`,160,3,1),d(`horns`,200,2,2),d(`crown`,220,1,1),d(`cook`,200,1,0),{id:`beer`,name:`A crate of beer`,cost:160,most:9,from:0,text:`Attracts two more Dwarves to join the crew.`},{id:`picks`,name:`Better picks`,cost:180,most:4,from:0,text:`Everyone digs 20% faster.`},{id:`sense`,name:`Common sense`,cost:170,most:3,from:1,text:`One dwarf in five notices danger and stops, unless your line says so. Each level, one more in five.`},{id:`lungs`,name:`Big lungs`,cost:110,most:3,from:0,text:`Your shout reaches further and is ready sooner.`},{id:`arms`,name:`Good axes`,cost:170,most:4,from:3,text:`Fighters hit harder and last longer.`},{id:`breath`,name:`Practice in the bath`,cost:100,most:2,from:1,text:`Everyone can hold their breath twice as long, in water and in bad air.`},{id:`powder`,name:`Cheap powder`,cost:130,most:2,from:2,text:`Dynamite costs 20 less and makes a bigger hole. One stick costs 8 less.`},{id:`mason`,name:`A mason`,cost:190,most:1,from:2,text:`Plugs in tunnels are stone now. Lava cannot burn them, and resilient against attacks.`},{id:`map`,name:`An old map`,cost:140,most:1,from:1,text:`You see every cave from the start, and what is in it.`},{id:`cover`,name:`Life insurance`,cost:90,most:1,from:1,text:`100 gold for every dwarf you lose.`},{id:`bell`,name:`A bigger bell`,cost:120,most:2,from:1,text:`The drill waits 12 seconds longer.`},{id:`nose`,name:`Lucky pick`,cost:200,most:2,from:1,text:`Rocks have a chance to drop double ore.`},{id:`nerves`,name:`Humming`,cost:150,most:2,from:2,text:`Calms the mountain making it become cross 25% slower.`},{id:`lift`,name:`Drill repairs`,cost:100,most:9,from:1,text:`The drill gains 60 hp and 20 max hp.`},{id:`purse`,name:`Somebody's purse`,cost:0,most:9,from:0,text:`Full of gold.`}],p=Object.fromEntries(f.map(e=>[e.id,e])),m=e=>e in u,h={picks:0,sense:0,lungs:0,arms:0,breath:0,powder:0,mason:0,map:0,cover:0,bell:0,nose:0,nerves:0},g={goblin:{name:`Goblin`,hp:7,hit:1.6,gap:.8,speed:1.9,gold:5,size:1},spider:{name:`Spider`,hp:4,hit:1.1,gap:.6,speed:3,gold:4,size:.9},bones:{name:`Skeleton`,hp:9,hit:2.4,gap:1.2,speed:1.15,gold:7,size:1.05},sapper:{name:`Goblin digger`,hp:20,hit:3,gap:1,speed:1.3,gold:20,size:1.25},dragon:{name:`The dragon`,hp:230,hit:5,gap:1.3,speed:1,gold:900,size:3.4},kobold:{name:`Kobold`,hp:4,hit:0,gap:1,speed:2.9,gold:4,size:.8}},_={fire:{name:`Fire dragon`,hp:1,speed:1,text:`Breathes fire down whole tunnels. Hates water.`},water:{name:`Water dragon`,hp:.95,speed:1.1,text:`Spits a flood and washes everybody away. Gets better in water. Hates lava.`},earth:{name:`Earth dragon`,hp:1.25,speed:.8,text:`Digs through rock and stomps. Dynamite and deep holes hurt it twice as much.`}},v={hp:.42,gold:350},y={plain:{name:``,text:`Diggy Diggy Hole.`,share:53},greedy:{name:`Greedy`,text:`Smells gold from far away and goes straight for it.`,share:12},stubborn:{name:`Stubborn`,text:`Sometimes goes the other way on purpose. Does not leave because of a bell.`,share:6},strong:{name:`Strong`,text:`Digs much faster.`,share:10},quick:{name:`Quick`,text:`Runs faster than the others.`,share:10},careful:{name:`Careful`,text:`Stops when the rock feels wrong, unless your line says so.`,share:9}},b={wet:{text:`It is cold and wet.`,may:`A lake, a frost cave, or an old puddle.`,look:`lake`,sound:`lake`},warm:{text:`It is warm.`,may:`Lava, a dragon on its gold, or just a warm spot.`,look:`lava`,sound:`lava`},smell:{text:`It smells funny.`,may:`Bad air, or dwarfs growing mushrooms.`,look:`gas`,sound:`gas`},noise:{text:`Something is moving in there.`,may:`Goblins, spiders, the dead, or a lost patrol.`,look:`goblins`,sound:`goblins`},shine:{text:`It glitters.`,may:`Treasure, or crystals with a loose ceiling.`,look:`vault`,sound:`vault`},snore:{text:`It is snoring.`,may:`You know who that is.`,look:`lair`,sound:`lair`}},x={lake:{name:`Underground lake`,danger:!0,feel:`wet`,what:`a lake`,rock:`It is wet.`,names:[`Old Soggy`,`Grandma's Bath`,`The Big Drink`,`Wet Pocket`,`Lake Regret`,`The Plughole`,`Cold Soup`,`Drippy Deep`,`Frog's Rest`,`The Puddle of Doom`]},lava:{name:`Lava chamber`,danger:!0,feel:`warm`,what:`lava`,rock:`It is warm.`,names:[`The Hot Tub`,`Red Belly`,`Dragon's Soup`,`The Oven`,`Toe Burner`,`Mount Ouch`,`The Frying Pan`,`Angry Porridge`]},gas:{name:`Gas pocket`,danger:!0,feel:`smell`,what:`bad air`,rock:`It stinks like rotten eggs!`,names:[`The Big Sniff`,`Uncle's Breath`,`Egg Hollow`,`The Whiff`,`Stinkhole`,`Cabbage Cave`]},goblins:{name:`Goblin den`,danger:!0,feel:`noise`,what:`a goblin den`,rock:`Somebody has scratched rude words into it.`,names:[`Snagtooth's`,`The Rude Village`,`Goon Cave`,`Biter's Den`,`The Loud Neighbours`,`Goblin Town`]},spiders:{name:`Spider nest`,danger:!0,feel:`noise`,what:`a spider nest`,rock:`There are threads on it.`,names:[`The Sticky Room`,`Eight Legs Inn`,`Mother's Web`,`Arachnid Nursery`,`Silk Street`]},crypt:{name:`Old crypt`,danger:!0,feel:`noise`,what:`an old crypt`,rock:`Somebody has built a wall behind it.`,names:[`Ancient Crypt`,`Antediluvian Hall`,`Uncle Bjorn's Tomb`,`The Long Nap`,`Enchanted Tomb`]},vault:{name:`Lost treasure`,danger:!1,feel:`shine`,what:`treasure`,rock:`It glitters.`,names:[`Someone's Savings`,`The Shiny Room`,`Forgotten Chest`,`Lucky Hollow`,`Lucky Break`]},mushrooms:{name:`Mushroom cave`,danger:!1,feel:`smell`,what:`mushrooms`,rock:`Little mushrooms grow on it.`,names:[`The Snack Bar`,`Soft Garden`,`Glowcap Grove`,`The Brewer's Dream`]},lost:{name:`Lost patrol`,danger:!1,feel:`noise`,what:`a lost patrol`,rock:`Somebody behind it is singing.`,names:[`Camp Any Day Now`,`The Missing Shift`,`Still Waiting`,`Turned Left Once`]},hoard:{name:`Dragon's hoard`,danger:!0,feel:`snore`,what:`a sleeping dragon`,rock:`It is snoring.`,names:[`The Hoard`]},crystal:{name:`Crystal cave`,danger:!0,feel:`shine`,what:`a crystal cave`,rock:`It hums a little.`,names:[`The Chandelier`,`Mind Your Head`,`The Good Cutlery`,`Glass Jaw`,`The Jewellery Box`,`Sparkle Drop`]},frost:{name:`Frost cave`,danger:!0,feel:`wet`,what:`a frost cave`,rock:`It is freezing.`,names:[`The Larder`,`Beardfreeze`,`Grandpa's Feet`,`The Long Sneeze`,`Cold Shoulder`]},lair:{name:`Dragon's lair`,danger:!0,feel:`warm`,what:`a dragon's lair`,rock:`It is breathing.`,names:[`Do Not Wake`,`The Loud Sleeper`,`Scales and Savings`,`Somebody's Nest Egg`,`The Nursery`]},empty:{name:`Empty cave`,danger:!1,feel:`shine`,what:`nothing at all`,rock:`It sounds hollow.`,names:[`Nobody Home`,`The Big Nothing`,`Echo Hall`,`Room for Rent`,`All That Fuss`,`Hello Hello`,`The Waste of Time`,`Just a Hole`]}},S={water:[`drowned`,`could not swim`,`forgot how to swim`,`found out how deep it was`],lava:[`fell in the lava`,`slipped in the lava`,`thought it was a bathtub`,`melted`],gas:[`breathed their last stinky breath`,`asphyxiated`],fire:[`went up in smoke`,`became overcooked`],blast:[`ended the streak of 0 days without a workplace accident`,`was in the blastzone`,`went out with a bang`],goblin:[`was slapped by goblins`,`lost a fight with a goblin`],spider:[`was wrapped up by spiders`,`met the wrong queen`],bones:[`was sent to the shadowrealm`,`met their end valiantly against a skeleton`],sapper:[`was flattened by a goblin digger`],left:[`missed the drill`,`was still digging when the drill left`,`was left behind`],dragon:[`was toasted by the dragon`,`poked the dragon`],splash:[`was rinsed by a dragon`,`was spat out by a dragon`],stomp:[`was stepped on by a dragon`,`did not look up at the dragon`],rocks:[`admired the ceiling`,`was under the wrong crystal`],cold:[`froze solid`,`should have worn a longer beard`]},C={shout:[`Eek!`,`Fine!`,`Sorry!`,`All right!`,`Going!`,`Okay okay!`,`But... gold!`],stubborn:[`No.`,`Make me.`,`I know better.`],careful:[`Smells odd...`,`Not here.`,`Nope.`,`It is dripping.`],fly:[`In there? Me?`,`I can walk!`,`Not again!`,`Is this safe?`,`Mind my beard!`],land:[`Never again.`,`Again! Again!`,`Who aimed that?`,`I left my boots up there.`,`I am fine. I think.`],flee:[`Run!`,`Aaah!`,`Mama!`,`Help!`,`Not good!`],rich:[`Shiny!`,`Ha!`,`Mine!`,`Ooooh!`],bell:[`Home time!`,`Wait for me!`,`Coming!`,`Shift is over!`,`Save me a seat!`],late:[`One more...`,`Almost got it.`,`You go ahead.`],saved:[`Dong!`,`Ha! Bucket!`,`My poor bucket.`],thief:[`Thief!`,`My gold!`,`Stop it!`,`Come back here!`],corner:[`Come on then!`,`Get back!`,`I have a pick!`,`Not today!`],cold:[`Brrr!`,`My beard is stiff.`,`So cold!`],beer:[`I have it!`,`It is heavy!`,`Do not shake it!`]},w=[`Bor`,`Grum`,`Thor`,`Dag`,`Bal`,`Fim`,`Ulf`,`Hil`,`Bryn`,`Sig`,`Od`,`Rag`,`Snor`,`Tor`,`Helg`,`Ing`,`Gud`,`Bark`,`Dor`,`Kett`,`Mog`,`Ast`,`Run`,`Vig`],T=[`in`,`li`,`a`,`da`,`ur`,`ek`,`ni`,`dis`,`gar`,`ild`,`bert`,`mund`,`rid`,`ka`],E=[`Soggybeard`,`Stonetoe`,`Pickbreaker`,`Alebelly`,`Mudnose`,`Copperpot`,`Ironbum`,`Longnap`,`Goldsniff`,`Wrongway`,`Bigboots`,`Rocklicker`,`Deepsnore`,`Bentpick`,`Coalbeard`,`Loudmouth`,`Shortstack`,`Rumblegut`,`Dustysocks`,`Nofear`,`Halfhelm`,`Crumbbeard`,`Oathmutter`,`Barrelroll`],D=e=>{let t=t=>t[Math.floor(e()*t.length)];return`${t(w)}${t(T)} ${t(E)}`},O=[{id:`quiet`,name:`Quiet rock`,icon:`dwarf`,bad:`Fewer bad caves than usual`,good:`But not much ore`,main:null,extra:[],ore:.85,from:1},{id:`wet`,name:`The drip`,icon:`flood`,bad:`Lakes everywhere`,good:`And a chest nobody dried off`,main:`lake`,extra:[`vault`],ore:1.05,from:1},{id:`hot`,name:`Warm feet`,icon:`lava`,bad:`Lava behind the walls`,good:`And plenty of ore`,main:`lava`,extra:[],ore:1.4,from:2},{id:`garden`,name:`Mushroom garden`,icon:`mushroom`,bad:`Lakes keep it growing`,good:`Dwarfs live here, and they want a job`,main:`lake`,extra:[`mushrooms`,`mushrooms`],ore:.95,from:1},{id:`stale`,name:`Bad air`,icon:`gas`,bad:`Gas, and no matches please`,good:`Two chests, one careful owner`,main:`gas`,extra:[`vault`,`vault`],ore:1.05,from:3},{id:`rude`,name:`The neighbours`,icon:`foes`,bad:`Goblin dens`,good:`A lost patrol that would like to leave`,main:`goblins`,extra:[`lost`,`lost`],ore:1.1,from:3},{id:`legs`,name:`Too many legs`,icon:`spider`,bad:`Spiders, fast ones`,good:`They sit on a lot of ore`,main:`spiders`,extra:[`vault`],ore:1.45,from:4},{id:`bones`,name:`Lights out`,icon:`skull`,bad:`Dark, and full of old crypts`,good:`With old money in them`,main:`crypt`,extra:[`vault`,`vault`,`vault`],ore:1.15,from:4,dark:!0},{id:`vein`,name:`The big vein`,icon:`gold`,bad:`The mountain is in a mood already`,good:`Ore, ore, ore`,main:null,extra:[`vault`],ore:1.9,from:2,rate:1.55},{id:`hoard`,name:`The bottom`,icon:`dragon`,bad:`A dragon`,good:`Your stolen gold and beer`,main:`hoard`,extra:[`vault`],ore:2.3,from:99}],ee=Object.fromEntries(O.map(e=>[e.id,e])),k=[{id:`easy`,name:`Easy`,text:`Fewer bad caves, and the goblins sleep in.`,caves:.65,size:.95,every:9,raidAt:270,raidGap:150,foes:.7,gold:200,drill:250},{id:`normal`,name:`Normal`,text:`A bit of everything behind the walls.`,caves:1,size:1,every:8,raidAt:200,raidGap:110,foes:.9,gold:150,drill:160},{id:`nasty`,name:`Nasty`,text:`More of everything that hurts.`,caves:1.35,size:1.1,every:7,raidAt:140,raidGap:80,foes:1.2,gold:100,drill:100}],A=(e,t)=>{let[n,r,i]=t===5?[80,58,.8]:t===10?[92,66,1]:[120,86,1.6],a=e.caves>1?1.09:1;return{w:Math.round(n*a),h:Math.round(r*a),ore:1.25,caves:[{kind:`lair`,n:t===5?0:t===10?1:2,r:[2.6,3],far:[.8,1]},...[[`lake`,4,2.3,3.5],[`lava`,5,2.1,3.1],[`gas`,3,2,2.9],[`goblins`,4,2.2,2.9],[`spiders`,3,2.1,2.7],[`crypt`,3,2.1,2.8]].map(([t,n,r,a])=>({kind:t,n:Math.max(1,Math.round(n*e.caves*i)),r:[r*e.size,a*e.size],far:[.68,1]})),...[[`lake`,1],[`lava`,1],[`gas`,1],[`goblins`,1]].map(([t,n])=>({kind:t,n:Math.max(1,Math.round(n*e.caves*i)),r:[1.7*e.size,2.1*e.size],far:[.44,.66]})),{kind:`lake`,n:1,r:[1.8,2.1],far:[.24,.36]},{kind:`mushrooms`,n:1,r:[1.7,2],far:[.26,.42]},{kind:`vault`,n:Math.round(5*i),r:[1.2,1.6],far:[.4,1]},{kind:`mushrooms`,n:Math.round(2*i),r:[1.7,2.3],far:[.45,.95]},{kind:`lost`,n:Math.round(2*i),r:[1.3,1.5],far:[.5,.95]},{kind:`crystal`,n:Math.max(1,Math.round(2*i)),r:[1.9,2.4],far:[.45,1]},{kind:`frost`,n:Math.max(1,Math.round(1.5*i)),r:[1.7,2.2],far:[.42,.95]},{kind:`empty`,n:Math.round(5*i),r:[1.5,2.6],far:[.3,1]}]}},te={w:304,h:226},ne=e=>{let t=A(e,5);return{...t,w:80,h:58,caves:t.caves.map(e=>e.far[0]>.6?{...e,n:Math.ceil(e.n/2),r:[e.r[0]*.85,e.r[1]*.85]}:e)}},re=class{s;constructor(e=1){this.s=e>>>0||1}next(){let e=this.s;return e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,this.s=e,e/4294967296}range(e,t){return e+(t-e)*this.next()}int(e){return Math.floor(this.next()*e)}pick(e){return e[this.int(e.length)]}},ie=[{theme:`quiet`,seed:11},{theme:`wet`,seed:23},{theme:`hot`,seed:38},{theme:`rude`,seed:43}],ae=[[`sign`],[`shout`,`plug`],[`bomb`],[`guard`]];function oe(e){let t=null;for(let n of e)(!t||(n.mined??0)>(t.mined??0))&&(t=n);return t}var se=e=>{let t=ae.slice(0,Math.max(e.known,e.floor)+1).flat();return[`shout`,`sign`,`plug`,`bomb`,`guard`].filter(e=>t.includes(e))},ce=(e,t,n)=>Math.round([650,1050,1450,1850,2250,2600,2900,2200][e]*(1+t*.05)*(.55+.45*ee[n].ore)/10)*10;function le(e,t=!1){let n=e.next()*100,r=`plain`;for(let e of Object.keys(y))if((n-=y[e].share)<0){r=e;break}return{name:D(()=>e.next()),habit:t?`plain`:r,look:e.int(1e6),hat:``,floors:0,dug:0,mined:0,fighter:t,level:+!!t,kills:0}}function ue(e,t,n,r,i){let a=new re(n*31+5),o=e===`down`&&i<4;return{kind:e,id:t,seed:n,hard:r,teach:o,known:i,floor:0,theme:`quiet`,at:`floor`,won:!1,why:``,gold:o?60:120,total:0,time:0,lift:100,liftMax:100,crew:Array.from({length:8},()=>le(a)),ups:{...h},got:{},fallen:[],harm:{},path:[],offer:[],taken:[],ways:[],joined:[],count:{dug:0,plugged:0,slain:0,tricks:0,nests:0,chests:0}}}var de={lake:[1.9,2.9],lava:[1.7,2.5],gas:[1.8,2.6],goblins:[1.9,2.4],spiders:[1.9,2.4],crypt:[1.9,2.5],vault:[1.2,1.5],mushrooms:[1.6,2.1],lost:[1.3,1.5],hoard:[4.6,5],crystal:[1.8,2.3],frost:[1.7,2.1],lair:[2.6,3],empty:[1.5,2.3]},fe={lake:0,lava:2,gas:3,goblins:3,spiders:4,crypt:5,crystal:2,frost:4};function pe(e,t){let{floor:n,hard:r}=e,i=ee[e.theme],a=1+r*.03+n*.02,o=[],s=(e,t,n,r=!1)=>{let[i,s]=de[e],c=[`vault`,`mushrooms`,`lost`,`hoard`,`empty`].includes(e)?1:a;t>0&&o.push({kind:e,n:t,r:r?[i*.95,i*1.08]:[i*c,s*c],far:n})};if(e.teach&&n===0)return s(`vault`,2,[.45,.8]),s(`mushrooms`,1,[.35,.6]),{w:52,h:38,ore:1.5,caves:o};let c=Math.round((i.id===`quiet`?2+n*.55:3+n*.75)+r*.34),l=Object.keys(fe).filter(e=>fe[e]<=n&&e!==i.main);i.id===`hoard`&&(s(`hoard`,1,[.72,.95]),s(`lost`,1,[.35,.6]));let u=i.main&&i.main!==`hoard`?Math.ceil(c*.5):0;u&&(s(i.main,1,[.24,.38],!0),s(i.main,u-1,[.4,1]));for(let e=u;e<c;e++)s(l.length?t.pick(l):`lake`,1,[e===u&&!u?.26:.36,e===u&&!u?.42:1]);s(`vault`,1,[.35,.9]);for(let e of i.extra)s(e,1,[.3,.9]);return n%2==0&&i.id!==`garden`&&s(`mushrooms`,1,[.3,.85]),s(`empty`,1+(n>>1),[.34,1]),{w:54+n*4,h:40+n*3,ore:1.2*i.ore,caves:o}}function me(e){let{floor:t,hard:n}=e,r=ee[e.theme],i=e.teach&&e.known<=t&&ie[t],a=i?i.seed:e.seed*13+t*101+7,o=t===7;return{id:`${e.id}-${t}`,name:r.name,seed:a,floor:t,theme:r.id,recipe:pe(e,new re(a*17+3)),tools:se(e),ups:{...e.ups},crew:e.crew.map(e=>({...e})),gold:e.gold,quota:ce(t,n,r.id),prize:o,lift:e.lift,liftMax:e.liftMax,dark:!!r.dark,cracks:t>=(e.teach?2:1),raids:t>=(e.teach?4:3),rate:(r.rate??1)*(1+n*.06)*(.86+t*.035),foes:.7+t*.045+n*.06}}var he=(e,t)=>Math.round(p[t].cost*(1.4+e.floor*.5)/10)*10;function ge(e,t){let n=p[t],r=se(e);return e.floor-1<n.from||(e.got[t]??0)>=n.most?!1:!(t===`arms`&&!r.includes(`guard`)||t===`powder`&&!r.includes(`bomb`)||t===`mason`&&!r.includes(`bomb`)||t===`horns`&&!r.includes(`guard`)||t===`nerves`&&e.teach&&e.floor<3)}function _e(e,t){e.path.push(e.theme);let n=t.over,r=e.count,i=t.tally;e.total+=t.score,e.time+=t.time,e.gold=t.gold,r.dug+=i.dug,r.plugged+=i.plugged,r.slain+=i.slain,r.tricks+=i.tricks,r.nests+=i.nests,r.chests+=i.chests;for(let n of t.fallen)e.fallen.push({...n,floor:e.floor});for(let[n,r]of Object.entries(t.harm))e.harm[n]=(e.harm[n]??0)+r;if(e.lift=n.won?Math.min(e.liftMax,Math.round(t.lift.hp)+12):Math.max(0,Math.round(t.lift.hp)),e.crew=t.aboard.map(e=>({...e,floors:e.floors+1})),e.why=n.why,!n.won||e.floor>=7){e.at=`over`,e.won=n.won;return}e.floor++,e.known=Math.max(e.known,e.floor),e.at=`camp`,e.taken=[];let a=new re(e.seed*97+e.floor*1013+1);e.joined=ve(e,1+e.crew.filter(e=>e.hat===`cook`).length+(e.crew.filter(e=>!e.fighter).length<6?2:0),a);let o=f.filter(t=>ge(e,t.id)).map(e=>e.id);for(e.offer=[];e.offer.length<3&&o.length;){let t=o.splice(a.int(o.length),1)[0];m(t)&&e.offer.filter(m).length>1||e.offer.push(t)}let s=e.floor;if(s===7)e.ways=[`hoard`];else if(e.teach&&s<ie.length)e.ways=[ie[s].theme];else{let t=O.filter(t=>t.from<=s&&t.id!==e.theme).map(e=>e.id);for(e.ways=[];e.ways.length<2&&t.length;)e.ways.push(t.splice(a.int(t.length),1)[0])}}function ve(e,t,n){let r=[];for(let i=0;i<t&&e.crew.length<40;i++){let t=le(n);e.crew.push(t),r.push(t.name)}return r}var ye=e=>200+e.floor*100,be=e=>e.taken.length===0,xe=(e,t)=>e.at===`camp`&&e.offer.includes(t)&&!e.taken.includes(t)&&(be(e)||e.gold>=he(e,t)),Se=(e,t)=>e.crew.filter(e=>!e.hat&&(!e.fighter||t===`bucket`||t===`cook`||t===`duck`));function Ce(e,t,n){return!xe(e,t)||m(t)&&(!n||!Se(e,t).includes(n))?!1:(be(e)||(e.gold-=he(e,t)),e.taken.push(t),e.got[t]=(e.got[t]??0)+1,m(t)?(n.hat=t,t===`horns`&&(n.fighter=!0,n.level=2,n.kills=3)):t===`beer`?e.joined.push(...ve(e,2,new re(e.seed*7+e.floor*311+e.taken.length))):t===`lift`?(e.liftMax+=20,e.lift=Math.min(e.liftMax,e.lift+60)):t===`purse`?e.gold+=ye(e):e.ups[t]++,!0)}var we=(e,t,n=!1)=>`${e}-${t||`endless`}${n?`-grow`:``}`;function Te(e,t,n,r=!1){let i=k.find(t=>t.id===e)??k[1],a=new re(n*31+5);return{id:we(i.id,t,r),name:`The long shift`,seed:n,floor:3,theme:a.pick([`quiet`,`wet`,`hot`,`garden`,`rude`,`vein`]),recipe:r?ne(i):A(i,t),tools:[`shout`,`sign`,`plug`,`bomb`,`guard`],ups:{...h},crew:Array.from({length:6},()=>le(a)),gold:i.gold,quota:0,prize:!1,lift:i.drill,liftMax:i.drill,dark:!1,cracks:!1,raids:!1,rate:1,foes:i.foes,shift:{secs:t*60,every:i.every,room:40,raidAt:i.raidAt,raidGap:i.raidGap,...r?{grow:{caves:i.caves,size:i.size}}:{}}}}function Ee(e,t){let n=t.tally,r=t.over;Object.assign(e,{at:`over`,won:r.won,why:r.why,total:t.score,time:t.time,lift:Math.max(0,Math.round(t.lift.hp)),gold:t.gold,harm:{...t.harm},fallen:t.fallen.map(t=>({...t,floor:e.floor})),count:{dug:n.dug,plugged:n.plugged,slain:n.slain,tricks:n.tricks,nests:n.nests,chests:n.chests}}),e.crew=t.people()}function et(e,t,n,r={}){let i={...ue(`today`,`show`,e,0,9),floor:t,theme:n},a=new re(e*3+1);for(let e=0;e<t*2;e++)i.crew.push(le(a,e%4==3&&t>2));return i.gold=200+t*150,{...me(i),...r}}var j={FLOOR:0,PIT:1,DIRT:2,STONE:3,HARD:4,COPPER:5,SILVER:6,GOLD:7,GEM:8,BASALT:9,GLASS:10,WALL:11,BLOCK:12,HOME:13,EDGE:14,GATE:15,ICE:16,SOLID:17},tt=[{name:`Tunnel`,secs:0,gold:0,note:``},{name:`Hole`,secs:0,gold:0,note:`Water and lava run into it. Dwarfs walk round it, monsters fall in. A plug fills it up.`},{name:`Dirt`,secs:2.8,gold:1,note:`Soft and quick to dig.`},{name:`Stone`,secs:4.6,gold:1,note:`Slower to dig than dirt.`},{name:`Hard rock`,secs:11,gold:2,note:`Very slow to dig.`},{name:`Copper`,secs:3.6,gold:5,note:`Pays 5 gold.`},{name:`Silver`,secs:4.2,gold:10,note:`Pays 10 gold.`},{name:`Gold`,secs:5,gold:20,note:`Pays 20 gold.`},{name:`Gems`,secs:7,gold:50,note:`Pays 50 gold.`},{name:`Cooled lava`,secs:2.6,gold:2,note:`Lava that went cold and hard. Dwarfs can dig it.`},{name:`Volcanic glass`,secs:9,gold:30,note:`Where water met lava. Slow to dig, pays 30 gold.`},{name:`Planks`,secs:0,gold:0,note:`Holds back water and goblins. Lava burns it.`},{name:`Stone plug`,secs:0,gold:0,note:`Holds back everything, even lava.`},{name:`Lift`,secs:0,gold:0,note:``},{name:`Edge of the world`,secs:0,gold:0,note:`Nobody digs through this.`},{name:`Floodgate`,secs:0,gold:0,note:`Shut. Holds back everything, even lava.`},{name:`Ice`,secs:3,gold:0,note:`Frozen water. It holds back everything until lava melts it. Dwarfs only dig it when you tell them to.`},{name:`Closed for good`,secs:0,gold:0,note:`Nothing in here moves any more. Nobody gets in, and nothing gets out.`}],M=e=>e<=j.PIT,nt=e=>tt[e].secs>0,N=e=>e>=j.COPPER&&e<=j.GEM,rt={film:.3,most:.2,runs:3},P={film:.45,most:.055},it=e=>e<.02?0:Math.min(.04,e*.3),at=class{flip=!1;wet=0;hot=0;foul=0;runs=rt.runs;hurry=1;g;fresh;constructor(e){this.g=e,this.fresh=new Float32Array(e.n)}step(){let e=this.g,{w:t,rock:n,water:r,lava:i,gas:a,fire:o}=e;this.flip=!this.flip,this.wet=0,this.hot=0,this.foul=0;for(let e=this.g.lo,t=this.g.hi;e<t;e++)r[e]>0&&this.wet++,i[e]>0&&this.hot++,a[e]>0&&this.foul++;if(this.wet){for(let e=0;e<this.runs;e++)this.spread(r,i,rt.film,rt.most),this.flip=!this.flip;this.runs%2&&(this.flip=!this.flip),this.dry()}this.hot&&(this.spread(i,r,P.film,P.most*this.hurry),this.heat()),this.foul&&this.drift();for(let r=this.g.lo,i=this.g.hi;r<i;r++)if(o[r]>0&&this.burning(r),e.burn[r]>0){if(e.burn[r]-=.1,e.burn[r]<=0)e.burn[r]=0,n[r]===j.WALL&&e.become(r,j.FLOOR,`burnt`);else for(let e of[1,-1,t,-t])a[r+e]>.12&&this.light(r+e)}}spread(e,t,n,r){let{w:i,rock:a,pit:o}=this.g,s=this.flip?1:-1;for(let c=this.g.lo,l=this.flip?c:this.g.hi-1,u=this.g.hi;c<u;c++,l+=s){if(e[l]<=n)continue;let s=a[l]===j.PIT?o[l]:0;for(let c=0;c<4;c++){let u=this.flip?c===0?1:c===1?i:c===2?-1:-i:c===0?-i:c===1?-1:c===2?i:1,d=l+u;if(!M(a[d])||t[d]>.06)continue;let f=a[d]===j.PIT?o[d]:0,p=e[l]-s-(e[d]-f);if(p<=.004)continue;let m=Math.min(p*.42,f?r*2.5:r,e[l]-n);m>0&&(e[l]-=m,e[d]+=m,m>.002&&(this.fresh[d]=4))}}}dry(){let{rock:e,water:t,fire:n,burn:r}=this.g;for(let i=this.g.lo,a=this.g.hi;i<a;i++){let a=t[i];a<=0||(a>.1&&(n[i]=0,r[i]=0),e[i]===j.PIT?t[i]=it(a):(a<rt.film*1.3||this.g.cave[i]<0)&&(t[i]=a-.0014-Math.max(0,a-rt.film*1.3)*.001,t[i]<.03&&(t[i]=0)))}}heat(){let e=this.g,{w:t,rock:n,water:r,lava:i,gas:a,burn:o,crust:s}=e;for(let c=this.g.lo,l=this.g.hi;c<l;c++){let l=i[c];if(!(l<=0)){if(n[c]===j.PIT)i[c]=it(l);else{for(let u of[1,-1,t,-t]){let t=c+u;if(r[t]>.05){let n=Math.min(r[t],i[c],.12);if(r[t]-=n,i[c]-=n*.6,s[c]+=n,Math.random()<.3&&e.steam(t),s[c]>.42){s[c]=0,i[c]=0,e.become(c,j.GLASS,`glass`);break}}n[t]===j.ICE&&l>.2&&Math.random()<.06&&(e.become(t,j.FLOOR,`melt`),r[t]=.7),n[t]===j.WALL&&l>.25&&o[t]<=0&&(o[t]=7),a[t]>.12&&this.light(t)}a[c]>.12&&this.light(c),this.fresh[c]>0?this.fresh[c]-=.1:i[c]<.045&&(i[c]=0)}}}}drift(){let{w:e,rock:t,gas:n}=this.g;for(let r=this.g.lo,i=this.g.hi;r<i;r++){let i=n[r];if(i<=0)continue;let a=!1;for(let i of[1,e]){let e=r+i;if(!M(t[e]))continue;a=!0;let o=(n[r]-n[e])*.16;Math.abs(o)>.001&&(n[r]-=o,n[e]+=o)}(a||i<.5)&&(n[r]*=.9993),n[r]<.02&&(n[r]=0)}}light(e){let t=this.g;t.fire[e]>0||t.gas[e]<=.05||(t.fire[e]=.32,t.flash(e,t.gas[e]>.62),t.gas[e]=0)}burning(e){let{w:t,fire:n,gas:r,rock:i,burn:a}=this.g;if(n[e]-=.1,!(n[e]>.12)){for(let n of[1,-1,t,-t])r[e+n]>.1&&this.light(e+n),i[e+n]===j.WALL&&a[e+n]<=0&&(a[e+n]=7);n[e]<0&&(n[e]=0)}}};function ot(e){let t=Array.from({length:4096},()=>e.next()),n=(e,n)=>t[(e*73^n*151)&4095];return(e,t)=>{let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o);return(n(r,i)*(1-s)+n(r+1,i)*s)*(1-c)+(n(r,i+1)*(1-s)+n(r+1,i+1)*s)*c}}function st(e,t,n){let r=new Map,i=Math.ceil(e*1.6)+1,a=Math.max(4,Math.round(e*e*3.2)),o=(e,t)=>{Math.abs(e)<=i&&Math.abs(t)<=i&&r.set(t*64+e,[e,t])};for(let e=-Math.ceil(t);e<=t;e++)for(let n=-Math.ceil(t);n<=t;n++)Math.hypot(n,e)<=t&&o(n,e);for(let t=0;t<60&&r.size<a;t++){let[t,i]=n.pick([...r.values()]),s=n.int(4),c=1+n.int(e>2?3:2),l=2+n.int(2+Math.ceil(e));for(let e=0;e<l&&r.size<a;e++){for(let e=0;e<c;e++)for(let n=0;n<c;n++)o(t+n,i+e);n.next()<.24&&(s=(s+(n.next()<.5?1:3))%4),t+=[1,0,-1,0][s],i+=[0,1,0,-1][s]}}return[...r.values()]}var ct={hoard:3.7,lair:1.6},lt=(e,t)=>ct[e]??(t<1.7?.5:1.1),ut=(e,t,n)=>{for(let r=-2;r<=2;r++)for(let i=-2;i<=2;i++)if(Math.abs(i)+Math.abs(r)<4&&e[n+i+r*t]>=0)return!0;return!1};function dt(e,t){let{w:n,h:r}=e,i=n*r,a=new Uint8Array(i).fill(j.DIRT),o=new Int16Array(i).fill(-1),s=[],c=n>>1,l=r>>1,u=(e,t)=>t*n+e,d=ot(t),f=(e,t)=>Math.hypot((e-c)/(n/2-3),(t-l)/(r/2-3));for(let e=0;e<r;e++)for(let t=0;t<n;t++){let i=u(t,e),o=d(t*.13,e*.13)*.65+d(t*.31+40,e*.31)*.35,s=f(t,e);!t||!e||t===n-1||e===r-1?a[i]=j.EDGE:o+s*.12>.8&&s>.3?a[i]=j.HARD:o+s*.12>.56&&(a[i]=j.STONE)}let p=(e,t)=>Math.hypot((e-c)*.92,t-l)<3.6,m=new Map,h=t.range(0,Math.PI*2);for(let i of e.caves)for(let e=0;e<i.n;e++)for(let e=0;e<260;e++){let d=t.range(i.r[0],i.r[1]),f=x[i.kind].danger&&e<90&&t.next()<.45?h+t.range(-1.1,1.1):t.range(0,Math.PI*2),p=t.range(i.far[0],i.far[1]),g=Math.round(c+Math.cos(f)*p*(n/2-3-d)),_=Math.round(l+Math.sin(f)*p*(r/2-3-d)),v=[],y=g<2||_<2||g>n-3||_>r-3||o[u(g,_)]>=0;if(!y)for(let[e,a]of st(d,lt(i.kind,d),t)){let t=g+e,i=_+a;if(t<2||i<2||t>n-3||i>r-3||Math.hypot(t-c,i-l)<6.8||ut(o,n,u(t,i))){y=!0;break}v.push(u(t,i))}if(y)continue;let b=m.get(i.kind);b?.length||(b=[...x[i.kind].names],m.set(i.kind,b));let S=s.length,C=b.splice(t.int(b.length),1)[0];for(let e of v)a[e]=j.FLOOR,o[e]=S;s.push({id:S,kind:i.kind,name:C,x:g,y:_,r:d,cells:v.sort((e,t)=>e-t),open:!1,seen:!1,sealed:!1,paid:!1});break}let g=Math.round(i*.0125*e.ore);for(let e=0;e<g;e++){let e=2+t.int(n-4),i=2+t.int(r-4),o=f(e,i),s=t.next();if(o<.1)continue;let c=o>.55&&s<.13?j.GEM:s<.1+o*.32?j.GOLD:s<.36+o*.32?j.SILVER:j.COPPER,l=c===j.GEM?2+t.int(3):4+t.int(5),d=t.pick([-1,1]),m=t.pick([-1,1]);for(let o=0;o<40&&l>0;o++){let o=u(e,i);if(tt[a[o]].secs>0&&a[o]<=j.HARD&&!p(e,i)&&(a[o]=c,l--),t.next()<.5?e+=d:i+=m,t.next()<.18&&(d=-d),t.next()<.18&&(m=-m),e<2||i<2||e>n-3||i>r-3)break}}for(let e=l-4;e<=l+4;e++)for(let t=c-4;t<=c+4;t++)p(t,e)&&(a[u(t,e)]=Math.abs(t-c)<=1&&Math.abs(e-l)<=1?j.HOME:j.FLOOR);return{w:n,h:r,rock:a,cave:o,caves:s,hx:c,hy:l}}function ft(e,t,n){let r=t-e.w>>1,i=n-e.h>>1,a=new Uint8Array(t*n).fill(j.EDGE),o=new Int16Array(t*n).fill(-1),s=n=>(Math.floor(n/e.w)+i)*t+n%e.w+r;for(let t=0;t<e.rock.length;t++)a[s(t)]=e.rock[t],o[s(t)]=e.cave[t];return{w:t,h:n,rock:a,cave:o,caves:e.caves.map(e=>({...e,x:e.x+r,y:e.y+i,cells:e.cells.map(s)})),hx:e.hx+r,hy:e.hy+i}}function pt(e,t,n,r,i,a){let{w:o,rock:s,cave:c,caves:l}=e,u=e.hx-(n.w>>1),d=e.hy-(n.h>>1),f=(e,t)=>i((e-u)*.13,(t-d)*.13)*.65+i((e-u)*.31+40,(t-d)*.31)*.35,p=(t,r)=>Math.hypot((t-e.hx)/(n.w/2-3),(r-e.hy)/(n.h/2-3)),m=(t.x1-t.x0+1)*(t.y1-t.y0+1),h=Math.min(3,p((t.x0+t.x1)/2,(t.y0+t.y1)/2));for(let e=t.y0;e<=t.y1;e++)for(let n=t.x0;n<=t.x1;n++){let t=f(n,e)+Math.min(1.5,p(n,e))*.12;s[e*o+n]=t>.8?j.HARD:t>.56?j.STONE:j.DIRT}let g=[],_=[`lake`,`lake`,`lake`,`lake`,`lava`,`lava`,`lava`,`lava`,`lava`,`gas`,`gas`,`gas`,`goblins`,`goblins`,`goblins`,`goblins`,`spiders`,`spiders`,`spiders`,`crypt`,`crypt`,`crypt`,`crystal`,`crystal`,`crystal`,`frost`,`frost`,...h>1.05?[`lair`,`lair`]:[]],v=[`vault`,`vault`,`vault`,`vault`,`vault`,`mushrooms`,`mushrooms`,`lost`,`lost`,`empty`,`empty`,`empty`,`empty`,`empty`,`empty`],y=e=>Math.floor(e+a.next()),b=y(m*.0036*r.caves*(.6+.4*h)),S=y(m*.0018);for(let e=0;e<b+S;e++){let n=a.pick(e<b?_:v);for(let i=0;i<60;i++){let i=n===`lair`?a.range(2.6,3.1):e<b?Math.min(n===`frost`||n===`crystal`?2.6:4.2,a.range(2,3.1)*r.size*(.9+.13*h)):n===`empty`?a.range(1.5,2.8):a.range(1.3,1.9),u=st(i,lt(n,i),a),d=0,f=0,p=0,m=0;for(let[e,t]of u)d=Math.min(d,e),f=Math.min(f,t),p=Math.max(p,e),m=Math.max(m,t);let _=t.x1-t.x0-1-p+d,v=t.y1-t.y0-1-m+f;if(_<=0||v<=0)continue;let y=t.x0+1-d+a.int(_),S=t.y0+1-f+a.int(v),C=u.map(([e,t])=>(S+t)*o+y+e);if(C.some(e=>ut(c,o,e)))continue;let w=x[n].names.filter(e=>!l.some(t=>t.name===e)),T=l.length;for(let e of C)s[e]=j.FLOOR,c[e]=T;let E={id:T,kind:n,name:a.pick(w.length?w:x[n].names),x:y,y:S,r:i,cells:C.sort((e,t)=>e-t),open:!1,seen:!1,sealed:!1,paid:!1};l.push(E),g.push(E);break}}for(let e=Math.round(m*.0155*Math.min(1.5,.85+h*.15));e>0;e--){let e=t.x0+a.int(t.x1-t.x0+1),n=t.y0+a.int(t.y1-t.y0+1),r=a.next(),i=Math.min(2,p(e,n)),c=r<.1+i*.04?j.GEM:r<.3+i*.12?j.GOLD:r<.68+i*.08?j.SILVER:j.COPPER,l=a.pick([-1,1]),u=a.pick([-1,1]),d=c===j.GEM?2+a.int(3):4+a.int(5);for(let r=0;r<40&&d>0&&e>=t.x0&&n>=t.y0&&e<=t.x1&&n<=t.y1;r++){let t=n*o+e;s[t]>=j.DIRT&&s[t]<=j.HARD&&(s[t]=c,d--),a.next()<.5?e+=l:n+=u}}return g}var mt=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y);function ht(e){let t=0;for(let n of e.foes)n.asleep||t++;let n=t>e.guards.length*2,r=new Set,i=[{id:0,x:e.hx,y:e.hy},...e.forts];for(let a of i){let i=(a.id?o.watch:s.watch)*(n?.6:1);t&&e.foes.some(t=>!t.asleep&&t.kind!==`kobold`&&Math.hypot(t.x-a.x,t.y-a.y)<i&&e.shows(e.cell(t)))&&r.add(a.id)}let a=!r.size&&t>0&&!n&&e.miners.some(t=>{let n=e.foeAt[e.cell(t)];return n>0&&n<6}),c=new Map;for(let t of[...e.guards]){t.px=t.x,t.py=t.y;let o=c.get(t.base??0)??0;t.post<0&&c.set(t.base??0,o+1);let s=e.cell(t);if(e.lava[s]>.08){e.kill(t,`lava`);continue}if(t.lucky>0&&(t.lucky-=F),e.water[s]>.55&&t.hat!==`duck`){if(t.wet+=F,t.wet>5*(1+e.up(`breath`))){e.kill(t,`water`);continue}}else t.wet=Math.max(0,t.wet-F);if(e.bell&&e.home[s]>=0&&e.home[s]<=1&&(e.bell.t<5||!(e.foeAt[s]>0&&e.foeAt[s]<8))){e.board(t);continue}t.until&&t.until<e.time&&(t.until=0,t.post=-1),t.gap-=F;let l=bt(e,t);if(l){t.act=`hit`,t.face=Math.atan2(l.y-t.y,l.x-t.x),t.gap<=0&&(t.gap=.7,e.hurt(l,(1.7+t.level*.5)*(1+.22*e.up(`arms`)),t),e.events.push({k:`hit`,x:l.x,y:l.y,foe:!0,kind:l.kind}));continue}if(t.ride&&e.toCannon(t))continue;let u=e.nests.find(n=>mt(n,t)<1.5&&e.known[e.at(n.x,n.y)]);if(u){t.act=`hit`,t.face=Math.atan2(u.y-t.y,u.x-t.x),t.gap<=0&&(t.gap=.7,u.hp-=2.2*(1+.22*e.up(`arms`)),e.events.push({k:`hit`,x:u.x,y:u.y,foe:!0,kind:`nest`}));continue}t.hp<t.max&&(t.hp=Math.min(t.max,t.hp+F*(e.home[s]>=0&&e.home[s]<4||e.forts.some(e=>mt(e,t)<2.5)?1.2:.35)));let d=t.post<0,f=i.find(e=>e.id===t.base)??i[0],p=e.foeAt[s],m=d?f.id?e.at(f.x,f.y):e.at(e.hx,e.hy+3):t.post,h=m%e.w,g=Math.floor(m/e.w),_=p>0&&(p<=(d&&!e.bell?12:5)||!e.bell&&(d?(r.has(f.id)||a&&o%3!=2)&&p<=34:p<=14&&Math.hypot(h-t.x,g-t.y)<18)),v=d&&!e.bell&&!_&&mt(f,t)<13;if(t.plan.length){t.act=v?`walk`:`run`,!M(e.rock[t.plan[0]])||e.hole(t.plan[0])||e.lava[t.plan[0]]>.05?t.plan=[]:e.go(t,t.plan[0],(v?1.8:2.7)*(e.water[s]>.35?.6:1))&&(t.plan.shift(),_&&(t.plan=[]));continue}let y=d&&!e.bell&&gt(e,t,f)||yt(e,t,m,d&&(e.bell?!0:!f.id)),b=e.thief[s];if(_){let n=xt(e,e.foeAt,s,!0);if(n>=0){t.plan=[n];continue}}if(b>0&&!e.bell&&(d?b<=16&&mt(f,t)<18:b<=7)){let n=xt(e,e.thief,s,!0);if(n>=0){t.plan=[n];continue}}let x=e.bell?void 0:e.nests.find(t=>e.known[e.at(t.x,t.y)]&&(!d||e.guards.length>2&&!n)&&Math.hypot(t.x-h,t.y-g)<(d?14:9)),S=x?e.at(x.x,x.y):y;if(s===S)d&&!x&&t.act===`idle`&&(t.face=Math.PI/2),t.act=`idle`;else{if(e.tick%8==t.id%8){let n=e.reach(S,!1,400,e=>e===s);n.has(s)&&(t.plan=e.way(n,s).slice(0,12))}t.act=`idle`}}}function gt(e,t,n){let r=e.guards.filter(e=>e.post<0&&(e.base??0)===n.id);if(r.indexOf(t)%3==2)return 0;let i=t=>({x:t%e.w,y:Math.floor(t/e.w)}),a=!!t.beat&&mt(i(t.beat),t)<.6;if(a&&!t.rest&&(t.rest=e.time+1.5+e.rng.next()*3),t.beat&&e.safe(t.beat)&&!(a&&t.rest<e.time))return t.beat;let c=n.id?e.at(n.x,n.y):e.at(e.hx,e.hy+2),l=n.id?o.round:s.round,u=new Map([[c,0]]),d=[c],f=0,p=-1;t.rest=0;for(let t=0;t<d.length;t++){let n=d[t],r=u.get(n)+1;if(r>l)break;for(let t of e.sides())!u.has(n+t)&&e.known[n+t]&&e.safe(n+t)&&(u.set(n+t,r),d.push(n+t))}for(let n of d){let a=u.get(n),o=i(n);if(a<3||mt(o,t)<4)continue;let s=12;for(let e of r)e!==t&&(s=Math.min(s,mt(e.beat?i(e.beat):e,o)));let c=s+a*.5+e.rng.next()*8+(e.miners.some(e=>mt(e,o)<3)?3:0);c>p&&(p=c,f=n)}return t.beat=f}var _t=[[-2,2],[2,2],[-2,0],[2,0],[-3,1],[3,1],[-2,3],[2,3],[-3,3],[3,3],[-1,3],[1,3],[0,4]],vt=[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]];function yt(e,t,n,r){let i=0;for(let n of e.guards){if(n===t)break;(r||n.post===t.post)&&i++}let a=r?e.hx:n%e.w,o=r?e.hy:Math.floor(n/e.w),s=[];for(let[t,n]of r?_t:vt){let r=e.at(a+t,o+n);e.inside(a+t,o+n)&&e.rock[r]!==j.PIT&&e.known[r]&&e.safe(r)&&s.push(r)}return s.length?s[i%s.length]:n}function bt(e,t){let n=null,r=1.35;for(let i of e.foes){if(i.asleep&&(i.kind!==`dragon`||i.young&&t.post<0))continue;let e=mt(i,t)-(i.kind===`dragon`?.9:0);e<r&&i.hp>0&&(r=e,n=i)}return n}function xt(e,t,n,r){let i=-1,a=t[n]<0?9999:t[n],o=e.tick+n&3,s=e.sides();for(let c=0;c<4;c++){let l=n+s[c+o&3],u=t[l];u>=0&&u<a&&(!r||e.safe(l))&&(a=u,i=l)}return i}function St(e){for(let t of[...e.forts]){let n=e.at(t.x,t.y);if(t.hurt=Math.max(0,t.hurt-F),e.lava[n]>.08&&(t.hp-=F*9),e.fire[n]>0&&(t.hp-=F*6),t.hp<=0||!M(e.rock[n])||e.rock[n]===j.PIT){e.ruin(t);continue}if(t.hp<t.max&&t.hurt<=0&&!(e.foeAt[n]>=0&&e.foeAt[n]<8)&&(t.hp=Math.min(t.max,t.hp+F*.5)),!t.gun)continue;let r=e=>e.ride?.fort===t.id&&mt(e,t)<.5,i=e.guards.find(r)??e.miners.find(r);t.gap-=F*(i?3:e.guards.some(e=>mt(e,t)<3)?2:1);let a=i?{x:i.ride.to%e.w,y:Math.floor(i.ride.to/e.w),hp:0}:Ct(e,t);if(!a||!i&&e.water[n]>.8)continue;let s=Math.atan2(a.y-t.y,a.x-t.x)-t.face;for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;if(t.face+=Math.max(-F*5,Math.min(F*5,s)),t.gap>0||Math.abs(s)>.25)continue;if(t.gap=o.gap,i){e.takeOff(t,i),e.gas[n]>.05&&e.flare(t.x,t.y,1.5);continue}e.events.push({k:`shot`,x:t.x,y:t.y,tx:a.x,ty:a.y});let c=(n,r)=>{let i=n.hp;e.hurt(n,r*(1+.22*e.up(`arms`)),null,`cannon`),i>0&&n.hp<=0&&t.kills++};if(`kind`in a&&`asleep`in a){let t=a,n=e.foes.filter(n=>n!==t&&!n.asleep&&n.hp>0&&mt(n,t)<o.near&&e.sees(t,n));c(t,o.hit);for(let e of n)c(e,o.splash)}else a.hp-=o.hit;e.gas[n]>.05&&!e.flares.some(e=>e.x===t.x&&e.y===t.y)&&e.flare(t.x,t.y,1.5)}}function Ct(e,t){let n=null,r=o.range;for(let i of e.foes){if(i.asleep||i.hp<=0)continue;let a=mt(i,t);a<r&&e.shows(e.cell(i))&&e.sees(t,i)&&(r=a,n=i)}if(!n)for(let i of e.nests){let a=mt(i,t);a<r&&e.known[e.at(i.x,i.y)]&&e.sees(t,i)&&(r=a,n=i)}return n}function wt(e){for(let t of[...e.foes]){t.px=t.x,t.py=t.y,t.hurt=Math.max(0,t.hurt-F);let n=e.cell(t),r=g[t.kind],i=t.kind===`dragon`,a=i?t.breed??`fire`:null;if(e.gas[n]>.2&&!t.asleep&&!i&&t.kind!==`bones`&&(t.hp-=F*1.1,t.by=`gas`),e.lava[n]>.08&&(!i||a===`water`)&&(t.hp-=F*12,t.by=`lava`),a===`water`?e.water[n]>.35&&!t.asleep&&(t.hp=Math.min(t.max,t.hp+F*2.5)):e.water[n]>.55&&t.kind!==`bones`&&a!==`earth`?(t.wet+=F,(t.kind===`dragon`||t.wet>3)&&(t.hp-=F*5,t.by=`water`)):t.wet=Math.max(0,t.wet-F),t.hp<=0){rn(e,t);continue}if(t.asleep){i&&t.hp<t.max*.8&&e.wake(t);continue}if(t.gap-=F,t.breath-=F,e.rock[n]===j.PIT&&(!i||a===`earth`)){let r=i?8:1;if(e.cover[n]?(e.cover[n]=0,e.version++,t.down=!0,t.stuck=7,t.plan=[],e.events.push({k:`drop`,x:n%e.w,y:Math.floor(n/e.w)}),e.hurt(t,5*r,null,`pit`)):t.down||(t.down=!0,t.stuck=5,t.plan=[],e.events.push({k:`drop`,x:n%e.w,y:Math.floor(n/e.w)}),e.hurt(t,2.5*r,null,`pit`)),t.stuck>0){t.stuck-=F,t.act=`idle`;continue}}else t.down=!1;if(t.kind===`kobold`){ln(e,t,n);continue}if(i&&t.breath<=0&&t.wet<=0&&(a===`earth`?on(e,t):an(e,t))||t.act===`breathe`&&t.breath>2.4||tn(e,t,r.hit*(t.young?.7:1),r.gap))continue;let o=t.kind===`sapper`||i&&(!!t.hunt||a===`earth`),s=t.kind===`sapper`?4.2:a===`earth`?8:3.4,c=r.speed*(a?_[a].speed:1)*(e.cold[n]>0?.6:1)*(e.water[n]>.35||e.rock[n]===j.PIT?.5:1);if(t.plan.length){let n=t.plan[0];if(M(e.rock[n])){t.act=`walk`,(e.lava[n]>.06&&(!i||a===`water`)||e.go(t,n,c))&&(t.plan=[]);continue}if(o&&(e.braced[n]||Tt(e.rock[n]))){t.act=`dig`,t.face=Math.atan2(Math.floor(n/e.w)-t.y,n%e.w-t.x),e.dmg[n]+=F/(e.rock[n]===j.WALL?4:9),e.tick%9==0&&e.events.push({k:`chip`,x:n%e.w,y:Math.floor(n/e.w),rock:e.rock[n]}),e.dmg[n]>=1&&Et(e,n);continue}if(nt(e.rock[n])&&o){t.act=`dig`,t.face=Math.atan2(Math.floor(n/e.w)-t.y,n%e.w-t.x),e.dmg[n]+=F*s/tt[e.rock[n]].secs,e.tick%9==0&&e.events.push({k:`chip`,x:n%e.w,y:Math.floor(n/e.w),rock:e.rock[n]}),e.dmg[n]>=1&&Et(e,n);continue}t.plan=[]}if(t.kind===`sapper`&&e.prey[n]<0||a===`earth`&&t.hunt&&(e.prey[n]<0||e.prey[n]>10)){let r=en(e,n);r>=0&&(t.plan=[r]);continue}if(e.prey[n]<0&&t.lead){let r=e.foes.find(e=>e.id===t.lead);if(r&&mt(r,t)>1.5){let i=e.reach2(n,e.cell(r));i>=0&&(t.plan=[i])}if(t.act=`idle`,r)continue}let l=xt(e,e.prey,n,!1);l<0&&(l=xt(e,e.prey2,n,!1)),l<0&&o&&(l=en(e,n)),l>=0?Tt(e.rock[l])?nn(e,t,l,r.hit,r.gap):t.plan=[l]:t.act=`idle`}for(let t of[...e.nests]){let n=e.at(t.x,t.y);(e.water[n]>.8||e.lava[n]>.1)&&(t.hp-=F*3),e.fire[n]>0&&(t.hp-=F*20),t.hp<=0?(e.nests.splice(e.nests.indexOf(t),1),e.tally.nests++,e.earn(70),e.events.push({k:`nest`,x:t.x,y:t.y},{k:`pay`,x:t.x,y:t.y,gold:70,why:`nest`})):e.known[n]&&(t.t-=.05)<=0&&(t.t=(t.kind===`goblin`?11:8)/e.setup.foes,e.foes.filter(e=>e.cave===t.cave).length<7&&e.foe(t.kind,t.x,t.y,!1,t.cave))}}var Tt=e=>e===j.WALL||e===j.BLOCK||e===j.GATE;function Et(e,t){let n=e.score,r=e.gold,i=e.tally.dug;e.open(t,null,0,`digger`),e.burst(t),e.score=n,e.gold=r,e.tally.dug=i}function en(e,t){let n=e.boring(),r=n[t]<0?1e9:n[t],i=-1,a=r;for(let r of e.sides()){let e=n[t+r];e>=0&&e<a&&(a=e,i=t+r)}if(i>=0)return i;let o=e.hx-t%e.w,s=e.hy-Math.floor(t/e.w),c=Math.sign(o)||1,l=(Math.sign(s)||1)*e.w,u=Math.abs(o)>Math.abs(s)?[c,l,-l,-c]:[l,c,-c,-l],d=t=>Tt(e.rock[t])||nt(e.rock[t])&&!!e.braced[t],f=t=>M(e.rock[t])&&e.water[t]<.5&&e.lava[t]<.05||nt(e.rock[t])&&!e.braced[t],p=u.filter(e=>e===c&&o!==0||e===l&&s!==0);if(!p.some(e=>f(t+e))){let e=p.find(e=>d(t+e));if(e!==void 0)return t+e}e.rng.next()<.12&&u.push(u.shift());for(let e of u)if(f(t+e))return t+e;return-1}function tn(e,t,n,r){let i=t.kind===`dragon`?t.young?1.7:2:1.25,a=null,o=i,s=`miner`,c=-1;if(e.guards.forEach((e,n)=>{let r=mt(e,t);r<o&&(o=r,a=e,s=`guard`,c=n)}),e.miners.forEach((e,n)=>{let r=mt(e,t)+.15;r<o&&(o=r,a=e,s=`miner`,c=n)}),!a)for(let[n,r]of e.forts.entries()){let e=mt(r,t);e<o&&(o=e,a=r,s=`fort`,c=n)}if(!a){let n=e.lift;Math.max(Math.abs(n.x-t.x),Math.abs(n.y-t.y))-1.5<(t.kind===`dragon`?1.4:.75)&&(a=n,s=`lift`)}if(!a)return!1;let l=a;if(t.act=`hit`,t.plan=[],t.face=Math.atan2(l.y-t.y,l.x-t.x),t.gap>0)return!0;if(t.gap=r,e.events.push({k:`hit`,x:l.x,y:l.y,foe:!1,kind:t.kind}),s===`lift`)e.batter(n*.7,t.kind);else if(s===`fort`){let t=e.forts[c];t.hp-=n,t.hurt=1}else{let r=s===`guard`?e.guards[c]:e.miners[c];r.hp-=n,r.hp<=0&&e.kill(r,t.kind)}return!0}function nn(e,t,n,r,i){if(t.act=`hit`,t.face=Math.atan2(Math.floor(n/e.w)-t.y,n%e.w-t.x),t.gap>0)return;t.gap=i;let a=e.rock[n]===j.WALL?26:90;e.dmg[n]+=r/a*(t.kind===`dragon`?4:1),e.events.push({k:`chip`,x:n%e.w,y:Math.floor(n/e.w),rock:e.rock[n]}),e.dmg[n]>=1&&(e.open(n,null,1,`digger`),e.events.push({k:`burnt`,x:n%e.w,y:Math.floor(n/e.w)}))}function rn(e,t){if(t.kind===`bones`&&!t.rose&&(t.by===`guard`||t.by===`cannon`)){t.rose=!0,t.hp=t.max*.5,t.gap=3,t.act=`sleep`,e.events.push({k:`rise`,x:t.x,y:t.y}),t.asleep=!1;return}if(e.foes.splice(e.foes.indexOf(t),1),e.tally.slain++,t.kind===`sapper`){let n=e.foes.find(n=>n.lead===t.id&&n.hp>0&&e.prey[e.cell(n)]<0);if(n){n.kind=`sapper`,n.lead=0,n.max=n.hp=12,n.plan=[];for(let r of e.foes)r.lead===t.id&&(r.lead=n.id)}}t.loot&&(e.gold+=t.loot,t.found&&(e.score+=t.loot),e.events.push({k:`pay`,x:t.x,y:t.y,gold:t.loot,why:`loot`}));let n=t.by!==`guard`&&t.by!==`cannon`&&t.by!==`none`&&t.kind!==`dragon`,r=t.young?v.gold:g[t.kind].gold*(n?3:1);e.earn(r),t.by===`water`?e.tally.byWater++:t.by===`lava`?e.tally.byLava++:t.by===`cannon`&&e.tally.cannon++,t.kind===`kobold`&&e.tally.thieves++,n&&(e.tally.tricks++,e.events.push({k:`trick`,x:t.x,y:t.y,by:t.by,gold:r})),t.kind===`dragon`&&e.tally.dragon++,e.events.push({k:`slain`,x:t.x,y:t.y,kind:t.kind,name:t.young?_[t.breed??`fire`].name:g[t.kind].name,gold:r},...n?[]:[{k:`pay`,x:t.x,y:t.y,gold:r,why:t.kind}])}function an(e,t){let n=null,r=6.5;for(let i of[...e.guards,...e.miners,e.lift]){let a=mt(i,t);a<r&&e.sees(t,i)&&(r=a,n=i)}if(!n)return t.breath=.5,!1;t.breath=3.4,t.act=`breathe`,t.plan=[],t.face=Math.atan2(n.y-t.y,n.x-t.x);let i=Math.cos(t.face),a=Math.sin(t.face),o=t.breed===`water`;e.events.push({k:`breath`,x:t.x,y:t.y,dx:i,dy:a,breed:o?`water`:`fire`});let s=n=>{let r=n.x-t.x,o=n.y-t.y,s=Math.hypot(r,o);return s>.4&&s<6&&(r*i+o*a)/s>.86&&e.sees(t,n)};if(o){let n=[...e.miners.filter(s),...e.guards.filter(s)],r=Math.abs(i)>Math.abs(a)?Math.sign(i):0,o=r?0:Math.sign(a);for(let t of n){let n=e.cell(t);for(let t=0;t<3;t++){let t=n+r+o*e.w;if(!M(e.rock[t])||e.hole(t))break;n=t}t.x=n%e.w,t.y=Math.floor(n/e.w),t.plan=[],`habit`in t&&e.release(t),t.wet+=.8,t.hp-=1.5,t.hp<=0&&e.kill(t,`splash`)}s(e.lift)&&e.batter(t.young?3:5,`dragon`);for(let n=-6;n<=6;n++)for(let r=-6;r<=6;r++){let i=Math.round(t.x)+r,a=Math.round(t.y)+n;if(!e.inside(i,a))continue;let o=e.at(i,a);M(e.rock[o])&&e.rock[o]!==j.PIT&&s({x:i,y:a})&&(e.water[o]=Math.min(1.2,e.water[o]+.5),e.fire[o]=0)}return!0}for(let t of e.miners.filter(s))e.kill(t,`dragon`);for(let n of e.guards.filter(s))n.hp-=t.young?3.5:4.5,n.hp<=0&&e.kill(n,`dragon`);s(e.lift)&&e.batter(t.young?3.5:6,`dragon`);for(let t of e.forts.filter(s))t.hp-=6,t.hurt=1;for(let n=-6;n<=6;n++)for(let r=-6;r<=6;r++){let i=Math.round(t.x)+r,a=Math.round(t.y)+n;if(i<1||a<1||i>e.w-2||a>e.h-2)continue;let o=e.at(i,a);(M(e.rock[o])||e.rock[o]===j.WALL)&&s({x:i,y:a})&&(e.gas[o]>.05&&e.flow.light(o),e.rock[o]===j.WALL&&e.burn[o]<=0&&(e.burn[o]=4))}return!0}function on(e,t){let n=(e,n=2.7)=>mt(e,t)<n,r=e.miners.filter(e=>n(e)),i=e.guards.filter(e=>n(e)),a=n(e.lift,3.4);if(!r.length&&!i.length&&!a)return t.breath=.5,!1;t.breath=4.6,t.act=`breathe`,t.plan=[],e.events.push({k:`stomp`,x:t.x,y:t.y});for(let t of r)t.hp-=2.4,t.hp<=0&&e.kill(t,`stomp`);for(let t of i)t.hp-=3.5,t.hp<=0&&e.kill(t,`stomp`);a&&e.batter(t.young?5:8,`dragon`);for(let t of e.forts)n(t)&&(t.hp-=8,t.hurt=1);for(let n=0;n<5;n++){let n=Math.round(t.x)+e.rng.int(9)-4,r=Math.round(t.y)+e.rng.int(9)-4,i=e.at(n,r);e.inside(n,r)&&M(e.rock[i])&&mt({x:n,y:r},t)>1.5&&!e.drops.some(e=>e.x===n&&e.y===r)&&(e.drops.push({x:n,y:r,t:.9+e.rng.next()*.7}),e.events.push({k:`creak`,x:n,y:r}))}return!0}var sn=120,cn=3;function ln(e,t,n){let r=g.kobold.speed*(t.loot?.8:1)*(e.water[n]>.35||e.cold[n]>0?.6:1),i=()=>{t.act=`dig`,t.work=(t.work??0)+F,e.tick%8==0&&e.events.push({k:`chip`,x:n%e.w,y:Math.floor(n/e.w),rock:j.DIRT}),t.work>cn&&(e.foes.splice(e.foes.indexOf(t),1),e.events.push({k:`gone`,x:t.x,y:t.y,gold:t.loot??0}))};if(t.work){i();return}if(t.plan.length){let n=t.plan[0];t.act=`walk`,e.safe(n)?e.go(t,n,r)&&t.plan.shift():t.plan=[];return}if(t.loot){let r=-1,a=e.prey[n];for(let t of e.sides()){let i=n+t;e.safe(i)&&e.prey[i]>a&&(a=e.prey[i],r=i)}r>=0&&a<18?t.plan=[r]:i();return}if(t.act=`idle`,t.gap>-1)return;let a=t.cave>=0?e.chests.find(e=>e.cave===t.cave&&!e.beer):void 0,o=n=>{let r=e.miners.filter(e=>mt(e,t)<8).sort((e,n)=>mt(e,t)-mt(n,t))[0];r&&e.say(r.id,e.pick(C.thief)),e.events.push({k:`theft`,x:t.x,y:t.y,gold:n,chest:!!t.found})};if(a){if(mt(a,t)<1.2){e.chests.splice(e.chests.indexOf(a),1),t.loot=a.gold,t.found=!0,o(a.gold);return}let r=e.reach2(n,e.at(a.x,a.y));if(r>=0){t.plan=[r];return}}let s=e.home[n];if(s>=0&&s<=1){let n=Math.min(sn,Math.round(e.gold*.15));if(n<8){i();return}e.gold-=n,t.loot=n,o(n);return}let c=xt(e,e.home,n,!0);c>=0&&s>=0?t.plan=[c]:i()}var un=2.3,dn=3.7,fn=3.2;function pn(e,t){let n=e.cell(t),r=e.water[n];if(e.lava[n]>.08){e.kill(t,`lava`);return}if(t.lucky>0&&(t.lucky-=F),e.bell&&!t.late&&e.home[n]>=0&&e.home[n]<=1){e.board(t);return}if(t.beer&&e.home[n]>=0&&e.home[n]<=1&&(e.deliver(t),t.mode=`rest`,t.t=1),r>.55&&t.hat!==`duck`){if(t.wet+=F,t.wet>fn*(1+e.up(`breath`))){e.kill(t,`water`);return}}else t.wet=Math.max(0,t.wet-F*.7);if(e.gas[n]>.22&&t.hat!==`canary`){if(t.foul+=F,t.foul>11*(1+e.up(`breath`))){e.kill(t,`gas`);return}}else t.foul=Math.max(0,t.foul-F);if(t.ride&&e.toCannon(t))return;if(t.t-=F,(t.look-=.05)<=0){t.look=.18+e.rng.next()*.12;let r=Cn(e,t,n),i=t.corner;t.corner=!r&&!t.beer&&e.foeAt[n]>=0&&e.foeAt[n]<=5&&xn(e,n),t.corner&&!i&&e.say(t.id,e.pick(C.corner)),(t.order?Tn(e,t,n,t.corner):wn(e,n,r||t.corner,t.habit===`greedy`))&&(t.mode!==`flee`&&e.rng.next()<.35&&e.say(t.id,e.pick(C.flee)),t.mode!==`flee`&&(e.release(t),t.plan=[],t.order=0,t.warn=0),t.mode=`flee`,t.t=2.2+e.rng.next()*1.6)}if(t.cut&&(!t.plan.length||t.mode!==`work`||e.home[n]>=0)&&(t.cut=!1,t.mode===`work`&&(e.release(t),t.plan=[])),t.cold&&t.mode===`work`&&!t.order&&t.cold>13&&(e.say(t.id,e.pick(C.cold)),e.release(t),t.plan=[],t.mode=`shoo`,t.t=9),vn(e,t)||bn(e,t,n)||Sn(e,t,n))return;t.mode!==`flee`&&!t.cut&&(t.beer||e.bell&&!t.late)&&(t.mode!==`shoo`&&(e.release(t),t.plan=[],t.order=0,t.warn=0),t.mode=`shoo`,t.t=2);let i=(e.rock[n]===j.PIT&&!e.cover[n]?.6:1)*(t.beer?.85:1)*(t.mode===`work`&&!t.chest||t.mode===`rest`?un:dn)*(t.habit===`quick`?1.35:1)*(r>.35?.55:1)*(e.cold[n]>0?.75:1);if(t.mode===`flee`||t.mode===`shoo`){if(t.t<=0){t.mode=`work`,t.plan=[];return}nr(e,t,n,i);return}if(t.chest&&!t.plan.length){_n(e,t);return}if(t.mode===`rest`){t.act=`idle`,t.t<=0&&(t.mode=`work`);return}if(t.job&&!t.plan.length){mn(e,t);return}if(!t.plan.length&&(or(e,t),!t.plan.length)){t.mode=`rest`,t.t=1+e.rng.next(),t.act=`idle`;return}let a=t.plan[0];if(M(e.rock[a])){if(t.warn=0,!e.safe(a)&&!(t.order&&e.wade(a))){e.release(t),t.plan=[],t.order=0,t.act=`idle`;return}t.act=t.chest?`run`:`walk`,e.go(t,a,i)&&(t.plan.shift(),t.claim===a&&e.release(t),t.plan.length||(t.order=0,t.chest&&_n(e,t)),e.known[a]&&e.gas[a]<.1&&!e.torchNear(a,8)&&(e.torch[a]=1))}else!(t.order?e.told(a):e.diggable(a))||Math.abs(a%e.w-t.x)+Math.abs(Math.floor(a/e.w)-t.y)>1.6?(e.release(t),t.plan=[],t.order=0):hn(e,t,a)}function mn(e,t){let n=e.jobs.find(e=>e.id===t.job);!n||Math.hypot(n.x-t.x,n.y-t.y)>1.6?e.release(t):(t.act=`dig`,(n.x!==t.x||n.y!==t.y)&&(t.face=Math.atan2(n.y-t.y,n.x-t.x)),n.left-=F*(t.habit===`strong`?1.5:1),(t.swing+=.05)>.5&&(t.swing-=.5,e.events.push({k:`chip`,x:n.x,y:n.y,rock:j.STONE})),n.left<=0&&e.built(n,t))}function hn(e,t,n){let r=n%e.w,i=Math.floor(n/e.w),a=e.rock[n];if(t.act=`dig`,t.face=Math.atan2(i-t.y,r-t.x),t.wary!==n){t.wary=n;let a=e.behind(n),o=!!a&&x[a.kind].danger;if(t.warn=a?2:0,t.warnCave=a?a.id:-1,o&&t.hat===`canary`&&(e.say(t.id,`Tweet!`),!t.order)){e.release(t),t.plan=[],t.warn=0;return}if(o&&!t.order&&e.rng.next()<(t.habit===`careful`?.9:e.up(`sense`)*.2)){e.say(t.id,e.pick(C.careful)),e.keepOut(r,i,1.5,45,e.doubt),e.release(t),t.plan=[],t.warn=0;return}if(!a){let r=gn(e,t,n);r>=0&&(t.warn=1,t.warnCave=r)}}let o=(1+.2*e.up(`picks`))*(t.habit===`strong`?1.7:1)*(t.hat===`lamp`?1.5:1)*(t.foul>0?.5:1);e.dmg[n]+=F*o/tt[a].secs,(t.swing+=.05)>.5&&(t.swing-=.5,e.events.push({k:`chip`,x:r,y:i,rock:a}),a!==j.DIRT&&e.gas[e.cell(t)]>.15&&e.rng.next()<.03&&e.flare(Math.round(t.x),Math.round(t.y),3.5)),e.dmg[n]>=1&&(t.warn=0,t.wary=0,e.open(n,t))}function gn(e,t,n){let r=n-e.cell(t);for(let t=1,i=n;t<=2;t++){if((i+=r)<0||i>=e.n||!nt(e.rock[i])||e.braced[i])return-1;let t=e.behind(i);if(t)return t.id}return-1}function _n(e,t){let n=e.chests.find(e=>e.id===t.chest);if(t.chest=0,!n||Math.hypot(n.x-t.x,n.y-t.y)>1.3){n&&(n.by=0);return}if(e.chests.splice(e.chests.indexOf(n),1),n.beer){t.beer=!0,e.events.push({k:`beer`,x:n.x,y:n.y,name:t.name}),e.say(t.id,e.pick(C.beer)),e.wake();return}let r=n.cave<0?void 0:e.foes.find(e=>e.cave===n.cave&&e.young&&e.asleep);r&&e.wake(r),e.tally.chests++,e.earn(n.gold),e.events.push({k:`chest`,x:n.x,y:n.y,gold:n.gold}),e.say(t.id,e.pick(C.rich))}function vn(e,t){t.hit=Math.max(0,(t.hit??0)-F),t.hp<t.max&&!t.hit&&(t.hp=Math.min(t.max,t.hp+F*.15));let n=e.foeAt[e.cell(t)],r=e.thief[e.cell(t)];if((n<0||n>2)&&(r<0||r>2))return!1;let i=null,a=1.4;for(let n of e.foes){if(n.asleep||n.kind===`dragon`&&!t.corner||n.hp<=0)continue;let e=Math.hypot(n.x-t.x,n.y-t.y)-(n.kind===`dragon`?.9:0);e<a&&(a=e,i=n)}if(!i||(t.hit||(t.hit=.8,e.hurt(i,(t.habit===`strong`?1.8:1.2)*(t.corner?1.5:1)),e.events.push({k:`hit`,x:i.x,y:i.y,foe:!0,kind:i.kind})),i.kind===`kobold`))return!1;let o=e.cell(t),s=!t.corner&&e.sides().some(t=>e.safe(o+t)&&e.foeAt[o+t]>n);return t.beer||s&&!Cn(e,t,o)?!1:(t.act=`dig`,t.face=Math.atan2(i.y-t.y,i.x-t.x),!0)}var yn=(e,t,n)=>e.siege>0&&!e.bell&&!t.beer&&!t.order&&t.habit!==`careful`&&e.home[n]>=0&&e.home[n]<=9&&t.hp>=t.max*.4&&!En(e,n);function bn(e,t,n){if(!(t.corner||yn(e,t,n))||e.foeAt[n]<0||e.foeAt[n]>12||e.bombs.some(e=>!e.wait&&Math.hypot(e.x-t.x,e.y-t.y)<3.8))return!1;if((t.mode!==`work`||t.job||t.chest||t.claim>=0)&&(e.release(t),t.mode=`work`),t.warn=0,t.t=0,!t.plan.length||e.foeAt[t.plan[0]]<0||e.foeAt[t.plan[0]]>e.foeAt[n]){let r=xt(e,e.foeAt,n,!0);if(r<0||e.hole(r))return!1;t.plan=[r]}return t.act=`run`,e.safe(t.plan[0])?e.go(t,t.plan[0],dn)&&(t.plan=[]):t.plan=[],!0}function xn(e,t){let n=new Set([t]),r=[t];for(let t=0;t<r.length;t++){let i=r[t];if(t>=45||e.home[i]>=0&&e.home[i]<=1)return!1;for(let t of e.sides()){let a=i+t;n.has(a)||!e.known[a]||!e.safe(a)||e.foeAt[a]>=0&&e.foeAt[a]<=1||(n.add(a),r.push(a))}}return!0}function Sn(e,t,n){let r=e.thief[n];if(r<1||r>7||t.order||t.beer||t.mode===`flee`||e.bell||e.foeAt[n]>=0&&e.foeAt[n]<=5||En(e,n))return!1;if(!t.plan.length||e.thief[t.plan[0]]<0||e.thief[t.plan[0]]>r){let r=xt(e,e.thief,n,!0);if(r<0)return!1;(t.job||t.chest||t.claim>=0)&&e.release(t),t.plan=[r],e.rng.next()<.08&&e.say(t.id,e.pick(C.thief))}return t.mode=`work`,t.t=0,t.warn=0,t.act=`run`,e.safe(t.plan[0])?e.go(t,t.plan[0],dn*(e.cold[n]>0?.75:1))&&(t.plan=[]):t.plan=[],!0}function Cn(e,t,n){let r=e.foeAt[n];if(r<0||r>4||t.hp<t.max*.4||t.habit===`careful`)return!1;if(yn(e,t,n))return!0;let i=0,a=0;for(let n of e.miners)Math.abs(n.x-t.x)+Math.abs(n.y-t.y)<=5&&i++;for(let n of e.guards)Math.abs(n.x-t.x)+Math.abs(n.y-t.y)<=6&&(i+=3);for(let n of e.forts)Math.abs(n.x-t.x)+Math.abs(n.y-t.y)<=6&&(i+=n.gun?4:2);for(let n of e.foes)!n.asleep&&n.kind!==`kobold`&&Math.abs(n.x-t.x)+Math.abs(n.y-t.y)<=7&&(a+=n.kind===`dragon`?99:1);return i>=a*3}function wn(e,t,n=!1,r=!1){if(e.drops.length&&!r&&e.drops.some(n=>Math.hypot(n.x-t%e.w,n.y-Math.floor(t/e.w))<1.2)||e.flares.length&&e.gas[t]>.04&&e.flares.some(n=>Math.hypot(n.x-t%e.w,n.y-Math.floor(t/e.w))<9))return!0;let i=e.foeAt[t];if(i>=0&&i<=4&&!n||En(e,t))return!0;for(let n of e.sides()){let r=t+n;if(M(e.rock[r])){if(er(e,r))return!0;for(let t of e.sides())if(t!==-n&&M(e.rock[r+t])&&er(e,r+t))return!0}}for(let n of e.bombs)if(!n.wait&&Math.hypot(n.x-t%e.w,n.y-Math.floor(t/e.w))<3.6)return!0;return!1}function Tn(e,t,n,r){let i=e.foeAt[n],a=t=>(t===n?e.lava[t]:e.above(e.lava,t))>.05||e.fire[t]>0;return!r&&i>=0&&i<=1||a(n)||e.sides().some(t=>M(e.rock[n+t])&&a(n+t))||t.wet>fn*(1+e.up(`breath`))*.5||e.bombs.some(t=>!t.wait&&Math.hypot(t.x-n%e.w,t.y-Math.floor(n/e.w))<3.6)}var En=(e,t)=>e.water[t]>.44||e.lava[t]>.05||e.fire[t]>0,er=(e,t)=>e.above(e.water,t)>.44||e.above(e.lava,t)>.05||e.fire[t]>0;function tr(e,t){let n=new Map([[t,0]]),r=new Map,i=[t],a=-1,o=1e9,s=t=>{let n=e.foeAt[t];return n<0||n>6?0:(7-n)*(7-n)};for(let c=0;c<i.length&&c<260;c++){let l=i[c],u=n.get(l);if(l!==t){let t=u+e.home[l]*1.1+s(l)*2+(e.home[l]<=1?0:30);e.home[l]>=0&&t<o&&(o=t,a=l)}if(!(e.home[l]>=0&&e.home[l]<=1))for(let t of e.sides()){let a=l+t;if(!e.safe(a)||!e.known[a])continue;let o=u+1+s(a);o<(n.get(a)??1e9)-.5&&(n.set(a,o),r.set(a,l),i.push(a))}}if(a<0)return null;let c=[a];for(;r.get(c[0])!==t;){if(c.length>300)return null;c.unshift(r.get(c[0]))}return c.slice(0,3)}function nr(e,t,n,r){if(t.plan.length){t.act=t.wet>.2?`swim`:`run`,!M(e.rock[t.plan[0]])||e.hole(t.plan[0])||e.lava[t.plan[0]]>.05?t.plan=[]:e.go(t,t.plan[0],r)&&t.plan.shift();return}let i=e.home[n],a=e.bombs.find(e=>!e.wait&&Math.hypot(e.x-t.x,e.y-t.y)<3.8);if(i>=0&&i<=1&&!a){t.act=`idle`;return}let o=i>=0&&e.foeAt[n]>=0&&!a?tr(e,n):null;if(o){t.plan=o,t.act=`run`;return}let s=-1,c=1e9;for(let t of e.sides()){let r=n+t;if(!M(e.rock[r])||e.hole(r)||e.lava[r]>.05)continue;let i=e.home[r],o=i>=0?i:300;o+=e.water[r]*60,e.fire[r]>0&&(o+=200);for(let t of e.sides())e.lava[r+t]>.05&&(o+=80);let l=e.foeAt[r];l>=0&&l<5&&(o+=(5-l)*9),a&&(o-=Math.hypot(a.x-r%e.w,a.y-Math.floor(r/e.w))*30),(o+=e.rng.next()*.4)<c&&(c=o,s=r)}s>=0?(t.plan=[s],t.act=`run`):t.act=`idle`}var rr=(e,t,n)=>e.diggable(n)&&!(t.hat===`canary`&&x[e.behind(n)?.kind??`vault`].danger),ir=(e,t,n)=>{e.release(t),t.claim=n,e.claims[n]<250&&e.claims[n]++};function ar(e,t,n){let r=0;for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++){let o=t+i*e.w+a;(a||i)&&o!==n&&e.known[o]&&M(e.rock[o])&&(r+=a&&i?1:1.5)}return r<=1.5}function or(e,t){let n=e.cell(t),{w:r,rng:i}=e,a=n%r,o=Math.floor(n/r);for(let n of e.signs)if(n.uses>0&&Math.abs(n.x-a)+Math.abs(n.y-o)<=1&&!(t.habit===`stubborn`&&i.next()<.5)&&(e.follow(t,n,n.x===a&&n.y===o?[]:[e.at(n.x,n.y)]),t.plan.length))return;let s=-1,c=1;for(let r of e.sides()){let i=n+r;N(e.rock[i])&&rr(e,t,i)&&tt[e.rock[i]].gold>c&&(c=tt[e.rock[i]].gold,s=i)}if(s>=0){sr(e,t,s-n),ir(e,t,s),t.plan=[s];return}let l=t.habit===`greedy`?6:2,u=-1,d=l+1;for(let n=-l;n<=l;n++)for(let i=-l;i<=l;i++){let s=Math.abs(i)+Math.abs(n);if(s<2||s>=d||a+i<1||o+n<1||a+i>r-2||o+n>e.h-2)continue;let c=e.at(a+i,o+n);N(e.rock[c])&&rr(e,t,c)&&e.claims[c]<2&&(d=s,u=c)}if(u>=0&&i.next()<.85){let s=u%r-a,c=Math.floor(u/r)-o,l=cr(e,t,n,s,c,i.next()<.5)??cr(e,t,n,s,c,!0)??cr(e,t,n,s,c,!1);if(l){ir(e,t,u),t.plan=l,sr(e,t,l[0]-n);return}}let f=n+t.hx+t.hy*r;if(t.wary!==f&&e.diggable(f)&&!rr(e,t,f)&&(t.wary=f,e.say(t.id,`Tweet!`)),rr(e,t,f)&&e.claims[f]<2&&i.next()<.88&&(ar(e,f,n)||i.next()<.12))ir(e,t,f),t.plan=[f];else{for(let a of i.next()<.5?[1,-1]:[-1,1]){let o=-t.hy*a,s=t.hx*a,c=n+o+s*r;if(rr(e,t,c)&&e.claims[c]<2&&ar(e,c,n)&&i.next()<.6){t.hx=o,t.hy=s,ir(e,t,c),t.plan=[c];return}}ur(e,t,n)}}function sr(e,t,n){t.hx=n===1?1:n===-1?-1:0,t.hy=n===e.w?1:n===-e.w?-1:0,!t.hx&&!t.hy&&(t.hx=1)}function cr(e,t,n,r,i,a){let o=[],s=Math.sign(r),c=Math.sign(i),l=n,u=(n,r)=>{for(let i=0;i<n;i++){if(l+=r,M(e.rock[l])?!e.known[l]||!e.safe(l):!rr(e,t,l))return!1;o.push(l)}return!0};return(a?u(Math.abs(r),s)&&u(Math.abs(i),c*e.w):u(Math.abs(i),c*e.w)&&u(Math.abs(r),s))&&o.length?o:null}var lr={seen:new Int32Array,back:new Int32Array,list:new Int32Array,n:0};function ur(e,t,n){let{rng:r,w:i}=e;lr.seen.length<e.n&&(lr.seen=new Int32Array(e.n),lr.back=new Int32Array(e.n),lr.list=new Int32Array(e.n));let a=++lr.n,{seen:o,back:s,list:c}=lr,l=260+r.int(420),u=0,d=0,f=-1,p=-1,m=-1e9;c[d++]=n,o[n]=a,s[n]=-1;let h=e.sides();for(;u<d&&u<l;){let n=c[u++];for(let i of h){let l=n+i;if(M(e.rock[l])){o[l]!==a&&e.known[l]&&e.safe(l)&&(o[l]=a,s[l]=n,c[d++]=l);continue}if(!rr(e,t,l)||e.claims[l]>1)continue;let h=r.next()*1.5+(N(e.rock[l])?1.4:0)+(ar(e,l,n)?.9:-.8)-e.claims[l]*.8+Math.min(.9,u*.0022)-(e.rock[l]===j.HARD?.8:0);h>m&&(m=h,f=l,p=n)}}if(f<0){e.home[n]>2&&(t.mode=`shoo`,t.t=3);return}let g=[f];for(let e=p;e!==n&&e>=0;e=s[e])g.unshift(e);sr(e,t,f-p),ir(e,t,f),t.plan=g}var F=.05,dr=1.4,fr=.3,pr={lit:10,dark:40},mr=class{setup;rng;flow;w;h;n;hx;hy;rock;cave;caves;braced;known;torch;claims;dmg;noDig;doubt;water;lava;gas;fire;burn;crust;pit;still;cold;cover;home;prey;foeAt;prey2;thief;drops=[];flares=[];miners=[];guards=[];foes=[];lift;nests=[];chests=[];signs=[];bombs=[];jobs=[];gates=[];forts=[];flying=[];cracks=[];gold;paid=0;score=0;time=0;tick=0;lost=0;fallen=[];raidT;raids=0;temper=0;mood=0;bornT=6;veinT=60;thiefT=100;ore0=0;crackT=26;fallT=0;bell=null;aboard=[];ready=!1;beer=!1;cool={};tally={dug:0,plugged:0,nests:0,chests:0,dragon:0,slain:0,tricks:0,floods:0,came:0,held:0,byWater:0,byLava:0,thieves:0,cannon:0,forts:0,dark:0,shut:0,most:0,flown:0};banked={};events=[];alarms=[];over=null;harm={};version=1;x0=0;y0=0;x1;y1;grown=0;ids=1;queue;rim=[];doze=0;constructor(e){this.setup=e,this.rng=new re(e.seed*7919+13);let t=dt(e.recipe,this.rng),n=e.shift?.grow?ft(t,te.w,te.h):t,r=this.n=n.w*n.h;this.x0=n.hx-t.hx,this.y0=n.hy-t.hy,this.x1=this.x0+t.w-1,this.y1=this.y0+t.h-1,this.w=n.w,this.h=n.h,this.hx=n.hx,this.hy=n.hy,this.rock=n.rock,this.cave=n.cave,this.caves=n.caves;let i=()=>new Float32Array(r),a=()=>new Uint8Array(r),o=()=>new Int16Array(r).fill(-1);this.braced=a(),this.known=a(),this.torch=a(),this.claims=a(),this.cover=a(),this.dmg=i(),this.noDig=i(),this.doubt=i(),this.water=i(),this.lava=i(),this.gas=i(),this.fire=i(),this.burn=i(),this.crust=i(),this.pit=i(),this.cold=i(),this.still=i(),this.boreMap=new Int16Array(this.n),this.home=o(),this.prey=o(),this.foeAt=o(),this.prey2=o(),this.thief=o(),this.queue=new Int32Array(r),this.gold=e.gold,this.raidT=e.shift?.raidAt??14,this.lift={x:n.hx,y:n.hy,hp:e.lift,max:e.liftMax,hurt:0};for(let e=0;e<r;e++)this.rock[e]===j.FLOOR&&this.cave[e]<0&&(this.known[e]=1);for(let[e,t]of[[-3,-2],[3,-2],[-3,2],[3,2]])this.torch[this.at(n.hx+e,n.hy+t)]=1;for(let e of this.caves)this.furnish(e);if(this.rim=this.caves.map(e=>this.rimmed(e)),this.up(`map`)&&!e.dark)for(let e of this.caves)e.seen=e.told=!0;this.flow=new at(this),e.shift||(this.flow.runs=Math.min(3,1+(e.floor>>1)));let s=1.4;for(let t of e.crew)t.fighter?this.recruit(this.hx+this.rng.int(3)-1,this.hy+2,-1,t):this.hire(t,s),s+=.22;this.fields(),this.assign();for(let e=0;e<r;e++)this.known[e]&&this.scout(e);this.events.length=0}rimmed(e){let t=new Set;for(let n of e.cells)for(let r of this.sides())!M(this.rock[n+r])&&this.cave[n+r]!==e.id&&t.add(n+r);return[...t]}get lo(){return this.y0*this.w}get hi(){return(this.y1+1)*this.w}hill=null;widen(e,t){let n=this.setup.shift;if(n?.grow)for(let[r,i]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=r>0?this.w-1-this.x1:r<0?this.x0:i>0?this.h-1-this.y1:this.y0;if((r>0?this.x1-e:r<0?e-this.x0:i>0?this.y1-t:t-this.y0)>8||a<14)continue;let o={x0:r>0?this.x1:r<0?this.x0-14+1:this.x0+1,x1:r>0?this.x1+14-1:r<0?this.x0:this.x1-1,y0:i>0?this.y1:i<0?this.y0-14+1:this.y0+1,y1:i>0?this.y1+14-1:i<0?this.y0:this.y1-1};r>0?this.x1+=14:r<0?this.x0-=14:i>0?this.y1+=14:this.y0-=14,this.hill??=ot(new re(this.setup.seed*7919+13));let s=pt(this,o,this.setup.recipe,n.grow,this.hill,this.rng);for(let e of s)this.furnish(e),this.rim[e.id]=this.rimmed(e);for(let e=o.y0;e<=o.y1;e++)for(let t=o.x0;t<=o.x1;t++)N(this.rock[this.at(t,e)])&&this.ore0++;this.grown++,this.version++,this.events.push({k:`grow`,x:Math.max(this.x0+6,Math.min(this.x1-6,e+r*14)),y:Math.max(this.y0+6,Math.min(this.y1-6,t+i*14)),way:r>0?`east`:r<0?`west`:i>0?`south`:`north`})}}id(){return this.ids++}at(e,t){return t*this.w+e}cell(e){return Math.round(e.y)*this.w+Math.round(e.x)}sides(){return[1,-1,this.w,-this.w]}say(e,t){this.events.push({k:`say`,id:e,text:t})}pick(e){return this.rng.pick(e)}up(e){return this.setup.ups[e]}furnish(e){let t=new re(this.setup.seed*31+e.x*101+e.y*977+5),n=(n,r)=>{let i=e.cells.filter(t=>Math.abs(t%this.w-e.x)+Math.abs(Math.floor(t/this.w)-e.y)>1);for(let a=0;a<n&&i.length;a++){let n=i.splice(t.int(i.length),1)[0];this.chests.push({id:this.id(),x:n%this.w,y:Math.floor(n/this.w),gold:r,cave:e.id,by:0})}};if(e.feel=e.kind===`empty`?t.pick([`wet`,`wet`,`warm`,`warm`,`smell`,`noise`,`shine`]):x[e.kind].feel,!this.setup.dark&&e.kind!==`hoard`&&e.kind!==`vault`&&t.next()<.4&&(e.told=!0),e.kind===`empty`){t.next()<.5&&(e.told=!!this.up(`map`)&&!this.setup.dark,this.chests.push({id:this.id(),x:e.x,y:e.y,gold:30+t.int(4)*10,cave:e.id,by:0}));return}if(e.kind===`crystal`){for(let n of e.cells)n!==this.at(e.x,e.y)&&t.next()<.36&&(this.rock[n]=j.GEM);return}if(e.kind===`frost`){for(let t of e.cells)this.cold[t]=1;n(1,140);return}if(e.kind===`lair`){let r=this.foe(`dragon`,e.x,e.y,!0,e.id,t.pick([`fire`,`water`,`earth`]),!0);r.face=1,n(3,150);return}if(e.kind===`vault`&&(this.setup.shift||this.setup.floor>=2)&&t.next()<.45)for(let n=t.next()<.4?2:1;n>0;n--){let n=t.pick(e.cells);this.foe(`kobold`,n%this.w,Math.floor(n/this.w),!0,e.id)}let{rng:r,setup:i}=this,a=this.at(e.x,e.y),o=(t,n)=>{for(let i=0;i<n;i++){let n=r.pick(e.cells);this.foe(t,n%this.w,Math.floor(n/this.w),!0,e.id)}};if(e.kind===`lake`)for(let t of e.cells)this.water[t]=2.2+e.r*1.05;else if(e.kind===`lava`)for(let t of e.cells)this.lava[t]=1.5+e.r*.75;else if(e.kind===`gas`)for(let t of e.cells)this.gas[t]=1.6+e.r*.5;else if(e.kind===`goblins`)this.nests.push({id:this.id(),x:e.x,y:e.y,hp:26,kind:`goblin`,cave:e.id,t:9}),o(`goblin`,Math.round((e.r*1.9+.5)*i.foes)),n(1,70);else if(e.kind===`spiders`)this.nests.push({id:this.id(),x:e.x,y:e.y,hp:16,kind:`spider`,cave:e.id,t:7}),o(`spider`,Math.round((e.r*2.2+.5)*i.foes));else if(e.kind===`crypt`)o(`bones`,Math.round((e.r*1.7+.5)*i.foes)),this.chests.push({id:this.id(),x:e.x,y:e.y,gold:130,cave:e.id,by:0});else if(e.kind===`vault`)this.chests.push({id:this.id(),x:e.x,y:e.y,gold:60+i.floor*8+r.int(5)*15,cave:e.id,by:0});else if(e.kind===`hoard`){this.foe(`dragon`,e.x,e.y,!0,e.id,t.pick([`fire`,`water`,`earth`]));for(let[t,n]of[[-3,0],[3,1],[0,-3],[1,3]])e.cells.includes(a+t+n*this.w)&&this.chests.push({id:this.id(),x:e.x+t,y:e.y+n,gold:150,cave:e.id,by:0});if(i.prize){let t=e.cells.filter(t=>{let n=Math.hypot(t%this.w-e.x,Math.floor(t/this.w)-e.y);return n>2&&n<3.4&&!this.chests.some(e=>this.at(e.x,e.y)===t)})[0]??a;this.chests.push({id:this.id(),x:t%this.w,y:Math.floor(t/this.w),gold:0,cave:e.id,by:0,beer:!0})}}}hire(e=le(this.rng),t=0,n=-1){let r=this.rng.int(4),i=n<0?this.hx+this.rng.int(3)-1:n%this.w,a=n<0?this.hy+2:Math.floor(n/this.w),o={id:this.id(),name:e.name,habit:e.habit,hat:e.hat,look1:e.look,floors:e.floors,x:i,y:a,px:i,py:a,face:Math.PI/2,pace:0,act:`walk`,hp:4,max:4,plan:[],hx:[1,-1,0,0][r],hy:[0,0,1,-1][r],mode:`rest`,t:.2+t,look:this.rng.next()*.3,wet:0,foul:0,dug:e.dug,mined:e.mined??0,order:0,warn:0,warnCave:-1,wary:0,claim:-1,swing:0,chest:0,late:!1,beer:!1,lucky:0};return this.miners.push(o),this.tally.came++,this.tally.most=Math.max(this.tally.most,this.miners.length),this.events.push({k:`born`,x:i,y:a,guard:!1}),o}foe(e,t,n,r,i,a=`fire`,o=!1){let s=g[e],c=e===`dragon`?s.hp*Math.min(1,this.setup.foes)*_[a].hp*(o?v.hp:1):s.hp*(.85+this.setup.foes*.15),l={id:this.id(),kind:e,x:t,y:n,px:t,py:n,face:this.rng.range(0,6.28),pace:0,act:r?`sleep`:`walk`,hp:c,max:c,plan:[],asleep:r,cave:i,gap:this.rng.next(),wet:0,rose:!1,breath:2,lead:0,hurt:0,by:`none`};return e===`dragon`&&(l.breed=a,l.young=o,l.hunt=!r),this.foes.push(l),l}recruit(e,t,n,r=le(this.rng,!0)){let i=Math.max(1,r.level),a=(12+i*3)*(1+.22*this.up(`arms`)),o={id:this.id(),name:r.name,hat:r.hat,look1:r.look,floors:r.floors,dug:r.dug,mined:r.mined??0,x:e,y:t,px:e,py:t,face:Math.PI/2,pace:0,act:`walk`,hp:a,max:a,plan:[],level:i,kills:r.kills,post:n,until:0,gap:0,wet:0,foe:0,lucky:0};return this.guards.push(o),this.assign(),this.events.push({k:`born`,x:e,y:t,guard:!0}),o}opener=`other`;openBy=``;open(e,t,n=1,r=t?`dwarf`:`other`){this.opener=r,this.openBy=t?.name.split(` `)[0]??``;let i=this.rock[e],a=e%this.w,o=Math.floor(e/this.w);if(M(i)||i===j.EDGE||i===j.HOME||i===j.SOLID)return;i===j.GATE&&(this.gates=this.gates.filter(t=>this.at(t.x,t.y)!==e)),this.rock[e]=j.FLOOR,this.braced[e]=0,this.dmg[e]=0,this.burn[e]=0,this.version++;let s=nt(i)?Math.round(tt[i].gold*n):0;t&&s>2&&(t.hat===`crown`||this.up(`nose`)&&this.rng.next()<.25*this.up(`nose`))&&(s*=2);let c=!!t&&N(i)&&this.water[this.cell(t)]>.05;c&&(s=Math.round(s*1.5)),t&&(t.dug++,t.mined=(t.mined??0)+s,s>=20&&this.rng.next()<.6&&this.say(t.id,this.pick(C.rich))),nt(i)&&t&&(this.tally.dug++,this.vex(.0022)),this.earn(s,!0),this.events.push({k:`dug`,x:a,y:o,rock:i,gold:s,...c?{wash:c}:{}}),this.join(e),this.known[e]&&(this.widen(a,o),this.scout(e)),this.known[e]&&this.gas[e]<.1&&!this.torchNear(e,5.2)&&(this.torch[e]=1)}knows(e){return e.open||!!e.told||e.kind===`hoard`&&e.seen}feel(e){return e.feel??x[e.kind].feel}hollow(e){let t=this.cave[e];if(t<0||this.known[e]||this.setup.dark)return!1;let n=this.caves[t];return!n.sealed&&!this.knows(n)}shows(e){if(this.known[e])return!0;let t=this.cave[e];return t<0?!this.setup.dark:!this.setup.dark&&(this.caves[t].sealed||this.knows(this.caves[t]))}scout(e){if(this.setup.dark)return;let t=e%this.w,n=Math.floor(e/this.w);for(let e of this.caves)!e.seen&&Math.hypot(e.x-t,e.y-n)<e.r*2.4+8&&e.cells.some(e=>Math.hypot(e%this.w-t,Math.floor(e/this.w)-n)<4.3)&&(e.seen=!0,this.events.push({k:`scout`,x:e.x,y:e.y,cave:e.id}))}torchNear(e,t){let n=e%this.w,r=Math.floor(e/this.w),i=Math.floor(t);for(let e=Math.max(0,r-i);e<=Math.min(this.h-1,r+i);e++)for(let a=Math.max(0,n-i);a<=Math.min(this.w-1,n+i);a++)if(this.torch[this.at(a,e)]&&Math.hypot(a-n,e-r)<=t)return!0;return!1}join(e){let t=this.sides().filter(t=>M(this.rock[e+t]));if(!t.some(t=>this.known[e+t]))return;this.known[e]=1;let n=t.filter(t=>!this.known[e+t]).map(t=>e+t),r=new Set;for(let e of n)this.known[e]=1;for(;n.length;){let e=n.pop();this.cave[e]>=0&&r.add(this.cave[e]);for(let t of this.sides())M(this.rock[e+t])&&!this.known[e+t]&&(this.known[e+t]=1,n.push(e+t))}for(let t of r)this.breach(this.caves[t],e)}burst(e){for(let t of this.sides()){let n=this.caves[this.cave[e+t]];if(n&&!n.open&&!n.sealed&&M(this.rock[e+t])){this.opener=`digger`,this.openBy=``,this.known[e]=1;for(let e of n.cells)this.known[e]=1;this.breach(n,e)}}}boreAt=-9;boreMap;boring(){if(this.time-this.boreAt<1&&this.time>=this.boreAt)return this.boreMap;this.boreAt=this.time;let e=this.boreMap;e.fill(-1);let t=[this.at(this.hx,this.hy)];e[t[0]]=0;for(let n=0;n<t.length;n++)for(let r of this.sides()){let i=t[n]+r,a=this.rock[i];e[i]>=0||!(a===j.HOME||(M(a)?this.water[i]<.5&&this.lava[i]<.05:nt(a)&&!this.braced[i]))||[0,...this.sides()].some(e=>{let t=this.caves[this.cave[i+e]];return!!t&&!t.open&&!t.sealed})||(e[i]=e[t[n]]+1,t.push(i))}return e}breach(e,t){if(e.open)return;e.open=!0,e.seen=!0;let n=t%this.w,r=Math.floor(t/this.w);if((e.kind===`lake`||e.kind===`lava`)&&this.tally.floods++,this.events.push({k:`breach`,x:n,y:r,cave:e.id,by:this.opener,who:this.openBy}),this.opener!==`digger`){let t=e.told?pr.lit:pr.dark;this.earn(t),e.told||this.tally.dark++,this.events.push({k:`pay`,x:n,y:r,gold:t,why:`found`})}e.kind===`hoard`&&(this.doze=50);for(let t of this.foes)t.cave===e.id&&t.asleep&&t.kind!==`dragon`&&(t.asleep=!1,t.act=`idle`,t.gap=.3+this.rng.next()*(t.kind===`bones`?2.5:.8));if(e.kind===`mushrooms`&&this.locals(e).forEach((e,t)=>this.hire(e.mate,.6+t*.4,e.at)),e.kind===`lost`){let t=2+ +(this.rng.next()<.4);for(let n=0;n<t;n++){let t=this.rng.pick(e.cells);this.recruit(t%this.w,Math.floor(t/this.w),-1,{...le(this.rng,!0),level:2,kills:3})}this.earn(40),this.events.push({k:`pay`,x:e.x,y:e.y,gold:40,why:`rescue`})}}locals(e){let t=new re(this.setup.seed*31+e.id*101+7),n=this.at(e.x,e.y),r=[n-1,n+1,n+this.w,n-this.w].filter(t=>e.cells.includes(t));for(;r.length<2;)r.push(n);return[0,1].map(e=>({mate:le(t),at:r[e]}))}become(e,t,n){let r=e%this.w,i=Math.floor(e/this.w);if(this.rock[e]=t,this.version++,this.events.push({k:n,x:r,y:i}),this.cover[e]=0,M(t))this.join(e);else{this.known[e]=0,this.torch[e]=0,this.dmg[e]=0,this.gates=this.gates.filter(t=>this.at(t.x,t.y)!==e);for(let t of[...this.miners,...this.guards])if(this.cell(t)===e){let r=this.sides().find(t=>M(this.rock[e+t])&&this.lava[e+t]<.1);r===void 0?this.kill(t,n===`freeze`?`cold`:`lava`):(t.x=(e+r)%this.w,t.y=Math.floor((e+r)/this.w),t.plan=[])}for(let t of this.foes)this.cell(t)===e&&t.kind!==`dragon`&&(t.hp=0,t.by=n===`freeze`?`cold`:`lava`)}}flash(e,t){let n=e%this.w,r=Math.floor(e/this.w);this.events.push({k:`flame`,x:n,y:r,strong:t}),this.torch[e]=0,this.byDrill(n,r)&&this.batter(t?2.5:1.2,`fire`);for(let e of[...this.miners])Math.abs(e.x-n)<.75&&Math.abs(e.y-r)<.75&&(e.hp-=t?99:dr,e.hp<=0&&this.kill(e,`fire`));for(let e of[...this.guards])Math.abs(e.x-n)<.75&&Math.abs(e.y-r)<.75&&(e.hp-=5,e.hp<=0&&this.kill(e,`fire`));for(let e of this.foes)Math.abs(e.x-n)<.75&&Math.abs(e.y-r)<.75&&e.kind!==`dragon`&&(e.hp-=7,e.by=`fire`);if(t)for(let t of this.sides()){let n=e+t,r=this.rock[n];(nt(r)||r===j.WALL)&&!this.braced[n]&&r!==j.HARD&&this.rng.next()<(N(r)?.6:.3)&&this.open(n,null,N(r)?1:.5,`gas`)}}gushes(e){return e.kind===`lake`&&e.open&&M(this.rock[this.at(e.x,e.y)])&&this.water[this.at(e.x,e.y)]<1.9+e.r*1.05}force(){return 3*(this.setup.shift?1:Math.min(1,.3+this.setup.floor*.14))}springs(){for(let e of this.caves)if(this.gushes(e)){let t=e.cells.filter(e=>M(this.rock[e]));for(let e of t)this.water[e]+=this.force()/10/t.length}}flare(e,t,n){this.flares.some(n=>Math.hypot(n.x-e,n.y-t)<7)||(this.flares.push({x:e,y:t,t:n}),this.events.push({k:`flare`,x:e,y:t}))}leaks(){for(let e of this.caves)if(e.kind===`gas`&&e.open&&!e.sealed&&!e.cells.some(e=>this.fire[e]>0)){let t=1.1+e.r*.25;for(let n of e.cells)M(this.rock[n])&&this.gas[n]<t&&(this.gas[n]=Math.min(t,this.gas[n]+fr/2))}if(this.flow.foul||this.flares.length){for(let e=this.lo;e<this.hi;e++)if(this.gas[e]>.22&&this.known[e]&&(this.torch[e]||this.byDrill(e%this.w,Math.floor(e/this.w)))){let t=e%this.w,n=Math.floor(e/this.w);this.flare(t,n,5)}}}stepFlares(){for(let e of this.flares)e.t-=F;let e=this.flares.filter(e=>e.t<=0);if(e.length){this.flares=this.flares.filter(e=>e.t>0);for(let t of e){let e=this.at(t.x,t.y);this.gas[e]>.05&&this.flow.light(e)}}}steam(e){this.events.push({k:`steam`,x:e%this.w,y:Math.floor(e/this.w)})}blast(e,t,n){let r=n+.75,i=n<1;this.events.push({k:`boom`,x:e,y:t,r:i?.9:r});for(let r=t-n;r<=t+n;r++)for(let a=e-n;a<=e+n;a++){if(!this.inside(a,r)||n>1&&Math.hypot(a-e,r-t)>2.3)continue;let o=this.at(a,r),s=this.rock[o];!M(s)&&s!==j.HOME&&s!==j.EDGE&&s!==j.SOLID&&this.open(o,null,.5,`blast`),this.torch[o]=0,this.cover[o]=0,this.gates=this.gates.filter(e=>this.at(e.x,e.y)!==o),this.gas[o]>.05&&this.flow.light(o),M(this.rock[o])&&!this.byDrill(a,r)&&!this.chests.some(e=>e.x===a&&e.y===r)&&(this.pit[o]=Math.max(this.rock[o]===j.PIT?this.pit[o]:0,i?10:6),this.rock[o]=j.PIT,this.version++)}this.vex(i?.15:.4);let a=(n,i=.1)=>Math.hypot(n.x-e,n.y-t)<=r+i;for(let e of[...this.miners])a(e)&&this.kill(e,`blast`);for(let e of[...this.guards])a(e)&&(e.hp-=11,e.hp<=0&&this.kill(e,`blast`));for(let e of this.foes)a(e,e.kind===`dragon`?1.4:.3)&&this.hurt(e,e.kind===`dragon`?(i?12:26)*(e.breed===`earth`?2:1):16,null,`blast`),e.kind===`dragon`&&e.asleep&&a(e,6)&&this.wake(e);for(let n of this.caves)if(n.kind===`crystal`&&n.open&&Math.hypot(n.x-e,n.y-t)<n.r+r+2)for(let e=0;e<6;e++)this.loosen(n);for(let e of this.nests)a(e,.6)&&(e.hp-=i?12:22);for(let e of[...this.forts])a(e,.2)&&this.ruin(e);a(this.lift,1.2)&&this.batter(i?10:24,`blast`)}byDrill(e,t){return Math.max(Math.abs(e-this.hx),Math.abs(t-this.hy))<=2}batter(e,t){let n=this.lift;this.harm[t]=(this.harm[t]??0)+Math.min(e,Math.max(0,n.hp)),n.hp-=e,n.hurt=1,this.events.push({k:`liftHurt`})}vex(e){this.setup.shift||(this.temper=Math.max(0,Math.min(10,this.temper+(e>0?e*this.setup.rate*(1-.25*this.up(`nerves`)):e))))}earn(e,t=!1){let n=t?Math.min(e,this.setup.quota-this.paid):0;this.paid+=n,this.gold+=e-n,this.score+=e}kill(e,t){let n=this.miners.indexOf(e),r=this.guards.indexOf(e);if(n<0&&r<0||e.lucky>0&&t!==`left`)return;if(e.hat===`bucket`&&t!==`left`){if(e.hat=``,e.lucky=5,e.hp=e.max,e.wet=0,n>=0){let t=e;t.foul=0,this.release(t),t.plan=[],t.order=0,t.mode=`flee`,t.t=4}this.say(e.id,this.pick(C.saved)),this.events.push({k:`saved`,id:e.id,x:e.x,y:e.y});return}if(n>=0){let t=e;this.release(t),this.miners.splice(n,1),t.beer&&this.dropBeer(t)}else this.guards.splice(r,1),this.assign();this.lost++,this.up(`cover`)&&(this.gold+=100);let i=this.pick(S[t]);this.fallen.push({name:e.name,how:i,doom:t,t:this.time,dug:e.dug}),this.events.push({k:`died`,x:e.x,y:e.y,name:e.name,how:i,doom:t,guard:r>=0})}dropBeer(e){let t=this.cell(e),n=new Set([t]),r=[t],i=this.at(this.hx,this.hy+2);for(let e=0;e<r.length&&e<900;e++){let t=r[e];if(this.known[t]&&this.safe(t)){i=t;break}for(let e of this.sides())M(this.rock[t+e])&&!n.has(t+e)&&(n.add(t+e),r.push(t+e))}this.chests.push({id:this.id(),x:i%this.w,y:Math.floor(i/this.w),gold:0,cave:-1,by:0,beer:!0})}wake(e=null){e||(this.doze=0);for(let t of this.foes)t.kind===`dragon`&&t.asleep&&(e?t===e:!t.young)&&(t.asleep=!1,t.hunt=!!t.young,t.act=`idle`,t.gap=.8,this.events.push({k:`wake`,x:t.x,y:t.y,kind:t.kind}))}hurt(e,t,n=null,r=`guard`){if(e.hp-=t,e.hurt=.2,e.by=r,e.asleep&&=(e.kind===`dragon`&&this.wake(e),!1),e.hp<=0&&n){n.kills++;let e=n.kills>=9?3:n.kills>=3?2:1;e>n.level&&(n.level=e,n.max+=4,n.hp=n.max,this.events.push({k:`level`,id:n.id}))}}release(e){if(e.claim>=0&&(this.claims[e.claim]&&this.claims[e.claim]--,e.claim=-1),e.job){let t=this.jobs.find(t=>t.id===e.job);t&&(t.by=0),e.job=0}if(e.chest){let t=this.chests.find(t=>t.id===e.chest);t&&(t.by=0,t.wait=this.time+1.5),e.chest=0}}go(e,t,n){let r=t%this.w,i=Math.floor(t/this.w),a=r-e.x,o=i-e.y,s=Math.hypot(a,o),c=n*F;if(s>.001){let t=Math.atan2(o,a)-e.face;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;e.face+=t*.35}return e.pace+=c*5.4,s<=c?(e.x=r,e.y=i,!0):(e.x+=a/s*c,e.y+=o/s*c,!1)}hole(e){return this.rock[e]===j.PIT&&!this.cover[e]}safe(e){return M(this.rock[e])&&!this.hole(e)&&this.water[e]<.42&&this.lava[e]<.06&&this.fire[e]<=0}diggable(e){return this.told(e)&&this.rock[e]!==j.ICE&&this.doubt[e]<this.time}told(e){return nt(this.rock[e])&&!this.braced[e]&&this.noDig[e]<this.time&&!(this.bombs.length&&this.bombs.some(t=>t.wait&&this.at(t.x,t.y)===e))}above(e,t){return this.rock[t]===j.PIT?e[t]-this.pit[t]:e[t]}wade(e){return M(this.rock[e])&&!this.hole(e)&&this.lava[e]<.06&&this.fire[e]<=0}behind(e){for(let t of this.sides()){let n=e+t;if(this.cave[n]>=0&&!this.known[n]){let e=this.caves[this.cave[n]];if(!e.open&&!e.sealed)return e}}return null}fill(e,t,n,r=9999){let i=this.queue,{w:a}=this;e.fill(-1);let o=0,s=0;for(let n of t)e[n]<0&&(e[n]=0,i[s++]=n);for(;o<s;){let t=i[o++],c=e[t]+1;if(c>r)break;for(let r of[1,-1,a,-a]){let a=t+r;a>=0&&a<this.n&&e[a]<0&&n(a)&&(e[a]=c,i[s++]=a)}}}around(e,t,n){let r=[];for(let i=-n;i<=n;i++)for(let a=-n;a<=n;a++)Math.max(Math.abs(a),Math.abs(i))===n&&r.push(this.at(e+a,t+i));return r}siege=0;fields(){this.siege=this.foes.filter(e=>!e.asleep&&e.kind!==`dragon`&&e.kind!==`kobold`&&Math.abs(e.x-this.hx)<5.5&&Math.abs(e.y-this.hy)<5.5).length;let e=this.around(this.hx,this.hy,2);this.fill(this.home,e.filter(e=>this.safe(e)),e=>this.safe(e));let t=this.foes.filter(e=>!e.asleep),n=(e,t,n)=>{t.length?this.fill(e,t.map(e=>this.cell(e)),e=>M(this.rock[e]),n):e[0]!==-2&&(e.fill(-1),e[0]=-2)};if(n(this.foeAt,t.filter(e=>e.kind!==`kobold`),34),n(this.thief,t.filter(e=>e.kind===`kobold`),20),!t.length)return;let r=[...[...this.miners,...this.guards].map(e=>this.cell(e)),...e.filter(e=>M(this.rock[e]))],i=e=>M(this.rock[e])&&this.water[e]<.6&&this.lava[e]<.06;this.fill(this.prey,r,i),t.some(e=>this.prey[this.cell(e)]<0)&&this.fill(this.prey2,r,e=>i(e)||this.rock[e]===j.WALL||this.rock[e]===j.BLOCK||this.rock[e]===j.GATE)}reach(e,t,n,r,i=-1){let a=new Map([[e,0]]),o=new Map([[e,-1]]),s=[[0,e]];for(;s.length;){let[e,c]=s[0],l=s.pop();if(s.length){s[0]=l;for(let e=0;;){let t=e,n=e*2+1,r=n+1;if(n<s.length&&s[n][0]<s[t][0]&&(t=n),r<s.length&&s[r][0]<s[t][0]&&(t=r),t===e)break;[s[e],s[t]]=[s[t],s[e]],e=t}}if(!(e>a.get(c))){if(r(c))break;for(let r of this.sides()){let l=c+r,u=M(this.rock[l]);if(u?!(this.known[l]||i>=0&&this.cave[l]===i)||!this.safe(l):!t||!nt(this.rock[l])||this.braced[l]||i!==-1&&(!this.diggable(l)||(this.behind(l)?.id??i)!==i||this.sides().some(e=>M(this.rock[l+e])&&this.known[l+e]&&(this.above(this.water,l+e)>.3||this.above(this.lava,l+e)>.05))))continue;let d=e+(u?1:2+tt[this.rock[l]].secs*2);if(!(d>n||d>=(a.get(l)??1e9))){a.set(l,d),o.set(l,c),s.push([d,l]);for(let e=s.length-1;e>0;){let t=e-1>>1;if(s[t][0]<=s[e][0])break;[s[t],s[e]]=[s[e],s[t]],e=t}}}}}return o}reach2(e,t){let n=new Map([[t,-1]]),r=[t];for(let t=0;t<r.length&&t<500;t++){let i=r[t];if(i===e)return n.get(i);for(let e of this.sides())M(this.rock[i+e])&&!n.has(i+e)&&(n.set(i+e,i),r.push(i+e))}return-1}way(e,t){let n=[];for(let r=e.get(t)??-1;r>=0;r=e.get(r)??-1)n.push(r);return n}has(e){return this.setup.tools.includes(l[e].under??e)}shoutSize(){return 3.6+this.up(`lungs`)*.9}coolTime(e){return e===`shout`?l.shout.cool-this.up(`lungs`)*1.6:l[e].cool}price(e){return e===`guard`?l.guard.cost+this.guards.length*25:e===`post`?l.post.cost+this.forts.length*o.more:e===`cannon`?l.cannon.cost+this.forts.filter(e=>e.gun).length*o.gunMore:e===`bomb`?l.bomb.cost-20*this.up(`powder`):e===`stick`?l.stick.cost-8*this.up(`powder`):l[e].cost}fort(e,t){return this.forts.find(n=>n.x===e&&n.y===t)}gunAt(e,t){return this.forts.find(n=>n.gun&&n.x===e&&(n.y===t||n.y===t+1))??null}costAt(e,t,n){return this.price(e)-(e===`cannon`&&this.fort(t,n)?o.off:0)}inside(e,t){return e>0&&t>0&&e<this.w-1&&t<this.h-1}refuse(e,t,n){if(this.over)return`It is over.`;if(!this.has(e))return`You do not have that yet.`;if(!this.inside(t,n))return`That is off the map.`;if((this.cool[e]??0)>0)return`Not ready yet.`;let r=this.at(t,n),i=this.rock[r],a=e===`plug`&&this.plugged(r),o=this.costAt(e,t,n);if(this.bell&&(e===`guard`||e===`sign`))return`The bell has rung. Everybody is going home.`;if(!a&&this.gold<o)return`You need ${o} gold.`;if(e===`plug`&&this.cave[r]>=0&&!this.shows(r))return`It sounds hollow here. Plug the rock around it.`;if(e===`plug`&&!a&&!nt(i)){if(i===j.PIT&&this.cover[r])return`There is a pitfall here.`;if(this.gates.some(e=>e.x===t&&e.y===n))return`There is a gate here.`;if(this.fort(t,n))return`There is an outpost here.`;if(i===j.SOLID)return`This is closed for good.`;if(i!==j.FLOOR&&i!==j.PIT)return`Nobody can dig here anyway.`;if(this.water[r]>.42)return`The water is too deep here. Plug the tunnel ahead of it.`;if(this.lava[r]>.1)return`There is lava here. Plug the tunnel ahead of it.`;if(this.foes.some(e=>!e.asleep&&Math.abs(e.x-t)<.8&&Math.abs(e.y-n)<.8))return`Something is standing there.`;if(Math.max(Math.abs(t-this.hx),Math.abs(n-this.hy))<=2)return`That would block the drill.`}if(e===`charge`||e===`gate`||e===`trap`||e===`post`||e===`cannon`){let a=this.fort(t,n),o=M(i)?this.known[r]>0:nt(i)&&this.sides().some(e=>M(this.rock[r+e])&&this.known[r+e]);if(this.bell)return`The bell has rung. Everybody is going home.`;if(this.jobs.some(e=>e.x===t&&e.y===n)||this.handle(t,n)||a&&(e!==`cannon`||a.gun))return`There is already something here.`;if(this.byDrill(t,n)||i===j.HOME)return`Not this close to the drill.`;if(e===`trap`&&(i!==j.FLOOR||!o))return`A pitfall needs a tunnel floor.`;if(!o||i===j.PIT)return i===j.PIT?`There is a hole here.`:`Pick a tunnel, or rock right beside one.`;if(this.water[r]>.42||this.lava[r]>.06)return`Nobody is going to stand in that.`;if(e===`post`||e===`cannon`){let e=e=>e===a||Math.max(Math.abs(e.x-t),Math.abs(e.y-n))>3;if(this.cover[r])return`There is a pitfall here.`;if(!this.forts.every(e)||!this.jobs.filter(e=>e.tool===`post`||e.tool===`cannon`).every(e))return`Too close to the other outpost.`;if(!M(i)&&this.behind(r))return`It sounds hollow here. Not a good place for beds.`}}if(e===`bomb`||e===`stick`){if(i===j.HOME||i===j.EDGE||i===j.SOLID)return`Not there.`;if(this.bombs.some(e=>e.x===t&&e.y===n))return`There is already dynamite here.`}return e===`guard`&&(!M(i)||!this.known[r])?`Pick a tunnel they can walk to.`:null}pay(e){this.gold-=this.price(e);let t=this.coolTime(e);t&&(this.cool[e]=t)}shout(e,t){if(this.refuse(`shout`,e,t))return!1;this.pay(`shout`);let n=this.shoutSize(),r=0;for(let i of this.miners)Math.hypot(i.x-e,i.y-t)<=n&&(r++,this.release(i),i.plan=[],i.order=0,i.mode=`shoo`,i.t=3.6+this.rng.next(),i.warn=0,i.late=!1,r<6&&this.say(i.id,this.pick(C.shout)));this.keepOut(e,t,n,20);let i=this.guards.length>0&&!this.bell&&(this.foes.some(n=>!n.asleep&&Math.hypot(n.x-e,n.y-t)<9)||this.nests.some(n=>this.known[this.at(n.x,n.y)]&&Math.hypot(n.x-e,n.y-t)<7));if(i){let n=this.nearOpen(e,t);if(n>=0)for(let e of this.guards)e.post=n,e.until=this.time+25,e.plan=[]}return this.events.push({k:`shout`,x:e,y:t,r:n,heard:r,fight:i}),!0}nearOpen(e,t){let n=-1,r=5;for(let i=-4;i<=4;i++)for(let a=-4;a<=4;a++)if(this.inside(e+a,t+i)){let o=this.at(e+a,t+i),s=Math.hypot(a,i);s<r&&this.known[o]&&this.safe(o)&&(r=s,n=o)}return n}keepOut(e,t,n,r,i=this.noDig){for(let a=Math.floor(t-n);a<=t+n;a++)for(let o=Math.floor(e-n);o<=e+n;o++)this.inside(o,a)&&Math.hypot(o-e,a-t)<=n&&(i[this.at(o,a)]=Math.max(i[this.at(o,a)],this.time+r))}sign(e,t,n,r,i=8){let a=[this.at(e,t)];for(let o=1;o<=Math.min(24,i);o++){let i=e+n*o,s=t+r*o;if(!this.inside(i,s))break;a.push(this.at(i,s))}return this.route(a)}route(e){let t=e[0]%this.w,n=Math.floor(e[0]/this.w),r=(e[1]??e[0]+1)-e[0],i=r===1?1:r===-1?-1:0,a=i?0:r>0?1:-1;if(this.refuse(`sign`,t,n))return!1;let o=this.at(t,n);if(this.rock[o]===j.EDGE||this.rock[o]===j.HOME)return!1;this.pay(`sign`);let s={id:this.id(),x:t,y:n,dx:i,dy:a,path:e.slice(0,40),uses:5,until:this.time+30};this.signs.push(s),this.signs.length>12&&this.signs.shift();for(let e of s.path)this.noDig[e]=0;let c=new Map;for(let e of this.miners)if(e.mode!==`flee`&&!e.order&&!e.job){let t=this.cell(e),n=c.get(t);n?n.push(e):c.set(t,[e])}let l=[],u=this.reach(o,!0,130,e=>{for(let t of c.get(e)??[])l.length<3&&l.push(t);return l.length>=3});for(let e of l)e.mode=`work`,this.release(e),this.follow(e,s,this.way(u,this.cell(e)));return this.events.push({k:`sign`,x:t,y:n,came:l.length}),!0}follow(e,t,n){let r=e.habit===`stubborn`&&this.rng.next()<.4?-1:1;r<0&&this.say(e.id,this.pick(C.stubborn)),t.uses--,e.order=t.id,e.plan=n,e.wary=0;for(let n=1,i=t.path[0];n<t.path.length;n++){let a=(t.path[n]-t.path[n-1])*r;if((i+=a)<0||i>=this.n||!this.inside(i%this.w,Math.floor(i/this.w))||this.rock[i]===j.EDGE)break;e.plan.push(i),e.hx=a===1?1:a===-1?-1:0,e.hy=e.hx?0:Math.sign(a)}}plugged(e){return this.braced[e]>0||this.rock[e]===j.WALL||this.rock[e]===j.BLOCK||this.rock[e]===j.GATE}plug(e,t,n=null){if(this.refuse(`plug`,e,t))return null;let r=this.at(e,t),i=this.rock[r],a=this.plugged(r);return n!==null&&n===a?null:i===j.PIT?(this.pay(`plug`),this.pit[r]=0,this.water[r]=this.lava[r]=0,this.become(r,j.FLOOR,`full`),!0):nt(i)?(a||this.pay(`plug`),this.braced[r]=+!a,this.version++,this.events.push({k:`brace`,x:e,y:t,on:!a}),!a):a?(i===j.GATE&&(this.gates=this.gates.filter(n=>n.x!==e||n.y!==t),this.known[r]=1),this.rock[r]=j.FLOOR,this.burn[r]=0,this.version++,this.events.push({k:`wall`,x:e,y:t,on:!1}),this.join(r),!1):(this.pay(`plug`),this.wall(r),!0)}wall(e){let t=e%this.w,n=Math.floor(e/this.w);this.rock[e]=this.up(`mason`)?j.BLOCK:j.WALL,this.torch[e]=this.dmg[e]=this.pit[e]=this.cover[e]=0,this.version++,this.aside(e);for(let t of[...this.miners,...this.guards])this.cell(t)===e&&this.nudge(t,e);this.events.push({k:`wall`,x:t,y:n,on:!0})}aside(e){for(let t of[this.water,this.lava])if(t[e]>0){let n=-1;for(let r of this.sides())M(this.rock[e+r])&&(n<0||t[e+r]>t[n])&&(n=e+r);n>=0&&t[n]>.02&&(t[n]+=t[e]),t[e]=0}}nudge(e,t){let n=this.sides().filter(e=>M(this.rock[t+e])&&!this.hole(t+e)).sort((e,n)=>(this.home[t+e]<0?999:this.home[t+e])-(this.home[t+n]<0?999:this.home[t+n]))[0];n!==void 0&&(e.x=(t+n)%this.w,e.y=Math.floor((t+n)/this.w),e.plan=[])}closable(e,t){let n=this.inside(e,t)?this.caves[this.cave[this.at(e,t)]]:void 0;return!n||n.sealed||n.kind===`hoard`||!this.has(`plug`)?null:n.open?x[n.kind].danger&&!this.rim[n.id].some(e=>this.rock[e]===j.GATE)&&this.gapsOf(n).length&&!this.inThere(this.pocket(n)?.cells??n.cells)?n:null:this.setup.dark||n.told&&!x[n.kind].danger?null:n}leak(e,t){let n=e.kind===`lake`?this.water:e.kind===`lava`?this.lava:null,r=e=>!!n&&n[e]>.04&&M(this.rock[e])&&this.rock[e]!==j.PIT,i=e=>this.cave[e]>=0&&this.caves[this.cave[e]].kind===`hoard`,a=new Set(e.cells),o=[...e.cells],s=new Set,c=new Set,l=14,u=!1,d=e=>{a.add(e),o.push(e)};for(let e=0;e<o.length;e++){let f=o[e];Math.max(Math.abs(f%this.w-this.hx),Math.abs(Math.floor(f/this.w)-this.hy))<=3&&(u=!0);for(let e of this.sides()){let o=f+e,p=this.rock[o];if(!(a.has(o)||p===j.PIT)){if(p===j.GATE||p===j.HOME){if(t)return null;u=!0}else if(M(p)){if(r(o)&&!i(o))d(o);else if(!t)c.add(this.fort(o%this.w,Math.floor(o/this.w))?f:o);else{if(this.cave[o]>=0||l--<=0)return null;d(o)}}else if(nt(p)&&!this.braced[o]&&s.add(o),n&&(p===j.WALL||p===j.BLOCK||p===j.GLASS||p===j.ICE))for(let e of this.sides())!a.has(o+e)&&r(o+e)&&this.cave[o+e]<0&&d(o+e)}}}return{cells:o,gaps:[...s],exits:[...c],near:u}}pocket(e){return this.leak(e,!0)}shutting(e){let t=this.pocket(e);if(t)return{gaps:t.gaps,all:!0,out:t.cells.length-e.cells.length};let n=this.leak(e,!1),r=n.cells.length-e.cells.length;return!n.near&&!this.inThere(n.cells)?{gaps:[...n.exits,...n.gaps],all:!0,out:r}:{gaps:this.rim[e.id].filter(e=>M(this.rock[e])?this.rock[e]!==j.PIT:nt(this.rock[e])&&!this.braced[e]).sort((e,t)=>Number(M(this.rock[t]))-Number(M(this.rock[e]))),all:r===0,out:r}}gapsOf(e){return e.open?this.shutting(e).gaps:this.rim[e.id].filter(e=>nt(this.rock[e])&&!this.braced[e])}gapPrice(e){return this.price(`plug`)*(e.open&&!this.pocket(e)?2:1)}closeCost(e){return this.gapsOf(e).length*this.gapPrice(e)}prizeOf(e){return e.cells.length*5}closeCave(e){let t=e=>this.miners.reduce((t,n)=>Math.min(t,Math.hypot(n.x-e%this.w,n.y-Math.floor(e/this.w))),1e9),n=this.gapsOf(e).map(e=>[t(e),e]).sort((e,t)=>e[0]-t[0]);if(e.open){let t=0,n=this.gapPrice(e);for(let r of this.gapsOf(e)){if(this.gold<n)break;this.gold-=n,M(this.rock[r])?this.wall(r):(this.braced[r]=1,this.version++,this.events.push({k:`brace`,x:r%this.w,y:Math.floor(r/this.w),on:!0})),t++}return t}let r=0;for(let[,e]of n){if(this.plug(e%this.w,Math.floor(e/this.w),!0)===null)break;r++}return r}bomb(e,t,n=`bomb`){return!this.refuse(n,e,t)&&(this.pay(n),this.bombs.push({id:this.id(),x:e,y:t,t:3,size:n===`stick`?0:this.up(`powder`)?2:1}),this.events.push({k:`fuse`,x:e,y:t}),!0)}guard(e,t){if(this.refuse(`guard`,e,t))return!1;this.pay(`guard`);let n=this.around(this.hx,this.hy,2),r=[this.at(this.hx,this.hy+2),...n].find(e=>this.safe(e))??this.at(this.hx,this.hy+2),i=this.recruit(r%this.w,Math.floor(r/this.w),this.at(e,t)),a=this.fortNear(e,t);return a||this.byDrill(e,t)?(i.post=-1,a&&(i.base=a.id,i.told=!0)):i.until=this.time+30,this.assign(),!0}fortNear(e,t){return this.fort(e,t)??this.forts.find(n=>Math.max(Math.abs(n.x-e),Math.abs(n.y-t))<=1)}assign(){let e=[0,...this.forts.map(e=>e.id)],t=new Map(e.map(e=>[e,0])),n=[];for(let e of this.guards)t.has(e.base??0)||(e.base=void 0,e.told=!1,e.beat=void 0),e.told?t.set(e.base,t.get(e.base)+1):n.push(e);let r=new Map(e.map(e=>[e,0]));for(let i=0,a=n.length;a>0;i++)for(let n of e)for(let e=i?1:2;e>0&&a>0;e--)t.get(n)>0?t.set(n,t.get(n)-1):(r.set(n,r.get(n)+1),a--);let i=n.filter(e=>{let t=e.base,n=t===void 0?0:r.get(t);return!n||(r.set(t,n-1),!1)});for(let t of e)for(let e=r.get(t);e>0;e--){let e=this.forts.find(e=>e.id===t)??this.lift,n=i.sort((t,n)=>Math.hypot(t.x-e.x,t.y-e.y)-Math.hypot(n.x-e.x,n.y-e.y)).shift();n&&(n.base=t,n.beat=void 0)}}riders(e){let t=this.guards.filter(t=>!t.ride&&(t.base===e.id&&(t.post<0||t.until>0)||Math.hypot(t.x-e.x,t.y-e.y)<3));if(t.length){let n=this.reach(this.at(e.x,e.y),!1,500,()=>!1),r=t.filter(e=>n.has(this.cell(e)));if(r.length)return r}let n=new Map,r=[];for(let e of this.miners)e.ride||e.beer||e.job||e.chest||e.mode===`flee`||n.set(this.cell(e),e);return this.reach(this.at(e.x,e.y),!1,160,e=>{let t=n.get(e);return t&&r.push(t),r.length>=2}),r}refuseShot(e,t,n){if(this.over)return`It is over.`;if(this.bell)return`The bell has rung. Everybody is going home.`;if(!this.inside(t,n))return`That is off the map.`;let r=this.at(t,n),i=Math.hypot(t-e.x,n-e.y);return!M(this.rock[r])||!this.known[r]||!this.shows(r)?`They need a tunnel or an open cave to land in.`:i>o.throw?`Too far for the cannon.`:i<3?`They can walk that.`:!this.wade(r)||this.rock[r]===j.HOME?`Nobody wants to land in that.`:this.riders(e).length?null:`Nobody is near enough to climb in.`}launch(e,t,n){return!e.gun||this.refuseShot(e,t,n)?!1:(this.riders(e).forEach((r,i)=>{let a=this.miners.indexOf(r)>=0?r:null;a&&(this.release(a),a.order=0,a.warn=0,a.mode=`work`),r.plan=[],r.ride={fort:e.id,to:this.at(t,n),until:this.time+25},i||this.say(r.id,this.pick(C.fly))}),!0)}toCannon(e){let t=e.ride,n=this.forts.find(e=>e.id===t.fort&&e.gun),r=this.cell(e),i=()=>(e.ride=void 0,e.plan=[],!1);if(!n||this.bell||t.until<this.time)return i();if(Math.hypot(e.x-n.x,e.y-n.y)<.5)return e.act=`idle`,e.plan=[],!0;if(!e.plan.length){let t=this.at(n.x,n.y),a=this.reach(t,!1,500,e=>e===r);if(!a.has(r)||(e.plan=this.way(a,r).slice(0,12),!e.plan.length))return i()}return e.act=`run`,this.wade(e.plan[0])?this.go(e,e.plan[0],2.9)&&e.plan.shift():e.plan=[],!0}takeOff(e,t){let n=t.ride.to,r=n%this.w,i=Math.floor(n/this.w),a=this.miners.indexOf(t),o=Math.hypot(r-e.x,i-e.y);t.ride=void 0,t.plan=[],t.act=`cheer`,a>=0?(this.release(t),this.miners.splice(a,1)):this.guards.splice(this.guards.indexOf(t),1),t.x=t.px=e.x,t.y=t.py=e.y,t.face=Math.atan2(i-e.y,r-e.x),this.flying.push({u:t,guard:a<0,x0:e.x,y0:e.y,x1:r,y1:i,t:0,dur:.45+o/15}),this.tally.flown++,this.events.push({k:`launch`,x:e.x,y:e.y,tx:r,ty:i,id:t.id})}fly(){for(let e of[...this.flying]){e.t+=F;let t=Math.min(1,e.t/e.dur);e.u.px=e.u.x,e.u.py=e.u.y,e.u.x=e.x0+(e.x1-e.x0)*t,e.u.y=e.y0+(e.y1-e.y0)*t,t>=1&&this.land(e)}}land(e){this.flying.splice(this.flying.indexOf(e),1);let t=e.u,n=this.at(e.x1,e.y1);if(M(this.rock[n])||(n=this.sides().map(e=>n+e).find(e=>M(this.rock[e]))??(M(this.rock[this.at(e.x0,e.y0)])?this.at(e.x0,e.y0):this.at(this.hx,this.hy+2))),t.x=t.px=n%this.w,t.y=t.py=Math.floor(n/this.w),t.act=`idle`,e.guard){let e=t;e.post=n,e.until=this.time+30,this.guards.push(e),this.assign()}else{let e=t;e.mode=`work`,e.t=0,this.miners.push(e)}for(let n of[...this.foes])Math.hypot(n.x-t.x,n.y-t.y)<o.near&&this.hurt(n,o.land,e.guard?t:null,`cannon`);this.rng.next()<.6&&this.say(t.id,this.pick(C.land)),this.events.push({k:`land`,x:t.x,y:t.y,id:t.id})}order(e,t,n){let r=this.guards.filter(t=>!e||t.id===e);if(!r.length||this.over)return!1;if(Math.max(Math.abs(t-this.hx),Math.abs(n-this.hy))<=2){for(let t of r)t.post=-1,t.until=0,t.plan=[],t.beat=void 0,t.told=!!e,e&&(t.base=0);return this.assign(),!0}let i=this.fortNear(t,n);if(i){for(let e of r)e.post=-1,e.until=0,e.plan=[],e.beat=void 0,e.told=!0,e.base=i.id;return this.assign(),!0}if(!this.inside(t,n)||!M(this.rock[this.at(t,n)])||!this.known[this.at(t,n)]||this.hole(this.at(t,n)))return!1;for(let e of r)e.post=this.at(t,n),e.until=0,e.plan=[];return!0}use(e,t,n){return e===`shout`?this.shout(t,n):e===`sign`?this.sign(t,n,1,0):e===`plug`?this.plug(t,n)!==null:e===`bomb`||e===`stick`?this.bomb(t,n,e):e===`guard`?this.guard(t,n):this.build(e,t,n)}get owed(){return this.setup.quota-this.paid||(this.setup.prize&&!this.beer?1:0)}ring(){if(this.over||this.owed||this.setup.shift)return!1;if(this.bell)return this.bell.t=0,!0;let e=30+12*this.up(`bell`);this.bell={t:e,most:e},this.signs=[],this.events.push({k:`bell`});for(let e of this.miners)e.late=this.has(`shout`)&&(e.habit===`stubborn`&&this.rng.next()<.75||e.habit===`greedy`&&this.rng.next()<.4),e.late?this.say(e.id,this.pick(C.late)):(this.release(e),e.plan=[],e.order=0,e.warn=0,this.rng.next()<.3&&this.say(e.id,this.pick(C.bell)));for(let e of this.guards)e.post=-1,e.plan=[];return this.vex(1.5),this.crackT=Math.min(this.crackT,5),!0}board(e){let t=this.miners.indexOf(e),n=t<0;if(t>=0){let n=e;this.release(n),this.miners.splice(t,1),n.beer&&this.deliver(n)}else{let t=this.guards.indexOf(e);if(t<0)return;this.guards.splice(t,1)}this.aboard.push({name:e.name,habit:n?`plain`:e.habit,look:e.look1,hat:e.hat,floors:e.floors,dug:e.dug,mined:e.mined??0,fighter:n,level:n?e.level:0,kills:n?e.kills:0}),this.events.push({k:`aboard`,id:e.id,name:e.name})}people(){return[...[...this.miners,...this.flying.filter(e=>!e.guard).map(e=>e.u)].map(e=>({...e,look:e.look1,fighter:!1,level:0,kills:0})),...[...this.guards,...this.flying.filter(e=>e.guard).map(e=>e.u)].map(e=>({...e,look:e.look1,habit:`plain`,fighter:!0}))].map(({name:e,habit:t,look:n,hat:r,floors:i,dug:a,mined:o,fighter:s,level:c,kills:l})=>({name:e,habit:t,look:n,hat:r,floors:i,dug:a,mined:o??0,fighter:s,level:c,kills:l}))}deliver(e){e.beer=!1,this.beer=!0}step(){if(!this.over){this.tick++,this.time+=F;for(let e of Object.keys(this.cool))this.cool[e]=Math.max(0,this.cool[e]-F);this.tick%2==0&&(this.springs(),this.flow.step()),this.tick%6==0&&this.fields();for(let e of[...this.miners])e.px=e.x,e.py=e.y,pn(this,e);ht(this),wt(this),this.forts.length&&St(this),this.flying.length&&this.fly(),this.grumble(),this.stepLift(),this.stepBombs(),this.tick%5==0&&this.findAlarms(),this.drops.length&&this.crumble(),this.flares.length&&this.stepFlares(),this.tick%10==0&&(this.leaks(),this.chill(),this.shiver(),this.seals(),this.jobs.length&&this.stepJobs(),this.chests.length&&this.treasure(),this.climb(),this.cutOff(),this.signs.length&&(this.signs=this.signs.filter(e=>e.uses>0&&e.until>this.time))),this.judge()}}grumble(){let e=this.setup;if(this.doze>0&&(this.doze-=.05)<=0&&this.wake(),e.shift){this.work(e.shift);return}this.vex(F/44*(this.bell?2:1));let t=Math.min(4,Math.floor(this.temper/2));t!==this.mood&&(t>this.mood&&this.events.push({k:`mood`,level:t}),this.mood=t);for(let e of[...this.cracks]){let t=this.caves[e.cave],n=()=>{this.cracks.splice(this.cracks.indexOf(e),1)};if(t.open||t.sealed||e.cells.some(e=>this.braced[e]))n(),t.open||this.tally.held++;else if(!((e.t-=.05)>0)){n();for(let t of e.cells)nt(this.rock[t])&&this.open(t,null,0,`crack`)}}this.temper>=9.2&&(this.fallT-=.05)<=0&&(this.fallT=.8+this.rng.next()*1.1,this.batter(1.5,`rocks`),this.events.push({k:`fall`,x:this.hx+(this.rng.next()-.5)*4,y:this.hy+(this.rng.next()-.3)*4})),e.cracks&&this.temper>=1.5&&(this.crackT-=.05)<=0&&(this.crackT=this.crack()?Math.max(12,50-this.temper*4)*(.8+this.rng.next()*.4):6),e.raids&&e.floor>=4&&!this.bell&&(this.thiefT-=.05)<=0&&this.sneak(),!e.raids||this.temper<4||this.bell||(this.raidT-=F,this.raidT>0||(this.raidT=Math.max(45,125-this.temper*8)*(.85+this.rng.next()*.3),this.raid()))}work(e){if((this.bornT-=.05)<=0&&(this.bornT=e.every,this.miners.length<e.room&&this.hire()),(this.raidT-=.05)<=0&&(this.raidT=e.raidGap*(.85+this.rng.next()*.3),this.raid()),(this.thiefT-=.05)<=0&&this.sneak(),(this.veinT-=.05)<=0&&(this.veinT=30,this.grow()),e.secs)for(let t of[60,10])this.time>=e.secs-t&&this.time-.05<e.secs-t&&this.events.push({k:`clock`,left:t})}grow(){let e=0;for(let t=this.lo;t<this.hi;t++)N(this.rock[t])&&!this.braced[t]&&e++;this.ore0||=e;let t=e=>(this.rock[e]===j.DIRT||this.rock[e]===j.STONE)&&!this.braced[e],n=Math.min(40,this.ore0*.4-e),r=-1;for(let e=0;e<200&&n>0;e++){let e=this.x0+3+this.rng.int(this.x1-this.x0-5),i=this.y0+3+this.rng.int(this.y1-this.y0-5),a=4+this.rng.int(4),o=this.rng.next(),s=o<.06?j.GEM:o<.28?j.GOLD:o<.6?j.SILVER:j.COPPER,c=this.rng.pick([-1,1]),l=this.rng.pick([-1,1]);if(!(!t(this.at(e,i))||this.sides().filter(n=>t(this.at(e,i)+n)).length<2)){r=this.at(e,i);for(let r=0;r<14&&a>0&&this.inside(e,i);r++){let r=this.at(e,i);t(r)&&(this.rock[r]=s,this.dmg[r]=0,a--,n--),this.rng.next()<.5?e+=c:i+=l}}}r>=0&&(this.version++,this.events.push({k:`vein`,x:r%this.w,y:Math.floor(r/this.w)}))}sneak(){if(this.thiefT=15,!(this.gold<60))for(let e=0;e<300;e++){let e=this.lo+this.rng.int(this.hi-this.lo);if(this.rock[e]!==j.FLOOR||!this.known[e]||!this.safe(e)||this.home[e]<10||this.home[e]>34||this.miners.some(t=>Math.abs(t.x-e%this.w)+Math.abs(t.y-Math.floor(e/this.w))<4))continue;let t=1+this.rng.int(2+Math.min(3,Math.floor(this.time/240))),n=e%this.w,r=Math.floor(e/this.w);for(let e=0;e<t;e++)this.foe(`kobold`,n,r,!1,-1).gap=.8+e*.7;this.thiefT=(this.setup.shift?.raidGap??90)*(.8+this.rng.next()*.5),this.events.push({k:`sneak`,x:n,y:r,n:t});return}}loosen(e,t=-1){let n=e.cells.filter(e=>M(this.rock[e])),r=t>=0?t:n.length?this.rng.pick(n):-1;if(r<0)return;let i=r%this.w,a=Math.floor(r/this.w);this.drops.some(e=>e.x===i&&e.y===a)||(this.drops.push({x:i,y:a,t:1.2+this.rng.next()*.4}),this.events.push({k:`creak`,x:i,y:a}))}crumble(){for(let e of this.drops)e.t-=F;let e=this.drops.filter(e=>e.t<=0);if(e.length){this.drops=this.drops.filter(e=>e.t>0);for(let t of e){let e=e=>Math.hypot(e.x-t.x,e.y-t.y)<.85;this.events.push({k:`fall`,x:t.x,y:t.y});for(let t of this.miners.filter(e))t.hp-=2.6,t.hp<=0&&this.kill(t,`rocks`);for(let t of this.guards.filter(e))t.hp-=4,t.hp<=0&&this.kill(t,`rocks`);for(let t of this.foes.filter(e))this.hurt(t,t.kind===`dragon`?6:9,null,`rocks`)}}}chill(){let e=!1;for(let t of this.caves)if(t.open){if(t.kind===`crystal`){let e=e=>this.cave[this.cell(e)]===t.id||Math.hypot(e.x-t.x,e.y-t.y)<t.r+1.5,n=this.miners.filter(t=>t.act===`dig`&&e(t)),r=this.foes.filter(t=>!t.asleep&&e(t)),i=[...n,...r];i.length&&this.rng.next()<.07*Math.min(4,i.length)&&this.loosen(t,this.rng.next()<.5?this.cell(this.rng.pick(i)):-1)}t.kind===`frost`&&(t.cold=Math.min(9,(t.cold??0)+.06),e=!0)}if(!e)return;this.cold.fill(0);let t=new Map;for(let e of this.caves)if(e.kind===`frost`&&e.open){let n=e.cells.filter(e=>M(this.rock[e]));for(let e of n)t.set(e,0);for(let r=0;r<n.length;r++){let i=n[r],a=t.get(i)+1;if(this.cold[i]=1,!(a>e.cold))for(let e of this.sides()){let r=i+e;(M(this.rock[r])||this.rock[r]===j.ICE)&&(t.get(r)??99)>a&&!this.byDrill(r%this.w,Math.floor(r/this.w))&&(t.set(r,a),n.push(r))}}}for(let e of t.keys())M(this.rock[e])&&(this.fire[e]=0,this.lava[e]>0?(this.lava[e]-=.25,this.steam(e),this.lava[e]<=0&&(this.lava[e]=0,this.rock[e]!==j.PIT&&this.become(e,j.BASALT,`cool`))):this.water[e]>.42&&this.rock[e]!==j.PIT&&this.rng.next()<.12&&(this.water[e]=0,this.become(e,j.ICE,`freeze`)))}shiver(){for(let e of[...this.miners])this.cold[this.cell(e)]>0?(e.cold=(e.cold??0)+.5,e.cold>26*(1+this.up(`breath`)*.3)&&this.kill(e,`cold`)):e.cold&&=Math.max(0,e.cold-1.5);for(let e of this.foes)!e.asleep&&e.kind!==`bones`&&(this.cold[this.cell(e)]>0?(e.cold=(e.cold??0)+.5,(e.cold>8||e.kind===`dragon`)&&this.hurt(e,e.kind===`dragon`?e.breed===`earth`?.5:1.5:.8,null,`cold`)):e.cold&&=Math.max(0,e.cold-1))}raid(){let e=this.setup;this.raids++;let t=this.rng.int(4),n=t===0?this.x0+3:t===1?this.x1-3:this.x0+4+this.rng.int(this.x1-this.x0-7),r=t===2?this.y0+3:t===3?this.y1-3:this.y0+4+this.rng.int(this.y1-this.y0-7);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=this.at(n+t,r+e);nt(this.rock[i])&&!this.braced[i]&&(this.rock[i]=j.FLOOR,this.version++,this.join(i))}if(e.shift&&this.raids%4==0){let e=this.rng.pick([`fire`,`water`,`earth`]),t=this.foe(`dragon`,n,r,!1,-1,e,!0),i=Math.min(1.6,.85+this.raids*.04);t.hp*=i,t.max*=i,this.events.push({k:`visit`,x:n,y:r,breed:e});return}let i=this.foe(`sapper`,n,r,!1,-1),a=Math.min(e.shift?40:12,Math.round((.6+this.raids*.8+e.floor*.25)*e.foes));for(let e=0;e<a;e++)this.foe(`goblin`,n+this.rng.int(3)-1,r+this.rng.int(3)-1,!1,-1).lead=i.id;this.events.push({k:`raid`,x:n,y:r})}crack(){let e=[],t=-1,n=1e9;for(let r of this.caves){if(r.open||r.sealed||r.kind===`hoard`||r.kind===`lair`||!x[r.kind].danger||this.cracks.some(e=>e.cave===r.id))continue;let i=new Map,a=new Map,o=[];for(let e of this.rim[r.id])nt(this.rock[e])&&!this.braced[e]&&(i.set(e,-1),a.set(e,1),o.push(e));e:for(let s=0;s<o.length;s++){let c=o[s],l=a.get(c);if(l>5)break;for(let s of this.sides()){let u=c+s,d=this.rock[u];if(M(d)&&this.known[u]&&this.cave[u]!==r.id&&!(this.cave[u]>=0&&this.caves[this.cave[u]].kind===r.kind)){let a=l+this.rng.next()*2.5;if(a<n){n=a,t=r.id,e=[];for(let t=c;t>=0;t=i.get(t))e.push(t)}break e}nt(d)&&!this.braced[u]&&!i.has(u)&&(i.set(u,c),a.set(u,l+1),o.push(u))}}}if(t<0)return!1;let r=this.caves[t],i=e[e.length>>1];return this.cracks.push({id:this.id(),cave:t,cells:e,t:13,life:13}),!r.seen&&!this.setup.dark&&(r.seen=!0,this.events.push({k:`scout`,x:r.x,y:r.y,cave:r.id})),this.events.push({k:`crack`,x:i%this.w,y:Math.floor(i/this.w),cave:t}),!0}stepLift(){let e=this.lift;if(e.hurt=Math.max(0,e.hurt-F*2),this.tick%10==0){let t=0,n=0;for(let r of this.around(e.x,e.y,2))this.water[r]>.35&&t++,this.lava[r]>.1&&n++;let r=Math.min(2.4,t*.28),i=Math.min(4,n*.7);r&&this.batter(r,`water`),i&&this.batter(i,`lava`),!r&&!i&&e.hurt<=0&&e.hp<e.max&&(e.hp=Math.min(e.max,e.hp+.05))}this.ready||this.owed||this.setup.shift||(this.ready=!0,this.events.push({k:`quota`})),this.bell&&this.bell.t>0&&(this.bell.t-=F)}sees(e,t){let n=Math.ceil(Math.hypot(t.x-e.x,t.y-e.y)*2),r=this.at(Math.round(e.x),Math.round(e.y));for(let i=1;i<n;i++){let a=this.at(Math.round(e.x+(t.x-e.x)*i/n),Math.round(e.y+(t.y-e.y)*i/n));if(a!==r&&!M(this.rock[a]))return!1}return!0}stepBombs(){if(!this.bombs.length)return;for(let e of this.bombs){let t=this.at(e.x,e.y);(this.lava[t]>.1||this.fire[t]>0)&&(e.wait=!1,e.t=Math.min(e.t,0)),e.wait?this.foes.some(t=>!t.asleep&&Math.hypot(t.x-e.x,t.y-e.y)<1.7)&&(e.wait=!1,e.t=.45,this.events.push({k:`fuse`,x:e.x,y:e.y})):e.t-=F}let e=this.bombs.filter(e=>!e.wait&&e.t<=0);if(e.length){this.bombs=this.bombs.filter(e=>e.wait||e.t>0);for(let t of e){let e=t.size??1;this.blast(t.x,t.y,e);for(let n of this.bombs)Math.hypot(n.x-t.x,n.y-t.y)<e+1.2&&(n.wait=!1,n.t=Math.min(n.t,.15))}}}build(e,t,n){if(this.refuse(e,t,n))return!1;let r=this.price(e)-this.costAt(e,t,n),i=this.price(e)-r;this.pay(e),this.gold+=r;let a={id:this.id(),tool:e,x:t,y:n,by:0,left:e===`charge`?2:e===`gate`?3.5:e===`cannon`?6:4,until:this.time+45,paid:i};return this.jobs.push(a),this.noDig[this.at(t,n)]=Math.max(this.noDig[this.at(t,n)],this.time+45),this.events.push({k:`job`,x:t,y:n,tool:e}),this.send(a),!0}send(e){let t=new Map;for(let e of this.miners)(e.mode===`work`||e.mode===`rest`)&&e.t<1.5&&!e.order&&!e.job&&!e.beer&&!e.chest&&t.set(this.cell(e),e);if(!t.size)return;let n=this.at(e.x,e.y),r,i=this.reach(n,!1,220,e=>!!(r=t.get(e)));if(!r)return;let a=this.way(i,this.cell(r));a.pop(),this.release(r),r.mode=`work`,r.t=0,r.warn=0,r.plan=a,r.job=e.id,e.by=r.id}treasure(){for(let e of[...this.chests]){let t=this.at(e.x,e.y),n=this.foeAt[t],r=e.by?this.miners.find(t=>t.chest===e.id):void 0;r||(e.by=0);let i=e.cave>=0&&this.caves[e.cave]?.kind===`lair`&&this.foes.some(t=>t.cave===e.cave&&t.kind===`dragon`&&t.asleep),a=this.known[t]?this.miners.find(t=>!t.beer&&(!i||t.order||t.habit===`greedy`)&&(!e.beer||!t.order&&t.mode!==`flee`)&&Math.abs(t.x-e.x)+Math.abs(t.y-e.y)<1.4):void 0;if(a){r&&r!==a&&(this.release(r),r.plan=[]);let t=a.chest;a.chest=e.id,_n(this,a),a.chest=t===e.id?0:t,t===e.id&&(a.plan=[]);continue}let o=r?r.plan.length:0;if(r&&o<14||(e.wait??0)>this.time||!this.shows(t)||!this.safe(t)||n>=0&&n<=6)continue;let s=!this.known[t],c=s&&!!x[this.caves[e.cave]?.kind??`vault`].danger;if(c&&!(e.beer&&this.paid>=this.setup.quota))continue;let l=new Map;for(let e of this.miners)e.mode!==`work`&&e.mode!==`rest`||e.order||e.job||e.beer||e.chest||i&&e.habit!==`greedy`||this.bell&&!e.late||c&&(e.hat===`canary`||e.habit===`careful`)||l.set(this.cell(e),e);if(!l.size)return;let u,d=this.reach(t,s,r?o/2:e.beer?400:s?70:i?14:160,e=>!!(u=l.get(e)),s?e.cave:-1);u?(r&&(this.release(r),r.plan=[]),this.release(u),u.mode=`work`,u.t=0,u.warn=0,u.plan=this.way(d,this.cell(u)),u.chest=e.id,e.by=u.id):r||(e.wait=this.time+2)}}climb(){for(let e of[...this.miners,...this.guards]){let t=this.cell(e);if(!this.hole(t))continue;let n=new Set([t]),r=[t];for(let t=0;t<r.length&&t<120;t++){let i=r[t];if(this.safe(i)){e.x=i%this.w,e.y=Math.floor(i/this.w),e.plan=[];break}for(let e of this.sides())M(this.rock[i+e])&&!n.has(i+e)&&(n.add(i+e),r.push(i+e))}}}cutOff(){let e=this.miners.filter(e=>!e.cut&&e.mode!==`flee`&&!e.order&&!e.job&&!e.chest&&!e.late&&this.home[this.cell(e)]<0),t=e[Math.floor(this.tick/10)%Math.max(1,e.length)];if(!t)return;let n=this.cell(t),r=new Set([n]),i=[n],a=!1;for(let e=0;e<i.length&&e<500&&!a;e++)for(let t of this.sides()){let n=i[e]+t;this.hole(n)?a=!0:!r.has(n)&&this.safe(n)&&(r.add(n),i.push(n))}if(!a)return;let o=this.around(this.hx,this.hy,2).find(e=>this.safe(e));if(o===void 0)return;let s=this.reach(o,!0,260,e=>e===n,-2);s.has(n)&&(this.release(t),t.mode=`work`,t.t=0,t.warn=0,t.plan=this.way(s,n),t.cut=!0)}stepJobs(){for(let e of[...this.jobs]){e.by&&!this.miners.some(t=>t.id===e.by&&t.job===e.id)&&(e.by=0);let t=this.at(e.x,e.y);if(!(e.tool===`trap`?this.rock[t]!==j.FLOOR:(e.tool===`gate`||e.tool===`post`||e.tool===`cannon`)&&this.rock[t]!==j.FLOOR&&!nt(this.rock[t]))&&!this.bell&&(e.by||e.until>this.time))e.by||this.send(e);else{this.jobs.splice(this.jobs.indexOf(e),1),this.gold+=e.paid,this.noDig[t]=0,this.events.push({k:`nojob`,x:e.x,y:e.y,gold:e.paid});for(let t of this.miners)t.job===e.id&&(t.job=0,t.plan=[])}}}built(e,t){let{x:n,y:r}=e,i=this.at(n,r);this.jobs.splice(this.jobs.indexOf(e),1),t.job=0,t.plan=[],this.noDig[i]=0,e.tool===`charge`?(this.bombs.push({id:this.id(),x:n,y:r,t:3,size:this.up(`powder`)?2:1,wait:!0}),t.mode=`flee`,t.t=2.6,this.say(t.id,this.pick(C.flee))):e.tool===`gate`?(this.braced[i]=0,this.dmg[i]=0,this.torch[i]=0,this.gates.push({x:n,y:r,open:!1}),this.shut(i)):e.tool===`post`||e.tool===`cannon`?this.settle(n,r,e.tool===`cannon`,t):(this.rock[i]=j.PIT,this.pit[i]=8,this.cover[i]=1,this.torch[i]=0,this.version++),this.events.push({k:`built`,x:n,y:r,tool:e.tool})}settle(e,t,n,r){let i=this.at(e,t),a=this.fort(e,t),s=n?o.gunHp:o.hp;if(this.braced[i]=0,nt(this.rock[i])&&this.open(i,r),this.torch[i]=0,a)a.gun=n,a.hp+=s-a.max,a.max=s;else{let r=c.filter(e=>!this.forts.some(t=>t.name===e));this.forts.push({id:this.id(),x:e,y:t,name:r.length?this.pick(r):`Fort ${this.tally.forts+1}`,hp:s,max:s,hurt:0,gun:n,face:1.2,gap:1,kills:0}),this.tally.forts++}this.events.push({k:`fort`,x:e,y:t,name:this.fort(e,t).name,gun:n}),this.assign()}ruin(e){let t=this.forts.indexOf(e);t<0||(this.forts.splice(t,1),this.events.push({k:`ruin`,x:e.x,y:e.y,name:e.name,gun:e.gun}),this.assign())}shut(e){this.rock[e]=j.GATE,this.version++,this.aside(e);for(let t of[...this.miners,...this.guards])this.cell(t)===e&&this.nudge(t,e)}handle(e,t){return this.gates.find(n=>n.x===e&&n.y===t)??this.bombs.find(n=>n.wait&&n.x===e&&n.y===t)??null}pull(e,t){let n=this.handle(e,t);if(!n)return`There is nothing to press here.`;if(this.over)return`It is over.`;if(`wait`in n)return n.wait=!1,n.t=3,this.events.push({k:`fuse`,x:e,y:t}),null;let r=n,i=this.at(e,t);if(r.open){if([...this.foes.filter(e=>!e.asleep),...this.guards,...this.miners].some(n=>Math.abs(n.x-e)<.7&&Math.abs(n.y-t)<.7))return`Something is standing in the gate.`;r.open=!1,this.shut(i)}else r.open=!0,this.rock[i]=j.FLOOR,this.dmg[i]=0,this.version++,this.known[i]=1,this.join(i);return this.events.push({k:`gate`,x:e,y:t,open:r.open}),null}isSealed(e){return this.rim[e.id].every(e=>(!nt(this.rock[e])||this.braced[e])&&this.rock[e]!==j.GATE)}rimOf(e){return this.rim[e.id]}seals(){for(let e of this.caves){if(e.kind===`hoard`||e.sealed&&this.rock[this.at(e.x,e.y)]===j.SOLID)continue;if(!e.open){this.isSealed(e)&&this.harden(e,e.cells,0);continue}if(!x[e.kind].danger)continue;let t=this.pocket(e);!t||t.gaps.length||this.inThere(t.cells)?e.hold=0:(e.hold=(e.hold??0)+.5)>=3&&this.harden(e,t.cells,this.prizeOf(e))}}inThere(e){let t=new Set(e);return[...this.miners,...this.guards].some(e=>t.has(this.cell(e)))}harden(e,t,n){let r=new Set(t),i=e=>!r.has(this.cell(e)),a=this.knows(e);e.sealed=!0,e.hold=0;for(let e of t){let t=this.caves[this.cave[e]];t&&!t.sealed&&(t.sealed=!0,t.hold=0)}for(let e of this.foes)i(e)||(this.gold+=e.loot??0);this.foes=this.foes.filter(i),this.nests=this.nests.filter(i),this.chests=this.chests.filter(i),this.bombs=this.bombs.filter(i),this.drops=this.drops.filter(i);for(let e of this.forts.filter(e=>!i(e)))this.ruin(e);for(let e of t){this.still[e]=!a||!M(this.rock[e])?0:this.lava[e]>this.water[e]?-this.lava[e]:this.water[e];for(let t of this.sides())r.has(e+t)||(this.burn[e+t]=0)}for(let e of t){this.rock[e]=j.SOLID;for(let t of[this.known,this.torch,this.cover,this.braced,this.dmg,this.water,this.lava,this.gas,this.fire,this.burn,this.crust,this.pit,this.cold])t[e]=0}this.version++,e.paid||(e.paid=!0,this.tally.plugged++,n&&this.tally.shut++,this.vex(n?-1:-.6)),this.events.push({k:`sealed`,cave:e.id,gold:n}),n&&(this.earn(n),this.events.push({k:`pay`,x:e.x,y:e.y,gold:n,why:`closed`}))}findAlarms(){let e=[],t=this.setup.dark,n=this.lift;n.hurt>0&&e.push({key:`lift`,kind:`lift`,x:n.x,y:n.y+2,text:`The drill is in trouble!`,level:5});for(let t of this.cracks){let n=t.cells[t.cells.length>>1],r=this.caves[t.cave];e.push({key:`crack${t.id}`,kind:`crack`,x:n%this.w,y:Math.floor(n/this.w),text:`The rock is giving way: ${this.knows(r)?x[r.kind].what:`something`} behind it`,level:4})}if(this.bell)for(let t of this.miners)t.late&&e.push({key:`late${t.id}`,kind:`late`,x:Math.round(t.x),y:Math.round(t.y),text:`${t.name.split(` `)[0]} is not coming. Shout!`,level:4});for(let n of this.miners)if(n.warn&&!e.some(e=>e.key===`dig${n.warnCave}`)){let r=this.caves[n.warnCave];e.push({key:`dig${r.id}`,kind:`dig`,x:Math.round(n.x),y:Math.round(n.y),text:t?`${n.name.split(` `)[0]} hears something behind the rock`:this.knows(r)?`${n.name.split(` `)[0]} is digging into ${x[r.kind].what}`:`${n.name.split(` `)[0]} is opening a cave. ${b[this.feel(r)].text}`,level:n.warn===2?4:2})}let r=-1,i=-1,a=45,o=60;for(let e=this.lo;e<this.hi;e++){let t=this.home[e],n=this.above(this.water,e),s=this.above(this.lava,e);if(!this.known[e]||n<=.36&&s<=.1)continue;let c=this.flow.fresh[e]>0||this.sides().some(t=>this.burn[e+t]>0),l=t;if(l<0)for(let t of this.sides()){let n=this.home[e+t];n>=0&&(l<0||n<l)&&(l=n)}l<0||(n>.36&&l<a&&(a=l,r=e),s>.1&&c&&l<o&&(o=l,i=e))}r>=0&&e.push({key:`flood`,kind:`flood`,x:r%this.w,y:Math.floor(r/this.w),text:a<1?`Water is in the drill!`:`Water, ${a} step${a===1?``:`s`} from the drill`,level:a<12?5:3}),i>=0&&e.push({key:`lava`,kind:`lava`,x:i%this.w,y:Math.floor(i/this.w),text:o<1?`Lava is in the drill!`:`Lava, ${o} step${o===1?``:`s`} from the drill`,level:o<12?5:3});let s=-1,c=16;if(this.flow.foul)for(let e=this.lo;e<this.hi;e++)this.known[e]&&this.gas[e]>.15&&this.home[e]>=0&&this.home[e]<c&&(c=this.home[e],s=e);if(this.flares.length){let t=this.flares[0];e.push({key:`flare`,kind:`gas`,x:t.x,y:t.y,text:this.byDrill(t.x,t.y)?`Bad air is in the drill, and the drill is hot!`:`Bad air has reached a torch!`,level:4})}else s>=0&&e.push({key:`gas`,kind:`gas`,x:s%this.w,y:Math.floor(s/this.w),text:`Bad air, ${c} step${c===1?``:`s`} from the drill`,level:c<8?4:3});let l=this.foes.filter(e=>!e.asleep),u=l.find(e=>e.kind===`dragon`),d=l.find(e=>e.kind===`sapper`),f=l.filter(e=>e.kind!==`dragon`&&e.kind!==`sapper`&&e.kind!==`kobold`&&!e.lead),p=l.filter(e=>e.kind===`kobold`).sort((e,t)=>(t.loot??0)-(e.loot??0))[0];if(u&&e.push({key:`dragon`,kind:`dragon`,x:Math.round(u.x),y:Math.round(u.y),text:u.young?`${_[u.breed??`fire`].name} on the way to the drill`:`The dragon is awake`,level:5}),p&&e.push({key:p.loot?`thief`:`kobold`,kind:`foes`,x:Math.round(p.x),y:Math.round(p.y),text:p.loot?`A kobold is running off with ${p.loot} gold`:`Kobolds are after your gold`,level:p.loot?4:2}),d&&e.push({key:`raid${d.id}`,kind:`raid`,x:Math.round(d.x),y:Math.round(d.y),text:`Goblins are digging toward the drill`,level:3}),f.length){let t=f.reduce((e,t)=>Math.hypot(e.x-this.hx,e.y-this.hy)<Math.hypot(t.x-this.hx,t.y-this.hy)?e:t);e.push({key:`foes`,kind:`foes`,x:Math.round(t.x),y:Math.round(t.y),text:f.length===1?`${g[t.kind].name} on the loose`:`${f.length} monsters on the loose`,level:3})}for(let t of this.forts)t.hurt>0&&e.push({key:`fort${t.id}`,kind:`foes`,x:t.x,y:t.y,text:`${t.name} is under attack`,level:3});this.alarms=e.sort((e,t)=>t.level-e.level)}judge(){let e=(e,t)=>{this.over={won:e,why:t},this.events.push({k:`end`,won:e})},t=this.aboard.filter(e=>!e.fighter).length;if(this.lift.hp<=0)this.lift.hp=0,e(!1,`The drill is wrecked.`);else if(this.setup.shift){let{secs:t}=this.setup.shift;t&&this.time>=t&&e(!0,`The shift is over.`)}else if(!this.miners.length&&!t&&!this.flying.length)e(!1,`There is nobody left to dig.`);else if(!(!this.bell||this.bell.t>0&&this.miners.length+this.guards.length+this.flying.length>0)){for(let e of[...this.flying])this.land(e);for(let e of[...this.miners,...this.guards])this.kill(e,`left`);t?e(!0,this.setup.prize?`You have your beer back.`:`Down we go.`):e(!1,`The drill left without a single digger.`)}}oreAt(e){return N(this.rock[e])}},hr=class{g;wait=0;skill;bold;used={};constructor(e,t=.9,n=4.5){this.g=e,this.skill=t,this.bold=n}did(e){return this.used[e]=(this.used[e]??0)+1,this.wait=this.skill,!0}step(){this.wait-=.05,this.wait<=0&&!this.g.over&&(this.act()||(this.wait=.25))}act(){return this.leave()||this.shut()||this.stopCrack()||this.stopFlood()||this.stopDigger()||this.fight()||this.steer()||this.close()}leave(){let e=this.g;if(e.bell){let t=e.miners.find(e=>e.late);return t&&!e.refuse(`shout`,Math.round(t.x),Math.round(t.y))?(e.shout(Math.round(t.x),Math.round(t.y)),this.did(`shout`)):!1}return e.setup.shift||e.owed||!e.setup.prize&&e.temper<this.bold&&e.time<300&&e.lift.hp>e.lift.max*.5?!1:(e.ring(),this.did(`bell`))}shut(){let e=this.g;if(!e.has(`plug`)||e.bell)return!1;for(let t of e.caves)if(t.open&&!t.sealed&&x[t.kind].danger&&![`hoard`,`crystal`,`lair`].includes(t.kind)&&e.closable(t.x,t.y)&&e.gold>=e.closeCost(t))return e.closeCave(t)>0&&this.did(`shut`);return!1}stopCrack(){let e=this.g;for(let t of e.cracks){let n=t.cells.find(t=>!e.refuse(`plug`,t%e.w,Math.floor(t/e.w)));if(n!==void 0&&!this.welcome(e.caves[t.cave]))return e.plug(n%e.w,Math.floor(n/e.w),!0),this.did(`crack`)}return!1}stopDigger(){let e=this.g,t=e.miners.filter(e=>e.warn).sort((e,t)=>t.warn-e.warn)[0];if(!t||this.welcome(e.caves[t.warnCave]))return!1;let n=t.plan[0];return n!==void 0&&nt(e.rock[n])&&!e.refuse(`plug`,n%e.w,Math.floor(n/e.w))&&e.gold>40?(e.plug(n%e.w,Math.floor(n/e.w),!0),this.did(`plug`)):!e.refuse(`shout`,Math.round(t.x),Math.round(t.y))&&(e.shout(Math.round(t.x),Math.round(t.y)),this.did(`shout`))}welcome(e){let t=this.g.guards.length,n=e.kind;if(!this.g.knows(e)){let n=this.g.feel(e);return n===`shine`||n===`smell`||n===`noise`&&t>=5}return x[n].danger?n===`hoard`?this.g.setup.prize&&this.g.paid>=this.g.setup.quota:n===`goblins`||n===`spiders`?t>=5:n===`crypt`?t>=6:n===`crystal`:!0}stopFlood(){let e=this.g;if(!e.has(`plug`))return!1;for(let[t,n,r]of[[`lava`,e.lava,.1],[`flood`,e.water,.36],[`gas`,e.gas,.2]]){let i=e.alarms.find(e=>e.kind===t);if(!i)continue;let a=e.at(i.x,i.y);if(t===`flood`){let t=0;for(let n=e.lo;n<e.hi;n++)e.known[n]&&e.above(e.water,n)>1&&t++;if(!t&&e.home[a]>12)continue}for(let t=0;t<5;t++){let i=e.sides().map(e=>a+e).filter(t=>M(e.rock[t])&&e.home[t]>=0&&(e.home[a]<0||e.home[t]<e.home[a])).sort((t,n)=>e.home[t]-e.home[n])[0];if(i===void 0||(a=i,t>=2&&n[a]<r*.8))break}let o=a%e.w,s=Math.floor(a/e.w);if(t===`lava`&&e.has(`bomb`)&&!e.up(`mason`)&&!e.bombs.length&&e.home[a]>6&&!e.refuse(`bomb`,o,s))return e.bomb(o,s),this.did(`bomb`);if(e.home[a]>1&&e.rock[a]===j.FLOOR&&!e.refuse(`plug`,o,s))return e.plug(o,s,!0),this.did(`wall`)}return!1}fight(){let e=this.g;if(!e.has(`guard`)||e.bell)return!1;let t=e.foes.filter(e=>!e.asleep&&e.kind!==`kobold`),n=t.some(e=>e.kind===`dragon`),r=e.alarms.find(e=>e.kind===`foes`),i=t.length?Math.min(10,2+t.length*.7+(n?5:0)):Math.min(6,1+e.setup.floor*.5);if(e.guards.length<i&&e.gold>=e.price(`guard`)+(t.length?0:90)&&!e.refuse(`guard`,e.hx,e.hy+3)){e.guard(e.hx,e.hy+3);let t=e.guards.at(-1);return t.post=-1,t.until=0,this.did(`guard`)}if(!t.length&&e.guards.length>1)for(let[t,n,r]of[[`cannon`,3,e.forts.some(e=>e.gun)?200:60],[`post`,4,160]]){if(e.forts.filter(e=>t===`post`||e.gun).length>=n||e.jobs.length||e.gold<e.price(t)+r+(e.setup.shift?0:220))continue;let i=t===`cannon`&&!e.forts.some(e=>e.gun),a=e.miners.find(n=>{let r=e.cell(n),a=e.home[r];return(i?a>4&&a<11:a>14)&&!e.refuse(t,r%e.w,Math.floor(r/e.w))});if(a&&e.use(t,Math.round(a.x),Math.round(a.y)))return this.did(t)}if(r&&!e.guards.some(e=>e.ride)&&!t.some(t=>Math.hypot(t.x-e.hx,t.y-e.hy)<16)){let t=e.miners.find(t=>{let n=e.foeAt[e.cell(t)];return n>0&&n<7}),n=t&&e.forts.find(n=>n.gun&&e.riders(n).some(e=>`post`in e)&&!e.refuseShot(n,Math.round(t.x),Math.round(t.y)));if(t&&n&&e.launch(n,Math.round(t.x),Math.round(t.y)))return this.did(`launch`)}return r&&e.guards.length>1&&!e.refuse(`shout`,r.x,r.y)?(e.shout(r.x,r.y),this.did(`rally`)):!1}steer(){let e=this.g;if(e.bell||!e.has(`sign`)||e.signs.length>2||e.gold<25||e.tick%40>4)return!1;let t=e.caves.find(t=>!t.open&&!t.sealed&&(e.setup.prize&&t.kind===`hoard`&&e.paid>=e.setup.quota||t.seen&&t.kind!==`hoard`&&this.welcome(t)));if(t){let n=e.reach(e.at(e.hx,e.hy+2),!0,900,n=>n===e.at(t.x,t.y)||e.rimOf(t).includes(n)&&nt(e.rock[n])),r=e.rimOf(t).find(e=>n.has(e));if(r!==void 0){let i=[...e.way(n,r)].reverse(),a=i.findIndex(t=>!M(e.rock[t])),o=[...a<0?[]:i.slice(a),r];if(!o.some(n=>this.risky(n%e.w,Math.floor(n/e.w),t.id))&&e.route(o.slice(0,38)))return this.did(`sign`)}}let n=-1,r=0;for(let t=e.lo;t<e.hi;t++)if(N(e.rock[t])&&!e.braced[t]){let i=t%e.w,a=Math.floor(t/e.w),o=tt[e.rock[t]].gold,s=this.closest(e.miners,i,a);if(!s||!e.setup.dark&&this.risky(i,a))continue;let c=o/(4+Math.hypot(s.x-i,s.y-a));c>r&&(r=c,n=t)}if(n<0)return!1;let i=n%e.w,a=Math.floor(n/e.w),o=this.closest(e.miners,i,a);if(!o)return!1;let s=Math.round(o.x),c=Math.round(o.y),l=i-s,u=a-c,d=Math.abs(l)>Math.abs(u);return e.sign(d?s:i,d?a:c,d?Math.sign(l):0,d?0:Math.sign(u),Math.max(Math.abs(l),Math.abs(u))+1)&&this.did(`sign`)}closest(e,t,n){let r=null,i=1e9;for(let a of e){let e=Math.hypot(a.x-t,a.y-n);e<i&&(i=e,r=a)}return r}risky(e,t,n=-1){return this.g.caves.some(r=>r.id!==n&&!r.open&&!r.sealed&&!this.welcome(r)&&Math.hypot(r.x-e,r.y-t)<r.r+2.5)}close(){let e=this.g;if(!e.has(`plug`)||e.bell||e.setup.dark)return!1;let t=e.caves.filter(e=>!e.open&&!e.sealed&&e.seen&&!this.welcome(e)&&e.kind!==`hoard`).map(t=>({q:t,d:Math.min(...e.miners.map(e=>Math.hypot(e.x-t.x,e.y-t.y)-t.r),99)})).sort((e,t)=>e.d-t.d)[0];return!t||t.d>8||e.gold<40+e.gapsOf(t.q).length*e.price(`plug`)?!1:e.closeCave(t.q)>0&&this.did(`close`)}},gr=[{id:`dig1`,icon:`picks`,name:`Hole Sweet Hole`,text:`Dig 500 squares.`,of:`dug`,goal:500},{id:`dig2`,icon:`picks`,name:`Swiss Mountain`,text:`Dig 1,500 squares.`,of:`dug`,goal:1500},{id:`dig3`,icon:`lamp`,name:`There Was a Mountain Here`,text:`Dig 4,000 squares.`,of:`dug`,goal:4e3},{id:`gold1`,icon:`gold`,name:`Pocket Money`,text:`Get 5,000 gold in a long shift.`,of:`shift`,goal:5e3},{id:`gold2`,icon:`purse`,name:`Heavy Pockets`,text:`Get 10,000 gold in a long shift.`,of:`shift`,goal:1e4},{id:`close`,icon:`plug`,name:`Not Today`,text:`Close 15 caves.`,of:`closed`,goal:15},{id:`shut`,icon:`mason`,name:`Shut the Door`,text:`Close 5 bad caves that are already open.`,of:`shut`,goal:5},{id:`dark`,icon:`eye`,name:`What Is in There?`,text:`Open 10 dark caves without knowing.`,of:`dark`,goal:10},{id:`chest`,icon:`door`,name:`Finders Keepers`,text:`Open 8 chests.`,of:`chests`,goal:8},{id:`kobold`,icon:`foes`,name:`Give That Back`,text:`Catch 8 kobolds.`,of:`thieves`,goal:8},{id:`slay1`,icon:`guard`,name:`Pest Control`,text:`Beat 40 monsters.`,of:`slain`,goal:40},{id:`slay2`,icon:`arms`,name:`Nobody Left to Fight`,text:`Beat 120 monsters.`,of:`slain`,goal:120},{id:`trick`,icon:`temper`,name:`I Did Not Touch Him`,text:`Let the mountain beat 10 monsters for you.`,of:`tricks`,goal:10},{id:`water`,icon:`flood`,name:`Bath Day`,text:`Drown 5 monsters.`,of:`byWater`,goal:5},{id:`lava`,icon:`lava`,name:`Well Done`,text:`Cook 5 monsters in lava.`,of:`byLava`,goal:5},{id:`nest`,icon:`spider`,name:`Moving Day`,text:`Destroy 3 nests.`,of:`nests`,goal:3},{id:`dragon1`,icon:`dragon`,name:`Wake Up Call`,text:`Beat a dragon.`,of:`dragon`,goal:1},{id:`dragon2`,icon:`crown`,name:`Dragons Tell Stories About You`,text:`Beat 3 dragons.`,of:`dragon`,goal:3},{id:`post`,icon:`post`,name:`Real Estate`,text:`Have 3 outposts at the same time.`,of:`posts`,goal:3},{id:`cannon`,icon:`cannon`,name:`Knock Knock`,text:`Beat 10 monsters with cannons.`,of:`cannon`,goal:10},{id:`fly`,icon:`cannon`,name:`Frequent Flyers`,text:`Fire 15 dwarfs out of a cannon.`,of:`flown`,goal:15},{id:`champ`,icon:`star`,name:`Local Hero`,text:`Have a fighter become a champion.`,of:`champ`,goal:1},{id:`crowd`,icon:`dwarf`,name:`Standing Room Only`,text:`Have 40 diggers in the mine at once.`,of:`crowd`,goal:40},{id:`clean`,icon:`cover`,name:`Nobody Will Believe You`,text:`Lose nobody on floor 4 or deeper, or in a shift of 10 minutes or more.`,of:`clean`,goal:1},{id:`whole`,icon:`lift`,name:`Good as New`,text:`Finish a shift of 10 minutes or more without a scratch on the drill.`,of:`whole`,goal:1},{id:`long`,icon:`time`,name:`Overtime`,text:`Last 20 minutes in an endless shift.`,of:`long`,goal:20},{id:`beer`,icon:`beer`,name:`Empty by the Third Floor`,text:`Bring the stolen beer home.`,of:`home`,goal:1},{id:`blast`,icon:`bomb`,name:`Three Seconds Is Plenty`,text:`Lose 5 dwarfs to your own dynamite.`,of:`blasted`,goal:5},{id:`drown`,icon:`duck`,name:`Swimming Lessons`,text:`Lose 10 dwarfs to water.`,of:`drowned`,goal:10},{id:`lost`,icon:`skull`,name:`We Are Hiring`,text:`Lose 50 dwarfs.`,of:`lost`,goal:50}],_r=e=>{let t=e.tally,n=(...t)=>e.fallen.filter(e=>t.includes(e.doom)).length;return{dug:t.dug,closed:t.plugged,shut:t.shut,dark:t.dark,chests:t.chests,thieves:t.thieves,slain:t.slain,tricks:t.tricks,byWater:t.byWater,byLava:t.byLava,nests:t.nests,dragon:t.dragon,cannon:t.cannon,flown:t.flown,blasted:n(`blast`),drowned:n(`water`,`splash`),lost:e.fallen.length}},vr=e=>{let t=e.setup.shift,n={posts:e.forts.length,champ:+!!e.guards.some(e=>e.level>=3),crowd:e.tally.most};if(t&&!t.secs&&(n.long=Math.floor(e.time/60)),!e.over||(t&&(n.shift=e.score),!e.over.won))return n;let r=t?t.secs>=600:e.setup.floor>=3;return r&&!e.fallen.length&&(n.clean=1),t&&r&&!Object.values(e.harm).some(e=>e>0)&&(n.whole=1),e.setup.prize&&(n.home=1),n};function yr(e,t){for(let[n,r]of Object.entries(_r(t)))e[n]=(e[n]??0)+Math.max(0,r-(t.banked[n]??0)),t.banked[n]=r;for(let[n,r]of Object.entries(vr(t)))e[n]=Math.max(e[n]??0,r)}var br=(e,t)=>(e[t.of]??0)>=t.goal,xr=(e,t)=>gr.filter(n=>!t.includes(n.id)&&br(e,n)),Sr=2,Cr={Uint8Array,Int16Array,Int32Array,Float32Array},wr=e=>Object.keys(Cr).find(t=>e instanceof Cr[t])??null;function Tr(e,t){let n=e[0]??0,r=e.length,i=0;for(let t=0;t<r;t++)e[t]!==n&&i++;if(i*5<r){let i=[],a=[];for(let t=0;t<r;t++)e[t]!==n&&(i.push(t),a.push(e[t]));return{k:t,n:r,i,v:a,...n?{o:n}:{}}}let a=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),o=``;for(let e=0;e<a.length;e+=8192)o+=String.fromCharCode(...a.subarray(e,e+8192));return{k:t,n:e.length,b:btoa(o)}}function Er(e){let t=new Cr[e.k](e.n);if(e.b===void 0)return e.o&&t.fill(e.o),e.i.forEach((n,r)=>{t[n]=e.v[r]}),t;let n=atob(e.b),r=new Uint8Array(t.buffer);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);return t}var ei=new Set([`setup`,`rng`,`flow`,`queue`,`events`,`g`]),ti=e=>{let t={};for(let[n,r]of Object.entries(e)){if(ei.has(n))continue;let e=wr(r);t[n]=e?{z:Tr(r,e)}:r}return t},ni=(e,t)=>{for(let[n,r]of Object.entries(t)){let t=r?.z;e[n]=t?Er(t):r}},ri=e=>JSON.stringify({form:Sr,setup:e.setup,dice:e.rng.s,flow:ti(e.flow),game:ti(e)});function ii(e){try{let t=JSON.parse(e);if(t.form!==Sr)return null;let n=new mr(t.setup),r=n.tally;return ni(n,t.game),n.tally={...r,...n.tally},ni(n.flow,t.flow),n.rng.s=t.dice,n}catch{return null}}var ai=[`spiders`,`goblins`,`drill`,`water`,`lava`],oi=504e4/44100;function si(e){let t=[],n=e.foes.filter(e=>!e.asleep),r=t=>e.alarms.some(e=>e.kind===t);return n.some(e=>e.kind===`spider`)&&t.push(`spiders`),n.some(e=>e.kind===`goblin`&&!e.lead)&&t.push(`goblins`),n.some(e=>e.kind===`sapper`)&&t.push(`drill`),r(`flood`)&&t.push(`water`),r(`lava`)&&t.push(`lava`),t}var ci=class{state=`none`;parts=new Map;from=0;c;base;out;constructor(e,t,n){this.c=e,this.base=n,this.out=e.createGain(),this.out.gain.value=1.1,this.out.connect(t)}async fetch(e,t){let n=await fetch(`${this.base}music/${e}.ogg`);if(!n.ok)throw Error(`no ${e}`);let r=await n.arrayBuffer(),i=this.c;try{i=new OfflineAudioContext(2,1,t)}catch{}let a=await i.decodeAudioData(r),o=Math.round(oi*a.sampleRate);if(a.length>=o)return a;let s=i.createBuffer(a.numberOfChannels,o,a.sampleRate);for(let e=0;e<a.numberOfChannels;e++)s.copyToChannel(a.getChannelData(e),e);return s}play(e,t){let n=this.c.createBufferSource(),r=this.c.createGain(),i=this.c.currentTime+.05;return this.from||=i,n.buffer=e,n.loop=!0,n.loopEnd=Math.min(oi,e.duration),r.gain.value=t,n.connect(r),r.connect(this.out),n.start(i,(i-this.from)%oi),r}load(){this.state===`none`&&(this.state=`loading`,this.fetch(`song`,44100).then(e=>{this.play(e,0).gain.setTargetAtTime(1,this.c.currentTime,.6),this.state=`on`},()=>{this.state=`failed`}))}frame(e,t){if(this.state===`on`)for(let n of ai){let r=this.parts.get(n),i=e.includes(n);if(!r){if(!i)continue;r={g:this.c.createGain(),on:!1,hold:0},this.parts.set(n,r);let e=r;this.fetch(n,24e3).then(t=>{e.g=this.play(t,0),e.on=!1},()=>{})}r.hold=i?4:r.hold-t;let a=r.hold>0;a!==r.on&&(r.on=a,r.g.gain.setTargetAtTime(+!!a,this.c.currentTime,a?.6:1.4))}}},li={sound:.8,music:.5,shake:+!(typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches),quality:`auto`,tips:!0,big:!1,mute:!1,hard:0,mins:10,level:`normal`,grow:!1},I={known:0,deepest:0,gold:0,wins:0,top:0,today:null,learned:[],shift:{},most:{},badges:{}},ui=`dont-dig-there-2-settings`,di=`dont-dig-there-2-progress`;try{Object.assign(li,JSON.parse(localStorage.getItem(ui)??`{}`)),Object.assign(I,JSON.parse(localStorage.getItem(di)??`{}`))}catch{}Array.isArray(I.badges)&&(I.badges=Object.fromEntries(I.badges.map(e=>[e,1])));function fi(){try{localStorage.setItem(ui,JSON.stringify(li)),localStorage.setItem(di,JSON.stringify(I))}catch{}}var pi=`dont-dig-there-2-games`,mi=`dont-dig-there-2-game-`,hi=[];try{hi=JSON.parse(localStorage.getItem(pi)??`[]`).filter(e=>localStorage.getItem(mi+e.mode))}catch{}function gi(e,t){try{return localStorage.setItem(mi+e.mode,t),hi=[e,...hi.filter(t=>t.mode!==e.mode)],localStorage.setItem(pi,JSON.stringify(hi)),!0}catch{return yi(e.mode),!1}}var _i=e=>e.replace(/(habit\\*":\\*")deaf/g,`$1plain`);function vi(e){try{let t=localStorage.getItem(mi+e);return t&&_i(t)}catch{return null}}function yi(e){hi=hi.filter(t=>t.mode!==e);try{localStorage.removeItem(mi+e),localStorage.setItem(pi,JSON.stringify(hi))}catch{}}var bi=e=>(Math.random()*2-1)*e,xi=[0,0,-4,-2,0,5,7,0],Si=[[0,3,5,7],[7,5,3,5],[8,7,5,3],[5,3,2,-2],[0,3,7,10],[12,10,8,5],[7,10,7,2],[3,2,0,0]],Ci=class{c=null;fx;tune;hall;noise;loops={};beat=0;at=0;last=new Map;known=new Set;wet=0;hot=0;look=0;ear={x:0,y:0,dist:24};hymn=null;start(){if(this.c){this.c.state===`suspended`&&!document.hidden&&this.c.resume();return}let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=this.c=new e,n=t.createDynamicsCompressor();n.threshold.value=-15,n.ratio.value=5,n.connect(t.destination),this.fx=t.createGain(),this.tune=t.createGain(),this.fx.connect(n),this.tune.connect(n),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let r=this.noise.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=bi(1);let i=t.createBuffer(2,t.sampleRate*2.2,t.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=bi(1)*(1-e/t.length)**3}this.hall=t.createConvolver(),this.hall.buffer=i;let a=t.createGain();a.gain.value=.32,this.hall.connect(a),a.connect(n);for(let[e,n,r,i]of[[`cave`,210,.5,`lowpass`],[`water`,760,.5,`bandpass`],[`lava`,170,.8,`lowpass`]]){let a=t.createBufferSource(),o=t.createBiquadFilter(),s=t.createGain();a.buffer=this.noise,a.loop=!0,a.playbackRate.value=.9+Math.random()*.2,o.type=i,o.frequency.value=n,o.Q.value=r,s.gain.value=0,a.connect(o),o.connect(s),s.connect(this.fx),a.start(0,Math.random()),this.loops[e]={g:s,f:o}}this.hymn=new ci(t,this.tune,`./`),this.levels(),this.at=t.currentTime+.6}levels(){this.c&&(this.fx.gain.setTargetAtTime(li.mute?0:li.sound**1.6,this.c.currentTime,.05),this.tune.gain.setTargetAtTime(li.mute?0:li.music**1.6*.55,this.c.currentTime,.05))}quiet(e){this.c&&(e?this.c.suspend():this.c.resume())}tone(e,t,n,r={}){let i=this.c;if(!i||n<.004)return;let a=i.currentTime+(r.delay??0),o=i.createOscillator(),s=i.createGain();o.type=r.type??`sine`,o.frequency.setValueAtTime(e,a),r.to&&o.frequency.exponentialRampToValueAtTime(Math.max(20,r.to),a+t),s.gain.setValueAtTime(0,a),s.gain.linearRampToValueAtTime(n,a+(r.attack??.006)),s.gain.exponentialRampToValueAtTime(4e-4,a+t);let c=o;if(r.cut){let e=i.createBiquadFilter();e.type=`lowpass`,e.frequency.value=r.cut,o.connect(e),c=e}c.connect(s),s.connect(r.out??this.fx),r.hall&&s.connect(this.hall),o.start(a),o.stop(a+t+.05)}hiss(e,t,n,r={}){let i=this.c;if(!i||t<.004)return;let a=i.currentTime+(r.delay??0),o=i.createBufferSource(),s=i.createBiquadFilter(),c=i.createGain();o.buffer=this.noise,o.loop=!0,s.type=r.type??`bandpass`,s.Q.value=r.q??.8,s.frequency.setValueAtTime(n,a),r.to&&s.frequency.exponentialRampToValueAtTime(r.to,a+e),c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(t,a+(r.attack??.004)),c.gain.exponentialRampToValueAtTime(4e-4,a+e),o.connect(s),s.connect(c),c.connect(r.out??this.fx),r.hall&&c.connect(this.hall),o.start(a,Math.random()),o.stop(a+e+.05)}often(e,t){let n=this.c?.currentTime??0;return n-(this.last.get(e)??-9)<t?!1:(this.last.set(e,n),!0)}near(e,t){return 1/(1+(Math.hypot(e-this.ear.x,t-this.ear.y)/(6+this.ear.dist*.55))**2)*(1.1-Math.min(.6,this.ear.dist/110))}voice(e,t,n,r,i=0){this.tone(e,n,r,{type:`sawtooth`,to:t,cut:1300,delay:i,attack:.02,hall:!0}),this.tone(e*2.02,n*.8,r*.4,{type:`square`,to:t*2,cut:1900,delay:i,attack:.02})}click(e=`tap`){e===`no`?(this.tone(196,.1,.14,{type:`square`,to:150,cut:900}),this.tone(147,.16,.14,{type:`square`,to:110,delay:.09,cut:900})):e===`pick`?(this.tone(420+bi(20),.07,.15,{type:`triangle`}),this.tone(840+bi(20),.09,.08,{type:`triangle`,delay:.03})):this.tone(560+bi(25),.05,.12,{type:`triangle`})}ding(e,t){for(let[n,r,i]of[[660,1.5,.22],[1325,.9,.12],[1980,.5,.08],[2790,.25,.05]])this.tone(n,r,i*t,{delay:e,hall:!0});this.hiss(.02,.2*t,4e3,{delay:e})}chord(e,t,n,r,i){e.forEach((e,a)=>this.tone(t*2**(e/12),r,i,{delay:a*n,hall:!0,type:`triangle`}))}from(e,t,n){this.whisper(t.kind===`empty`?b[e.feel(t)].sound:t.kind,n)}listen(e){let t=null,n=1e9;for(let r of e.caves)if(!r.sealed&&!e.knows(r)){let e=Math.hypot(r.x-this.ear.x,r.y-this.ear.y)-r.r;e<n&&(n=e,t=r)}if(!t||n>this.ear.dist*.4){this.still=Math.max(this.still,1);return}if((this.still-=.25)>0)return;let r=n<3&&this.ear.dist<30;this.from(e,t,r?.8:.35*this.near(t.x,t.y)+.08),this.still=r?3:7+Math.random()*4}still=3;whisper(e,t=1){if(e===`vault`)for(let e=0;e<4;e++)this.tone(2100+Math.random()*1500,.12,.05*t,{type:`triangle`,delay:e*.09+Math.random()*.05,hall:!0});else if(e===`mushrooms`)[0,3,5,3].forEach((e,n)=>this.voice(150*2**(e/12),146*2**(e/12),.24,.07*t,n*.27));else if(e===`lost`)for(let e=0;e<3;e++)this.tone(190,.08,.34*t,{to:120,delay:e*.24,hall:!0});else if(e===`lake`)for(let e=0;e<3;e++)this.tone(900+Math.random()*700,.1,.16*t,{to:1900,delay:e*.23+Math.random()*.05,hall:!0});else if(e===`lava`){this.tone(62,.9,.4*t,{to:44,attack:.1});for(let e=0;e<4;e++)this.tone(120+bi(30),.12,.25*t,{to:210,delay:.15*e})}else if(e===`gas`)this.hiss(1.1,.22*t,4200,{type:`highpass`,attack:.3});else if(e===`goblins`)for(let e=0;e<4;e++)this.voice(330+bi(60),440+bi(90),.09,.1*t,e*.12);else if(e===`spiders`)for(let e=0;e<9;e++)this.hiss(.02,.28*t,3200+bi(900),{delay:e*.06+Math.random()*.03,q:3});else if(e===`crypt`)for(let e=0;e<6;e++)this.tone(700+bi(260),.05,.16*t,{type:`square`,cut:2200,delay:e*.085,hall:!0});else e===`hoard`?(this.tone(48,1.8,.5*t,{to:60,attack:.6}),this.hiss(1.8,.2*t,220,{type:`lowpass`,attack:.7,hall:!0})):e===`lair`?(this.tone(66,1.5,.4*t,{to:82,attack:.5}),this.hiss(1.5,.18*t,300,{type:`lowpass`,attack:.6,hall:!0})):e===`crystal`?[0,7,14,19].forEach((e,n)=>this.tone(1568*2**(e/12),.9,.05*t,{delay:n*.13,hall:!0})):e===`frost`&&(this.hiss(1.4,.16*t,2600,{to:5200,attack:.5,hall:!0}),this.tone(2093,.7,.05*t,{delay:.3,to:2217,hall:!0}))}medal(){this.c&&(this.ding(0,.5),this.chord([0,4,7,12,16],523,.07,.7,.1))}event(e,t){if(!this.c)return;let n=`x`in t?this.near(t.x,t.y):1;switch(t.k){case`chip`:if(n>.12&&this.often(`chip`,.05)){let e=t.rock!==j.DIRT;this.hiss(.035,.24*n,e?2600+bi(400):900+bi(150)),e?this.tone(1500+bi(350),.07,.07*n,{type:`triangle`,hall:!0}):this.tone(170+bi(30),.06,.16*n,{to:90})}break;case`dug`:n>.08&&this.often(`dug`,.05)&&this.hiss(.16,.3*n,420,{to:180,type:`lowpass`}),t.gold>=5&&this.often(`ore`,.06)&&(t.gold>=50?[0,7,12,16]:t.gold>=20?[0,7,12]:t.gold>=10?[0,7]:[0]).forEach((e,r)=>this.tone(1175*2**(e/12),.22,(.05+t.gold*.0012)*(.35+n),{delay:r*.06,hall:!0,type:`triangle`}));break;case`pay`:case`chest`:for(let e=0;e<8;e++)this.tone(1400+Math.random()*1600,.14,.07,{delay:e*.045,type:`triangle`,hall:!0});this.chord([0,4,7,12],587,.07,.5,.09);break;case`sealed`:this.tone(220,.5,.25,{type:`triangle`,hall:!0}),this.chord([0,7,12,16],440,.08,.7,.11);break;case`quota`:this.chord([0,5,9,12,17],392,.08,.7,.13);break;case`bell`:for(let e=0;e<6;e++)this.ding(e*.42,1);break;case`aboard`:this.often(`aboard`,.08)&&(this.tone(330+bi(40),.08,.12,{type:`triangle`,to:500}),this.hiss(.05,.16,1800,{delay:.03}));break;case`beer`:this.ding(0,.6),this.chord([0,4,7,12,16,19],392,.09,.8,.14);break;case`grow`:this.hiss(1.4,.34,220,{to:70,type:`lowpass`,hall:!0}),this.tone(46,1.3,.4,{to:33});break;case`crack`:this.hiss(.9,.55,300,{to:90,type:`lowpass`,hall:!0});for(let e=0;e<7;e++)this.hiss(.04,.34,1200+bi(900),{delay:e*.09+Math.random()*.05});this.tone(58,.9,.5,{to:38});break;case`fall`:this.tone(95+bi(25),.3,.5,{to:40}),this.hiss(.22,.4,700+bi(200),{to:160,type:`lowpass`,hall:!0});break;case`mood`:this.tone(52-t.level*3,2.2,.5,{to:34,attack:.4,hall:!0}),this.hiss(1.8,.24,160,{to:90,type:`lowpass`,attack:.4,hall:!0});break;case`trick`:this.chord([0,7,12,19],523,.05,.4,.12);break;case`saved`:this.tone(620,.7,.28,{type:`triangle`,to:600,hall:!0}),this.tone(1710,.4,.12,{hall:!0});break;case`scout`:this.from(e,e.caves[t.cave],.9);break;case`breach`:{let n=e.caves[t.cave].kind;n===`lake`?(this.hiss(1.6,.7,500,{to:1700,attack:.05,hall:!0}),this.tone(90,.7,.5,{to:40})):n===`lava`?(this.hiss(1.5,.6,260,{to:700,type:`lowpass`,hall:!0}),this.tone(60,1.2,.6,{to:34})):n===`gas`?this.hiss(1.8,.4,3600,{type:`highpass`,attack:.1}):n===`empty`?(this.tone(330,.5,.14,{type:`triangle`,to:220,hall:!0}),this.tone(330,.5,.06,{type:`triangle`,to:220,delay:.35,hall:!0})):x[n].danger?(this.whisper(n,1.6),this.tone(98,.8,.35,{type:`sawtooth`,to:92,cut:500,hall:!0})):this.chord([0,4,7,11,14],523,.09,.8,.1);break}case`say`:if(this.often(`say`,.12)){let n=e.miners.find(e=>e.id===t.id)??e.guards.find(e=>e.id===t.id);if(n){let e=this.near(n.x,n.y),r=210+n.id*37%120,i=Math.min(3,Math.ceil(t.text.length/4));for(let n=0;n<i;n++)this.voice(r*(1+bi(.12)),r*(t.text.endsWith(`?`)?1.5:.85),.09,.13*e,n*.1)}}break;case`died`:if(this.often(`died`,.09)){let e=420+bi(80);this.voice(e,e*.4,.4,.1+.16*n),this.tone(294,.9,.07,{delay:.35,hall:!0,type:`triangle`,to:277})}break;case`born`:t.guard?(this.tone(700,.2,.09,{type:`triangle`,to:720,hall:!0}),this.hiss(.05,.16,3e3)):this.often(`born`,.4)&&this.tone(196,.1,.1*n,{type:`triangle`,to:260});break;case`boom`:if(t.r<1){this.hiss(.6,.7,1700,{to:80,type:`lowpass`,hall:!0}),this.tone(160,.5,.6,{to:38});break}this.hiss(1.2,.95,1500,{to:55,type:`lowpass`,hall:!0}),this.tone(125,.9,.9,{to:27}),this.hiss(.08,.6,3e3,{type:`highpass`});for(let e=0;e<6;e++)this.hiss(.05,.12,1e3+bi(400),{delay:.4+Math.random()*.8});break;case`flame`:this.often(`flame`,.06)&&this.hiss(t.strong?.6:.25,(t.strong?.6:.2)*n,700,{to:160,type:`lowpass`});break;case`steam`:case`cool`:this.often(`steam`,.14)&&this.hiss(.4,.14*n,5200,{type:`highpass`});break;case`glass`:this.often(`glass`,.05)&&(this.hiss(.5,.25*n,4600,{type:`highpass`}),this.tone(1900+bi(500),.3,.05*n,{hall:!0}));break;case`burnt`:this.hiss(.5,.35*n,800,{to:300});break;case`full`:this.often(`full`,.2)&&this.hiss(.3,.2*n,500,{to:1600});break;case`shout`:this.voice(300,470,.16,.42),this.voice(480,250,.42,.42,.14);break;case`sign`:this.tone(130,.12,.35,{to:70}),this.hiss(.05,.3,1300),this.tone(130,.1,.25,{to:70,delay:.11});break;case`wall`:this.often(`wall`,.05)&&(this.hiss(.05,.36,900),this.tone(t.on?150:110,.12,.36,{to:70}));break;case`brace`:if(this.often(`brace`,.04)){let e=t.on?700+bi(60):430;this.tone(e,.22,.13,{type:`triangle`,hall:!0}),this.tone(e*2.76,.12,.06),this.hiss(.03,.2,2600)}break;case`job`:this.tone(330,.09,.14,{type:`triangle`,to:420});break;case`built`:for(let e=0;e<3;e++)this.hiss(.04,.3,1600,{delay:e*.13}),this.tone(190,.1,.24,{to:90,delay:e*.13});break;case`launch`:this.hiss(.35,.8*n,1300,{to:80,type:`lowpass`,hall:!0}),this.tone(130,.4,.6*n,{to:38}),this.voice(520,230,.75,.12*n,.08);break;case`land`:this.hiss(.16,.5*n,500,{to:90,type:`lowpass`}),this.tone(120,.18,.4*n,{to:48}),this.voice(210,130,.14,.12*n,.03);break;case`shot`:this.hiss(.3,.75*n,1500,{to:90,type:`lowpass`,hall:!0}),this.tone(150,.32,.6*n,{to:42}),this.hiss(.05,.4*n,3200,{type:`highpass`});break;case`fort`:this.chord([0,7,12],330,.09,.5,.1),this.tone(392,.5,.08,{type:`square`,cut:1500,hall:!0,delay:.3});break;case`ruin`:for(let e=0;e<6;e++)this.hiss(.09,.4,1100+bi(400),{delay:e*.07}),this.tone(170-e*14,.14,.26,{to:60,delay:e*.07});break;case`gate`:for(let e=0;e<7;e++)this.tone(480+bi(70),.06,.13,{type:`square`,cut:1800,delay:e*.055}),this.hiss(.03,.16,3e3,{delay:e*.055});this.tone(t.open?150:92,.5,.45,{to:t.open?190:46,delay:.38,hall:!0});break;case`drop`:this.hiss(.12,.45,1500),this.voice(520,160,.45,.2,.06),this.tone(80,.25,.4,{to:42,delay:.42});break;case`flare`:for(let e=0;e<9;e++)this.hiss(.12,.3*n,2600+e*260,{type:`highpass`,delay:e*.4*(1-e*.03)});break;case`fuse`:this.hiss(2.9,.12,4200,{type:`highpass`,attack:.05});for(let e=0;e<3;e++)this.tone(880,.05,.1,{delay:e,type:`square`,cut:2e3});break;case`hit`:this.often(`hit`,.06)&&(this.hiss(.04,.3*n,2200+bi(500)),this.tone(t.foe?520+bi(90):230+bi(40),.09,.12*n,{type:`triangle`,to:t.foe?480:120}));break;case`slain`:t.kind===`dragon`?(this.tone(110,2.4,.6,{type:`sawtooth`,to:30,cut:500,hall:!0}),this.chord([0,7,12,16,19,24],294,.14,1.6,.16)):t.kind===`kobold`?this.voice(760,300,.25,.18*n):this.often(`slain`,.06)&&this.voice(300+bi(60),110,.2,.2*n);break;case`rise`:this.whisper(`crypt`,.7*n);break;case`nest`:this.hiss(.8,.5,700,{to:120,type:`lowpass`,hall:!0}),this.chord([0,5,9],440,.09,.5,.09);break;case`liftHurt`:this.often(`home`,.8)&&(this.tone(82,.4,.5,{to:50}),this.hiss(.2,.3,500,{type:`lowpass`}));break;case`raid`:for(let e=0;e<4;e++)this.tone(e%2?87:73,.4,.5,{to:45,delay:e*.32,hall:!0});break;case`wake`:this.tone(70,2.6,.7,{type:`sawtooth`,to:130,cut:420,attack:.5,hall:!0}),this.hiss(2.4,.4,300,{to:900,attack:.6,hall:!0});break;case`visit`:this.tone(62,2.8,.7,{type:`sawtooth`,to:116,cut:420,attack:.4,hall:!0}),this.hiss(1.2,.8,900,{to:60,type:`lowpass`,hall:!0});break;case`stomp`:this.tone(90,.8,.8*Math.max(.3,n),{to:26}),this.hiss(.5,.5*n,500,{to:90,type:`lowpass`,hall:!0});break;case`creak`:if(this.often(`creak`,.12))for(let e=0;e<3;e++)this.tone(1800+bi(500),.12,.09*n,{delay:e*.09,hall:!0,type:`triangle`});break;case`freeze`:this.often(`freeze`,.1)&&(this.hiss(.18,.2*n,5e3,{type:`highpass`}),this.tone(2400+bi(500),.25,.05*n,{hall:!0}));break;case`melt`:this.often(`melt`,.1)&&this.hiss(.6,.25*n,4200,{to:1200});break;case`sneak`:for(let e=0;e<4;e++)this.voice(620+bi(120),820+bi(140),.07,.14,e*.11);break;case`theft`:this.voice(700,1100,.12,.2),this.voice(900,1250,.12,.2,.13);for(let e=0;e<4;e++)this.tone(1500-e*170,.12,.08,{delay:.1+e*.05,type:`triangle`});break;case`gone`:t.gold&&(this.voice(820,640,.09,.14),this.voice(760,560,.09,.14,.12),this.hiss(.3,.2,500,{to:160,type:`lowpass`}));break;case`breath`:if(t.breed===`water`){this.hiss(1.2,.6*Math.max(.3,n),900,{to:2400,attack:.08});break}this.hiss(1.1,.6*Math.max(.3,n),500,{to:1300,attack:.1});break;case`level`:this.chord([0,7],659,.08,.3,.07);break;case`end`:t.won?(this.chord([0,4,7,12,16,19,24],294,.13,1.8,.16),this.tone(46,2,.16,{type:`sawtooth`,to:92,cut:420,attack:.25}),this.hiss(2,.14,420,{type:`lowpass`,attack:.25})):([0,-1,-3,-7,-12].forEach((e,t)=>this.tone(220*2**(e/12),1.6,.18,{delay:t*.34,hall:!0,type:`triangle`})),this.tone(55,3,.4,{to:30,attack:.3}))}}frame(e,t,n){let r=this.c;if(!r||r.state!==`running`)return;let i=r.currentTime;if((this.look-=t)<0){this.look=.25;let t=0,r=0,i=this.ear.dist;for(let n=Math.max(0,Math.floor(this.ear.y-i/2));n<Math.min(e.h,this.ear.y+i/2);n+=2)for(let a=Math.max(0,Math.floor(this.ear.x-i));a<Math.min(e.w,this.ear.x+i);a+=2){let i=e.at(a,n);e.known[i]&&(e.water[i]>.1&&t++,e.lava[i]>.1&&r++)}this.wet=Math.min(1,t/40),this.hot=Math.min(1,r/25);let a=new Set(e.alarms.map(e=>e.key));if(n){for(let t of e.alarms)if(!this.known.has(t.key)){if(t.level>=4)for(let e=0;e<2;e++)this.tone(1318,.5,.13,{delay:e*.2,type:`triangle`,hall:!0}),this.tone(1975,.3,.05,{delay:e*.2});t.kind===`dig`&&this.from(e,e.caves[Number(t.key.slice(3))],t.level>=4?1.2:.6)}}n&&this.listen(e),this.known=a}let a=(e,t)=>{this.loops[e].g.gain.setTargetAtTime(n?t:t*.2,i,.3)};a(`cave`,.11),a(`water`,this.wet*.2),a(`lava`,this.hot*.6),n&&Math.random()<t*.35&&this.tone(1300+Math.random()*1500,.09,.018,{to:2600,hall:!0});let o=this.hymn;o.state===`none`&&li.music&&!li.mute&&o.load(),o.state===`failed`?this.music(e,n):o.frame(n?si(e):[],t)}music(e,t){let n=this.c,r=(t?Math.max(0,...e.alarms.map(e=>e.level)):0)>=3,i=this.tune,a=r?.2:.27;for(this.at<n.currentTime-1&&(this.at=n.currentTime+.1);this.at<n.currentTime+.25;){let e=this.beat++,t=e%8,o=Math.floor(e/8)%8,s=Math.floor(e/64),c=Math.max(0,this.at-n.currentTime),l=(e,t=0)=>146.8*2**(t+e/12),u=xi[o];if((t===0||t===4||r&&t===6)&&this.tone(l(u+(t===4?7:0),-1),.5,.26,{delay:c,type:`triangle`,cut:420,out:i}),t%4==2&&(this.hiss(.03,.05,3e3,{delay:c,out:i}),this.tone(1760,.09,.022,{delay:c,type:`triangle`,out:i,hall:!0})),(t===0||r&&t%2==0)&&this.tone(r?98:80,.18,r?.34:.2,{delay:c,to:42,out:i}),s%4!=3&&t%2==0){let e=l(Si[o][t/2],s%2?1:0);(t!==6||o%2!=0)&&(this.tone(e,.55,.12,{delay:c,type:s%4==2?`sawtooth`:`triangle`,cut:s%4==2?1e3:1700,out:i,hall:!0}),s%2&&this.tone(e/2,.5,.05,{delay:c,type:`triangle`,out:i}))}if(t===0&&o%2==0)for(let e of[0,3,7])this.tone(l(u+((u===5||u===7||u===-4||u===-2)&&e===3?4:e)),a*15,.028,{delay:c,type:`sawtooth`,cut:600,attack:.6,out:i,hall:!0});this.at+=a*(e%2?.88:1.12)}}},wi={hello:{icon:`beer`,title:`Dragons stole the gold and the beer`,text:`One of them is eight floors down, asleep on top of it all. Your crew wants it back. They dig by themselves, they never look first, and they never ask you. This is their drill. If it breaks, nobody goes anywhere.`},look:{icon:`hand`,title:`Look around`,text:`Hold the right mouse button and drag to move the view, or use W A S D. The wheel zooms. Point at anything to see what it is.`,finger:`Drag with one finger to move the view. Pinch with two to zoom. Tap anything to see what it is.`},sign:{icon:`sign`,title:`Point them at something shiny`,tool:`sign`,text:`Dwarfs do listen to signs. The three nearest will come and dig along your line.`,step:`Press on the first lit square and drag along the line to the ore.`},fee:{icon:`lift`,title:`The drill wants its fee`,look:`#tube`,text:`The first gold they dig up on every floor goes to the drill. When the bar is full, it can go down. Chests and rewards are always yours.`},bell:{icon:`bell`,title:`Leave, or stay?`,look:`#bell`,text:`The drill is paid. Ring the bell and everyone runs home, and half a minute later it leaves, with whoever is in it. Or stay a while: from now on every bit of gold is yours, and between floors there are things to buy.`},rock:{icon:`eye`,title:`Black holes`,text:`Every black hole is a cave. Some have a light in them, and you can see what is there. The dark ones could be anything. When a tunnel gets close, the rock is wet, or warm, or it smells. Hold the view over one and listen. Or let them dig, and be surprised.`},lake:{icon:`plug`,title:`What is in there?`,tool:`plug`,text:`It is dark, and it feels wet. That could be a lake that never stops running, or an old puddle. Dig, and you will know. Or close the whole rim with plugs: then it goes grey and quiet, and you never will.`,step:`Press on the cave to close all of it. Or let them dig: shut this card.`},dig:{icon:`shout`,title:`{who} is about to dig into {what}!`,tool:`shout`,text:`They will not stop by themselves. A shout sends everyone in the circle running home, and nobody digs there for 20 seconds.`,step:`Press on the dwarf.`},flood:{icon:`plug`,title:`The water is loose!`,tool:`plug`,text:`A plug in a tunnel is a wall of planks. Put it a few squares ahead of the water, quickly: water wrecks the drill fast. A hole stops it too. Then press the cave itself with the plug: it closes together with all the water that ran out, and stands still for good. That costs double while there is still a way out.`,step:`Press on the lit square.`},temper:{icon:`temper`,title:`The mountain is waking up`,look:`#mood`,text:`It does not like being dug in. The longer you stay, the crosser it gets, and dynamite makes it worse. Deeper down that means cracks, and later goblins. At the very end it falls on the drill. Closing a bad cave calms it down a little. Leaving always works.`},crack:{icon:`crack`,title:`The rock is giving way!`,tool:`plug`,text:`In a few seconds this bit breaks, and what is behind it comes out. One plug on any of the lit squares holds it. You can also press the button beside the warning on the left.`,step:`Press on one of the lit squares.`},late:{icon:`bell`,title:`{who} is not coming`,tool:`shout`,text:`Stubborn dwarfs do not care about a bell, and greedy ones want one more nugget. A shout gets them moving. Whoever is not in the drill when it leaves stays here for good.`,step:`Press on {who}.`},lava:{icon:`lava`,title:`That is lava`,text:`It moves slowly, but it burns through planks, and it never cools by itself. Where lava meets water, it turns to glass.`},burn:{icon:`bomb`,title:`The lava is loose!`,tool:`bomb`,text:`Dynamite leaves a hole without a bottom. All the lava in the world fits in there. It goes off after 3 seconds, it is not good for dwarfs, and the mountain hates it.`,step:`Press on the lit square, ahead of the lava.`},box:{icon:`gate`,title:`There is more in the box`,look:`#tools [data-tool=bomb]`,text:`The dynamite button holds other things, too: a single stick, a charge that waits, a floodgate and a pitfall. A dwarf has to walk there and build them. A gate in the wall of a lake, some goblins in the tunnel below, and one press does the rest.`},post:{icon:`post`,title:`A place of their own`,look:`#tools [data-tool=guard]`,text:`Your fighters walk their rounds near the drill and go after whatever comes close. Far away from it, nobody is looking. The fighter button also holds an outpost, for wherever your dwarfs are busy: two fighters move in and look after that part of the mine. With a cannon on top it also shoots, all by itself.`},cannon:{icon:`cannon`,title:`It fires dwarfs, too`,text:`The cannon shoots at monsters by itself. It also fires dwarfs: press it, then press the tunnel or open cave where they should land. The fighters who live there climb in, or else the two nearest diggers. They fly over rock, and whatever they land on will not like it.`},gas:{icon:`gas`,title:`Bad air`,text:`It never stops leaking. It creeps down your tunnels until it finds a torch or the drill, hisses for five seconds, and goes off. Then it starts again. Plug the tunnel to hold it, close the cave to end it. Or let it find some goblins first. It also blows ore out of the walls.`},goblins:{icon:`guard`,title:`A goblin den`,tool:`guard`,text:`They all come out, and the den keeps making more until it is broken. Fighters stay in your crew for good, and go after monsters by themselves.`,step:`Press on a tunnel. A fighter walks there and holds it.`},fight:{icon:`shout`,title:`Call them together`,tool:`shout`,text:`When there are monsters about, a shout also brings your fighters there. With no tool in hand you can press one fighter, then a tunnel to stand guard in, or the drill or an outpost to walk the rounds there.`,step:`Press where the fight is.`},trick:{icon:`gold`,title:`Let the mountain do it`,text:`Water, lava, burning air and dynamite kill monsters too, and that pays three times as much. A lake next to a goblin den is not a problem. It is a plan.`},spiders:{icon:`spider`,title:`A spider nest`,text:`Spiders are weak, but quick, and there are a lot of them. Get your fighters between them and the drill.`},crypt:{icon:`skull`,title:`An old crypt`,text:`The skeletons in there get up again the first time a fighter beats them. Water and lava do it properly. There is a chest inside.`},hoard:{icon:`dragon`,title:`Shhh`,text:`There it is, with your barrel. It wakes up a while after somebody digs in, or the moment somebody lifts the barrel, and nothing about it is friendly. Point at it to see what it does and what it cannot stand. Pay the drill first. Then fetch the barrel, and ring the bell the moment it is in.`},crystal:{icon:`gold`,title:`A crystal cave`,text:`The gems in there are real. So is the ceiling: digging shakes bits of it loose, and you see a shadow where they land. Lose a dwarf or two and get rich.`},frost:{icon:`flood`,title:`A frost cave`,text:`The cold creeps out along the tunnels. Dwarfs cannot stay in it for long, but it freezes deep water to ice and turns lava to rock, and monsters freeze, too. Next to a loose lake it is the best thing that could happen to you.`},lair:{icon:`dragon`,title:`A dragon lives here`,text:`It sleeps on three chests, and it stays asleep until somebody takes one, hits it or lets water in. Then it comes for the drill. Have fighters ready, then draw a line over the gold. Or plug it up and leave it alone. Point at the dragon to see what it cannot stand.`},kobold:{icon:`gold`,title:`Kobolds!`,text:`They do not fight, they steal. One of them runs to the drill, fills its sack from your purse and looks for a quiet corner to dig itself in. Dwarfs and fighters near it give chase. Catch it and you get all of it back.`},use:{icon:`eye`,title:`Bad caves are good for something`,text:`Ore dug out of a wet floor is washed clean and pays half as much again. Glass from lava and water pays 30. Goblins hide a stolen chest in their den. Ice stops a geyser. You do not have to close everything.`},good:{icon:`gold`,title:`This one is good!`,text:`Not every cave wants to eat you. Chests pay at once, the people from mushroom caves join your crew, and a lost patrol fights for you. The dark ones pay for the courage: 40 gold for opening one.`},raid:{icon:`raid`,title:`Goblins are coming`,text:`The mountain is cross enough to send them. A goblin digger tunnels straight for the drill, with friends behind it. Your fighters will meet them. Or be gone when they arrive.`},dark:{icon:`eye`,title:`Lights out`,text:`Here you only see what the dwarfs have dug. When one of them hears something behind the rock, you get a warning. Listen: water drips, lava rumbles, bones rattle.`},time:{icon:`pause`,title:`You can stop time`,text:`Press Space to stop time. You can still use every tool while it stands still. T jumps to the worst trouble. With no tool in hand, the right mouse button shouts.`,finger:`Press the pause button at the top to stop time. You can still use every tool while it stands still. Press a warning to jump to it.`}},Ti=class{now=null;task=null;g;queue=[];lake=-1;rockT=0;constructor(e){this.g=e;let t=e.setup,n=e.time<1;if(n&&t.floor===0&&this.add(`hello`,{x:e.hx,y:e.hy,r:3,dist:20}),this.add(`look`,null),t.dark&&this.add(`dark`,null),n&&e.has(`sign`)){let e=this.toOre();this.add(`sign`,e.length?this.mid(e):null,e)}this.next()}knows(e){return I.learned.includes(e)||this.now?.id===e||this.queue.some(t=>t.id===e)}add(e,t,n=[],r={},i=!1){let a=wi[e];if(!li.tips||this.knows(e)||a.tool&&!this.g.has(a.tool))return;let o={id:e,text:{...a,step:a.step?.replace(/\{(\w+)\}/g,(e,t)=>r[t]??``)},title:a.title.replace(/\{(\w+)\}/g,(e,t)=>r[t]??``),spot:t,path:n};i?this.queue.unshift(o):this.queue.push(o)}next(){this.now=this.queue.shift()??null}get frozen(){return!!this.now}finish(){this.now&&(I.learned.push(this.now.id),fi(),this.next())}used(e){this.now?.text.tool===e&&this.finish()}mid(e){let t=this.g,n=e[0],r=e.at(-1);return{x:(n%t.w+r%t.w)/2,y:(Math.floor(n/t.w)+Math.floor(r/t.w))/2,r:0,dist:20}}toOre(){let e=this.g,t=e.at(e.hx,e.hy+2),n=-1,r=e.reach(t,!0,220,t=>N(e.rock[t])&&tt[e.rock[t]].gold>=5&&Math.hypot(t%e.w-e.hx,Math.floor(t/e.w)-e.hy)>8?(n=t,!0):!1);if(n<0)return[];let i=[n,...e.way(r,n)].reverse(),a=i.findIndex(t=>!M(e.rock[t]));return a<0?[]:i.slice(a)}ahead(e,t,n){let r=this.g,i=r.at(e,t),a=new Set([i]);for(let e=0;e<n;e++){let e=r.sides().map(e=>i+e).filter(e=>M(r.rock[e])&&r.home[e]>=0&&!a.has(e)).sort((e,t)=>r.home[e]-r.home[t])[0];if(e===void 0||r.home[e]<2)break;i=e,a.add(i)}return i}look(e,t){let n=this.g,r=e=>{let t=n.caves[e];return{x:t.x,y:t.y,r:t.r+1,dist:18}};for(let t of e){if(t.k===`scout`){let e=n.caves[t.cave].kind,i=x[e].danger,a={hoard:`hoard`},o=n.caves[t.cave];n.feel(o)===`wet`&&!n.knows(o)&&!this.knows(`lake`)&&n.has(`plug`)&&(this.lake=t.cave,this.add(`lake`,r(t.cave))),n.knows(o)&&e!==`empty`&&e!==`lake`&&e!==`gas`&&this.add(i?a[e]??e:`good`,r(t.cave))}if(t.k===`breach`){let e=n.caves[t.cave].kind;if((e===`lake`||e===`lava`)&&n.home[n.at(t.x,t.y)]!==void 0){let r=this.ahead(t.x,t.y,6),i=r%n.w,a=Math.floor(r/n.w),o=e===`lake`?`flood`:`burn`,s=wi[o].tool;n.gold>=n.price(s)&&!n.refuse(s,i,a)&&this.add(o,{x:i,y:a,r:.8,dist:18},[r],{},!0)}e===`gas`?this.add(`gas`,r(t.cave),[],{},!0):e!==`empty`&&e!==`lake`&&this.add(x[e].danger?e:`good`,r(t.cave))}if((t.k===`sneak`||t.k===`theft`)&&this.add(`kobold`,{x:t.x,y:t.y,r:2,dist:20}),t.k===`dug`&&t.wash&&this.add(`use`,{x:t.x,y:t.y,r:2,dist:18}),t.k===`fort`&&t.gun&&this.add(`cannon`,{x:t.x,y:t.y,r:1.4,dist:18}),t.k===`raid`&&this.add(`raid`,{x:t.x,y:t.y,r:2.5,dist:24}),t.k===`quota`&&!n.setup.prize&&this.add(`bell`,null),t.k===`mood`&&this.add(`temper`,null),t.k===`trick`&&this.add(`trick`,{x:t.x,y:t.y,r:2,dist:18}),t.k===`crack`){let e=n.cracks.find(e=>e.cave===t.cave);e&&n.gold>=n.price(`plug`)&&this.add(`crack`,{x:t.x,y:t.y,r:2,dist:16},e.cells,{},!0)}}let i=n.alarms.find(e=>e.kind===`dig`&&e.level>=4),a=n.bell&&n.bell.t<26?n.miners.find(e=>e.late):null;if(i&&!(n.cool.shout??0)&&(!n.knows(n.caves[Number(i.key.slice(3))])||x[n.caves[Number(i.key.slice(3))].kind].danger)){let e=n.caves[Number(i.key.slice(3))];this.add(`dig`,{x:i.x,y:i.y,r:1.2,dist:16},[],{who:i.text.split(` `)[0],what:n.setup.dark?`something`:n.knows(e)?x[e.kind].what:`a dark cave`},!0)}if(a&&!(n.cool.shout??0)&&this.add(`late`,{x:Math.round(a.x),y:Math.round(a.y),r:1.2,dist:16},[],{who:a.name.split(` `)[0]},!0),n.time>9&&!n.bell&&n.owed&&this.add(`fee`,null),(this.rockT+=t)>20&&!n.setup.dark&&!n.bell){let e=n.caves.filter(e=>!e.seen).sort((e,t)=>Math.hypot(e.x-n.hx,e.y-n.hy)-Math.hypot(t.x-n.hx,t.y-n.hy))[0];e&&this.add(`rock`,r(e.id))}if(!n.setup.shift&&n.setup.floor>0&&n.time>60&&n.has(`shout`)&&this.add(`time`,null),n.has(`bomb`)&&!n.bell&&n.time>50&&(n.setup.shift||n.setup.floor>2)&&!n.alarms.some(e=>e.level>=4)&&this.add(`box`,null),n.guards.length>1&&!n.bell){let e=n.alarms.find(e=>e.kind===`foes`);e&&n.known[n.at(e.x,e.y)]&&!n.refuse(`shout`,e.x,e.y)&&this.add(`fight`,{x:e.x,y:e.y,r:1.5,dist:20})}n.has(`guard`)&&n.guards.length>1&&!n.forts.length&&!n.bell&&n.time>80&&n.gold>=n.price(`post`)+220&&!n.alarms.some(e=>e.level>=3)&&this.add(`post`,null);let o=n.caves[this.lake],s=o&&!o.open&&!o.sealed?n.rimOf(o).filter(e=>tt[n.rock[e]].secs>0&&!n.braced[e]).length:0;this.task=s&&!this.now?{icon:`plug`,text:`The wet cave: ${s} blue square${s===1?``:`s`} left to plug`}:null,this.now||this.next()}},Ei=class{keys=new Set;x=innerWidth/2;y=innerHeight/2;over=!1;touch=!1;touches=new Map;doing=`none`;moved=0;wait=0;constructor(e,t){let n=()=>{let[e,t]=[...this.touches.values()];return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,d:Math.hypot(e.x-t.x,e.y-t.y)}},r={x:0,y:0,d:1};e.addEventListener(`pointerdown`,i=>{t.any(),this.over=!0,this.touch=i.pointerType===`touch`,this.x=i.clientX,this.y=i.clientY,this.moved=0;try{e.setPointerCapture(i.pointerId)}catch{}if(document.activeElement?.blur?.(),this.touch){if(this.touches.set(i.pointerId,{x:i.clientX,y:i.clientY}),this.touches.size===2){clearTimeout(this.wait),this.doing===`draw`&&t.cancel(),this.doing=`view`,r=n();return}if(this.touches.size>2)return;this.doing=`wait`,t.mode()===`draw`&&(t.move(this.x,this.y),this.wait=window.setTimeout(()=>{this.doing===`wait`&&this.touches.size===1&&(this.doing=`draw`,t.down(this.x,this.y))},80));return}if(i.button!==0){this.doing=`view`;return}let a=t.mode();a===`draw`?(this.doing=`draw`,t.down(i.clientX,i.clientY)):a===`tap`?(this.doing=`none`,t.tap(i.clientX,i.clientY)):this.doing=`wait`}),e.addEventListener(`pointermove`,e=>{if(e.pointerType===`touch`){let i=this.touches.get(e.pointerId);if(!i)return;if(i.x=e.clientX,i.y=e.clientY,this.touches.size>=2){let e=n();t.pan(e.x-r.x,e.y-r.y),r.d>10&&t.zoom(r.d/Math.max(10,e.d),e.x,e.y),r=e;return}}let i=e.clientX-this.x,a=e.clientY-this.y;this.x=e.clientX,this.y=e.clientY,this.over=!0,this.moved+=Math.abs(i)+Math.abs(a),this.doing===`wait`&&this.moved>9&&t.mode()!==`draw`&&(this.doing=`view`),this.doing===`view`&&t.pan(i,a),t.move(e.clientX,e.clientY)});let i=e=>{let i=this.doing,a=e.type===`pointercancel`;if(e.pointerType===`touch`&&(this.touches.delete(e.pointerId),clearTimeout(this.wait),this.touches.size)){if(this.touches.size>=2)r=n();else{this.doing=`view`;let e=[...this.touches.values()][0];this.x=e.x,this.y=e.y}}else this.doing=`none`,i===`draw`?a?t.cancel():t.up(e.clientX,e.clientY):i===`wait`&&!a?t.mode()===`draw`?(t.down(e.clientX,e.clientY),t.up(e.clientX,e.clientY)):t.tap(e.clientX,e.clientY):i===`view`&&this.moved<6&&e.button===2&&t.back(e.clientX,e.clientY),this.touch&&(this.over=!1)};e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i),e.addEventListener(`pointerleave`,()=>{this.doing===`none`&&(this.over=!1)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`wheel`,e=>{e.preventDefault(),t.zoom(Math.exp(Math.max(-60,Math.min(60,e.deltaMode?e.deltaY*24:e.deltaY))*.0026),e.clientX,e.clientY)},{passive:!1}),addEventListener(`keydown`,e=>{let n=e.target;if(/^(SELECT|TEXTAREA)$/.test(n.tagName)||n.tagName===`INPUT`&&e.key!==`Escape`||e.ctrlKey||e.metaKey||e.altKey)return;let r=e.key.toLowerCase();if(r===` `||r.startsWith(`arrow`)){if(n.tagName===`BUTTON`&&r===` `){if(!n.closest(`#hud`))return;n.blur()}e.preventDefault()}(n.tagName!==`BUTTON`||r!==`enter`)&&(this.keys.has(r)||t.key(r),this.keys.add(r))}),addEventListener(`keyup`,e=>this.keys.delete(e.key.toLowerCase())),addEventListener(`blur`,()=>{this.keys.clear(),this.doing===`draw`&&t.cancel(),this.doing=`none`,this.touches.clear()})}axis(){let e=this.keys,t=(...t)=>+!!t.some(t=>e.has(t));return{x:t(`d`,`arrowright`)-t(`a`,`arrowleft`),y:t(`s`,`arrowdown`)-t(`w`,`arrowup`)}}},ea=1e3,ta=1001,na=1002,ra=1003,ia=1004,aa=1005,oa=1006,sa=1007,ca=1008,la=1009,ua=1010,da=1011,fa=1012,pa=1013,ma=1014,ha=1015,ga=1016,_a=1017,va=1018,ya=1020,ba=35902,xa=35899,Sa=1021,Ca=1022,wa=1023,Ta=1026,Ea=1027,eo=1028,to=1029,no=1030,ro=1031,io=1033,ao=33776,oo=33777,so=33778,co=33779,lo=35840,uo=35841,fo=35842,po=35843,mo=36196,ho=37492,go=37496,_o=37488,vo=37489,yo=37490,bo=37491,xo=37808,So=37809,Co=37810,wo=37811,To=37812,Eo=37813,es=37814,ts=37815,ns=37816,rs=37817,is=37818,as=37819,os=37820,ss=37821,cs=36492,ls=36494,us=36495,ds=36283,fs=36284,ps=36285,ms=36286,hs=2300,gs=2301,_s=2302,vs=2303,ys=2400,bs=2401,xs=2402,Ss=3200,Cs=`srgb`,ws=`srgb-linear`,Ts=`linear`,Es=`srgb`,ec=7680,tc=35044,nc=35048,rc=2e3;function ic(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ac(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function oc(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function sc(){let e=oc(`canvas`);return e.style.display=`block`,e}var cc={};function lc(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function uc(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=uc(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=uc(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function dc(...e){let t=e.join(` `);t in cc||(cc[t]=!0,L(...e))}function fc(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var pc={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},mc=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},hc=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),gc=Math.PI/180,_c=180/Math.PI;function vc(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(hc[e&255]+hc[e>>8&255]+hc[e>>16&255]+hc[e>>24&255]+`-`+hc[t&255]+hc[t>>8&255]+`-`+hc[t>>16&15|64]+hc[t>>24&255]+`-`+hc[n&63|128]+hc[n>>8&255]+`-`+hc[n>>16&255]+hc[n>>24&255]+hc[r&255]+hc[r>>8&255]+hc[r>>16&255]+hc[r>>24&255]).toLowerCase()}function yc(e,t,n){return Math.max(t,Math.min(n,e))}function bc(e,t){return(e%t+t)%t}function xc(e,t,n){return(1-n)*e+n*t}function Sc(e){return 2**Math.floor(Math.log2(e))}function Cc(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function wc(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Cc(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Tc(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Cc(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Ec=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yc(this.x,e.x,t.x),this.y=yc(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yc(this.x,e,t),this.y=yc(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yc(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yc(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},el=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yc(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yc(this.x,e.x,t.x),this.y=yc(this.y,e.y,t.y),this.z=yc(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yc(this.x,e,t),this.y=yc(this.y,e,t),this.z=yc(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yc(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tl.copy(this).projectOnVector(e),this.sub(tl)}reflect(e){return this.sub(tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yc(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new z,nl=new el,rl=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return dc(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(il.makeScale(e,t)),this}rotate(e){return dc(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(il.makeRotation(-e)),this}translate(e,t){return dc(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},il=new rl,al=new rl().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ol=new rl().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),sl=function(){let e={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=cl(e.r),e.g=cl(e.g),e.b=cl(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ll(e.r),e.g=ll(e.g),e.b=ll(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ts:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ws]:{primaries:t,whitePoint:r,transfer:Ts,toXYZ:al,fromXYZ:ol,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Cs},outputColorSpaceConfig:{drawingBufferColorSpace:Cs}},[Cs]:{primaries:t,whitePoint:r,transfer:Es,toXYZ:al,fromXYZ:ol,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Cs}}}),e}();function cl(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ll(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ul,dl=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ul===void 0&&(ul=oc(`canvas`)),ul.width=e.width,ul.height=e.height;let t=ul.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ul}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=oc(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=cl(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(cl(t[e]/255)*255):t[e]=cl(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},fl=0,pl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fl++}),this.uuid=vc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ml(r[t].image)):e.push(ml(r[t]))}else e=ml(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ml(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?dl.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var hl=0,gl=new z,_l=class e extends mc{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ta,i=ta,a=oa,o=ca,s=wa,c=la,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hl++}),this.uuid=vc(),this.name=``,this.source=new pl(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new Ec(0,0),this.repeat=new Ec(1,1),this.center=new Ec(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rl,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ea:e.x-=Math.floor(e.x);break;case ta:e.x=e.x<0?0:1;break;case na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ea:e.y-=Math.floor(e.y);break;case ta:e.y=e.y<0?0:1;break;case na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_l.DEFAULT_IMAGE=null,_l.DEFAULT_MAPPING=300,_l.DEFAULT_ANISOTROPY=1;var vl=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yc(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yc(this.x,e.x,t.x),this.y=yc(this.y,e.y,t.y),this.z=yc(this.z,e.z,t.z),this.w=yc(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yc(this.x,e,t),this.y=yc(this.y,e,t),this.z=yc(this.z,e,t),this.w=yc(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yc(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yl=class extends mc{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oa,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vl(0,0,e,t),this.scissorTest=!1,this.viewport=new vl(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new _l({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:oa,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new pl(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},bl=class extends yl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xl=class extends _l{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ra,this.minFilter=ra,this.wrapR=ta,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Sl=class extends _l{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ra,this.minFilter=ra,this.wrapR=ta,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Cl=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/wl.setFromMatrixColumn(e,0).length(),i=1/wl.setFromMatrixColumn(e,1).length(),a=1/wl.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(El,e,eu)}lookAt(e,t,n){let r=this.elements;return ru.subVectors(e,t),ru.lengthSq()===0&&(ru.z=1),ru.normalize(),tu.crossVectors(n,ru),tu.lengthSq()===0&&(Math.abs(n.z)===1?ru.x+=1e-4:ru.z+=1e-4,ru.normalize(),tu.crossVectors(n,ru)),tu.normalize(),nu.crossVectors(ru,tu),r[0]=tu.x,r[4]=nu.x,r[8]=ru.x,r[1]=tu.y,r[5]=nu.y,r[9]=ru.y,r[2]=tu.z,r[6]=nu.z,r[10]=ru.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],te=r[14],ne=r[3],re=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*ee+c*ne,i[4]=a*S+o*E+s*k+c*re,i[8]=a*C+o*D+s*A+c*ie,i[12]=a*w+o*O+s*te+c*ae,i[1]=l*x+u*T+d*ee+f*ne,i[5]=l*S+u*E+d*k+f*re,i[9]=l*C+u*D+d*A+f*ie,i[13]=l*w+u*O+d*te+f*ae,i[2]=p*x+m*T+h*ee+g*ne,i[6]=p*S+m*E+h*k+g*re,i[10]=p*C+m*D+h*A+g*ie,i[14]=p*w+m*O+h*te+g*ae,i[3]=_*x+v*T+y*ee+b*ne,i[7]=_*S+v*E+y*k+b*re,i[11]=_*C+v*D+y*A+b*ie,i[15]=_*w+v*O+y*te+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=wl.set(r[0],r[1],r[2]).length(),o=wl.set(r[4],r[5],r[6]).length(),s=wl.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Tl.copy(this);let c=1/a,l=1/o,u=1/s;return Tl.elements[0]*=c,Tl.elements[1]*=c,Tl.elements[2]*=c,Tl.elements[4]*=l,Tl.elements[5]*=l,Tl.elements[6]*=l,Tl.elements[8]*=u,Tl.elements[9]*=u,Tl.elements[10]*=u,t.setFromRotationMatrix(Tl),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=rc,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=rc,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wl=new z,Tl=new Cl,El=new z(0,0,0),eu=new z(1,1,1),tu=new z,nu=new z,ru=new z,iu=new Cl,au=new el,ou=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(yc(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-yc(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(yc(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-yc(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(yc(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-yc(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(iu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return au.setFromEuler(this),this.setFromQuaternion(au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ou.DEFAULT_ORDER=`XYZ`;var su=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},cu=0,lu=new z,uu=new el,du=new Cl,fu=new z,pu=new z,mu=new z,hu=new el,gu=new z(1,0,0),_u=new z(0,1,0),vu=new z(0,0,1),yu={type:`added`},bu={type:`removed`},xu={type:`childadded`,child:null},Su={type:`childremoved`,child:null},Cu=!0,wu=!0,Tu=class e extends mc{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=vc(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new ou,r=new el,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Cl},normalMatrix:{value:new rl}}),this.matrix=new Cl,this.matrixWorld=new Cl,this.matrixAutoUpdate=Cu,this.matrixWorldAutoUpdate=wu,this.matrixWorldNeedsUpdate=!1,this.layers=new su,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return uu.setFromAxisAngle(e,t),this.quaternion.multiply(uu),this}rotateOnWorldAxis(e,t){return uu.setFromAxisAngle(e,t),this.quaternion.premultiply(uu),this}rotateX(e){return this.rotateOnAxis(gu,e)}rotateY(e){return this.rotateOnAxis(_u,e)}rotateZ(e){return this.rotateOnAxis(vu,e)}translateOnAxis(e,t){return lu.copy(e).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gu,e)}translateY(e){return this.translateOnAxis(_u,e)}translateZ(e){return this.translateOnAxis(vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(du.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fu.copy(e):fu.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),pu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?du.lookAt(pu,fu,this.up):du.lookAt(fu,pu,this.up),this.quaternion.setFromRotationMatrix(du),r&&(du.extractRotation(r.matrixWorld),uu.setFromRotationMatrix(du),this.quaternion.premultiply(uu.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yu),xu.child=e,this.dispatchEvent(xu),xu.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bu),Su.child=e,this.dispatchEvent(Su),Su.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),du.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),du.multiply(e.parent.matrixWorld)),e.applyMatrix4(du),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yu),xu.child=e,this.dispatchEvent(xu),xu.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pu,e,mu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pu,hu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dc(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Cu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){dc(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Cu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dc(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),wu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){dc(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),wu=e}};Tu.DEFAULT_UP=new z(0,1,0);var Eu=class extends Tu{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ed={type:`move`},td=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Eu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Eu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Eu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ed)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Eu;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nd={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},rd={h:0,s:0,l:0},id={h:0,s:0,l:0};function ad(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var od=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cs){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,sl.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=sl.workingColorSpace){return this.r=e,this.g=t,this.b=n,sl.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=sl.workingColorSpace){if(e=bc(e,1),t=yc(t,0,1),n=yc(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ad(i,r,e+1/3),this.g=ad(i,r,e),this.b=ad(i,r,e-1/3)}return sl.colorSpaceToWorking(this,r),this}setStyle(e,t=Cs){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cs){let n=nd[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cl(e.r),this.g=cl(e.g),this.b=cl(e.b),this}copyLinearToSRGB(e){return this.r=ll(e.r),this.g=ll(e.g),this.b=ll(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cs){return sl.workingToColorSpace(sd.copy(this),e),Math.round(yc(sd.r*255,0,255))*65536+Math.round(yc(sd.g*255,0,255))*256+Math.round(yc(sd.b*255,0,255))}getHexString(e=Cs){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=sl.workingColorSpace){sl.workingToColorSpace(sd.copy(this),t);let n=sd.r,r=sd.g,i=sd.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=sl.workingColorSpace){return sl.workingToColorSpace(sd.copy(this),t),e.r=sd.r,e.g=sd.g,e.b=sd.b,e}getStyle(e=Cs){sl.workingToColorSpace(sd.copy(this),e);let t=sd.r,n=sd.g,r=sd.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(rd),this.setHSL(rd.h+e,rd.s+t,rd.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rd),e.getHSL(id),rd.s===0&&(rd.h=id.h),id.s===0&&(id.h=rd.h);let n=xc(rd.h,id.h,t),r=xc(rd.s,id.s,t),i=xc(rd.l,id.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sd=new od;od.NAMES=nd;var cd=class extends Tu{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ou,this.environmentIntensity=1,this.environmentRotation=new ou,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ld=new z,ud=new z,dd=new z,fd=new z,pd=new z,md=new z,hd=new z,gd=new z,_d=new z,vd=new z,yd=new vl,bd=new vl,xd=new vl,Sd=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ld.subVectors(e,t),r.cross(ld);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ld.subVectors(r,t),ud.subVectors(n,t),dd.subVectors(e,t);let a=ld.dot(ld),o=ld.dot(ud),s=ld.dot(dd),c=ud.dot(ud),l=ud.dot(dd),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,fd)!==null&&fd.x>=0&&fd.y>=0&&fd.x+fd.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,fd)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,fd.x),s.addScaledVector(a,fd.y),s.addScaledVector(o,fd.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return yd.setScalar(0),bd.setScalar(0),xd.setScalar(0),yd.fromBufferAttribute(e,t),bd.fromBufferAttribute(e,n),xd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(yd,i.x),a.addScaledVector(bd,i.y),a.addScaledVector(xd,i.z),a}static isFrontFacing(e,t,n,r){return ld.subVectors(n,t),ud.subVectors(e,t),ld.cross(ud).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ld.subVectors(this.c,this.b),ud.subVectors(this.a,this.b),ld.cross(ud).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;pd.subVectors(r,n),md.subVectors(i,n),gd.subVectors(e,n);let s=pd.dot(gd),c=md.dot(gd);if(s<=0&&c<=0)return t.copy(n);_d.subVectors(e,r);let l=pd.dot(_d),u=md.dot(_d);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(pd,a);vd.subVectors(e,i);let f=pd.dot(vd),p=md.dot(vd);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(md,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return hd.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(hd,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(pd,a).addScaledVector(md,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cd=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Td.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Td.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Td.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Td):Td.fromBufferAttribute(r,t),Td.applyMatrix4(e.matrixWorld),this.expandByPoint(Td);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ed.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ed.copy(e.boundingBox)),Ed.applyMatrix4(e.matrixWorld),this.union(Ed)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Td),Td.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(sf),cf.subVectors(this.max,sf),ef.subVectors(e.a,sf),tf.subVectors(e.b,sf),nf.subVectors(e.c,sf),!ff(df,ef,tf,nf,cf)))return!1;rf.subVectors(tf,ef),af.subVectors(nf,tf),of.subVectors(ef,nf);let t=[0,-rf.z,rf.y,0,-af.z,af.y,0,-of.z,of.y,rf.z,0,-rf.x,af.z,0,-af.x,of.z,0,-of.x,-rf.y,rf.x,0,-af.y,af.x,0,-of.y,of.x,0];return ff(t,ef,tf,nf,cf)?(lf.crossVectors(rf,af),t=[lf.x,lf.y,lf.z],ff(t,ef,tf,nf,cf)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Td).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Td).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(wd[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wd[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wd[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wd[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wd[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wd[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wd[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wd[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wd)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wd=[new z,new z,new z,new z,new z,new z,new z,new z],Td=new z,Ed=new Cd,ef=new z,tf=new z,nf=new z,rf=new z,af=new z,of=new z,sf=new z,cf=new z,lf=new z,uf=new z,df=[1,0,0,0,1,0,0,0,1];function ff(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){uf.fromArray(e,a);let o=i.x*Math.abs(uf.x)+i.y*Math.abs(uf.y)+i.z*Math.abs(uf.z),s=t.dot(uf),c=n.dot(uf),l=r.dot(uf);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pf=new z,mf=new Ec,hf=0,gf=class extends mc{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hf++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=tc,this.updateRanges=[],this.gpuType=ha,this.version=0,this._normalizationScale=e===void 0?void 0:Cc(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mf.fromBufferAttribute(this,t),mf.applyMatrix3(e),this.setXY(t,mf.x,mf.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pf.fromBufferAttribute(this,t),pf.applyMatrix3(e),this.setXYZ(t,pf.x,pf.y,pf.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pf.fromBufferAttribute(this,t),pf.applyMatrix4(e),this.setXYZ(t,pf.x,pf.y,pf.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pf.fromBufferAttribute(this,t),pf.applyNormalMatrix(e),this.setXYZ(t,pf.x,pf.y,pf.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pf.fromBufferAttribute(this,t),pf.transformDirection(e),this.setXYZ(t,pf.x,pf.y,pf.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?wc(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Tc(e,this.array):Math.round(e*t)}},_f=class extends gf{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vf=class extends gf{constructor(e,t,n){super(new Uint32Array(e),t,n)}},yf=class extends gf{constructor(e,t,n){super(new Float32Array(e),t,n)}},bf=new Cd,xf=new z,Sf=new z,Cf=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?bf.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xf.subVectors(e,this.center);let t=xf.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xf,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xf.copy(e.center).add(Sf)),this.expandByPoint(xf.copy(e.center).sub(Sf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wf=0,Tf=new Cl,Ef=new Tu,ep=new z,tp=new Cd,np=new Cd,rp=new z,ip=new z,ap=new z,op=class e extends mc{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=vc(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ic(e)?vf:_f)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new rl().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tf.makeRotationFromQuaternion(e),this.applyMatrix4(Tf),this}rotateX(e){return Tf.makeRotationX(e),this.applyMatrix4(Tf),this}rotateY(e){return Tf.makeRotationY(e),this.applyMatrix4(Tf),this}rotateZ(e){return Tf.makeRotationZ(e),this.applyMatrix4(Tf),this}translate(e,t,n){return Tf.makeTranslation(e,t,n),this.applyMatrix4(Tf),this}scale(e,t,n){return Tf.makeScale(e,t,n),this.applyMatrix4(Tf),this}lookAt(e){return Ef.lookAt(e),Ef.updateMatrix(),this.applyMatrix4(Ef.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ep).negate(),this.translate(ep.x,ep.y,ep.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new yf(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cd);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];tp.setFromBufferAttribute(n),this.morphTargetsRelative?(ip.addVectors(this.boundingBox.min,tp.min),ap.addVectors(this.boundingBox.max,tp.max),this.boundingBox.expandByPoint(ip),this.boundingBox.expandByPoint(ap)):(this.boundingBox.expandByPoint(tp.min),this.boundingBox.expandByPoint(tp.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cf);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(tp.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];np.setFromBufferAttribute(n),this.morphTargetsRelative?(ip.addVectors(tp.min,np.min),ap.addVectors(tp.max,np.max),tp.expandByPoint(ip),tp.expandByPoint(ap)):(tp.expandByPoint(np.min),tp.expandByPoint(np.max))}tp.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)rp.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(rp));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)rp.fromBufferAttribute(a,t),o&&(ep.fromBufferAttribute(e,t),rp.add(ep)),r=Math.max(r,n.distanceToSquared(rp))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new gf(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new Ec,p=new Ec,m=new Ec,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new gf(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rp.fromBufferAttribute(e,t),rp.normalize(),e.setXYZ(t,rp.x,rp.y,rp.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gf(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},sp=new z,cp=new z,lp=new rl,up=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=sp.subVectors(n,t).cross(cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(sp),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lp.getNormalMatrix(e),r=this.coplanarPoint(sp).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dp=0,fp=class extends mc{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=vc(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new od(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ec,this.stencilZFail=ec,this.stencilZPass=ec,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new od().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new up().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Ec().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ec().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},pp=new z,mp=new z,hp=new z,gp=new z,_p=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pp)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pp.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pp.copy(this.origin).addScaledVector(this.direction,t),pp.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){mp.copy(e).add(t).multiplyScalar(.5),hp.copy(t).sub(e).normalize(),gp.copy(this.origin).sub(mp);let i=e.distanceTo(t)*.5,a=-this.direction.dot(hp),o=gp.dot(this.direction),s=-gp.dot(hp),c=gp.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(mp).addScaledVector(hp,d),f}intersectSphere(e,t){if(e.radius<0)return null;pp.subVectors(e.center,this.origin);let n=pp.dot(this.direction),r=pp.dot(pp)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pp)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,te,ne;if(y>=b&&y>=x?(w=s,D=u,k=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,te=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,te=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,te=v)):(w=l,D=f,k=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,te=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,te=g)),w===0)return null;let re=S/w,ie=C/w,ae=1/w,oe=T-re*D,se=E-ie*D,ce=O-re*k,le=ee-ie*k,ue=A-re*ne,de=te-ie*ne,fe=ue*le-de*ce,pe=oe*de-se*ue,me=ce*se-le*oe;if(r){if(fe<0||pe<0||me<0)return null}else if((fe<0||pe<0||me<0)&&(fe>0||pe>0||me>0))return null;let he=fe+pe+me;if(he===0)return null;let ge=ae*(fe*D+pe*k+me*ne);return(he>0?ge<0:ge>0)?null:this.at(ge/he,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vp=class extends fp{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new od(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ou,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yp=new Cl,bp=new _p,xp=new Cf,Sp=new z,Cp=new z,wp=new z,Tp=new z,Ep=new z,em=new z,tm=new z,nm=new Ec,rm=new Ec,im=new Ec,am=new vl,om=new vl,sm=new z,cm=new z,lm=class extends Tu{constructor(e=new op,t=new vp){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){om.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(am.fromBufferAttribute(a[e],t),o?om.addScaledVector(am,r):om.addScaledVector(am.sub(n),r))}n.add(om)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xp.copy(n.boundingSphere),xp.applyMatrix4(i),bp.copy(e.ray).recast(e.near),xp.containsPoint(bp.origin)===!1&&(bp.intersectSphere(xp,Sp)===null||bp.origin.distanceToSquared(Sp)>(e.far-e.near)**2)||(yp.copy(i).invert(),bp.copy(e.ray).applyMatrix4(yp),(n.boundingBox===null||bp.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,bp)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=dm(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=dm(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=dm(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=dm(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function um(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;cm.copy(s),cm.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(cm);return c<n.near||c>n.far?null:{distance:c,point:cm.clone(),object:e}}function dm(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Cp),e.getVertexAttribute(`position`,c,wp),e.getVertexAttribute(`position`,l,Tp);let u=um(e,t,n,r,Cp,wp,Tp,sm);if(u){let t=new z;Sd.getBarycoord(sm,Cp,wp,Tp,t),i&&(e.getVertexAttribute(`uv`,s,nm),e.getVertexAttribute(`uv`,c,rm),e.getVertexAttribute(`uv`,l,im),u.uv=new Ec().addScaledVector(nm,t.x).addScaledVector(rm,t.y).addScaledVector(im,t.z)),a&&(e.getVertexAttribute(`uv1`,s,nm),e.getVertexAttribute(`uv1`,c,rm),e.getVertexAttribute(`uv1`,l,im),u.uv1=new Ec().addScaledVector(nm,t.x).addScaledVector(rm,t.y).addScaledVector(im,t.z)),o&&(e.getVertexAttribute(`normal`,s,Ep),e.getVertexAttribute(`normal`,c,em),e.getVertexAttribute(`normal`,l,tm),u.normal=new z().addScaledVector(Ep,t.x).addScaledVector(em,t.y).addScaledVector(tm,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new z,materialIndex:0};Sd.getNormal(Cp,wp,Tp,n.normal),u.face=n,u.barycoord=t}return u}var fm=class extends _l{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ra,l=ra,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pm=class extends gf{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mm=new Cl,hm=new Cl,gm=[],_m=new Cd,vm=new Cl,ym=new lm,bm=new Cf,xm=class extends lm{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pm(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,vm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cd),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mm),_m.copy(e.boundingBox).applyMatrix4(mm),this.boundingBox.union(_m)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cf),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mm),bm.copy(e.boundingSphere).applyMatrix4(mm),this.boundingSphere.union(bm)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ym.geometry=this.geometry,ym.material=this.material,ym.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bm.copy(this.boundingSphere),bm.applyMatrix4(n),e.ray.intersectsSphere(bm)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,mm),hm.multiplyMatrices(n,mm),ym.matrixWorld=hm,ym.raycast(e,gm);for(let e=0,n=gm.length;e<n;e++){let n=gm[e];n.instanceId=i,n.object=this,t.push(n)}gm.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pm(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new fm(new Float32Array(r*this.count),r,this.count,eo,ha));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Sm=new Cf,Cm=new Ec(.5,.5),wm=new z,Tm=class{constructor(e=new up,t=new up,n=new up,r=new up,i=new up,a=new up){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=rc,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sm.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sm.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sm)}intersectsSprite(e){return Sm.center.set(0,0,0),Sm.radius=.7071067811865476+Cm.distanceTo(e.center),Sm.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sm)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wm.x=r.normal.x>0?e.max.x:e.min.x,wm.y=r.normal.y>0?e.max.y:e.min.y,wm.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wm)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Em=new Cl,eh=class e{constructor(){this.coordinateSystem=rc,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Em.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Tm),n[e].setFromProjectionMatrix(Em,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Tm),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},th=class extends _l{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nh=class extends _l{constructor(e,t,n=ma,r,i,a,o=ra,s=ra,c,l=Ta,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},rh=class extends nh{constructor(e,t=ma,n=301,r,i,a=ra,o=ra,s,c=Ta){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ih=class extends _l{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ah=class e extends op{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new yf(c,3)),this.setAttribute(`normal`,new yf(l,3)),this.setAttribute(`uv`,new yf(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},oh=class e extends op{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new yf(u,3)),this.setAttribute(`normal`,new yf(d,3)),this.setAttribute(`uv`,new yf(f,2));function _(n){let i=p,a=new Ec,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sh=class e extends oh{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ch=class e extends op{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new yf(i,3)),this.setAttribute(`normal`,new yf(i.slice(),3)),this.setAttribute(`uv`,new yf(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new z,t=new z,n=new z,r=new z,o=new Ec,s=new Ec,c=new Ec;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},lh=class e extends ch{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},uh=class e extends ch{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},dh=class e extends op{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new yf(p,3)),this.setAttribute(`normal`,new yf(m,3)),this.setAttribute(`uv`,new yf(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},fh=class e extends op{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new yf(c,3)),this.setAttribute(`normal`,new yf(l,3)),this.setAttribute(`uv`,new yf(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ph(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hh(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hh(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function mh(e){let t={};for(let n=0;n<e.length;n++){let r=ph(e[n]);for(let e in r)t[e]=r[e]}return t}function hh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gh(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function _h(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:sl.workingColorSpace}var vh={clone:ph,merge:mh},yh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xh=class extends fp{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yh,this.fragmentShader=bh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ph(e.uniforms),this.uniformsGroups=gh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new od().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Ec().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new vl().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new rl().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Cl().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sh=class extends xh{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ch=class extends fp{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ss,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wh=class extends fp{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Th(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Eh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var eg=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},tg=class extends eg{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ys,endingEnd:ys}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case bs:i=e,o=2*t-n;break;case xs:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case bs:a=e,s=2*n-t;break;case xs:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ng=class extends eg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},rg=class extends eg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ig=class extends eg{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=sg(n,t,g,y,r);i[p]=ag(x,o,_,b,m)}return i}};function ag(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function og(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function sg(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ag(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=og(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var cg=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Th(t,this.TimeBufferType),this.values=Th(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Th(e.times,Array),values:Th(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Eh(e.settings)&&(n.settings={inTangents:Th(e.settings.inTangents,Array),outTangents:Th(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ng(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ig(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hs:t=this.InterpolantFactoryMethodDiscrete;break;case gs:t=this.InterpolantFactoryMethodLinear;break;case _s:t=this.InterpolantFactoryMethodSmooth;break;case vs:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hs;case this.InterpolantFactoryMethodLinear:return gs;case this.InterpolantFactoryMethodSmooth:return _s;case this.InterpolantFactoryMethodBezier:return vs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Eh(this.settings)&&(lg(this.settings.inTangents,e),lg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Eh(this.settings)&&(ug(this.settings.inTangents,e),ug(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ac(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===_s,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Eh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function lg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ug(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}cg.prototype.ValueTypeName=``,cg.prototype.TimeBufferType=Float32Array,cg.prototype.ValueBufferType=Float32Array,cg.prototype.DefaultInterpolation=gs;var dg=class extends cg{constructor(e,t,n){super(e,t,n)}};dg.prototype.ValueTypeName=`bool`,dg.prototype.ValueBufferType=Array,dg.prototype.DefaultInterpolation=hs,dg.prototype.InterpolantFactoryMethodLinear=void 0,dg.prototype.InterpolantFactoryMethodSmooth=void 0;var fg=class extends cg{constructor(e,t,n,r){super(e,t,n,r)}};fg.prototype.ValueTypeName=`color`;var pg=class extends cg{constructor(e,t,n,r){super(e,t,n,r)}};pg.prototype.ValueTypeName=`number`;var mg=class extends eg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)el.slerpFlat(i,0,a,c-o,a,c,s);return i}},hg=class extends cg{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new mg(this.times,this.values,this.getValueSize(),e)}};hg.prototype.ValueTypeName=`quaternion`,hg.prototype.InterpolantFactoryMethodSmooth=void 0;var gg=class extends cg{constructor(e,t,n){super(e,t,n)}};gg.prototype.ValueTypeName=`string`,gg.prototype.ValueBufferType=Array,gg.prototype.DefaultInterpolation=hs,gg.prototype.InterpolantFactoryMethodLinear=void 0,gg.prototype.InterpolantFactoryMethodSmooth=void 0;var _g=class extends cg{constructor(e,t,n,r){super(e,t,n,r)}};_g.prototype.ValueTypeName=`vector`;var vg=new z,yg=new el,bg=new z,xg=class extends Tu{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Cl,this.projectionMatrix=new Cl,this.projectionMatrixInverse=new Cl,this.coordinateSystem=rc,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vg,yg,bg),bg.x===1&&bg.y===1&&bg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vg,yg,bg.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(vg,yg,bg),bg.x===1&&bg.y===1&&bg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vg,yg,bg.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Sg=new z,Cg=new Ec,wg=new Ec,Tg=class extends xg{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_c*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _c*2*Math.atan(Math.tan(gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sg.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sg.x,Sg.y).multiplyScalar(-e/Sg.z),Sg.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sg.x,Sg.y).multiplyScalar(-e/Sg.z)}getViewSize(e,t){return this.getViewBounds(e,Cg,wg),t.subVectors(wg,Cg)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Eg=class extends xg{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},e_=class extends op{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},t_=-90,n_=1,r_=class extends Tu{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tg(t_,n_,e,t);r.layers=this.layers,this.add(r);let i=new Tg(t_,n_,e,t);i.layers=this.layers,this.add(i);let a=new Tg(t_,n_,e,t);a.layers=this.layers,this.add(a);let o=new Tg(t_,n_,e,t);o.layers=this.layers,this.add(o);let s=new Tg(t_,n_,e,t);s.layers=this.layers,this.add(s);let c=new Tg(t_,n_,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},i_=class extends Tg{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},a_=RegExp(`[\\[\\]\\.:\\/]`,`g`),o_=`[^\\[\\]\\.:\\/]`,s_=`((?:WC+[\\/:])*)`.replace(`WC`,o_),c_=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,o_),l_=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,o_),u_=RegExp(`^`+s_+`([^\\[\\]:\\/]+)?`+c_+l_+`$`),d_=[`material`,`materials`,`bones`,`map`],f_=[`__proto__`,`constructor`,`prototype`],p_=class{constructor(e,t,n){let r=n||m_.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},m_=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(a_,``)}static parseTrackName(e){let t=u_.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);d_.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(f_.includes(r)||f_.includes(n.objectIndex)||f_.includes(i)||f_.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};m_.Composite=p_,m_.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},m_.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},m_.prototype.GetterByBindingType=[m_.prototype._getValue_direct,m_.prototype._getValue_array,m_.prototype._getValue_arrayElement,m_.prototype._getValue_toArray],m_.prototype.SetterByBindingTypeAndVersioning=[[m_.prototype._setValue_direct,m_.prototype._setValue_direct_setNeedsUpdate,m_.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[m_.prototype._setValue_array,m_.prototype._setValue_array_setNeedsUpdate,m_.prototype._setValue_array_setMatrixWorldNeedsUpdate],[m_.prototype._setValue_arrayElement,m_.prototype._setValue_arrayElement_setNeedsUpdate,m_.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[m_.prototype._setValue_fromArray,m_.prototype._setValue_fromArray_setNeedsUpdate,m_.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h_=new Cl,g_=class{constructor(e,t,n=0,r=1/0){this.ray=new _p(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new su,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):R(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return h_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(h_),this}intersectObject(e,t=!0,n=[]){return v_(e,this,n,t),n.sort(__),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)v_(e[r],this,n,t);return n.sort(__),n}};function __(e,t){return e.distance-t.distance}function v_(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)v_(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function y_(e,t,n,r){let i=b_(r);switch(n){case Sa:return e*t;case eo:case to:return e*t/i.components*i.byteLength;case no:case ro:return e*t*2/i.components*i.byteLength;case Ca:return e*t*3/i.components*i.byteLength;case wa:case io:return e*t*4/i.components*i.byteLength;case ao:case oo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case so:case co:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case uo:case po:return Math.max(e,16)*Math.max(t,8)/4;case lo:case fo:return Math.max(e,8)*Math.max(t,8)/2;case mo:case ho:case _o:case vo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case go:case yo:case bo:case xo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case So:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Co:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case wo:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case To:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case es:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ts:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ns:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case rs:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case is:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case as:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case os:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ss:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case cs:case ls:case us:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ds:case fs:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ps:case ms:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function b_(e){switch(e){case la:case ua:return{byteLength:1,components:1};case fa:case da:case ga:return{byteLength:2,components:1};case _a:case va:return{byteLength:2,components:4};case ma:case pa:case ha:return{byteLength:4,components:1};case ba:case xa:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function x_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function S_(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var C_={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},w_=class extends bl{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new th(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ah(5,5,5),i=new xh({name:`CubemapFromEquirect`,uniforms:ph(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new lm(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=oa),new r_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},T_=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new r_(1,10,null),this._boxMesh=new lm(new ah(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=n1(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=t1(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=t1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function E_(e,t,n){return new w_(e,{minFilter:ca,generateMipmaps:t,type:ga,colorSpace:ws,depthBuffer:n})}function e1(e,t,n){return new xh({name:e,uniforms:t,vertexShader:C_.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function t1(e){return e1(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function n1(e){return e1(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var r1=256,i1=256,a1=512,o1=class{constructor(e){this._cubeMapGenerator=new T_(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Sc(6/i),16),r1),o=Math.min(2*a,i1),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=E_(a,!1,!1),n.texture.minFilter=oa);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=s1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Sc(n),i1),a1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=E_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function s1(){return e1(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var B={common:{diffuse:{value:new od(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new rl},alphaMap:{value:null},alphaMapTransform:{value:new rl},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rl}},envmap:{envMap:{value:null},envMapRotation:{value:new rl},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rl}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rl}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rl},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rl},normalScale:{value:new Ec(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rl},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rl}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rl}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rl}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new od(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new od(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rl},alphaTest:{value:0},uvTransform:{value:new rl}},sprite:{diffuse:{value:new od(0xffffff)},opacity:{value:1},center:{value:new Ec(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rl},alphaMap:{value:null},alphaMapTransform:{value:new rl},alphaTest:{value:0}}},c1={basic:{uniforms:mh([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:C_.meshbasic_vert,fragmentShader:C_.meshbasic_frag},lambert:{uniforms:mh([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new od(0)},envMapIntensity:{value:1}}]),vertexShader:C_.meshlambert_vert,fragmentShader:C_.meshlambert_frag},phong:{uniforms:mh([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new od(0)},specular:{value:new od(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:C_.meshphong_vert,fragmentShader:C_.meshphong_frag},standard:{uniforms:mh([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new od(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:C_.meshphysical_vert,fragmentShader:C_.meshphysical_frag},toon:{uniforms:mh([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new od(0)}}]),vertexShader:C_.meshtoon_vert,fragmentShader:C_.meshtoon_frag},matcap:{uniforms:mh([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:C_.meshmatcap_vert,fragmentShader:C_.meshmatcap_frag},points:{uniforms:mh([B.points,B.fog]),vertexShader:C_.points_vert,fragmentShader:C_.points_frag},dashed:{uniforms:mh([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:C_.linedashed_vert,fragmentShader:C_.linedashed_frag},depth:{uniforms:mh([B.common,B.displacementmap]),vertexShader:C_.depth_vert,fragmentShader:C_.depth_frag},normal:{uniforms:mh([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:C_.meshnormal_vert,fragmentShader:C_.meshnormal_frag},sprite:{uniforms:mh([B.sprite,B.fog]),vertexShader:C_.sprite_vert,fragmentShader:C_.sprite_frag},background:{uniforms:{uvTransform:{value:new rl},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:C_.background_vert,fragmentShader:C_.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rl}},vertexShader:C_.backgroundCube_vert,fragmentShader:C_.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:C_.cube_vert,fragmentShader:C_.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:C_.equirect_vert,fragmentShader:C_.equirect_frag},distance:{uniforms:mh([B.common,B.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:C_.distance_vert,fragmentShader:C_.distance_frag},shadow:{uniforms:mh([B.lights,B.fog,{color:{value:new od(0)},opacity:{value:1}}]),vertexShader:C_.shadow_vert,fragmentShader:C_.shadow_frag}};c1.physical={uniforms:mh([c1.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rl},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rl},clearcoatNormalScale:{value:new Ec(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rl},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rl},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rl},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rl},sheen:{value:0},sheenColor:{value:new od(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rl},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rl},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rl},transmissionSamplerSize:{value:new Ec},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rl},attenuationDistance:{value:0},attenuationColor:{value:new od(0)},specularColor:{value:new od(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rl},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rl},anisotropyVector:{value:new Ec},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rl}}]),vertexShader:C_.meshphysical_vert,fragmentShader:C_.meshphysical_frag};var l1={r:0,b:0,g:0},u1=new Cl,d1=new rl;d1.set(-1,0,0,0,1,0,0,0,1);function f1(e,t,n,r,i,a){let o=new od(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new o1(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(l1,_h(e)),n.buffers.color.setClear(l1.r,l1.g,l1.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new lm(new ah(1,1,1),new xh({name:`BackgroundCubeMaterial`,uniforms:ph(c1.backgroundCube.uniforms),vertexShader:c1.backgroundCube.vertexShader,fragmentShader:c1.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(u1.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(d1),l.material.toneMapped=sl.getTransfer(i.colorSpace)!==Es,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new lm(new dh(2,2),new xh({name:`BackgroundMaterial`,uniforms:ph(c1.background.uniforms),vertexShader:c1.background.vertexShader,fragmentShader:c1.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=sl.getTransfer(i.colorSpace)!==Es,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function p1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function m1(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function h1(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function g1(e){let t=this,n=null,r=0,i=!1,a=!1,o=new up,s=new rl,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var _1=256,v1=3,y1=20,b1=256,x1=16,S1=3,C1=new z,w1=new od,T1=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new T_(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=C1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(w1));let h=new r_(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_1,Sc(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?_1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=E_(e,!1,!1),n=Math.log2(e)-v1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=E_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=E1(),this._integrationMaterial=e0());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/x1);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-S1)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(b1*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=t0());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function E1(){return e1(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${b1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function e0(){return e1(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:x1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function t0(){return e1(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${y1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function n0(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new w_(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new T1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new T1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function r0(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&dc(`WebGLRenderer: `+e+` extension not supported.`),t}}}function i0(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?vf:_f)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function a0(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function o0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function s0(e,t,n){let r=new WeakMap,i=new vl;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new xl(h,p,m,u);g.type=ha,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Ec(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function c0(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var l0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function u0(e,t,n,r,i,a){let o=new bl(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new op;u.setAttribute(`position`,new yf([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new yf([0,2,0,0,2,0],2));let d=new Sh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new lm(u,d),p=new Eg(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new bl(t,n,{type:ga,depthBuffer:!1,stencilBuffer:!1}),c=new bl(t,n,{type:ga,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new nh(t,n),a===!0&&(l.format=Ea,l.type=ya)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},sl.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=l0[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var d0=new _l,f0=new nh(1,1),p0=new rh(1),m0=new xl,h0=new Sl,g0=new th,_0=[],v0=[],y0=new Float32Array(16),b0=new Float32Array(9),x0=new Float32Array(4);function S0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_0[i];if(a===void 0&&(a=new Float32Array(i),_0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function C0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function w0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function T0(e,t){let n=v0[t];n===void 0&&(n=new Int32Array(t),v0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function E0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ev(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(C0(n,t))return;e.uniform2fv(this.addr,t),w0(n,t)}}function tv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(C0(n,t))return;e.uniform3fv(this.addr,t),w0(n,t)}}function nv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(C0(n,t))return;e.uniform4fv(this.addr,t),w0(n,t)}}function rv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(C0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),w0(n,t)}else{if(C0(n,r))return;x0.set(r),e.uniformMatrix2fv(this.addr,!1,x0),w0(n,r)}}function iv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(C0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),w0(n,t)}else{if(C0(n,r))return;b0.set(r),e.uniformMatrix3fv(this.addr,!1,b0),w0(n,r)}}function av(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(C0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),w0(n,t)}else{if(C0(n,r))return;y0.set(r),e.uniformMatrix4fv(this.addr,!1,y0),w0(n,r)}}function ov(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function sv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(C0(n,t))return;e.uniform2iv(this.addr,t),w0(n,t)}}function cv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(C0(n,t))return;e.uniform3iv(this.addr,t),w0(n,t)}}function lv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(C0(n,t))return;e.uniform4iv(this.addr,t),w0(n,t)}}function uv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function dv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(C0(n,t))return;e.uniform2uiv(this.addr,t),w0(n,t)}}function fv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(C0(n,t))return;e.uniform3uiv(this.addr,t),w0(n,t)}}function pv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(C0(n,t))return;e.uniform4uiv(this.addr,t),w0(n,t)}}function mv(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function hv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?mv(f0):d0,n.setTexture2D(t||a,i)}function gv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||h0,i)}function _v(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?mv(p0):g0,n.setTextureCube(t||a,i)}function vv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||m0,i)}function yv(e){switch(e){case 5126:return E0;case 35664:return ev;case 35665:return tv;case 35666:return nv;case 35674:return rv;case 35675:return iv;case 35676:return av;case 5124:case 35670:return ov;case 35667:case 35671:return sv;case 35668:case 35672:return cv;case 35669:case 35673:return lv;case 5125:return uv;case 36294:return dv;case 36295:return fv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return vv}}function bv(e,t){e.uniform1fv(this.addr,t)}function xv(e,t){let n=S0(t,this.size,2);e.uniform2fv(this.addr,n)}function Sv(e,t){let n=S0(t,this.size,3);e.uniform3fv(this.addr,n)}function Cv(e,t){let n=S0(t,this.size,4);e.uniform4fv(this.addr,n)}function wv(e,t){let n=S0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Tv(e,t){let n=S0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ev(e,t){let n=S0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ey(e,t){e.uniform1iv(this.addr,t)}function ty(e,t){e.uniform2iv(this.addr,t)}function ny(e,t){e.uniform3iv(this.addr,t)}function ry(e,t){e.uniform4iv(this.addr,t)}function iy(e,t){e.uniform1uiv(this.addr,t)}function ay(e,t){e.uniform2uiv(this.addr,t)}function oy(e,t){e.uniform3uiv(this.addr,t)}function sy(e,t){e.uniform4uiv(this.addr,t)}function cy(e,t,n){let r=this.cache,i=t.length,a=T0(n,i),o;C0(r,a)||(e.uniform1iv(this.addr,a),w0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?mv(f0):d0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ly(e,t,n){let r=this.cache,i=t.length,a=T0(n,i);C0(r,a)||(e.uniform1iv(this.addr,a),w0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||h0,a[e])}function uy(e,t,n){let r=this.cache,i=t.length,a=T0(n,i),o;C0(r,a)||(e.uniform1iv(this.addr,a),w0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?mv(p0):g0;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function dy(e,t,n){let r=this.cache,i=t.length,a=T0(n,i);C0(r,a)||(e.uniform1iv(this.addr,a),w0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||m0,a[e])}function fy(e){switch(e){case 5126:return bv;case 35664:return xv;case 35665:return Sv;case 35666:return Cv;case 35674:return wv;case 35675:return Tv;case 35676:return Ev;case 5124:case 35670:return ey;case 35667:case 35671:return ty;case 35668:case 35672:return ny;case 35669:case 35673:return ry;case 5125:return iy;case 36294:return ay;case 36295:return oy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return dy}}var py=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yv(t.type)}},my=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fy(t.type)}},hy=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},gy=/(\w+)(\])?(\[|\.)?/g;function _y(e,t){e.seq.push(t),e.map[t.id]=t}function vy(e,t,n){let r=e.name,i=r.length;for(gy.lastIndex=0;;){let a=gy.exec(r),o=gy.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_y(n,l===void 0?new py(s,e,t):new my(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new hy(s),_y(n,e)),n=e}}}var yy=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);vy(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function by(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var xy=37297,Sy=0;function Cy(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var wy=new rl;function Ty(e){sl._getMatrix(wy,sl.workingColorSpace,e);let t=`mat3( ${wy.elements.map(e=>e.toFixed(4))} )`;switch(sl.getTransfer(e)){case Ts:return[t,`LinearTransferOETF`];case Es:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ey(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Cy(e.getShaderSource(t),r)}return i}var e2={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},t2=new z;function n2(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function r2(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function i2(e){return e!==``}function a2(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function o2(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s2=/^[ \t]*#include +<([\w\d./]+)>/gm;function c2(e){return e.replace(s2,l2)}function l2(e,t){let n=C_[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return c2(n)}var u2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function d2(e){return e.replace(u2,f2)}function f2(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function p2(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var m2={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},h2={302:`ENVMAP_MODE_REFRACTION`},g2={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _2(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return m2[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:h2[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:g2[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(i2).join(`
`),p=n2(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(i2).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(i2).join(`
`)).length>0&&(g+=`
`)):(h=[p2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(i2).join(`
`),g=[p2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:C_.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=e2[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,C_.colorspace_pars_fragment,function(e,t){let n=Ty(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(sl.getLuminanceCoefficients(t2),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${t2.x.toFixed(4)}, ${t2.y.toFixed(4)}, ${t2.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(i2).join(`
`)),o=c2(o),o=a2(o,n),o=o2(o,n),s=c2(s),s=a2(s,n),s=o2(s,n),o=d2(o),s=d2(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=by(i,i.VERTEX_SHADER,v),x=by(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Ey(i,b,`vertex`),n=Ey(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new yy(i,m),w=r2(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,xy)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Sy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var v2=0,y2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new b2(e),t.set(e,n)),n}},b2=class{constructor(e){this.id=v2++,this.code=e,this.usedTimes=0}};function x2(e,t,n,r,i,a){let o=new su,s=new y2,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=c1[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,re=m.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,oe=!!x,se=oe&&x.isPMREMTexture===!0,ce=!!i.aoMap,le=!!i.lightMap,ue=!!i.bumpMap&&i.wireframe===!1,de=!!i.normalMap,fe=!!i.displacementMap,pe=!!i.emissiveMap,me=!!i.metalnessMap,he=!!i.roughnessMap,ge=i.anisotropy>0,_e=i.clearcoat>0,ve=i.diffuseRoughness>0,ye=i.dispersion>0,be=i.retroreflectivity>0,xe=i.iridescence>0,Se=i.sheen>0,Ce=i.transmission>0,we=ge&&!!i.anisotropyMap,Te=_e&&!!i.clearcoatMap,Ee=_e&&!!i.clearcoatNormalMap,et=_e&&!!i.clearcoatRoughnessMap,j=ve&&!!i.diffuseRoughnessMap,tt=xe&&!!i.iridescenceMap,M=xe&&!!i.iridescenceThicknessMap,nt=Se&&!!i.sheenColorMap,N=Se&&!!i.sheenRoughnessMap,rt=!!i.specularMap,P=!!i.specularColorMap,it=!!i.specularIntensityMap,at=Ce&&!!i.transmissionMap,ot=Ce&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=se?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,mt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:re,batchingColor:re&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:sl.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapPMREM:se,envMapMaxLod:se?pt.length-1:null,envMapSize:se?pt[0].width:null,aoMap:ce,lightMap:le,bumpMap:ue,normalMap:de,displacementMap:fe,emissiveMap:pe,normalMapObjectSpace:de&&i.normalMapType===1,normalMapTangentSpace:de&&i.normalMapType===0,packedNormalMap:de&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:me,roughnessMap:he,anisotropy:ge,anisotropyMap:we,clearcoat:_e,clearcoatMap:Te,clearcoatNormalMap:Ee,clearcoatRoughnessMap:et,diffuseRoughness:ve,diffuseRoughnessMap:j,dispersion:ye,retroreflection:be,iridescence:xe,iridescenceMap:tt,iridescenceThicknessMap:M,sheen:Se,sheenColorMap:nt,sheenRoughnessMap:N,specularMap:rt,specularColorMap:P,specularIntensityMap:it,transmission:Ce,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:ce&&p(i.aoMap.channel),lightMapUv:le&&p(i.lightMap.channel),bumpMapUv:ue&&p(i.bumpMap.channel),normalMapUv:de&&p(i.normalMap.channel),displacementMapUv:fe&&p(i.displacementMap.channel),emissiveMapUv:pe&&p(i.emissiveMap.channel),metalnessMapUv:me&&p(i.metalnessMap.channel),roughnessMapUv:he&&p(i.roughnessMap.channel),anisotropyMapUv:we&&p(i.anisotropyMap.channel),clearcoatMapUv:Te&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:M&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:N&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:P&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(de||ge),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&de===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&sl.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:pe&&i.emissiveMap.isVideoTexture===!0&&sl.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=c1[t];n=vh.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new _2(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function S2(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function C2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function w2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function T2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||C2),r.length>1&&r.sort(t||w2),i.length>1&&i.sort(t||w2)}}}function E2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new T2,e.set(t,[i])):n>=r.length?(i=new T2,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function e4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new od};break;case`SpotLight`:n={position:new z,direction:new z,color:new od,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new od,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new od,groundColor:new od};break;case`RectAreaLight`:n={color:new od,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function t4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ec};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ec,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var n4=0;function r4(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function i4(e){let t=new e4,n=t4(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new Cl,o=new Cl;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(r4);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=B.LTC_FLOAT_1,r.rectAreaLTC2=B.LTC_FLOAT_2):(r.rectAreaLTC1=B.LTC_HALF_1,r.rectAreaLTC2=B.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=n4++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function a4(e){let t=new i4(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function o4(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new a4(e),t.set(n,[a])):r>=i.length?(a=new a4(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var s4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c4=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l4=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],u4=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],d4=new Cl,f4=new z,p4=new z;function m4(e,t,n){let r=new Tm,i=new Ec,a=new Ec,o=new vl,s=new Ch,c=new wh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new xh({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ec},radius:{value:4}},vertexShader:s4,fragmentShader:c4}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new op;m.setAttribute(`position`,new gf(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new lm(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){L(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new bl(i.x,i.y,{format:no,type:ga,minFilter:oa,magFilter:oa,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new nh(i.x,i.y,ha),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Ta,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ra,d.map.depthTexture.magFilter=ra}else l.isPointLight?(d.map=new w_(i.x),d.map.depthTexture=new rh(i.x,ma)):(d.map=new bl(i.x,i.y),d.map.depthTexture=new nh(i.x,i.y,ma)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Ta,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=oa,d.map.depthTexture.magFilter=oa):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ra,d.map.depthTexture.magFilter=ra);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),f4.setFromMatrixPosition(l.matrixWorld),e.position.copy(f4),p4.copy(e.position),p4.add(l4[t]),e.up.copy(u4[t]),e.lookAt(p4),e.updateMatrixWorld(),n.makeTranslation(-f4.x,-f4.y,-f4.z),d4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(d4,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new bl(i.x,i.y,{format:no,type:ga}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function h4(e,t){let n=new function(){let t=!1,n=new vl,r=null,i=new vl(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pc[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new od(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new vl().fromArray(ie),se=new vl().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ue(e.DEPTH_TEST),r.setFunc(3),he(!1),ge(1),ue(e.CULL_FACE),me(0);function ue(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function de(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(de(e.BLEND),p=!1);else if(p===!1&&(ue(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(fe[n],fe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function he(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ge(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function _e(t,n,i){t?(ue(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):de(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ue,disable:de,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:me,setMaterial:function(t,a){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let o=t.side===1;a&&(o=!o),he(o),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:he,setCullFace:ge,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:_e,setScissorTest:function(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,re={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new od(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function g4(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ec,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):oc(`canvas`)}function v(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ts:sl.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){ee(e.target)}function O(e){k(e.target)}function ee(e){e.removeEventListener(`dispose`,D),E(e),A(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function k(e){e.removeEventListener(`dispose`,O),E(e),ne(e)}function A(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function ne(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let re=0;function ie(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[ea]:e.REPEAT,[ta]:e.CLAMP_TO_EDGE,[na]:e.MIRRORED_REPEAT},ce={[ra]:e.NEAREST,[ia]:e.NEAREST_MIPMAP_NEAREST,[aa]:e.NEAREST_MIPMAP_LINEAR,[oa]:e.LINEAR,[sa]:e.LINEAR_MIPMAP_NEAREST,[ca]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&dc(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ra,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ia:ra),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ie(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function me(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=de(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=sl.getPrimaries(sl.workingColorSpace),r=o.colorSpace===``?null:sl.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=Ce(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ue(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===Ea,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&pe(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=y_(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=y_(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=we(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=we(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,o,s){if(o.image.length!==6)return;let c=de(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=sl.getPrimaries(sl.workingColorSpace),r=o.colorSpace===``?null:sl.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ce(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),ee;if(ue(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===Ea,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){ee=m[t].mipmaps;for(let r=0;r<ee.length;r++){let i=ee[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(ee=o.mipmaps,T&&E){ee.length>0&&O++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<ee.length;r++){let i=ee[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<ee.length;r++){let i=ee[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,xe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let u=c.__webglTexture,d=xe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(i.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(sl.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=re;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),re+=1,e},this.resetTextureUnits=function(){re=0},this.getTextureUnits=function(){return re},this.setTextureUnits=function(e){re=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Se(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ue(c,a),ge(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?k(t):ee(t))}m.clear(),d.clear()}}function _4(e,t){return{convert:function(n,r=``){let i,a=sl.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var v4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y4=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,b4=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ih(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xh({vertexShader:v4,fragmentShader:y4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lm(new dh(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},x4=class extends mc{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new b4,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new Ec,C=null,w=null,T=new Tg;T.viewport=new vl;let E=new Tg;E.viewport=new vl;let D=[T,E],O=new i_,ee=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new td,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new td,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new td,b[e]=t),t.getHandSpace()};function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}ee=null,k=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Ea:Ta,a=_.stencil?ya:ma);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new bl(d.textureWidth,d.textureHeight,{format:wa,type:la,depthTexture:new nh(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new bl(f.framebufferWidth,f.framebufferHeight,{format:wa,type:la,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(ee!==O.near||k!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),ee=O.near,k=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;re(O,i);for(let e=0;e<a.length;e++)re(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,O,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=_c*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ae=null,oe=new x_;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Tg,o.layers.enable(n),o.viewport=new vl,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ih,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},S4=new Cl,C4=new rl;C4.set(-1,0,0,0,1,0,0,0,1);function w4(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(S4.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(C4),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,_h(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function T4(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var E4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),e3=null;function t3(){return e3===null&&(e3=new fm(E4,16,16,no,ga),e3.name=`DFG_LUT`,e3.minFilter=oa,e3.magFilter=oa,e3.wrapS=ta,e3.wrapT=ta,e3.generateMipmaps=!1,e3.needsUpdate=!0),e3}var n3=class{constructor(e={}){let{canvas:t=sc(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=la}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([io,ro,to]),g=new Set([la,ma,fa,ya,_a,va]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,ee=null,k=null;this._outputColorSpace=Cs;let A=0,te=0,ne=null,re=-1,ie=null,ae=new vl,oe=new vl,se=null,ce=new od(0),le=0,ue=t.width,de=t.height,fe=1,pe=null,me=null,he=new vl(0,0,ue,de),ge=new vl(0,0,ue,de),_e=!1,ve=new Tm,ye=new eh,be=!1,xe=!1,Se=new Cl,Ce=new z,we=new vl,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function et(){return ne===null?fe:1}let j=n;function tt(e,n){return t.getContext(e,n)}let M,nt,N,rt,P,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,wt,!1),t.addEventListener(`webglcontextrestored`,Tt,!1),t.addEventListener(`webglcontextcreationerror`,Et,!1),j===null){let t=`webgl2`;if((j=tt(t,e))===null)throw tt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}St()}catch(e){throw t.removeEventListener(`webglcontextlost`,wt,!1),t.removeEventListener(`webglcontextrestored`,Tt,!1),t.removeEventListener(`webglcontextcreationerror`,Et,!1),R(`WebGLRenderer: `+e.message),e}function St(){M=new r0(j),M.init(),yt=new _4(j,M),nt=new h1(j,M,e,yt),N=new h4(j,M),nt.reversedDepthBuffer&&d&&N.buffers.depth.setReversed(!0),O=j.createFramebuffer(),ee=j.createFramebuffer(),k=j.createFramebuffer(),rt=new o0(j),P=new S2,it=new g4(j,M,N,P,nt,yt,rt),at=new n0(T),ot=new S_(j),bt=new p1(j,ot),st=new i0(j,ot,rt,bt),ct=new c0(j,st,ot,bt,rt),gt=new s0(j,nt,it),pt=new g1(P),lt=new x2(T,at,M,nt,bt,pt),ut=new w4(T,P),dt=new E2,ft=new o4(M),ht=new f1(T,at,N,ct,p,s),mt=new m4(T,ct,nt),xt=new T4(j,rt,nt,N),_t=new m1(j,M,rt),vt=new a0(j,M,rt),rt.programs=lt.programs,T.capabilities=nt,T.extensions=M,T.properties=P,T.renderLists=dt,T.shadowMap=mt,T.state=N,T.info=rt}m!==1009&&(w=new u0(m,t.width,t.height,o,r,i));let Ct=new x4(T,j);this.xr=Ct,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let e=M.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=M.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&e!==fe&&(fe=e,this.setSize(ue,de,!1))},this.getSize=function(e){return e.set(ue,de)},this.setSize=function(e,n,r=!0){Ct.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,de=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ue*fe,de*fe).floor()},this.setDrawingBufferSize=function(e,n,r){ue=e,de=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(he)},this.setViewport=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),N.viewport(ae.copy(he).multiplyScalar(et()).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),N.scissor(oe.copy(ge).multiplyScalar(et()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){N.setScissorTest(_e=e)},this.setOpaqueSort=function(e){pe=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ne!==null){let t=ne.texture.format;e=h.has(t)}if(e){let e=ne.texture.type,t=g.has(e),n=ht.getClearColor(),r=ht.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,j.clearBufferuiv(j.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,j.clearBufferiv(j.COLOR,0,v))}else r|=j.COLOR_BUFFER_BIT}t&&(r|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&j.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,wt,!1),t.removeEventListener(`webglcontextrestored`,Tt,!1),t.removeEventListener(`webglcontextcreationerror`,Et,!1),w!==null&&w.dispose(),ht.dispose(),dt.dispose(),ft.dispose(),it.dispose(),P.dispose(),at.dispose(),ct.dispose(),st.dispose(),bt.dispose(),xt.dispose(),lt.dispose(),Ct.dispose(),Ct.removeEventListener(`sessionstart`,rn),Ct.removeEventListener(`sessionend`,an),on.stop()};function wt(e){e.preventDefault(),lc(`WebGLRenderer: Context Lost.`),E=!0}function Tt(){lc(`WebGLRenderer: Context Restored.`),E=!1;let e=rt.autoReset,t=mt.enabled,n=mt.autoUpdate,r=mt.needsUpdate,i=mt.type;St(),rt.autoReset=e,mt.enabled=t,mt.autoUpdate=n,mt.needsUpdate=r,mt.type=i}function Et(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function en(e){let t=e.target;t.removeEventListener(`dispose`,en),function(e){(function(e){let t=P.get(e).programs;t!==void 0&&(t.forEach(function(e){lt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&lt.releaseShaderCache(e)})(e),P.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Te);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=_n(e,t,n,r,i);N.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=st.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;bt.setup(i,r,s,n,c);let h,g=_t;if(c!==null&&(h=ot.get(c),(g=vt).setIndex(h)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*et()),g.setMode(j.LINES)):g.setMode(j.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*et()),i.isLineSegments?g.setMode(j.LINES):i.isLineLoop?g.setMode(j.LINE_LOOP):g.setMode(j.LINE_STRIP)}else i.isPoints?g.setMode(j.POINTS):i.isSprite&&g.setMode(j.TRIANGLES);if(i.isBatchedMesh){if(M.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ot.get(c).bytesPerElement:1,o=P.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(j,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function tn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),be===!0&&pt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,pn(e,t,r),e.side=0,e.needsUpdate=!0,pn(e,t,r),e.side=2):pn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ft.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),xe=this.localClippingEnabled,(be=pt.init(this.clippingPlanes,xe))===!0&&pt.setGlobalState(this.clippingPlanes,t),D!==null&&mt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];tn(o,n,t,e),r.add(o)}else tn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=P.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}M.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let nn=null;function rn(){on.stop()}function an(){on.start()}let on=new x_;on.setAnimationLoop(function(e){nn&&nn(e)}),typeof self<`u`&&on.setContext(self),this.setAnimationLoop=function(e){nn=e,Ct.setAnimationLoop(e),e===null?on.stop():on.start()},Ct.addEventListener(`sessionstart`,rn),Ct.addEventListener(`sessionend`,an),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Ct.enabled===!0&&Ct.isPresenting===!0,r=w!==null&&(ne===null||n)&&w.begin(T,ne);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(t),t=Ct.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,ne),x=ft.get(e,C.length),x.init(t),x.state.textureUnits=it.getTextureUnits(),C.push(x),Se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ye.setFromArrayCamera(t):ve.setFromProjectionMatrix(Se,rc,t.reversedDepth),xe=this.localClippingEnabled,be=pt.init(this.clippingPlanes,xe),b=dt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&sn(e,t,-1/0,T.sortObjects)}sn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(pe,me),(Ee=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1)&&ht.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),be===!0&&pt.beginShadows();let i=x.state.shadowsArray;if(mt.render(i,e,t),be===!0&&pt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ln(n,r,e,i[t]);Ee&&ht.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];cn(b,e,n,n.viewport)}}else r.length>0&&ln(n,r,e,t),Ee&&ht.render(e),cn(b,e,t)}ne!==null&&te===0&&(it.updateMultisampleRenderTarget(ne),it.updateRenderTargetMipmap(ne)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),bt.resetDefaultState(),re=-1,ie=null,C.pop(),C.length>0?(x=C[C.length-1],it.setTextureUnits(x.state.textureUnits),be===!0&&pt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function sn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Se);let i=ct.update(e),a=e.material;a.visible&&b.push(e,i,a,n,we.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ct.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),we.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(Se)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,we.z,s,t)}}else a.visible&&b.push(e,i,a,n,we.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)sn(i[e],t,n,r)}function cn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),be===!0&&pt.setGlobalState(T.clippingPlanes,n),r&&N.viewport(ae.copy(r)),i.length>0&&un(i,t,n),a.length>0&&un(a,t,n),o.length>0&&un(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function ln(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=M.has(`EXT_color_buffer_half_float`)||M.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new bl(1,1,{generateMipmaps:!0,type:e?ga:la,minFilter:ca,samples:Math.max(4,nt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:sl.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ae;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ce),(le=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Ee&&ht.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),be===!0&&pt.setGlobalState(T.clippingPlanes,r),un(e,n,r),it.updateMultisampleRenderTarget(a),it.updateRenderTargetMipmap(a),M.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,dn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(it.updateMultisampleRenderTarget(a),it.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ce,le),d!==void 0&&(r.viewport=d),T.toneMapping=u}function un(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&dn(o,t,n,s,l,c)}}function dn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function fn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function pn(e,t,n){t.isScene!==!0&&(t=Te);let r=P.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=lt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=lt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=at.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,en),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return gn(e,s),d}else s.uniforms=lt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=lt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=pt.uniform),gn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=fn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function mn(e,t,n,r,i){let a=P.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=pn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function hn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=yy.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function gn(e,t){let n=P.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function _n(e,t,n,r,i){t.isScene!==!0&&(t=Te),it.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ne===null?T.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:sl.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=at.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=P.get(r),b=x.state.lights;if(be===!0&&(xe===!0||e!==ie)){let t=e===ie&&r.id===re;pt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==pt.numPlanes||v.numIntersection!==pt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===fn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?mn(r,t,i,s,h):pn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,ee=!1,k=w.getUniforms(),A=v.uniforms;if(N.useProgram(w.program)&&(ee=O=E=!0),r.id!==re&&(re=r.id,O=!0),E||ie!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(j,`projectionMatrix`,e.projectionMatrix),k.setValue(j,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(j,Ce.setFromMatrixPosition(e.matrixWorld)),nt.logarithmicDepthBuffer&&k.setValue(j,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(j,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,ee=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&k.setValue(j,`sunShadowMap`,b.state.sunShadowMap,it),b.state.directionalShadowMap.length>0&&k.setValue(j,`directionalShadowMap`,b.state.directionalShadowMap,it),b.state.spotShadowMap.length>0&&k.setValue(j,`spotShadowMap`,b.state.spotShadowMap,it),b.state.pointShadowMap.length>0&&k.setValue(j,`pointShadowMap`,b.state.pointShadowMap,it)),i.isSkinnedMesh){k.setOptional(j,i,`bindMatrix`),k.setOptional(j,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(j,`boneTexture`,e.boneTexture,it))}i.isBatchedMesh&&(k.setOptional(j,i,`batchingTexture`),k.setValue(j,`batchingTexture`,i._matricesTexture,it),k.setOptional(j,i,`batchingIdTexture`),k.setValue(j,`batchingIdTexture`,i._indirectTexture,it),k.setOptional(j,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(j,`batchingColorTexture`,i._colorsTexture,it));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&gt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(j,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=t3()),O){if(k.setValue(j,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&vn(A,ee),a&&r.fog===!0&&ut.refreshFogUniforms(A,a),ut.refreshMaterialUniforms(A,r,fe,de,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}yy.upload(j,hn(v),A,it)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(yy.upload(j,hn(v),A,it),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(j,`center`,i.center),k.setValue(j,`modelViewMatrix`,i.modelViewMatrix),k.setValue(j,`normalMatrix`,i.normalMatrix),k.setValue(j,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];xt.update(n,w),xt.bind(n,w)}}return w}function vn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(e,t,n){let r=P.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),P.get(e.texture).__webglTexture=t,P.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=P.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ne=e,A=t,te=n;let r=null,i=!1,a=!1;if(e){let o=P.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(j.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest,N.viewport(ae),N.scissor(oe),N.setScissorTest(se),re=-1;return}if(o.__webglFramebuffer===void 0)it.setupRenderTarget(e);else if(o.__hasExternalTextures)it.rebindTextures(e,P.get(e.texture).__webglTexture,P.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&P.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);it.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=P.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&it.useMultisampledRTT(e)===!1?P.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest}else ae.copy(he).multiplyScalar(fe).round(),oe.copy(ge).multiplyScalar(fe).round(),se=_e;if(n!==0&&(r=O),N.bindFramebuffer(j.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(ae),N.scissor(oe),N.setScissorTest(se),i){let r=P.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=P.get(e.textures[t]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=P.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,t.__webglTexture,n)}re=-1};function yn(e){let t=P.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=nt.textureFormatReadable(e.format),t.__typeReadable=nt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=N.getBoundFramebuffer(j.READ_FRAMEBUFFER);N.bindFramebuffer(j.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s);let u=yn(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&j.readPixels(t,n,r,i,yt.convert(c),yt.convert(l),a)}finally{N.bindFramebuffer(j.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=N.getBoundFramebuffer(j.READ_FRAMEBUFFER);N.bindFramebuffer(j.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s);let f=yn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,p),j.bufferData(j.PIXEL_PACK_BUFFER,a.byteLength,j.STREAM_READ),j.readPixels(t,n,r,i,yt.convert(u),yt.convert(d),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),N.bindFramebuffer(j.READ_FRAMEBUFFER,o);let m=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await fc(j,m,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,p),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,a),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(p),j.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;it.setTexture2D(e,0),N.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=yt.convert(t.format),_=yt.convert(t.type),v;t.isData3DTexture?(it.setTexture3D(t,0),v=j.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(it.setTexture2DArray(t,0),v=j.TEXTURE_2D_ARRAY):(it.setTexture2D(t,0),v=j.TEXTURE_2D),N.activeTexture(j.TEXTURE0),N.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(j.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(j.UNPACK_ROW_LENGTH),b=N.getParameter(j.UNPACK_IMAGE_HEIGHT),x=N.getParameter(j.UNPACK_SKIP_PIXELS),S=N.getParameter(j.UNPACK_SKIP_ROWS),C=N.getParameter(j.UNPACK_SKIP_IMAGES);N.pixelStorei(j.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(j.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(j.UNPACK_SKIP_PIXELS,l),N.pixelStorei(j.UNPACK_SKIP_ROWS,u),N.pixelStorei(j.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=P.get(e),r=P.get(t),h=P.get(n.__renderTarget),g=P.get(r.__renderTarget);N.bindFramebuffer(j.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(j.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,P.get(e).__webglTexture,i,d+n),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,P.get(t).__webglTexture,a,m+n)),j.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,j.DEPTH_BUFFER_BIT,j.NEAREST);N.bindFramebuffer(j.READ_FRAMEBUFFER,null),N.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||P.has(e)){let n=P.get(e),r=P.get(t);N.bindFramebuffer(j.READ_FRAMEBUFFER,ee),N.bindFramebuffer(j.DRAW_FRAMEBUFFER,k);for(let e=0;e<c;e++)w?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,n.__webglTexture,i),T?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,r.__webglTexture,a),i===0?T?j.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):j.copyTexSubImage2D(v,a,f,p,l,u,o,s):j.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,j.COLOR_BUFFER_BIT,j.NEAREST);N.bindFramebuffer(j.READ_FRAMEBUFFER,null),N.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?j.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(j.UNPACK_ROW_LENGTH,y),N.pixelStorei(j.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(j.UNPACK_SKIP_PIXELS,x),N.pixelStorei(j.UNPACK_SKIP_ROWS,S),N.pixelStorei(j.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&j.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){P.get(e).__webglFramebuffer===void 0&&it.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?it.setTextureCube(e,0):e.isData3DTexture?it.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?it.setTexture2DArray(e,0):it.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){A=0,te=0,ne=null,N.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return rc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=sl._getDrawingBufferColorSpace(e),t.unpackColorSpace=sl._getUnpackColorSpace()}},r3=new Map,i3=e=>r3.get(e),a3=`#1b1118`,V=e=>`<svg viewBox="0 0 48 48" fill="none" stroke="${a3}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${e}</svg>`,o3=e=>`<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">${e}</svg>`,s3={shout:V(`<path fill="#c23b2a" d="M9 29l4 14h8l-4-13z"/><path fill="#ffc21c" d="M4 18l9-2v14l-9-2z"/><path fill="#fff6e4" d="M13 16L32 6v34L13 30z"/><path fill="#c23b2a" d="M29 7.500L34 5v36l-5-2.500z"/><path stroke="#ffc857" stroke-width="4" d="M40 14l4-4M41 23h5M40 32l4 4"/>`),sign:V(`<path fill="#8a5a30" d="M20 26h7v18h-7z"/><path fill="#f3d9a0" d="M4 8h26l14 10-14 10H4z"/><path stroke="#b8402a" stroke-width="4" d="M11 18h18M24 12l7 6-7 6"/>`),plug:V(`<path fill="#4c5464" d="M5 5h38v38H5z"/><path stroke="#c9d3e6" stroke-width="7" d="M11 11l26 26M37 11L11 37"/><path stroke="#c9d3e6" stroke-width="5" d="M8 8h32v32H8z"/><path stroke-width="2.4" d="M4 4h40v40H4zM13 13h22v22H13z" opacity=".75"/><circle cx="24" cy="24" r="3.4" fill="#ffc857"/>`),bell:V(`<path d="M24 4v5" stroke-width="5"/><path fill="#ffc21c" d="M24 8c9 0 13 7 13 16 0 7 3 9 5 12H6c2-3 5-5 5-12 0-9 4-16 13-16z"/><path fill="#7a4d10" d="M19 38h10c0 7-10 7-10 0z"/><path stroke="#fff3c4" d="M17 20c0-4 2-6 4-7"/>`),lift:V(`<path fill="#8d95a6" d="M15 33h18l-9 13z"/><path stroke-width="2.4" d="M18.500 38l8-3M21 42l6-3"/><path fill="#e0a52a" d="M9 23h30l-3 9-6 3H18l-6-3z"/><path fill="#2fa596" d="M8 20C8 9 15 4 24 4s16 5 16 16z"/><path fill="#ffc21c" d="M5 18h38v6H5zM21.500 4h5v14h-5z"/><circle cx="24" cy="27" r="3.400" fill="#e58a66"/><path stroke-width="2.600" d="M15 27.500h3M30 27.500h3"/>`),post:V(`<path stroke-width="5" stroke="#6b4425" d="M14 27l-4 17M34 27l4 17M13 36h22"/><path stroke-width="2" d="M11.500 27l-4 17M16.500 27l-4 17M31.500 27l4 17M36.500 27l4 17" opacity=".8"/><path fill="#8d8896" d="M8 17h6v4h6v-4h8v4h6v-4h6v12H8z"/><path d="M22 17V3"/><path fill="#c23b2a" d="M22 3l14 4-14 5z"/>`),cannon:V(`<path fill="#5b6474" d="M8 21L36 8l6 11-27 15c-9 3-14-9-7-13z"/><path fill="#ffc21c" d="M33 7l5-2 7 14-5 3z"/><circle cx="20" cy="34" r="10" fill="#8a5a30"/><circle cx="20" cy="34" r="3" fill="#ffc21c"/><path stroke-width="2.4" d="M20 24v20M10 34h20" opacity=".7"/>`),medal:V(`<path fill="#c23b2a" d="M13 3h9l5 15-9 4z"/><path fill="#8e2a1e" d="M35 3h-9l-5 15 9 4z"/><circle cx="24" cy="30" r="14" fill="#ffc21c"/><path fill="#fff0a8" stroke-width="2.400" d="M24 21l2.700 5.700 6.300.8-4.600 4.300 1.200 6.200-5.600-3-5.600 3 1.200-6.200-4.600-4.300 6.300-.8z"/>`),crack:V(`<path fill="#6a5a50" d="M5 9l12-5 14 3 12 8-2 20-12 9-17-2L4 28z"/><path stroke="#ff8a2a" stroke-width="5" d="M27 6l-6 12 8 6-8 8 3 10"/><path stroke="#ffd35a" stroke-width="2" d="M27 6l-6 12 8 6-8 8 3 10"/>`),temper:V(`<path fill="#7a6a5c" d="M2 42L17 14l7 9 7-15 15 34z"/><path stroke-width="3.6" d="M14 30l5 3M34 30l-5 3M18 39c4-3 8-3 12 0"/><path fill="#e8452a" d="M31 8l-5 11 6 3 5-2z"/>`),mushroom:V(`<path fill="#e6dcc6" d="M18 24h12l2 19H16z"/><path fill="#35b8a6" d="M4 26C4 13 13 5 24 5s20 8 20 21c-8 4-32 4-40 0z"/><circle cx="16" cy="17" r="3" fill="#d8fff4" stroke-width="2"/><circle cx="29" cy="13" r="3.4" fill="#d8fff4" stroke-width="2"/><circle cx="34" cy="21" r="2.4" fill="#d8fff4" stroke-width="2"/>`),spider:V(`<path d="M15 20L4 12M14 26H3M15 31L5 41M33 20l11-8M34 26h11M33 31l10 10" stroke-width="4"/><ellipse cx="24" cy="29" rx="12" ry="13" fill="#54435f"/><circle cx="24" cy="15" r="8" fill="#6c587a"/><path stroke="#ff4a3a" stroke-width="4" d="M21 14h.1M27 14h.1"/><path fill="#b8443a" d="M24 23l4 6-4 6-4-6z" stroke-width="2"/>`),lamp:V(`<path fill="#ffc21c" d="M7 32C7 16 14 9 24 9s17 7 17 23z"/><path fill="#d99a10" d="M3 31h42v7H3z"/><circle cx="24" cy="21" r="7" fill="#fff6cf"/><path stroke="#fff6cf" d="M24 4V2M11 8L9 6M37 8l2-2"/>`),canary:V(`<path fill="#ffd52e" d="M10 24c0-10 6-16 14-16 7 0 11 5 11 11 6 3 8 9 7 16-9 8-22 8-28-1-4-1-8 2-10 4 0-6 2-11 6-14z"/><path fill="#ff8a1e" d="M34 16l10 3-9 4z"/><circle cx="29" cy="16" r="2.4" fill="#1b1118" stroke="none"/><path d="M18 28c5 5 12 4 15-1"/>`),duck:V(`<path fill="#ffd52e" d="M12 25c-2-9 2-18 11-18 8 0 12 6 11 13 6 0 11 3 11 9 0 9-9 13-20 13S5 38 4 29c3 0 6-2 8-4z"/><path fill="#ff7a1a" d="M14 15l-11 1 2 6 10-1z"/><circle cx="20" cy="14" r="2.4" fill="#1b1118" stroke="none"/><path d="M24 29c5 5 12 4 15-1"/>`),bucket:V(`<path fill="#9aa6b8" d="M8 14h32l-5 29H13z"/><path fill="#c9d3e6" d="M6 9h36v8H6z"/><path d="M11 30h26" stroke-width="2.4"/><path stroke-width="3" d="M8 13C10-1 38-1 40 13"/>`),horns:V(`<path fill="#9aa6b8" d="M10 34C10 20 15 14 24 14s14 6 14 20z"/><path fill="#ffc857" d="M8 32h32v8H8z"/><path fill="#f5ead0" d="M12 23C4 21 1 13 4 4c3 7 7 9 14 10zM36 23c8-2 11-10 8-19-3 7-7 9-14 10z"/>`),crown:V(`<path fill="#ffd23a" d="M5 13l10 9 9-15 9 15 10-9-4 27H9z"/><path fill="#ff5a4a" d="M24 25l4 5-4 5-4-5z" stroke-width="2"/><circle cx="14" cy="31" r="2.6" fill="#4ab8ff" stroke-width="2"/><circle cx="34" cy="31" r="2.6" fill="#4ab8ff" stroke-width="2"/>`),cook:V(`<path fill="#fff" d="M13 27C2 25 4 10 15 12c3-9 16-9 19 0 11-1 12 13 1 15v8H13z"/><path fill="#e8e2d4" d="M12 34h24v9H12z"/><path d="M19 27v5M24 26v6M29 27v5" stroke-width="2.4"/>`),breath:V(`<path fill="#bfe6f5" d="M4 26c0-9 6-15 14-15 9 0 13 7 13 14 0 9-6 14-14 14S4 34 4 26z"/><circle cx="37" cy="13" r="6" fill="#dff4fb"/><circle cx="40" cy="29" r="4" fill="#dff4fb"/><path stroke="#fff" d="M11 23c1-4 4-6 7-6"/>`),powder:V(`<path fill="#8a5a30" d="M9 10h26v33H9z"/><path fill="#5b6474" d="M7 14h30v5H7zM7 33h30v5H7z"/><path fill="#ff6a2a" d="M22 21c2 3 5 4 5 7a5 5 0 0 1-10 0c0-3 3-4 5-7z" stroke-width="2"/><path d="M35 9c5 0 4-6 9-5" /><path fill="#ffdf6a" d="M44 2l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" stroke-width="1.4"/>`),mason:V(`<path fill="#8d8896" d="M4 26h19v9H4zM25 26h19v9H25zM13 36h22v9H13z"/><path fill="#c9d3e6" d="M6 20L22 4l9 9z"/><path stroke-width="7" d="M29 10l10-6"/><path stroke="#9a6838" stroke-width="3" d="M29 10l10-6"/>`),map:V(`<path fill="#ecd9a8" d="M4 10l13-5 14 5 13-5v33l-13 5-14-5-13 5z"/><path d="M17 5v33M31 10v33" stroke-width="2"/><path stroke="#c23b2a" stroke-width="3.4" d="M8 31c4-8 9-3 13-9s8 0 12-4M34 12l6 6M40 12l-6 6"/>`),cover:V(`<path fill="#f7f2e4" d="M9 4h22l9 9v31H9z"/><path fill="#d8d0ba" d="M31 4l9 9h-9z"/><path d="M15 18h16M15 25h18M15 32h10" stroke-width="2.6"/><circle cx="33" cy="36" r="6" fill="#c23b2a"/><path stroke="#fff" stroke-width="2.4" d="M30 36l2 2 4-4"/>`),nose:V(`<path stroke-width="9" d="M10 42L30 18"/><path stroke="#9a6838" stroke-width="4.5" d="M10 42L30 18"/><path fill="#ffc21c" d="M10 9c13-4 28 6 32 22l-7-5C30 19 24 15 12 16z"/><path fill="#fff6cf" d="M39 4l1.6 4.4L45 10l-4.400 1.600L39 16l-1.600-4.400L33 10l4.400-1.600z" stroke-width="1.6"/>`),nerves:V(`<path stroke-width="7" d="M17 36V11l22-5v25"/><path stroke="#8fd2ff" stroke-width="3" d="M17 36V11l22-5v25"/><ellipse cx="12" cy="37" rx="7" ry="5.500" fill="#8fd2ff"/><ellipse cx="34" cy="32" rx="7" ry="5.500" fill="#8fd2ff"/>`),purse:V(`<path fill="#8a4a2c" d="M15 15c-12 8-14 28 0 28h18c14 0 12-20 0-28z"/><path fill="#a8603a" d="M12 6l6 9h12l6-9-7 3-5-4-5 4z"/><circle cx="24" cy="30" r="7" fill="#ffc23a"/><path stroke="#ffc857" d="M14 15h20" stroke-width="4"/>`),door:V(`<path fill="#5b4634" d="M8 44V20C8 0 40 0 40 20v24z"/><path fill="#16110e" d="M14 44V22c0-14 20-14 20 0v22z"/>`),stick:V(`<path fill="#d23a2c" d="M18 17h12v27H18z"/><path fill="#f2e6c8" d="M18 26h12v6H18z"/><path d="M24 17c0-6 6-4 8-9" stroke-width="3.4"/><path fill="#ffdf6a" d="M33 1l2 4 5-1-3 4 3 4-5-1-2 4-2-4-5 1 3-4-3-4 5 1z" stroke-width="2"/>`),charge:V(`<path fill="#8a6350" d="M3 30h42v15H3z"/><path fill="#d23a2c" d="M11 13h8v25h-8zM29 13h8v25h-8zM20 10h8v28h-8z"/><path fill="#3a2a20" d="M9 20h30v6H9z"/><path stroke="#ffcf3a" stroke-width="3" d="M24 10V4M15 5l3 4M33 5l-3 4"/>`),gate:V(`<path fill="#6d7788" d="M4 10h8v34H4zM36 10h8v34h-8z"/><path stroke="#c9d3e6" stroke-width="4" d="M17 14v28M24 14v28M31 14v28M12 24h24M12 34h24"/><path fill="#8591a4" d="M2 6h44v9H2z"/><circle cx="24" cy="10" r="6" fill="#c23b2a"/>`),trap:V(`<path fill="#17100e" d="M4 20h40l-5 24H9z"/><path fill="#9a6838" d="M2 14h17l3 8H2zM30 14h16v8H27z"/><path fill="#7a5330" d="M20 23l8 3-4 9-7-3z"/><path stroke="#e2d6b8" stroke-width="3" d="M15 41l2-6M24 42v-5M33 41l-2-6"/>`),bomb:V(`<path fill="#d23a2c" d="M8 18h10v25H8zM30 18h10v25H30zM19 15h10v28H19z"/><path fill="#3a2a20" d="M6 26h36v7H6z"/><path d="M24 15c0-6 5-4 7-9" stroke-width="3.4"/><path fill="#ffdf6a" d="M32 1l2 4 5-1-3 4 3 4-5-1-2 4-2-4-5 1 3-4-3-4 5 1z" stroke-width="2"/>`),guard:V(`<path fill="#d9762b" d="M13 24h22v9c0 6-5 11-11 11s-11-5-11-11z"/><path fill="#e9ad84" d="M15 21h18v8H15z"/><path fill="#9aa6b8" d="M10 23C10 12 16 6 24 6s14 6 14 17z"/><path fill="#ffc857" d="M8 21h32v5H8z"/><path fill="#f2ead8" d="M10 16C4 14 3 8 5 4c2 5 6 6 9 7zM38 16c6-2 7-8 5-12-2 5-6 6-9 7z"/>`),beer:V(`<path fill="none" d="M34 20h5c4 0 4 14 0 14h-5" stroke-width="5"/><path fill="#c9862c" d="M8 14h26v29H8z"/><path d="M15 22v14M21 22v14M27 22v14" stroke="#f0b850" stroke-width="3"/><path fill="#fff6e4" d="M6 16c-3-6 4-9 7-7 2-5 10-5 12-1 5-3 12 1 10 8-2 4-5 1-7 3-3 3-6-1-9 1-4 2-6-2-8-1-3 0-4-1-5-3z"/>`),picks:V(`<path stroke="#1b1118" stroke-width="9" d="M12 40L32 16"/><path stroke="#9a6838" stroke-width="4.5" d="M12 40L32 16"/><path fill="#b8c3d4" d="M12 6c13-3 28 7 31 23l-6-5C32 16 26 12 14 12z"/>`),sense:V(`<path fill="#ffe08a" d="M24 4c10 0 15 8 14 15-1 6-6 8-6 14H16c0-6-5-8-6-14C9 12 14 4 24 4z"/><path fill="#9aa6b8" d="M16 34h16v6l-4 4h-8l-4-4z"/><path d="M19 20l5 5 5-5" stroke-width="2.6"/>`),lungs:V(`<path fill="#e87a86" d="M20 16c-10 1-15 12-15 23 0 5 7 5 12 2 5-2 5-8 5-13V16zM28 16c10 1 15 12 15 23 0 5-7 5-12 2-5-2-5-8-5-13V16z"/><path stroke-width="5" d="M24 4v16"/><path stroke="#f3c1c6" stroke-width="2.4" d="M24 4v16"/>`),arms:V(`<path fill="#4f78b8" d="M24 4c6 4 12 5 17 5 1 17-5 29-17 35C12 38 6 26 7 9c5 0 11-1 17-5z"/><path fill="#ffc857" d="M21 8h6v11h11v6H27v14l-3 2-3-2V25H10v-6h11z" stroke-width="2.4"/>`),gold:V(`<circle cx="24" cy="24" r="19" fill="#ffc23a"/><circle cx="24" cy="24" r="12.5" fill="#ffe07a" stroke="#c98516"/><path d="M19 19l5-4 5 4M24 15v18M19 33h10" stroke="#a5650c"/>`),dwarf:V(`<path fill="#d9762b" d="M9 25h30c2 10-6 19-15 19S7 35 9 25z"/><path fill="#e9ad84" d="M12 20h24v8c0 3-4 3-6 2-1 4-11 4-12 0-2 1-6 1-6-2z"/><path fill="#8b8794" d="M8 22C8 11 15 5 24 5s16 6 16 17z"/><circle cx="24" cy="12" r="4.4" fill="#ffe9a8"/><path d="M18 25v1M30 25v1" stroke-width="4"/>`),time:V(`<path fill="#e9dfc8" d="M12 8h24c0 9-8 11-8 16s8 7 8 16H12c0-9 8-11 8-16s-8-7-8-16z"/><path fill="#ffc23a" d="M16 38c2-6 8-5 8-10 0 5 6 4 8 10z" stroke="none"/><path stroke-width="5" d="M10 6h28M10 42h28"/>`),skull:V(`<path fill="#efe8d8" d="M24 5c12 0 18 8 18 17 0 6-3 9-7 11v8H13v-8c-4-2-7-5-7-11C6 13 12 5 24 5z"/><circle cx="17" cy="23" r="4.4" fill="#1b1118"/><circle cx="31" cy="23" r="4.4" fill="#1b1118"/><path d="M20 41v-5M24 41v-5M28 41v-5" stroke-width="2.4"/>`),star:V(`<path fill="currentColor" d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z"/>`),flood:V(`<path fill="#4fb4e8" d="M24 4c8 12 14 18 14 26a14 14 0 0 1-28 0C10 22 16 16 24 4z"/><path stroke="#d8f3ff" d="M17 30c0 4 3 7 6 7"/>`),lava:V(`<path fill="#ff6a2a" d="M24 3c3 9 14 12 14 26a14 14 0 0 1-28 0c0-7 4-9 5-15 3 2 4 4 5 7 3-5 5-10 4-18z"/><path fill="#ffd35a" d="M24 24c2 4 6 6 6 11a6 6 0 0 1-12 0c0-5 5-6 6-11z" stroke="none"/>`),gas:V(`<path fill="#a8cc3c" d="M12 38c-9 0-10-12-2-13-2-9 10-12 14-6 6-5 16 0 13 8 8 2 6 11-1 11z"/><path d="M15 31h1M24 28h1M32 32h1" stroke-width="4"/><path stroke="#a8cc3c" stroke-width="4" d="M16 12c0-4 4-3 4-7M29 13c0-4 4-3 4-7"/>`),foes:V(`<path fill="#76b043" d="M10 20L2 13l10-1C15 6 33 6 36 12l10 1-8 7c1 12-6 22-14 22S9 32 10 20z"/><path d="M16 20l5 3M32 20l-5 3" stroke-width="3.4"/><path fill="#fff" d="M16 31h16l-3 5-3-4-3 4-3-4z" stroke-width="2.4"/>`),raid:V(`<path fill="#8a8f9c" d="M6 34L30 10l8 8-24 24z"/><path fill="#c9d3e6" d="M30 10l14-6-6 14z"/><path d="M12 28l8 8M18 22l8 8M24 16l8 8"/>`),dragon:V(`<path fill="#c4342a" d="M5 25c6-3 8-8 15-10l-3-10 11 9c9 1 15 8 16 16l-7 3 2 4-8-1c-4 5-11 7-17 5l4-7C12 34 7 31 5 25z"/><circle cx="30" cy="21" r="3" fill="#ffd35a"/>`),eye:V(`<path fill="#f4ecd8" d="M3 24C10 13 17 9 24 9s14 4 21 15C38 35 31 39 24 39S10 35 3 24z"/><circle cx="24" cy="24" r="8" fill="#3f6fa8"/><circle cx="24" cy="24" r="3" fill="#1b1118"/>`),gear:o3(`<path fill-rule="evenodd" d="M20 4h8l1 6 4 2 5-3 6 6-3 5 2 4 6 1v0l-1 8-6 1-2 4 3 5-6 6-5-3-4 2-1 4h-8l-1-5-4-2-5 3-6-6 3-5-2-4-5-1v-8l6-1 2-4-3-5 6-6 5 3 4-2zM24 16a8 8 0 1 0 0 16 8 8 0 0 0 0-16z"/>`),undo:o3(`<path d="M18 6v9h9c9 0 15 6 15 14s-6 13-14 13H13v-7h15c4 0 7-2 7-6s-3-7-8-7h-9v9L4 18z"/>`),sound:o3(`<path d="M4 17h9L25 7v34L13 31H4z"/><path fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" d="M32 17c4 4 4 10 0 14M38 11c8 7 8 19 0 26"/>`),mute:o3(`<path d="M4 17h9L25 7v34L13 31H4z"/><path fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" d="M32 18l12 12M44 18L32 30"/>`),pause:o3(`<path d="M12 8h9v32h-9zM27 8h9v32h-9z"/>`),play:o3(`<path d="M13 7l26 17-26 17z"/>`),fast:o3(`<path d="M5 9l19 15L5 39zM24 9l19 15-19 15z"/>`),menu:o3(`<path d="M7 10h34v6H7zM7 21h34v6H7zM7 32h34v6H7z"/>`),hand:o3(`<path d="M22 3l8 8h-5v10h10v-5l8 8-8 8v-5H25v10h5l-8 8-8-8h5V27H9v5l-8-8 8-8v5h10V11h-5z"/>`),tick:o3(`<path d="M8 25l6-6 7 7L36 9l6 6-21 24z"/>`),lock:o3(`<path d="M14 21v-6a10 10 0 0 1 20 0v6h4v22H10V21zm6 0h8v-6a4 4 0 0 0-8 0z"/>`),up:o3(`<path d="M24 6l17 19H31v16H17V25H7z"/>`)};s3.dig=s3.picks,s3.late=s3.bell,s3.sapper=s3.raid;var H=e=>s3[e]??``,c3=[`#cf4a30`,`#3f7fd0`,`#6aa53c`,`#eaa12a`,`#9558b8`,`#38a39c`,`#d0668f`,`#e6dcc4`],l3=[`#d9762b`,`#8a4a22`,`#e8c36a`,`#4a342c`,`#b9b4ac`,`#c4552a`,`#f0e6d2`],u3={canary:`<g transform="translate(13 -7) scale(.46)"><path fill="#ffd52e" d="M10 24c0-10 6-16 14-16 7 0 11 5 11 11 6 3 8 9 7 16-9 8-22 8-28-1-4-1-8 2-10 4 0-6 2-11 6-14z" stroke-width="5"/><path fill="#ff8a1e" d="M34 16l10 3-9 4z"/><circle cx="29" cy="16" r="3" fill="#1b1118"/></g>`,lamp:`<path fill="#ffc21c" d="M8 23C8 11 15 5 24 5s16 6 16 18z"/><path fill="#d99a10" d="M5 21h38v5H5z"/><circle cx="24" cy="14" r="5" fill="#fff6cf"/>`,duck:`<g transform="translate(26 26) scale(.46)"><path fill="#ffd52e" d="M12 25c-2-9 2-18 11-18 8 0 12 6 11 13 6 0 11 3 11 9 0 9-9 13-20 13S5 38 4 29c3 0 6-2 8-4z" stroke-width="5"/><path fill="#ff7a1a" d="M14 15l-11 1 2 6 10-1z"/><circle cx="20" cy="14" r="3" fill="#1b1118"/></g>`,bucket:`<path fill="#9aa6b8" d="M12 3h24l4 22H8z"/><path fill="#c9d3e6" d="M7 21h34v5H7z"/>`,horns:`<path fill="#f5ead0" d="M10 17C3 15 1 8 4 0c3 6 6 8 12 9zM38 17c7-2 9-9 6-17-3 6-6 8-12 9z"/>`,crown:`<path fill="#ffd23a" d="M9 1l7 7 8-9 8 9 7-7-2 15H11z"/>`,cook:`<path fill="#fff" d="M14 16C4 14 5 2 15 4c3-7 15-7 18 0 10-1 11 10 1 12v5H14z"/>`},d3=e=>{let t=l3[Math.floor(e.look/9)%l3.length],n=c3[e.look%c3.length];return V(`<path fill="${n}" d="M6 48c0-9 6-13 18-13s18 4 18 13z"/><path fill="${t}" d="M9 25h30c2 10-6 19-15 19S7 35 9 25z"/><path fill="#e9ad84" d="M12 20h24v8c0 3-4 3-6 2-1 4-11 4-12 0-2 1-6 1-6-2z"/>${e.fighter?`<path fill="#9aa6b8" d="M10 23C10 12 16 6 24 6s14 6 14 17z"/><path fill="#ffc857" d="M8 21h32v5H8z"/>`:`<path fill="${n}" d="M8 22C8 11 15 5 24 5s16 6 16 17z"/><path fill="#0003" d="M6 19h36v4H6z"/><circle cx="24" cy="12" r="4" fill="#ffe9a8"/>`}<path d="M18 26v1M30 26v1" stroke-width="4"/>${u3[e.hat]??``}`)};function f3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new op;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=p3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=p3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function p3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?ha:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new gf(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var m3=new fm(new Uint8Array([0,0,0,255]),1,1,wa),h3={uTime:{value:0},uMap:{value:new Ec(1,1)},uDark:{value:0},uTint:{value:new z(1,1,1)},uDirt:{value:new od},uStone:{value:new od},uHard:{value:new od},uFloor:{value:new od},uEye:{value:new z},uLight:{value:m3},uShape:{value:m3},uKind:{value:m3},uFlow:{value:m3}},g3=`
uniform float uTime; uniform vec2 uMap; uniform float uDark; uniform vec3 uEye;
uniform sampler2D uLight;
float hash1(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 hash2(vec2 p) { return vec2(hash1(p), hash1(p + 17.7)); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash1(i), hash1(i + vec2(1, 0)), f.x), mix(hash1(i + vec2(0, 1)), hash1(i + vec2(1, 1)), f.x), f.y); }
vec3 mineLight(vec2 c) { vec3 l = texture2D(uLight, (c + 0.5) / uMap).rgb; return l * l * 2.6; }
// Where the light comes from: towards the brighter side, and always a little from above.
float bright(vec2 c) { return dot(texture2D(uLight, (c + 0.5) / uMap).rgb, vec3(0.45, 0.4, 0.15)); }
vec3 lightFrom(vec2 c) { vec2 g = vec2(bright(c + vec2(0.7, 0.0)) - bright(c - vec2(0.7, 0.0)), bright(c + vec2(0.0, 0.7)) - bright(c - vec2(0.0, 0.7))); return normalize(vec3(g.x * 4.5, 0.62, g.y * 4.5)); }
`,_3=`
vec3 lit(vec3 base, vec3 p, vec3 n, float glow) {
  vec3 l = mineLight(p.xz + n.xz * 0.3), from = lightFrom(p.xz);
  float side = max(dot(n, normalize(vec3(-0.4, 0.55, 0.72))), 0.0), rake = max(dot(n, normalize(from + vec3(0.0, 0.0, 0.35))), 0.0);
  vec3 amb = mix(vec3(0.27, 0.29, 0.38), vec3(0.05, 0.05, 0.08), uDark);
  return base * (amb * (0.4 + 0.9 * side) + l * (0.20 + 0.34 * side + 0.62 * rake)) + base * glow;
}`,v3=class{list=[];m=new Cl;q=new el;c=new od;part=0;paint=0;glow=0;on(e,t=0,n=0){return this.part=e,this.paint=t,this.glow=n,this}add(e,t,n=0,r=0,i=0,a=1,o=a,s=a,c=0,l=0,u=0,d=0){let f=e.index?e.toNonIndexed():e.clone();for(let e of Object.keys(f.attributes))e!==`position`&&f.deleteAttribute(e);let p=f.attributes.position;if(d)for(let e=0;e<p.count;e++){let t=t=>{let n=Math.sin(Math.round(p.getX(e)*50)*12.9+Math.round(p.getY(e)*50)*78.2+Math.round(p.getZ(e)*50)*37.7+t*9.1)*43758.5;return(n-Math.floor(n)-.5)*d};p.setXYZ(e,p.getX(e)+t(1),p.getY(e)+t(2),p.getZ(e)+t(3))}this.q.setFromEuler(new ou(c,l,u)),this.m.compose(new z(n,r,i),this.q,new z(a,o,s)),f.applyMatrix4(this.m),f.computeVertexNormals(),this.c.set(t);let m=p.count,h=new Float32Array(m*3),g=new Float32Array(m*3);for(let e=0;e<m;e++){let n=Math.floor(e/3),r=Math.sin((n+1)*91.7+t)*43758.5,i=.93+(r-Math.floor(r))*.14;h[e*3]=this.c.r*i,h[e*3+1]=this.c.g*i,h[e*3+2]=this.c.b*i,g[e*3]=this.part,g[e*3+1]=this.paint,g[e*3+2]=this.glow}return f.setAttribute(`color`,new gf(h,3)),f.setAttribute(`aKit`,new gf(g,3)),this.list.push(f),this}box(e,t,n,r,i,a,o,s=0,c=0,l=0,u=0){return this.add(y3,e,t,n,r,i,a,o,s,c,l,u)}build(){let e=f3(this.list,!1);return e.computeBoundingSphere(),e.setAttribute(`aInk`,e.attributes.normal),e}},y3=new ah(1,1,1),U=(e,t,n=8)=>new oh(e,t,1,n),b3=(e=8)=>new sh(1,1,e),W=(e=1)=>new lh(1,e),x3=(e=.2,t=5,n=10)=>new fh(1,e,t,n),S3=()=>new xh({uniforms:h3,vertexShader:`attribute vec3 color; attribute vec3 aKit; varying vec3 vC; varying vec3 vP; varying vec3 vN; varying float vG;
    void main() { vC = color; vG = aKit.z; mat4 m = modelMatrix * instanceMatrix; vec4 p = m * vec4(position, 1.0); vP = p.xyz; vN = normalize(mat3(m) * normal); gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`${g3}${_3} varying vec3 vC; varying vec3 vP; varying vec3 vN; varying float vG;
    void main() { float f = 0.85 + 0.15 * sin(uTime * 9.0 + vP.x * 3.0) * sin(uTime * 5.3 + vP.z * 2.0); gl_FragColor = vec4(lit(vC, vP, normalize(vN), vG * f), 1.0); }`}),C3=()=>new xh({uniforms:h3,side:1,vertexShader:`attribute vec3 color; attribute vec3 aKit; attribute vec3 aInk; void main() { mat4 m = modelMatrix * instanceMatrix; vec3 n = normalize(mat3(m) * aInk); vec4 p = m * vec4(position, 1.0); p.xyz += n * 0.028 - vec3(0.0, 0.02, 0.0); gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`void main() { gl_FragColor = vec4(0.016, 0.010, 0.012, 1.0); }`}),w3=.72,T3=(e,t,n)=>Math.max(t,Math.min(n,e)),E3=e=>{let t=Math.sin(e*127.1+11.7)*43758.5453;return t-Math.floor(t)},e6=(e,t,n=0)=>t?{x0:Math.max(e.x0,Math.floor(t.x0)-n),y0:Math.max(e.y0,Math.floor(t.y0)-n),x1:Math.min(e.x1,Math.ceil(t.x1)+n),y1:Math.min(e.y1,Math.ceil(t.y1)+n)}:{x0:e.x0,y0:e.y0,x1:e.x1,y1:e.y1},t6=(e,t)=>!!e&&e.x0<=t.x0&&e.y0<=t.y0&&e.x1>=t.x1&&e.y1>=t.y1,n6=`${g3}
attribute vec3 color; attribute vec3 aKit; attribute vec4 iAt; attribute vec4 iPose; attribute vec4 iMisc; attribute vec3 iA; attribute vec3 iB;
uniform vec3 uPivot[7]; uniform float uHip; uniform float uNod;
varying vec3 vC; varying vec3 vP; varying vec3 vN; varying float vG; varying float vHurt; varying float vGhost;
vec3 rx(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z); }
vec3 rz(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z); }
vec3 ry(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z); }
void main() {
  int part = int(aKit.x + 0.5);
  vec3 p = position, n = normal, piv = uPivot[part];
  float a = part == 2 ? iPose.x : part == 3 ? iPose.y : part == 4 ? iPose.z : part == 5 ? -iPose.z : part == 1 ? iMisc.y * 0.4 - uNod : 0.0;
  if (part == 6) { float f = p.x > 0.0 ? iPose.x : -iPose.x; p = rz(p - piv, f) + piv; n = rz(n, f); }
  p = rx(p - piv, a) + piv; n = rx(n, a);
  if (part < 4 || part == 6) { vec3 h = vec3(0.0, uHip, 0.0); p = rx(p - h, iPose.w) + h; n = rx(n, iPose.w); }
  p = rz(p, iMisc.y); n = rz(n, iMisc.y);
  if (iMisc.w > 1.5) { p = rx(p, -1.45); n = rx(n, -1.45); }
  p = ry(p * iMisc.x, iAt.w); n = ry(n, iAt.w);
  p += iAt.xyz;
  vP = p; vN = n; vG = aKit.z; vHurt = iMisc.z; vGhost = iMisc.w > 0.5 && iMisc.w < 1.5 ? 1.0 : 0.0;
  vC = aKit.y > 1.5 ? color * iB : aKit.y > 0.5 ? color * iA : color;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,r6=`${g3}${_3}
varying vec3 vC; varying vec3 vP; varying vec3 vN; varying float vG; varying float vHurt; varying float vGhost;
void main() {
  vec3 n = normalize(vN);
  vec3 c = lit(vC, vP, n, vG);
  // A thin bright edge, so small people stand out against dark floors.
  float rim = pow(1.0 - max(dot(n, normalize(uEye - vP)), 0.0), 3.0);
  c += (vec3(0.16, 0.15, 0.2) * (1.0 - uDark * 0.7) + mineLight(vP.xz) * 0.25) * rim;
  c = mix(c, vec3(1.5, 0.35, 0.2), vHurt * 0.7);
  if (vGhost > 0.5) c = vec3(0.55, 0.8, 1.0) * (0.35 + rim * 1.6 + 0.3 * n.y);
  gl_FragColor = vec4(c, 1.0);
}`,i6=n6.replace(`attribute vec3 color;`,`attribute vec3 color; attribute vec3 aInk;`).replace(`n = normal,`,`n = aInk,`).replace(`gl_Position =`,`if (vGhost > 0.5) p = vec3(0.0, -999.0, 0.0); p += normalize(n + normalize(position - piv + vec3(0.0, 0.001, 0.0)) * 0.6) * 0.026 * iMisc.x - vec3(0.0, 0.01, 0.0); gl_Position =`),a6=class{mesh;n=0;g;at;pose;misc;a;b;max;constructor(e,t,n,r,i=0){this.max=t;let a=this.g=new e_;for(let t of Object.keys(e.attributes))a.setAttribute(t,e.attributes[t]);a.index=e.index;let o=(e,n)=>{let r=new pm(new Float32Array(t*n),n);return r.setUsage(nc),a.setAttribute(e,r),r};for(this.at=o(`iAt`,4),this.pose=o(`iPose`,4),this.misc=o(`iMisc`,4),this.a=o(`iA`,3),this.b=o(`iB`,3);n.length<7;)n.push([0,0,0]);this.mesh=new lm(a,new xh({uniforms:{...h3,uPivot:{value:n.map(e=>new z(...e))},uHip:{value:r},uNod:{value:i}},vertexShader:n6,fragmentShader:r6})),this.mesh.frustumCulled=!1;let s=new lm(a,new xh({uniforms:{...h3,uPivot:{value:n.map(e=>new z(...e))},uHip:{value:r},uNod:{value:i}},vertexShader:i6,fragmentShader:`varying vec3 vC; void main() { gl_FragColor = vec4(0.016 + vC.r * 0.0, 0.010, 0.012, 1.0); }`,side:1}));s.frustumCulled=!1,this.mesh.add(s)}put(e,t,n,r,i,a,o,s,c,l,u,d,f,p){let m=this.n;m>=this.max||(this.n++,this.at.setXYZW(m,e,t,n,r),this.pose.setXYZW(m,i,a,o,s),this.misc.setXYZW(m,c,l,u,d),this.a.setXYZ(m,f.r,f.g,f.b),this.b.setXYZ(m,p.r,p.g,p.b))}done(){this.g.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of[this.at,this.pose,this.misc,this.a,this.b])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0;this.n=0}},o6=0xffffff,s6=0x9aa6b8,c6=2762032,l6=0xe9ad84,u6=8015146;function d6(e){let t=new v3;t.on(0,1).add(W(1),e?o6:0x9a9a9a,0,.33,0,.215,.2,.185).add(U(.19,.225,8),e?o6:9079434,0,.22,0,1,.16,.86),t.on(0).add(x3(.16,4,10),4861726,0,.25,0,.215,.19,.2,Math.PI/2).box(0xe8b93c,0,.25,.2,.075,.07,.03),t.on(1).add(W(1),l6,0,.56,.02,.172,.155,.165).add(W(1),0xe08a68,0,.535,.195,.055,.05,.055);for(let e of[1,-1])t.add(W(1),0xfdf6ea,.07*e,.59,.155,.042,.047,.03).add(W(0),1840152,.066*e,.59,.182,.024,.032,.014);if(t.on(1,2).add(b3(7),o6,0,.37,.105,.185,.36,.115,Math.PI,0,0,.03).add(W(0),o6,0,.5,.115,.17,.085,.085).add(W(0),o6,.075,.525,.155,.075,.032,.035,0,0,-.35).add(W(0),o6,-.075,.525,.155,.075,.032,.035,0,0,.35).add(W(0),o6,0,.55,-.06,.17,.13,.12),e)t.on(1).add(W(1),s6,0,.655,-.005,.185,.13,.18).add(x3(.16,4,12),0xd8a93a,0,.625,0,.187,.182,.2,Math.PI/2).add(b3(6),0xf2ead8,.2,.74,0,.042,.19,.042,0,0,-.5).add(b3(6),0xf2ead8,-.2,.74,0,.042,.19,.042,0,0,.5).box(s6,0,.61,.17,.035,.09,.02),t.on(1,1).add(W(1),o6,0,.8,-.03,.04,.1,.19),t.on(0,1).box(0xd8d8d8,0,.3,-.2,.36,.36,.035,.22,0,0,.03),t.on(0).add(W(0),s6,.215,.43,0,.09,.075,.1).add(W(0),s6,-.215,.43,0,.09,.075,.1),t.on(2,1).add(U(.055,.05,6),o6,.235,.32,0,1,.2,1),t.on(2).add(U(.2,.2,10),8015146,.29,.24,.08,1,.035,1,0,0,Math.PI/2).add(x3(.12,4,12),s6,.295,.24,.08,.2,.2,.2,0,Math.PI/2).add(W(0),0xd8a93a,.315,.24,.08,.05),t.on(3,1).add(U(.055,.05,6),o6,-.235,.32,0,1,.2,1),t.on(3).add(W(0),l6,-.235,.2,0,.058).add(U(.02,.02,5),u6,-.235,.2,.16,1,.5,1,Math.PI/2).box(0xd5dee8,-.235,.27,.36,.03,.2,.13,0,0,0,.12).box(0xd5dee8,-.235,.15,.36,.03,.12,.09,0,0,0,.12);else{t.on(0).box(8016432,0,.35,-.2,.26,.24,.13,.08,0,0,.02).box(5913120,0,.42,-.205,.275,.08,.14,.08).box(0xe8b93c,0,.36,-.275,.05,.05,.02).add(U(.055,.055,7),0xd9c7a0,0,.5,-.2,1,.34,1,0,0,Math.PI/2);for(let e of[1,-1])t.box(5913120,.1*e,.37,.165,.045,.24,.02,-.15);t.on(1,1).add(W(1),o6,0,.675,-.035,.185,.135,.175,-.12).add(U(.208,.216,12),0xd0d0d0,0,.655,-.03,1,.028,1,-.12).box(0xd0d0d0,0,.79,-.05,.045,.06,.25,-.12),t.on(1).add(U(.046,.052,8),3817290,0,.735,.125,1,.05,1,Math.PI/2).on(1,0,2.6).add(W(1),0xffeab0,0,.735,.15,.038,.038,.024),t.on(2,1).add(U(.055,.048,6),0xa6a6a6,.225,.32,0,1,.2,1),t.on(2).add(W(0),l6,.225,.205,0,.056),t.on(3,1).add(U(.055,.048,6),0xa6a6a6,-.225,.32,0,1,.2,1),t.on(3).add(W(0),l6,-.225,.205,0,.056).add(U(.02,.02,5),u6,-.225,.2,.17,1,.46,1,Math.PI/2).add(b3(4),s6,-.225,.33,.37,.034,.22,.034).add(b3(4),s6,-.225,.09,.37,.034,.18,.034,Math.PI)}for(let e of[1,-1])t.on(e>0?4:5).add(U(.07,.065,6),4930122,.095*e,.1,0,1,.13,1).add(W(0),3810328,.095*e,.045,.03,.08,.05,.115);return t.build()}function f6(e){let t=new v3,n=e?6262586:7778371,r=e?5978662:9062956;t.on(0).add(W(1),n,0,.32,0,.15,.17,.13).add(U(.12,.19,7),r,0,.23,0,1,.16,.85),t.on(1).add(W(1),n,0,.56,.03,.17,.145,.155).add(b3(5),n,.25,.6,-.01,.055,.28,.03,0,0,-1.2).add(b3(5),n,-.25,.6,-.01,.055,.28,.03,0,0,1.2).add(b3(5),6264372,0,.55,.22,.035,.14,.035,1.5).box(0xf5efd8,.05,.475,.16,.022,.045,.02).box(0xf5efd8,-.05,.475,.16,.022,.045,.02),t.on(1,0,1.6).add(W(0),0xffd23a,.07,.6,.15,.034,.03,.02).add(W(0),0xffd23a,-.07,.6,.15,.034,.03,.02),e&&t.on(1).add(W(1),7172732,0,.67,0,.18,.1,.17).add(x3(.16,4,10),0xc4622d,0,.64,.03,.18,.17,.2,Math.PI/2),t.on(2).add(U(.04,.035,5),n,.17,.32,0,1,.24,1).add(W(0),n,.17,.19,0,.045),t.on(3).add(U(.04,.035,5),n,-.17,.32,0,1,.24,1).add(W(0),n,-.17,.19,0,.045),e?t.add(U(.05,.05,6),4935512,-.13,.19,.16,1,.3,1,Math.PI/2).add(b3(7),0xb9c2cf,-.13,.19,.46,.13,.36,.13,Math.PI/2,0,0,.05):t.add(U(.02,.02,5),u6,-.17,.19,.12,1,.42,1,Math.PI/2).box(0xaab2ba,-.17,.2,.36,.05,.12,.09,.5,0,0,.2);for(let e of[1,-1])t.on(e>0?4:5).add(U(.045,.04,5),n,.075*e,.1,0,1,.16,1).add(W(0),n,.075*e,.035,.04,.05,.035,.09);return t.build()}function p6(){let e=new v3,t=0xc4532f,n=9056034,r=0xf0cf95;e.on(0).add(W(1),t,0,.3,0,.13,.16,.12).add(W(1),r,0,.29,.05,.095,.13,.09).add(U(.1,.15,7),7035450,0,.2,0,1,.11,.85);for(let r=0;r<5;r++)e.add(W(0),r%2?n:t,Math.sin(r*.9)*.05,.2-r*.02,-.13-r*.085,.075-r*.012);e.on(1).add(W(1),t,0,.52,0,.145,.13,.14).add(W(1),t,0,.485,.15,.085,.065,.13).add(W(0),r,0,.455,.14,.07,.04,.11).add(W(0),n,.03,.51,.27,.014).add(W(0),n,-.03,.51,.27,.014);for(let t of[1,-1])e.add(b3(5),0xf3e2b8,.09*t,.65,-.06,.028,.15,.028,-.5,0,-.25*t).add(b3(4),n,.17*t,.53,-.04,.04,.13,.02,0,0,-1.3*t).add(W(1),0xfdf6d8,.075*t,.565,.1,.046,.05,.035).add(W(0),1840152,.08*t,.565,.132,.022,.034,.014);e.add(U(.035,.04,6),0xf6efdc,0,.71,.02,1,.13,1).add(W(0),0xe8dcc0,0,.65,.02,.06,.025,.06).on(1,0,4).add(W(0),0xffc04a,0,.81,.02,.03,.055,.03),e.on(2).add(U(.034,.03,5),t,.15,.3,0,1,.2,1).add(W(0),n,.15,.19,0,.042),e.on(3).add(U(.034,.03,5),t,-.15,.3,0,1,.2,1).add(W(0),n,-.15,.19,0,.042);for(let r of[1,-1])e.on(r>0?4:5).add(U(.045,.035,5),t,.075*r,.1,0,1,.15,1).add(W(0),n,.075*r,.03,.045,.05,.03,.09);return e.build()}var m6=()=>{let e=new v3().on(0).add(W(1),0x9a7444,0,.44,-.24,.2,.22,.18).add(b3(6),0x9a7444,0,.68,-.18,.09,.14,.09).add(x3(.2,4,8),5913120,0,.63,-.19,.07,.07,.2,Math.PI/2).on(0,0,.5);for(let t=0;t<6;t++)e.add(W(0),0xffc93a,Math.sin(t*1.9)*.1,.7+t%3*.03,-.2+Math.cos(t*1.9)*.08,.045);return e.build()};function h6(e,t){let n=e.clone(),r=e.getAttribute(`color`).clone();for(let e=0;e<r.count;e++){let n=r.getX(e),i=r.getY(e),a=r.getZ(e);if(n>i*1.35&&n>a*1.5){let a=t(n,i);r.setXYZ(e,a[0],a[1],a[2])}}return n.setAttribute(`color`,r),n}var g6=[[0,.3,0],[0,.42,.25],[.16,.24,.16],[-.16,.24,.16],[.18,.24,-.2],[-.18,.24,-.2],[0,.5,0]];function _6(){let e=new v3,t=3878725;e.on(0).add(W(1),t,0,.25,-.17,.2,.18,.23).add(W(0),0xb8443a,0,.4,-.2,.07,.045,.11).add(W(1),5522271,0,.22,.12,.13,.11,.13),e.on(1,0,2).add(W(0),0xff4a3a,.045,.27,.225,.025).add(W(0),0xff4a3a,-.045,.27,.225,.025).add(W(0),0xff4a3a,.09,.25,.2,.016).add(W(0),0xff4a3a,-.09,.25,.2,.016);for(let n=0;n<8;n++){let r=n%2?1:-1,i=Math.floor(n/2),a=-.75+i*.5;e.on((i+n%2)%2?4:5).box(t,r*.24,.31,.08+a*.19,.28,.035,.035,0,-r*a,r*.55).box(t,r*.42,.18,.08+a*.34,.035,.36,.035,0,0,r*.28)}return e.build()}function v6(){let e=new v3,t=0xe6e0cc;e.on(0).add(U(.03,.03,5),t,0,.36,0,1,.26,1);for(let n=0;n<3;n++)e.add(x3(.16,4,8),t,0,.31+n*.065,.01,.12-n*.008,.085,.13,Math.PI/2);e.add(W(0),t,0,.22,0,.1,.05,.07),e.on(1).add(W(1),t,0,.62,0,.14,.135,.14).box(t,0,.515,.055,.13,.05,.1).add(W(0),c6,.055,.63,.12,.036,.042,.03).add(W(0),c6,-.055,.63,.12,.036,.042,.03),e.on(1,0,2.2).add(W(0),9071615,.055,.63,.142,.016).add(W(0),9071615,-.055,.63,.142,.016),e.on(1).add(W(1),6969914,0,.7,-.01,.15,.08,.15),e.on(2).add(U(.024,.024,5),t,.15,.34,0,1,.24,1),e.on(3).add(U(.024,.024,5),t,-.15,.34,0,1,.24,1).box(9277334,-.15,.21,.24,.02,.05,.48).box(6969914,-.15,.21,.03,.12,.04,.03);for(let n of[1,-1])e.on(n>0?4:5).add(U(.026,.024,5),t,.065*n,.11,0,1,.2,1).box(t,.065*n,.018,.035,.05,.03,.11);return e.build()}function y6(e,t){let n=[];for(let r=0;r+1<t.length;r++){let i=t[r],a=t[r+1];n.push(...e,...i,...a,...e,...a,...i)}let r=new op;return r.setAttribute(`position`,new gf(new Float32Array(n),3)),r}function b6(e,t,n,r,i){let a=new z(...n),o=new z(...r),s=o.clone().sub(a),c=new oh(i*.6,i,s.length(),5);c.applyQuaternion(new el().setFromUnitVectors(new z(0,1,0),s.clone().normalize()));let l=a.add(o).multiplyScalar(.5);e.add(c,t,l.x,l.y,l.z)}function x6(){let e=new v3,t=0xb02a24,n=8133154;e.on(0).add(W(1),t,0,.34,-.05,.22,.2,.34).add(W(1),0xe0a24a,0,.27,.05,.17,.15,.27);for(let t=0;t<5;t++)e.add(b3(4),n,0,.55-Math.abs(t-1.5)*.025,.12-t*.12,.03,.11,.05);for(let n=0;n<6;n++)e.add(W(0),t,Math.sin(n*.55)*.07,.26-n*.028,-.4-n*.115,.13-n*.018,.11-n*.014,.12);e.add(b3(4),n,Math.sin(3.3)*.07,.11,-1.12,.075,.17,.03,-1.5),e.on(1).add(W(0),t,0,.47,.3,.11,.13,.12).add(W(0),t,0,.58,.39,.1,.12,.11).add(W(1),t,0,.67,.52,.12,.1,.16).add(W(0),t,0,.645,.67,.085,.06,.11).box(0xf3ead0,.05,.59,.71,.018,.05,.018).box(0xf3ead0,-.05,.59,.71,.018,.05,.018).add(b3(5),0xf3e2b8,.07,.78,.44,.026,.2,.026,-.8).add(b3(5),0xf3e2b8,-.07,.78,.44,.026,.2,.026,-.8),e.on(1,0,2.6).add(W(0),0xffc23a,.085,.7,.57,.026).add(W(0),0xffc23a,-.085,.7,.57,.026);for(let r of[1,-1]){let i=([e,t,n])=>[e*r,t,n],a=i([.12,.5,.1]),o=i([.46,.74,.16]),s=[i([1.02,.7,.02]),i([.94,.62,-.4]),i([.62,.54,-.66])],c=i([.1,.44,-.34]),l=[i([.82,.63,-.16]),i([.66,.57,-.4]),i([.36,.5,-.42])];e.on(6).add(y6(o,[a,c,l[2],s[2],l[1],s[1],l[0],s[0]]),0xe0582c),b6(e,n,a,o,.038);for(let t of s)b6(e,n,o,t,.022);e.add(b3(5),0xf3e2b8,o[0],o[1]+.05,o[2]+.02,.022,.11,.022),e.on(r>0?2:3).add(U(.05,.045,6),t,r*.16,.13,.16,1,.24,1).add(W(0),n,r*.16,.03,.2,.06,.035,.09),e.on(r>0?4:5).add(U(.075,.05,6),t,r*.18,.14,-.2,1,.26,1).add(W(0),n,r*.18,.03,-.16,.075,.035,.11)}return e.build()}var S6={canary:()=>new v3().on(1).add(W(1),0xffd52e,0,.88,-.04,.13,.11,.155).add(W(1),0xffe45f,0,1,.07,.1).add(b3(6),0xff8a1e,0,1,.2,.045,.1,.03,1.57).add(W(0),1840152,.06,1.05,.12,.022).add(W(0),1840152,-.06,1.05,.12,.022).box(0xf0b818,0,.92,-.23,.09,.03,.15).add(W(1),0xf0b818,.13,.9,-.04,.04,.07,.11).add(W(1),0xf0b818,-.13,.9,-.04,.04,.07,.11).build(),lamp:()=>new v3().on(1).add(W(1),0xffc21f,0,.67,-.005,.2,.15,.195).add(U(.225,.235,12),0xe0a010,0,.625,.01,1,.03,1).box(0xe0a010,0,.78,0,.05,.08,.3).add(U(.075,.09,8),4869980,0,.72,.2,1,.08,1,1.57).on(1,0,4).add(W(1),0xfff4c0,0,.72,.24,.07,.07,.035).build(),duck:()=>new v3().on(0).add(x3(.34,6,14),0xffd52e,0,.27,.01,.235,.225,.24,Math.PI/2).add(W(1),0xffd52e,0,.36,.3,.085).add(b3(5),0xff7a1a,0,.35,.4,.035,.07,.03,1.57).add(W(0),1840152,.04,.385,.365,.014).add(W(0),1840152,-.04,.385,.365,.014).add(b3(4),0xffc010,0,.32,-.3,.05,.12,.03,-1.1).build(),bucket:()=>new v3().on(1).add(U(.165,.215,12),0x9aa6b8,0,.72,0,1,.26,1).add(x3(.09,4,14),7042696,0,.6,0,.215,.215,.2,Math.PI/2).add(x3(.08,4,14),7042696,0,.76,0,.185,.185,.2,Math.PI/2).add(x3(.06,4,14),5068390,0,.62,0,.25,.23,.2,.5).build(),horns:()=>{let e=new v3().on(1);for(let t of[1,-1])e.add(b3(7),0xf5ead0,.25*t,.76,0,.065,.24,.065,0,0,-1.05*t).add(b3(7),0xfff8e4,.35*t,.92,0,.042,.26,.042,0,0,-.15*t);return e.build()},crown:()=>{let e=new v3().on(1,0,.25).add(x3(.2,5,14),0xffd23a,0,.77,0,.185,.185,.34,Math.PI/2).add(W(1),0xb52a3a,0,.77,0,.16,.1,.16);for(let t=0;t<6;t++){let n=t*Math.PI/3;e.add(W(1),0xffe27a,Math.sin(n)*.21,.87,Math.cos(n)*.21,.055).add(W(0),t%2?0xff5a4a:4897023,Math.sin(n+.52)*.215,.79,Math.cos(n+.52)*.215,.034)}return e.build()},cook:()=>new v3().on(1).add(U(.165,.17,12),0xf8f4ea,0,.75,0,1,.17,1).add(W(1),0xffffff,0,.9,0,.2,.12,.2).add(W(1),0xf4f0e6,.12,.88,.06,.12,.09,.12).add(W(1),0xf4f0e6,-.1,.88,.08,.12,.09,.12).add(W(1),0xf4f0e6,0,.88,-.12,.13,.09,.12).build()},C6=c3.map(e=>parseInt(e.slice(1),16)),w6=l3.map(e=>parseInt(e.slice(1),16)),T6=.62,E6=[[0,.24,0],[0,.45,0],[.23,.42,0],[-.23,.42,0],[.09,.17,0],[-.09,.17,0],[0,.4,0]],eb=class e{group=new Eu;herd={miner:new a6(i3(`miner`)??d6(!1),260,E6.map(e=>[...e]),.2,T6),guard:new a6(i3(`guard`)??d6(!0),90,E6.map(e=>[...e]),.2,T6),goblin:new a6(i3(`goblin`)??f6(!1),120,E6.map(e=>[...e]),.2,.3),sapper:new a6(i3(`sapper`)??f6(!0),12,E6.map(e=>[...e]),.2,.3),spider:new a6(i3(`spider`)??_6(),90,[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,.26,.05],[0,.26,.05]],.2),bones:new a6(i3(`bones`)??v6(),60,E6.map(e=>[...e]),.2,.3),kobold:new a6(p6(),40,E6.map(e=>[...e]),.2,.35),sack:new a6(m6(),40,E6.map(e=>[...e]),.2),fire:new a6(i3(`dragon`)??x6(),8,g6.map(e=>[...e]),.3),water:new a6(h6(i3(`dragon`)??x6(),(e,t)=>[e*.06+t*.2,e*.42+t*.4,e*.8+t*.4]),8,g6.map(e=>[...e]),.3),earth:new a6(h6(i3(`dragon`)??x6(),(e,t)=>[e*.72+t*.4,e*.4+t*.4,e*.1+t*.12]),8,g6.map(e=>[...e]),.3)};hat=Object.fromEntries(Object.keys(S6).map(e=>[e,new a6(i3(`hat_`+e)??S6[e](),24,E6.map(e=>[...e]),.2,T6)]));ghosts=[];a=new od;b=new od;white=new od(1,1,1);glow=null;constructor(){for(let e of[...Object.values(this.herd),...Object.values(this.hat)])this.group.add(e.mesh)}clear(){this.ghosts=[]}ghost(e,t){this.ghosts.length<24&&this.ghosts.push({x:e,z:t,t:0,a:this.white.clone(),b:this.white.clone()})}static spot(t,n){let r=E3(t.id)-.5,i=E3(t.id+.5)-.5,a=e.aside.get(t);return{x:t.px+(t.x-t.px)*n+r*.3+(a?a.x:0),z:t.py+(t.y-t.py)*n+i*.3+(a?a.z:0)}}static aside=new WeakMap;spread(t,n,r){let i=[...t.miners,...t.guards];for(let e of t.foes)e.kind!==`dragon`&&t.shows(t.cell(e))&&i.push(e);let a=i.length,o=new Float32Array(a),s=new Float32Array(a),c=new Float32Array(a),l=new Float32Array(a),u=.8,d=(e,n)=>M(t.rock[t.at(e,n)]??j.EDGE);for(let t=0;t<a;t++){let r=e.spot(i[t],n);o[t]=r.x,s[t]=r.z}for(let e=0;e<a;e++)for(let t=e+1;t<a;t++){let n=o[e]-o[t],r=s[e]-s[t];if(n>u||n<-.8||r>u||r<-.8)continue;let i=Math.hypot(n,r);if(i>=u)continue;if(i<.05){let a=E3(e*3.7+t)*6.28;n=Math.cos(a),r=Math.sin(a),i=1}let a=(u-Math.min(i,u))/i;c[e]+=n*a,l[e]+=r*a,c[t]-=n*a,l[t]-=r*a}let f=Math.min(.05,r);for(let t=0;t<a;t++){let n=i[t],r=e.aside.get(n)??{x:0,z:0},a=o[t]-r.x,u=s[t]-r.z;r.x+=(c[t]*9-r.x*1.6)*f,r.z+=(l[t]*9-r.z*1.6)*f;let p=Math.hypot(r.x,r.z);p>.6&&(r.x*=.6/p,r.z*=.6/p);let m=Math.round(a),h=Math.round(u),g=Math.sign(r.x),_=Math.sign(r.z);if(g&&!d(m+g,h)){let e=Math.max(0,.24-(a-m)*g);r.x*g>e&&(r.x=e*g)}if(_&&!d(m,h+_)){let e=Math.max(0,.24-(u-h)*_);r.z*_>e&&(r.z=e*_)}e.aside.set(n,r)}}low(e,t,n){let r=Math.floor(t),i=Math.floor(n),a=t-r,o=n-i,s=(t,n)=>{let r=e.at(t,n);return e.rock[r]===j.PIT&&!e.cover[r]?1.3*(1-Math.min(1,Math.max(e.water[r],e.lava[r])/Math.max(1,e.pit[r]))):0};return(s(r,i)*(1-a)+s(r+1,i)*a)*(1-o)+(s(r,i+1)*(1-a)+s(r+1,i+1)*a)*o}depth(e,t){let n=e.cell(t),r=Math.max(0,e.above(e.water,n));return r>.4?Math.max(0,Math.min(.5,r*.5)-.42):0}update(e,t,n,r,i){let a=e.setup.dark,o=this.herd;this.spread(e,t,r);for(let r of e.miners)this.miner(e,r,t,n,i,a);for(let r of e.guards)this.guard(e,r,t,n,i);for(let r of e.flying){let e=r.u,i=Math.min(1,Math.max(0,r.t/r.dur-(1-t)*.05/r.dur)),a=r.x0+(r.x1-r.x0)*i,s=r.y0+(r.y1-r.y0)*i,c=1.7*(1-i)+Math.sin(i*Math.PI)*2.6,l=n*17,u=Math.PI/2-e.face,d=i*Math.PI*2*(r.dur>1?2:1),f=-2.4+Math.sin(l)*.5,p=-2.4-Math.sin(l)*.5,m=Math.sin(l)*.8,h=r.guard?o.guard:o.miner;r.guard?this.a.setHex([9318202,8007566,0xd8a020][e.level-1]):this.a.setHex(C6[e.look1%C6.length]),this.b.setHex(w6[Math.floor(e.look1/9)%w6.length]),h.put(a,c,s,u,f,p,m,d,1.5,0,0,0,this.a,this.b),e.hat&&this.hat[e.hat].put(a,c,s,u,f,p,m,d,1.5,0,0,0,this.white,this.white)}for(let r of e.foes)(e.shows(e.cell(r))||!a&&(r.lead||r.kind===`sapper`))&&this.foe(e,r,t,n);for(let t of e.caves)t.kind===`mushrooms`&&!t.open&&!t.sealed&&e.shows(e.at(t.x,t.y))&&this.locals(e,t,n);for(let e of this.ghosts){e.t+=r;let t=e.t/2.4;o.miner.put(e.x+Math.sin(e.t*3)*.12,.3+e.t*1.15,e.z,e.t*1.2,-2.2+Math.sin(e.t*6)*.3,-2.2-Math.sin(e.t*6)*.3,0,0,1.3*Math.min(1,e.t*5)*Math.min(1,(1-t)*4),Math.sin(e.t*3)*.15,0,1,e.a,e.b)}this.ghosts=this.ghosts.filter(e=>e.t<2.4);for(let e of[...Object.values(o),...Object.values(this.hat)])e.done()}home=new Map;homeOf=null;locals(e,t,n){this.homeOf!==e&&(this.homeOf=e,this.home.clear());let r=this.home.get(t.id);r||this.home.set(t.id,r=e.locals(t)),r.forEach((r,i)=>{let a=r.at%e.w+(i?-.12:.12),o=Math.floor(r.at/e.w)+.1,s=n+i*3.7+t.id,c=s*.5%1,l=s%11<1.6,u=c<.35?Math.sin(c/.35*Math.PI):0;this.a.setHex(C6[r.mate.look%C6.length]),this.b.setHex(w6[Math.floor(r.mate.look/9)%w6.length]);let d=Math.atan2(t.x-a,t.y+.5-o),f=1.46*(.96+E3(r.mate.look)*.1);this.glow?.person(a,0,o,f,Math.PI/2-d,.5),this.herd.miner.put(a,-.1+Math.sin(s*2.2)*.012,o,d,l?-2.7+Math.sin(s*14)*.35:-.35,l?-.4:-.4-u*1.5,0,.06+Math.sin(s*1.1)*.03,f,Math.sin(s*.8)*.05,0,0,this.a,this.b),r.mate.hat&&this.hat[r.mate.hat].put(a,-.1,o,d,-.35,-.4,0,.06,f,0,0,0,this.white,this.white)})}miner(t,n,r,i,a,o){let s=e.spot(n,r),c=E3(n.id*1.7),l=i+c*9,u=.12,d=-.5,f=0,p=0,m=0,h=0,g=n.pace+c*6;if(n.act===`walk`)f=Math.sin(g)*.75,u=-f,d=-.5+f*.5,m=Math.abs(Math.cos(g))*.045,h=Math.sin(g)*.06,p=.08;else if(n.act===`run`)f=Math.sin(g)*1.05,u=-2.8+Math.sin(l*22)*.35,d=-2.8-Math.sin(l*22)*.35,m=Math.abs(Math.cos(g))*.09,p=.22,h=Math.sin(g)*.1;else if(n.act===`dig`){let e=(n.swing*2+c)%1,t=e<.55?e/.55:1-(e-.55)/.45,r=t*t*(3-2*t);d=.25-r*2.7,u=d*.7,p=.3-r*.42,m=r*.02}else n.act===`swim`?(u=-2.9+Math.sin(l*13)*.7,d=-2.9-Math.sin(l*13)*.7,h=Math.sin(l*6)*.25,f=Math.sin(l*12)*.6):n.act===`cheer`?(u=-2.7+Math.sin(l*16)*.4,d=-2.7-Math.sin(l*16)*.4,m=Math.abs(Math.sin(l*9))*.22):(m=Math.sin(l*2.4)*.008,h=Math.sin(l*.9)*.03);n.foul>0&&(h+=Math.sin(l*2.2)*.22),m-=this.low(t,s.x,s.z);let _=this.depth(t,n);m+=_>0?_+Math.sin(l*4)*.05:0,this.a.setHex(C6[n.look1%C6.length]),this.b.setHex(w6[Math.floor(n.look1/9)%w6.length]),n.habit===`greedy`&&this.a.setHex(0xe0ac2c);let v=(n.habit===`strong`?1.66:1.46)*(.96+E3(n.look1)*.1)*(n.id===a?1.12:1);n.beer&&(d=u=-2.9,p=.05),this.glow?.person(s.x,_>0?_+.1:0,s.z,v,n.face,n.wet>.5||n.act===`swim`?0:n.hat===`lamp`?1.7:o?1.25:.8),this.herd.miner.put(s.x,m,s.z,Math.PI/2-n.face,u,d,f,p,v,h,0,0,this.a,this.b),n.hat&&this.hat[n.hat].put(s.x,m,s.z,Math.PI/2-n.face,u,d,f,p,v,h,0,0,this.white,this.white)}guard(t,n,r,i,a){let o=e.spot(n,r),s=E3(n.id*1.7),c=i+s*9,l=n.pace+s*6,u=-.35,d=-.7,f=0,p=0,m=0;if(n.act===`run`||n.act===`walk`)f=Math.sin(l)*.85,u=-.5-f*.3,d=-.7+f*.5,m=Math.abs(Math.cos(l))*.05,p=.12;else if(n.act===`hit`){let e=Math.max(0,Math.min(1,n.gap/.7)),t=e>.75?(1-e)*4:e/.75;d=-.2-t*2.5,p=.25-t*.35}else m=Math.sin(c*2)*.006;let h=this.depth(t,n);m+=Math.max(0,h)-this.low(t,o.x,o.z),this.a.setHex([9318202,8007566,0xd8a020][n.level-1]),this.b.setHex(w6[Math.floor(n.look1/9)%w6.length]);let g=(1.46+n.level*.07)*(n.id===a?1.1:1);this.glow?.person(o.x,Math.max(0,h),o.z,g,n.face,0),this.herd.guard.put(o.x,m,o.z,Math.PI/2-n.face,u,d,f,p,g,0,0,0,this.a,this.b),n.hat&&this.hat[n.hat].put(o.x,m,o.z,Math.PI/2-n.face,u,d,f,p,g,0,0,0,this.white,this.white)}foe(t,n,r,i){let a=e.spot(n,r),o=i+E3(n.id)*9,s=n.pace*(n.kind===`spider`?1.6:1)+E3(n.id)*6,c=n.act===`walk`,l=-.2,u=-.6,d=c?Math.sin(s)*.8:0,f=0,p=c?Math.abs(Math.cos(s))*.04:0,m=0,h=0,g=n.kind===`dragon`?0:this.low(t,a.x,a.z);if(n.stuck>0&&g>.1)l=-2.7+Math.sin(o*9)*.4,u=-2.7-Math.sin(o*9)*.4,p+=Math.abs(Math.sin(o*5))*.12;else if(n.act===`hit`||n.act===`dig`){let e=n.act===`dig`?Math.sin(o*14)*.15:0,t=Math.max(0,Math.min(1,n.gap/.8));u=n.act===`dig`?-1+e:-.2-t*2.3,f=.2}else c&&(l=-d*.7,u=-.7+d*.5,f=.15);this.a.setRGB(1,1,1),this.glow?.person(a.x,0,a.z,n.kind===`dragon`?n.young?3.7:5.4:n.kind===`spider`?1.9:1.4,0,0);let _=+(n.hurt>0);if(n.kind===`dragon`){let e=n.asleep;l=e?.15+Math.sin(o*1.1)*.05:n.act===`breathe`?-.75:Math.sin(o*3)*.28-.2,d=c?Math.sin(n.pace*.8)*.5:0,f=n.act===`breathe`?-.12:0,p=e?-.12:0,this.herd[n.breed??`fire`].put(a.x,p,a.z,Math.PI/2-n.face,l,0,d,e?.1+Math.sin(o*1.1)*.02:f,n.young?2:2.9,0,_,0,this.a,this.a);return}if(n.kind===`spider`){this.herd.spider.put(a.x,-g+(n.asleep?-.08:p*.4+(n.act===`hit`?.1*Math.max(0,Math.sin(o*12)):0)),a.z,Math.PI/2-n.face,0,0,c?Math.sin(s)*.55:0,0,1.45,0,_,0,this.a,this.a);return}n.asleep||n.kind===`bones`&&n.act===`sleep`?(m=2,p=.14):h+=c?Math.sin(s)*.07:0;let v=n.kind===`sapper`?1.85:n.kind===`bones`?1.48:n.kind===`kobold`?1.3:1.44;n.loot&&this.herd.sack.put(a.x,p-g,a.z,Math.PI/2-n.face,0,0,0,f,v,h,0,m,this.a,this.a),this.herd[n.kind].put(a.x,p-g,a.z,Math.PI/2-n.face,l,u,d,f,v,h,_,m,this.a,this.a)}},tb=1.5,nb=320,rb={rock_break:170,wall_break:24,block_break:16,chest_break:8,den_break:6,eggs_break:6,slab_break:12},ib=`
attribute vec3 color; attribute vec3 aKit; attribute vec3 aInk; attribute vec3 aMid; attribute vec4 iMove; attribute vec2 iPush; attribute vec3 iTint; attribute vec4 iOre;
vec3 turned(vec3 v, vec3 a, float t) { float c = cos(t), s = sin(t); return v * c + cross(a, v) * s + a * dot(a, v) * (1.0 - c); }
void piece(inout vec3 p, inout vec3 n, out vec3 tint, out float ore) {
  float id = hash1(aMid.xz * 7.3 + aMid.y * 3.1 + iMove.z), id2 = hash1(aMid.zy * 5.7 + iMove.z * 1.7), id3 = hash1(aMid.yx * 9.1 + iMove.z * 2.3);
  vec3 axis = normalize(vec3(id, id2 * 0.6, id3) - vec3(0.5, 0.2, 0.5) + 0.001), at = aMid; float t = iMove.x, turn, size;
  ore = step(id2, iOre.a) * step(0.0, t); tint = mix(iTint, iOre.rgb, ore);
  if (t < 0.0) { float k = iMove.y; at += vec3(aMid.x, 0.0, aMid.z) * 0.16 * k; at.y += (id - 0.25) * 0.20 * k; turn = (id3 - 0.5) * 0.75 * k; size = 1.0 - 0.17 * k; }
  else {
    float up = (1.6 + 2.6 * id) * (0.65 + 0.35 * iMove.w), g = 10.5, low = 0.07, land = (up + sqrt(up * up + 2.0 * g * max(0.0, at.y - low))) / g;
    vec2 out2 = (aMid.xz * 2.2 + (vec2(id2, id3) - 0.5) * 1.3) * iMove.w + iPush * (0.6 + 0.8 * id2);
    float a = min(t, land), b = clamp(t - land, 0.0, 0.42), hop = up * 0.34;
    at.xz += out2 * (a + b * 0.45); at.y += up * a - 0.5 * g * a * a; if (t > land) at.y = low + max(0.0, hop * b - 0.5 * g * b * b);
    turn = (a + b * 0.5) * (5.0 + 9.0 * id3); size = mix(0.83, 0.62, smoothstep(0.0, 0.25, t)) * (1.0 - smoothstep(${(tb*.62).toFixed(2)}, ${tb.toFixed(2)}, t));
  }
  p = at + turned(p - aMid, axis, turn) * size; n = turned(n, axis, turn);
}`,ab=()=>new xh({uniforms:h3,vertexShader:`${g3}${ib} varying vec3 vC; varying vec3 vP; varying vec3 vN; varying float vG;
    void main() { vec3 p = position, n = normal, tint; float ore; piece(p, n, tint, ore); vC = aKit.y > 0.5 ? color * tint : color; vG = aKit.z + ore * step(0.5, aKit.y) * 0.22; mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(p, 1.0); vP = w.xyz; vN = normalize(mat3(m) * n); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${g3}${_3} varying vec3 vC; varying vec3 vP; varying vec3 vN; varying float vG;
    void main() { gl_FragColor = vec4(lit(vC, vP, normalize(vN), vG), 1.0); }`}),ob=()=>new xh({uniforms:h3,side:1,vertexShader:`${g3}${ib} void main() { vec3 p = position, n = aInk, tint; float ore; piece(p, n, tint, ore); mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(p, 1.0); float thick = iMove.x < 0.0 ? 0.0 : 0.024 * (1.0 - smoothstep(${(tb*.6).toFixed(2)}, ${tb.toFixed(2)}, iMove.x)); w.xyz += normalize(mat3(m) * n) * thick; gl_Position = projectionMatrix * viewMatrix * w; if (iMove.x < 0.0) gl_Position = vec4(0.0, 0.0, 2.0, 1.0); }`,fragmentShader:`void main() { gl_FragColor = vec4(0.016, 0.010, 0.012, 1.0); }`}),sb=()=>new xh({uniforms:h3,vertexShader:`attribute vec3 color; attribute vec3 iTint; varying vec3 vC; varying vec3 vP; varying vec3 vN; void main() { vC = color * iTint; mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.0); vP = w.xyz; vN = normalize(mat3(m) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${g3}${_3} varying vec3 vC; varying vec3 vP; varying vec3 vN; void main() { gl_FragColor = vec4(lit(vC, vP, normalize(vN), 0.0), 1.0); }`}),cb={[j.COPPER]:[1,.3,.1],[j.SILVER]:[.66,.8,1],[j.GOLD]:[1,.66,.08],[j.GEM]:[.22,.8,1]},lb=new od;function ub(e){return e===j.DIRT?lb.copy(h3.uDirt.value):e===j.STONE?lb.copy(h3.uStone.value):e===j.HARD?lb.copy(h3.uHard.value):e===j.BASALT?lb.setRGB(.075,.055,.06):e===j.GLASS?lb.setRGB(.085,.045,.14):e===j.BLOCK?lb.setRGB(.27,.29,.36):e===j.ICE?lb.setRGB(.3,.52,.66):lb.copy(h3.uHard.value).lerp(h3.uStone.value,.25).multiplyScalar(.85)}var db=e=>Math.floor(E3(e+1.3)*4)*Math.PI/2,fb=e=>e>=j.DIRT&&e<=j.GLASS||e===j.ICE,pb=class{group=new Eu;mesh={};ink={};rubble;bits=[];taken=new Set;bursts=[];booms=[];was=new Uint8Array;seen=-1;nests=new Map;chests=new Map;m=new Cl;q=new el;up=new z(0,1,0);at=new z;size=new z;constructor(){for(let e of Object.keys(rb)){let t=i3(e);if(!t)continue;let n=t.clone(),r=rb[e];for(let[e,t]of[[`iMove`,4],[`iPush`,2],[`iTint`,3],[`iOre`,4]]){let i=new pm(new Float32Array(r*t),t);i.setUsage(nc),n.setAttribute(e,i)}let i=new xm(n,ab(),r),a=new xm(n,ob(),r);a.instanceMatrix=i.instanceMatrix,i.instanceMatrix.setUsage(nc);for(let e of[i,a])e.count=0,e.visible=!1,e.frustumCulled=!1,this.group.add(e);this.mesh[e]=i,this.ink[e]=a}let e=i3(`rubble`);if(!e)return;let t=e.clone();t.setAttribute(`iTint`,new pm(new Float32Array(nb*3),3)),this.rubble=new xm(t,sb(),nb),this.rubble.count=0,this.rubble.frustumCulled=!1,this.group.add(this.rubble)}setGame(e){this.bits=[],this.taken.clear(),this.bursts=[],this.booms=[],this.was=Uint8Array.from(e.rock),this.seen=e.version,this.nests.clear(),this.chests.clear()}event(e){let t=e.k;e.x!==void 0&&e.y!==void 0&&(t===`boom`?this.booms.push({x:e.x,y:e.y,r:e.r??2,age:0}):t===`rise`&&this.burst(`slab_break`,e.x,e.y,0,0,1.1,j.BLOCK,0))}burst(e,t,n,r,i,a,o,s,c=1){this.bursts.push({kind:e,x:t,y:n,px:r,py:i,force:a,rock:o,turn:s,size:c,age:0,seed:E3(t*3.1+n*17.7)*9}),this.bursts.length>220&&this.bursts.shift()}leave(e,t,n,r,i){if(this.taken.has(e))return;this.taken.add(e);let a=0,o=0;for(let[t,n]of[[1,0],[-1,0],[0,1],[0,-1]])M(i.rock[e+t+n*i.w])||(a+=t,o+=n);let s=E3(e+.5),c=Math.hypot(a,o);this.bits.push({x:t+(c?a/c*.24:(s-.5)*.5),y:n+(c?o/c*.24:(E3(e+4)-.5)*.5),turn:s*6.28,size:.75+E3(e+2)*.5,rock:r,age:0}),this.bits.length>nb&&this.bits.shift()}changes(e){let{w:t}=e;for(let n=e.lo;n<e.hi;n++){let r=this.was[n],i=e.rock[n];if(r===i||(this.was[n]=i,M(r)||!M(i)||!e.shows(n)))continue;let a=n%t,o=Math.floor(n/t),s=this.booms.find(e=>Math.hypot(e.x-a,e.y-o)<e.r+1.5),c=0,l=0;if(s){let e=Math.hypot(a-s.x,o-s.y)||1;c=(a-s.x)/e*3,l=(o-s.y)/e*3}else for(let[r,i]of[[1,0],[-1,0],[0,1],[0,-1]])M(e.rock[n+r+i*t])&&(c+=r*.7,l+=i*.7);let u=!M(e.rock[n+1])&&!M(e.rock[n-1]),d=s?1.9:1;r===j.WALL?this.burst(`wall_break`,a,o,c*.6,l*.6,d,r,u?0:Math.PI/2,.95):r===j.BLOCK?(this.burst(`block_break`,a,o,c*.6,l*.6,d,r,0),this.leave(n,a,o,r,e)):fb(r)&&(this.burst(`rock_break`,a,o,c,l,d,r,db(n)),s||E3(n+7)>.35)&&this.leave(n,a,o,r,e)}}send(e,t,n,r,i,a,o,s=o){this.m.compose(this.at.set(n,r,i),this.q.setFromAxisAngle(this.up,a),this.size.set(o,s,o)),e.setMatrixAt(t,this.m)}update(e,t,n,r,i,a){this.was.length!==e.n&&this.setGame(e),this.seen!==e.version&&(this.seen=e.version,this.changes(e));for(let t of e.nests)this.nests.set(t.id,t);for(let[t,n]of this.nests)e.nests.some(e=>e.id===t)||(this.nests.delete(t),e.shows(e.at(n.x,n.y))&&this.burst(n.kind===`goblin`?`den_break`:`eggs_break`,n.x,n.y,0,0,1.1,j.DIRT,.2,1.15));for(let t of e.chests)this.chests.set(t.id,t);for(let[t,n]of this.chests)e.chests.some(e=>e.id===t)||(this.chests.delete(t),!n.beer&&e.shows(e.at(n.x,n.y))&&this.burst(`chest_break`,n.x,n.y,0,0,.9,j.DIRT,E3(t)*.8-.4,1.15));for(let e of this.booms)e.age+=t;this.booms=this.booms.filter(e=>e.age<.3);for(let e of this.bursts)e.age+=t;this.bursts=this.bursts.filter(e=>e.age<tb);let o=i/2+2,s=a/2+3,c=(e,t)=>Math.abs(e-n)<o&&Math.abs(t-r)<s,l={};for(let e of Object.keys(this.mesh))l[e]=0;let u=(e,t,n,r,i,a,o,s,c,u,d,f,p)=>{let m=this.mesh[e];if(!m||l[e]>=rb[e])return;let h=l[e]++,g=m.geometry.attributes,_=cb[o];ub(o),this.send(m,h,t,r,n,i,a),g.iMove.setXYZW(h,s,c,u,d),g.iTint.setXYZ(h,lb.r,lb.g,lb.b);let v=Math.sin(i),y=Math.cos(i);g.iPush.setXY(h,f*y-p*v,f*v+p*y),g.iOre.setXYZW(h,_?.[0]??0,_?.[1]??0,_?.[2]??0,_?.42:-1)};for(let e of this.bursts)c(e.x,e.y)&&u(e.kind,e.x,e.y,0,e.turn,e.size,e.rock,e.age,1,e.seed,e.force,e.px,e.py);let d=Math.max(1,Math.floor(n-o)),f=Math.min(e.w-2,Math.ceil(n+o)),p=Math.max(1,Math.floor(r-s)),m=Math.min(e.h-2,Math.ceil(r+s));for(let t=p;t<=m;t++)for(let n=d;n<=f;n++){let r=t*e.w+n,i=Math.min(1,e.dmg[r]);i>.04&&fb(e.rock[r])&&u(`rock_break`,n,t,-.1+.22*Math.min(1,i*3),db(r),1,e.rock[r],-1,i,E3(n*3.1+t*17.7)*9,1,0,0)}for(let e of Object.keys(this.mesh)){let t=this.mesh[e],n=this.ink[e];if(t.count=n.count=l[e],t.visible=l[e]>0,n.visible=this.bursts.some(t=>t.kind===e),l[e]){t.instanceMatrix.needsUpdate=!0;for(let e of[`iMove`,`iPush`,`iTint`,`iOre`])t.geometry.attributes[e].needsUpdate=!0}}let h=this.rubble;if(!h)return;let g=0,_=h.geometry.attributes.iTint;for(let n of this.bits){n.age+=t;let r=e.rock[e.at(Math.round(n.x),Math.round(n.y))];if(!c(n.x,n.y)||!M(r)||r===j.PIT)continue;let i=Math.min(1,Math.max(0,n.age*3-.8));i&&(ub(n.rock),_.setXYZ(g,lb.r,lb.g,lb.b),this.send(h,g++,n.x,0,n.y,n.turn,n.size*i))}h.count=g,h.visible=g>0,g&&(h.instanceMatrix.needsUpdate=!0,_.needsUpdate=!0)}},mb=900,hb=420,gb=24,G=(e,t)=>e+Math.random()*(t-e),_b=class{group=new Eu;bits=[];puffs=[];rings=[];bm;bc;pm;pa;pb;pg;rm;rg;ra;rb;m=new Cl;q=new el;e=new ou;p=new z;s=new z;constructor(){let e=new lh(.5,0);e.computeVertexNormals(),this.bc=new pm(new Float32Array(mb*4),4),this.bc.setUsage(nc),e.setAttribute(`iC`,this.bc),this.bm=new xm(e,new xh({uniforms:h3,vertexShader:`attribute vec4 iC; varying vec4 vC; varying vec3 vP; varying vec3 vN; void main() { vC = iC; vec4 p = instanceMatrix * vec4(position, 1.0); vP = p.xyz; vN = normalize(mat3(instanceMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`${g3}${_3} varying vec4 vC; varying vec3 vP; varying vec3 vN; void main() { gl_FragColor = vec4(lit(vC.rgb, vP, normalize(vN), vC.a), 1.0); }`}),mb),this.bm.frustumCulled=!1,this.group.add(this.bm);let t=e=>{let t=new e_,n=new dh(1,1);t.index=n.index,t.setAttribute(`position`,n.attributes.position);let r=new pm(new Float32Array(e*4),4),i=new pm(new Float32Array(e*4),4);return r.setUsage(nc),i.setUsage(nc),t.setAttribute(`iA`,r),t.setAttribute(`iB`,i),[t,r,i]};[this.pg,this.pa,this.pb]=t(hb),this.pm=new lm(this.pg,new xh({uniforms:h3,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:`attribute vec4 iA; attribute vec4 iB; varying vec2 vU; varying vec4 vB; varying vec3 vP; void main() { vU = position.xy * 2.0; vB = iB; vP = iA.xyz; vec4 v = viewMatrix * vec4(iA.xyz, 1.0); v.xy += position.xy * iA.w; gl_Position = projectionMatrix * v; }`,fragmentShader:`${g3} varying vec2 vU; varying vec4 vB; varying vec3 vP; void main() { float d = length(vU); if (d > 1.0) discard; float n = noise(vU * 2.2 + vP.xz); float a = smoothstep(1.0, 0.25, d + n * 0.35); float hot = step(1.0, vB.a), k = a * (vB.a - hot); vec3 c = mix(vB.rgb * (0.35 + mineLight(vP.xz) * 0.9), vB.rgb, hot); gl_FragColor = vec4(c * k, k * (1.0 - hot)); }`})),this.pm.frustumCulled=!1,this.pm.renderOrder=6,this.group.add(this.pm),[this.rg,this.ra,this.rb]=t(gb),this.rm=new lm(this.rg,new xh({uniforms:h3,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,vertexShader:`attribute vec4 iA; attribute vec4 iB; varying vec2 vU; varying vec4 vB; void main() { vU = position.xy * 2.0; vB = iB; gl_Position = projectionMatrix * viewMatrix * vec4(iA.x + position.x * iA.w * 2.2, 0.82, iA.z + position.y * iA.w * 2.2, 1.0); }`,fragmentShader:`varying vec2 vU; varying vec4 vB; void main() { float d = length(vU) * 1.1; float a = smoothstep(vB.a, 0.0, abs(d - 0.95)); gl_FragColor = vec4(vB.rgb * a, 1.0); }`})),this.rm.frustumCulled=!1,this.rm.renderOrder=7,this.group.add(this.rm)}clear(){this.bits=[],this.puffs=[],this.rings=[]}bit(e,t,n,r,i={}){this.bits.length>=mb&&this.bits.shift(),this.bits.push({x:e,y:t,z:n,vx:G(-1.6,1.6),vy:G(1.6,4),vz:G(-1.6,1.6),t:0,life:G(.5,.9),size:G(.05,.13),glow:0,r:(r>>16)/255,g:(r>>8&255)/255,b:(r&255)/255,fall:12,floor:.03,spin:G(-9,9),...i})}puff(e,t,n,r,i,a,o={}){this.puffs.length>=hb&&this.puffs.shift(),this.puffs.push({x:e,y:t,z:n,vx:G(-.3,.3),vy:G(.3,.9),vz:G(-.3,.3),t:0,life:G(.6,1.2),from:.3,to:1.1,a:.5,hot:0,r,g:i,b:a,...o})}ring(e,t,n,r,i=.6,a=.16){this.rings.length>=gb&&this.rings.shift(),this.rings.push({x:e,z:t,t:0,life:i,r:n,red:r[0],green:r[1],blue:r[2],wide:a})}chips(e,t,n,r,i=.6){for(let a=0;a<r;a++)this.bit(e+G(-.35,.35),i+G(-.2,.3),t+G(-.35,.35),n)}dust(e,t,n=2){for(let r=0;r<n;r++)this.puff(e+G(-.3,.3),.5,t+G(-.3,.3),.55,.45,.36,{a:.3,to:1.3})}coins(e,t,n){for(let r=0;r<n;r++)this.bit(e+G(-.2,.2),.8,t+G(-.2,.2),0xffc93a,{vy:G(3.4,6),glow:.55,size:G(.09,.14),life:G(.7,1.1),fall:11})}splash(e,t,n){for(let r=0;r<n;r++)this.bit(e+G(-.4,.4),.5,t+G(-.4,.4),0x9ad8ee,{vy:G(2,5),size:G(.05,.1),glow:.12})}embers(e,t,n){for(let r=0;r<n;r++)this.bit(e+G(-.4,.4),.4,t+G(-.4,.4),0xff8a2a,{vy:G(1,3.4),fall:2,glow:2.6,size:G(.04,.09),life:G(.6,1.5)})}geyser(e,t,n){for(let r=0;r<7;r++){let i=G(0,6.28),a=G(.5,2.2);this.bit(e+G(-.2,.2),.6,t+G(-.2,.2),r%2?0xe6fbff:8377584,{vx:Math.cos(i)*a,vz:Math.sin(i)*a,vy:n*G(.8,1.15),fall:11,size:G(.1,.24),life:G(1,1.6),glow:.25})}for(let r=0;r<4;r++){let i=n*.32*(r+Math.random())/4;this.puff(e+G(-.12,.12),.4+i,t+G(-.12,.12),r%2?.62:.9,r%2?.92:1.05,1.12,{a:.72,from:.75,to:1.05+i*.35,vx:G(-.2,.2),vz:G(-.2,.2),vy:G(2,4),life:G(.22,.4)})}let r=G(0,6.28),i=G(.6,1.5);this.puff(e+Math.cos(r)*i,.35,t+Math.sin(r)*i,.8,1,1.1,{a:.4,from:.5,to:1.3,life:G(.4,.7)}),Math.random()<.3&&this.ring(e,t,G(1.4,2.6),[.5,1,1.2],.7,.12)}pour(e,t,n,r,i){let a=G(-.42,.42),o=e+(n?0:a),s=t+(r?0:a),c=G(.5,1.3);if(i)this.bit(o,.2,s,0xff7a1e,{vx:n*c,vz:r*c,vy:G(.1,.8),fall:5,glow:2.4,size:G(.08,.16),life:G(.5,.8)});else for(let e=0;e<2;e++)this.bit(o,.25,s,e?0xe6fbff:0x9ad8ee,{vx:n*c*1.4,vz:r*c*1.4,vy:G(.4,1.8),size:G(.06,.13),glow:.2,life:G(.4,.7)});Math.random()<.08&&this.puff(o+n*.4,0,s+r*.4,i?.3:.8,i?.25:.95,i?.24:1,{a:.28,to:1,vy:.7})}shot(e,t,n,r,i=!0){let a=Math.max(.5,Math.hypot(n-e,r-t)),o=(n-e)/a,s=(r-t)/a,c=e+o*.75,l=t+s*.75,u=Math.max(.07,a/24);i&&this.bit(c,1.9,l,1381146,{vx:(n-c)/u,vz:(r-l)/u,vy:-1.4/u,fall:0,size:.3,life:u,spin:0}),i&&this.bit(c,1.9,l,0xff9a3a,{vx:(n-c)/u*.94,vz:(r-l)/u*.94,vy:-1.4/u,fall:0,size:.13,life:u,glow:3});for(let e=0;e<3;e++)this.puff(c+o*e*.18,1.9,l+s*e*.18,3.2,1.9,.5,{hot:1,a:.95,from:.5-e*.1,to:.9,life:.14,vx:o*3,vz:s*3,vy:0});for(let e=0;e<7;e++)this.puff(c+o*G(0,.5),1.95,l+s*G(0,.5),.72,.68,.64,{a:.5,from:.3,to:G(1,1.7),life:G(.7,1.5),vx:o*G(.6,2.4),vz:s*G(.6,2.4),vy:G(.2,.8)});i&&(this.chips(n,r,9071189,6,.4),this.dust(n,r,2))}jet(e,t,n,r,i){for(let i=0;i<46;i++){let a=G(3,9),o=G(-.22,.22)*a;this.bit(e+n*1.2,1.1,t+r*1.2,i%3?8377584:0xe6fbff,{vx:n*a-r*o,vz:r*a+n*o,vy:G(0,2.4),fall:6,size:G(.08,.22),glow:.25,life:G(.5,1)})}for(let a=0;a<18;a++){let a=G(.5,i),o=G(-.3,.3)*a;this.puff(e+n*a-r*o,.7,t+r*a+n*o,.7,.98,1.12,{a:.6,from:.5,to:1.4,vx:n*3,vz:r*3,vy:.4,life:G(.3,.7)})}}steam(e,t,n=2){for(let r=0;r<n;r++)this.puff(e+G(-.4,.4),.7,t+G(-.4,.4),.9,.95,1,{a:.42,to:1.8,vy:G(.8,1.7),life:G(.9,1.7)})}flame(e,t,n){this.puff(e,.6,t,2.6,1,.22,{hot:1,a:.85,from:.8,to:n?2.4:1.7,life:.42,vy:1}),this.puff(e,.6,t,3.2,2.3,.9,{hot:1,a:.7,from:.5,to:1,life:.26}),this.embers(e,t,n?5:2),n&&this.puff(e,1,t,.16,.14,.13,{a:.4,to:2.2,life:1.6,vy:1.2})}boom(e,t,n){this.ring(e,t,n*2.1,[3.2,1.8,.7],.5,.3);for(let r=0;r<16;r++){let r=G(0,6.28),i=G(0,n*.8);this.puff(e+Math.cos(r)*i,.8,t+Math.sin(r)*i,3,G(.9,1.7),.3,{hot:1,a:.95,from:.9,to:G(1.8,3),life:G(.3,.6),vy:G(.6,2)})}for(let r=0;r<20;r++){let r=G(0,6.28),i=G(0,n);this.puff(e+Math.cos(r)*i,1,t+Math.sin(r)*i,.22,.18,.16,{a:.6,from:1,to:G(2.2,3.6),life:G(1.2,2.6),vy:G(.6,1.8),vx:Math.cos(r)*.9,vz:Math.sin(r)*.9})}for(let n=0;n<46;n++){let r=G(0,6.28),i=G(2,8);this.bit(e,.8,t,[8018492,6249062,9062954][n%3],{vx:Math.cos(r)*i,vz:Math.sin(r)*i,vy:G(3,9),size:G(.08,.26),life:G(.8,1.6)})}this.embers(e,t,22)}update(e,t){let n=this.bm,r=0;for(let i of this.bits){if(i.t+=e,i.t>=i.life)continue;if(i.vy-=i.fall*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.vy<0&&i.fall>5){let e=t(i.x,i.z)+.04;i.y<e&&i.y>e-.9&&(i.y=e,i.vy=Math.abs(i.vy)*.35,i.vx*=.6,i.vz*=.6)}let a=Math.min(1,(1-i.t/i.life)*3)*i.size;this.e.set(i.t*i.spin,i.t*i.spin*.7,0),this.q.setFromEuler(this.e),n.setMatrixAt(r,this.m.compose(this.p.set(i.x,i.y,i.z),this.q,this.s.set(a,a,a))),this.bc.setXYZW(r,i.r,i.g,i.b,i.glow),r++}this.bits=this.bits.filter(e=>e.t<e.life),n.count=r,n.visible=r>0,n.instanceMatrix.needsUpdate=!0,this.bc.needsUpdate=!0,r=0;for(let t of this.puffs){if(t.t+=e,t.t>=t.life)continue;t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e;let n=t.t/t.life,i=t.a*Math.min(1,n*8)*(1-n);this.pa.setXYZW(r,t.x,t.y,t.z,t.from+(t.to-t.from)*(1-(1-n)**2)),this.pb.setXYZW(r,t.r,t.g,t.b,t.hot?1.0001+i:i*.99),r++}this.puffs=this.puffs.filter(e=>e.t<e.life),this.pg.instanceCount=r,this.pm.visible=r>0,this.pa.needsUpdate=!0,this.pb.needsUpdate=!0,r=0;for(let t of this.rings){if(t.t+=e,t.t>=t.life)continue;let n=t.t/t.life,i=(1-n)**1.4;this.ra.setXYZW(r,t.x,0,t.z,t.r*(.15+.85*(1-(1-n)**3))),this.rb.setXYZW(r,t.red*i,t.green*i,t.blue*i,t.wide),r++}this.rings=this.rings.filter(e=>e.t<e.life),this.rg.instanceCount=r,this.rm.visible=r>0,this.ra.needsUpdate=!0,this.rb.needsUpdate=!0}},vb=class{mesh;n=0;g=new e_;a;b;max;constructor(e,t,n,r,i,a=!0){this.max=e;let o=new dh(2,2);this.g.index=o.index,this.g.setAttribute(`position`,o.attributes.position);let s=t=>{let n=new pm(new Float32Array(e*4),4);return n.setUsage(nc),this.g.setAttribute(t,n),n};this.a=s(`iA`),this.b=s(`iB`),this.mesh=new lm(this.g,new xh({uniforms:h3,transparent:!0,depthWrite:!1,depthTest:a,blending:n,vertexShader:`${g3} attribute vec4 iA; attribute vec4 iB; varying vec2 vU; varying vec4 vA; varying vec4 vB; void main() { vU = position.xy; vA = iA; vB = iB; ${r} }`,fragmentShader:`${g3} varying vec2 vU; varying vec4 vA; varying vec4 vB; void main() { ${i} }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=t}put(e,t,n,r,i=0,a=0,o=0,s=0){this.n>=this.max||(this.a.setXYZW(this.n,e,t,n,r),this.b.setXYZW(this.n,i,a,o,s),this.n++)}done(){this.g.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of[this.a,this.b])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0;this.n=0}},yb=260,bb=class{group=new Eu;shade=new vb(700,1,1,`gl_Position = projectionMatrix * viewMatrix * vec4(iA.x + position.x * iA.w, iA.y, iA.z + position.y * iA.w * iB.w, 1.0);`,`float d = length(vU); gl_FragColor = vec4(0.012, 0.010, 0.022, vB.x * smoothstep(1.0, 0.25, d));`);beam=new vb(360,3,2,`vec2 q = vec2(position.x * 0.62, position.y * 0.5 + 0.5) * iA.w; float s = sin(iA.y), c = cos(iA.y); gl_Position = projectionMatrix * viewMatrix * vec4(iA.x + q.y * c - q.x * s, 0.10, iA.z + q.y * s + q.x * c, 1.0);`,`float v = clamp(vU.y * 0.5 + 0.5, 0.0, 1.0), w = 0.10 + 0.82 * v, e = smoothstep(w, w * 0.35, abs(vU.x)); gl_FragColor = vec4(vB.rgb * e * pow(1.0 - v, 1.6) * smoothstep(0.0, 0.10, v), 1.0);`);halo=new vb(900,5,2,`vec4 v = viewMatrix * vec4(iA.xyz, 1.0); v.xy += position.xy * iA.w; v.z += 0.4; gl_Position = projectionMatrix * v;`,`float d = length(vU), k = max(0.0, 1.0 - d); gl_FragColor = vec4(vB.rgb * k * k * (1.0 + 0.10 * sin(uTime * 11.0 + vA.x * 7.0) + 0.07 * sin(uTime * 17.0 + vA.z * 5.0)), 1.0);`);motes;shaft;at={uMid:{value:new z},uSpan:{value:new Ec(1,1)}};constructor(){let e=new e_,t=new dh(1,1);e.index=t.index,e.setAttribute(`position`,t.attributes.position),e.instanceCount=yb;let n=new Float32Array(yb*4);for(let e=0;e<yb*4;e++)n[e]=E3(e*1.37+5);e.setAttribute(`iA`,new pm(n,4)),this.motes=new lm(e,new xh({uniforms:{...h3,...this.at},transparent:!0,depthWrite:!1,blending:2,vertexShader:`${g3} attribute vec4 iA; uniform vec3 uMid; uniform vec2 uSpan; varying vec2 vU; varying vec3 vC; void main() { vU = position.xy * 2.0; vec2 span = uSpan, f = iA.xy + vec2(uTime * 0.006 * (iA.z - 0.3), uTime * 0.004 * (iA.w - 0.7)); vec2 p = (fract(f - uMid.xz / span) - 0.5) * span + uMid.xz; vec3 w = vec3(p.x + sin(uTime * 0.5 + iA.z * 40.0) * 0.3, 0.35 + iA.w * 1.9 + 0.25 * sin(uTime * 0.4 + iA.x * 30.0), p.y); vec3 l = mineLight(p); float tw = 0.45 + 0.55 * sin(uTime * (0.7 + iA.z) + iA.w * 50.0); vC = l * tw * 0.5; vec4 v = viewMatrix * vec4(w, 1.0); v.xy += position.xy * (0.05 + 0.06 * iA.z); gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec2 vU; varying vec3 vC; void main() { float d = max(0.0, 1.0 - length(vU)); gl_FragColor = vec4(vC * d, 1.0); }`})),this.motes.frustumCulled=!1,this.motes.renderOrder=6;let r=new oh(.75,2.1,7,28,1,!0);r.translate(0,3.5,0),this.shaft=new lm(r,new xh({uniforms:h3,transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying vec3 vN; varying float vH; varying vec3 vP; void main() { vH = position.y / 7.0; vP = (modelMatrix * vec4(position, 1.0)).xyz; vN = normalize(normal); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fragmentShader:`uniform float uTime; uniform vec3 uEye; varying vec3 vN; varying float vH; varying vec3 vP; void main() { float f = pow(abs(dot(normalize(vN), normalize(uEye - vP))), 1.5), a = atan(vN.z, vN.x), ray = 0.72 + 0.28 * sin(a * 9.0 + uTime * 0.25) * sin(a * 5.0 - uTime * 0.17); gl_FragColor = vec4(vec3(0.60, 0.72, 0.85) * f * ray * smoothstep(0.0, 0.25, vH) * smoothstep(1.0, 0.35, vH) * 0.10, 1.0); }`})),this.shaft.renderOrder=6,this.group.add(this.shade.mesh,this.beam.mesh,this.halo.mesh,this.motes,this.shaft)}person(e,t,n,r,i,a){this.shade.put(e+.04,Math.max(.09,t+.05),n+.05,.3*r,.62,0,0,.8),a>0&&this.beam.put(e+Math.cos(i)*.12,i,n+Math.sin(i)*.12,2.1+a*.7,.62*a,.47*a,.26*a)}update(e,t,n,r,i){let a=(e,a)=>Math.abs(e-t)<r/2+2&&Math.abs(a-n)<i/2+3,o=Math.max(0,Math.floor(t-r/2-2)),s=Math.min(e.w-1,Math.ceil(t+r/2+2)),c=Math.max(0,Math.floor(n-i/2-3)),l=Math.min(e.h-1,Math.ceil(n+i/2+3));for(let t=c;t<=l;t++)for(let n=o;n<=s;n++){let r=t*e.w+n;if(!e.torch[r]||!M(e.rock[r]))continue;let i=[[1,0],[-1,0],[0,-1],[0,1]].find(([t,n])=>!M(e.rock[r+t+n*e.w]));this.halo.put(n+(i?i[0]*.33:0),.85,t+(i?i[1]*.33:.3),1.25,.34,.17,.055)}let u=e.lift;this.shade.put(u.x+.1,.09,u.y+.15,2.35,.7,0,0,.95);for(let e of[-.95,.95])this.halo.put(u.x+e,2.05,u.y+.95,1.1,.42,.28,.11);this.shaft.position.set(u.x,0,u.y);for(let t of e.chests)a(t.x,t.y)&&e.shows(e.at(t.x,t.y))&&(this.shade.put(t.x+.05,.09,t.y+.06,.55,.6,0,0,.75),t.beer&&this.halo.put(t.x,.5,t.y,1.7,.42,.28,.08));for(let t of e.nests)a(t.x,t.y)&&e.shows(e.at(t.x,t.y))&&(this.shade.put(t.x+.05,.09,t.y+.08,.95,.6,0,0,.9),t.kind===`goblin`&&this.halo.put(t.x+.8,.4,t.y+.6,1.3,.5,.2,.05));for(let t of e.drops)a(t.x,t.y)&&this.shade.put(t.x,.1,t.y,.25+.5*Math.max(0,1-t.t/1.5),.95,0,0,1);for(let t of e.signs)this.shade.put(t.x,.09,t.y+.1,.5,.45,0,0,.7);this.shade.done(),this.beam.done(),this.halo.done(),this.at.uMid.value.set(t,0,n),this.at.uSpan.value.set(r+4,i+6)}},xb=16,Sb=4,Cb=3,wb=Object.keys(x),Tb=wb.indexOf(`frost`)+1,Eb=200,e8=(e,t,n)=>{let r=new fm(new Uint8Array(e*t*4),e,t,wa);return r.magFilter=r.minFilter=n?oa:ra,r.wrapS=r.wrapT=ta,r},t8=`
uniform sampler2D uShape; uniform sampler2D uKind; uniform sampler2D uFlow;
// How much of a hole is at this point: 0 on firm ground, 1 in the hole. Steep in between.
const float PIT = 1.65;
float pitAt(vec2 p) {
  vec2 b = floor(p), f = p - b; ivec2 c = ivec2(b), top = ivec2(uMap) - 1;
  vec4 v = vec4(texelFetch(uKind, clamp(c, ivec2(0), top), 0).r, texelFetch(uKind, clamp(c + ivec2(1, 0), ivec2(0), top), 0).r, texelFetch(uKind, clamp(c + ivec2(0, 1), ivec2(0), top), 0).r, texelFetch(uKind, clamp(c + ivec2(1, 1), ivec2(0), top), 0).r) * 255.0;
  vec4 on = step(0.5, v) * step(v, vec4(1.5));
  return smoothstep(0.24, 0.46, dot(on, vec4((1.0 - f.x) * (1.0 - f.y), f.x * (1.0 - f.y), (1.0 - f.x) * f.y, f.x * f.y)));
}
// How far a square has been closed for good: 0 is alive, 1 is grey and still. Any of the four squares round this point will do, so it reaches right up to the plugs.
float shutAt(vec2 p) {
  ivec2 c = ivec2(floor(p)), top = ivec2(uMap) - 1;
  float v = max(max(texelFetch(uKind, clamp(c, ivec2(0), top), 0).b, texelFetch(uKind, clamp(c + ivec2(1, 0), ivec2(0), top), 0).b), max(texelFetch(uKind, clamp(c + ivec2(0, 1), ivec2(0), top), 0).b, texelFetch(uKind, clamp(c + ivec2(1, 1), ivec2(0), top), 0).b));
  return clamp((v * 255.0 - 128.0) / 127.0, 0.0, 1.0);
}
// White for a moment, then grey.
vec3 greyed(vec3 c, float s) { float g = dot(c, vec3(0.30, 0.55, 0.15)); return mix(c, vec3(0.92, 0.96, 1.04) * (0.055 + g / (1.0 + g) * 0.55), smoothstep(0.0, 0.5, s)) + vec3(1.0, 1.05, 1.15) * 4.0 * s * (1.0 - s) * 0.7; }
vec2 bend(vec2 p) { return p + (vec2(noise(p * 1.6), noise(p * 1.6 + 31.7)) - 0.5) * 0.36; }
`,n8=`${g3}${t8}
varying vec3 vP; varying vec2 vQ; varying vec2 vHint;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz;
  p.xz += (hash2(floor(p.xz * 8.0 + 0.5)) - 0.5) * 0.09;
  vQ = bend(p.xz);
  vec4 s = texture2D(uShape, (vQ + 0.5) / uMap);
  float up = smoothstep(0.37, 0.63, s.r); vHint = s.ba;
  float top = 0.62 + noise(p.xz * 0.55) * 0.12 + noise(p.xz * 2.1) * 0.07;
  float low = -s.g * 1.25 + noise(p.xz * 1.9) * 0.05 - pitAt(vQ) * (PIT + noise(p.xz * 1.3) * 0.25);
  p.y = mix(low, top, up);
  vP = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,r8=`${g3}${t8}
varying vec3 vP; varying vec2 vQ; varying vec2 vHint; uniform vec3 uTint; uniform vec3 uDirt; uniform vec3 uStone; uniform vec3 uHard; uniform vec3 uFloor;
// Little lumps: distance to scattered points.
float lumps(vec2 p, out float id) { vec2 i = floor(p), f = fract(p); float d = 9.0; id = 0.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)), h = hash2(i + o); float r = length(o + h - f) - 0.16 - 0.2 * h.x; if (r < d) { d = r; id = h.y; } } return d; }
// Chiselled plates of rock. xy: the way to the middle of the plate, z: how far the crack beside it is.
vec3 plates(vec2 p, out vec2 id) {
  vec2 i = floor(p), f = fract(p), to = vec2(0.0); float a = 9.0, b = 9.0; id = i;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)), d = o + hash2(i + o) * 0.84 + 0.08 - f; float r = dot(d, d); if (r < a) { b = a; a = r; to = d; id = i + o; } else if (r < b) b = r; }
  return vec3(to, sqrt(b) - sqrt(a));
}
vec3 rockColor(float k) {
  if (k < 2.5) return uDirt;
  if (k < 3.5) return uStone;
  if (k < 4.5) return uHard;
  if (k < 8.5) return mix(uHard, uStone, 0.25) * 0.85;
  if (k < 9.5) return vec3(0.075, 0.055, 0.060);
  if (k < 10.5) return vec3(0.085, 0.045, 0.14);
  if (k > 15.5) return vec3(0.26, 0.48, 0.62);
  return uHard * 0.35;
}
vec3 oreColor(float k) { if (k < 5.5) return vec3(1.0, 0.30, 0.10); if (k < 6.5) return vec3(0.66, 0.80, 1.0); if (k < 7.5) return vec3(1.0, 0.66, 0.08); return vec3(0.22, 0.80, 1.0); }
void main() {
  // Read again for every dot, so the foot of a wall is a smooth line and not a row of spikes.
  float vSoft = texture2D(uShape, (vQ + 0.5) / uMap).r, vS = smoothstep(0.37, 0.63, vSoft);
  vec3 n = normalize(cross(dFdx(vP), dFdy(vP))); if (n.y < 0.0) n = -n;
  float slope = 1.0 - smoothstep(0.55, 0.85, n.y), flatTop = 1.0 - slope;
  float raised = smoothstep(0.25, 0.55, vS);
  vec2 c = vQ - n.xz * 0.55 * slope * raised, q = vP.xz;
  float g1 = noise(q * 5.0 + vP.y * 3.0), g2 = noise(q * 1.3 + 7.0);
  vec2 who2; vec3 pl = plates(q * 1.02 + (vec2(noise(q * 2.3), noise(q * 2.3 + 31.0)) - 0.5) * 0.42, who2);
  // Some cracks are deep, others have nearly closed.
  float tone = hash1(who2 + 3.3), gap = pl.z, deep = smoothstep(0.30, 0.62, noise(q * 0.9 + 70.0));
  vec4 k = texture2D(uKind, (floor(c + 0.5) + 0.5) / uMap);
  // A plate is all of one kind, so earth and stone meet along a crack and not in a smear.
  if (k.r * 255.0 > 1.5 && k.r * 255.0 < 8.5) { vec4 o = texture2D(uKind, (floor(c + pl.xy * 0.8 + 0.5) + 0.5) / uMap); if (o.r * 255.0 > 1.5 && o.r * 255.0 < 8.5) { k.r = o.r; k.a = o.a; } }
  else if (k.r * 255.0 < 0.5) { vec4 o = texture2D(uKind, (floor(q + pl.xy * 0.95 + 0.5) + 0.5) / uMap); if (o.r * 255.0 < 0.5) k.g = o.g; }
  float id = floor(k.r * 255.0 + 0.5), cave = floor(k.g * 255.0 + 0.5), flag = floor(k.b * 255.0 + 0.5);
  bool rock = vS > 0.3 && id > 1.5; float sunk = rock ? 0.0 : pitAt(vQ); vec3 cliff = n; if (!rock) n = vec3(0.0, 1.0, 0.0);
  vec3 light = mineLight(q + n.xz * 0.42), from = lightFrom(q);
  vec3 col, m = n; float shine = 0.0, wetl = 0.0, hotl = 0.0, gloss = 0.0;
  float edge = smoothstep(0.17, 0.0, gap); vec2 out2 = -normalize(pl.xy + 1e-4);
  if (rock) {
    col = rockColor(id);
    float soft = id < 2.5 ? 1.0 : 0.0, tilt = mix(0.75, 0.42, soft);
    // Top: every plate leans its own way and has worn edges.
    m = normalize(mix(n, normalize(vec3((hash2(who2) - 0.5) * tilt + out2 * edge * (0.25 + 0.5 * deep), 1.0).xzy), flatTop));
    col *= mix(1.0, (0.80 + 0.40 * tone) * mix(mix(0.80, 0.38, deep), 1.0, smoothstep(0.0, 0.03 + 0.05 * deep, gap)), flatTop);
    col *= 0.86 + 0.20 * g1 + 0.12 * (g2 - 0.5);
    if (soft > 0.5) { float w; float d = lumps(q * 3.1 + 9.0, w); col *= mix(1.0, 0.8 + 0.55 * w, smoothstep(0.03, -0.03, d) * step(0.45, w) * 0.8); }
    // Side: beds of rock, one above the other.
    float bed = (vP.y + noise(q * 1.1) * 0.16) * 5.2; col *= mix(1.0, (0.80 + 0.42 * hash1(vec2(floor(bed), id))) * mix(0.72, 1.0, smoothstep(0.0, 0.16, fract(bed))), slope);
    if (id > 4.5 && id < 8.5) {
      // Ore: a dark bed with veins in it. The lumps on top are real shapes (things.ts).
      float v = abs(noise(q * 2.1 + vP.y * 1.5 + 60.0) - 0.5) + 0.35 * abs(noise(q * 5.3) - 0.5), vein = smoothstep(0.085, 0.035, v);
      vec3 ore = oreColor(id); if (id > 7.5) ore = mix(ore, vec3(1.0, 0.25, 0.75), step(0.5, noise(q * 1.2 + 90.0)));
      col = mix(col, ore * (0.42 + 0.3 * g1), vein); gloss = vein * 0.6; shine = vein * (id > 7.5 ? 0.35 : 0.06) * (1.0 - uDark * 0.8);
    }
    if (id > 9.5 && id < 10.5) shine += pow(g1, 8.0) * 0.5;
    if (id > 15.5 && id < 16.5) { float v = abs(noise(q * 1.7 + 12.0) - 0.5); col = mix(col, vec3(0.62, 0.84, 0.95), smoothstep(0.05, 0.0, v) * 0.7 + 0.25 * g1); gloss = 1.0; shine += 0.05; }
    // What the rock knows about the cave under it. Mostly it seeps out of the cracks between the plates.
    float hk = floor(k.a * 255.0 + 0.5), hs = vHint.x, patch1 = smoothstep(0.62 - hs * 0.42, 0.80 - hs * 0.42, g2 * 0.6 + g1 * 0.45), seep = smoothstep(0.10 + hs * 0.05, 0.015, gap) * flatTop;
    if (hs > 0.03 && (id < 4.5 || hk > 1.5)) {
      if (hk < 1.5) { col = mix(col, col * vec3(0.30, 0.55, 0.68), smoothstep(0.05, 0.5, hs)); gloss = max(gloss, hs * 0.9); wetl = seep * smoothstep(0.1, 0.6, hs) * (0.10 + 0.50 * smoothstep(0.35, 0.8, noise(q * 1.1 + vec2(uTime * 0.35, uTime * 0.15)))); }
      else if (hk < 2.5) { hotl = seep * smoothstep(0.05, 0.6, hs) * (0.75 + 0.35 * sin(uTime * 1.3 + q.x + q.y * 0.6)); col *= mix(vec3(1.0), vec3(0.75, 0.42, 0.38), hs); }
      else if (hk < 3.5) { float moss = smoothstep(0.35, 0.75, g1 * 0.5 + hs * 0.6 + tone * 0.2); col = mix(col, vec3(0.20, 0.30, 0.035) * (0.6 + g1 * 0.9), moss * 0.9); shine += moss * seep * 0.5; }
      else if (hk < 4.5) { vec2 h = hash2(floor(q)), f = fract(q) - 0.5; float a = (h.x - 0.5) * 2.0, l = abs(f.x * cos(a) + f.y * sin(a)), l2 = abs(abs(f.x * cos(a) + f.y * sin(a)) - 0.13); float s = max(smoothstep(0.035, 0.0, l), smoothstep(0.035, 0.0, l2)) * step(length(f), 0.34) * step(0.45, h.y); col = mix(col, vec3(0.85, 0.20, 0.08), s * smoothstep(0.1, 0.5, hs)); }
      else if (hk < 5.5) { vec2 h = hash2(floor(q * 0.7)), f = fract(q * 0.7) - h; float r = length(f), a = atan(f.y, f.x); float s = max(smoothstep(0.03, 0.0, abs(sin(a * 3.5)) * r), smoothstep(0.10, 0.0, abs(fract(r * 5.0) - 0.5) - 0.02) * 0.6) * smoothstep(0.75, 0.3, r); col = mix(col, vec3(0.62, 0.60, 0.70), s * hs * 0.8); }
      else if (hk < 6.5) { vec2 b = vec2(q.x * 1.6 + step(0.5, fract(q.y * 1.1)) * 0.5, q.y * 2.2), f = fract(b); float e = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)); vec3 br = vec3(0.17, 0.15, 0.30) * (0.7 + 0.6 * hash1(floor(b))) * smoothstep(0.02, 0.12, e); float bs = smoothstep(0.25, 0.6, hs); col = mix(col, br, bs); m = normalize(mix(m, vec3(0.0, 1.0, 0.0), bs * flatTop)); }
      else if (hk < 7.5) { float who; float d = lumps(q * 3.0, who); float tw = pow(max(0.0, sin(uTime * (1.5 + who * 2.0) + who * 60.0)), 14.0), spk = smoothstep(0.02, -0.05, d) * step(0.55, who); shine += hs * tw * spk * 2.0; col = mix(col, vec3(1.0, 0.62, 0.12), hs * spk); }
      else if (hk < 8.5) { float who; float d = lumps(q * 2.4 + 4.0, who); float e = smoothstep(0.02, -0.04, d) * step(0.45, who) * hs; col = mix(col, vec3(0.08, 0.62, 0.52), e); shine += e * 0.35; }
      else if (hk > 10.5 && hk < 11.5) { float who; float d = lumps(q * 2.2 + 8.0, who); float tw = pow(max(0.0, sin(uTime * (0.8 + who) + who * 50.0)), 6.0), e = smoothstep(0.03, -0.05, d) * step(0.5, who) * hs; col = mix(col, mix(vec3(0.30, 0.22, 0.75), vec3(0.75, 0.25, 0.70), step(0.75, who)), e); shine += e * (0.25 + 1.2 * tw); }
      else if (hk > 11.5 && hk < 12.5) { float rime = smoothstep(0.25, 0.8, hs * 0.8 + g1 * 0.45 - gap * 0.5); col = mix(col, vec3(0.50, 0.68, 0.78) * (0.7 + 0.5 * g1), rime * 0.85); gloss = max(gloss, rime * 0.8); shine += pow(noise(q * 13.0), 12.0) * rime * 1.5; }
      else if (hk > 9.5) { float beat = pow(0.5 + 0.5 * sin(uTime * 1.1), 3.0); hotl = seep * smoothstep(0.05, 0.6, hs) * (0.12 + 1.1 * beat); col = mix(col, col * vec3(1.3, 0.7, 0.6), hs * 0.6); }
    }
    // About to give way: cracks that glow and spread.
    if (vHint.y > 0.02) { float v = abs(noise(q * 3.1 + 77.0) - 0.5) + 0.4 * abs(noise(q * 8.0 + 5.0) - 0.5), wide = 0.015 + 0.10 * vHint.y; float c = max(smoothstep(wide, wide * 0.35, v), seep) * smoothstep(0.02, 0.2, vHint.y); col *= 1.0 - 0.75 * c; hotl += c * (0.35 + 0.65 * vHint.y) * (0.6 + 0.4 * sin(uTime * 14.0)); }
  } else {
    // Trodden floor: flat stones, worn smooth, with gravel along the walls.
    float w; float d = lumps(q * 4.2 + 3.0, w), grit = smoothstep(0.03, -0.03, d) * step(0.72 - vSoft * 0.7, w);
    col = uFloor * (0.84 + 0.26 * tone) * mix(0.72, 1.0, smoothstep(0.0, 0.05, gap)) * (0.84 + 0.22 * g1 + 0.12 * g2);
    m = normalize(n + vec3((hash2(who2) - 0.5) * 0.24 + out2 * edge * 0.22, 0.0).xzy);
    col = mix(col, mix(uStone, uFloor, w) * 1.15, grit * 0.7);
    if (cave > 0.5) {
      if (cave < 1.5) col = mix(col, vec3(0.07, 0.16, 0.18), 0.75); else if (cave < 2.5) col = vec3(0.10, 0.05, 0.045) * (0.7 + g1); else if (cave < 3.5) col = mix(col, vec3(0.20, 0.25, 0.06), 0.65);
      else if (cave < 4.5) col = mix(col, vec3(0.28, 0.20, 0.09), 0.6); else if (cave < 5.5) col = mix(col, vec3(0.17, 0.16, 0.19), 0.75); else if (cave < 6.5) { vec2 t = abs(fract(q) - 0.5); col = vec3(0.13, 0.115, 0.215) * (0.75 + 0.5 * hash1(floor(q))) * (1.0 - 0.6 * smoothstep(0.43, 0.49, max(t.x, t.y))); m = n; }
      else if (cave < 7.5) col = mix(col, vec3(0.42, 0.30, 0.12), 0.5); else if (cave < 8.5) col = mix(col, vec3(0.06, 0.20, 0.17), 0.85); else if (cave > 9.5 && cave < 10.5) col = mix(col, vec3(0.42, 0.26, 0.06), 0.6);
      else if (cave > 9.5 && cave < 11.5) { col = mix(col, vec3(0.17, 0.13, 0.36), 0.8); gloss = 0.5; } else if (cave > 11.5 && cave < 12.5) { col = mix(col, vec3(0.40, 0.56, 0.66) * (0.75 + 0.5 * g1), 0.85); gloss = 0.7; shine += pow(noise(q * 11.0), 14.0) * 0.9; } else if (cave > 12.5 && cave < 13.5) col = mix(col, vec3(0.34, 0.20, 0.07), 0.6);
    }
    if (sunk > 0.01) {
      // A hole: beds of broken rock down the side, loose stones at the bottom, and hardly any light down there.
      float down = clamp(-vP.y / PIT, 0.0, 1.0), wall = 1.0 - smoothstep(0.55, 0.9, cliff.y), bed = (vP.y + noise(q * 1.7) * 0.22) * 4.2;
      vec3 side = mix(uStone, uDirt, step(0.5, hash1(vec2(floor(bed), 3.0)))) * (0.85 + 0.5 * hash1(vec2(floor(bed), 9.0))) * mix(0.45, 1.0, smoothstep(0.0, 0.2, fract(bed))) * (0.8 + 0.4 * g1);
      float who; float d2 = lumps(q * 2.6 + 5.0, who); vec3 bottom = uStone * (0.16 + 0.34 * smoothstep(0.03, -0.05, d2) * step(0.35, who));
      col = mix(col, mix(bottom, side * 1.5, wall) * mix(1.0, 0.16, smoothstep(0.05, 0.95, down)), smoothstep(0.02, 0.22, sunk)); m = normalize(mix(m, cliff, wall * smoothstep(0.02, 0.22, sunk)));
      // The broken edge.
      col += uStone * 0.9 * smoothstep(0.0, 0.10, sunk) * smoothstep(0.34, 0.10, sunk);
    }
  }
  float ao = rock ? mix(0.5, 1.0, clamp(vP.y / 0.6, 0.0, 1.0)) : mix(1.0, 0.34, smoothstep(0.02, 0.42, vSoft));
  float side = max(dot(m, normalize(vec3(-0.45, 0.62, 0.52))), 0.0), rake = max(dot(m, from), 0.0);
  // Rock that nobody has lit stays cool and dim: the tunnels are where the eye should go.
  vec3 amb = mix(mix(vec3(0.25, 0.27, 0.36), vec3(0.235, 0.27, 0.38), rock ? flatTop : 0.0), vec3(0.012, 0.014, 0.026), uDark);
  vec3 lamp = light * ao * (rock ? mix(0.25 + 0.95 * rake, 0.10 + 1.25 * rake, flatTop) : 0.30 + 0.80 * rake);
  vec3 o = col * (amb * (0.30 + 1.05 * side * side) * ao + lamp) + col * shine * mix(0.6, 1.0, min(1.0, light.r * 2.0));
  // The lip along a tunnel catches the light.
  float lip = rock ? smoothstep(0.98, 0.66, vSoft) * flatTop : 0.0; o += (col + 0.03) * light * lip * 0.55;
  vec3 eye = normalize(uEye - vP); float spec = pow(max(dot(m, normalize(from + eye)), 0.0), 22.0), sky = pow(max(dot(m, normalize(normalize(vec3(-0.45, 0.62, -0.3)) + eye)), 0.0), 40.0);
  o += gloss * (light * spec * 1.3 + vec3(0.16, 0.34, 0.42) * sky * (1.0 - uDark * 0.9) * 0.35);
  o += vec3(0.08, 0.46, 0.60) * wetl * (0.55 + light.g) * (1.0 - uDark * 0.5) + mix(vec3(1.9, 0.38, 0.05), vec3(2.6, 1.0, 0.2), smoothstep(0.6, 1.0, hotl)) * hotl * 0.72;
  // Black, with a pale broken edge, so a hole is a hole from far away too.
  if (cave > 150.0 && !rock) o = o * 0.04 + vec3(0.003, 0.002, 0.006) + vec3(0.095, 0.085, 0.125) * smoothstep(0.20, 0.44, vSoft) * (0.6 + 0.6 * g1);
  // Keep-out ground after a shout: red stripes that fade.
  float no = flag > 127.5 ? 0.0 : flag / 100.0;
  if (no > 0.0) { float st = smoothstep(0.42, 0.5, abs(fract((vP.x + vP.z) * 0.9) - 0.5)); o = mix(o, vec3(0.55, 0.07, 0.05), st * no * (rock ? 0.55 : 0.3)); }
  if (!rock) { float s = shutAt(vQ); if (s > 0.0) o = greyed(o + col * ao * 0.55, s); }
  gl_FragColor = vec4(o, 1.0);
}`,i8=`
vec4 flowAt(vec2 p) {
  vec4 near = texture2D(uFlow, (p + 0.5) / uMap); if (near.r + near.g < 0.004) return vec4(0.0);
  vec2 b = floor(p), f = p - b; ivec2 c = ivec2(b), top = ivec2(uMap) - 1;
  vec4 A = texelFetch(uFlow, clamp(c, ivec2(0), top), 0), B = texelFetch(uFlow, clamp(c + ivec2(1, 0), ivec2(0), top), 0), C = texelFetch(uFlow, clamp(c + ivec2(0, 1), ivec2(0), top), 0), D = texelFetch(uFlow, clamp(c + ivec2(1, 1), ivec2(0), top), 0);
  vec4 on = 1.0 - step(0.998, vec4(A.b, B.b, C.b, D.b)), k = vec4((1.0 - f.x) * (1.0 - f.y), f.x * (1.0 - f.y), (1.0 - f.x) * f.y, f.x * f.y) * on;
  // Two open squares that only touch at a corner do not run into each other.
  if (on.x + on.w == 0.0) { if (k.y > k.z) k.z = 0.0; else k.y = 0.0; } else if (on.y + on.z == 0.0) { if (k.x > k.w) k.w = 0.0; else k.x = 0.0; }
  float sum = k.x + k.y + k.z + k.w; if (sum < 0.0001) return vec4(0.0);
  return (A * k.x + B * k.y + C * k.z + D * k.w) / sum;
}
`,a8=`${g3}${t8}${i8}
varying vec3 vP;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz;
  vec4 vF = flowAt(p.xz);
  float w = vF.r, l = vF.g, deep = texture2D(uShape, (p.xz + 0.5) / uMap).g;
  float h = max(w, l), s = shutAt(p.xz), uT = s > 0.0 ? 0.0 : uTime;
  p.y = -0.04 + h * 0.66 - (deep * 1.05 + pitAt(p.xz) * (PIT - 0.15)) * (1.0 - smoothstep(0.0, 0.55, h));
  if (w > l) p.y += sin(uT * 2.6 + p.x * 1.9 + p.z * 1.1) * 0.022 + sin(uT * 3.7 - p.x * 1.2 + p.z * 2.3) * 0.016; else p.y += sin(uT * 1.1 + p.x + p.z * 1.4) * 0.02;
  vP = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,o8=`${g3}${t8}${i8}
varying vec3 vP;
void main() {
  vec4 vF = flowAt(vP.xz);
  float w = vF.r, l = vF.g;
  if (max(w, l) < 0.045) discard;
  // In a closed cave time stands still.
  vec2 q = vP.xz; float s = shutAt(q), uT = s > 0.0 ? 0.0 : uTime;
  if (l > w) {
    float t = uT * 0.16, a = noise(q * 1.5 + vec2(t, -t * 0.7)), b = noise(q * 3.4 - vec2(t * 1.3, t) + a * 2.0);
    float crust = smoothstep(0.34, 0.72, a * 0.55 + b * 0.5 + (0.32 - min(l, 0.32)) * 0.9);
    vec3 hot = mix(vec3(1.5, 0.27, 0.03), vec3(2.3, 0.85, 0.12), smoothstep(0.45, 0.2, b));
    vec3 c = mix(hot, vec3(0.20, 0.035, 0.018), crust * 0.94);
    gl_FragColor = vec4(s > 0.0 ? greyed(c, s) : c, 1.0); return;
  }
  float t = uT * 0.4, a = noise(q * 1.3 + vec2(t, t * 0.4)), b = noise(q * 3.1 - vec2(t * 0.8, -t));
  vec3 light = mineLight(q);
  float web = abs(noise(q * 1.15 + vec2(t * 0.5, -t * 0.3) + a * 0.8) - 0.5), rip = smoothstep(0.10, 0.0, web) * smoothstep(0.30, 0.75, b), rim = 1.0 - smoothstep(0.05, 0.26, w);
  float deep = smoothstep(0.2, 1.0, vF.b * 3.0 + a * 0.25);
  vec3 c = mix(vec3(0.030, 0.285, 0.300), vec3(0.008, 0.085, 0.140), deep);
  c = c * (mix(0.62, 0.10, uDark) + light * 0.75) + vec3(0.10, 0.42, 0.42) * rip * (mix(0.22, 0.02, uDark) + light * 0.4) + vec3(0.42, 0.66, 0.66) * rim * (0.35 + 0.4 * b) * (mix(0.45, 0.05, uDark) + light * 0.7);
  // A few short glints that come and go.
  float g = noise(q * vec2(3.2, 7.5) + vec2(t * 1.2, t * 0.5)), glint = smoothstep(0.80, 0.90, g) * smoothstep(0.45, 0.8, noise(q * 0.8 - vec2(t * 0.6, 0.0)));
  c += (vec3(0.30, 0.52, 0.55) * mix(0.6, 0.05, uDark) + light * 1.1) * glint;
  if (s > 0.0) c = greyed(c + 0.10 + 0.25 * rip, s);
  gl_FragColor = vec4(c, mix(0.6, 0.93, smoothstep(0.05, 0.6, w)));
}`,s8=`varying vec3 vP; void main() { vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,c8=`${g3} uniform sampler2D uFlow; uniform float uLayer; varying vec3 vP;
void main() {
  float g = texture2D(uFlow, (vP.xz + 0.5) / uMap).a; if (g < 0.02) discard;
  vec2 q = vP.xz * 0.9 + uLayer * 3.0; float t = uTime * 0.22;
  float n = noise(q + vec2(t, -t)) * 0.6 + noise(q * 2.3 - vec2(t * 1.4, t * 0.6)) * 0.4;
  float a = smoothstep(0.0, 0.55, g) * smoothstep(0.32, 0.86, n + g * 0.08) * 0.5;
  gl_FragColor = vec4(mix(vec3(0.16, 0.26, 0.05), vec3(0.55, 0.72, 0.14), smoothstep(0.35, 0.75, n)) * mix(0.62, 0.25, uDark), a);
}`,l8=class{group=new Eu;rock;flow;wetTiles=[];gas=[];shape;kind;wet;w=0;h=0;level;grey;solid;cover;hint;hintBy;constructor(){this.rock=new xh({uniforms:h3,vertexShader:n8,fragmentShader:r8}),this.flow=new xh({uniforms:h3,vertexShader:a8,fragmentShader:o8,transparent:!0,depthWrite:!1})}patch(e){let t=xb*e,n=new Float32Array((t+1)**2*3),r=[];for(let r=0;r<=t;r++)for(let i=0;i<=t;i++){let a=(r*(t+1)+i)*3;n[a]=i/e,n[a+1]=0,n[a+2]=r/e}for(let e=0;e<t;e++)for(let n=0;n<t;n++){let i=e*(t+1)+n,a=i+1,o=i+t+1,s=o+1;n+e&1?r.push(i,o,a,a,o,s):r.push(i,o,s,i,s,a)}let i=new op;return i.setAttribute(`position`,new gf(n,3)),i.setIndex(r),i.boundingSphere=new Cf(new z(xb/2,.4,xb/2),xb*.74),i.boundingBox=new Cd(new z(0,-1.4,0),new z(xb,1.6,xb)),i}setGame(e){this.group.clear(),this.wetTiles=[],this.gas=[],this.read(e),this.last=null,this.w=e.w,this.h=e.h,this.level=new Float32Array(e.n*3),this.grey=new Float32Array(e.n);for(let e of[this.shape,this.kind,this.wet])e?.dispose();this.shape=e8(e.w,e.h,!0),this.kind=e8(e.w,e.h,!1),this.wet=e8(e.w,e.h,!0),h3.uShape.value=this.shape,h3.uKind.value=this.kind,h3.uFlow.value=this.wet,h3.uMap.value.set(e.w,e.h);{let t=this.shape.image.data,n=this.kind.image.data,r=this.wet.image.data;for(let i=0;i<e.n;i++)t[i*4]=255,n[i*4]=j.EDGE,r[i*4+2]=255}let t=this.patch(Sb),n=this.patch(Cb);for(let r=-16;r<e.h+xb;r+=xb)for(let i=-16;i<e.w+xb;i+=xb){let a=new lm(t,this.rock);if(a.position.set(i-.5,0,r-.5),this.group.add(a),i<0||r<0||i>=e.w||r>=e.h)continue;let o=new lm(n,this.flow);o.position.copy(a.position),o.renderOrder=2,o.visible=!1,this.group.add(o),this.wetTiles.push({mesh:o,x:i,y:r})}for(let t=0;t<3;t++){let n=new lm(new dh(e.w,e.h).rotateX(-Math.PI/2),new xh({uniforms:{...h3,uLayer:{value:t}},vertexShader:s8,fragmentShader:c8,transparent:!0,depthWrite:!1}));n.position.set(e.w/2-.5,.3+t*.2,e.h/2-.5),n.renderOrder=4,n.visible=!1,this.group.add(n),this.gas.push(n)}}read(e){let{n:t}=e;this.solid=new Float32Array(t).fill(-1),this.cover=new Uint8Array(t).fill(j.DIRT),this.hint=new Uint8Array(t),this.hintBy=new Int16Array(t).fill(-1);for(let t of e.caves)this.tell(e,t);this.told=e.caves.length}told=0;tell(e,t){let{w:n}=e,r=new Set(t.cells),i=t.cells.map(e=>e%n),a=t.cells.map(e=>Math.floor(e/n));for(let o=Math.max(1,Math.min(...a)-4);o<Math.min(e.h-1,Math.max(...a)+5);o++)for(let e=Math.max(1,Math.min(...i)-4);e<Math.min(n-1,Math.max(...i)+5);e++){let i=o*n+e,a=9;if(r.has(i))a=.6;else for(let r of t.cells)a=Math.min(a,Math.hypot(r%n-e,Math.floor(r/n)-o));let s=Math.round(255*Math.max(0,Math.min(1,1.25-a*.36)));s>this.hint[i]&&(this.hint[i]=s,this.hintBy[i]=t.id)}let o=e.rimOf(t).filter(t=>e.rock[t]>=2&&e.rock[t]<=4);for(let r of t.cells){let t=99;for(let i of o){let a=Math.hypot(i%n-r%n,Math.floor(i/n)-Math.floor(r/n));a<t&&(t=a,this.cover[r]=e.rock[i])}}}last=null;update(e,t,n=null){let r=e6(e,this.last?n:null,2),i=this.last;this.last=r;for(let t=e.caves[this.told];t;){this.told++,this.tell(e,t);break}let{n:a,w:o}=e,s=e.setup.dark,c=this.shape.image.data,l=this.kind.image.data,u=this.solid,d=new Map;for(let t of e.cracks)for(let e of t.cells)d.set(e,1-t.t/t.life);let f=e.caves.map(t=>t.sealed||!(t.seen||s||e.knows(t))||t.kind===`empty`&&e.knows(t)?0:wb.indexOf(e.knows(t)?t.kind:b[e.feel(t)].look)+1);for(let n=r.y0;n<=r.y1;n++)for(let a=n*o+r.x0,s=n*o+r.x1;a<=s;a++){let n=e.rock[a],r=n===j.SOLID,o=e.hollow(a)&&(M(n)||n===j.GEM),s=!o&&M(n)&&!e.shows(a),p=o||r||(M(n)||n===j.WALL||n===j.BLOCK||n===j.GATE||n===j.HOME)&&!s,m=a*4,h=p?0:255-Math.min(1,e.dmg[a])*92,g=u[a];u[a]=g<0||e.cave[a]<0||h>=g?h:Math.max(h,g-t*420),c[m]=u[a];let _=e.cave[a],v=_>=0?wb.indexOf(e.caves[_].kind)+1:0;c[m+1]=o||v===1||v===2?150:0,l[m]=o?j.FLOOR:s?this.cover[a]:r||n===j.WALL||n===j.BLOCK||n===j.GATE||n===j.HOME?0:n,l[m+1]=o?Eb:s?0:e.cold[a]>0&&v!==Tb?Tb:v;let y=Math.max(e.noDig[a],e.doubt[a])-e.time;r&&(this.grey[a]=i?Math.min(1,this.grey[a]+t*1.1):1),l[m+2]=r?128+Math.round(this.grey[a]*127):y>0?Math.min(100,y*25):0;{let e=this.hintBy[a],t=e<0?0:f[e];l[m+3]=t,c[m+2]=t?this.hint[a]:0}c[m+3]=Math.round((d.get(a)??0)*200+(d.has(a)?55:0))}this.shape.needsUpdate=!0,this.kind.needsUpdate=!0;let p=this.level,m=this.wet.image.data,h=1-Math.exp(-t*9),g=!1,_=new Uint8Array(Math.ceil(this.w/xb)*Math.ceil(this.h/xb)),v=Math.ceil(this.w/xb);for(let t=r.y0;t<=r.y1;t++)for(let n=t*o+r.x0,a=t*o+r.x1;n<=a;n++){let r=e.shows(n),a=n-t*o,s=i&&t>=i.y0&&t<=i.y1&&a>=i.x0&&a<=i.x1?h:1,c=e.rock[n]===j.SOLID?e.still[n]:0;p[n*3]+=((c>0?c:r?e.water[n]:0)-p[n*3])*s,p[n*3+1]+=((c<0?-c:r?e.lava[n]:0)-p[n*3+1])*s,p[n*3+2]+=((r?e.gas[n]:0)-p[n*3+2])*s}for(let t=r.y0;t<=r.y1;t++)for(let n=t*o+r.x0,i=t*o+r.x1;n<=i;n++){let t=p[n*3],r=p[n*3+1],i=p[n*3+2],s=!M(e.rock[n])&&e.rock[n]!==j.SOLID;if(s){t=r=i=0;let s=0;for(let t of[1,-1,o,-o]){let r=n+t;r<0||r>=a||!M(e.rock[r])||p[r*3+2]>.03&&(i+=p[r*3+2],s++)}s&&(i/=s)}if(e.rock[n]===j.PIT){let i=Math.max(1,e.pit[n]),a=e=>e<.04?0:.07+Math.min(1,e/i)*.45+Math.max(0,e-i);t=a(t),r=a(r)}let c=n*4;if(m[c]=Math.min(255,Math.min(1,t<1?t*1.15:1)*255),m[c+1]=Math.min(255,Math.min(1,r*1.1)*255),m[c+2]=s?255:Math.min(254,Math.max(t,r)/8*255),m[c+3]=Math.min(255,i*130),m[c]>4||m[c+1]>4){let e=n%o,t=Math.floor(n/o);for(let n=Math.floor((t-1)/xb);n<=Math.floor((t+1)/xb);n++)for(let t=Math.floor((e-1)/xb);t<=Math.floor((e+1)/xb);t++)t>=0&&n>=0&&t<v&&n*v+t<_.length&&(_[n*v+t]=1)}m[c+3]>3&&(g=!0)}this.wet.needsUpdate=!0;for(let e of this.wetTiles)e.mesh.visible=!!_[Math.floor(e.y/xb)*v+Math.floor(e.x/xb)];for(let e of this.gas)e.visible=g}},u8=[.98,.62,.34],d8=[.95,.78,.56],f8=[1.35,.36,.07],p8=[2.4,1.3,.45],m8=[.42,.32,.17],h8={lake:[.05,.2,.32],gas:[.2,.3,.05],mushrooms:[.1,.5,.46],crypt:[.26,.18,.55],spiders:[.16,.2,.14],vault:[.5,.36,.12],hoard:[.55,.36,.1],lost:[.4,.26,.12],goblins:[.2,.11,.04],crystal:[.3,.24,.62],frost:[.16,.36,.5],lair:[.5,.3,.1]},g8=class{a=new Float32Array;show=new Float32Array;thru=new Float32Array;tex=null;t=0;setGame(e){this.a=new Float32Array(e.n*3),this.show=new Float32Array(e.n*3),this.thru=new Float32Array(e.n),this.t=0,this.last=null,this.tex?.dispose();let t=this.tex=new fm(new Uint8Array(e.n*4),e.w,e.h,wa);t.magFilter=t.minFilter=oa,h3.uLight.value=t,this.update(e,1)}put(e,t,n){let r=this.a,i=e*3;t[0]*n>r[i]&&(r[i]=t[0]*n),t[1]*n>r[i+1]&&(r[i+1]=t[1]*n),t[2]*n>r[i+2]&&(r[i+2]=t[2]*n)}last=null;update(e,t,n=null){this.t-=t;let r=this.last;if(this.t>0&&t6(r,e6(e,n)))return;this.t=.08;let i=this.last=e6(e,n,14),{w:a}=e,s=this.a,c=e.setup.dark,l=this.thru;s.fill(0);for(let t=i.y0;t<=i.y1;t++)for(let n=t*a+i.x0,r=t*a+i.x1;n<=r;n++){let t=e.rock[n],r=M(t);if(l[n]=r?.77:t===j.HOME?.9:.5,r&&!e.shows(n)){l[n]=.5;continue}e.torch[n]&&this.put(n,u8,e.water[n]>.5?0:.98),e.lava[n]>.03&&this.put(n,f8,Math.min(1,.35+e.lava[n])),e.fire[n]>0&&this.put(n,p8,1),e.burn[n]>0&&this.put(n,p8,.7),e.gas[n]>.1&&this.put(n,h8.gas,Math.min(1,e.gas[n])),t===j.GEM&&!c&&!e.hollow(n)&&this.put(n,[.1,.22,.34],1);let i=e.cave[n];if(i>=0&&r){let t=e.caves[i].kind,r=h8[t];r&&!(t===`lake`&&e.water[n]<.05)&&t!==`gas`&&this.put(n,r,1)}}if(this.put(e.at(e.hx,e.hy),d8,1.12),e.bell&&this.put(e.at(e.hx,e.hy+1),[1.5,.9,.3],.75+.4*Math.sin(e.time*7)),!c)for(let t of e.caves)t.told&&!t.open&&!t.sealed&&this.put(e.at(t.x,t.y),t.kind===`lake`||t.kind===`frost`?[.12,.34,.46]:t.kind===`gas`?[.26,.34,.08]:t.kind===`crystal`?[.34,.24,.6]:[.62,.4,.18],1);for(let t of e.chests)t.beer&&e.shows(e.at(t.x,t.y))&&this.put(e.at(t.x,t.y),d8,.9);for(let t of e.nests)e.shows(e.at(t.x,t.y))&&this.put(e.at(t.x,t.y),t.kind===`goblin`?[1.15,.5,.14]:[.3,.36,.22],1);for(let t of e.miners)this.put(e.cell(t),m8,t.wet>.5?.4:t.hat===`lamp`?2.1:1);for(let t of e.guards)this.put(e.cell(t),m8,1.15);for(let t of e.flying)this.put(e.cell(t.u),m8,1.1);for(let t of e.forts)this.put(e.at(t.x,t.y),u8,.95),t.gun&&t.gap>o.gap-.12&&this.put(e.at(t.x,t.y),p8,1.2);for(let t of e.foes)t.kind===`kobold`&&e.shows(e.cell(t))&&this.put(e.cell(t),m8,1);for(let t of e.bombs)this.put(e.at(t.x,t.y),p8,.3+.3*Math.sin(e.time*20)**2);let u=(e,t,n)=>{let r=e*3,i=t*3,a=n*l[e];s[i]*a>s[r]&&(s[r]=s[i]*a),s[i+1]*a>s[r+1]&&(s[r+1]=s[i+1]*a),s[i+2]*a>s[r+2]&&(s[r+2]=s[i+2]*a)};for(let e=0;e<2;e++){for(let e=i.y0+1;e<i.y1;e++)for(let t=e*a+i.x0+1,n=e*a+i.x1;t<n;t++)u(t,t-1,1),u(t,t-a,1),u(t,t-a-1,.93),u(t,t-a+1,.93);for(let e=i.y1-1;e>i.y0;e--)for(let t=e*a+i.x1-1,n=e*a+i.x0;t>n;t--)u(t,t+1,1),u(t,t+a,1),u(t,t+a+1,.93),u(t,t+a-1,.93)}let d=this.show,f=this.tex.image.data;for(let e=i.y0;e<=i.y1;e++)for(let t=i.x0;t<=i.x1;t++){let n=r&&e>=r.y0&&e<=r.y1&&t>=r.x0&&t<=r.x1?.38:1;for(let r=(e*a+t)*3,i=r+2;r<=i;r++)d[r]+=(s[r]-d[r])*n}for(let e=i.y0;e<=i.y1;e++)for(let t=e*a+i.x0,n=e*a+i.x1;t<=n;t++)f[t*4]=Math.min(255,Math.sqrt(d[t*3]/2.6)*255),f[t*4+1]=Math.min(255,Math.sqrt(d[t*3+1]/2.6)*255),f[t*4+2]=Math.min(255,Math.sqrt(d[t*3+2]/2.6)*255),f[t*4+3]=255;this.tex.needsUpdate=!0}},_8=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,v8=`varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float first;
void main() {
  vec3 a = texture2D(tex, vUv).rgb * 4.0;
  a += texture2D(tex, vUv + px * vec2(-1.0, -1.0)).rgb + texture2D(tex, vUv + px * vec2(1.0, -1.0)).rgb + texture2D(tex, vUv + px * vec2(-1.0, 1.0)).rgb + texture2D(tex, vUv + px).rgb;
  a /= 8.0;
  gl_FragColor = vec4(min(a, vec3(24.0)), 1.0);
}`,y8=`varying vec2 vUv; uniform sampler2D tex;
void main() { vec3 c = texture2D(tex, vUv).rgb; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(1.0, 2.2, l), 1.0); }`,b8=`varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float gain;
void main() {
  vec3 a = texture2D(tex, vUv + px * vec2(-1.0, 0.0)).rgb + texture2D(tex, vUv + px * vec2(1.0, 0.0)).rgb + texture2D(tex, vUv + px * vec2(0.0, 1.0)).rgb + texture2D(tex, vUv + px * vec2(0.0, -1.0)).rgb;
  a = a * 2.0 + texture2D(tex, vUv + px * vec2(-0.5, 0.5)).rgb + texture2D(tex, vUv + px * vec2(0.5, 0.5)).rgb + texture2D(tex, vUv + px * vec2(0.5, -0.5)).rgb + texture2D(tex, vUv + px * vec2(-0.5, -0.5)).rgb;
  gl_FragColor = vec4(a / 12.0 * gain, 1.0);
}`,x8=`varying vec2 vUv; uniform sampler2D tex; uniform sampler2D glow; uniform sampler2D soft; uniform float lens; uniform float uFlash; uniform vec3 tint;
vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main() {
  vec3 c = texture2D(tex, vUv).rgb;
  c = mix(c, texture2D(soft, vUv).rgb, smoothstep(0.3, 0.62, abs(vUv.y - 0.48)) * lens);
  c += texture2D(glow, vUv).rgb * 0.55;
  c = mix(c, c * vec3(0.9, 0.3, 0.26) + vec3(0.42, 0.03, 0.01), uFlash * smoothstep(0.46, 0.78, length(vUv - 0.5)));
  vec2 v = vUv - 0.5; c *= 1.0 - dot(v, v) * 0.85;
  c = aces(c * tint);
  float l = dot(c, vec3(0.3, 0.59, 0.11));
  // Cool shade, warm light.
  c = mix(vec3(l), c, 1.16); c += vec3(-0.004, 0.004, 0.016) * (1.0 - smoothstep(0.0, 0.35, l)) + vec3(0.012, 0.004, -0.010) * smoothstep(0.45, 0.95, l);
  c = pow(max(c, 0.0), vec3(1.0 / 2.2));
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  gl_FragColor = vec4(c, 1.0);
}`,S8=class{main;chain=[];half;pick;cam=new Eg(-1,1,1,-1,0,1);quad=new lm(new dh(2,2));scene=new cd;down;up;pickM;final;bloom=!0;r;constructor(e,t){this.r=e;let n=(e=0)=>new bl(4,4,{type:ga,samples:e,depthBuffer:e>=0&&e!==-1});this.main=n(t),this.half=n(),this.pick=n();for(let e=0;e<5;e++)this.chain.push(n());let r=(e,t,n=0)=>new xh({vertexShader:_8,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,blending:n});this.down=r(v8,{tex:{value:null},px:{value:new Ec},first:{value:0}}),this.pickM=r(y8,{tex:{value:null}}),this.up=r(b8,{tex:{value:null},px:{value:new Ec},gain:{value:1}},2),this.final=r(x8,{tex:{value:null},glow:{value:null},soft:{value:null},lens:{value:0},uFlash:{value:0},tint:{value:new z(1,1,1)}}),this.quad.frustumCulled=!1,this.scene.add(this.quad)}size(e,t){this.main.setSize(e,t);let n=Math.max(2,e>>1),r=Math.max(2,t>>1);this.half.setSize(n,r),this.pick.setSize(n,r);for(let e of this.chain)n=Math.max(2,n>>1),r=Math.max(2,r>>1),e.setSize(n,r)}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}shrink(e,t){this.down.uniforms.tex.value=e.texture,this.down.uniforms.px.value.set(1/e.width,1/e.height),this.pass(this.down,t)}render(e,t){let n=this.r;n.setRenderTarget(this.main),n.clear(),n.render(e,t);let r=n.autoClear;this.shrink(this.main,this.half),n.autoClear=!1,this.pickM.uniforms.tex.value=this.half.texture,this.pass(this.pickM,this.pick);let i=this.pick,a=this.bloom?this.chain.length:2;for(let e=0;e<a;e++)this.shrink(i,this.chain[e]),i=this.chain[e];for(let e=a-2;e>=-1;e--){let t=e<0?this.pick:this.chain[e];this.up.uniforms.tex.value=i.texture,this.up.uniforms.px.value.set(1/i.width,1/i.height),this.up.uniforms.gain.value=.85,this.pass(this.up,t),i=t}this.shrink(this.half,this.chain[0]);let o=this.final.uniforms;o.tex.value=this.main.texture,o.glow.value=this.pick.texture,o.soft.value=this.chain[0].texture,this.pass(this.final,null),n.autoClear=r}},C8=9067056,w8=7029797,T8=9275542,E8=5989492,ex=0xf0b429,tx={torch:()=>new v3().add(U(.035,.025,5),w8,0,.42,0,1,.42,1,.28).on(0,0,3.2).add(W(0),0xffa63a,0,.7,.08,.075,.12,.075).add(W(0),0xffe08a,0,.67,.08,.045,.07,.045).build(),brace:()=>{let e=new v3;e.box(7174024,0,1,0,.94,.12,.94).box(8753572,0,1.05,0,.74,.06,.74,0,Math.PI/4).box(7174024,0,1.06,0,.6,.06,.6,0,Math.PI/4).add(U(.12,.14,8),0xa5b1c4,0,1.1,0,1,.07,1);for(let t of[-.36,.36])for(let n of[-.36,.36])e.add(W(0),0xc8d2e2,t,1.07,n,.055,.04,.055);return e.build()},gem:()=>{let e=new v3().on(0,0,.38);for(let[t,n,r,i,a,o]of[[0,0,.62,.1,0,4905215],[.22,.12,.42,.4,-.5,8054015],[-.2,.16,.36,.3,.5,0xff5ac8],[.05,-.24,.44,-.5,.1,0x9a7bff]])e.add(U(.02,.1,5),o,t,.86+r*.4,n,1,r,1,i,0,a);return e.build()},nugget:()=>{let e=new v3;for(let[t,n,r,i]of[[0,-.2,.14,.23],[1,.22,-.12,.2],[2,.16,.27,.13],[3,-.16,-.26,.15],[4,.36,.1,.09]])e.on(0,1).add(W(0),0xffffff,n,.9,r,i*1.1,i*.95,i,t*1.3,t*2.1,t*.7,.12);return e.build()},keg:()=>new v3().on(0,0,.12).add(U(.27,.27,12),0xb8763a,0,.28,0,1,.62,1,0,0,Math.PI/2).add(U(.31,.31,12),0xc98544,0,.28,0,1,.3,1,0,0,Math.PI/2).add(U(.3,.3,12),ex,.2,.28,0,1,.06,1,0,0,Math.PI/2).add(U(.3,.3,12),ex,-.2,.28,0,1,.06,1,0,0,Math.PI/2).on(0,0,.9).add(new uh(1),0xffe28a,0,.6,0,.09,.09,.09).build(),wall:()=>{let e=new v3;for(let t=0;t<5;t++)e.box(t%2?C8:0x9a6838,-.4+t*.2,.5,0,.19,1.06+t%3*.08,.3,0,0,0,.05);e.box(w8,0,.3,.18,1.04,.13,.07).box(w8,0,.8,.18,1.04,.13,.07).box(w8,0,.3,-.18,1.04,.13,.07).box(w8,0,.8,-.18,1.04,.13,.07);for(let t of[-.4,0,.4])e.add(W(0),E8,t,.8,.23,.035).add(W(0),E8,t,.35,.23,.035);return e.build()},block:()=>{let e=new v3;for(let t=0;t<4;t++)for(let n=0;n<2;n++)e.box(t%2===n?T8:8025477,-.26+n*.52+(t%2?.05:-.05),.15+t*.28,0,.5,.26,.96,0,0,0,.05);return e.box(E8,0,.6,0,1.06,.1,1.02).build()},chest:()=>new v3().box(8079908,0,.17,0,.62,.3,.42).add(U(.21,.21,8),9262889,0,.32,0,1,.62,1,0,0,Math.PI/2).box(ex,.24,.24,0,.06,.44,.46).box(ex,-.24,.24,0,.06,.44,.46).on(0,0,.5).box(0xffd04a,0,.3,.22,.12,.13,.05).build(),den:()=>{let e=new v3().add(b3(7),8018488,0,.5,0,.62,1.05,.62,0,0,0,.08).add(b3(7),9851182,0,.78,0,.36,.6,.36).box(1708048,0,.24,.5,.28,.44,.1,-.3);for(let t=0;t<6;t++)e.add(b3(4),0xe6dcc0,Math.cos(t)*.68,.2,Math.sin(t)*.68,.05,.42,.05,Math.sin(t)*.4,0,-Math.cos(t)*.4);return e.add(W(0),0xe6dcc0,0,1.12,0,.13,.12,.13).on(0,0,3).add(W(0),0xff8a2a,.7,.12,.5,.13,.2,.13).build()},eggs:()=>{let e=new v3;for(let t=0;t<6;t++)e.add(W(1),t%2?0xe9e6ee:0xd3cddd,Math.cos(t*1.1)*.33*!!t,.22+(t?0:.2),Math.sin(t*1.1)*.33*!!t,.22,.29,.22);for(let t=0;t<7;t++)e.box(0xf5f2ff,Math.cos(t*.9)*.6,.35,Math.sin(t*.9)*.6,.02,.02,1,.5,-t*.9+1.57);return e.on(0,0,.8).add(W(0),0xb04a7a,0,.45,.16,.07).build()},shroom:()=>new v3().add(U(.06,.09,6),0xe6dcc6,0,.18,0,1,.36,1).on(0,0,.75).add(W(1),3520678,0,.4,0,.24,.14,.24).add(W(0),0xbff5e4,.1,.5,.06,.045).add(W(0),0xbff5e4,-.09,.51,-.05,.035).on(0).add(U(.035,.05,5),0xe6dcc6,.24,.09,.14,1,.18,1).on(0,0,.75).add(W(0),4902072,.24,.2,.14,.12,.075,.12).build(),tomb:()=>new v3().box(7828362,0,.13,0,.5,.26,.92,0,0,0,.03).box(9210016,0,.29,0,.58,.08,1,0,.06).box(0xb0a9c8,0,.35,-.12,.08,.05,.5).box(0xb0a9c8,0,.35,-.2,.28,.05,.08).build(),pile:()=>{let e=new v3().add(b3(11),0x9a5f10,0,.1,0,.6,.26,.56,0,0,0,.1).add(b3(9),0xc98a1c,.05,.2,0,.4,.3,.38,0,0,0,.1);for(let t=0;t<26;t++){let n=t*2.4,r=.1+.46*Math.sqrt(t/26);e.add(U(.085,.085,7),[0xffd95e,0xe8a828,0xfff0a0][t%3],Math.cos(n)*r,.36-r*.52,Math.sin(n)*r,1,.045,1,(E3(t)-.5)*1.4,0,(E3(t+1)-.5)*1.4)}return e.build()},icicle:()=>{let e=new v3().on(0,0,.1);for(let[t,n,r,i,a,o]of[[0,0,.72,.13,.05,.1],[.2,.1,.42,.09,.2,-.3],[-.17,.14,.5,.1,.15,.3],[.04,-.2,.34,.08,-.4,0]])e.add(b3(5),r>.45?0xbfeaf8:9425130,t,r/2,n,i,r,i,a,0,o);return e.build()},crystal:()=>{let e=new v3().on(0,0,.3);for(let[t,n,r,i,a,o,s]of[[0,0,.95,.13,.08,.1,9075967],[.21,.08,.6,.1,.25,-.4,0xc06af0],[-.19,.12,.7,.1,.2,.35,6990079],[.05,-.2,.45,.09,-.45,0,0xf07ad0]])e.add(U(i*.85,i,5),s,t,r*.4,n,1,r*.8,1,a,0,o).add(b3(5),s,t-Math.sin(o)*r*.5,r*.92,n+Math.sin(a)*r*.5,i*.86,r*.26,i*.86,a,0,o);return e.build()},camp:()=>new v3().add(b3(4),0x9c8a5a,0,.3,0,.5,.6,.5,0,.78).box(2365972,0,.18,.33,.2,.3,.1,-.35).on(0,0,3).add(W(0),0xff9a3a,.62,.12,.3,.1,.16,.1).build(),sign:()=>new v3().add(U(.06,.06,5),w8,0,.6,0,1,1.2,1).on(0,0,.32).box(0xf3d9a0,.05,1.3,0,.95,.1,.44).add(U(1,1,3),0xf3d9a0,.72,1.3,0,.44,.1,.5,0,Math.PI/2).on(0,0,.1).box(0xa03a22,.05,1.36,0,.8,.03,.12).build(),bomb:()=>{let e=new v3;for(let[t,n]of[[-.12,0],[.12,0],[0,.19]])e.add(U(.1,.1,8),0xd23a2c,t,1,n,1,.52,1).add(U(.102,.102,8),0xf2e6c8,t,1.08,n,1,.07,1);return e.box(3811872,0,1,.06,.52,.09,.42).on(0,0,4).add(W(0),0xffdf6a,0,1.42,.05,.08).build()},stick:()=>new v3().add(U(.12,.12,8),0xd23a2c,0,1,0,1,.56,1,0,0,.5).add(U(.123,.123,8),0xf2e6c8,0,1,0,1,.1,1,0,0,.5).on(0,0,4).add(W(0),0xffdf6a,-.17,1.33,0,.08).build(),post:()=>new v3().add(U(.17,.19,8),w8,0,.56,0,1,1.16,1).add(U(.14,.14,8),0xb98a54,0,1.15,0,1,.04,1).add(U(.2,.2,8),E8,0,.85,0,1,.08,1).build(),gate:()=>{let e=new v3;for(let t of[-.43,.43])e.box(7174024,t,.62,0,.16,1.24,.3);e.box(8753572,0,1.2,0,1.04,.16,.34);for(let t=0;t<5;t++)e.box(3949392,-.3+t*.15,.58,0,.09,1.16,.1);for(let t of[.25,.6,.95])e.box(5068390,0,t,0,.8,.09,.14);return e.add(x3(.16,5,14),0xc23b2a,0,1.34,0,.2,.2,.22,Math.PI/2).box(0xc23b2a,0,1.34,0,.36,.05,.05).box(0xc23b2a,0,1.34,0,.05,.05,.36).build()},gateup:()=>{let e=new v3;for(let t of[-.43,.43])e.box(7174024,t,.62,0,.16,1.24,.3);e.box(8753572,0,1.2,0,1.04,.16,.34);for(let t=0;t<5;t++)e.box(3949392,-.3+t*.15,1.06,0,.09,.2,.1);return e.add(x3(.16,5,14),4892746,0,1.34,0,.2,.2,.22,Math.PI/2).box(4892746,0,1.34,0,.36,.05,.05).box(4892746,0,1.34,0,.05,.05,.36).build()},boards:()=>{let e=new v3;for(let t=0;t<5;t++)e.box(t%2?8016688:9397304,-.4+t*.2,.05,(E3(t)-.5)*.08,.17,.05,1.02,0,(E3(t+3)-.5)*.12);return e.box(2759698,.02,.085,.2,.5,.02,.05,0,.5).build()},fort:()=>{let e=new v3;for(let t of[-.44,.44])for(let n of[-.44,.44])e.add(U(.07,.09,6),w8,t,.72,n,1,1.44,1).box(T8,t,.08,n,.24,.16,.24,0,.3);for(let t of[-.46,.46])e.box(C8,0,.98,t,.96,.07,.06,0,0,.32);for(let t of[-.46,.46])e.box(C8,t,.98,0,.06,.07,.96,.32);for(let t=0;t<5;t++)e.box(t%2?0x9a6c3c:8804654,-.46+t*.23,1.47,0,.215,.09,1.16,0,0,0,.02);for(let t=0;t<4;t++)for(let n of[-1,1])e.box(t%2?T8:8025477,-.42+t*.28,1.61,n*.52,.24,t%2?.24:.17,.13,0,0,0,.03).box(t%2?8025477:T8,n*.52,1.61,-.42+t*.28,.13,t%2?.17:.24,.24,0,0,0,.03);return e.add(U(.03,.035,5),0xd8c9a8,-.46,2.05,-.46,1,1.1,1).box(0xb03a48,-.2,2.4,-.46,.5,.34,.03,0,0,0,.05).box(0xf0c04a,-.2,2.4,-.435,.14,.14,.02,0,0,.78),e.box(E8,.5,1.28,.58,.15,.04,.15).on(0,0,3).add(W(0),0xffc45a,.5,1.17,.58,.075,.1,.075).build()},gun:()=>new v3().box(w8,-.06,.12,0,.5,.14,.3).add(U(.15,.15,9),3811868,.1,.1,.2,1,.07,1,Math.PI/2).add(U(.15,.15,9),3811868,.1,.1,-.2,1,.07,1,Math.PI/2).add(U(.12,.17,10),4541530,.14,.32,0,1,.86,1,0,0,-Math.PI/2+.06).add(W(1),4541530,-.3,.29,0,.17).add(U(.155,.155,10),ex,.52,.345,0,1,.09,1,0,0,-Math.PI/2+.06).add(U(.18,.18,10),ex,-.12,.3,0,1,.07,1,0,0,-Math.PI/2+.06).add(U(.085,.085,8),526090,.572,.348,0,1,.02,1,0,0,-Math.PI/2+.06).build(),flag:()=>new v3().add(U(.03,.03,5),0xd8c9a8,0,.8,0,1,1.6,1).on(0,0,.3).box(0xb03a48,.24,1.38,0,.46,.34,.03,0,0,0,.06).box(0xf0c04a,.24,1.38,.02,.14,.14,.02,0,0,.78).build()},nx=(e,t)=>!M(e.rock[t+1])&&!M(e.rock[t-1])?0:Math.PI/2,rx={torch:1200,brace:2400,gem:700,nugget:4e3,keg:4,wall:1500,post:600,stick:20,gate:60,gateup:60,boards:80,block:400,chest:80,den:60,eggs:60,shroom:700,tomb:300,pile:120,icicle:400,crystal:300,camp:40,sign:14,bomb:40,flag:60,fort:60,gun:60},ix={[j.COPPER]:0xe06a33,[j.SILVER]:0xc9d6e6,[j.GOLD]:0xffbe2e};function ax(){let e=new v3,t=0xe2a81c,n=0xb27f14,r=2830136;e.box(r,0,.07,0,3.3,.14,3.2);for(let t=0;t<11;t++){let n=-1.5+t*.3,r=[9068600,8016688,9857342][t%3];Math.abs(n)>.85?e.box(r,n,.17,0,.28,.1,3,0,0,0,.02):e.box(r,n,.17,1.17,.28,.1,.66,0,0,0,.02).box(r,n,.17,-1.17,.28,.1,.66,0,0,0,.02)}for(let t=0;t<12;t++)e.box(t%2?0xf5c22a:1776158,-1.52+t*.277,.2,1.57,.27,.15,.13);e.box(394504,0,.13,0,1.75,.04,1.75);for(let t of[1,-1])e.box(5857394,.9*t,.24,0,.08,.1,1.85).box(5857394,0,.24,.9*t,1.85,.1,.08);for(let n of[-1,1])for(let r of[-1,1])e.add(U(.085,.12,6),t,n*.9,1.6,r*.84,1,3.1,1,-r*.16,0,n*.13);for(let r of[1,1.95]){let i=1.12-r*.13,a=1.08-r*.16;for(let n of[-1,1])e.box(t,0,r,n*a,i*2,.1,.09);for(let t of[-1,1])e.box(n,t*i,r,0,.09,.1,a*2)}for(let t of[1,-1])e.box(n,0,1.47,-.86,.07,2,.05,-.16,0,t*1.08).box(n,.92*t,1.47,0,.05,1.86,.07,1.08,0,t*.13).box(n,.92*t,1.47,0,.05,1.86,.07,-1.08,0,t*.13);e.box(r,0,3.12,.5,1.7,.14,.16).box(r,0,3.12,-.5,1.7,.14,.16).box(r,.78,3.12,0,.16,.14,1.1).box(r,-.78,3.12,0,.16,.14,1.1);for(let n of[-.42,.42])for(let r of[-.2,.2])e.box(t,n,3.38,r,.1,.5,.06);{let t=-.8,n=Math.cos(t),r=Math.sin(t),i=(e,t)=>[1.36+e*n-t*r,1.12+e*r+t*n],a=(n,r,a,o,s,c)=>{let[l,u]=i(a,c);e.box(n,r,l,u,o,s,.04,t)};e.on(0,0,.1),a(1447194,0,0,.92,.66,0),e.on(0,0,.4),a(0xf5c22a,0,0,.82,.56,.02),e.on(0),a(1447194,0,.07,.11,.26,.045),a(1447194,0,-.17,.11,.1,.045)}e.box(r,1.42,1,1.32,.1,1.9,.1).box(r,1.2,1.92,1.32,.52,.09,.09),e.box(0x9a6c3c,-1.28,.44,1.12,.46,.42,.42,0,.3).box(6176544,-1.28,.44,1.12,.49,.07,.45,0,.3).add(W(1),0xe0402e,-1.26,.74,1.12,.1).add(U(.012,.012,4),4861722,-1.26,.86,1.12,1,.08,1),e.box(8804654,-1.32,.4,.56,.36,.34,.36,0,-.2).box(6176544,-1.32,.4,.56,.38,.06,.38,0,-.2),e.add(U(.2,.2,10),9067060,1.3,.46,-.9,1,.5,1).add(U(.225,.225,10),0x9a663c,1.3,.46,-.9,1,.22,1).add(U(.215,.215,10),4936290,1.3,.34,-.9,1,.05,1).add(U(.215,.215,10),4936290,1.3,.6,-.9,1,.05,1);for(let t=0;t<3;t++)e.add(x3(.2,5,12),0xc9a468,-1.28,.26+t*.08,-1,.2,.2,.25,Math.PI/2);return e.on(0,0,3.2).add(W(1),0xffe0a0,-.95,2.05,.86,.12).add(W(1),0xffe0a0,.95,2.05,.86,.12),e.build()}var ox=()=>{let e=new v3().add(x3(.1,5,26),0xd83c28,0,0,0,.72,.72,.8).add(x3(.05,4,26),9249815,0,0,0,.62,.62,1.2).add(U(.13,.13,10),2895928,0,0,0,1,.34,1,Math.PI/2).add(U(.07,.07,8),0xf5c22a,0,0,0,1,.4,1,Math.PI/2);for(let t=0;t<4;t++)e.box(0xe8543c,0,0,0,1.36,.075,.07,0,0,t*Math.PI/4);return e.build()},sx=()=>new v3().on(0,0,.25).add(b3(10),0xf0b429,0,-.18,0,.17,.3,.17).add(U(.17,.2,10),0xffc83a,0,-.32,0,1,.1,1).add(W(0),8015120,0,-.41,0,.055).build(),cx=()=>{let e=new v3().box(4935516,0,.05,0,1.6,.1,1.5).box(3111538,0,1.55,0,1.6,.1,1.5).box(4035721,0,1.61,0,1.3,.05,1.2).box(2185812,0,1.64,0,.4,.06,.4).box(1907744,0,1.95,0,.05,.8,.05);for(let t of[-.74,.74])for(let n of[-.68,.68])e.box(9278886,t,.8,n,.08,1.5,.08);for(let t=0;t<5;t++)e.box(7634060,-.5+t*.25,.8,-.68,.04,1.5,.04);for(let t of[1,-1])for(let n=0;n<4;n++)e.box(7634060,.74*t,.8,-.42+n*.28,.04,1.5,.04);return e.on(0,0,2.4).add(W(0),0xffdd8a,0,1.4,0,.1).build()},lx=class{group=new Eu;mesh={};count={};tower;wheel;bell;cage;bit;cageY=0;spin=0;m=new Cl;q=new el;e=new ou;p=new z;s=new z;c=new od;seen=-1;lit=-1;popAt=new Map;constructor(){let e=S3(),t=S3(),n=C3();t.vertexShader=t.vertexShader.replace(`attribute vec3 color;`,`attribute vec3 color; attribute vec3 iTint;`).replace(`vC = color;`,`vC = color * iTint;`);for(let r of Object.keys(tx)){let i=i3(r)??tx[r]();r===`nugget`&&i.setAttribute(`iTint`,new pm(new Float32Array(rx[r]*3).fill(1),3));let a=new xm(i,r===`nugget`?t:e,rx[r]);a.frustumCulled=!1,this.mesh[r]=a,this.group.add(a),[`nugget`,`gem`,`brace`,`torch`,`pile`].includes(r)||this.line(a,n)}let r=(t,r)=>{let i=new xm(t,e,r);return i.frustumCulled=!1,this.group.add(i),this.line(i,n),i},i=i3(`drill_bit`),a=i3(`drill_base`),o=i3(`drill`),s=i3(`drill_gear`),c=!!(i&&a&&o&&s);this.tower=r(c?a:i3(`tower`)??ax(),1),this.wheel=r(c?s:i3(`wheel`)??ox(),1),this.bell=r(i3(`bell`)??sx(),1),this.cage=r(c?o:i3(`cage`)??cx(),1),c&&(this.bit=r(i,1))}line(e,t){let n=new xm(e.geometry,t,1);n.instanceMatrix=e.instanceMatrix,n.frustumCulled=!1,e.add(n),this.inks.push([e,n])}inks=[];reset(){this.seen=-1,this.lit=-1,this.popAt.clear()}pop(e,t){this.popAt.set(e,t),this.seen=-1}put(e,t,n,r,i=0,a=1,o=a,s=0,c=0,l=a){let u=typeof e==`string`?this.mesh[e]:e,d=typeof e==`string`?this.count[e]++:u.count++;d>=u.instanceMatrix.count||(this.e.set(s,i,c),this.q.setFromEuler(this.e),u.setMatrixAt(d,this.m.compose(this.p.set(t,n,r),this.q,this.s.set(l,o,a))))}still={gate:0,boards:0};extra(e,t,n,r,i,a){this.put(e,t,n,r,i,a)}planks(e,t,n,r,i,a){let o=t=>e.rock[t]===j.WALL||e.rock[t]===j.BLOCK||e.rock[t]===j.GATE,s=[1,e.w,-1,-e.w],c=[0,-Math.PI/2,Math.PI,Math.PI/2],l=s.map(e=>o(t+e)),u=e=>e[0]&&e[2]||e[1]&&e[3];if(!u(l)){let n=s.map((n,r)=>l[r]||!M(e.rock[t+n]));n[0]&&n[2]&&!(l[1]||l[3])?l[0]=l[2]=!0:n[1]&&n[3]&&!(l[0]||l[2])?l[1]=l[3]=!0:n.forEach((e,t)=>{l[t]=e})}let d=l.filter(Boolean).length,f=[];for(let[n,r,i]of[[1,1,-.785],[-1,1,-2.356],[-1,-1,2.356],[1,-1,.785]])o(t+n+r*e.w)&&M(e.rock[t+n])&&M(e.rock[t+r*e.w])&&f.push([i,.74]);if(d===2&&!f.length&&u(l)){this.put(`wall`,n,i,r,l[0]?0:Math.PI/2,1,a);return}if(!d&&!f.length){this.put(`wall`,n,i,r,0,1,a);return}let p=(e,t)=>{this.put(`wall`,n+Math.cos(e)*t/2,i,r-Math.sin(e)*t/2,e,1,a,0,0,t)};l.forEach((e,t)=>{e&&p(c[t],.52)});for(let[e,t]of f)p(e,t);this.put(`post`,n,i,r,0,1,a)}finish(e){for(let t of e){let e=this.mesh[t];e.count=Math.min(this.count[t],rx[t]),e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0}}built=null;update(e,t,n=null){let r=t=>e.shows(t),i=!1;for(let[e,n]of this.popAt)t-n>.5?this.popAt.delete(e):i=!0;let a=0;for(let t=e.lo;t<e.hi;t++)a+=e.torch[t];if(this.seen!==e.version||this.lit!==a||i||!t6(this.built,e6(e,n))){let o=this.built=e6(e,n,7);this.seen=i?-1:e.version,this.lit=a;let s=[`torch`,`brace`,`gem`,`nugget`,`post`,`gate`,`gateup`,`boards`,`wall`,`block`,`shroom`,`tomb`,`pile`,`camp`,`icicle`,`crystal`];for(let e of s)this.count[e]=0;let c=this.mesh.nugget.geometry.getAttribute(`iTint`);for(let n=o.y0;n<=o.y1;n++)for(let i=o.x0;i<=o.x1;i++){let a=n*e.w+i,o=e.rock[a],s=E3(a),l=this.popAt.get(a),u=l===void 0?1:Math.min(1,(t-l)*4),d=l===void 0?0:(1-u)**2*1.6,f=l===void 0?1:1+Math.sin(Math.min(1,(t-l)*3)*Math.PI)*.25;if(e.torch[a]&&M(o)){let t=[[1,0],[-1,0],[0,-1],[0,1]].find(([t,n])=>!M(e.rock[a+t+n*e.w]));this.put(`torch`,i+(t?t[0]*.36:0),.1,n+(t?t[1]*.36:.3),t?Math.atan2(-t[0],-t[1]):0,1.15)}if(o===j.WALL?this.planks(e,a,i,n,d,f*.82):o===j.BLOCK&&this.put(`block`,i,d,n,nx(e,a),1,f*.82),o===j.GATE&&this.put(`gate`,i,d,n,nx(e,a),1,f),e.cover[a]&&this.put(`boards`,i,d,n,nx(e,a)),e.braced[a]&&this.put(`brace`,i,d+w3-.96,n,0,.98,f),o===j.GEM&&e.hollow(a))continue;o===j.GEM?this.put(`gem`,i,w3-.92-e.dmg[a]*.5,n,s*6.28,.8+E3(a+3)*.4):ix[o]!==void 0&&this.count.nugget<rx.nugget&&(this.c.setHex(ix[o]),c.setXYZ(this.count.nugget,this.c.r,this.c.g,this.c.b),this.put(`nugget`,i,w3-.96-e.dmg[a]*.3,n,s*6.28,.92+E3(a+9)*.2));let p=e.cave[a];if(p<0||!M(o)||o===j.PIT||!r(a))continue;let m=e.caves[p],h=i===m.x&&n===m.y;m.kind===`mushrooms`&&h?this.put(`camp`,i,0,n-.32,.4,1.15):m.kind===`mushrooms`&&s>.3&&Math.abs(i-m.x)+Math.abs(n-m.y)>1&&e.water[a]<.4?this.put(`shroom`,i+(E3(a+1)-.5)*.5,0,n+(E3(a+2)-.5)*.5,s*6,.7+E3(a+4)*.8):m.kind===`crypt`&&!h&&s>.72?this.put(`tomb`,i,0,n,E3(a+1)>.5?0:Math.PI/2,.95):m.kind===`crystal`&&s>.62?this.put(`crystal`,i+(E3(a+1)-.5)*.4,0,n+(E3(a+2)-.5)*.4,s*40,.6+E3(a+4)*.6):m.kind===`frost`&&s>.55?this.put(`icicle`,i+(E3(a+1)-.5)*.5,0,n+(E3(a+2)-.5)*.5,s*40,.7+E3(a+4)*.7):(m.kind===`hoard`||m.kind===`lair`)&&s>(m.kind===`lair`?.72:.55)&&Math.hypot(i-m.x,n-m.y)>(m.kind===`lair`?1.2:1.5)?this.put(`pile`,i,0,n,s*6,.7+E3(a+1)*.6):m.kind===`lost`&&h&&this.put(`camp`,i,0,n,.4,1.2)}for(let t of e.gates)t.open&&this.put(`gateup`,t.x,0,t.y,nx(e,e.at(t.x,t.y)));c.needsUpdate=!0,this.finish(s),this.still={gate:this.count.gate,boards:this.count.boards}}let s=[`chest`,`keg`,`den`,`eggs`,`sign`,`bomb`,`stick`,`flag`,`fort`,`gun`];for(let e of s)this.count[e]=0;for(let n of e.forts){let r=this.popAt.get(e.at(n.x,n.y)),i=(1-(r===void 0?1:Math.min(1,(t-r)*4)))**2*1.6,a=(1-n.hp/n.max)*.13,s=n.hurt>0?Math.sin(t*55)*.03*n.hurt:0,c=Math.max(0,(n.gap-o.gap+.45)/.45)*.2;this.put(`fort`,n.x+s,i,n.y,0,1,1,a*.6,a),n.gun&&this.put(`gun`,n.x+s-Math.cos(n.face)*c,1.52+i,n.y-Math.sin(n.face)*c,-n.face,1.12)}for(let n of e.chests)r(e.at(n.x,n.y))&&this.put(n.beer?`keg`:`chest`,n.x,Math.abs(Math.sin(t*2+n.id))*.03,n.y,E3(n.id)*.8-.4,1.15);for(let t of e.miners)t.beer&&this.put(`keg`,t.x,1.15+Math.abs(Math.sin(t.pace))*.06,t.y,Math.PI-t.face,.95);for(let n of e.nests)r(e.at(n.x,n.y))&&this.put(n.kind===`goblin`?`den`:`eggs`,n.x,0,n.y,.2,1.15,1.15*(1+Math.sin(t*3+n.id)*(n.kind===`spider`?.05:0)));for(let t of e.signs){let n=t.until-e.time;this.put(`sign`,t.x,n<.4?n*2-.8:0,t.y,Math.atan2(-t.dy,t.dx),1)}for(let t of e.bombs){let n=t.wait?1:1+Math.max(0,Math.sin((3-t.t)**2*6))*.18;this.put(t.size===0?`stick`:`bomb`,t.x,M(e.rock[e.at(t.x,t.y)])?-.7:w3-.74,t.y,.3,n*1.15)}for(let n of e.jobs){let r=(e,r,i,a)=>{n.tool===`charge`?this.put(`bomb`,e,i-a,r,t,a):n.tool===`post`?this.put(`fort`,e,i,r,t,a*.6):n.tool===`cannon`?this.put(`gun`,e,i,r,t,a*1.2):n.tool===`gate`?this.extra(`gate`,e,i,r,t,a):this.extra(`boards`,e,i,r,t,a)};r(n.x,n.y,(M(e.rock[e.at(n.x,n.y)])?.5:w3+.3)+Math.sin(t*4)*.08,.6);let i=e.miners.find(e=>e.id===n.by);i&&i.act!==`dig`&&r(i.x,i.y,1.5,.5)}this.finish([`gate`,`boards`]),this.count.gate=this.still.gate,this.count.boards=this.still.boards;let c=new Map;for(let t of e.guards)t.post>=0&&c.set(t.post,(c.get(t.post)??0)+1);for(let n of c.keys())this.put(`flag`,n%e.w+.3,0,Math.floor(n/e.w)-.3,Math.sin(t*2+n)*.2,1);this.finish(s);let l=e.lift,u=l.hurt>0?Math.sin(t*60)*.03*l.hurt:0;Math.abs(this.cageY)>.02&&(this.spin+=.2);let d=e.bell?Math.sin(t*11)*.7:Math.sin(t*1.3)*.04,f=[this.tower,this.wheel,this.bell,this.cage,...this.bit?[this.bit]:[]];for(let e of f)e.count=0;this.put(this.tower,l.x+u,0,l.y),this.bit?(this.put(this.wheel,l.x+u,3+this.cageY,l.y-.78,0,1,1,0,this.spin),this.put(this.bit,l.x+u,.12+this.cageY,l.y,this.spin*1.7)):this.put(this.wheel,l.x+u,3.7199999999999998,l.y,0,1,1,0,this.spin),this.put(this.bell,l.x+.98+u,1.9,l.y+1.32,0,1.25,1.25,0,d),this.put(this.cage,l.x+u,.08+this.cageY,l.y);for(let e of f)e.instanceMatrix.needsUpdate=!0;for(let[e,t]of this.inks)t.count=e.count}},ux=700,dx=class{mesh;kept=new Map;way=new pm(new Float32Array(ux*4),4);hue=new pm(new Float32Array(ux*3),3);m=new Cl;n=0;constructor(){let e=new dh(1,1).rotateX(-Math.PI/2);e.setAttribute(`iWay`,this.way),e.setAttribute(`iHue`,this.hue),this.mesh=new xm(e,new xh({uniforms:h3,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-40,vertexShader:`attribute vec4 iWay; attribute vec3 iHue; varying vec2 vU; varying vec2 vS; varying vec3 vC; void main() { vC = iHue; vS = iWay.zw; vec2 q = position.xz * vec2(1.0, 0.8); if (iWay.w > 0.5) q = position.xz * 1.3; vU = q; vec2 d = iWay.xy; vec3 p = vec3(q.x * d.x - q.y * d.y, 0.0, q.x * d.y + q.y * d.x); gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(p, 1.0); }`,fragmentShader:`uniform float uTime; varying vec2 vU; varying vec2 vS; varying vec3 vC;
        float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
        void main() {
          float d;
          if (vS.y > 0.5) { vec2 p = vec2(vU.x + 0.02, abs(vU.y)); d = max(dot(p - vec2(0.42, 0.0), normalize(vec2(0.36, 0.62))), -(p.x + 0.20)); }
          else { float s = vU.x + 0.5 + vS.x - uTime * 0.35; d = box(vec2(mod(s, 0.5) - 0.25, vU.y), vec2(0.155, 0.085), 0.03); }
          float a = 1.0 - smoothstep(0.045, 0.065, d); if (a < 0.02) discard;
          gl_FragColor = vec4(mix(vC, vec3(0.03, 0.018, 0.02), smoothstep(-0.012, 0.008, d)), a);
        }`}),ux),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.mesh.count=0}clear(){this.kept.clear(),this.mesh.count=0}put(e,t,n,r,i,a,o,s){if(this.n>=ux)return;let c=this.n++;this.mesh.setMatrixAt(c,this.m.makeTranslation(e,t,n)),this.way.setXYZW(c,r,i,a,o),this.hue.setXYZ(c,...s)}line(e,t,n,r,i){let a=t=>r||nt(e.rock[t])&&!e.braced[t],o=t=>[t%e.w,Math.floor(t/e.w)],s=1,c=0;for(let e=1;e<t.length;e++){let[r,l]=o(t[e-1]),[u,d]=o(t[e]);s=Math.sign(u-r),c=Math.sign(d-l),a(t[e])&&this.put((r+u)/2,Math.max(i(t[e-1]),i(t[e])),(l+d)/2,s,c,e,0,n)}let l=t[t.length-1],[u,d]=o(l);t.length>1&&a(l)&&this.put(u,i(l)+.01,d,s,c,0,1,n)}update(e,t,n,r){this.n=0;let i=new Set(e.signs.map(e=>e.id));for(let t of e.signs)this.kept.set(t.id,t.path);for(let t of e.miners)t.order&&i.add(t.order);for(let[t,n]of this.kept)i.has(t)?this.line(e,n,fx,!1,r):this.kept.delete(t);t.length>1&&this.line(e,t,n?px:mx,!0,r),this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n&&(this.mesh.instanceMatrix.needsUpdate=!0,this.way.needsUpdate=!0,this.hue.needsUpdate=!0)}},fx=[1,.9,.68],px=[1.25,.82,.16],mx=[1.2,.2,.12],hx=.93,gx=1.56,_x={quiet:[1,1,1],wet:[.74,.98,1.16],hot:[1.28,.86,.72],garden:[.78,1.1,.96],stale:[1.04,1.12,.7],rude:[1.12,.92,.74],legs:[.94,.86,1.12],bones:[.8,.86,1.22],vein:[1.18,1.02,.78],hoard:[1.24,.76,.8]},vx={quiet:[9069392,6709898,3817576,0xb39a80],wet:[6255974,4617097,2376287,0xa3ae98],hot:[8799290,6371910,3679280,0xad7c66],garden:[6714694,4157802,2115152,9871486],stale:[8616512,6515272,3818292,0xaca57c],rude:[9661e3,7821386,4667454,0xb69a7a],legs:[7623546,5920396,3420252,0xa286a0],bones:[5921920,4673666,2633816,8685232],vein:[9332798,6576236,3814994,0xbd9f72],hoard:[9059898,6828620,3940408,0xb4796a]},yx={[j.DIRT]:9067062,[j.STONE]:8222344,[j.HARD]:4870768,[j.COPPER]:0xe0703a,[j.SILVER]:0xd0dcea,[j.GOLD]:0xffc23a,[j.GEM]:7004415,[j.BASALT]:3813426,[j.GLASS]:5913222,[j.WALL]:9067056,[j.BLOCK]:9275542,[j.GATE]:8753572,[j.ICE]:0xbfeaf8},bx=class{r;scene=new cd;cam=new Tg(30,1,1,400);ground=new l8;light=new g8;folk=new eb;things=new lx;fx=new _b;glow=new bb;breaks=new pb;trail=new dx;rig={x:0,z:0,dist:24};want={x:0,z:0,dist:24};aspect=1;chosen=-1;hint=[];ringAt=null;ringT=0;quality=2;shakeLevel=1;time=0;picked=-1;post;g=null;wob=0;half={x:1,y:1,ox:0,oy:0};cells;circle;marks;ray=new g_;v=new z;canvas;m=new Cl;c=new od;hurtT=0;pourT=0;constructor(e){this.canvas=e,this.r=new n3({canvas:e,antialias:!1,powerPreference:`high-performance`}),this.r.outputColorSpace=ws,this.r.info.autoReset=!1,this.r.setClearColor(460555,1),this.post=new S8(this.r,4),this.scene.add(this.ground.group,this.things.group,this.folk.group,this.fx.group,this.glow.group,this.breaks.group,this.trail.mesh),this.folk.glow=this.glow;let t=new dh(.94,.94).rotateX(-Math.PI/2),n=e=>new xh({uniforms:{...h3,uSoft:{value:e}},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 vU; varying vec3 vC; void main() { vU = position.xz * 2.0 / 0.94; vC = instanceColor; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uTime; uniform float uSoft; varying vec2 vU; varying vec3 vC; void main() { float e = max(abs(vU.x), abs(vU.y)); float a = smoothstep(0.74, 0.84, e) + 0.16; gl_FragColor = vec4(vC, a * mix(0.95, 0.35 + 0.3 * sin(uTime * 4.0), uSoft)); }`}),r=(e,r)=>{let i=new xm(t,n(r),e);return i.instanceColor=new pm(new Float32Array(e*3).fill(1),3),i.frustumCulled=!1,i.count=0,i.renderOrder=8,this.scene.add(i),i};this.cells=r(160,0),this.marks=r(1400,1),this.circle=new lm(new dh(1,1).rotateX(-Math.PI/2),new xh({uniforms:{...h3,uCol:{value:new od(1,.9,.6)}},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 vU; void main() { vU = position.xz * 2.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uTime; uniform vec3 uCol; varying vec2 vU; void main() { float d = length(vU), a = atan(vU.y, vU.x); float dash = smoothstep(0.3, 0.4, abs(fract(a * 3.8197 + uTime * 0.6) - 0.5) + 0.12); float k = smoothstep(0.045, 0.0, abs(d - 0.94)) * dash + (1.0 - smoothstep(0.9, 0.96, d)) * 0.10; gl_FragColor = vec4(uCol, k); }`})),this.circle.visible=!1,this.circle.renderOrder=8,this.scene.add(this.circle),this.resize(),this.r.compile(this.scene,this.cam)}setGame(e){this.g=e,this.light.setGame(e),this.ground.setGame(e),this.things.reset(),this.breaks.setGame(e),this.trail.clear(),this.fx.clear(),this.folk.clear(),this.time=0,h3.uDark.value=+!!e.setup.dark,h3.uTint.value.set(..._x[e.setup.theme]),[h3.uDirt,h3.uStone,h3.uHard,h3.uFloor].forEach((t,n)=>t.value.setHex(vx[e.setup.theme][n])),this.picked=this.chosen=-1,this.leaving=0,this.jump(e.hx,e.hy+1,Math.min(44,Math.max(23,17/this.aspect))),this.ground.update(e,9)}lesson=!1;jump(e,t,n=this.want.dist){this.want.x=this.rig.x=e,this.want.z=this.rig.z=t,this.want.dist=this.rig.dist=n}look(e,t,n=this.want.dist){this.want.x=e,this.want.z=t,this.want.dist=n}shake(e){this.wob=Math.max(this.wob,e*this.shakeLevel)}setQuality(e){this.quality=T3(e,0,2),this.post.bloom=this.quality>0,this.resize()}sized=!1;resize(){let e=this.canvas.clientWidth||innerWidth,t=this.canvas.clientHeight||innerHeight,n=[.75,1,Math.min(2,devicePixelRatio)][this.quality];this.r.setPixelRatio(n),this.r.setSize(e,t,!1),this.post.size(Math.round(e*n),Math.round(t*n));let r=this.aspect;this.aspect=e/t,this.sized&&r<1!=this.aspect<1&&(this.want.dist=this.rig.dist=Math.max(9,Math.min(46,this.want.dist*Math.min(1,r)/Math.min(1,this.aspect)))),this.sized=!0}shift=0;leaving=0;place(){let e=this.rig,t=this.cam,n=e.dist*gx,r=this.wob*e.dist*.012,i=e.x+(Math.random()-.5)*r,a=e.z+(Math.random()-.5)*r;this.half={x:e.dist*this.aspect/2,y:e.dist/2,ox:i,oy:a},t.aspect=this.aspect,t.position.set(i,Math.sin(hx)*n,a+Math.cos(hx)*n),t.lookAt(i,0,a),t.near=Math.max(1,n-40),t.far=n+90,this.shift?t.setViewOffset(this.aspect,1,-this.shift*this.aspect,0,this.aspect,1):t.view&&t.clearViewOffset(),t.updateProjectionMatrix(),t.updateMatrixWorld(),h3.uEye.value.copy(t.position)}pick(e,t){let n=this.canvas.getBoundingClientRect(),r=this.g;this.ray.setFromCamera(new Ec((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),this.cam);let i=this.ray.ray.origin,a=this.ray.ray.direction,o=e=>{let t=(e-i.y)/a.y,n=i.x+a.x*t,r=i.z+a.z*t;return{x:Math.round(n),y:Math.round(r),fx:n,fy:r}},s=o(w3),c=o(.1);return!r||!r.inside(s.x,s.y)||this.floorAt(s.x,s.y)<.5||s.fy<s.y-.32&&c.y<s.y&&r.inside(c.x,c.y)&&this.floorAt(c.x,c.y)<.5?c:s}screen(e,t,n=.5){let r=this.v.set(e,n,t).project(this.cam),i=this.canvas.getBoundingClientRect();return{x:(r.x+1)/2*i.width,y:(1-r.y)/2*i.height,on:Math.abs(r.x)<1&&Math.abs(r.y)<1&&r.z<1}}event(e){this.breaks.event(e);let t=this.g,n=this.fx,r=(e,t)=>Math.abs(e-this.rig.x)<this.half.x+3&&Math.abs(t-this.rig.z)<this.half.y+3,i=this.rig.dist>46;if(!(`x`in e)||!r(e.x,e.y)&&e.k!==`boom`){if(e.k===`sealed`){let i=t.caves[e.cave];n.ring(i.x,i.y,i.r+3,[.8,1.6,2.4],1.1,.1),r(i.x,i.y)&&this.shake(.3)}}else switch(e.k){case`chip`:!i&&Math.random()<.6&&n.chips(e.x,e.y,yx[e.rock]??9067062,2);break;case`dug`:n.chips(e.x,e.y,yx[e.rock]??9067062,i?3:7),i||n.dust(e.x,e.y),e.gold>=4&&n.coins(e.x,e.y,Math.min(12,2+e.gold/5));break;case`pay`:n.coins(e.x,e.y,14);break;case`chest`:n.coins(e.x,e.y,34),n.ring(e.x,e.y,3,[2.4,1.7,.5],.7);break;case`breach`:{let r=t.caves[e.cave].kind;n.ring(e.x,e.y,5,r===`lake`?[.4,1.4,2.4]:r===`lava`?[3,.9,.2]:r===`gas`?[1.2,1.8,.3]:x[r].danger?r===`frost`?[.7,1.6,2.2]:r===`crystal`?[1.4,.9,2.6]:[2.4,.5,.5]:[2,1.8,.6],.9),r===`lake`&&n.splash(e.x,e.y,26),r===`lava`&&n.embers(e.x,e.y,26),this.shake(.35);break}case`died`:this.folk.ghost(e.x,e.y),e.doom===`water`||e.doom===`splash`?n.splash(e.x,e.y,8):e.doom===`cold`?n.chips(e.x,e.y,0xbfeaf8,14):e.doom===`lava`||e.doom===`fire`||e.doom===`dragon`?(n.embers(e.x,e.y,12),n.puff(e.x,.8,e.y,.15,.13,.13,{a:.6,to:1.6})):n.dust(e.x,e.y,4);break;case`born`:n.dust(e.x,e.y,2),e.guard&&n.ring(e.x,e.y,1.6,[1.6,1.1,.4],.5);break;case`boom`:n.boom(e.x,e.y,e.r),this.shake(r(e.x,e.y)?1.1:.2);break;case`flare`:n.ring(e.x,e.y,3,[2.6,1.6,.3],.8,.14),n.embers(e.x,e.y,8);break;case`flame`:n.flame(e.x,e.y,e.strong),e.strong&&this.shake(.3);break;case`steam`:n.steam(e.x,e.y,2);break;case`glass`:n.steam(e.x,e.y,5),n.chips(e.x,e.y,6965910,6);break;case`cool`:n.steam(e.x,e.y,2);break;case`burnt`:n.embers(e.x,e.y,12),n.chips(e.x,e.y,3811872,8);break;case`full`:n.steam(e.x,e.y,4),n.dust(e.x,e.y,3);break;case`fort`:this.things.pop(t.at(e.x,e.y),this.time),n.dust(e.x,e.y,8),n.ring(e.x,e.y,3,[2.4,1.7,.6],.8,.14),this.shake(.15);break;case`ruin`:n.chips(e.x,e.y,9067056,22,1.2),n.chips(e.x,e.y,9275542,14,1.4),n.dust(e.x,e.y,9),this.shake(.4);break;case`launch`:n.shot(e.x,e.y,e.tx,e.ty,!1),i||this.shake(.18);break;case`land`:n.dust(e.x,e.y,6),n.ring(e.x,e.y,1.7,[1.9,1.5,.9],.4,.16),n.chips(e.x,e.y,9071189,5,.6),i||this.shake(.12);break;case`shot`:n.shot(e.x,e.y,e.tx,e.ty),i||this.shake(.1);break;case`job`:n.ring(e.x,e.y,1.4,[1.6,1.3,.6],.4);break;case`built`:this.things.pop(t.at(e.x,e.y),this.time),n.dust(e.x,e.y,5),n.ring(e.x,e.y,1.6,[1.6,1.3,.6],.5);break;case`nojob`:n.dust(e.x,e.y,3);break;case`gate`:this.things.pop(t.at(e.x,e.y),this.time),n.chips(e.x,e.y,0xffe6a0,8,1),this.shake(.12);break;case`grow`:for(let t=0;t<14;t++)n.dust(e.x+(Math.random()-.5)*12,e.y+(Math.random()-.5)*8,1);this.shake(.4);break;case`drop`:n.chips(e.x,e.y,9067056,14,1),n.dust(e.x,e.y,6),this.shake(.15);break;case`shout`:n.ring(e.x,e.y,e.r,[2.6,2,.8],.55,.2),n.ring(e.x,e.y,e.r*.7,[2,1.3,.5],.75,.14),this.shake(.12);break;case`sign`:n.ring(e.x,e.y,1.6,[1.6,1.3,.6],.4);break;case`wall`:case`brace`:e.on?(this.things.pop(t.at(e.x,e.y),this.time),n.dust(e.x,e.y,2)):n.chips(e.x,e.y,9067056,6,1);break;case`trick`:n.coins(e.x,e.y,26),n.ring(e.x,e.y,2,e.by===`water`?[.4,1.4,2.4]:[3,1.2,.3],.6);break;case`saved`:n.ring(e.x,e.y,2,[1.6,1.8,2.2],.6),n.chips(e.x,e.y,0x9aa6b8,12,1);break;case`beer`:n.coins(e.x,e.y,20),n.ring(e.x,e.y,4,[2.6,1.9,.6],1);break;case`fall`:n.chips(e.x,e.y,9071189,9),n.dust(e.x,e.y,4),this.shake(.28);break;case`crack`:n.ring(e.x,e.y,3,[2.8,.9,.3],.9,.14),n.dust(e.x,e.y,6),this.shake(.35);break;case`hit`:i||(e.foe?n.chips(e.x,e.y,e.kind===`bones`?0xe6e0cc:e.kind===`nest`?9071173:0xffe6a0,3,.5):n.chips(e.x,e.y,0xffd0b0,3,.5));break;case`slain`:n.puff(e.x,.5,e.y,.5,.55,.45,{a:.6,to:1.5}),n.chips(e.x,e.y,e.kind===`bones`?0xe6e0cc:e.kind===`spider`?5522271:e.kind===`kobold`?0xc4532f:7778371,e.kind===`dragon`?60:8),e.kind===`dragon`&&(n.boom(e.x,e.y,3),n.coins(e.x,e.y,60),this.shake(1.4));break;case`rise`:n.ring(e.x,e.y,1.4,[1,.7,2.2],.7);break;case`nest`:n.boom(e.x,e.y,1.4),this.shake(.4);break;case`raid`:n.dust(e.x,e.y,14);break;case`visit`:n.boom(e.x,e.y,2.4),this.shake(1.2);break;case`stomp`:n.ring(e.x,e.y,3,[2.4,1.6,.7],.5,.26),n.dust(e.x,e.y,10),n.chips(e.x,e.y,9071189,24),this.shake(.8);break;case`creak`:n.chips(e.x,e.y,0xb8a8ff,3,2.4),n.puff(e.x,2.2,e.y,.5,.45,.4,{a:.35,to:.9,vy:-1.4});break;case`freeze`:n.chips(e.x,e.y,0xe6fbff,7),n.steam(e.x,e.y,1);break;case`melt`:n.steam(e.x,e.y,5),n.splash(e.x,e.y,8);break;case`sneak`:n.dust(e.x,e.y,8),n.chips(e.x,e.y,9067062,14);break;case`theft`:n.coins(e.x,e.y,10),n.ring(e.x,e.y,1.6,[3,.7,.3],.6);break;case`gone`:n.dust(e.x,e.y,6),n.chips(e.x,e.y,9067062,10);break;case`scout`:{let r=t.caves[e.cave];n.ring(r.x,r.y,r.r+2,[1.2,1.1,.8],.8,.1);break}case`wake`:this.shake(1.2),n.ring(e.x,e.y,9,[3,.6,.3],1.4,.1);break;case`breath`:if(e.breed===`water`){n.jet(e.x,e.y,e.dx,e.dy,6),this.shake(.5);break}for(let t=0;t<34;t++){let t=1+Math.random()*5,r=(Math.random()-.5)*t*.55;n.puff(e.x+e.dx*1.6,1.3,e.y+e.dy*1.6,3.2,.9+Math.random(),.25,{hot:1,a:.9,from:.4,to:1.7,life:.45+Math.random()*.35,vx:(e.dx*t-e.dy*r)*1.9,vz:(e.dy*t+e.dx*r)*1.9,vy:-.7})}this.shake(.5)}}aim(e){let t=this.cells,n=this.g,r=e.ok?this.c.set(1,.88,.5):this.c.set(1,.28,.2),i=0,a=(e,a,o=r)=>{i>=160||e<0||a<0||e>=n.w||a>=n.h||(t.setMatrixAt(i,this.m.makeTranslation(e,this.high(n.at(e,a)),a)),t.setColorAt(i,o),i++)};if(this.circle.visible=!1,this.trail.update(n,e.tool===`sign`?e.path:[],e.ok,e=>this.high(e)+.02),e.tool===`post`||e.tool===`cannon`)a(e.x,e.y),this.circle.visible=e.x>=0,this.circle.position.set(e.x,w3+.1,e.y),this.circle.scale.setScalar((e.tool===`post`?o.round:o.range)*2/.94),this.circle.material.uniforms.uCol.value.copy(r);else if(e.tool===`bomb`||e.tool===`charge`)for(let t=-e.size;t<=e.size;t++)for(let n=-e.size;n<=e.size;n++)e.x>=0&&(e.size<2||Math.hypot(n,t)<=2.3)&&a(e.x+n,e.y+t);else if(e.tool===`shout`)this.circle.visible=!0,this.circle.position.set(e.x,w3+.1,e.y),this.circle.scale.setScalar(e.size*2/.94),this.circle.material.uniforms.uCol.value.copy(r);else if(e.tool===`sign`)e.path.length<2&&a(e.x,e.y);else if(e.tool){if(e.path.length)for(let t of e.path)a(t%n.w,Math.floor(t/n.w));else a(e.x,e.y)}t.count=i,t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0;let s=this.marks;if(i=0,e.tool===`plug`){for(let e of n.caves)if((e.seen||e.open||e.told)&&n.closable(e.x,e.y))for(let t of n.gapsOf(e))i<1400&&(s.setMatrixAt(i,this.m.makeTranslation(t%n.w,w3+.12,Math.floor(t/n.w))),s.setColorAt(i,this.c.set(.45,.85,1.2)),i++)}for(let e of n.cracks)for(let t of e.cells)i<1400&&(s.setMatrixAt(i,this.m.makeTranslation(t%n.w,w3+.12,Math.floor(t/n.w))),s.setColorAt(i,this.c.set(1.6,.45,.2)),i++);let c=!e.tool&&this.chosen>=0?n.guards.find(e=>e.id===this.chosen):null;c&&(this.circle.visible=!0,this.circle.position.set(c.x,.1,c.y),this.circle.scale.setScalar(2.2),this.circle.material.uniforms.uCol.value.set(.6,.95,1),e.x>=0&&(t.setMatrixAt(0,this.m.makeTranslation(e.x,this.high(n.at(e.x,e.y)),e.y)),t.setColorAt(0,e.ok?this.c.set(.6,.95,1):this.c.set(1,.28,.2)),t.count=1,t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)),e.gun&&(this.circle.visible=!0,this.circle.position.set(e.gun.x,w3+.1,e.gun.y),this.circle.scale.setScalar(o.throw*2/.94),this.circle.material.uniforms.uCol.value.set(.6,.95,1),e.x>=0&&(t.setMatrixAt(0,this.m.makeTranslation(e.x,this.high(n.at(e.x,e.y)),e.y)),t.setColorAt(0,e.ok?this.c.set(.6,.95,1):this.c.set(1,.28,.2)),t.count=1,t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0));for(let e of this.hint)i<1400&&(s.setMatrixAt(i,this.m.makeTranslation(e%n.w,this.high(e),Math.floor(e/n.w))),s.setColorAt(i,this.c.set(1.3,1,.35)),i++);s.count=i,s.instanceMatrix.needsUpdate=!0,s.instanceColor.needsUpdate=!0}ping(e,t){this.fx.ring(e,t,1.4,[1.2,2,2.4],.5,.2)}floorAt=(e,t)=>{let n=this.g,r=Math.round(e),i=Math.round(t);return r<0||i<0||r>=n.w||i>=n.h||!M(n.rock[n.at(r,i)])||!n.shows(n.at(r,i))?w3:0};high(e){return this.g&&(!M(this.g.rock[e])||!this.g.shows(e))?w3+.12:.08}sight(){let e={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9};for(let t of[-1,1])for(let n of[-1,1]){this.ray.setFromCamera(this.corner.set(t,n),this.cam);let r=this.ray.ray.origin,i=this.ray.ray.direction;for(let t of[0,1.6]){let n=(t-r.y)/Math.min(-.05,i.y),a=r.x+i.x*n,o=r.z+i.z*n;e.x0=Math.min(e.x0,a-2),e.x1=Math.max(e.x1,a+2),e.y0=Math.min(e.y0,o-2),e.y1=Math.max(e.y1,o+3)}}return e}corner=new Ec;furthest(e){return Math.max(40,Math.min(112,e.y1-e.y0+7))}update(e,t){let n=this.g;if(!n)return;this.time+=e,h3.uTime.value=this.time;let r=this.want,i=this.rig,a=1-Math.exp(-e*9);r.dist=T3(r.dist,9,this.furthest(n));{let e=n.x1-n.x0+1,t=n.y1-n.y0+1,i=Math.min(e/2,r.dist*this.aspect*.39),a=Math.min(t/2,r.dist*.27);r.x=T3(r.x,n.x0+i-.5,n.x0+e-i-.5),r.z=T3(r.z,n.y0+a-.5,n.y0+(this.lesson?t:t-a-.5))}i.x+=(r.x-i.x)*a,i.z+=(r.z-i.z)*a,i.dist+=(r.dist-i.dist)*a,this.wob*=Math.exp(-e*6),this.wob<.004&&(this.wob=0),this.ringAt&&(this.ringT-=e)<0&&(this.ringT=.7,this.fx.ring(this.ringAt.x,this.ringAt.y,this.ringAt.r+1.2,[2.2,1.7,.6],.9,.12)),this.place();let o=this.things.cageY>.05,s=n.time<2&&this.time<1.5?1-this.time/1.5:0;if(n.over?.won&&(this.leaving+=e),this.things.cageY=this.leaving?-Math.min(4,this.leaving**2*1.6):s*s*7,this.leaving>0&&this.leaving<2.2&&Math.random()<e*40){let e=Math.random()*6.28,t=n.lift;this.fx.chips(t.x+Math.cos(e)*.9,t.y+Math.sin(e)*.9,e>3?9071189:5919864,5,.7);for(let n of[e,e+2.1,e+4.2])this.fx.puff(t.x+Math.cos(n)*1.3,.5,t.y+Math.sin(n)*1.3,.62,.5,.38,{a:.5,from:.5,to:1.9,life:1.1,vx:Math.cos(n)*1.5,vz:Math.sin(n)*1.5,vy:.5});this.shake(.2)}if(o&&this.things.cageY<=.05){for(let e=0;e<10;e++)this.fx.dust(n.lift.x+Math.cos(e*.63)*1.5,n.lift.y+Math.sin(e*.63)*1.5,1);this.shake(.5)}for(let e=0;e<14;e++){let e=Math.round(i.x+(Math.random()-.5)*this.half.x*2),t=Math.round(i.z+(Math.random()-.5)*i.dist);if(e<1||t<1||e>=n.w||t>=n.h)continue;let r=n.at(e,t);n.shows(r)&&(n.lava[r]>.2&&Math.random()<.5&&this.fx.embers(e,t,1),n.burn[r]>0&&this.fx.flame(e,t,!1),n.home[r]>=0&&n.water[r]>.4&&Math.random()<.3&&this.fx.splash(e,t,1))}for(let t of n.flares)Math.random()<e*(34-t.t*5)&&(this.fx.embers(t.x,t.y,2),this.fx.puff(t.x,.8,t.y,1.5,1.9,.3,{hot:1,a:.6,from:.2,to:.7,life:.25}));if((this.pourT-=e)<0){this.pourT=.07;for(let e of n.caves)e.kind===`lake`&&e.open&&!e.sealed&&Math.abs(e.x-i.x)<this.half.x+2&&Math.abs(e.y-i.z)<this.half.y+4&&this.fx.geyser(e.x,e.y,n.gushes(e)?9.5:5);for(let e=Math.max(1,Math.floor(i.z-this.half.y-1));e<=Math.min(n.h-2,i.z+this.half.y+1);e++)for(let t=Math.max(1,Math.floor(i.x-this.half.x));t<=Math.min(n.w-2,i.x+this.half.x);t++){let r=n.at(t,e);if(!(n.rock[r]!==j.PIT||Math.max(n.water[r],n.lava[r])>n.pit[r]*.95))for(let[r,i]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=n.at(t+r,e+i);n.rock[a]!==j.PIT&&M(n.rock[a])&&(n.water[a]>.31?this.fx.pour(t+r*.5,e+i*.5,-r,-i,!1):n.lava[a]>.46&&this.fx.pour(t+r*.5,e+i*.5,-r,-i,!0))}}}if(this.hurtT-=e,this.hurtT<0){this.hurtT=.16;for(let e of n.cracks)for(let t of e.cells)Math.random()<.4&&this.fx.dust(t%n.w,Math.floor(t/n.w),1);let e=n.lift;e.hp<e.max*.5&&this.fx.puff(e.x+(Math.random()-.5)*2,2.2,e.y-.3,.12,.11,.12,{a:.5,to:2,life:1.8,vy:1.4});for(let e of n.nests)e.kind===`goblin`&&n.shows(n.at(e.x,e.y))&&this.fx.embers(e.x+.8,e.y+.6,1)}let c=this.sight();this.light.update(n,e,c),this.ground.update(n,e,c),this.breaks.update(n,e,i.x,i.z,this.half.x*2,this.half.y*2),this.things.update(n,this.time,c),this.folk.update(n,t,this.time,e,this.picked),this.fx.update(e,this.floorAt),this.glow.update(n,i.x,i.z,this.half.x*2,i.dist)}alarm(e){this.post.final.uniforms.uFlash.value=e}render(){this.r.info.reset(),this.post.render(this.scene,this.cam)}},xx=`#1b1118`,K=e=>e.toFixed(1),Sx=7,Cx=(e=0,t=1)=>(Sx=Sx*16807%0x7fffffff,e+(t-e)*(Sx/0x7fffffff)),wx=(e,t,n,r,i,a,o=``)=>`<rect x="${K(e)}" y="${K(t)}" width="${K(n)}" height="${K(r)}" rx="${i}" fill="${a}" ${o}/>`,Tx=(e,t,n,r,i=``)=>`<circle cx="${K(e)}" cy="${K(t)}" r="${K(n)}" fill="${r}" ${i}/>`,q=(e,t=`none`,n=``)=>`<path d="${e}" fill="${t}" ${n}/>`,J=(e=4)=>`stroke="${xx}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"`,Ex=(e,t,n,r=0)=>`<g transform="translate(${K(e)} ${K(t)}) rotate(${r})">${n}</g>`,e5=(e,t,n,r,i=.2,a=.64)=>[[``,0,1],[`V`,1,0]].map(([o,s,c])=>`<linearGradient id="${e}${o}" x1="0" y1="0" x2="${s}" y2="${c}">${[[0,t],[i,t],[i,n],[a,n],[a,r],[1,r]].map(([e,t])=>`<stop offset="${e}" stop-color="${t}"/>`).join(``)}</linearGradient>`).join(``),t5=(e,t,n)=>`<radialGradient id="${e}"><stop offset="0" stop-color="${t}" stop-opacity=".95"/><stop offset=".45" stop-color="${n}" stop-opacity=".5"/><stop offset="1" stop-color="${n}" stop-opacity="0"/></radialGradient>`,n5=`<defs>${e5(`copper`,`#c4804f`,`#87472a`,`#4a2212`)}${e5(`brass`,`#e3b665`,`#9f6c2a`,`#5a3813`)}${e5(`iron`,`#666973`,`#35373e`,`#202126`,.12,.72)}${e5(`red`,`#cf5a3c`,`#8e2515`,`#4d0f08`)}${e5(`gold`,`#fff0a0`,`#ffb32c`,`#d8620f`,.2,.66)}${e5(`wheel`,`#4a3d33`,`#2a211b`,`#14100d`,.24,.72)}${t5(`amber`,`#ffd36a`,`#ffab2e`)}${t5(`redglow`,`#ff7a5a`,`#ff3a1e`)}</defs>`,r5=(e,t,n,r=`0 0 ${e} ${t}`)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}" viewBox="${r}">${n5}${n}</svg>`)}")`,i5=(e,t,n=4.5,r=!1)=>Tx(e,t,n,r?`#5d606b`:`#a8742c`,J(n*.5))+Tx(e-n*.28,t-n*.32,n*.34,r?`#b4b9c6`:`#f3d591`),a5=[`#4a2212`,`#87472a`,`#cf8d5c`],o5=[`#5a3813`,`#9f6c2a`,`#e8c078`],s5=[`#1b1c21`,`#36383f`,`#7d818d`],c5=(e,t,n)=>`<g fill="none" stroke-linejoin="round">${q(e,`none`,`stroke="${xx}" stroke-width="${t+8}"`)}${q(e,`none`,`stroke="${n[0]}" stroke-width="${t}"`)}${Ex(-t*.07,-t*.09,q(e,`none`,`stroke="${n[1]}" stroke-width="${K(t*.72)}"`))}${Ex(-t*.17,-t*.2,q(e,`none`,`stroke="${n[2]}" stroke-width="${K(t*.17)}"`))}</g>`,l5=(e,t,n)=>wx(e-n/4,t-n*.81,n/2,n*1.62,4,`url(#brass)`,J())+i5(e,t-n*.58,n*.11)+i5(e,t+n*.58,n*.11),u5=(e,t,n,r,i)=>`M${K(e+i)} ${K(t)}H${K(e+n-i)}L${K(e+n)} ${K(t+i)}V${K(t+r-i)}L${K(e+n-i)} ${K(t+r)}H${K(e+i)}L${K(e)} ${K(t+r-i)}V${K(t+i)}z`,d5=[`#7a7069`,`#48423f`,`#2a2523`],f5=[`#6b6e78`,`#33353c`,`#1c1d21`],p5=[`#e3b665`,`#9a6828`,`#553411`],m5=[`#3d3b42`,`#1f1d22`,`#110f12`],h5=[`#fff0a0`,`#ffb32c`,`#d8620f`],g5=[`#e5795c`,`#a32c18`,`#5c140b`],_5=(e,t,n,r,i,a=12,o=6)=>{let s=a*.75;return q(u5(e,t,n,r,a),i[2],J())+q(`M${K(e)} ${K(t+r-a)}V${K(t+a)}L${K(e+a)} ${K(t)}H${K(e+n-a)}L${K(e+n)} ${K(t+a)}L${K(e+n-o)} ${K(t+o+s)}L${K(e+n-o-s)} ${K(t+o)}H${K(e+o+s)}L${K(e+o)} ${K(t+o+s)}V${K(t+r-o-s)}z`,i[0])+q(u5(e+o,t+o,n-2*o,r-2*o,s),i[1])},v5=(e,t,n,r=``)=>r5(120,120,_5(3,3,114,114,e,t,n)+r),y5=[[3,3,1,1],[117,3,-1,1],[3,117,1,-1],[117,117,-1,-1]].map(([e,t,n,r])=>`<g transform="translate(${e} ${t}) scale(${n} ${r})">${q(`M-1 34V11L11 -1H34L26 10H17L10 17V26z`,`#9a6828`,J(3.6))}${q(`M1.500 28V12L12 1.500H28`,`none`,`stroke="${r>0?`#e3b665`:`#6b4418`}" stroke-width="2.600"`)}${i5(13,13,3.4)}</g>`).join(``),b5=[`M0 0V20M0 4L9 9M0 11L9 16`,`M0 20V0L10 8V20`,`M0 0V20M0 5L8 10L0 15`,`M0 0V20M0 0L9 7M9 0L0 7`,`M4 0V20M-3 6L11 13`,`M0 20V6L5 0L10 6V20M0 12H10`,`M0 0L9 10L0 20`],x5=(e,t,n,r=1)=>`<g transform="translate(${e} ${t}) scale(${r})">${[[`#ff6a12`,10,.28],[`#ff9a34`,4,1],[`#ffe2a6`,1.6,1]].map(([e,t,r])=>q(b5[n],`none`,`stroke="${e}" stroke-width="${t}" opacity="${r}" stroke-linecap="round" stroke-linejoin="round"`)).join(``)}</g>`,S5=(e,t,n)=>{let r=e=>`${K(Math.sin(e*Math.PI/180)*n)} ${K(-Math.cos(e*Math.PI/180)*n)}`;return`M${r(e)}A${n} ${n} 0 ${+(t-e>180)} 1 ${r(t)}`},C5=(e,t,n,r)=>Ex(e,t,`${Tx(0,0,n+4,xx)}${Tx(0,0,n,`url(#brass)`)}${Tx(0,0,n*.8,xx)}${Tx(0,0,n*.74,`#1a1310`)}${r.map((e,t)=>q(S5(-125+t*50+1.5,-75+t*50-1.5,n*.58),`none`,`stroke="${e}" stroke-width="${K(n*.2)}"`)).join(``)}`),w5=[`#c9301a`,`#e07a24`,`#c9b03a`,`#7fb24a`,`#7fb24a`],T5=[`#7fb24a`,`#c9b03a`,`#e07a24`,`#e05a1e`,`#c9301a`],E5=(e,t,n,r,i,a=0)=>{let o=``;for(let e=0;e<r*4;e++){let t=e%4,i=t===0||t===3?n*.8:n,a=(e+(t===1?-.12:t===2?.12:0))/(r*4)*Math.PI*2;o+=`${e?`L`:`M`}${K(Math.cos(a)*i)} ${K(Math.sin(a)*i)}`}let s=K(n*.3);return Ex(e,t,q(`${o}zM${s} 0A${s} ${s} 0 1 0 -${s} 0A${s} ${s} 0 1 0 ${s} 0z`,`url(#${i})`,`fill-rule="evenodd" ${J()}`)+Tx(0,0,n*.6,`none`,`stroke="${xx}" stroke-width="3" opacity=".45"`),a)};function e7(){let e=[[-136,34],[-102,58],[-68,80],[-34,100],[0,116],[34,100],[68,80],[102,58],[136,34]].map(([e,t])=>q(`M${e-16} 200H${e+16}V${196+t}L${e+8} ${206+t}H${e-8}L${e-16} ${196+t}z`,`url(#brassV)`,J())+(t>40?[0,1,2].filter(e=>236+e*20<192+t).map(t=>wx(e-7,236+t*20,14,8,1,`#ff8a24`,J(3))+wx(e-4,238+t*20,8,3,1,`#ffe2a0`)).join(``):``)).join(``);e+=q(`M-206 60L-196 4L-150 -60H150L196 4L206 60z`,`#26272c`,J(5))+q(`M-196 4L-150 -60H-88L-104 60H-206z`,`#33353c`)+q(`M-94 -50L-108 60M94 -50L108 60`,`none`,`stroke="${xx}" stroke-width="15"`)+q(`M-94 -50L-108 60M94 -50L108 60`,`none`,`stroke="#9f6c2a" stroke-width="8"`)+q(`M-34 -40H34L26 44H-26z`,`url(#brassV)`,J())+x5(-5,3,5,1.25)+[-160,-60,60,160].map(e=>i5(e,14,4.4,!0)).join(``),e+=q(`M-186 66H186L176 160L140 206H-140L-176 160z`,`#5b2e1a`,J(5))+q(`M-186 66H186L184 88H-184z`,xx,`opacity=".5"`)+q(`M-176 160L-140 206H140L176 160L150 190H-150z`,`#3a1b0e`);for(let t of[-1,1])e+=`<g transform="scale(${t} 1)">${c5(`M14 160L58 184H150L204 150V112`,26,o5)}${q(`M186 114L178 88H230L222 114z`,`url(#brass)`,J())}${wx(174,79,60,13,2,`url(#brass)`,J())}${q(`M186 79l8 -14 7 8 7 -16 8 15 8 -5 2 12z`,`#ff8a24`,J(3))}${q(`M194 79l6 -8 5 4 5 -8 5 12z`,`#ffe08a`)}</g>`;e+=Tx(-90,118,62,`url(#amber)`,`opacity=".5"`)+Tx(90,118,62,`url(#redglow)`,`opacity=".45"`)+C5(-90,118,42,w5)+C5(90,118,42,T5);for(let t of[-1,1])e+=`<g transform="scale(${t} 1)">${q(`M24 96L30 74L144 60L156 78L140 82L44 100z`,`url(#iron)`,J())}${i5(40,86,3.4)}</g>`;e+=q(`M-24 60H24L18 118L30 146L0 168L-30 146L-18 118z`,`url(#brass)`,J(4.6))+q(`M0 66V164M-30 146L0 128L30 146`,`none`,`stroke="${xx}" stroke-width="3" opacity=".55"`)+q(`M-19 66L-14 118L-24 142`,`none`,`stroke="#f3d591" stroke-width="3" opacity=".8"`),e+=_5(-222,32,444,40,f5,12,5)+q(`M-208 38H208M-208 66H208`,`none`,`stroke="#9f6c2a" stroke-width="2.600"`)+i5(-200,52,5)+i5(200,52,5)+x5(-176,44,0,.8)+x5(166,44,3,.8)+wx(-164,184,328,40,4,xx);for(let t of[-1,1])e+=`<g transform="scale(${t} 1)">${_5(150,177,28,54,p5,6,4)}</g>`;return r5(480,340,e,`-240 -8 480 340`)}var t7=e=>r5(100,100,q(u5(6,6,88,88,26),`url(#${e?`gold`:`brass`})`,J(5))+q(u5(16,16,68,68,20),e?`#4a1d08`:`#3a2b21`,J(4))+Tx(50,50,38,`url(#amber)`,`opacity="${e?.8:.28}"`)),n7=e=>{let t=e=>`M${16+e} 188V${66+e*.4}L${60+e*.6} ${16+e}H${156-e*.6}L${200-e} ${66+e*.4}V188z`;return r5(216,200,`<clipPath id="h">`+q(t(2))+`</clipPath>`+q(t(-13),e?`#9a6828`:`#48423f`,J(4.6))+q(`M4 186V62L52 5H164`,`none`,`stroke="${e?`#f3d591`:`#7a7069`}" stroke-width="3"`)+q(t(0),`#150b08`,J())+`<g clip-path="url(#h)">${Tx(108,198,e?175:130,`url(#amber)`,`opacity="${e?1:.55}"`)}${q(`M16 188l0 -26 14 10 10 -28 16 22 14 -36 18 30 16 -40 16 38 14 -26 18 30 12 -24 14 18 10 -10 20 14V188z`,e?`#ff7a1e`:`#a8431a`)}${q(`M16 188l0 -8 18 -4 12 -14 16 14 18 -20 16 18 16 -22 18 20 14 -14 18 16 16 -10 22 10V188z`,e?`#ffd35a`:`#e07a24`)}</g>`+_5(3,178,210,20,f5,6,4)+i5(16,188,3.6)+i5(200,188,3.6))},r7=[`#7b8a70`,`#3a4238`,`#1c211c`];function i7(){let e=e=>`<g transform="scale(${e} 1)">${q(`M0 1100V1006H92L122 978H384L420 1008H470V1100z`,r7[1],J(6))}${q(`M94 1010L124 982H382L418 1012H468L464 1021H414L379 991H128L98 1019z`,r7[0])}${q(`M130 996H378L400 1014V1036H112V1014z`,`#222820`,J(3.4))}${q(`M206 981V994M300 981V994M420 1036H466M120 1040V1080M400 1040V1080`,`none`,J(3.4))}</g>`,t=e=>`<g transform="translate(${e*470} 972) scale(${.68*e} .68)">${q(`M-66 0L-44 -14H44L66 0V10H-66z`,r7[0],J(5))}${q(`M-66 -2H66L72 40L58 90L34 130V160H-34V130L-58 90L-72 40z`,r7[1],J(6))}${q(`M-66 -2H-30L-40 46L-34 130L-58 90L-72 40z`,`#5c6854`)}${q(`M66 -2H34L42 46L34 130L58 90L72 40z`,`#1f251f`)}${q(`M-70 2H70L64 32H-64z`,`#5c6854`,J(5))}${q(`M-54 46L-14 56L-18 72L-48 64zM54 46L14 56L18 72L48 64z`,`#a8ff5a`,J(5))}${q(`M-60 34L-8 48V58L-58 48zM60 34L8 48V58L58 48z`,r7[0],J(4.6))}${q(`M-10 50H10L16 80L0 90L-16 80z`,r7[0],J(5))}${q(`M-14 88L-52 86L-40 104L-10 100zM14 88L52 86L40 104L10 100z`,`#5c6854`,J(4.6))}${q(`M-24 110L-18 150M0 104V156M24 110L18 150`,`none`,J(5))}</g>`;return r5(1060,180,o7+`<ellipse cx="0" cy="1050" rx="400" ry="140" fill="url(#gg)" opacity=".4"/>`+Tx(-470,1010,70,`url(#gg)`,`opacity=".6"`)+Tx(470,1010,70,`url(#gg)`,`opacity=".6"`)+e(-1)+e(1)+t(-1)+t(1)+q(`M-104 1100L-84 1030L-52 1000H52L84 1030L104 1100z`,`#262d25`,J(5))+q(`M-80 1034L-50 1006H50L80 1034`,`none`,`stroke="${r7[0]}" stroke-width="4"`),`-530 900 1060 180`)}var a7=(e,t,n,r)=>`<radialGradient id="${e}" cx=".5" cy=".36" r=".68"><stop offset="0" stop-color="${t}"/><stop offset=".5" stop-color="${n}"/><stop offset="1" stop-color="${r}"/></radialGradient>`,o7=`<defs>${t5(`gg`,`#d8ff9a`,`#5fe04a`)}${a7(`ember`,`#ffb05a`,`#c4501a`,`#5a1c08`)}${a7(`night`,`#9aa8b8`,`#4a5666`,`#1c232c`)}${a7(`crystal`,`#e9ffc4`,`#5fd046`,`#0f4a1e`)}</defs>`,s7=(e,t)=>r5(100,100,o7+Ex(50,50,Tx(0,0,49,xx)+Tx(0,0,44,e[1])+q(S5(-150,40,41),`none`,`stroke="${e[0]}" stroke-width="5"`)+q(S5(70,190,41),`none`,`stroke="${e[2]}" stroke-width="5"`)+Tx(0,0,36,xx)+Tx(0,0,33,`url(#${t})`)+q(`M-22 -15A27 27 0 0 1 22 -15Q0 -5 -22 -15z`,`#fff`,`opacity=".28"`)));function c7(e,t,n,r){let i=e/t,a=Array.from({length:t*t},()=>[Cx(-.34,.34)*i,Cx(-.34,.34)*i]),o=a.map(()=>n[Math.floor(Cx(0,n.length))]),s=(e,n)=>(n+t)%t*t+(e+t)%t,c=(e,t)=>{let n=a[s(e,t)];return[e*i+n[0],t*i+n[1]]},l=wx(0,0,e,e,0,r);for(let e=-1;e<=t;e++)for(let n=-1;n<=t;n++){let t=[c(n,e),c(n+1,e),c(n+1,e+1),c(n,e+1)],r=t.reduce((e,t)=>e+t[0],0)/4,i=t.reduce((e,t)=>e+t[1],0)/4,a=o[s(n,e)];l+=q(`M${t.map(([e,t])=>`${K(e+(r-e)*.07)} ${K(t+(i-t)*.07)}`).join(`L`)}z`,a,`stroke="${a}" stroke-width="4" stroke-linejoin="round"`)}return r5(e,e,l)}function l7(){let e=document.documentElement.style,t=[],n=(n,r)=>{e.setProperty(`--${n}`,r),t.push(`var(--${n})`)};n(`iron`,v5(f5,16,6)),n(`ironbox`,v5(f5,16,6,y5)),n(`blk`,v5(m5,14,5)),n(`stone`,v5(d5,16,7)),n(`bronze`,v5(p5,16,7)),n(`molt`,v5(h5,16,7)),n(`redhot`,v5(g5,16,7)),n(`frame`,r5(120,120,_5(3,3,114,114,d5,30,10)+q(u5(19,19,82,82,20),`#1b191e`,J()))),n(`window`,r5(120,120,_5(3,3,114,114,p5,30,8)+i5(60,10,3.6,!0)+i5(17,20,3.6,!0)+i5(103,20,3.6,!0)+i5(17,100,3.6,!0)+i5(103,100,3.6,!0))),n(`king`,e7()),n(`oct`,t7(!1)),n(`oct-on`,t7(!0)),n(`hearth`,n7(!1)),n(`hearth-on`,n7(!0)),n(`dial-good`,r5(100,100,C5(50,50,45,w5))),n(`dial-bad`,r5(100,100,C5(50,50,45,T5))),n(`needle`,r5(100,100,q(`M46 57L50 22L54 57z`,`#ffd9a0`,J(3))+Tx(50,50,6,`#9aa0ae`,J(3)))),n(`wheel`,r5(24,38,wx(0,0,24,38,3,`url(#wheel)`)+wx(0,18,24,1.6,0,xx,`opacity=".35"`))),n(`roof`,r5(420,104,c5(`M-20 78H440`,26,s5)+c5(`M-20 44H440`,12,a5)+l5(210,78,26))),n(`bench`,i7()),n(`moss`,v5(r7,16,7));let r=[`#f0a25a`,`#a84a1a`,`#4d1c08`],i=[`#c3c8d2`,`#5d6472`,`#2a2f39`],a=[`#ffe08a`,`#c08a2a`,`#5f3c10`],o=[`#ff8a6a`,`#b02a14`,`#4d0f08`],s=[`#d8ffb0`,`#4fae3a`,`#17501e`];n(`orb-fire`,s7(r,`ember`)),n(`orb-gold`,s7(a,`night`)),n(`orb-red`,s7(o,`night`)),n(`orb-green`,s7(s,`night`)),n(`orb-lit`,s7(s,`crystal`)),n(`orb-iron`,s7(i,`night`)),n(`orb-bell`,s7(a,`ember`)),n(`orb-hot`,s7(o,`ember`)),n(`lantern`,r5(72,96,`<g transform="translate(-16 -134)">${q(`M34 160H70L80 178V202L68 214H36L24 202V178z`,`#e03a1c`,J(4.6))}${q(`M52 172c10 11 11 17 11 23a11 11 0 0 1-22 0c0-6 4-8 11-23z`,`#ffd9a0`)}${q(`M41 160V214M63 160V214M24 188H80`,`none`,`stroke="${xx}" stroke-width="4.600"`)}${q(`M28 162L38 146H66L76 162z`,`url(#iron)`,J())}${wx(30,212,44,11,2,`url(#iron)`,J())}${q(`M52 146v-8`,`none`,J(5))}</g>`)),n(`gears`,r5(300,240,E5(150,128,92,13,`copper`,5)+E5(248,50,44,9,`iron`,14))),n(`runes`,r5(76,32,x5(8,5,1,1.1)+x5(34,5,4,1.1)+x5(58,5,2,1.1))),n(`wall`,c7(420,6,[`#231d22`,`#282127`,`#2c242a`,`#201a1f`],`#120e12`)),n(`cracks`,r5(150,60,q(`M0 22l24-8 18 10 22-14 30 8 20-12 36 16M30 60l12-36 24 20 8 16M94 18l-6 24 22 18M114 6l12 34 24-10M0 44l30-6`,`none`,`stroke="${xx}" stroke-width="2.600" opacity=".34"`))),n(`chain`,r5(14,28,`<g fill="none"><path d="M7 -7v14M7 21v14" stroke="${xx}" stroke-width="8"/><path d="M7 -7v14M7 21v14" stroke="#5d606b" stroke-width="3.400"/><rect x="2.800" y="4.500" width="8.400" height="19" rx="4.200" stroke="${xx}" stroke-width="5.600"/><rect x="2.800" y="4.500" width="8.400" height="19" rx="4.200" stroke="#8d92a0" stroke-width="2.400"/></g>`));let c=document.createElement(`i`);c.style.cssText=`position: fixed; left: 0; top: 0; width: 1px; height: 1px; opacity: .01; pointer-events: none; z-index: -1`,c.style.backgroundImage=t.join(`, `),document.body.append(c)}var u7=(e,t)=>`#${[1,3,5].map(n=>Math.max(0,Math.min(255,Math.round(parseInt(e.slice(n,n+2),16)*t))).toString(16).padStart(2,`0`)).join(``)}`;function d7(e){let t=l3[Math.floor(e.look/9)%l3.length],n=u7(t,.62),r=u7(t,.82),i=u7(c3[e.look%c3.length],.8),a=e.fighter?`#7c8290`:i,o=`#c98a62`,s=Math.floor(e.look/63)%3==0,c=e=>`<g transform="translate(3 0) scale(${e} 1)">${q(`M-65 -40H-21L-25 -20H-61z`,`#fff3d6`,J())}</g>`;return`<svg class="foreman" viewBox="-190 -190 380 350" aria-hidden="true">${q(`M-170 170C-176 90 -130 44 -70 30H80C140 44 180 90 178 170z`,u7(i,.62),J(6))}${q(`M-170 170C-176 90 -130 44 -70 30L-96 170zM178 170C180 90 140 44 80 30L110 170z`,i,J())}
${q(`M-84 -40C-108 40 -84 128 -36 158L-10 140L4 168L22 140L48 158C92 128 112 40 88 -40z`,r,J(6))}${q(`M-84 -40C-104 20 -96 74 -74 112C-70 60 -62 20 -50 -6z`,t)}${q(`M88 -40C108 20 98 80 78 116C76 60 66 20 56 -6z`,n)}${q(`M-56 30C-52 70 -44 100 -32 130M-26 40C-24 80 -18 104 -8 128M30 40C28 80 22 104 14 128M60 30C56 70 48 100 38 130`,`none`,`stroke="${xx}" stroke-width="4" stroke-linecap="round" opacity=".6"`)}
${q(`M-78 -78H82V-14C80 14 -76 14 -78 -14z`,o,J(5))}${q(`M-78 -78H82V-62H-78z`,xx,`opacity=".35"`)}${q(`M-92 -40C-104 -44 -106 -14 -86 -12zM96 -40C108 -44 110 -14 90 -12z`,o,J())}
${q(`M-70 -66L-14 -54L-18 -38L-72 -46z`,t,J(4.6))}${q(`M74 -72L20 -54L24 -38L78 -52z`,t,J(4.6))}${c(1)}${Tx(-36,-30,7,xx)}${s?q(`M18 -44L70 -48L68 -14L26 -12z`,`#26272c`,J())+q(`M18 -44L-10 -72M70 -46L88 -62`,`none`,`stroke="${xx}" stroke-width="7"`):c(-1)+Tx(40,-30,7,xx)}
${q(`M4 0C-20 -10 -60 -2 -98 30C-70 40 -30 38 4 20C38 38 78 40 106 30C68 -2 28 -10 4 0z`,t,J(5))}${q(`M-22 -36C-28 0 -14 12 4 12S36 0 30 -36C22 -46 -14 -46 -22 -36z`,`#b5704a`,J(5))}${q(`M-10 -28C-14 -14 -10 -6 -4 -2`,`none`,`stroke="#eab48c" stroke-width="6" stroke-linecap="round"`)}
${q(`M-100 -74L-88 -128L-52 -168H56L92 -128L104 -74z`,a,J(6))}${q(`M-100 -74L-88 -128L-52 -168H-22L-34 -74z`,`#fff`,`opacity=".16"`)}${q(`M104 -74L92 -128L56 -168H34L46 -74z`,xx,`opacity=".32"`)}${q(`M-22 -168H28L38 -74H-34z`,`#9f6c2a`,J(5))}${_5(-112,-92,228,28,p5,8,5)}${[-94,-60,66,98].map(e=>i5(e,-78,4.4,!0)).join(``)}
${q(u5(-23,-144,52,52,15),`#35373e`,J(5))}${Tx(3,-118,17,`#ffe9a8`,J())}${Tx(-3,-124,6,`#fff`)}${e.fighter&&!e.hat?f7:e.hat?`<g transform="translate(3 -76) scale(5.200) translate(-24 -22)" stroke="${xx}" stroke-width="1.100" stroke-linejoin="round" fill="none">${(u3[e.hat]??``).replaceAll(`stroke-width="5"`,`stroke-width="2.400"`)}</g>`:``}</svg>`}var f7=q(`M-96 -96C-140 -104 -160 -140 -152 -182C-136 -150 -116 -140 -88 -130zM100 -96C144 -104 164 -140 156 -182C140 -150 120 -140 92 -130z`,`#f2ead8`,J(5)),p7=`<svg class="fist" viewBox="1344 518 104 86" aria-hidden="true">${q(`M1356 556C1366 528 1420 524 1438 548L1440 572H1352z`,`#a8704c`,J(5))}${[6,0,0,5].map((e,t)=>wx(1350+t*23,552+e,24,46-e,11,`#c98a62`,J(4.6))+q(`M${1356+t*23} ${571+e}v-6`,`none`,`stroke="#eab48c" stroke-width="4.600" stroke-linecap="round"`)).join(``)}</svg>`,m7=e=>`${Math.floor(Math.max(0,e)/60)}:${String(Math.floor(Math.max(0,e)%60)).padStart(2,`0`)}`,Y=e=>document.querySelector(e),h7=(e,t)=>{e.was!==t&&(e.was=t,e.innerHTML=t)},g7=(e,t)=>{let n=String(Math.max(0,Math.floor(e))).padStart(t,`0`),r=n.search(/[1-9]|.$/);return[...n].map((e,t)=>`<i${t<r?` class="dim"`:``}>${e}</i>`).join(``)},_7=(e,t)=>`${e} ${t}${e===1?``:`s`}`,v7=e=>e.split(` `)[0],y7=[`Calm`,`Grumbling`,`Cross`,`Furious`,`Coming down`],b7={water:[`water`,`It never stops, and it wrecks the drill fast. A plug or a hole ahead of it holds it back. Press the cave with the plug, and it is stone.`],lava:[`lava`,`Dynamite a few squares ahead of it leaves a hole that swallows it. It burns planks, but not stone.`],blast:[`your own dynamite`,`It hurts everything in its circle, the drill too.`],fire:[`burning air`,`Bad air creeps along until it finds a torch, or the drill. A plug holds it back, a closed cave ends it.`],gas:[`bad air`,`An open cave leaks for ever. Plug the tunnel, then close the cave. A shout gets them out of it.`],left:[`the drill leaving without them`,`Stubborn and greedy dwarfs may need a shout after the bell. Ring while everybody is still close.`],goblin:[`goblins`,`Close a den before anyone digs in, and keep three or four fighters near the drill.`],spider:[`spiders`,`They are weak but quick. Close the nest, or let water or lava do the work for you.`],bones:[`skeletons`,`They get up once after they fall, unless water or lava got them.`],rocks:[`the mountain itself`,`When it is coming down, it is time to be gone. Ring the bell before that.`],sapper:[`goblin diggers`,`They come when the mountain is cross. Leave sooner, or keep fighters by the drill.`],dragon:[`the dragon`,`It wakes when somebody takes the barrel. Clear the way home first, and ring as soon as the barrel is in the drill.`]},x7={pit:`Oops!`,water:`Flushed!`,lava:`Cooked!`,fire:`Toasted!`,blast:`Boom!`,gas:`Choked!`,cold:`Frozen!`,rocks:`Bonk!`},S7={[j.FLOOR]:[222,178,118],[j.PIT]:[30,22,22],[j.DIRT]:[84,60,40],[j.STONE]:[80,78,90],[j.HARD]:[46,54,80],[j.COPPER]:[226,104,48],[j.SILVER]:[212,224,240],[j.GOLD]:[255,204,50],[j.GEM]:[90,226,255],[j.BASALT]:[60,34,32],[j.GLASS]:[96,58,146],[j.WALL]:[150,96,50],[j.BLOCK]:[190,188,202],[j.HOME]:[255,194,28],[j.EDGE]:[18,16,24],[j.GATE]:[130,156,190],[j.ICE]:[170,224,244],[j.SOLID]:[122,122,132]},C7=`How cross the mountain is. The crosser, the more trouble, and at the end it comes down on the drill. Time makes it worse, so does dynamite. Closed caves make it better.`,w7=`The fee of the drill. The first gold from every floor goes in here.`,T7=[`vault`,`mushrooms`,`lost`,`empty`],E7=class{busy=!0;h;g=null;floats=[];spare=[];pins=new Map;names=new Map;news=[];bannerT=0;infoT=0;hintT=0;tool=null;tipOf=null;pressing=!1;map;image=null;hues={};mapT=0;blink=0;run=null;hatFor=null;constructor(t){this.h=t,l7(),Y(`#ui`).innerHTML=`<div id="hud" hidden>
      <div id="names"></div><div id="floats"></div><div id="pins"></div>
      <i id="roof"></i>
      <section id="stats"><div class="stat" id="s-dwarfs" data-say="Diggers in the mine">${H(`dwarf`)}<b></b></div><div class="stat press" id="s-guards" data-act="fighters" role="button" data-say="Fighters">${H(`guard`)}<b></b></div><div class="stat gold" id="s-gold" data-say="Your gold. It comes along to the next floor.">${H(`gold`)}<b></b></div></section>
      <section id="fee"><div id="where"></div><div class="eye" id="s-lift" data-say="How much the drill can still take. If it breaks, nobody goes anywhere."><i class="needle"></i><em></em></div><div class="eye" id="mood" data-say="${C7}"><i class="needle"></i><em></em></div><div id="tube" data-say="${w7}"><i></i><b></b></div></section>
      <button id="bell" data-act="ring"><u>${H(`bell`)}<b></b></u><span></span></button>
      <div id="run"><button data-act="pause" data-say="Stop time, and go on again. Key: Space" aria-label="Stop time"></button><button data-act="speed" data-say="Normal, double or half speed. Key: F" aria-label="Speed"></button><button data-act="mute" data-say="Sound on or off. Key: M" aria-label="Sound"></button><button data-act="menu" data-say="Menu. Key: Esc" aria-label="Menu">${H(`menu`)}</button></div>
      <section id="left"><div id="task" hidden></div><div id="alarms"></div></section>
      <div id="teller"><div class="hole"></div><b></b></div><div id="news"></div><div id="banner"></div><div id="mapbox"><canvas id="map" title="Press to go there"></canvas></div>
      <footer id="foot"><div id="info"></div><div id="tools">${e.map(e=>`<button class="tool" data-tool="${e.id}" aria-label="${e.name}"><span class="head">${H(e.id)}<i class="cool"></i><kbd>${e.key}</kbd><b></b></span><em>${e.name}</em></button>`).join(``)}</div><div id="box" hidden>${[...n,...i].map(e=>`<button class="kit" data-tool="${e}" aria-label="${l[e].name}">${H(e)}<em>${l[e].name}</em><b></b></button>`).join(``)}</div></footer>
      <div id="label" hidden></div><button id="medal" data-act="badge" hidden></button></div><div id="card" hidden></div><div id="page" hidden></div><div id="tip" hidden></div>`,this.map=Y(`#map`).getContext(`2d`),Y(`#ui`).addEventListener(`click`,e=>this.press(e));let r=e=>e.target.closest(`[data-tool],[data-say]`);Y(`#hud`).addEventListener(`pointerover`,e=>{e.pointerType!==`touch`&&(this.tipOf=r(e),this.tip())}),Y(`#hud`).addEventListener(`pointerout`,e=>{this.tipOf&&e.relatedTarget instanceof Node&&this.tipOf.contains(e.relatedTarget)||(this.tipOf=null,this.tip())}),Y(`#alarms`).addEventListener(`pointerdown`,()=>{this.pressing=!0});for(let e of[`pointerup`,`pointercancel`])addEventListener(e,()=>{this.pressing=!1});let a=e=>{let n=this.g;if(!n||!e.buttons)return;let r=Y(`#map`).getBoundingClientRect(),i=this.mapFrame(n);t.go(i.x+(e.clientX-r.left)/r.width*i.w,i.y+(e.clientY-r.top)/r.height*i.h)};Y(`#map`).addEventListener(`pointerdown`,a),Y(`#map`).addEventListener(`pointermove`,a)}edge={top:112,low:140};fit(){let e=innerWidth,t=innerHeight,n=matchMedia(`(pointer: coarse)`).matches,r=e<700?`tall`:t<460?`flat`:e<1180||t<600||n&&e<1240?`mid`:`wide`,i=document.documentElement;for(let e of[`wide`,`mid`,`tall`,`flat`])i.classList.toggle(e,e===r);i.classList.toggle(`slim`,r!==`wide`);let a=r===`wide`?Math.max(.5,Math.min(1.1,.54*Math.min(e/1920,t/940)))*(li.big?1.4:1):r===`tall`?Math.min(1.25,e/390):r===`flat`?Math.min(1,e/800):Math.min(1.3,e/860);i.style.setProperty(`--u`,`${a.toFixed(3)}px`),this.edge=r===`wide`?{top:128*a,low:190*a}:{top:r===`tall`?150*a:74*a,low:120*a}}star=null;starred=``;lead(e){return this.star=oe(e)??this.star}lean(e,t=!0){return e?`<div class="lean">${d7(e)}${t?`<span class="who"><b>MGD</b><small>Most Greedy Dwarf</small></span>`:``}</div>`:``}tip(){let e=Y(`#tip`),t=this.tipOf,n=this.g;if(!t||!n||!t.isConnected||!t.offsetWidth||this.busy){e.hidden=!0;return}let r=t.dataset,i=`<p>${r.say??``}</p>`;if(r.tool){let e=l[r.tool],t=n.price(e.id),a=n.cool[e.id]??0;i=`<b>${e.name}</b><em>${t?`${t} gold, key ${e.key}`:`Free, key ${e.key}`}</em><p>${e.text}</p>${a>.5?`<p class="no">Ready in ${Math.ceil(a)}.</p>`:n.gold<t?`<p class="no">You need ${t-n.gold} more gold.</p>`:``}`}r.act===`ring`&&n.setup.shift?i=`<b>The clock</b><p>${n.setup.shift.secs?`The shift ends when this runs out.`:`This one goes on until the drill breaks.`}</p>`:r.act===`ring`&&(i=`<b>The bell</b><em>Key B</em><p>${n.bell?`Everybody is running home. Press again to leave at once, with whoever is in the drill.`:n.owed?n.setup.prize&&n.paid>=n.setup.quota?`You are not leaving without the barrel.`:`The drill moves when it has its fee: ${n.setup.quota-n.paid} more gold.`:`Everybody runs home, and the drill leaves a little later. Who is not in it stays here for good.`}</p>`),h7(e,i),e.hidden=!1;let a=t.getBoundingClientRect(),o=e.offsetWidth,s=e.offsetHeight,c=a.top>innerHeight/2,u=a.left+a.width/2-o/2,d=c?a.top-s-12:a.bottom+12;e.style.transform=`translate(${Math.round(Math.max(8,Math.min(innerWidth-o-8,u)))}px, ${Math.round(Math.max(8,Math.min(innerHeight-s-8,d)))}px)`}key(e){(e===`enter`||e===`escape`)&&document.querySelector(e===`enter`?`#page .main`:`#page [data-act=close], #page [data-act=home], #page [data-act=nohat]`)?.click()}press(e){let t=e.target.closest(`button, [data-act]`);if(!t||t.hasAttribute(`disabled`))return;let n=t.dataset,r=this.h;if(n.tool)r.tool(n.tool===this.tool?null:n.tool);else if(n.sure&&!t.classList.contains(`sure`)){let e=t.innerHTML;r.click(),t.classList.add(`sure`),t.textContent=n.sure,setTimeout(()=>{t.classList.remove(`sure`),t.innerHTML=e},3e3)}else if(n.carry)r.click(`pick`),r.carry(n.carry);else if(n.fix)r.fix(n.fix,Number(n.x),Number(n.y));else if(n.x)r.click(),r.go(Number(n.x),Number(n.y));else if(n.find){let e=n.find;m(e)?(r.click(`pick`),this.hatFor=e,this.run&&this.camp(this.run)):r.take(e)}else if(n.who&&this.hatFor){let e=this.hatFor;this.hatFor=null,r.take(e,Number(n.who))}else if(n.way)r.click(`pick`),r.down(n.way);else if(n.start)r.click(`pick`),r.start(n.start);else if(n.check){r.click();let e=n.check,i=li[e]=!li[e];t.classList.toggle(`on`,i),t.setAttribute(`aria-checked`,String(i)),this.shiftBest(),fi()}else if(n.set){r.click();let[e,i]=n.set.split(`:`);Object.assign(li,{[e]:i===`true`?!0:i===`false`?!1:/^[\d.]+$/.test(i)?Number(i):i}),(e===`sound`||e===`music`)&&(li.mute=!1),this.shiftBest(),fi(),r.settingsChanged();for(let e of t.parentElement.children)e.classList.toggle(`on`,e===t)}else switch(n.act){case`pause`:r.pause();break;case`fighters`:r.fighters();break;case`speed`:r.speed();break;case`ok`:r.learned();break;case`ring`:r.ring();break;case`mute`:r.mute();break;case`menu`:r.click(),this.menu();break;case`close`:r.click(),r.close();break;case`quit`:r.click(),r.menu();break;case`giveup`:r.click(),r.giveUp();break;case`nohat`:r.click(),this.hatFor=null,this.run&&this.camp(this.run);break;case`home`:r.click(),this.title(this.day);break;case`shift`:r.click(),this.shiftPage();break;case`badges`:r.click(),this.badgePage();break;case`badge`:this.medalT=Math.min(this.medalT,.3);break;case`sets`:r.click(),this.page(`<section class="panel"><div class="sets">${this.sets()}</div><div class="row"><button class="big main" data-act="home">Back</button></div></section>`,`menu mid`);break;case`relearn`:I.learned=[],fi(),r.click(`pick`),t.textContent=`Done. They will come back.`}}page(e,t){let n=Y(`#page`),r=n.className===t&&!n.hidden,i=n.scrollTop;n.className=t,n.innerHTML=e,n.hidden=!1,this.busy=!0,n.scrollTop=r?i:0,this.tip(),this.label(``,0,0)}close(){Y(`#page`).hidden=!0,this.busy=!1}pick(e,t){return`<div class="pick">${t.map(([t,n])=>`<button data-set="${e}:${t}" class="${li[e]===t?`on`:``}">${n}</button>`).join(``)}</div>`}day=``;title(e){this.day=e,Y(`#hud`).hidden=!0,this.card(null,!1),this.run=null;let t=hi.find(e=>e.mode===`down`),n=hi.find(e=>e.mode===`today`),r=hi.find(e=>e.mode===`shift`),i=I.today?.id===e?I.today:null,a=I;this.page(`<div class="titles"><h1 class="warn-sign"><span>Don't dig</span><span>there!</span></h1><p class="sub">Dragons stole the dwarfs' gold and beer. The dwarfs want it back.</p></div>
      <div class="go">${t?`<button class="big main" data-carry="down">Carry on<small>${t.note}</small></button><button class="iron" data-start="down" data-sure="Forget the old crew?">New crew</button>`:`<button class="big main" data-start="down">${H(`lift`)}${a.deepest?`Go down again`:`Go down`}</button>`}</div>
      ${a.top?`<div class="hard"><span>How hard a mountain, for a new crew</span>${this.pick(`hard`,Array.from({length:a.top+1},(e,t)=>[t,t?`+${t}`:`Normal`]))}</div>`:``}
      <div class="go two three">${n?`<button class="iron" data-carry="today">${H(`time`)}<span>Today's mountain<small>Carry on: ${n.note}</small></span></button>`:`<button class="iron" data-start="today">${H(`time`)}<span>Today's mountain<small>${i?`Your best today: floor ${i.floor}, ${i.gold} gold`:`The same one for everybody, and a new one tomorrow`}</small></span></button>`}<button class="iron" data-act="shift">${H(`dwarf`)}<span>The long shift<small>${r?`Carry on: ${r.note}`:`One mountain, one clock, all the gold you can dig`}</small></span></button><button class="iron" data-act="sets">${H(`gear`)}<span>Settings<small>Sound, picture, lessons</small></span></button><button class="iron" data-act="badges">${H(`medal`)}<span>Badges<small>${gr.filter(e=>a.badges[e.id]).length} of ${gr.length}</small></span></button></div>
      ${a.deepest?`<p class="record">${a.wins?`<b>${a.wins}</b> ${a.wins===1?`barrel`:`barrels`} brought home`:`Deepest so far: <b>floor ${a.deepest}</b> of 8`}. Most gold from one crew: <b>${a.gold}</b></p>`:``}`,`title`)}badgePage(){let e=e=>I.badges[e.id]??0,t=t=>e(t)?2:Math.min(1,(I.most[t.of]??0)/t.goal),n=[...gr].sort((e,n)=>t(n)-t(e)),r=gr.filter(e).length,i=gr.reduce((t,n)=>t+e(n),0);this.page(`<section class="panel"><h1>${H(`medal`)} Badges</h1><p>${r?`You have ${r} of ${gr.length}${i>r?`, and ${i} in all`:``}.`:`None yet. The mine is that way.`} You can earn every one of them again in every run.</p><ul class="medals">${n.map(e=>this.badge(e,!0)).join(``)}</ul><div class="row"><button class="big main" data-act="home">Back</button></div></section>`,`menu`)}badge(e,t){let n=I.badges[e.id]??0,r=Math.min(e.goal,I.most[e.of]??0);return`<li class="${n?`got`:``}"><i class="disc">${H(e.icon)}</i><span><b>${e.name}${n?` <em class="times">x${n}</em>`:``}</b>${e.text}${n||!t||e.goal<2?``:`<u><i style="transform:scaleX(${(r/e.goal).toFixed(3)})"></i></u><small>Best run: ${r.toLocaleString(`en`)} of ${e.goal.toLocaleString(`en`)}</small>`}</span></li>`}won(e){let t=gr.filter(t=>e.medals?.includes(t.id));return t.length?`<h2>${t.length>1?`Badges from this run`:`A badge from this run`}</h2><ul class="medals">${t.map(e=>this.badge(e,!1)).join(``)}</ul>`:``}medalT=0;medals=[];medal(e){this.medals.push(e)}stepMedal(e){let t=Y(`#medal`);if(this.medalT>0)return this.medalT-=e,this.medalT<=.3&&t.classList.remove(`on`),this.medalT<=0&&(t.hidden=!0),!1;let n=this.medals.shift();return n?(t.innerHTML=`<i class="disc">${H(n.icon)}</i><span><small>${(I.badges[n.id]??1)>1?`Badge`:`New badge`}</small><b>${n.name} <em class="times">x${I.badges[n.id]??1}</em></b></span>`,t.hidden=!1,t.offsetWidth,t.classList.add(`on`),this.medalT=5,!0):!1}shiftPage(){let e=hi.find(e=>e.mode===`shift`);this.page(`<section class="panel"><h1>The long shift</h1><p>One big mountain. No fee, no floors, no going home early. Dwarfs keep coming out of the drill, and they dig wherever they like. Keep them alive, keep the drill in one piece, and get out as much gold as you can.</p>
      <div class="sets"><div class="set"><span>How long</span>${this.pick(`mins`,[[5,`5 min`],[10,`10 min`],[20,`20 min`],[0,`Endless`]])}</div><div class="set"><span>How bad</span>${this.pick(`level`,k.map(e=>[e.id,e.name]))}</div><button class="check${li.grow?` on`:``}" data-check="grow" role="checkbox" aria-checked="${li.grow}"><i></i><span><b>Growing mountain</b>It starts small. Wherever they dig, there is more of it, and it gets worse the further they go.</span></button></div><p id="shift-best"></p>${e?`<p>You left one half way: ${e.note}.</p>`:``}
      <div class="row">${e?`<button class="big main" data-carry="shift">Carry on</button><button class="iron" data-start="shift" data-sure="Forget the old one?">New shift</button>`:`<button class="big main" data-start="shift">Start digging</button>`}<button class="iron" data-act="home">Back</button></div></section>`,`menu mid`),this.shiftBest()}shiftBest(){let e=document.querySelector(`#shift-best`),t=I.shift[we(li.level,li.mins,li.grow)];e&&(e.innerHTML=`${k.find(e=>e.id===li.level).text} ${t?`Your best: <b>${t}</b> gold.`:`You have not tried this one yet.`}`)}shiftEnd(e,t){Y(`#hud`).hidden=!0,this.card(null,!1),this.run=null;let n=e.fallen,r=e.count,i=oe(e.crew),a=(e,t)=>`<li><b>${e}</b> ${t}</li>`,o=n.slice(-20).reverse();this.page(`<section class="panel ${e.won?`won`:`lost`}"><h1>${e.why}</h1><p>${e.won?`${m7(e.time)} of digging, and the drill still stands.`:`After ${m7(e.time)}.`}</p>${e.won?``:this.blame(e)}
      <p class="score">${H(`gold`)}<b>${e.total}</b> gold${e.total>t?`<em>New best!</em>`:`<small>Best: ${t}</small>`}</p>
      ${i?.mined?`<div class="crew mgd"><div class="mate">${d3(i)}<span><b>${i.name}</b><small>MGD, dug up ${i.mined} gold</small></span></div></div>`:``}
      <ul class="tally">${a(r.dug,`squares dug`)}${a(r.plugged,`caves closed`)}${a(r.chests,`chests opened`)}${a(r.slain,`monsters beaten`)}${r.tricks?a(r.tricks,`of them by the mountain`):``}${a(e.crew.length,`still digging`)}${a(n.length,`lost`)}</ul>${this.won(e)}
      ${n.length?`<h2>In memory of${n.length>o.length?` the last ${o.length}`:``}</h2><ul class="grave">${o.map(e=>`<li>${H(`skull`)}<span><b>${e.name}</b> ${e.how}, after ${m7(e.t)}.</span></li>`).join(``)}</ul>`:`<h2>Nobody was lost. Nobody will believe you.</h2>`}
      <div class="row"><button class="big main" data-start="shift">Another shift</button><button class="iron" data-act="shift">Change it</button><button class="iron" data-act="quit">First page</button></div></section>`,`menu`)}sets(){let e=[0,.25,.5,.8,1].map(e=>[e,e?`${e*100}%`:`Off`]);return`<h2>Settings</h2><div class="set"><span>Sound</span>${this.pick(`sound`,e)}</div><div class="set"><span>Music</span>${this.pick(`music`,e)}</div><div class="set"><span>Shaking</span>${this.pick(`shake`,[[1,`On`],[0,`Off`]])}</div><div class="set"><span>Picture</span>${this.pick(`quality`,[[`auto`,`Automatic`],[0,`Fast`],[1,`Good`],[2,`Best`]])}</div><div class="set"><span>Text</span>${this.pick(`big`,[[!1,`Normal`],[!0,`Large`]])}</div><div class="set"><span>Lessons</span>${this.pick(`tips`,[[!0,`On`],[!1,`Off`]])}</div><button class="plain" data-act="relearn">Show all lessons again</button>`}menu(){let n=this.g,i=this.run;n&&!n.over&&this.page(`<section class="panel"><h1>${n.setup.shift?n.setup.name:`Floor ${n.setup.floor+1}: ${n.setup.name}`}</h1><div class="row"><button class="big main" data-act="close">Keep digging</button><button class="iron" data-act="quit">Save and leave</button><button class="iron" data-act="giveup" data-sure="Really? Press again">${n.setup.shift?`End the shift`:`Give up`}</button></div>${i?this.owned(i):``}<div class="halves"><div class="sets">${this.sets()}</div><div class="keyed"><h2>Keys</h2><ul class="keys">${[[`Drag right, or W A S D`,`move the view`],[`Wheel`,`zoom`],[`1 to 5`,`pick a tool`],...n.has(`bomb`)?[[`4 again`,`next thing in the dynamite box`]]:[],...n.has(`guard`)?[[`5 again`,`outposts`],[`G`,`pick all your fighters`]]:[],[`Right click`,n.has(`shout`)?`put the tool away, or shout if there is none in your hand`:`put the tool away`],[`Space`,`stop time`],[`T`,`go to the worst trouble`],...n.setup.shift?[]:[[`B`,`ring the bell`]],[`H`,`go to the drill`],[`F`,`normal, double or half speed`],[`M`,`sound on or off`]].map(([e,t])=>`<li><kbd>${e}</kbd>${t}</li>`).join(``)}</ul></div></div><h2>Tools</h2><ul class="help">${[...e,...t,...r].filter(e=>n.has(e.id)).map(e=>`<li>${H(e.id)}<span><b>${e.name}</b>${e.cost?` ${n.price(e.id)} gold`:``} <kbd>${e.key}</kbd><br>${e.text}</span></li>`).join(``)}</ul></section>`,`menu`)}owned(e){let t=Object.keys(e.got).filter(e=>!m(e)&&![`beer`,`purse`,`lift`].includes(e));return t.length?`<ul class="owned">${t.map(t=>`<li>${H(t)}<span><b>${p[t].name}${e.got[t]>1?` ×${e.got[t]}`:``}</b>${p[t].text}</span></li>`).join(``)}</ul>`:``}shaft(e){return`<ol class="shaft">${Array.from({length:8},(t,n)=>{let r=e.path[n],i=n===e.floor&&e.at!==`over`;return`<li${r?` style="--rock:#${vx[r][0].toString(16).padStart(6,`0`)}"`:``} class="${r?e.at===`over`&&!e.won&&n===e.path.length-1?`fell`:`past`:i?`here`:``}">${i?`<i class="drill">${H(`lift`)}</i>`:``}<b>${n+1}</b>${r?H(ee[r].icon):n===7?H(`beer`):``}<span>${r?ee[r].name:i?`Next`:n===7?`The bottom`:``}</span></li>`}).join(``)}</ol>`}mate(e,t,n,r){let i=y[e.habit],a=e.hat?u[e.hat].name:e.fighter?[`Fighter`,`Veteran`,`Champion`][e.level-1]:i.name||(e.floors?_7(e.floors,`floor`):`New here`);return`<${r?`button`:`div`} class="mate${n.joined.includes(e.name)?` new`:``}" ${r?`data-who="${t}"`:``} title="${e.hat?u[e.hat].text:e.fighter?`${e.kills} beaten`:i.text} ${e.dug?`Has dug ${e.dug}.`:``}">${d3(e)}<span><b>${e.name}</b><small>${a}</small></span></${r?`button`:`div`}>`}camp(e){this.run=e,Y(`#hud`).hidden=!0,this.card(null,!1);let t=e.fallen.filter(t=>t.floor===e.floor-1),n=this.hatFor,r=be(e),i=n&&m(n)?Se(e,n):[],a=e.crew.length;n?this.page(`<section class="panel camp"><h1>${H(n)} Who wears it?</h1><p>${p[n].text}</p><div class="crew">${e.crew.map((t,n)=>i.includes(t)?this.mate(t,n,e,!0):``).join(``)||`<p>Nobody has a free head.</p>`}</div><div class="row"><button class="iron" data-act="nohat">Back</button></div></section>`,`camp mid`):this.page(`<div class="campsite">${this.shaft(e)}<section class="panel camp"><header><h1>${e.floor===7?`One floor to go`:`Floor ${e.floor} is behind you`}</h1><div class="purse">${H(`gold`)}<b>${e.gold}</b></div><div class="purse">${H(`lift`)}<b>${e.lift}</b><small>/${e.liftMax}</small></div></header>
      ${t.length?`<p class="gone">${H(`skull`)}<span>${this.graves(t)}</span></p>`:`<p class="gone fine">Everybody made it.</p>`}
      <div class="board">${this.lean(this.lead(e.crew))}${p7}<h2 class="over">${r?`Somebody left things here<small>Take one</small>`:`The rest costs gold<small>Nobody is forcing you</small>`}</h2><div class="finds">${e.offer.map(t=>{let n=p[t],i=e.taken.includes(t),a=he(e,t),o=xe(e,t),s=t===`purse`?`${ye(e)} gold. Nobody asks.`:n.text;return`<button class="find${i?` had`:``}" data-find="${t}" ${o?``:`disabled`}><span class="hearth">${H(t)}</span><b>${n.name}</b><p>${s}</p><strong>${i?`${H(`tick`)} Yours`:r?`Take it`:`${H(`gold`)}${a}`}</strong></button>`}).join(``)}</div></div>
      <h2>${e.ways.length>1?`Two ways down. Pick one.`:`The way down`}</h2><div class="ways">${e.ways.map(t=>{let n=ee[t];return`<button class="way" data-way="${t}"${r&&e.offer.some(t=>xe(e,t))?` data-sure="Go without taking anything?"`:``}>${H(n.icon)}<span><b>${n.name}</b><small class="bad">${n.bad}</small><small class="good">${n.good}</small></span></button>`}).join(``)}</div>
      <h2>The crew, ${a}</h2><div class="crew">${e.crew.map((t,n)=>this.mate(t,n,e,!1)).join(``)}</div></section></div>`,`camp`)}graves(e){return`${e.slice(0,6).map(e=>`<b>${e.name}</b> ${e.how}`).join(`. `)}${e.length>6?`. And ${e.length-6} more`:``}.`}end(e,t){Y(`#hud`).hidden=!0,this.card(null,!1),this.run=e;let n=e.fallen,r=e.count,i=(e,t)=>`<li><b>${e}</b> ${t}</li>`;this.page(`<div class="campsite">${this.shaft(e)}<section class="panel ${e.won?`won`:`lost`}"><h1>${e.won?`You got your beer back!`:e.why}</h1><p>${e.won?`${_7(e.crew.length,`dwarf`)} rode home with the stolen beer, and with all the gold they could carry. It was empty by the third floor.`:`Floor ${e.floor+1} of 8, after ${m7(e.time)}. The dragon still has your beer.`}</p>${e.won?``:this.blame(e)}
      <p class="score">${H(`gold`)}<b>${e.total}</b> gold${t.gold?`<em>New best!</em>`:`<small>Best: ${I.gold}</small>`}${t.deep&&!e.won?`<em>Deepest yet!</em>`:``}</p>${t.opened?`<p class="blame">A harder mountain is open now: <b>+${t.opened}</b>. Pick it on the first page.</p>`:``}
      <ul class="tally">${i(r.dug,`squares dug`)}${i(r.plugged,`caves closed`)}${i(r.chests,`chests opened`)}${i(r.slain,`monsters beaten`)}${r.tricks?i(r.tricks,`of them by the mountain`):``}${i(n.length,`lost`)}</ul>${this.won(e)}
      ${e.won?`<div class="crew">${e.crew.map((t,n)=>this.mate(t,n,e,!1)).join(``)}</div>`:``}
      ${n.length?`<h2>In memory of</h2><ul class="grave">${n.map(e=>`<li>${H(`skull`)}<span><b>${e.name}</b> ${e.how}, floor ${e.floor+1}${e.dug?`, after ${_7(e.dug,`square`)}`:``}.</span></li>`).join(``)}</ul>`:`<h2>${e.won?`Nobody was lost. The dwarfs will never know how close it was.`:`Everyone got out. They are already digging somewhere else.`}</h2>`}
      <div class="row"><button class="big main" data-start="${e.kind}">${e.won?`Rob another dragon`:`Try again`}</button><button class="iron" data-act="quit">First page</button></div></section></div>`,`camp`)}blame(e){let t={},n=e.fallen.filter(t=>t.floor===e.floor),r=e.lift<=0;if(r)Object.assign(t,e.harm);else for(let e of n)t[e.doom]=(t[e.doom]??0)+1;let i=Object.entries(t).filter(([e])=>b7[e]).sort((e,t)=>t[1]-e[1]),a=i.reduce((e,t)=>e+t[1],0);if(!i.length)return``;let[o,s]=i[0],[c,l]=b7[o],u=s/a;return`<p class="blame">${r?u>.95?`All the damage to the drill came from`:u>.5?`Most of the damage to the drill came from`:`The worst of the damage to the drill came from`:u>.5?`Most of them were lost to`:`More were lost to one thing than to any other:`} <b>${c}</b>. ${l}</p>`}card(e,t){let n=Y(`#card`);if(document.querySelectorAll(`.want`).forEach(e=>e.classList.remove(`want`)),!e){n.hidden=!0;return}let r=e.text,i=r.tool?`<ol><li class="${this.tool===r.tool?`done`:`now`}">Pick <b>${l[r.tool].name}</b> below${t||matchMedia(`(pointer: coarse)`).matches?``:` (or press ${l[r.tool].key})`}.</li><li class="${this.tool===r.tool?`now`:``}">${r.step}</li></ol>`:``;h7(n,`<div class="box">${this.lean(this.star)}${p7}<div class="face">${H(r.icon)}</div><div><h2>${e.title}</h2><p>${t&&r.finger?r.finger:r.text}</p>${i}<div class="row">${r.tool?`<button class="plain" data-act="ok">Skip</button>`:`<button class="big" data-act="ok">Got it</button>`}</div></div></div>`),n.hidden=!1,r.tool&&this.tool!==r.tool&&Y(`[data-tool="${r.tool}"]`).classList.add(`want`),r.look&&document.querySelector(r.look)?.classList.add(`want`)}play(e,t){this.g=e,this.run=t,this.hatFor=null,this.close(),this.star=null,this.teller(e),Y(`#hud`).hidden=!1;for(let e of this.floats)this.drop(e);this.floats=[];for(let e of this.news)e.el.remove();this.news=[];for(let e of[...this.pins.values(),...this.names.values()])e.remove();this.pins.clear(),this.names.clear(),Y(`#banner`).className=``,this.medals=[],this.medalT=0,Y(`#medal`).hidden=!0,this.label(``,0,0);let n=Y(`#map`),r=vx[e.setup.theme].map((e,t)=>{let n=t===3?1.2:.34;return[Math.min(255,(e>>16)*n),Math.min(255,(e>>8&255)*n),Math.min(255,(e&255)*n)]});this.hues={[j.FLOOR]:r[3],[j.DIRT]:r[0],[j.STONE]:r[1],[j.HARD]:r[2]},this.image=null;let i=this.mapFrame(e);n.style.aspectRatio=`${i.w} / ${i.h}`;for(let t of document.querySelectorAll(`[data-tool]`))t.hidden=!e.has(t.dataset.tool);let a=!!e.setup.shift,o=(e,t)=>{Y(e).dataset.say=t};o(`#s-gold`,a?`Gold to spend. Spending it does not lower your score.`:`Your gold. It comes along to the next floor.`),o(`#mood`,a?`How much of the shift is left.`:C7),o(`#tube`,a?`Your score: all the gold they have brought up. The bar is full when you beat your best.`:w7),h7(Y(`#where`),a?`<b>${e.setup.name}</b>`:`<b>Floor ${e.setup.floor+1}</b> ${e.setup.name}`),this.setTool(null),a&&e.time<1?this.banner(e.setup.name,``,`Dig up all you can. They will not stop, so you stop them.`):e.time<1&&this.banner(e.setup.name,``,`Floor ${e.setup.floor+1}. ${ee[e.setup.theme].bad}.`)}teller(e){let t=this.lead([...e.people(),...e.aboard]);if(!t)return;let n=`${t.name}${t.hat}${t.fighter}`;n!==this.starred&&(this.starred=n,Y(`#teller .hole`).innerHTML=d7(t)),h7(Y(`#teller b`),`MGD`),Y(`#teller`).dataset.say=`MGD, the Most Greedy Dwarf: whoever has dug the most gold. Now ${t.name}, with ${t.mined??0}.`}setTool(e){this.tool=e;for(let t of document.querySelectorAll(`[data-tool]`))t.classList.toggle(`on`,t.dataset.tool===e||!!e&&t.classList.contains(`tool`)&&l[e].under===t.dataset.tool);let t=a(e);Y(`#box`).hidden=!t;for(let e of document.querySelectorAll(`#box .kit`))e.hidden=!t?.includes(e.dataset.tool)||!this.g?.has(e.dataset.tool);e&&!this.tipOf?this.info(`<b>${l[e].name}</b> ${l[e].text}`,4):this.infoT=.01}note(e,t=3){this.info(e,t)}sound(){h7(Y(`[data-act=mute]`),H(li.mute?`mute`:`sound`)),Y(`[data-act=mute]`).classList.toggle(`on`,li.mute)}running(e,t){h7(Y(`[data-act=pause]`),H(e?`play`:`pause`)),Y(`[data-act=pause]`).classList.toggle(`on`,e),h7(Y(`[data-act=speed]`),`<b>${t}×</b>`),Y(`#hud`).classList.toggle(`paused`,e)}info(e,t){h7(Y(`#info`),e),Y(`#info`).className=`on`,this.infoT=t,this.hintT=0}hint(e){h7(Y(`#info`),e),Y(`#info`).className=`on no`,this.infoT=0,this.hintT=2.2}banner(e,t=``,n=``){let r=Y(`#banner`);r.innerHTML=`<b>${e}</b>${n?`<span>${n}</span>`:``}`,r.className=``,r.offsetWidth,r.className=`on ${t}`,this.bannerT=3.4}tell(e,t=``){let n=document.createElement(`p`);for(n.className=t,n.innerHTML=e.replace(/^(<svg.*?<\/svg>)?(.*)$/s,`$1<span>$2</span>`),Y(`#news`).prepend(n),this.news.unshift({el:n,t:0});this.news.length>5;)this.news.pop().el.remove()}float(e,t,n,r,i,a,o=0,s=0){if(this.floats.length>34)return;let c=this.spare.pop()??Y(`#floats`).appendChild(document.createElement(`span`));c.textContent=e,c.className=t,c.hidden=!1,this.floats.push({el:c,id:o,x:n,y:r,up:s,t:0,life:i,rise:a})}drop(e){e.el.hidden=!0,this.spare.push(e.el)}event(e,t,n){switch(t.k){case`say`:if(n){for(let e of this.floats)e.id===t.id&&(e.t=e.life);this.float(t.text,`say`,0,0,1.7,0,t.id,1.6)}break;case`dug`:n&&t.gold>=5&&this.float(`${t.wash&&t.gold>=15?`Washed! `:``}+${t.gold}`,`coin${t.gold>=20?` much`:``}${e.paid<e.setup.quota?` fee`:``}`,t.x,t.y,.9,1.1,0,.9);break;case`pay`:case`chest`:this.float(`+${t.gold}`,`coin much`,t.x,t.y,1.6,1.5,0,.8),this.tell(`${H(`gold`)}${t.k===`chest`?`A chest`:t.why===`loot`?`Taken back`:t.why===`found`?`A cave opened`:t.why===`closed`?`A cave closed`:`A reward`}: <b>${t.gold} gold</b>`,`good`);break;case`trick`:this.float(`${x7[t.by]??``} +${t.gold}`,`coin much`,t.x,t.y,1.8,1.6,0,1);break;case`sealed`:{let n=e.caves[t.cave];this.banner(e.knows(n)?`${n.name} is closed`:`Whatever that was, it is closed now`,`good`,t.gold?`Closed for good. ${t.gold} gold.`:e.knows(n)?`Closed for good.`:`You will never know.`);break}case`scout`:{let n=e.caves[t.cave],r=x[n.kind];e.knows(n)?this.tell(`${H(`eye`)}<b>${n.name}</b>: ${r.name.toLowerCase()}`,r.danger?`bad`:`good`):this.tell(`${H(`eye`)}<b>A dark cave.</b> ${b[e.feel(n)].text}`,``);break}case`breach`:{let n=e.caves[t.cave],r=n.kind,i={dwarf:`${t.who} dug into it.`,blast:`That was the dynamite.`,gas:`Burning air blew the wall open.`,crack:`The rock gave way.`,digger:`Goblin diggers broke into it.`,other:``}[t.by];if(!x[r].danger){this.banner(n.name,`good`,r===`vault`?`Somebody left a chest in here.`:r===`mushrooms`?`Two dwarfs were living in here. They want a job.`:r===`empty`?e.chests.some(e=>e.cave===n.id)?`Nobody home. They forgot a chest.`:`Nobody home. All that fuss for nothing.`:`The lost patrol joins you, and brings 40 gold.`);break}this.banner({lake:`The water is loose!`,lava:`The lava is loose!`,gas:`Bad air is leaking out!`,goblins:`Goblins!`,spiders:`Spiders!`,crypt:`The dead are awake!`,hoard:`Quiet now. It is asleep.`,lair:`Shhh! A dragon is asleep in here.`,crystal:`Look at all those gems!`,frost:`That is cold!`}[r],r===`crystal`?`good`:`bad`,r===`crystal`?`Digging in there shakes the ceiling.`:r===`frost`?`It freezes water and lava. And beards.`:r===`lair`?`It wakes up when somebody takes its gold.`:`${n.name}. ${i}`),(r===`crystal`||r===`frost`||r===`lair`)&&this.tell(`${H(`eye`)}<b>${n.name}</b>: ${i}`,`bad`);break}case`grow`:this.tell(`${H(`lift`)}The mountain goes on in the <b>${t.way}</b>.`),e.grown===1&&this.banner(`The mountain grows`,`good`,`There is more of it wherever they dig.`);break;case`nojob`:this.tell(`${H(`gold`)}Nobody could get that done. Here are your ${t.gold} gold.`,`bad`);break;case`fort`:this.banner(t.gun?`${t.name} has a cannon`:`${t.name} is open`,`good`,t.gun?`It shoots by itself. Press it to fire dwarfs out of it.`:e.guards.length>2?`Fighters will walk their rounds here.`:`Now it needs fighters.`);break;case`ruin`:this.banner(`${t.name} is gone`,`bad`,t.gun?`And so is the cannon.`:``);break;case`built`:t.tool!==`post`&&t.tool!==`cannon`&&this.tell(`${H(t.tool)}${t.tool===`gate`?`The gate is up. Press it to open it.`:t.tool===`charge`?`The charge is planted. Press it to light it.`:`The pitfall is ready.`}`);break;case`raid`:this.banner(`Goblins are digging in`,`bad`,e.setup.shift?`They are coming for the drill.`:`The mountain sent them. They are coming for the drill.`);break;case`visit`:this.banner(`${_[t.breed].name}!`,`bad`,`It wants the gold on the drill. ${_[t.breed].text}`);break;case`sneak`:this.tell(`${H(`foes`)}${t.n>1?`Kobolds`:`A kobold`} came up through the floor.`,`bad`);break;case`theft`:this.float(`-${t.gold}`,`coin much`,t.x,t.y,1.6,1.5,0,.8),this.banner(t.chest?`That was our chest!`:`Stop the kobold!`,`bad`,`It is running off with ${t.gold} gold.`);break;case`gone`:t.gold&&this.tell(`${H(`foes`)}A kobold got away with <b>${t.gold} gold</b>.`,`bad`);break;case`crack`:this.banner(`The rock is giving way!`,`bad`,`Plug one of the lit squares.`);break;case`mood`:t.level===4?this.banner(`The mountain is coming down!`,`bad`,`Get out of here. Soon it will fall on the drill.`):this.tell(`${H(`temper`)}The mountain is <b>${y7[t.level].toLowerCase()}</b>.`,`bad`);break;case`quota`:this.banner(e.setup.prize?`The drill is paid. Now the barrel.`:`The drill is paid`,`good`,e.setup.prize?`It is under the dragon.`:`Ring the bell to leave. Or stay: from now on the gold is yours.`);break;case`vein`:this.tell(`${H(`gold`)}Something moved in the rock: <b>new ore</b>`,`good`);break;case`clock`:this.banner(t.left===60?`One minute left`:`Ten seconds!`,`good`,t.left===60?`Get the last gold out.`:``);break;case`bell`:this.banner(`Everybody home!`,`good`,`Who is not in the drill stays here.`);break;case`beer`:this.banner(`${v7(t.name)} has the barrel!`,`good`,`Get it to the drill. Something big just woke up.`);break;case`saved`:{this.float(`Dong!`,`coin much`,t.x,t.y,1.5,1.2,0,1);let n=e.miners.find(e=>e.id===t.id)??e.guards.find(e=>e.id===t.id);n&&this.tell(`${H(`bucket`)}The bucket saved <b>${n.name}</b>. Once.`,`good`);break}case`died`:this.tell(`${H(`skull`)}<b>${t.name}</b> ${t.how}.`,`bad`);break;case`nest`:this.banner(`Nest destroyed`,`good`);break;case`wake`:{let n=e.foes.find(e=>e.kind===`dragon`&&!e.asleep&&Math.hypot(e.x-t.x,e.y-t.y)<1);n?.young?this.banner(`${_[n.breed??`fire`].name} awake!`,`bad`,`It is coming for the drill. ${_[n.breed??`fire`].text}`):this.banner(`The dragon is awake!`,`bad`);break}case`slain`:t.kind===`dragon`&&this.banner(`${t.name.startsWith(`The`)?t.name:`The ${t.name.toLowerCase()}`} is dead!`,`good`,`${t.gold} gold.`);break;case`level`:{let n=e.guards.find(e=>e.id===t.id);n&&this.tell(`${H(`guard`)}<b>${n.name}</b> is now a ${n.level===3?`champion`:`veteran`}.`,`good`);break}case`sign`:t.came||this.hint(`Nobody could find a way there.`)}}frame(e,t,n,r){let i=(e,t,n)=>{e.style.transform=`translate(${t.toFixed(1)}px, ${n.toFixed(1)}px)`};for(let a of this.floats){if(a.t+=n,a.t>=a.life){this.drop(a);continue}if(a.id){let t=e.miners.find(e=>e.id===a.id)??e.guards.find(e=>e.id===a.id);if(!t){a.t=a.life;continue}let n=eb.spot(t,r);a.x=n.x,a.y=n.z}let o=t.screen(a.x,a.y,a.up+a.rise*a.t);i(a.el,o.x,o.y),a.el.style.opacity=String(Math.min(1,(a.life-a.t)*4))}this.floats=this.floats.filter(e=>e.t<e.life);let a=innerWidth,o=innerHeight,s=new Set;for(let n of e.over?[]:e.alarms.slice(0,8)){let r=this.fix(e,n);s.add(n.key);let c=this.pins.get(n.key);c||(c=document.createElement(`button`),c.innerHTML=`<i></i>${H(n.kind)}${r?H(r):``}`,this.pins.set(n.key,c),Y(`#pins`).append(c));let l=t.screen(n.x,n.y,n.kind===`dragon`?4:n.kind===`lift`?4.6:2),u=a-40,d=this.edge.top,f=o-this.edge.low,p=l.x>40&&l.x<u&&l.y>d&&l.y<f,m=p&&r&&!this.tool;if(c.className=`pin lv${n.level}${p?``:` far`}${m?` act`:``}`,m?(c.dataset.fix=r,c.dataset.say=r===`plug`?`Press to plug it.`:`Press to shout here.`):(delete c.dataset.fix,delete c.dataset.say),c.dataset.x=String(n.x),c.dataset.y=String(n.y),p)i(c,l.x,l.y);else{let e=a/2,t=o/2,n=l.x-e,r=l.y-t,s=Math.min((n>0?u-e:e-40)/Math.max(1,Math.abs(n)),(r>0?f-t:t-d)/Math.max(1,Math.abs(r)));i(c,e+n*s,t+r*s),c.style.setProperty(`--turn`,`${Math.atan2(r,n)}rad`)}}for(let[e,t]of this.pins)s.has(e)||(t.remove(),this.pins.delete(e));for(let n of e.caves){let r=(e.knows(n)||n.sealed&&n.seen&&n.open)&&t.rig.dist<40?t.screen(n.x,n.y+n.r+.9):null,a=this.names.get(n.id);if(!r?.on){a&&(a.remove(),this.names.delete(n.id));continue}a||(a=document.createElement(`span`),this.names.set(n.id,a),Y(`#names`).append(a));let o=n.sealed?`safe`:x[n.kind].danger?n.open?`open`:`bad`:`good`;a.className!==o&&(a.className=o,a.innerHTML=`${n.sealed?H(`tick`):``}${n.name}`),i(a,r.x,r.y)}this.bannerT>0&&(this.bannerT-=n)<=0&&(Y(`#banner`).className=``),this.infoT>0&&(this.infoT-=n)<=0&&this.hintT<=0&&(Y(`#info`).className=``),this.hintT>0&&(this.hintT-=n)<=0&&(Y(`#info`).className=``),this.stepMedal(n)&&this.h.medal();for(let e of this.news)e.t+=n,e.t>9&&e.el.classList.add(`old`);e.bell&&(h7(Y(`#bell b`),String(e.bell.t>0?Math.ceil(e.bell.t):0)),h7(Y(`#bell span`),`Go now<small>${e.aboard.length} aboard</small>`))}fix(e,t){return(t.kind===`dig`||t.kind===`late`)&&e.has(`shout`)?`shout`:t.kind===`crack`&&e.has(`plug`)?`plug`:``}slow(t,n,r){this.tipOf&&this.tip();let i=t.setup,o=(e,t)=>{h7(Y(`#s-${e} b`),String(t))};o(`dwarfs`,g7(t.miners.length,2)),o(`guards`,g7(t.guards.length,2)),Y(`#s-guards`).hidden=!t.has(`guard`)&&!t.guards.length,Y(`#s-guards`).dataset.say=this.army(t),o(`gold`,g7(t.gold,4)),this.teller(t);let s=t.lift.hp/t.lift.max,c=e=>`${Math.round(e*125)*2-125}deg`;Y(`#s-lift`).style.setProperty(`--turn`,c(s)),h7(Y(`#s-lift em`),`Drill ${Math.ceil(t.lift.hp)}`),Y(`#s-lift`).classList.toggle(`low`,s<.5);let l=i.quota-t.paid,u=!t.owed,d=Y(`#tube`);d.classList.toggle(`full`,l<=0),Y(`#tube i`).style.transform=`scaleX(${Math.min(1,t.paid/Math.max(1,i.quota)).toFixed(3)})`,h7(Y(`#tube b`),l>0?`${t.paid} / ${i.quota}`:i.prize&&!t.beer?t.miners.some(e=>e.beer)?`Bring the barrel home`:`Fetch the barrel`:`The rest is yours`);let f=Y(`#bell`);if(f.classList.toggle(`ready`,u&&!t.bell),f.classList.toggle(`rung`,!!t.bell),t.bell||(h7(Y(`#bell b`),``),h7(Y(`#bell span`),u?`Go home`:`Not yet`)),Y(`#mood`).style.setProperty(`--turn`,c(Math.min(1,t.temper/10))),h7(Y(`#mood em`),y7[t.mood]),Y(`#fee`).dataset.level=String(t.mood),i.shift){let{secs:e}=i.shift,n=I.shift[i.id]??0,r=Math.max(0,e-t.time),a=m7(e?Math.ceil(r):t.time),o=e>0&&r<=60;d.classList.toggle(`full`,n>0&&t.score>n),Y(`#tube i`).style.transform=`scaleX(${(n?Math.min(1,t.score/n):0).toFixed(3)})`,h7(Y(`#tube b`),n&&t.score<=n?`${t.score} / ${n}`:`${t.score} gold`),Y(`#mood`).style.setProperty(`--turn`,c(e?1-r/e:0)),h7(Y(`#mood em`),a),Y(`#fee`).dataset.level=o?`3`:`0`,f.classList.remove(`ready`),h7(Y(`#bell span`),a)}for(let n of e){if(!t.has(n.id))continue;let e=Y(`[data-tool="${n.id}"]`),r=t.cool[n.id]??0,i=t.price(n.id);h7(e.querySelector(`b`),i?g7(i,1):``),e.classList.toggle(`poor`,t.gold<i),e.style.setProperty(`--cool`,String(r>0?r/t.coolTime(n.id):0))}if(!Y(`#box`).hidden)for(let e of a(this.tool)??[]){let n=Y(`#box [data-tool="${e}"]`),r=t.price(e);h7(n.querySelector(`b`),String(r)),n.classList.toggle(`poor`,t.gold<r)}let p=Y(`#task`);p.hidden=!r,r&&h7(p,`${H(r.icon)}<span>${r.text}</span>`);let m=!matchMedia(`(pointer: coarse)`).matches&&!I.learned.includes(`space`),h=(t.cool.shout??0)>0;this.pressing||h7(Y(`#alarms`),(t.over?[]:t.alarms.slice(0,5)).map((e,n)=>{let r=this.fix(t,e);return`<div class="warn"><button class="alarm lv${e.level}" data-x="${e.x}" data-y="${e.y}"><i class="lamp"></i>${H(e.kind)}<span>${e.text}${m&&!n?`<small>Press T to look</small>`:``}</span></button>${r?`<button class="do${r===`shout`?h?` poor`:``:t.gold<t.price(`plug`)?` poor`:``}" data-fix="${r}" data-x="${e.x}" data-y="${e.y}" data-say="${r===`plug`?`Plug it from here.`:`Shout there, without going.`}" aria-label="${r===`plug`?`Plug it`:`Shout there`}">${H(r)}</button>`:``}</div>`}).join(``)),(this.mapT+=1)%2==0&&this.drawMap(t,n)}army(e){if(!e.guards.length)return`Fighters. You have none yet.`;let t=t=>e.guards.filter(t).length,n=t(e=>e.post>=0);return`Fighters: ${[[t(e=>e.post<0&&!e.base),`at the drill`],...e.forts.map(e=>[t(t=>t.post<0&&t.base===e.id),`at ${e.name}`]),...n?[[n,`standing guard`]]:[]].map(([e,t])=>`${e} ${t}`).join(`, `)}. Press to pick them all, then a tunnel, an outpost or the drill to send them there. Key: G`}mapFrame(e){let t=e.x1-e.x0+1,n=e.y1-e.y0+1;if(!e.setup.shift?.grow)return{x:0,y:0,w:t,h:n};let r=e.setup.recipe.w/e.setup.recipe.h,i=Math.max(t,Math.round(n*r)),a=Math.max(n,Math.round(t/r));return{x:e.x0-(i-t>>1),y:e.y0-(a-n>>1),w:i,h:a}}drawMap(e,t){let n=this.mapFrame(e),r=this.map.canvas;this.image&&this.image.width===n.w&&this.image.height===n.h||(r.width=n.w,r.height=n.h,this.image=this.map.createImageData(n.w,n.h));let i=this.image.data,a=e.setup.dark;this.blink^=1;let o=(e,t,r)=>{let a=((Math.round(t)-n.y)*n.w+Math.round(e)-n.x)*4;i[a]=r[0],i[a+1]=r[1],i[a+2]=r[2]};for(let t=0;t<n.h;t++)for(let r=0;r<n.w;r++){let o=r+n.x,s=t+n.y,c=(t*n.w+r)*4;if(o<0||s<0||o>=e.w||s>=e.h){let e=S7[j.EDGE];i[c]=e[0],i[c+1]=e[1],i[c+2]=e[2],i[c+3]=255;continue}let l=e.at(o,s),u=e.rock[l],d=e.shows(l),f=this.hues[u]??S7[u];M(u)?e.hollow(l)?f=[8,6,10]:d?e.water[l]>.15?f=[60,150,230]:e.lava[l]>.05?f=[255,96,20]:e.gas[l]>.15&&(f=[160,200,60]):f=this.hues[j.DIRT]:e.braced[l]&&(f=[150,170,205]);let p=a&&!d&&!e.braced[l]?.4:1;i[c]=f[0]*p,i[c+1]=f[1]*p,i[c+2]=f[2]*p,i[c+3]=255}for(let t of e.miners)o(t.x,t.y,t.late?[255,255,80]:[120,255,120]);for(let t of e.forts)for(let[e,n]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])o(t.x+e,t.y+n,t.gun?[255,150,40]:[230,190,110]);for(let t of e.guards)o(t.x,t.y,[255,255,255]);for(let t of e.foes)(e.shows(e.cell(t))||t.lead||t.kind===`sapper`)&&o(t.x,t.y,[255,40,40]);if(this.blink){for(let t of e.alarms)if(t.level>=3)for(let[n,r]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])t.x+n>0&&t.y+r>0&&t.x+n<e.w&&t.y+r<e.h&&o(t.x+n,t.y+r,[255,255,80])}this.map.putImageData(this.image,0,0);let s=t.rig,c=s.dist,l=c*t.aspect;this.map.strokeStyle=`rgba(255,243,220,.9)`,this.map.lineWidth=1,this.map.strokeRect(s.x-l/2-n.x,s.z-c/2-n.y,l,c)}holding(e,t,r,i,a,o,s,c,l){let u=(e,t=0)=>({html:e,id:-1,wait:t});if(s)return u(`${s.n?`<b>${_7(s.n,`square`)}</b><p>${s.on?`${s.gold} gold.`:`Taken away.`}</p>`:``}${s.why?`<p class="no">${s.why}</p>`:``}`);if(c.length){let t=e.setup.dark?null:c.map(t=>e.behind(t)).find(t=>t&&!(e.knows(t)&&!x[t.kind].danger));return u(`<b>${_7(c.length,`square`)}</b>${t?`<p class="no">This leads into ${e.knows(t)?x[t.kind].what:`a dark cave${t.seen?`. ${b[e.feel(t)].text}`:``}`}${e.knows(t)?`, and they will go.`:` They will go.`}</p>`:``}<p>Let go to put the sign up.</p>`)}let d=t===`plug`?e.closable(r,i):null;if(d){let t=d.open?e.shutting(d):null,n=e.gapsOf(d).length,r=e.gapPrice(d),i=Math.min(n,Math.floor(e.gold/r));if(n)return u(`<b>Close ${e.knows(d)?d.name:`this cave`}</b><p>${_7(n,`square`)}, ${n*r} gold. ${t&&!t.all?`Only the wall of the cave. It closes once what ran out of it is gone.`:`${t?.out?`That includes what ran out of it. `:``}It turns grey and stands still, for good.`}${d.open?` Pays ${e.prizeOf(d)}.`:``}</p>${i<n?`<p class="no">${i?`You have gold for ${i}. Those nearest to a dwarf come first.`:`You need ${r} gold.`}</p>`:``}${l&&i?`<p>Press again to do it.</p>`:``}`)}let f=r>0&&i>0&&r<e.w-1&&i<e.h-1,p=f?e.refuse(t,r,i):null;if(p)return u(`<p class="no">${p}</p>`,.3);if(n.includes(t)&&e.handle(r,i))return this.describe(e,r,i,a,o);if(t===`shout`||t===`bomb`||t===`stick`){let n=t===`shout`?e.shoutSize():t===`stick`?.9:e.up(`powder`)?2.9:1.9,a=e.miners.filter(e=>Math.hypot(e.x-r,e.y-i)<=n).length+(t===`shout`?0:e.guards.filter(e=>Math.hypot(e.x-r,e.y-i)<=n).length);return u(a?t===`shout`?`<b>${_7(a,`dwarf`)} will hear it</b>`:`<p class="no">${_7(a,`dwarf`)} too close.${e.has(`shout`)?` You have 3 seconds to shout.`:``}</p>`:``)}if(t===`charge`||t===`gate`||t===`trap`)return u(`<p>The nearest dwarf goes and does it.</p>`,.4);if(t===`post`||t===`cannon`){let n=e.fort(r,i);return u(`<p>${n?`A cannon for ${n.name}: ${e.costAt(t,r,i)} gold.`:`The nearest dwarf builds it. ${t===`cannon`?`The cannon reaches as far as the circle.`:`The fighters walk about as far as the circle.`}`}</p>`,.4)}if(t===`guard`&&f){let t=e.fortNear(r,i);if(t)return u(`<p>Hire one for <b>${t.name}</b>.</p>`)}if(t===`plug`&&f&&e.plugged(e.at(r,i)))return u(`<p>Press to take the plug away.</p>`);let m=this.describe(e,r,i,a,o);return m.wait?u(``):m}describe(e,t,n,r,i){let a=(e,t,n)=>e.map(e=>{let n=eb.spot(e,1);return{u:e,d:Math.hypot(n.x-r,(n.z-t-i)*.8)}}).filter(e=>e.d<n).sort((e,t)=>e.d-t.d)[0]?.u,s=e=>e.hat?`<p>${u[e.hat].name}. ${u[e.hat].text}</p>`:``,c=e=>e?`${_7(e,`floor`)} behind them.`:``,d=a(e.miners,.45,.6);if(d){let e=y[d.habit];return{id:d.id,html:`<b>${d.name}</b>${e.name?`<em>${e.name}</em>`:``}<p>${e.text} ${d.dug?`Has dug ${d.dug}.`:`New here.`} ${c(d.floors)}</p>${s(d)}`}}let f=a(e.guards,.45,.6);if(f)return{id:f.id,html:`<b>${f.name}</b><em>${[`Fighter`,`Veteran`,`Champion`][f.level-1]}</em><p>${Math.ceil(f.hp)} of ${Math.round(f.max)} health. ${f.kills?`${_7(f.kills,`monster`)} beaten.`:``} ${c(f.floors)}</p>${s(f)}<p>${f.post>=0?`Stands guard here.`:`Walks the rounds near ${e.forts.find(e=>e.id===f.base)?.name??`the drill`}.`}</p>${this.tool?``:`<p class="how">Press to send this one somewhere.</p>`}`};if(!(t>=0&&n>=0&&t<e.w&&n<e.h))return{html:``,id:-1};let p=e.at(t,n),m=e.shows(p),h=e.rock[p],v=a(e.foes.filter(t=>e.shows(e.cell(t))),.4,.7);if(v?.kind===`kobold`)return{id:v.id,html:`<b>Kobold</b><em>${v.asleep?`Asleep`:v.loot?`Running`:`Awake`}</em><p>${v.loot?`Has ${v.loot} gold of yours. Catch it and you get it back.`:`Does not fight. Takes gold and runs.`}</p>`};if(v?.kind===`dragon`){let e=_[v.breed??`fire`];return{id:v.id,html:`<b>${e.name}</b><em>${v.asleep?`Asleep`:`Awake`}</em><p>${Math.ceil(v.hp)} of ${Math.round(v.max)} health. ${e.text}</p>${v.asleep&&v.young?`<p>Take its gold and it wakes up.</p>`:``}`}}if(v)return{id:v.id,html:`<b>${g[v.kind].name}</b><em>${v.asleep?`Asleep`:`Awake`}</em><p>${Math.ceil(v.hp)} health. Hits for ${g[v.kind].hit}. Pays ${g[v.kind].gold}, or ${g[v.kind].gold*3} if the mountain gets it: water, fire, lava, ice or a hole.</p>`};let S=(e,t=0)=>({html:e,id:-1,wait:t});if(h===j.HOME)return S(`<b>The drill</b><p>${Math.ceil(e.lift.hp)} of ${e.lift.max}. Keep water, lava and goblins away from it. If it breaks, nobody goes anywhere.</p>`);let C=e.cave[p]>=0?e.caves[e.cave[p]]:null,w=e.handle(t,n),T=`Press to ${w&&`open`in w?w.open?`shut`:`open`:`light`} it.`,E=e.jobs.find(e=>e.x===t&&e.y===n);if(w)return S(`open`in w?`<b>Floodgate</b><em>${w.open?`Open`:`Shut`}</em><p class="how">${T}</p>`:`<b>Planted charge</b><p>Waiting for a monster.</p><p class="how">${T}</p>`);let D=e.fort(t,n);if(D){let t=e.guards.filter(e=>e.post<0&&e.base===D.id).length;return S(`<b>${D.name}</b><em>${D.gun?`Cannon outpost`:`Outpost`}</em><p>${Math.ceil(D.hp)} of ${D.max}. ${t?`${_7(t,`fighter`)} ${t>1?`live`:`lives`} here.`:`Nobody lives here. Hire a fighter for it.`}${D.kills?` The cannon has beaten ${D.kills}.`:``}</p>${D.gun?`<p>Press it to fire dwarfs out of it.</p>`:e.has(`cannon`)?`<p>Has room for a cannon: ${e.price(`cannon`)-o.off} gold.</p>`:``}`)}if(E)return S(`<b>${l[E.tool].name}</b><p>${E.by?`A dwarf is on the way.`:`Waiting for a dwarf.`}</p>`);if(e.cover[p])return S(`<b>Pitfall</b><p>Under the boards is a hole without a bottom. Water and lava fall in.</p>`);if(!M(h)||!m){if(e.cracks.some(e=>e.cells.includes(p)))return S(`<b>Giving way</b><p>Plug it, or whatever is behind it comes out.</p>`);if(e.braced[p])return S(`<b>${tt[h].name}</b><em>Plugged</em><p>Nobody can dig here.</p>`,.6);let r=m&&!C?e.caves.find(r=>!r.sealed&&!r.open&&(r.seen||e.knows(r))&&Math.hypot(r.x-t,r.y-n)<r.r+2.2):C;if(r&&!r.sealed&&!e.setup.dark){if(e.knows(r))return S(`<b>${tt[C?j.DIRT:h].name}</b><p>${x[r.kind].rock}</p>`,.2);let t=b[e.feel(r)],n=e.has(`plug`)?`<p>With the plug in hand, press it to close it for good: ${e.gapsOf(r).length*e.price(`plug`)} gold.</p>`:``;return S(`<b>${C?`A dark cave`:tt[h].name}</b>${r.seen?`<p>${t.text} ${t.may}</p>`:`<p>Nobody has looked in there yet. Hold the view over it and listen.</p>`}${C?n:``}`,C?0:.2)}return S(e.setup.dark&&!m?`<b>${tt[j.DIRT].name}</b><p>You cannot see from here.</p>`:`<b>${tt[h].name}</b><p>${tt[h].note}</p>`,.6)}if(e.nests.some(e=>Math.abs(e.x-t)<=1&&Math.abs(e.y-n)<=1))return S(`<b>Nest</b><p>Makes more monsters until fighters or dynamite break it.</p>`);let O=e.chests.find(e=>e.x===t&&e.y===n);if(O)return S(O.beer?`<b>Your stolen beer</b><p>A dwarf will carry it home. Loudly.</p>`:`<b>Chest</b><p>${O.cave>=0&&e.caves[O.cave]?.kind===`lair`&&e.foes.some(e=>e.cave===O.cave&&e.asleep)?`A dragon is asleep on it. Only greedy dwarfs go near. Or draw a line over it.`:`Dwarfs will fetch it once they can walk there.`}</p>`);if(e.lava[p]>.05)return S(`<b>Lava</b><p>Burns dwarfs and planks.</p>`);if(e.water[p]>.1)return S(`<b>Water</b><p>${e.water[p]>.55?`Too deep to stand in.`:`Shallow.`}</p>`);if(e.gas[p]>.12)return S(`<b>Bad air</b><p>Do not breathe it. It goes off when it finds a torch, or the drill.</p>`);if(C){let t=x[C.kind];return S(`<b>${C.name}</b><em>${t.name}</em>${C.sealed?`<p>Closed for good.</p>`:C.open?x[C.kind].danger&&C.kind!==`hoard`&&e.has(`plug`)?e.closable(C.x,C.y)?`<p>With the plug in hand, press it to close it for good, with everything that ran out of it: ${e.closeCost(C)} gold. Pays ${e.prizeOf(C)}.</p>`:e.inThere(e.pocket(C)?.cells??C.cells)?`<p>Get everybody out of there, then you can close it.</p>`:``:``:T7.includes(C.kind)?`<p>Safe to dig into.</p>`:e.has(`plug`)?`<p>With the plug in hand, press it to close all of it: ${e.gapsOf(C).length*e.price(`plug`)} gold.</p>`:``}`)}return S(``)}label(e,t,n){let r=Y(`#label`);if(r.hidden=!e,!e)return;h7(r,e);let i=r.offsetWidth,a=r.offsetHeight;r.style.transform=`translate(${Math.min(innerWidth-i-8,t+20)}px, ${n+a+26>innerHeight?n-a-14:n+22}px)`}};new URLSearchParams(location.search).has(`old`)||await Promise.race([async function(e){try{let t=await fetch(e);if(!t.ok)return!1;let n=await t.arrayBuffer(),r=new DataView(n),i=r.getUint32(12,!0);if(r.getUint32(0,!0)!==0x46546c67)return!1;let a=JSON.parse(new TextDecoder().decode(new Uint8Array(n,20,i))),o=28+i,s=e=>{let t=a.accessors[e],r=a.bufferViews[t.bufferView],i=o+r.byteOffset,s=t.count*(t.type===`VEC3`?3:1);return t.componentType===5126?new Float32Array(n,i,s):new Uint16Array(n,i,s)};for(let e of a.meshes){let t=e.primitives[0],n=new op;for(let[e,r]of[[`POSITION`,`position`],[`NORMAL`,`normal`],[`COLOR_0`,`color`],[`_KIT`,`aKit`],[`_INK`,`aInk`],[`_MID`,`aMid`]])t.attributes[e]!==void 0&&n.setAttribute(r,new gf(s(t.attributes[e]),3));n.setIndex(new gf(s(t.indices),1)),n.computeBoundingSphere(),r3.set(e.name,n)}return!0}catch{return!1}}(`./models/dont-dig-there-models.glb`),new Promise(e=>setTimeout(e,12e3))]);var e9=document.getElementById(`view`),X=new bx(e9),t9=new Ci,n9=()=>{let e=O.filter(e=>!e.dark&&e.id!==`hoard`),t=Math.floor(Math.random()*e.length);return et(3+Math.floor(Math.random()*400),Math.max(2,e[t].from),e[t].id)},r9=()=>{let e=new mr(n9()),t=new hr(e);for(let n=0;n<700&&!e.over;n++)t.step(),e.step(),e.events.length=0;return e},Z=r9(),i9=null,a9=new hr(Z),o9=null,s9=!1,c9=!1,l9=1,u9=null,Q={x:0,y:0,fx:0,fy:0},d9=[],f9=null,p9=0,m9=0,h9=-1,g9=-1,_9=0,v9=null,y9=()=>{let e=new Date;return`today-${e.getFullYear()}-${e.getMonth()+1}-${e.getDate()}`},b9=1;function x9(){if(!(!i9||i9.at===`over`||s9&&Z.over)){if(rC=0,s9&&(C9(),fi()),i9.kind===`shift`){let e=Z.setup.shift;gi({mode:`shift`,name:``,note:`${e.secs?`${Math.ceil((e.secs-Z.time)/60)} min to go`:`${Math.floor(Z.time/60)} min in`}, ${Z.score} gold`},JSON.stringify({form:b9,run:i9,game:ri(Z)}))}else gi({mode:i9.kind,name:``,note:`${i9.at===`camp`?`above floor ${i9.floor+1}`:`floor ${i9.floor+1}`}, ${i9.at===`camp`?i9.crew.length:Z.miners.length+Z.guards.length+Z.aboard.length} in the crew`},JSON.stringify({form:b9,run:i9,game:i9.at===`floor`?ri(Z):null}))}}function S9(e){let t=null;try{t=JSON.parse(vi(e)??`null`)}catch{}let n=t?.form===b9&&t.game?ii(t.game):null;if(!t||t.form!==b9||t.run.at===`floor`&&!n)yi(e),$.title(y9());else if((i9=t.run).at===`camp`)tS();else{eS(n);for(let e=0;e<30;e++)X.light.update(Z,1);c9=!0,$.running(!0,l9)}}function C9(){if(!i9)return;let e=i9.marks??={},t=i9.medals??=[];yr(e,Z);for(let[t,n]of Object.entries(e))I.most[t]=Math.max(I.most[t]??0,n);let n=xr(e,t);if(n.length){for(let e of n)I.badges[e.id]=(I.badges[e.id]??0)+1,t.push(e.id),Z.over||$.medal(e);fi()}}var w9=()=>{let e=new Date;return ue(`today`,y9(),e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate(),0,9)};function T9(e){if(yi(e),e===`shift`){let e=1+Math.floor(Math.random()*1e6),t=Te(li.level,li.mins,e,li.grow);i9={...ue(`shift`,t.id,e,0,9),theme:t.theme,crew:[]},eS(new mr(t))}else i9=e===`today`?w9():ue(`down`,`down`,1+Math.floor(Math.random()*1e6),Math.min(li.hard,I.top),I.known),eS(new mr(me(i9)))}var E9=e=>{i9=null,eS(e)};function eS(e){Z=e,rC=pC=0,a9=null,s9=!0,c9=!1,l9=1,d9=[],f9=null,gC.length=0,sC=0,X.setGame(Z),$.play(Z,i9),iS(null),o9=new Ti(Z),oS(),$.running(!1,1),$.slow(Z,X,null)}function tS(){s9=!1,o9=null,iS(null),oS(),X.alarm(0),x9(),$.camp(i9)}function nS(){s9&&x9(),s9=!1,i9=o9=null,Z=r9(),a9=new hr(Z),sC=0,X.setGame(Z),X.alarm(0),iS(null),$.title(y9())}function rS(){if(!s9||$.busy)return;if(Z.setup.shift){$.hint(Z.setup.shift.secs?`It rings by itself when the shift is over.`:`Nobody goes home from this one.`),t9.click(`no`);return}if(Z.bell&&Z.bell.t>0&&!Z.aboard.some(e=>!e.fighter)){$.hint(`There is nobody in the drill yet.`),t9.click(`no`);return}let e=!!Z.bell;Z.ring()?(iS(null),e||X.look(Z.hx,Z.hy+1),o9?.now?.id===`bell`&&o9.finish(),oS()):($.hint(Z.setup.prize&&Z.paid>=Z.setup.quota?`Not without the barrel.`:`The drill wants ${Z.setup.quota-Z.paid} more gold first.`),t9.click(`no`))}function iS(e){(!e||Z.has(e))&&(u9&&!e&&(_9=performance.now()),u9=e,d9=[],f9=null,g9=-1,dS(-1),$.setTool(e),e9.classList.toggle(`holding`,!!e),o9?.now&&$.card(o9.now,TS.touch))}var aS=``;function oS(){let e=o9?.now??null;if($.card(e,TS.touch),X.lesson=!!e,X.hint=e?.path??[],e&&e.id!==aS&&(t9.click(`pick`),e.spot)){let t=Math.max(e.spot.dist??X.want.dist,Math.min(44,17/X.aspect));X.look(e.spot.x,e.spot.y+t*.2,t)}aS=e?.id??``,X.ringAt=e?.spot&&e.spot.r?e.spot:null}function sS(e){o9?.used(e),o9&&aS!==(o9.now?.id??``)&&oS()}function cS(e){TS.touch?$.hint(e):lC=tC=9,t9.click(`no`)}function lS(e,t,n){let r=Z.refuse(e,t,n);return r&&cS(r),!!r}function uS(e,t,n){if(e===`shout`){pS(t,n);return}let r=Z.cracks.find(e=>e.cells.includes(Z.at(t,n))),i=r?.cells.find(e=>!Z.refuse(`plug`,e%Z.w,Math.floor(e/Z.w)));r&&i!==void 0?(Z.plug(i%Z.w,Math.floor(i/Z.w),!0),sS(`plug`)):cS(Z.refuse(`plug`,t,n)??`Too late.`)}function dS(e){if(v9=null,h9=X.chosen=e,!e){t9.click(`pick`),$.note(`<b>All fighters</b> Press a tunnel or an outpost to send them there. Press the drill, and they split up by themselves again.`,6);return}let t=Z.guards.find(t=>t.id===e);t&&(t9.click(`pick`),$.note(`<b>${t.name}</b> Press a tunnel to stand guard there, or the drill or an outpost to walk the rounds there.`,6))}function fS(){if(!Z.guards.length){$.hint(`There are no fighters yet.`),t9.click(`no`);return}let e=h9!==0;u9&&iS(null),dS(e?0:-1)}function pS(e,t){Z.cool.shout?($.hint(`You have to catch your breath first.`),t9.click(`no`)):Z.use(`shout`,e,t)&&sS(`shout`)}var mS=(e,t)=>e>0&&t>0&&e<Z.w&&t<Z.h&&M(Z.rock[Z.at(e,t)])&&Z.known[Z.at(e,t)]>0;function hS(){if(v9){let e=v9;if(Math.max(Math.abs(e.x-Q.x),Math.abs(e.y-Q.y))<=1){t9.click(),dS(-1);return}let t=Z.refuseShot(e,Q.x,Q.y);if(t){cS(t);return}Z.launch(e,Q.x,Q.y),t9.click(`pick`),X.ping(Q.x,Q.y),dS(-1);return}if(h9<0&&gS(Q.x,Q.y))return;let e=h9<0?Z.gunAt(Q.x,Q.y):null;if(e){dS(-1),v9=e,t9.click(`pick`);let t=Z.riders(e);$.note(`<b>${e.name}</b> ${t.length?`Press the tunnel where ${`post`in t[0]?t.length>1?`${t.length} fighters`:`a fighter`:t.length>1?`two diggers`:`a digger`} should land.`:`Nobody is near enough to climb in. Hire a fighter for it.`}`,6);return}if(h9>=0&&Math.max(Math.abs(Q.x-Z.hx),Math.abs(Q.y-Z.hy))<=1&&Z.order(h9,Z.hx,Z.hy)){t9.click(`pick`),X.ping(Z.hx,Z.hy+1),dS(-1);return}let t=$.describe(Z,Q.x,Q.y,Q.fx,Q.fy),n=Z.guards.find(e=>e.id===t.id);n?dS(n.id===h9?-1:n.id):h9<0||(Z.order(h9,Q.x,Q.y)?(t9.click(`pick`),X.ping(Q.x,Q.y),dS(-1)):($.hint(`Pick a tunnel they can walk to.`),t9.click(`no`)))}function gS(e,t){if(!Z.handle(e,t))return!1;let n=Z.pull(e,t);return n&&cS(n),!0}function _S(e,t){if(u9&&n.includes(u9)&&gS(e,t)||!u9||lS(u9,e,t))return;let r=u9;Z.use(r,e,t)&&sS(r)}function vS(e,t){if(!f9||!u9)return;let n=Z.at(e,t);if(n===f9.at||e<1||t<1||e>=Z.w-1||t>=Z.h-1)return;let r=f9.at,i=r<0?1:Math.max(Math.abs(e-r%Z.w),Math.abs(t-Math.floor(r/Z.w)));for(let n=1;n<=i;n++){let a=r<0?e:Math.round(r%Z.w+(e-r%Z.w)*n/i),o=r<0?t:Math.round(Math.floor(r/Z.w)+(t-Math.floor(r/Z.w))*n/i),s=Z.at(a,o);if(nt(Z.rock[s])!==f9.rock||Z.plugged(s)===f9.on)continue;let c=Z.refuse(`plug`,a,o);if(c){f9.why||(TS.touch&&$.hint(c),r<0&&t9.click(`no`)),f9.why=c;continue}let l=Z.gold;if(Z.plug(a,o,f9.on)!==null&&(f9.n++,f9.gold+=l-Z.gold,f9.why=``,sS(`plug`),!f9))return}f9.at=n}function yS(e,t){if(!(!d9.length||e<1||t<1||e>=Z.w-1||t>=Z.h-1))for(let n=0;n<60;n++){let n=d9.at(-1),r=n%Z.w,i=Math.floor(n/Z.w),a=e-r,o=t-i;if(!a&&!o)return;let s=Math.abs(a)>=Math.abs(o)?n+Math.sign(a):n+Math.sign(o)*Z.w,c=d9.indexOf(s);if(c>=0)d9.length=c+1;else if(d9.length<40&&Z.rock[s]!==j.HOME)d9.push(s);else return}}var $=new E7({tool:e=>{t9.start(),t9.click(e?`pick`:`tap`),iS(e)},go:(e,t)=>{X.look(e,t)},pause:()=>SS(),fighters:()=>fS(),speed:()=>{l9=xS(l9),t9.click(),$.running(c9,l9)},learned:()=>{t9.click(),o9?.finish(),oS()},settingsChanged:()=>CS(),click:e=>{t9.start(),t9.click(e)},start:e=>T9(e),carry:e=>S9(e),ring:()=>rS(),fix:(e,t,n)=>uS(e,t,n),mute:()=>bS(),menu:()=>nS(),close:()=>$.close(),take:(e,t)=>{i9&&Ce(i9,e,t===void 0?void 0:i9.crew[t])?(t9.click(`buy`),x9()):t9.click(`no`),i9&&$.camp(i9)},down:e=>{i9&&function(e,t){return e.at!==`camp`||!e.ways.includes(t)?!1:(e.theme=t,e.at=`floor`,e.joined=[],!0)}(i9,e)&&eS(new mr(me(i9)))},medal:()=>t9.medal(),giveUp:()=>{$.close(),Z.over={won:!1,why:`You called it a day.`},ES()}});function bS(){li.mute=!li.mute,fi(),t9.levels(),$.sound(),t9.click()}var xS=e=>e===1?2:e===2?.5:1;function SS(){s9&&(c9=!c9,t9.click(),$.running(c9,l9),c9&&x9())}function CS(){document.documentElement.classList.toggle(`big`,li.big),$.fit(),X.shakeLevel=li.shake,li.quality!==`auto`&&X.setQuality(li.quality),t9.levels(),$.sound()}function wS(){let e=Z.alarms;if(!e.length){X.look(Z.hx,Z.hy+1);return}let t=performance.now();p9=t-m9<4e3?(p9+1)%e.length:0,m9=t;let n=e[p9];X.look(n.x,n.y,Math.min(X.want.dist,26)),I.learned.includes(`space`)||(I.learned.push(`space`),fi())}var TS=new Ei(e9,{any:()=>t9.start(),mode:()=>u9?u9===`sign`||l[u9].paint?`draw`:`tap`:`look`,move:(e,t)=>{Q=X.pick(e,t),s9&&!$.busy&&(f9?vS(Q.x,Q.y):d9.length&&yS(Q.x,Q.y))},down:(e,t)=>{if(!s9||$.busy||!u9)return;Q=X.pick(e,t);let n=Z.at(Q.x,Q.y);if(u9===`sign`){lS(`sign`,Q.x,Q.y)||(d9=[n]);return}let r=Z.closable(Q.x,Q.y);if(r&&Z.gapsOf(r).length){if(TS.touch&&g9!==r.id){g9=r.id,$.label($.holding(Z,u9,Q.x,Q.y,Q.fx,Q.fy,null,[],!0).html,e,t),uC=6;return}g9=-1,$.label(``,0,0);let n=Z.closeCave(r),i=Z.gapsOf(r).length;n&&sS(`plug`),i&&cS(n?`Out of gold: ${i} more ${i===1?`square`:`squares`} to close.`:`You need ${Z.price(`plug`)} gold.`)}else g9=-1,lS(u9,Q.x,Q.y)||(f9={n:0,gold:0,why:``,on:!Z.plugged(n),rock:nt(Z.rock[n]),at:-1},vS(Q.x,Q.y))},up:()=>{if(f9=null,d9.length){let e=d9;d9=[],e.length<2?($.hint(`Press and drag. The line shows them where to dig.`),t9.click(`no`)):Z.route(e)&&sS(`sign`)}},cancel:()=>{f9=null,d9=[]},tap:(e,t)=>{if(Q=X.pick(e,t),s9&&!$.busy){if(u9)_S(Q.x,Q.y);else if(hS(),TS.touch&&h9<0&&!v9){let n=$.describe(Z,Q.x,Q.y,Q.fx,Q.fy);X.picked=n.id,$.label(n.html,e,t),uC=3.5}}},pan:(e,t)=>{if(!s9)return;let n=X.rig.dist/innerHeight,r=n*1.02;X.want.x-=e*n,X.want.z-=t*r,X.rig.x-=e*n,X.rig.z-=t*r},zoom:(e,t,n)=>{if(!s9||$.busy)return;let r=X.pick(t,n),i=X.want.dist;X.want.dist=Math.max(9,Math.min(X.furthest(Z),i*e));let a=1-X.want.dist/i;X.want.x+=(r.fx-X.want.x)*a,X.want.z+=(r.fy-X.want.z)*a},back:(e,t)=>{s9&&!$.busy&&(u9||v9||h9>=0?(t9.click(),iS(null),_9=performance.now()):Z.has(`shout`)&&performance.now()-_9>450&&(Q=X.pick(e,t),pS(Q.x,Q.y)))},key:e=>{if(e===`m`)bS();else if($.busy)$.key(e);else if(s9){if(e===`escape`)u9||v9||h9>=0?iS(null):document.querySelector(`[data-act=menu]`).click();else if(e===`enter`&&o9?.now&&!o9.now.text.tool)o9.finish(),oS();else if(e===` `||e===`p`)SS();else if(e===`b`)rS();else if(e===`t`)wS();else if(e===`g`)fS();else if(e===`f`)l9=xS(l9),$.running(c9,l9);else if(e===`h`)X.look(Z.hx,Z.hy+1);else if(u9&&a(u9)&&e===l[u9].key){let e=a(u9),t=e[e.indexOf(u9)+1]??e[0];t9.click(`pick`),iS(t)}else{let t=Object.values(l).find(t=>t.key===e&&Z.has(t.id));t&&(t9.click(`pick`),iS(t.id===u9?null:t.id))}}}});function ES(){C9();let e=i9;if(iS(null),o9=null,oS(),!e){nS();return}if(e.kind===`shift`){Ee(e,Z);let t=I.shift[e.id]??0;I.shift[e.id]=Math.max(t,e.total),yi(`shift`),fi(),s9=!1,X.alarm(0),$.shiftEnd(e,t);return}_e(e,Z),I.known=Math.max(I.known,e.known);let t=e.won?9:e.floor+1;if(e.at===`camp`){I.deepest=Math.max(I.deepest,t),fi(),tS();return}let n={gold:e.total>I.gold,deep:t>I.deepest,opened:0};if(I.gold=Math.max(I.gold,e.total),I.deepest=Math.max(I.deepest,Math.min(8,t)),e.kind===`today`){let n=I.today;(n?.id!==e.id||t>n.floor||t===n.floor&&e.total>n.gold)&&(I.today={id:e.id,floor:Math.min(8,t),gold:e.total})}e.won&&(I.wins++,e.kind===`down`&&e.hard===I.top&&I.top<5&&(n.opened=++I.top)),yi(e.kind),fi(),s9=!1,X.alarm(0),$.end(e,n)}function eC(){if(!TS.over||$.busy)return{html:``,id:-1};if(v9&&!u9){let e=Z.refuseShot(v9,Q.x,Q.y),t=Z.riders(v9).length;return{html:`<p>${e??`Fire ${t===1?`one dwarf`:`${t} dwarfs`} over here.`}</p>`,id:-1,wait:.2}}return u9?$.holding(Z,u9,Q.x,Q.y,Q.fx,Q.fy,f9,d9,!1):$.describe(Z,Q.x,Q.y,Q.fx,Q.fy)}var tC=0,nC=-1,rC=0,iC=0,aC=0,oC=performance.now(),sC=0,cC=0,lC=0,uC=0,dC=0,fC=0,pC=0,mC=0,hC=!1,gC=[],_C=[];function vC(e){requestAnimationFrame(vC);let t=(e-oC)/1e3;oC=e,hC||yC(t)}function yC(e){let t=Math.min(.1,e),r=!!o9?.frozen,i=s9?$.busy||c9||r?0:l9:+!i9;if(s9&&!$.busy){let e=TS.axis(),n=X.rig.dist*.95*t;X.want.x+=e.x*n,X.want.z+=e.y*n,TS.over&&(e.x||e.y||Math.abs(X.want.x-X.rig.x)+Math.abs(X.want.z-X.rig.z)+Math.abs(X.want.dist-X.rig.dist)>.02)&&(Q=X.pick(TS.x,TS.y))}sC+=t*i;let a=0;for(;sC>=.05&&a<8;){sC-=F,a++,a9?.step(),Z.step();for(let e of Z.events)gC.push(e);Z.events.length=0}a===8&&(sC=0);for(let e of Z.events)gC.push(e);Z.events.length=0;let o=(e,t)=>Math.abs(e-X.rig.x)<X.rig.dist*X.aspect*.55&&Math.abs(t-X.rig.z)<X.rig.dist*.55,s=X.rig.dist<44;for(let e of gC)X.event(e),s9&&(e.k===`dug`&&!(s&&o(e.x,e.y))?t9.event(Z,e):($.event(Z,e,s),t9.event(Z,e),e.k===`liftHurt`&&(mC=1),e.k===`end`&&(pC=e.won?2.6:1.9,X.look(Z.hx,Z.hy+1,Math.min(X.want.dist,24))),_C.push(e)));if(gC.length=0,mC=Math.max(0,mC-t*2.2),X.shift=!s9&&!i9&&innerWidth>1e3&&innerHeight>560?.19:0,!s9&&!i9){let e=Z.miners.find(e=>e.act===`dig`);e&&Math.random()<t*.12&&X.look(e.x,e.y,16),X.want.dist=16,(Z.over||Z.time>400)&&(Z=r9(),a9=new hr(Z),X.setGame(Z))}if(pC>0&&(pC-=t)<=0&&ES(),s9){let e=TS.over&&!$.busy,t=e?Q.x:-99,r=e?Q.y:-99,i=t>0&&r>0&&t<Z.w&&r<Z.h,a=u9===`plug`&&!f9?g9>=0?Z.caves[g9]:i?Z.closable(t,r):null:null,o=a?Z.gapsOf(a):[];X.aim({tool:u9,x:i?t:-99,y:i?r:-99,ok:u9?d9.length>0||(o.length&&a?Z.gold>=Z.gapPrice(a):!Z.refuse(u9,t,r)||n.includes(u9)&&i&&!!Z.handle(t,r)):v9?i&&!Z.refuseShot(v9,t,r):h9>=0&&mS(t,r),gun:u9?null:v9,path:d9.length?d9:o,size:u9===`bomb`||u9===`charge`?Z.up(`powder`)?2:1:Z.shoutSize()}),X.alarm(mC*(li.shake?.7:.35))}else X.aim({tool:null,x:-99,y:-99,ok:!1,path:[],size:1});let c=i?Math.min(1,sC/F):1;if(X.update(t*(i||r||!s9?1:.15),c),X.render(),t9.ear.x=X.rig.x,t9.ear.y=X.rig.z,t9.ear.dist=X.rig.dist,t9.frame(Z,t,s9&&i>0),s9){if($.frame(Z,X,t,c),uC-=t,(lC+=t)>.07){if(lC=0,TS.touch)uC<=0&&($.label(``,0,0),X.picked=g9=-1);else{let e=eC(),t=Z.at(Q.x,Q.y);t===nC?tC+=.075:(nC=t,tC=0),X.picked=e.id,e9.classList.toggle(`press`,(!u9||n.includes(u9))&&!!Z.handle(Q.x,Q.y)||!u9&&(!!v9||h9>=0||!!Z.gunAt(Q.x,Q.y)||Z.guards.some(t=>t.id===e.id))),$.label(tC>=(e.wait??0)?e.html:``,TS.x,TS.y)}}Z.alarms.some(e=>e.level>=4)?(iC>8&&l9>1&&!Z.over&&(l9=1,$.running(c9,1),$.note(`Trouble. Time is back to normal speed.`)),iC=0):iC+=t,(rC+=t*+!!i)>45&&x9(),v9&&!Z.forts.includes(v9)&&dS(-1),h9>=0&&!Z.guards.some(e=>!h9||e.id===h9)&&dS(-1),(cC+=t)>.15&&(o9&&!Z.over&&!$.busy&&(o9.look(_C,r?0:cC),(o9.now?.id??``)!==aS&&oS()),_C.length=0,cC=0,(aC+=1)>6&&(aC=0,C9()),$.slow(Z,X,o9?.task??null))}li.quality===`auto`&&!hC&&performance.now()>5e3&&e<.25&&(dC++,(fC+=e)>3&&(fC/dC>1/52&&X.quality>0&&X.setQuality(X.quality-1),fC=dC=0))}addEventListener(`resize`,()=>{$.fit(),X.resize()}),document.addEventListener(`visibilitychange`,()=>{t9.quiet(document.hidden),document.hidden&&s9&&!Z.over&&!hC&&(c9||$.busy?x9():SS())}),addEventListener(`pagehide`,x9),CS(),X.resize(),nS(),requestAnimationFrame(vC),Object.assign(window,{dd:{get g(){return Z},get run(){return i9},get guide(){return o9},view:X,ui:$,sound:t9,input:TS,begin:E9,start:T9,push:function(e,t=30){hC=!0;for(let n=0;n<Math.round(e*t);n++)yC(1/t)},skip:function(e,t=1.2){let n=new hr(Z,t);for(let t=0;t<e*20&&!Z.over;t++)n.step(),Z.step(),Z.events.length=0;X.things.reset();for(let e=0;e<30;e++)X.light.update(Z,1)},save:x9,carry:S9,finish:ES,Bot:hr,Game:mr,showFloor:et,newRun:ue,settings:li,progress:I}});