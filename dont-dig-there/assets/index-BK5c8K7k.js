(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=[{id:`shout`,name:`Shout`,cost:0,cool:9,key:`1`,text:`Dwarfs in the circle drop their picks and run home. Nobody digs there for a while.`},{id:`bow`,name:`Crossbow`,cost:40,cool:0,key:`1`,text:`Stands on rock beside a tunnel and shoots one monster at a time. Press it again to make it better.`},{id:`sign`,name:`Sign`,cost:5,cool:0,key:`2`,text:`Press and drag. The nearest dwarfs come and dig along the line.`},{id:`brace`,name:`Iron brace`,cost:8,cool:0,key:`3`,paint:!0,text:`Press a cave to close all of it, or paint over rock so nobody can dig it. On a wooden wall it makes stone.`},{id:`tap`,name:`Beer tap`,cost:50,cool:0,key:`3`,text:`Stands on rock beside a tunnel. Monsters who pass it have a drink and walk at half speed.`},{id:`wall`,name:`Wall`,cost:12,cool:0,key:`4`,paint:!0,text:`Blocks a tunnel. Holds water and goblins, but lava burns it. Press it again to take it down.`},{id:`bomb`,name:`Dynamite`,cost:40,cool:0,key:`5`,text:`Blows up after 3 seconds and leaves a deep hole that swallows water and lava.`},{id:`guard`,name:`Guard`,cost:30,cool:0,key:`6`,text:`A fighter walks from the nearest hall and guards the spot you press.`},{id:`horn`,name:`Horn`,cost:0,cool:3,key:`7`,text:`Every guard comes to this spot.`},{id:`post`,name:`Outpost`,cost:150,cool:0,key:`8`,text:`A small tower with a crossbow. Dwarfs hide there and guards come from it.`},{id:`cannon`,name:`Dwarf cannon`,cost:95,cool:0,key:`8`,text:`Stands on rock beside a tunnel and fires a dwarf into the crowd. There is always a volunteer.`},{id:`axe`,name:`Axe`,cost:0,cool:.3,key:`1`,text:`Press where you want it to land.`}],t=Object.fromEntries(e.map(e=>[e.id,e])),n={bow:{reach:4.2,gap:.75,hit:2.1},tap:{reach:2.7,gap:0,hit:0},cannon:{reach:6,gap:2.7,hit:6}},r=[{id:`beer`,name:`Beer`,cost:90,most:6,text:`Dwarfs arrive sooner, and there is room for 10 more.`},{id:`picks`,name:`Picks`,cost:130,most:5,text:`Everyone digs 20% faster.`},{id:`sense`,name:`Common sense`,cost:120,most:5,text:`More dwarfs notice danger by themselves and stop.`},{id:`lungs`,name:`Lungs`,cost:80,most:4,text:`Your shout reaches further and is ready sooner.`},{id:`arms`,name:`Armour`,cost:120,most:5,text:`Guards hit harder and last longer.`},{id:`hall`,name:`Thick walls`,cost:120,most:4,text:`The hall can take 40 more damage, and is patched up a little.`}],i=(e,t)=>Math.round(e.cost*1.9**t/5)*5,a={goblin:{name:`Goblin`,hp:7,hit:1.6,gap:.8,speed:1.9,gold:5,size:1},spider:{name:`Spider`,hp:4,hit:1.1,gap:.6,speed:3,gold:4,size:.9},bones:{name:`Skeleton`,hp:9,hit:2.4,gap:1.2,speed:1.15,gold:7,size:1.05},sapper:{name:`Goblin digger`,hp:20,hit:3,gap:1,speed:1.3,gold:20,size:1.25},dragon:{name:`The dragon`,hp:230,hit:5,gap:1.3,speed:1,gold:800,size:3.4}},o={plain:{name:``,text:`Just likes digging.`,share:46},greedy:{name:`Greedy`,text:`Smells gold from far away and goes straight for it.`,share:12},deaf:{name:`Hard of hearing`,text:`Often misses your shout.`,share:7},stubborn:{name:`Stubborn`,text:`Sometimes goes the other way on purpose.`,share:6},strong:{name:`Strong`,text:`Digs much faster.`,share:10},quick:{name:`Quick`,text:`Runs faster than the others.`,share:10},careful:{name:`Careful`,text:`Stops when the rock feels wrong.`,share:9}},s={lake:{name:`Underground lake`,danger:!0,sealGold:5,what:`a lake`,names:[`Old Soggy`,`Grandma's Bath`,`The Big Drink`,`Wet Pocket`,`Lake Regret`,`The Plughole`,`Cold Soup`,`Drippy Deep`,`Frog's Rest`,`The Puddle of Doom`]},lava:{name:`Lava chamber`,danger:!0,sealGold:6,what:`lava`,names:[`The Hot Tub`,`Red Belly`,`Dragon's Soup`,`The Oven`,`Toe Burner`,`Mount Ouch`,`The Frying Pan`,`Angry Porridge`]},gas:{name:`Gas pocket`,danger:!0,sealGold:5,what:`bad air`,names:[`The Big Sniff`,`Uncle's Breath`,`Egg Hollow`,`The Whiff`,`Do Not Light`,`Cabbage Cave`]},goblins:{name:`Goblin den`,danger:!0,sealGold:5,what:`a goblin den`,names:[`Snagtooth's`,`The Rude Village`,`Stinkhole`,`Biter's Den`,`The Loud Neighbours`,`Pointy Town`]},spiders:{name:`Spider nest`,danger:!0,sealGold:5,what:`a spider nest`,names:[`The Sticky Room`,`Eight Legs Inn`,`Mother's Web`,`The Tickle Pit`,`Silk Street`]},crypt:{name:`Old crypt`,danger:!0,sealGold:5,what:`an old crypt`,names:[`The Quiet Room`,`Rattlebone Hall`,`Uncle Bjorn's Tomb`,`The Long Nap`,`Do Not Wake`]},vault:{name:`Lost treasure`,danger:!1,sealGold:0,what:`treasure`,names:[`Someone's Savings`,`The Shiny Room`,`Forgotten Chest`,`Lucky Hollow`,`The Good Room`]},mushrooms:{name:`Mushroom cave`,danger:!1,sealGold:0,what:`mushrooms`,names:[`The Snack Bar`,`Soft Garden`,`Glowcap Grove`,`The Brewer's Dream`]},lost:{name:`Lost patrol`,danger:!1,sealGold:0,what:`a lost patrol`,names:[`Camp Any Day Now`,`The Missing Shift`,`Still Waiting`,`Turned Left Once`]},hoard:{name:`Dragon's hoard`,danger:!0,sealGold:5,what:`a sleeping dragon`,names:[`The Hoard`]}},c={water:[`drowned`,`could not swim`,`went for a swim in boots`,`found out how deep it was`],lava:[`fell in the lava`,`stood in the lava`,`thought it was soup`,`got much too warm`],gas:[`breathed the bad air`,`took one sniff too many`],fire:[`went up in smoke`,`was too close to the flames`],blast:[`stood too close to the bang`,`was very near the dynamite`,`went off with a bang`],goblin:[`was beaten by goblins`,`lost a fight with a goblin`],spider:[`was wrapped up by spiders`,`met a spider`],bones:[`was hit by a skeleton`,`woke the wrong skeleton`],sapper:[`was flattened by a goblin digger`],dragon:[`was toasted by the dragon`,`poked the dragon`]},l={shout:[`Eek!`,`Fine!`,`Sorry!`,`All right!`,`Going!`,`Okay okay!`,`But... gold!`],deaf:[`What?`,`Eh?`,`Speak up!`,`Beer? Yes!`],stubborn:[`No.`,`Make me.`,`I know better.`],careful:[`Smells odd...`,`Not here.`,`Nope.`,`It is dripping.`],flee:[`Run!`,`Aaah!`,`Mama!`,`Help!`,`Not good!`],rich:[`Shiny!`,`Ha!`,`Mine!`,`Ooooh!`],pie:[`My pie!`,`Oi!`,`I live here!`,`Rude!`],fly:[`Wheee!`,`Again!`,`My turn!`,`For beer!`]},u=[`Bor`,`Grum`,`Thor`,`Dag`,`Bal`,`Fim`,`Ulf`,`Hil`,`Bryn`,`Sig`,`Od`,`Rag`,`Snor`,`Tor`,`Helg`,`Ing`,`Gud`,`Bark`,`Dor`,`Kett`,`Mog`,`Ast`,`Run`,`Vig`],d=[`in`,`li`,`a`,`da`,`ur`,`ek`,`ni`,`dis`,`gar`,`ild`,`bert`,`mund`,`rid`,`ka`],f=[`Soggybeard`,`Stonetoe`,`Pickbreaker`,`Alebelly`,`Mudnose`,`Copperpot`,`Ironbum`,`Longnap`,`Goldsniff`,`Wrongway`,`Bigboots`,`Rocklicker`,`Deepsnore`,`Bentpick`,`Coalbeard`,`Loudmouth`,`Shortstack`,`Rumblegut`,`Dustysocks`,`Nofear`,`Halfhelm`,`Crumbbeard`,`Oathmutter`,`Barrelroll`],p=e=>{let t=t=>t[Math.floor(e()*t.length)];return`${t(u)}${t(d)} ${t(f)}`},m=[{id:`calm`,name:`Calm`,text:`Fewer dangers, and they are small.`,caves:.62,size:.8,raidAt:420,raidGap:170,dwarfs:1,gold:120,foes:.75},{id:`normal`,name:`Normal`,text:`The way it was meant to be.`,caves:1,size:1,raidAt:270,raidGap:125,dwarfs:1,gold:90,foes:1},{id:`nasty`,name:`Nasty`,text:`More of everything that hurts.`,caves:1.3,size:1.12,raidAt:200,raidGap:95,dwarfs:1.15,gold:80,foes:1.2},{id:`cruel`,name:`Cruel`,text:`The dwarfs are doomed. How long can you last?`,caves:1.6,size:1.25,raidAt:140,raidGap:70,dwarfs:1.3,gold:70,foes:1.45},{id:`hopeless`,name:`Hopeless`,text:`Cruel, but the monsters and the lava are faster too.`,caves:1.7,size:1.3,raidAt:110,raidGap:58,dwarfs:1.4,gold:70,foes:1.7,fast:1.4}];function h(e){let t=t=>Math.max(1,Math.round(t*e.caves)),n=(t,n)=>[t*e.size,n*e.size];return{w:120,h:84,ore:1,caves:[{kind:`hoard`,n:1,r:[4.6,5],far:[.8,1]},{kind:`lake`,n:1,r:n(1.5,2),far:[.2,.32]},{kind:`vault`,n:1,r:[1.2,1.5],far:[.2,.4]},{kind:`lake`,n:t(5),r:n(2,3.6),far:[.32,.95]},{kind:`lava`,n:t(4),r:n(1.7,3),far:[.4,1]},{kind:`gas`,n:t(3),r:n(1.8,2.8),far:[.3,.9]},{kind:`goblins`,n:t(3),r:n(2,2.9),far:[.38,.9]},{kind:`spiders`,n:t(2),r:n(1.9,2.6),far:[.4,1]},{kind:`crypt`,n:t(2),r:n(2,2.8),far:[.45,1]},{kind:`vault`,n:4,r:[1.2,1.7],far:[.4,1]},{kind:`mushrooms`,n:3,r:[1.7,2.5],far:[.25,.8]},{kind:`lost`,n:2,r:[1.3,1.6],far:[.4,.8]}]}}var g=[{id:`first`,name:`First Swing`,blurb:`They dig. You point.`,seed:11,recipe:{w:52,h:38,ore:1.5,caves:[{kind:`vault`,n:2,r:[1.2,1.4],far:[.45,.8]},{kind:`mushrooms`,n:1,r:[1.6,2],far:[.4,.7]}]},tools:[`sign`],ups:[`beer`],goal:{gold:320},few:0,quick:150,gold:30,start:5,every:11},{id:`damp`,name:`A Bit Damp`,blurb:`That dripping noise is a lake.`,seed:23,recipe:{w:60,h:44,ore:1.2,caves:[{kind:`lake`,n:1,r:[1.9,2.1],far:[.24,.34]},{kind:`lake`,n:3,r:[2,2.8],far:[.45,.95]},{kind:`vault`,n:1,r:[1.2,1.4],far:[.4,.8]}]},tools:[`shout`,`sign`,`brace`,`wall`],ups:[`beer`,`lungs`],goal:{gold:850,seal:1},few:3,quick:240,gold:140,start:5,every:10},{id:`warm`,name:`Warm Rock`,blurb:`Wood burns. Bring something louder.`,seed:37,recipe:{w:66,h:48,ore:1.1,caves:[{kind:`lava`,n:1,r:[1.6,1.8],far:[.26,.36]},{kind:`lava`,n:3,r:[1.8,2.6],far:[.45,1]},{kind:`lake`,n:2,r:[1.9,2.6],far:[.4,.8]},{kind:`vault`,n:1,r:[1.2,1.5],far:[.5,.9]}]},tools:[`shout`,`sign`,`brace`,`wall`,`bomb`],ups:[`beer`,`lungs`,`picks`],goal:{gold:1500},few:5,quick:300,gold:120,start:6,every:9.5},{id:`rude`,name:`Rude Neighbours`,blurb:`Somebody already lives here.`,seed:41,recipe:{w:70,h:50,ore:1.1,caves:[{kind:`goblins`,n:1,r:[1.8,2],far:[.3,.42]},{kind:`goblins`,n:2,r:[2,2.6],far:[.55,.95]},{kind:`lake`,n:2,r:[1.8,2.4],far:[.4,.8]},{kind:`lost`,n:1,r:[1.3,1.5],far:[.4,.7]},{kind:`vault`,n:1,r:[1.2,1.5],far:[.5,.9]}]},tools:[`shout`,`sign`,`brace`,`wall`,`bomb`,`guard`,`horn`],ups:[`beer`,`lungs`,`picks`,`arms`],goal:{gold:1e3,nests:3},few:8,quick:400,gold:130,start:6,every:9.5},{id:`air`,name:`Bad Air`,blurb:`If it smells like eggs, do not light a match.`,seed:53,recipe:{w:74,h:52,ore:1.1,caves:[{kind:`gas`,n:1,r:[1.8,2],far:[.26,.38]},{kind:`gas`,n:3,r:[2,2.8],far:[.4,.9]},{kind:`lava`,n:2,r:[1.6,2.2],far:[.5,.9]},{kind:`goblins`,n:1,r:[2,2.4],far:[.55,.9]},{kind:`lake`,n:1,r:[2,2.6],far:[.4,.8]},{kind:`vault`,n:2,r:[1.2,1.5],far:[.5,.9]}]},tools:[`shout`,`sign`,`brace`,`wall`,`bomb`,`guard`,`horn`],ups:[`beer`,`lungs`,`picks`,`arms`,`sense`],goal:{gold:2200},few:8,quick:360,gold:130,start:6,every:9},{id:`legs`,name:`Too Many Legs`,blurb:`Fast, hairy, and eight at a time.`,seed:67,recipe:{w:80,h:56,ore:1.05,caves:[{kind:`spiders`,n:1,r:[1.8,2],far:[.3,.42]},{kind:`spiders`,n:3,r:[2,2.6],far:[.45,1]},{kind:`lake`,n:3,r:[1.9,2.8],far:[.35,.9]},{kind:`lava`,n:2,r:[1.7,2.3],far:[.5,.95]},{kind:`lost`,n:1,r:[1.3,1.5],far:[.45,.8]},{kind:`vault`,n:2,r:[1.2,1.5],far:[.5,.95]}]},tools:[`shout`,`sign`,`brace`,`wall`,`bomb`,`guard`,`horn`,`post`],ups:[`beer`,`lungs`,`picks`,`arms`,`sense`,`hall`],goal:{gold:1600,nests:3},few:12,quick:480,gold:180,start:7,every:9,raidAt:240,raidGap:150},{id:`dark`,name:`Lights Out`,blurb:`You only see what they have dug. Listen for rattling.`,seed:79,dark:!0,recipe:{w:80,h:56,ore:1.1,caves:[{kind:`crypt`,n:3,r:[1.9,2.6],far:[.35,.95]},{kind:`lake`,n:3,r:[1.8,2.4],far:[.3,.9]},{kind:`gas`,n:1,r:[1.8,2.2],far:[.45,.8]},{kind:`lava`,n:1,r:[1.7,2.1],far:[.6,.95]},{kind:`vault`,n:4,r:[1.2,1.5],far:[.35,.95]}]},tools:[`shout`,`sign`,`brace`,`wall`,`bomb`,`guard`,`horn`,`post`],ups:[`beer`,`lungs`,`picks`,`arms`,`sense`,`hall`],goal:{gold:1800,chests:3},few:12,quick:480,gold:180,start:7,every:9},{id:`hoard`,name:`The Hoard`,blurb:`It has been asleep for a very long time.`,seed:97,recipe:{w:100,h:70,ore:1,caves:[{kind:`hoard`,n:1,r:[4.6,5],far:[.8,1]},{kind:`lake`,n:4,r:[1.9,3],far:[.28,.9]},{kind:`lava`,n:3,r:[1.7,2.6],far:[.4,.95]},{kind:`gas`,n:2,r:[1.8,2.5],far:[.35,.9]},{kind:`goblins`,n:2,r:[2,2.6],far:[.4,.9]},{kind:`spiders`,n:1,r:[2,2.4],far:[.5,.9]},{kind:`crypt`,n:1,r:[2,2.4],far:[.5,.9]},{kind:`vault`,n:3,r:[1.2,1.6],far:[.4,.95]},{kind:`lost`,n:2,r:[1.3,1.6],far:[.4,.8]},{kind:`mushrooms`,n:2,r:[1.7,2.3],far:[.3,.8]}]},tools:[`shout`,`sign`,`brace`,`wall`,`bomb`,`guard`,`horn`,`post`],ups:[`beer`,`lungs`,`picks`,`arms`,`sense`,`hall`],goal:{dragon:!0},few:25,quick:720,gold:200,start:8,every:8.5,raidAt:260,raidGap:140}],_=[`shout`,`sign`,`brace`,`wall`,`bomb`,`guard`,`horn`,`post`],v=r.map(e=>e.id),y=e=>({mode:`story`,id:e.id,name:e.name,seed:e.seed,recipe:e.recipe,tools:e.tools,ups:e.ups,goal:e.goal,secs:0,gold:e.gold,start:e.start,every:e.every,room:26,dark:!!e.dark,raidAt:e.raidAt??0,raidGap:e.raidGap??0,foes:e.foes??.8,mayLose:0}),b=(e,t,n,r)=>({mode:`wild`,id:`${e.id}-${t||`endless`}${n?`-dark`:``}`,name:`${e.name}, ${t?`${t} minutes`:`endless`}${n?`, dark`:``}`,seed:r,recipe:h(e),tools:_,ups:v,goal:null,secs:t*60,gold:e.gold,start:6,every:10/e.dwarfs,room:28,dark:n,raidAt:e.raidAt,raidGap:e.raidGap,foes:e.foes,mayLose:0,fast:e.fast??1}),x=e=>({mode:`rush`,id:`rush`,name:`Stampede`,seed:e,recipe:h(m[1]),tools:_,ups:v,goal:null,secs:0,gold:250,start:16,every:1.7,room:110,dark:!1,raidAt:150,raidGap:90,foes:1,mayLose:100}),S={w:50,h:40,ore:1.35,gates:4,caves:[{kind:`lake`,n:2,r:[1.6,2.1],far:[.72,1]},{kind:`lava`,n:2,r:[1.5,1.9],far:[.72,1]},{kind:`vault`,n:3,r:[1.1,1.3],far:[.55,1]},{kind:`mushrooms`,n:1,r:[1.3,1.6],far:[.55,.9]}]},C=e=>({mode:`siege`,id:`siege`,name:`Siege`,seed:e,recipe:S,tools:[`bow`,`sign`,`tap`,`wall`,`bomb`,`guard`,`horn`,`cannon`],ups:[`picks`,`arms`,`hall`],goal:null,secs:0,gold:220,start:1,every:6,room:1,dark:!1,raidAt:0,raidGap:0,foes:1,mayLose:0}),w=e=>({mode:`fair`,id:`fair`,name:`The fair`,seed:e,recipe:{w:30,h:23,ore:0,caves:[],stall:!0},tools:[`axe`],ups:[],goal:null,secs:60,gold:0,start:0,every:999,room:40,dark:!1,raidAt:0,raidGap:0,foes:1,mayLose:0}),T={FLOOR:0,PIT:1,DIRT:2,STONE:3,HARD:4,COPPER:5,SILVER:6,GOLD:7,GEM:8,BASALT:9,GLASS:10,WALL:11,BLOCK:12,HOME:13,EDGE:14,TOWER:15},E=[{name:`Tunnel`,secs:0,gold:0,note:``},{name:`Hole`,secs:0,gold:0,note:`Swallows water and lava until it is full.`},{name:`Dirt`,secs:2.8,gold:1,note:`Soft and quick to dig.`},{name:`Stone`,secs:4.6,gold:1,note:`Slower to dig than dirt.`},{name:`Hard rock`,secs:11,gold:2,note:`Very slow to dig.`},{name:`Copper`,secs:3.6,gold:5,note:`Pays 5 gold.`},{name:`Silver`,secs:4.2,gold:10,note:`Pays 10 gold.`},{name:`Gold`,secs:5,gold:20,note:`Pays 20 gold.`},{name:`Gems`,secs:7,gold:50,note:`Pays 50 gold.`},{name:`Cooled lava`,secs:2.6,gold:2,note:`Lava that went cold and hard. Dwarfs can dig it.`},{name:`Volcanic glass`,secs:9,gold:10,note:`Where water met lava. Slow to dig, pays 10 gold.`},{name:`Wooden wall`,secs:0,gold:0,note:`Holds back water and goblins. Lava burns it.`},{name:`Stone wall`,secs:0,gold:0,note:`Holds back everything, even lava.`},{name:`Hall`,secs:0,gold:0,note:``},{name:`Edge of the world`,secs:0,gold:0,note:`Nobody digs through this.`},{name:`Tower`,secs:0,gold:0,note:``}],D=e=>e<=T.PIT,O=e=>E[e].secs>0,k=e=>e>=T.COPPER&&e<=T.GEM,A={film:.3,most:.13},j={film:.45,most:.055},ee=class{flip=!1;wet=0;hot=0;foul=0;hurry=1;g;fresh;constructor(e){this.g=e,this.fresh=new Float32Array(e.n)}step(){let e=this.g,{w:t,n,rock:r,water:i,lava:a,gas:o,fire:s}=e;this.flip=!this.flip,this.wet=0,this.hot=0,this.foul=0;for(let e=0;e<n;e++)i[e]>0&&this.wet++,a[e]>0&&this.hot++,o[e]>0&&this.foul++;this.wet&&(this.spread(i,a,A.film,A.most),this.dry()),this.hot&&(this.spread(a,i,j.film,j.most*this.hurry),this.heat()),this.foul&&this.drift();for(let i=0;i<n;i++)if(r[i]===T.PIT&&this.swallow(i),s[i]>0&&this.burning(i),e.burn[i]>0){if(e.burn[i]-=.1,e.burn[i]<=0)e.burn[i]=0,r[i]===T.WALL&&e.become(i,T.FLOOR,`burnt`);else for(let e of[1,-1,t,-t])o[i+e]>.12&&this.light(i+e)}}spread(e,t,n,r){let{w:i,n:a,rock:o}=this.g,s=this.flip?1:-1;for(let c=0,l=this.flip?0:a-1;c<a;c++,l+=s)if(!(e[l]<=n))for(let a=0;a<4;a++){let s=this.flip?a===0?1:a===1?i:a===2?-1:-i:a===0?-i:a===1?-1:a===2?i:1,c=l+s;if(!D(o[c])||t[c]>.06)continue;let u=e[l]-e[c];if(u<=.004)continue;let d=Math.min(u*.42,r,e[l]-n);d>0&&(e[l]-=d,e[c]+=d,d>.002&&(this.fresh[c]=1.5))}}dry(){let{n:e,water:t,fire:n,burn:r}=this.g;for(let i=0;i<e;i++){let e=t[i];e<=0||(e>.1&&(n[i]=0,r[i]=0),e<A.film*1.3&&(t[i]=e-.0014,t[i]<.03&&(t[i]=0)))}}heat(){let e=this.g,{w:t,n,rock:r,water:i,lava:a,gas:o,burn:s,crust:c}=e;for(let l=0;l<n;l++){let n=a[l];if(!(n<=0)){for(let u of[1,-1,t,-t]){let t=l+u;if(i[t]>.05){let n=Math.min(i[t],a[l],.12);if(i[t]-=n,a[l]-=n*.6,c[l]+=n,Math.random()<.3&&e.steam(t),c[l]>.42){c[l]=0,a[l]=0,e.become(l,T.GLASS,`glass`);break}}r[t]===T.WALL&&n>.25&&s[t]<=0&&(s[t]=7),o[t]>.12&&this.light(t)}o[l]>.12&&this.light(l),this.fresh[l]>0?this.fresh[l]-=.1:a[l]>0&&n<j.film*1.25&&(a[l]=n-.0011,a[l]<.16&&(a[l]=0,e.become(l,T.BASALT,`cool`)))}}}drift(){let{w:e,n:t,rock:n,gas:r}=this.g;for(let i=0;i<t;i++){let t=r[i];if(t<=0)continue;let a=!1;for(let t of[1,e]){let e=i+t;if(!D(n[e]))continue;a=!0;let o=(r[i]-r[e])*.16;Math.abs(o)>.001&&(r[i]-=o,r[e]+=o)}(a||t<.5)&&(r[i]*=.9988),r[i]<.02&&(r[i]=0)}}swallow(e){let t=this.g,{w:n,water:r,lava:i,pit:a,rock:o}=t;for(let t=-1;t<=1;t++)for(let s=-1;s<=1;s++){let c=e+t*n+s;if(!D(o[c]))continue;let l=Math.min(r[c],.22),u=Math.min(i[c],.12);r[c]-=l,i[c]-=u,a[e]-=l+u*1.4}a[e]<=0&&(a[e]=0,t.become(e,T.FLOOR,`full`))}light(e){let t=this.g;t.fire[e]>0||t.gas[e]<=.05||(t.fire[e]=.32,t.flash(e,t.gas[e]>.62),t.gas[e]=0)}burning(e){let{w:t,fire:n,gas:r,rock:i,burn:a}=this.g;if(n[e]-=.1,!(n[e]>.12)){for(let n of[1,-1,t,-t])r[e+n]>.1&&this.light(e+n),i[e+n]===T.WALL&&a[e+n]<=0&&(a[e+n]=7);n[e]<0&&(n[e]=0)}}};function M(e,t){let{w:n,h:r}=e,i=n*r,a=new Uint8Array(i).fill(T.DIRT),o=new Int16Array(i).fill(-1),c=[],l=n>>1,u=r>>1,d=(e,t)=>t*n+e;if(e.stall){a.fill(T.STONE);let e=(e,t,n,r,i)=>{for(let o=t;o<=r;o++)for(let t=e;t<=n;t++)a[d(t,o)]=i};for(let e=0;e<n;e++)a[e]=a[d(e,r-1)]=T.EDGE;for(let e=0;e<r;e++)a[d(0,e)]=a[d(n-1,e)]=T.EDGE;for(let t of[3,6,9])e(1,t,n-2,t,T.FLOOR);return e(5,12,n-6,13,T.FLOOR),e(l-3,14,l+3,20,T.FLOOR),e(l-1,16,l+1,18,T.HOME),{w:n,h:r,rock:a,cave:o,caves:c,hx:l,hy:17,gates:[]}}let f=Array.from({length:4096},()=>t.next()),p=(e,t)=>f[(e*73^t*151)&4095],m=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return(p(n,r)*(1-o)+p(n+1,r)*o)*(1-s)+(p(n,r+1)*(1-o)+p(n+1,r+1)*o)*s},h=(e,t)=>Math.hypot((e-l)/(n/2-3),(t-u)/(r/2-3));for(let e=0;e<r;e++)for(let t=0;t<n;t++){let i=d(t,e),o=m(t*.13,e*.13)*.65+m(t*.31+40,e*.31)*.35,s=h(t,e);!t||!e||t===n-1||e===r-1?a[i]=T.EDGE:o+s*.12>.8&&s>.3?a[i]=T.HARD:o+s*.12>.56&&(a[i]=T.STONE)}let g=(e,t)=>Math.hypot((e-l)*.92,t-u)<3.6,_=[[n-4,u+t.int(13)-6],[3,u+t.int(13)-6],[l+t.int(21)-10,3],[l+t.int(21)-10,r-4]].map(([e,t])=>({x:e,y:t})).slice(0,e.gates??0);for(let e=_.length-1;e>0;e--){let n=t.int(e+1);[_[e],_[n]]=[_[n],_[e]]}let v=new Map;for(let i of e.caves)for(let e=0;e<i.n;e++)for(let f=0;f<260;f++){let p=t.range(i.r[0],i.r[1]),h=t.range(0,Math.PI*2),g=t.range(i.far[0],i.far[1]),y=Math.round(l+Math.cos(h)*g*(n/2-3-p)),b=Math.round(u+Math.sin(h)*g*(r/2-3-p));if(Math.hypot(y-l,b-u)<6.5+p||_.some(e=>Math.hypot(e.x-y,e.y-b)<p+4))continue;let x=[],S=Math.ceil(p*1.35),C=!1;for(let t=b-S-2;t<=b+S+2&&!C;t++)for(let i=y-S-2;i<=y+S+2;i++){let a=i>1&&t>1&&i<n-2&&t<r-2,s=Math.hypot(i-y,t-b);if(s<=p*(.84+.42*m(i*.6+e*9,t*.6+f))){if(!a){C=!0;break}x.push(d(i,t))}if(a&&s<p+2.6&&o[d(i,t)]>=0){C=!0;break}}if(C||x.length<3)continue;let w=new Set(x),E=new Set([d(y,b)]),D=[d(y,b)];for(;D.length;){let e=D.pop();for(let t of[1,-1,n,-n])w.has(e+t)&&!E.has(e+t)&&(E.add(e+t),D.push(e+t))}let O=v.get(i.kind);O?.length||(O=[...s[i.kind].names],v.set(i.kind,O));let k=c.length,A=O.splice(t.int(O.length),1)[0];for(let e of E)a[e]=T.FLOOR,o[e]=k;c.push({id:k,kind:i.kind,name:A,x:y,y:b,r:p,cells:[...E].sort((e,t)=>e-t),open:!1,seen:!1,sealed:!1,paid:!1});break}let y=Math.round(i*.0125*e.ore);for(let e=0;e<y;e++){let e=2+t.int(n-4),i=2+t.int(r-4),o=h(e,i),s=t.next();if(o<.1)continue;let c=o>.55&&s<.13?T.GEM:s<.1+o*.32?T.GOLD:s<.36+o*.32?T.SILVER:T.COPPER,l=c===T.GEM?2+t.int(3):4+t.int(5),u=t.pick([-1,1]),f=t.pick([-1,1]);for(let o=0;o<40&&l>0;o++){let o=d(e,i);if(E[a[o]].secs>0&&a[o]<=T.HARD&&!g(e,i)&&(a[o]=c,l--),t.next()<.5?e+=u:i+=f,t.next()<.18&&(u=-u),t.next()<.18&&(f=-f),e<2||i<2||e>n-3||i>r-3)break}}for(let e=u-4;e<=u+4;e++)for(let t=l-4;t<=l+4;t++)g(t,e)&&(a[d(t,e)]=Math.abs(t-l)<=1&&Math.abs(e-u)<=1?T.HOME:T.FLOOR);for(let e of _)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)a[d(e.x+n,e.y+t)]=T.FLOOR;return{w:n,h:r,rock:a,cave:o,caves:c,hx:l,hy:u,gates:_}}var te=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y);function ne(e){for(let t of[...e.guards]){t.px=t.x,t.py=t.y;let n=e.cell(t);if(e.lava[n]>.08){e.kill(t,`lava`);continue}if(e.water[n]>.55){if(t.wet+=F,t.wet>5){e.kill(t,`water`);continue}}else t.wet=Math.max(0,t.wet-F);t.gap-=F;let r=ie(e,t);if(r){t.act=`hit`,t.face=Math.atan2(r.y-t.y,r.x-t.x),t.gap<=0&&(t.gap=.7,e.hurt(r,(1.7+t.level*.5)*(1+.22*e.up(`arms`)),t),e.events.push({k:`hit`,x:r.x,y:r.y,foe:!0,kind:r.kind}));continue}let i=e.nests.find(n=>te(n,t)<1.5&&e.known[e.at(n.x,n.y)]);if(i){t.act=`hit`,t.face=Math.atan2(i.y-t.y,i.x-t.x),t.gap<=0&&(t.gap=.7,i.hp-=2.2*(1+.22*e.up(`arms`)),e.events.push({k:`hit`,x:i.x,y:i.y,foe:!0,kind:`nest`}));continue}if(t.hp<t.max&&(t.hp=Math.min(t.max,t.hp+F*(e.home[n]>=0&&e.home[n]<4?1.2:.35))),t.plan.length){t.act=`run`,!D(e.rock[t.plan[0]])||e.lava[t.plan[0]]>.05?t.plan=[]:e.go(t,t.plan[0],2.7*(e.water[n]>.35?.6:1))&&(t.plan.shift(),e.foeAt[e.cell(t)]>0&&(t.plan=[]));continue}let a=e.foeAt[n],o=t.post%e.w,s=Math.floor(t.post/e.w);if(a>0&&a<=14&&Math.hypot(o-t.x,s-t.y)<18){let r=ae(e,e.foeAt,n,!0);if(r>=0){t.plan=[r];continue}}let c=e.nests.find(t=>e.known[e.at(t.x,t.y)]&&Math.hypot(t.x-o,t.y-s)<9),l=c?e.at(c.x,c.y):t.post;if(n===l||!c&&Math.hypot(o-t.x,s-t.y)<1.6&&re(e,t)<3)t.act=`idle`;else{if(e.tick%8==t.id%8){let r=e.reach(l,!1,400,e=>e===n);r.has(n)&&(t.plan=e.way(r,n).slice(0,12))}t.act=`idle`}}}var re=(e,t)=>e.guards.filter(e=>e!==t&&Math.abs(e.x-t.x)<.4&&Math.abs(e.y-t.y)<.4).length;function ie(e,t){let n=null,r=1.35;for(let i of e.foes){if(i.asleep&&i.kind!==`dragon`)continue;let e=te(i,t)-(i.kind===`dragon`?.9:0);e<r&&i.hp>0&&(r=e,n=i)}return n}function ae(e,t,n,r){let i=-1,a=t[n]<0?9999:t[n],o=e.tick+n&3,s=e.sides();for(let c=0;c<4;c++){let l=n+s[c+o&3],u=t[l];u>=0&&u<a&&(!r||e.safe(l))&&(a=u,i=l)}return i}function oe(e){for(let t of[...e.foes]){t.px=t.x,t.py=t.y,t.hurt=Math.max(0,t.hurt-F);let n=e.cell(t),r=a[t.kind];if(e.lava[n]>.08&&t.kind!==`dragon`&&(t.hp-=F*12),e.water[n]>.55&&t.kind!==`bones`?(t.wet+=F,t.kind===`dragon`?t.hp-=F*3.5:t.wet>3&&(t.hp-=F*5)):t.wet=Math.max(0,t.wet-F),t.hp<=0){de(e,t);continue}if(t.asleep||(t.gap-=F,t.breath-=F,t.kind===`dragon`&&t.breath<=0&&t.wet<=0&&fe(e,t))||t.act===`breathe`&&t.breath>2.4||le(e,t,r.hit,r.gap))continue;let i=r.speed*(e.setup.fast??1)*t.slow*(e.water[n]>.35?.5:1);if(t.plan.length){let n=t.plan[0];if(D(e.rock[n])){t.act=`walk`,(e.lava[n]>.06&&t.kind!==`dragon`||e.go(t,n,i))&&(t.plan=[]);continue}if(O(e.rock[n])&&!e.braced[n]&&(t.kind===`sapper`||e.siege)){t.act=`dig`,t.face=Math.atan2(Math.floor(n/e.w)-t.y,n%e.w-t.x),e.dmg[n]+=F*(t.kind===`sapper`?4.2:1.3)*(e.siege?1.4:1)/E[e.rock[n]].secs,e.tick%9==0&&e.events.push({k:`chip`,x:n%e.w,y:Math.floor(n/e.w),rock:e.rock[n]}),e.dmg[n]>=1&&se(e,n);continue}t.plan=[]}if((t.kind===`sapper`||e.siege&&e.prey2[n]<0)&&e.prey[n]<0){let r=ce(e,n);r>=0&&(t.plan=[r]);continue}if(e.prey[n]<0&&t.lead){let r=e.foes.find(e=>e.id===t.lead);if(r&&te(r,t)>1.5){let i=e.reach2(n,e.cell(r));i>=0&&(t.plan=[i])}if(t.act=`idle`,r)continue}let o=ae(e,e.prey,n,!1);if(o<0&&(o=ae(e,e.prey2,n,!1)),o>=0){let n=e.rock[o];n===T.WALL||n===T.BLOCK?ue(e,t,o,r.hit,r.gap):t.plan=[o]}else t.act=`idle`}for(let t of[...e.nests]){let n=e.at(t.x,t.y);(e.water[n]>.8||e.lava[n]>.1)&&(t.hp-=F*3),e.fire[n]>0&&(t.hp-=F*20),t.hp<=0?(e.nests.splice(e.nests.indexOf(t),1),e.tally.nests++,e.earn(70),e.events.push({k:`nest`,x:t.x,y:t.y},{k:`pay`,x:t.x,y:t.y,gold:70,why:`nest`})):e.known[n]&&(t.t-=.05)<=0&&(t.t=(t.kind===`goblin`?11:8)/e.setup.foes,e.foes.filter(e=>e.cave===t.cave).length<7&&e.foe(t.kind,t.x,t.y,!1,t.cave))}}function se(e,t){let n=e.score,r=e.gold,i=e.tally.dug;e.open(t,null,0),e.score=n,e.gold=r,e.tally.dug=i}function ce(e,t){let n=e.hx-t%e.w,r=e.hy-Math.floor(t/e.w),i=Math.sign(n)||1,a=(Math.sign(r)||1)*e.w,o=Math.abs(n)>Math.abs(r)?[i,a,-a,-i]:[a,i,-i,-a];e.rng.next()<.12&&o.push(o.shift());for(let n of o){let r=e.rock[t+n];if(D(r)&&e.water[t+n]<.5&&e.lava[t+n]<.05||O(r)&&!e.braced[t+n])return t+n}return-1}function le(e,t,n,r){let i=t.kind===`dragon`?2:1.25,a=null,o=i,s=`miner`,c=-1;if(e.guards.forEach((e,n)=>{let r=te(e,t);r<o&&(o=r,a=e,s=`guard`,c=n)}),e.miners.forEach((e,n)=>{let r=te(e,t)+.15;r<o&&(o=r,a=e,s=`miner`,c=n)}),a||e.homes.forEach((e,n)=>{let r=e.hall?1.5:.5;Math.max(Math.abs(e.x-t.x)-r,Math.abs(e.y-t.y)-r)<(t.kind===`dragon`?1.4:.75)&&(a=e,s=`home`,c=n)}),!a)return!1;let l=a;if(t.act=`hit`,t.plan=[],t.face=Math.atan2(l.y-t.y,l.x-t.x),t.gap>0)return!0;if(t.gap=r,e.events.push({k:`hit`,x:l.x,y:l.y,foe:!1,kind:t.kind}),s===`home`)e.batter(e.homes[c],n*.7,t.kind);else{let r=s===`guard`?e.guards[c]:e.miners[c];r.hp-=n,r.hp<=0&&e.kill(r,t.kind)}return!0}function ue(e,t,n,r,i){if(t.act=`hit`,t.face=Math.atan2(Math.floor(n/e.w)-t.y,n%e.w-t.x),t.gap>0)return;t.gap=i;let a=e.rock[n]===T.BLOCK?90:26;e.dmg[n]+=r/a*(t.kind===`dragon`?4:1),e.events.push({k:`chip`,x:n%e.w,y:Math.floor(n/e.w),rock:e.rock[n]}),e.dmg[n]>=1&&(e.open(n,null),e.events.push({k:`burnt`,x:n%e.w,y:Math.floor(n/e.w)}))}function de(e,t){if(t.kind===`bones`&&!t.rose&&t.wet<=0&&e.lava[e.cell(t)]<=.05){t.rose=!0,t.hp=t.max*.5,t.gap=3,t.act=`sleep`,e.events.push({k:`rise`,x:t.x,y:t.y}),t.asleep=!1;return}e.foes.splice(e.foes.indexOf(t),1),e.tally.slain++;let n=a[t.kind].gold;e.earn(n),t.kind===`dragon`&&e.tally.dragon++,e.events.push({k:`slain`,x:t.x,y:t.y,kind:t.kind},{k:`pay`,x:t.x,y:t.y,gold:n,why:t.kind})}function fe(e,t){let n=null,r=6.5;for(let i of[...e.guards,...e.miners,...e.homes]){let a=te(i,t);a<r&&e.sees(t,i)&&(r=a,n=i)}if(!n)return t.breath=.5,!1;t.breath=3.4,t.act=`breathe`,t.plan=[],t.face=Math.atan2(n.y-t.y,n.x-t.x);let i=Math.cos(t.face),a=Math.sin(t.face);e.events.push({k:`breath`,x:t.x,y:t.y,dx:i,dy:a});let o=n=>{let r=n.x-t.x,o=n.y-t.y,s=Math.hypot(r,o);return s>.4&&s<6&&(r*i+o*a)/s>.86&&e.sees(t,n)};for(let t of e.miners.filter(o))e.kill(t,`dragon`);for(let t of e.guards.filter(o))t.hp-=4.5,t.hp<=0&&e.kill(t,`dragon`);for(let t of e.homes)o(t)&&e.batter(t,7,`dragon`);for(let n=-6;n<=6;n++)for(let r=-6;r<=6;r++){let i=Math.round(t.x)+r,a=Math.round(t.y)+n;if(i<1||a<1||i>e.w-2||a>e.h-2)continue;let s=e.at(i,a);(D(e.rock[s])||e.rock[s]===T.WALL)&&o({x:i,y:a})&&(e.gas[s]>.05&&e.flow.light(s),e.rock[s]===T.WALL&&e.burn[s]<=0&&(e.burn[s]=4))}return!0}var pe=2.3,me=3.7,he=3.2;function ge(e,t){let n=e.cell(t),r=e.water[n];if(e.lava[n]>.08){e.kill(t,`lava`);return}if(r>.55){if(t.wet+=F,t.wet>he){e.kill(t,`water`);return}}else t.wet=Math.max(0,t.wet-F*.7);if(e.gas[n]>.22){if(t.foul+=F,t.foul>16){e.kill(t,`gas`);return}}else t.foul=Math.max(0,t.foul-F);t.t-=F,(t.look-=.05)<=0&&(t.look=.18+e.rng.next()*.12,be(e,n)&&(t.mode!==`flee`&&e.rng.next()<.35&&e.say(t.id,e.pick(l.flee)),t.mode!==`flee`&&(e.release(t),t.plan=[],t.order=0,t.warn=0),t.mode=`flee`,t.t=2.2+e.rng.next()*1.6));let i=(t.mode===`work`||t.mode===`rest`?pe:me)*(t.habit===`quick`?1.35:1)*(r>.35?.55:1);if(t.mode===`flee`||t.mode===`shoo`){if(t.t<=0){t.mode=`work`,t.plan=[];return}Se(e,t,n,i);return}if(t.mode===`rest`){t.act=`idle`,t.t<=0&&(t.mode=`work`);return}if(!t.plan.length&&(Te(e,t),!t.plan.length)){t.mode=`rest`,t.t=1+e.rng.next(),t.act=`idle`;return}let a=t.plan[0];if(D(e.rock[a])){if(t.warn=0,!e.safe(a)){e.release(t),t.plan=[],t.order=0,t.act=`idle`;return}t.act=`walk`,e.go(t,a,i)&&(t.plan.shift(),t.claim===a&&e.release(t),t.plan.length||(t.order=0,t.chest&&ye(e,t)),e.known[a]&&!e.torchNear(a,8)&&(e.torch[a]=1))}else!e.diggable(a)||Math.abs(a%e.w-t.x)+Math.abs(Math.floor(a/e.w)-t.y)>1.6?(e.release(t),t.plan=[],t.order=0):_e(e,t,a)}function _e(e,t,n){let r=n%e.w,i=Math.floor(n/e.w),a=e.rock[n];if(t.act=`dig`,t.face=Math.atan2(i-t.y,r-t.x),t.wary!==n){t.wary=n;let a=e.behind(n);if(t.warn=a?2:0,t.warnCave=a?a.id:-1,a&&!t.order&&e.rng.next()<(t.habit===`careful`?.9:e.up(`sense`)*.15)){e.say(t.id,e.pick(l.careful)),e.keepOut(r,i,1.5,45),e.release(t),t.plan=[],t.warn=0;return}if(!a){let r=ve(e,t,n);r>=0&&(t.warn=1,t.warnCave=r)}}let o=(1+.2*e.up(`picks`))*(t.habit===`strong`?1.7:1)*(t.foul>0?.5:1)*(e.siege?5:1);e.dmg[n]+=F*o/E[a].secs,(t.swing+=.05)>.5&&(t.swing-=.5,e.events.push({k:`chip`,x:r,y:i,rock:a}),a!==T.DIRT&&e.gas[e.cell(t)]>.15&&e.rng.next()<.03&&e.flow.light(e.cell(t))),e.dmg[n]>=1&&(t.warn=0,t.wary=0,e.open(n,t))}function ve(e,t,n){let r=n-e.cell(t);for(let t=1,i=n;t<=2;t++){if((i+=r)<0||i>=e.n||!O(e.rock[i])||e.braced[i])return-1;let t=e.behind(i);if(t)return t.id}return-1}function ye(e,t){let n=e.chests.find(e=>e.id===t.chest);t.chest=0,!n||Math.hypot(n.x-t.x,n.y-t.y)>1.3?n&&(n.by=0):(e.chests.splice(e.chests.indexOf(n),1),e.tally.chests++,e.earn(n.gold),e.events.push({k:`chest`,x:n.x,y:n.y,gold:n.gold}),e.say(t.id,e.pick(l.rich)))}function be(e,t){let n=e.foeAt[t];if(n>=0&&n<=4||xe(e,t))return!0;for(let n of e.sides()){let r=t+n;if(D(e.rock[r])){if(xe(e,r))return!0;for(let t of e.sides())if(t!==-n&&D(e.rock[r+t])&&xe(e,r+t))return!0}}for(let n of e.bombs)if(Math.hypot(n.x-t%e.w,n.y-Math.floor(t/e.w))<3.6)return!0;return!1}var xe=(e,t)=>e.water[t]>.44||e.lava[t]>.05||e.fire[t]>0;function Se(e,t,n,r){if(t.plan.length){t.act=t.wet>.2?`swim`:`run`,(!D(e.rock[t.plan[0]])||e.lava[t.plan[0]]>.05||e.go(t,t.plan[0],r))&&(t.plan=[]);return}let i=e.home[n],a=e.bombs.find(e=>Math.hypot(e.x-t.x,e.y-t.y)<3.8);if(i>=0&&i<=1&&!a){t.act=`idle`;return}let o=-1,s=1e9;for(let t of e.sides()){let r=n+t;if(!D(e.rock[r])||e.rock[r]===T.PIT||e.lava[r]>.05)continue;let i=e.home[r],c=i>=0?i:300;c+=e.water[r]*60,e.fire[r]>0&&(c+=200);for(let t of e.sides())e.lava[r+t]>.05&&(c+=80);let l=e.foeAt[r];l>=0&&l<5&&(c+=(5-l)*9),a&&(c-=Math.hypot(a.x-r%e.w,a.y-Math.floor(r/e.w))*30),(c+=e.rng.next()*.4)<s&&(s=c,o=r)}o>=0?(t.plan=[o],t.act=`run`):t.act=`idle`}var Ce=(e,t,n)=>{e.release(t),t.claim=n,e.claims[n]<250&&e.claims[n]++};function we(e,t,n){let r=0;for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++){let o=t+i*e.w+a;(a||i)&&o!==n&&e.known[o]&&D(e.rock[o])&&(r+=a&&i?1:1.5)}return r<=1.5}function Te(e,t){if(e.siege){pt(e,t);return}let n=e.cell(t),{w:r,rng:i}=e,a=n%r,o=Math.floor(n/r);for(let n of e.signs)if(n.uses>0&&Math.abs(n.x-a)+Math.abs(n.y-o)<=1&&!(t.habit===`stubborn`&&i.next()<.5)&&(e.follow(t,n,n.x===a&&n.y===o?[]:[e.at(n.x,n.y)]),t.plan.length))return;for(let r of e.chests)if(!r.by&&e.known[e.at(r.x,r.y)]){if(Math.hypot(r.x-a,r.y-o)>26)continue;let i=e.at(r.x,r.y),s=e.reach(i,!1,45,e=>e===n);if(s.has(n)){r.by=t.id,t.chest=r.id,t.plan=e.way(s,n),t.plan.length||ye(e,t);return}}let s=-1,c=1;for(let t of e.sides()){let r=n+t;k(e.rock[r])&&e.diggable(r)&&E[e.rock[r]].gold>c&&(c=E[e.rock[r]].gold,s=r)}if(s>=0){N(e,t,s-n),Ce(e,t,s),t.plan=[s];return}let l=t.habit===`greedy`?6:2,u=-1,d=l+1;for(let t=-l;t<=l;t++)for(let n=-l;n<=l;n++){let i=Math.abs(n)+Math.abs(t);if(i<2||i>=d||a+n<1||o+t<1||a+n>r-2||o+t>e.h-2)continue;let s=e.at(a+n,o+t);k(e.rock[s])&&e.diggable(s)&&e.claims[s]<2&&(d=i,u=s)}if(u>=0&&i.next()<.85){let s=u%r-a,c=Math.floor(u/r)-o,l=Ee(e,n,s,c,i.next()<.5)??Ee(e,n,s,c,!0)??Ee(e,n,s,c,!1);if(l){Ce(e,t,u),t.plan=l,N(e,t,l[0]-n);return}}let f=n+t.hx+t.hy*r;if(e.diggable(f)&&e.claims[f]<2&&i.next()<.88&&(we(e,f,n)||i.next()<.12))Ce(e,t,f),t.plan=[f];else{for(let a of i.next()<.5?[1,-1]:[-1,1]){let o=-t.hy*a,s=t.hx*a,c=n+o+s*r;if(e.diggable(c)&&e.claims[c]<2&&we(e,c,n)&&i.next()<.6){t.hx=o,t.hy=s,Ce(e,t,c),t.plan=[c];return}}tt(e,t,n)}}function N(e,t,n){t.hx=n===1?1:n===-1?-1:0,t.hy=n===e.w?1:n===-e.w?-1:0,!t.hx&&!t.hy&&(t.hx=1)}function Ee(e,t,n,r,i){let a=[],o=Math.sign(n),s=Math.sign(r),c=t,l=(t,n)=>{for(let r=0;r<t;r++){if(c+=n,D(e.rock[c])?!e.known[c]||!e.safe(c):!e.diggable(c))return!1;a.push(c)}return!0};return(i?l(Math.abs(n),o)&&l(Math.abs(r),s*e.w):l(Math.abs(r),s*e.w)&&l(Math.abs(n),o))&&a.length?a:null}var et={seen:new Int32Array,back:new Int32Array,list:new Int32Array,n:0};function tt(e,t,n){let{rng:r,w:i}=e;et.seen.length<e.n&&(et.seen=new Int32Array(e.n),et.back=new Int32Array(e.n),et.list=new Int32Array(e.n));let a=++et.n,{seen:o,back:s,list:c}=et,l=260+r.int(420),u=0,d=0,f=-1,p=-1,m=-1e9;c[d++]=n,o[n]=a,s[n]=-1;let h=e.sides();for(;u<d&&u<l;){let t=c[u++];for(let n of h){let i=t+n;if(D(e.rock[i])){o[i]!==a&&e.known[i]&&e.safe(i)&&(o[i]=a,s[i]=t,c[d++]=i);continue}if(!e.diggable(i)||e.claims[i]>1)continue;let l=r.next()*1.5+(k(e.rock[i])?1.4:0)+(we(e,i,t)?.9:-.8)-e.claims[i]*.8+Math.min(.9,u*.0022)-(e.rock[i]===T.HARD?.8:0);l>m&&(m=l,f=i,p=t)}}if(f<0){e.home[n]>2&&(t.mode=`shoo`,t.t=3);return}let g=[f];for(let e=p;e!==n&&e>=0;e=s[e])g.unshift(e);N(e,t,f-p),Ce(e,t,f),t.plan=g}var P=class{s;constructor(e=1){this.s=e>>>0||1}next(){let e=this.s;return e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,this.s=e,e/4294967296}range(e,t){return e+(t-e)*this.next()}int(e){return Math.floor(this.next()*e)}pick(e){return e[this.int(e.length)]}},F=.05,I=class{setup;rng;flow;w;h;n;hx;hy;rock;cave;caves;braced;known;torch;claims;dmg;noDig;water;lava;gas;fire;burn;crust;pit;home;prey;foeAt;prey2;miners=[];guards=[];foes=[];homes=[];nests=[];chests=[];signs=[];bombs=[];towers=[];shots=[];siege=null;fair=null;gold;score=0;time=0;tick=0;lost=0;fallen=[];room;spawnT=1;raidT;raids=0;ups=Object.fromEntries(r.map(e=>[e.id,0]));cool={};tally={dug:0,sealed:0,nests:0,chests:0,dragon:0,slain:0,floods:0,came:0};events=[];alarms=[];over=null;harm={};version=1;ids=1;queue;milestone=0;rim=[];constructor(e){this.setup=e,this.rng=new P(e.seed*7919+13);let t=M(e.recipe,this.rng),n=this.n=t.w*t.h;this.w=t.w,this.h=t.h,this.hx=t.hx,this.hy=t.hy,this.rock=t.rock,this.cave=t.cave,this.caves=t.caves;let r=()=>new Float32Array(n),i=()=>new Uint8Array(n),a=()=>new Int16Array(n).fill(-1);this.braced=i(),this.known=i(),this.torch=i(),this.claims=i(),this.dmg=r(),this.noDig=r(),this.water=r(),this.lava=r(),this.gas=r(),this.fire=r(),this.burn=r(),this.crust=r(),this.pit=r(),this.home=a(),this.prey=a(),this.foeAt=a(),this.prey2=a(),this.queue=new Int32Array(n),this.gold=e.gold,this.room=e.room,this.raidT=e.raidAt,this.homes.push({id:this.id(),x:t.hx,y:t.hy,hp:100,max:100,hall:!0,gap:0,aim:0,hurt:0});for(let e=0;e<n;e++)this.rock[e]===T.FLOOR&&this.cave[e]<0&&(this.known[e]=1);for(let[e,n]of[[-3,-2],[3,-2],[-3,2],[3,2]])this.torch[this.at(t.hx+e,t.hy+n)]=1;for(let e of this.caves)this.furnish(e);if(this.rim=this.caves.map(e=>{let t=new Set;for(let n of e.cells)for(let e of this.sides())D(this.rock[n+e])||t.add(n+e);return[...t]}),this.flow=new ee(this),this.flow.hurry=e.fast??1,e.mode===`siege`&&(this.siege={wave:0,t:75,on:!1,open:1,gates:t.gates,queue:[],clock:0,hp:1}),e.mode===`fair`){this.fair={streak:0,best:0,hits:0,thrown:0,t:1.2,mood:0};for(let e=0;e<17;e++){let t=this.extra(6+e*1.1+this.rng.next()*.4,12.2+e%2*.9);t.face=-Math.PI/2}}for(let t=0;t<e.start;t++)this.hire(t*.35);this.fields();for(let e=0;e<n;e++)this.known[e]&&this.scout(e);this.events.length=0}id(){return this.ids++}at(e,t){return t*this.w+e}cell(e){return Math.round(e.y)*this.w+Math.round(e.x)}sides(){return[1,-1,this.w,-this.w]}say(e,t){this.events.push({k:`say`,id:e,text:t})}pick(e){return this.rng.pick(e)}up(e){return this.ups[e]}furnish(e){let{rng:t,setup:n}=this,r=this.at(e.x,e.y),i=(n,r)=>{for(let i=0;i<r;i++){let r=t.pick(e.cells);this.foe(n,r%this.w,Math.floor(r/this.w),!0,e.id)}};if(e.kind===`lake`)for(let t of e.cells)this.water[t]=2.2+e.r*1.05;else if(e.kind===`lava`)for(let t of e.cells)this.lava[t]=1.5+e.r*.75;else if(e.kind===`gas`)for(let t of e.cells)this.gas[t]=1.6+e.r*.5;else if(e.kind===`goblins`)this.nests.push({id:this.id(),x:e.x,y:e.y,hp:26,kind:`goblin`,cave:e.id,t:9}),i(`goblin`,Math.round((e.r*1.9+.5)*n.foes));else if(e.kind===`spiders`)this.nests.push({id:this.id(),x:e.x,y:e.y,hp:16,kind:`spider`,cave:e.id,t:7}),i(`spider`,Math.round((e.r*2.2+.5)*n.foes));else if(e.kind===`crypt`)i(`bones`,Math.round((e.r*1.7+.5)*n.foes)),this.chests.push({id:this.id(),x:e.x,y:e.y,gold:130,cave:e.id,by:0});else if(e.kind===`vault`)this.chests.push({id:this.id(),x:e.x,y:e.y,gold:60+t.int(5)*20,cave:e.id,by:0});else if(e.kind===`hoard`){this.foe(`dragon`,e.x,e.y,!0,e.id);for(let[t,n]of[[-3,0],[3,1],[0,-3],[1,3]])e.cells.includes(r+t+n*this.w)&&this.chests.push({id:this.id(),x:e.x+t,y:e.y+n,gold:150,cave:e.id,by:0})}}hire(e=0){let t=this.rng.next()*100,n=`plain`;for(let e of Object.keys(o))if((t-=o[e].share)<0){n=e;break}this.setup.mode===`siege`&&(n=`plain`);let r=this.rng.int(4),i=this.hx+this.rng.int(3)-1,a=this.hy+2,s={id:this.id(),name:p(()=>this.rng.next()),habit:n,x:i,y:a,px:i,py:a,face:Math.PI/2,pace:0,act:`walk`,hp:4,max:4,plan:[],hx:[1,-1,0,0][r],hy:[0,0,1,-1][r],mode:`rest`,t:.2+e,look:this.rng.next()*.3,wet:0,foul:0,dug:0,order:0,warn:0,warnCave:-1,wary:0,claim:-1,swing:0,chest:0};return this.miners.push(s),this.tally.came++,this.events.push({k:`born`,x:i,y:a,guard:!1}),s}extra(e,t){let n=this.hire();return n.x=n.px=e,n.y=n.py=t,n.habit=`plain`,n.mode=`rest`,n.t=1e9,n}foe(e,t,n,r,i){let o=a[e],s=e===`dragon`?o.hp*Math.min(1,this.setup.foes):o.hp*(.85+this.setup.foes*.15),c={id:this.id(),kind:e,x:t,y:n,px:t,py:n,face:this.rng.range(0,6.28),pace:0,act:r?`sleep`:`walk`,hp:s,max:s,plan:[],asleep:r,cave:i,gap:this.rng.next(),wet:0,rose:!1,breath:2,lead:0,hurt:0,slow:1};return this.foes.push(c),c}recruit(e,t,n,r=1){let i=(12+r*3)*(1+.22*this.up(`arms`)),a={id:this.id(),name:p(()=>this.rng.next()),x:e,y:t,px:e,py:t,face:Math.PI/2,pace:0,act:`walk`,hp:i,max:i,plan:[],level:r,kills:r>1?3:0,post:n,gap:0,wet:0,foe:0};return this.guards.push(a),this.events.push({k:`born`,x:e,y:t,guard:!0}),a}open(e,t,n=1){let r=this.rock[e],i=e%this.w,a=Math.floor(e/this.w);if(D(r)||r===T.EDGE||r===T.HOME)return;r===T.TOWER&&(this.towers=this.towers.filter(e=>e.x!==i||e.y!==a)),this.rock[e]=T.FLOOR,this.braced[e]=0,this.dmg[e]=0,this.burn[e]=0,this.version++;let o=O(r)?Math.round(E[r].gold*n):0;t&&(t.dug++,o>=20&&this.rng.next()<.6&&this.say(t.id,this.pick(l.rich))),O(r)&&(this.tally.dug++,this.earn(o)),this.events.push({k:`dug`,x:i,y:a,rock:r,gold:o}),this.join(e),this.known[e]&&this.scout(e),this.known[e]&&!this.torchNear(e,5.2)&&(this.torch[e]=1);let s=Math.floor(this.tally.dug/250);if(s>this.milestone){this.milestone=s;let e=40+s*10;this.earn(e),this.events.push({k:`milestone`,n:s*250,gold:e})}}shows(e){if(this.known[e])return!0;let t=this.cave[e];return t<0?!this.setup.dark:!this.setup.dark&&this.caves[t].seen}scout(e){if(this.setup.dark)return;let t=e%this.w,n=Math.floor(e/this.w);for(let e of this.caves)!e.seen&&Math.hypot(e.x-t,e.y-n)<e.r+6&&e.cells.some(e=>Math.hypot(e%this.w-t,Math.floor(e/this.w)-n)<4.3)&&(e.seen=!0,this.events.push({k:`scout`,x:e.x,y:e.y,cave:e.id}))}torchNear(e,t){let n=e%this.w,r=Math.floor(e/this.w),i=Math.floor(t);for(let e=Math.max(0,r-i);e<=Math.min(this.h-1,r+i);e++)for(let a=Math.max(0,n-i);a<=Math.min(this.w-1,n+i);a++)if(this.torch[this.at(a,e)]&&Math.hypot(a-n,e-r)<=t)return!0;return!1}join(e){let t=this.sides().filter(t=>D(this.rock[e+t]));if(!t.some(t=>this.known[e+t]))return;this.known[e]=1;let n=t.filter(t=>!this.known[e+t]).map(t=>e+t),r=new Set;for(let e of n)this.known[e]=1;for(;n.length;){let e=n.pop();this.cave[e]>=0&&r.add(this.cave[e]);for(let t of this.sides())D(this.rock[e+t])&&!this.known[e+t]&&(this.known[e+t]=1,n.push(e+t))}for(let t of r)this.breach(this.caves[t],e)}breach(e,t){if(e.open)return;e.open=!0,e.seen=!0;let n=t%this.w,r=Math.floor(t/this.w);(e.kind===`lake`||e.kind===`lava`)&&this.tally.floods++,this.events.push({k:`breach`,x:n,y:r,cave:e.id});for(let t of this.foes)t.cave===e.id&&t.asleep&&(t.asleep=!1,t.act=`idle`,t.gap=.3+this.rng.next()*(t.kind===`bones`?2.5:.8),t.kind===`dragon`&&this.events.push({k:`wake`,x:t.x,y:t.y,kind:t.kind}));if(e.kind===`mushrooms`){this.room+=this.siege?1:6;for(let e=0;e<(this.siege?1:3);e++)this.hire(e*.4)}if(e.kind===`lost`){let n=2+ +(this.rng.next()<.4);for(let r=0;r<n;r++){let n=this.rng.pick(e.cells);this.recruit(n%this.w,Math.floor(n/this.w),t,2)}this.earn(40),this.events.push({k:`pay`,x:e.x,y:e.y,gold:40,why:`rescue`})}}become(e,t,n){let r=e%this.w,i=Math.floor(e/this.w);if(this.rock[e]=t,this.version++,this.events.push({k:n,x:r,y:i}),D(t))this.join(e);else{this.known[e]=0,this.torch[e]=0,this.dmg[e]=0;for(let t of[...this.miners,...this.guards])if(this.cell(t)===e){let n=this.sides().find(t=>D(this.rock[e+t])&&this.lava[e+t]<.1);n===void 0?this.kill(t,`lava`):(t.x=(e+n)%this.w,t.y=Math.floor((e+n)/this.w),t.plan=[])}for(let t of this.foes)this.cell(t)===e&&t.kind!==`dragon`&&(t.hp=0)}}flash(e,t){let n=e%this.w,r=Math.floor(e/this.w);this.events.push({k:`flame`,x:n,y:r,strong:t});for(let e of this.miners)Math.abs(e.x-n)<.75&&Math.abs(e.y-r)<.75&&(e.hp=-9);for(let e of this.miners)e.hp<-8&&(e.hp=1,this.kill(e,`fire`));for(let e of this.guards)Math.abs(e.x-n)<.75&&Math.abs(e.y-r)<.75&&(e.hp-=5,e.hp<=0&&this.kill(e,`fire`));for(let e of this.foes)Math.abs(e.x-n)<.75&&Math.abs(e.y-r)<.75&&e.kind!==`dragon`&&(e.hp-=7);if(t)for(let t of this.sides()){let n=e+t,r=this.rock[n];(O(r)||r===T.WALL)&&!this.braced[n]&&r!==T.HARD&&this.rng.next()<.3&&this.open(n,null,.5)}}steam(e){this.events.push({k:`steam`,x:e%this.w,y:Math.floor(e/this.w)})}blast(e,t,n){this.events.push({k:`boom`,x:e,y:t,r:n});for(let r=Math.floor(t-n);r<=t+n;r++)for(let i=Math.floor(e-n);i<=e+n;i++){if(i<1||r<1||i>this.w-2||r>this.h-2||Math.hypot(i-e,r-t)>n)continue;let a=this.at(i,r),o=this.rock[a];!D(o)&&o!==T.HOME&&o!==T.EDGE&&this.open(a,null,.5),this.torch[a]=0,this.gas[a]>.05&&this.flow.light(a)}let r=this.at(e,t);D(this.rock[r])&&(this.rock[r]=T.PIT,this.pit[r]=48,this.version++);let i=(r,i=.3)=>Math.hypot(r.x-e,r.y-t)<=n+i;for(let e of[...this.miners])i(e)&&this.kill(e,`blast`);for(let e of[...this.guards])i(e)&&(e.hp-=11,e.hp<=0&&this.kill(e,`blast`));for(let e of this.foes)i(e,e.kind===`dragon`?1.4:.4)&&this.hurt(e,e.kind===`dragon`?22:16),e.kind===`dragon`&&e.asleep&&i(e,6)&&(e.asleep=!1,this.events.push({k:`wake`,x:e.x,y:e.y,kind:e.kind}));for(let e of this.nests)i(e,.6)&&(e.hp-=22);for(let e of this.homes)i(e,e.hall?1.2:.4)&&this.batter(e,24,`blast`)}batter(e,t,n){e.hall&&(this.harm[n]=(this.harm[n]??0)+Math.min(t,Math.max(0,e.hp))),e.hp-=t,e.hurt=1,this.events.push({k:`homeHurt`,id:e.id})}earn(e){this.gold+=e,this.score+=e}kill(e,t){let n=this.miners.indexOf(e),r=this.guards.indexOf(e);if(n<0&&r<0)return;n>=0?(this.release(e),this.miners.splice(n,1)):this.guards.splice(r,1),this.lost++;let i=this.pick(c[t]);this.fallen.push({name:e.name,how:i,doom:t,t:this.time,dug:n>=0?e.dug:0}),this.events.push({k:`died`,x:e.x,y:e.y,name:e.name,how:i,doom:t,guard:r>=0})}hurt(e,t,n=null){if(e.hp-=t,e.hurt=.2,e.asleep&&(e.asleep=!1,e.kind===`dragon`&&this.events.push({k:`wake`,x:e.x,y:e.y,kind:e.kind})),e.hp<=0&&n){n.kills++;let e=n.kills>=9?3:n.kills>=3?2:1;e>n.level&&(n.level=e,n.max+=4,n.hp=n.max,this.events.push({k:`level`,id:n.id}))}}release(e){if(e.claim>=0&&(this.claims[e.claim]&&this.claims[e.claim]--,e.claim=-1),e.chest){let t=this.chests.find(t=>t.id===e.chest);t&&(t.by=0),e.chest=0}}go(e,t,n){let r=t%this.w,i=Math.floor(t/this.w),a=r-e.x,o=i-e.y,s=Math.hypot(a,o),c=n*F;if(s>.001){let t=Math.atan2(o,a)-e.face;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;e.face+=t*.35}return e.pace+=c*5.4,s<=c?(e.x=r,e.y=i,!0):(e.x+=a/s*c,e.y+=o/s*c,!1)}safe(e){return D(this.rock[e])&&this.rock[e]!==T.PIT&&this.water[e]<.42&&this.lava[e]<.06&&this.fire[e]<=0}diggable(e){return O(this.rock[e])&&!this.braced[e]&&this.noDig[e]<this.time}behind(e){for(let t of this.sides()){let n=e+t;if(this.cave[n]>=0&&!this.known[n]&&D(this.rock[n])){let e=this.caves[this.cave[n]];if(s[e.kind].danger&&!e.open)return e}}return null}fill(e,t,n,r=9999){let i=this.queue,{w:a}=this;e.fill(-1);let o=0,s=0;for(let n of t)e[n]<0&&(e[n]=0,i[s++]=n);for(;o<s;){let t=i[o++],c=e[t]+1;if(c>r)break;for(let r of[1,-1,a,-a]){let a=t+r;a>=0&&a<this.n&&e[a]<0&&n(a)&&(e[a]=c,i[s++]=a)}}}around(e,t,n){let r=[];for(let i=-n;i<=n;i++)for(let a=-n;a<=n;a++)Math.max(Math.abs(a),Math.abs(i))===n&&r.push(this.at(e+a,t+i));return r}fields(){let e=this.homes.flatMap(e=>this.around(e.x,e.y,e.hall?2:1).filter(e=>this.safe(e)));this.fill(this.home,e,e=>this.safe(e));let t=this.foes.filter(e=>!e.asleep);if(!t.length){this.foeAt[0]!==-2&&(this.foeAt.fill(-1),this.foeAt[0]=-2);return}this.fill(this.foeAt,t.map(e=>this.cell(e)),e=>D(this.rock[e]),26);let n=[...(this.siege?[]:[...this.miners,...this.guards]).map(e=>this.cell(e)),...this.homes.flatMap(e=>this.around(e.x,e.y,e.hall?2:1).filter(e=>D(this.rock[e])))],r=e=>D(this.rock[e])&&this.rock[e]!==T.PIT&&this.water[e]<.6&&this.lava[e]<.06;this.fill(this.prey,n,r),t.some(e=>this.prey[this.cell(e)]<0)&&this.fill(this.prey2,n,e=>r(e)||this.rock[e]===T.WALL||this.rock[e]===T.BLOCK)}reach(e,t,n,r){let i=new Map([[e,0]]),a=new Map([[e,-1]]),o=[[0,e]];for(;o.length;){let[e,s]=o[0],c=o.pop();if(o.length){o[0]=c;for(let e=0;;){let t=e,n=e*2+1,r=n+1;if(n<o.length&&o[n][0]<o[t][0]&&(t=n),r<o.length&&o[r][0]<o[t][0]&&(t=r),t===e)break;[o[e],o[t]]=[o[t],o[e]],e=t}}if(!(e>i.get(s))){if(r(s))break;for(let r of this.sides()){let c=s+r,l=D(this.rock[c]);if(l?!this.known[c]||!this.safe(c):!t||!O(this.rock[c])||this.braced[c])continue;let u=e+(l?1:2+E[this.rock[c]].secs*2);if(!(u>n||u>=(i.get(c)??1e9))){i.set(c,u),a.set(c,s),o.push([u,c]);for(let e=o.length-1;e>0;){let t=e-1>>1;if(o[t][0]<=o[e][0])break;[o[t],o[e]]=[o[e],o[t]],e=t}}}}}return a}reach2(e,t){let n=new Map([[t,-1]]),r=[t];for(let t=0;t<r.length&&t<500;t++){let i=r[t];if(i===e)return n.get(i);for(let e of this.sides())D(this.rock[i+e])&&!n.has(i+e)&&(n.set(i+e,i),r.push(i+e))}return-1}way(e,t){let n=[];for(let r=e.get(t)??-1;r>=0;r=e.get(r)??-1)n.push(r);return n}has(e){return this.setup.tools.includes(e)}shoutSize(){return 3.6+this.up(`lungs`)*.9}coolTime(e){return e===`shout`?t.shout.cool-this.up(`lungs`)*1.4:t[e].cool}inside(e,t){return e>0&&t>0&&e<this.w-1&&t<this.h-1}refuse(e,n,r){if(this.over)return`It is over.`;if(!this.has(e))return`You do not have that yet.`;if(!this.inside(n,r))return`That is off the map.`;if((this.cool[e]??0)>0)return`Not ready yet.`;let i=this.at(n,r),a=this.rock[i],o=e===`wall`&&a===T.WALL||e===`brace`&&(this.braced[i]>0||a===T.BLOCK);if(e===`axe`)return null;let s=e===`bow`||e===`tap`||e===`cannon`?this.towers.find(e=>e.x===n&&e.y===r):void 0,c=this.price(e,n,r);if(s&&s.kind!==e)return`A ${t[s.kind].name.toLowerCase()} already stands here.`;if(s&&s.level>=3)return`That is as good as it gets.`;if(!o&&this.gold<c)return`You need ${c} gold.`;if((e===`bow`||e===`tap`||e===`cannon`)&&!s){if(!O(a))return`Towers stand on rock, not in the tunnel.`;if(!this.beside(i))return`Pick a rock right beside a tunnel.`}if(e===`wall`&&a!==T.WALL){if(a!==T.FLOOR)return`Walls go in open tunnels.`;if(this.water[i]>.42)return`The water is too deep here. Build ahead of it.`;if(this.lava[i]>.1)return`There is lava here. Build ahead of it.`;if(this.foes.some(e=>!e.asleep&&Math.abs(e.x-n)<.8&&Math.abs(e.y-r)<.8))return`Something is standing there.`;if(Math.max(Math.abs(n-this.hx),Math.abs(r-this.hy))<=2&&r>this.hy)return`That would block the hall door.`}if(e===`brace`&&!o&&!(O(a)||a===T.WALL))return`Braces go on rock or on a wooden wall.`;if(e===`bomb`){if(a===T.HOME||a===T.EDGE)return`Not there.`;if(this.bombs.some(e=>e.x===n&&e.y===r))return`There is already dynamite here.`}if((e===`guard`||e===`horn`)&&(!D(a)||!this.known[i]))return`Pick a tunnel they can walk to.`;if(e===`horn`&&!this.guards.length)return`You have no guards.`;if(e===`post`){if(!this.known[i]||!D(a))return`Pick a tunnel the dwarfs have dug.`;if(this.homes.some(e=>Math.hypot(e.x-n,e.y-r)<6))return`Too close to another hall.`;if(this.water[i]>.1||this.lava[i]>.05)return`Not on a wet or hot floor.`;if(n<3||r<3||n>this.w-4||r>this.h-4)return`Too close to the edge.`}return null}beside(e){for(let t of[-this.w,0,this.w])for(let n of[-1,0,1])if(D(this.rock[e+n+t])&&this.known[e+n+t])return!0;return!1}price(e,n,r){let i=this.towers.find(t=>t.x===n&&t.y===r&&t.kind===e);return e!==`bow`&&e!==`tap`&&e!==`cannon`?t[e].cost:i?st(t[e].cost,i.level,0):st(t[e].cost,0,this.towers.reduce((t,n)=>t+ +(n.kind===e),0))}tower(e,t,n){if(this.refuse(e,t,n))return!1;let r=this.towers.find(e=>e.x===t&&e.y===n);if(this.gold-=this.price(e,t,n),r)r.level++;else{let r=this.at(t,n);this.rock[r]=T.TOWER,this.dmg[r]=0,this.version++,this.towers.push({id:this.id(),kind:e,x:t,y:n,level:1,gap:.4,aim:Math.PI/2})}return this.events.push({k:`tower`,x:t,y:n,level:r?.level??1}),!0}throwAxe(e,t){return!this.fair||this.over||(this.cool.axe??0)>0?!1:(this.pay(`axe`),this.fair.thrown++,this.shots.push({id:this.id(),kind:`axe`,x:this.hx,y:13.6,tx:e,ty:t,t:0,life:.26,hit:1,r:0}),this.events.push({k:`shot`,x:this.hx,y:13.6,what:`axe`}),!0)}callWave(){return at(this,!0)}pay(e){this.gold-=t[e].cost;let n=this.coolTime(e);n&&(this.cool[e]=n)}shout(e,t){if(this.refuse(`shout`,e,t))return!1;this.pay(`shout`);let n=this.shoutSize(),r=0;for(let i of this.miners)if(Math.hypot(i.x-e,i.y-t)<=n){if(i.habit===`deaf`&&this.rng.next()<.5){this.say(i.id,this.pick(l.deaf));continue}r++,this.release(i),i.plan=[],i.order=0,i.mode=`shoo`,i.t=3.6+this.rng.next(),i.warn=0,r<6&&this.say(i.id,this.pick(l.shout))}return this.keepOut(e,t,n,20),this.events.push({k:`shout`,x:e,y:t,r:n,heard:r}),!0}keepOut(e,t,n,r){for(let i=Math.floor(t-n);i<=t+n;i++)for(let a=Math.floor(e-n);a<=e+n;a++)this.inside(a,i)&&Math.hypot(a-e,i-t)<=n&&(this.noDig[this.at(a,i)]=Math.max(this.noDig[this.at(a,i)],this.time+r))}sign(e,t,n,r,i=8){let a=[this.at(e,t)];for(let o=1;o<=Math.min(24,i);o++){let i=e+n*o,s=t+r*o;if(!this.inside(i,s))break;a.push(this.at(i,s))}return this.route(a)}route(e){let t=e[0]%this.w,n=Math.floor(e[0]/this.w),r=(e[1]??e[0]+1)-e[0],i=r===1?1:r===-1?-1:0,a=i?0:r>0?1:-1;if(this.refuse(`sign`,t,n))return!1;let o=this.at(t,n);if(this.rock[o]===T.EDGE||this.rock[o]===T.HOME)return!1;this.pay(`sign`);let s={id:this.id(),x:t,y:n,dx:i,dy:a,path:e.slice(0,40),uses:5,until:this.time+(this.siege?1e9:30)};this.signs.push(s),this.signs.length>12&&this.signs.shift();for(let e of s.path)this.noDig[e]=0;if(this.siege)return this.events.push({k:`sign`,x:t,y:n,came:1}),!0;let c=new Map;for(let e of this.miners)if(e.mode!==`flee`&&!e.order){let t=this.cell(e),n=c.get(t);n?n.push(e):c.set(t,[e])}let l=[],u=this.reach(o,!0,130,e=>{for(let t of c.get(e)??[])l.length<3&&l.push(t);return l.length>=3});for(let e of l)e.mode=`work`,this.release(e),this.follow(e,s,this.way(u,this.cell(e)));return this.events.push({k:`sign`,x:t,y:n,came:l.length}),!0}follow(e,t,n){let r=e.habit===`stubborn`&&this.rng.next()<.4?-1:1;r<0&&this.say(e.id,this.pick(l.stubborn)),t.uses--,e.order=t.id,e.plan=n,e.wary=0;for(let n=1,i=t.path[0];n<t.path.length;n++){let a=(t.path[n]-t.path[n-1])*r;if((i+=a)<0||i>=this.n||!this.inside(i%this.w,Math.floor(i/this.w))||this.rock[i]===T.EDGE)break;e.plan.push(i),e.hx=a===1?1:a===-1?-1:0,e.hy=e.hx?0:Math.sign(a)}}wall(e,t,n=null){if(this.refuse(`wall`,e,t))return null;let r=this.at(e,t),i=this.rock[r]===T.WALL;if(n!==null&&n===i)return null;if(i)return this.rock[r]=T.FLOOR,this.burn[r]=0,this.version++,this.events.push({k:`wall`,x:e,y:t,on:!1}),this.join(r),!1;this.pay(`wall`),this.rock[r]=T.WALL,this.torch[r]=0,this.dmg[r]=0,this.version++;for(let e of[this.water,this.lava])if(e[r]>0){let t=this.sides().filter(e=>D(this.rock[r+e]));for(let n of t)e[r+n]+=e[r]/t.length;e[r]=0}for(let e of[...this.miners,...this.guards])this.cell(e)===r&&this.nudge(e,r);return this.events.push({k:`wall`,x:e,y:t,on:!0}),!0}nudge(e,t){let n=this.sides().filter(e=>D(this.rock[t+e])).sort((e,n)=>(this.home[t+e]<0?999:this.home[t+e])-(this.home[t+n]<0?999:this.home[t+n]))[0];n!==void 0&&(e.x=(t+n)%this.w,e.y=Math.floor((t+n)/this.w),e.plan=[])}brace(e,t,n=null){if(this.refuse(`brace`,e,t))return null;let r=this.at(e,t),i=this.braced[r]>0||this.rock[r]===T.BLOCK;return n!==null&&n===i?null:(i?(this.rock[r]===T.BLOCK&&(this.rock[r]=T.WALL),this.braced[r]=0):(this.pay(`brace`),this.rock[r]===T.WALL?(this.rock[r]=T.BLOCK,this.burn[r]=0):this.braced[r]=1),this.version++,this.events.push({k:`brace`,x:e,y:t,on:!i}),!i)}closable(e,t){let n=this.inside(e,t)?this.caves[this.cave[this.at(e,t)]]:void 0;return!n||n.open||n.sealed||this.setup.dark||!this.has(`brace`)||n.seen&&!s[n.kind].danger?null:n}gapsOf(e){return this.rim[e.id].filter(e=>O(this.rock[e])&&!this.braced[e])}closeCave(e){let t=e=>this.miners.reduce((t,n)=>Math.min(t,Math.hypot(n.x-e%this.w,n.y-Math.floor(e/this.w))),1e9),n=this.gapsOf(e).map(e=>[t(e),e]).sort((e,t)=>e[0]-t[0]),r=0;for(let[,e]of n){if(this.brace(e%this.w,Math.floor(e/this.w),!0)===null)break;r++}return r}bomb(e,t){return!this.refuse(`bomb`,e,t)&&(this.pay(`bomb`),this.bombs.push({id:this.id(),x:e,y:t,t:3}),this.events.push({k:`fuse`,x:e,y:t}),!0)}guard(e,t){if(this.refuse(`guard`,e,t))return!1;this.pay(`guard`);let n=[...this.homes].sort((n,r)=>Math.hypot(n.x-e,n.y-t)-Math.hypot(r.x-e,r.y-t))[0],r=n.hall?2:1,i=[this.at(n.x,n.y+r),...this.around(n.x,n.y,r)].find(e=>this.safe(e))??this.at(n.x,n.y+r);return this.recruit(i%this.w,Math.floor(i/this.w),this.at(e,t)),!0}horn(e,t){if(this.refuse(`horn`,e,t))return!1;this.pay(`horn`);for(let n of this.guards)n.post=this.at(e,t),n.plan=[];return this.events.push({k:`horn`,x:e,y:t}),!0}order(e,t,n){let r=this.guards.find(t=>t.id===e);return!r||this.over||!this.inside(t,n)||!D(this.rock[this.at(t,n)])||!this.known[this.at(t,n)]?!1:(r.post=this.at(t,n),r.plan=[],!0)}takeBack(){if(!this.siege||!this.signs.length||this.over)return!1;let e=this.signs.pop();for(let t of this.miners)t.order===e.id&&(t.order=0,t.plan=t.plan.slice(0,+!!D(this.rock[t.plan[0]??0])));return this.gold+=t.sign.cost,!0}roads(){let e=this.siege;if(!e)return[];let t=new Int16Array(this.n),n=this.around(this.hx,this.hy,2).filter(e=>D(this.rock[e]));return this.fill(t,n,e=>D(this.rock[e])&&this.rock[e]!==T.PIT&&this.water[e]<.6&&this.lava[e]<.06),e.gates.slice(0,e.on?e.open:L(e.wave+1)).map(e=>{let n=[],r=this.at(e.x,e.y);if(t[r]<0)return n;for(;t[r]>0;){n.push(r);let e=this.sides().find(e=>t[r+e]>=0&&t[r+e]<t[r]);if(e===void 0)break;r+=e}return n.push(r),n})}outpost(e,t){if(this.refuse(`post`,e,t))return!1;this.pay(`post`);for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++){let i=this.at(e+r,t+n);D(this.rock[i])||this.open(i,null),this.rock[i]===T.PIT&&(this.rock[i]=T.FLOOR)}let n=this.at(e,t);this.rock[n]=T.HOME,this.torch[n]=0,this.version++;for(let e of[...this.miners,...this.guards])this.cell(e)===n&&this.nudge(e,n);return this.homes.push({id:this.id(),x:e,y:t,hp:45,max:45,hall:!1,gap:0,aim:0,hurt:0}),this.events.push({k:`post`,x:e,y:t}),!0}use(e,t,n){return e===`shout`?this.shout(t,n):e===`sign`?this.sign(t,n,1,0):e===`wall`?this.wall(t,n)!==null:e===`brace`?this.brace(t,n)!==null:e===`bomb`?this.bomb(t,n):e===`guard`?this.guard(t,n):e===`horn`?this.horn(t,n):e===`bow`||e===`tap`||e===`cannon`?this.tower(e,t,n):e===`axe`?this.throwAxe(t,n):this.outpost(t,n)}buy(e){let t=r.find(t=>t.id===e),n=this.ups[e];if(this.over||!this.setup.ups.includes(e)||n>=t.most||this.gold<i(t,n))return!1;if(this.gold-=i(t,n),this.ups[e]++,e===`beer`&&(this.room+=10),e===`hall`){let e=this.homes[0];e.max+=40,e.hp=Math.min(e.max,e.hp+60)}if(e===`arms`)for(let e of this.guards){let t=e.max;e.max=(12+e.level*3)*(1+.22*this.ups.arms),e.hp+=e.max-t}return this.events.push({k:`up`,id:e}),!0}step(){if(!this.over){this.tick++,this.time+=F;for(let e of Object.keys(this.cool))this.cool[e]=Math.max(0,this.cool[e]-F);if(this.fair)gt(this),ft(this),this.judge();else{this.tick%2==0&&this.flow.step(),this.tick%6==0&&this.fields();for(let e of[...this.miners])e.px=e.x,e.py=e.y,ge(this,e);ne(this),this.siege&&(dt(this),ft(this)),oe(this),this.siege&&ot(this),this.comings(),this.stepHomes(),this.stepBombs(),this.tick%5==0&&this.findAlarms(),this.tick%10==0&&(this.seals(),this.signs.length&&(this.signs=this.signs.filter(e=>e.uses>0&&e.until>this.time))),this.judge()}}}comings(){let e=this.setup;if(this.spawnT-=F*(1+.22*this.up(`beer`))*(this.miners.length<4?2:1),this.spawnT<=0&&(this.spawnT=e.every,this.miners.length<this.room&&this.hire()),!e.raidAt||(this.raidT-=F,this.raidT>0))return;this.raidT=e.raidGap*(.85+this.rng.next()*.3),this.raids++;let t=this.rng.int(4),n=t===0?3:t===1?this.w-4:4+this.rng.int(this.w-8),r=t===2?3:t===3?this.h-4:4+this.rng.int(this.h-8);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=this.at(n+t,r+e);O(this.rock[i])&&!this.braced[i]&&(this.rock[i]=T.FLOOR,this.version++,this.join(i))}let i=this.foe(`sapper`,n,r,!1,-1),a=Math.min(14,Math.round((1.5+this.raids*1.1)*e.foes));for(let e=0;e<a;e++)this.foe(`goblin`,n+this.rng.int(3)-1,r+this.rng.int(3)-1,!1,-1).lead=i.id;this.events.push({k:`raid`,x:n,y:r})}stepHomes(){for(let e of this.homes){if(e.hurt=Math.max(0,e.hurt-F*2),this.tick%10==0){let t=0,n=0;for(let r of this.around(e.x,e.y,e.hall?2:1))this.water[r]>.35&&t++,this.lava[r]>.1&&n++;let r=Math.min(1.4,t*.16),i=Math.min(4,n*.7);r&&this.batter(e,r,`water`),i&&this.batter(e,i,`lava`),!r&&!i&&e.hurt<=0&&e.hp<e.max&&(e.hp=Math.min(e.max,e.hp+(e.hall?.12:.2)))}if(!e.hall&&(e.gap-=F,e.gap<=0)){let t=this.foes.filter(t=>!t.asleep&&Math.hypot(t.x-e.x,t.y-e.y)<6.5&&this.sees(e,t)).sort((t,n)=>Math.hypot(t.x-e.x,t.y-e.y)-Math.hypot(n.x-e.x,n.y-e.y))[0];t&&(e.gap=.8,e.aim=Math.atan2(t.y-e.y,t.x-e.x),this.hurt(t,2.4*(1+.15*this.up(`arms`))),this.events.push({k:`bolt`,x:e.x,y:e.y,tx:t.x,ty:t.y}))}}for(let e of this.homes.filter(e=>e.hp<=0&&!e.hall))this.rock[this.at(e.x,e.y)]=T.FLOOR,this.version++,this.events.push({k:`homeLost`,x:e.x,y:e.y}),this.join(this.at(e.x,e.y));this.homes.some(e=>e.hp<=0&&!e.hall)&&(this.homes=this.homes.filter(e=>e.hall||e.hp>0))}sees(e,t){let n=Math.ceil(Math.hypot(t.x-e.x,t.y-e.y)*2),r=this.at(Math.round(e.x),Math.round(e.y));for(let i=1;i<n;i++){let a=this.at(Math.round(e.x+(t.x-e.x)*i/n),Math.round(e.y+(t.y-e.y)*i/n));if(a!==r&&!D(this.rock[a]))return!1}return!0}stepBombs(){if(!this.bombs.length)return;for(let e of this.bombs)e.t-=F,(this.lava[this.at(e.x,e.y)]>.1||this.fire[this.at(e.x,e.y)]>0)&&(e.t=Math.min(e.t,0));let e=this.bombs.filter(e=>e.t<=0);if(e.length){this.bombs=this.bombs.filter(e=>e.t>0);for(let t of e){this.blast(t.x,t.y,2.2);for(let e of this.bombs)Math.hypot(e.x-t.x,e.y-t.y)<3.2&&(e.t=Math.min(e.t,.15))}}}isSealed(e){return this.rim[e.id].every(e=>!O(this.rock[e])||this.braced[e])}rimOf(e){return this.rim[e.id]}seals(){for(let e of this.caves)if(!e.open&&s[e.kind].danger&&(e.sealed=this.isSealed(e),e.sealed&&!e.paid)){e.paid=!0,this.tally.sealed++;let t=this.rim[e.id].length*s[e.kind].sealGold;this.earn(t),this.events.push({k:`sealed`,cave:e.id,gold:t})}}findAlarms(){let e=[],t=this.setup.dark,n=this.homes[0];n.hurt>0&&e.push({key:`hall`,kind:`hall`,x:n.x,y:n.y+2,text:`The hall is in trouble!`,level:5});for(let n of this.miners)if(n.warn&&!e.some(e=>e.key===`dig${n.warnCave}`)){let r=this.caves[n.warnCave];e.push({key:`dig${r.id}`,kind:`dig`,x:Math.round(n.x),y:Math.round(n.y),text:t||!r.seen?`${n.name.split(` `)[0]} hears something behind the rock`:`${n.name.split(` `)[0]} is digging into ${s[r.kind].what}`,level:n.warn===2?4:2})}let r=-1,i=-1,o=45,c=60;for(let e=0;e<this.n;e++){let t=this.home[e];if(!this.known[e]||this.water[e]<=.36&&this.lava[e]<=.1)continue;let n=t;if(n<0)for(let t of this.sides()){let r=this.home[e+t];r>=0&&(n<0||r<n)&&(n=r)}n<0||(this.water[e]>.36&&n<o&&(o=n,r=e),this.lava[e]>.1&&n<c&&(c=n,i=e))}r>=0&&e.push({key:`flood`,kind:`flood`,x:r%this.w,y:Math.floor(r/this.w),text:o<1?`Water is in the hall!`:`Water, ${o} step${o===1?``:`s`} from the hall`,level:o<12?5:3}),i>=0&&e.push({key:`lava`,kind:`lava`,x:i%this.w,y:Math.floor(i/this.w),text:c<1?`Lava is in the hall!`:`Lava, ${c} step${c===1?``:`s`} from the hall`,level:c<12?5:3});let l=this.foes.filter(e=>!e.asleep),u=l.find(e=>e.kind===`dragon`),d=l.find(e=>e.kind===`sapper`&&(!this.siege||e.act===`dig`)),f=l.filter(e=>e.kind!==`dragon`&&e.kind!==`sapper`&&!e.lead);if(u&&e.push({key:`dragon`,kind:`dragon`,x:Math.round(u.x),y:Math.round(u.y),text:`The dragon is awake`,level:5}),d&&e.push({key:`raid${d.id}`,kind:`raid`,x:Math.round(d.x),y:Math.round(d.y),text:`Goblins are digging toward the hall`,level:3}),this.siege){let t=f.filter(e=>{let t=this.prey[this.cell(e)];return t>=0&&t<9});t.length&&e.push({key:`foes`,kind:`foes`,x:this.hx,y:this.hy+2,text:`${t.length} at the door`,level:t.length>3?5:4})}else if(f.length){let t=f.reduce((e,t)=>Math.hypot(e.x-this.hx,e.y-this.hy)<Math.hypot(t.x-this.hx,t.y-this.hy)?e:t);e.push({key:`foes`,kind:`foes`,x:Math.round(t.x),y:Math.round(t.y),text:f.length===1?`${a[t.kind].name} on the loose`:`${f.length} monsters on the loose`,level:3})}this.alarms=e.sort((e,t)=>t.level-e.level)}goalDone(){let e=this.setup.goal,t=this.tally,n=[];if(!e)return n;let r=(e,t,r)=>{n.push({text:e,have:Math.min(t,r),want:r,done:t>=r})};return e.gold&&r(`Gold earned`,this.score,e.gold),e.seal&&r(`Caves sealed with braces`,t.sealed,e.seal),e.nests&&r(`Nests destroyed`,t.nests,e.nests),e.chests&&r(`Chests opened`,t.chests,e.chests),e.dragon&&r(`Beat the dragon`,t.dragon,1),n}judge(){let e=this.setup,t=(e,t)=>{this.over={won:e,why:t},this.events.push({k:`end`,won:e})};this.homes[0].hp<=0?(this.homes[0].hp=0,t(!1,`The hall has fallen.`)):e.mayLose&&this.lost>=e.mayLose?t(!1,`You lost ${e.mayLose} dwarfs.`):e.secs&&this.time>=e.secs?t(!0,this.fair?`The stall is closing. The goblins would like their hats back.`:`Time is up, and the hall still stands.`):e.goal&&this.goalDone().every(e=>e.done)&&t(!0,`Mine complete.`)}oreAt(e){return k(this.rock[e])}},L=e=>e<4?1:e<8?2:e<13?3:4,nt={goblin:1,spider:.8,bones:1.7,sapper:4.5,dragon:26};function rt(e){let t=4+e*2.3+e*e*.24,n=Math.min(1,56/t);return{kinds:(e%10==0?[[`dragon`,.42],[`goblin`,.58]]:e%5==0?[[`sapper`,.5],[`goblin`,.5]]:e%5==3?[[`spider`,1]]:e%5==4?[[`bones`,.6],[`goblin`,.4]]:e%5==2?[[`goblin`,.6],[`spider`,.4]]:[[`goblin`,e>5?.7:1],...e>5?[[`bones`,.3]]:[]]).map(([e,r])=>[e,e===`dragon`?1:Math.max(1,Math.min(e===`sapper`?11:60,Math.round(t*n*r/nt[e])))]),hp:(1+(e-1)*.12)*1.09**(e-1)/n}}var it=e=>rt(e).kinds.map(([e,t])=>e===`dragon`?`the dragon`:`${t} ${t===1?a[e].name.toLowerCase():{goblin:`goblins`,spider:`spiders`,bones:`skeletons`,sapper:`goblin diggers`,dragon:``}[e]}`).join(` and `);function at(e,t=!1){let n=e.siege;if(!n||n.on||e.over)return!1;if(t){let t=Math.round(n.t/2);t>0&&(e.earn(t),e.events.push({k:`pay`,x:e.hx,y:e.hy,gold:t,why:`early`}))}n.wave++,n.on=!0,n.clock=0,n.open=L(n.wave);let r=rt(n.wave),i=r.kinds.flatMap(([e,t])=>Array.from({length:t},()=>e));n.hp=r.hp;for(let t=i.length-1;t>0;t--){let n=e.rng.int(t+1);[i[t],i[n]]=[i[n],i[t]]}return i.sort((e,t)=>Number(e===`dragon`)-Number(t===`dragon`)),n.queue=i.map((e,t)=>({kind:e,gate:t%n.open,at:Math.floor(t/n.open)*.7})),e.events.push({k:`wave`,n:n.wave,text:it(n.wave)}),!0}function ot(e){let t=e.siege;for(t.clock+=F;t.queue.length&&t.queue[0].at<=t.clock;){let n=t.queue.shift(),r=t.gates[n.gate],i=e.foe(n.kind,r.x+e.rng.int(3)-1,r.y+e.rng.int(3)-1,!1,-1);i.hp=i.max=i.hp*(n.kind===`dragon`?Math.min(1.6,.3+t.wave*.035):t.hp),i.gap=.5}if(t.on&&!t.queue.length&&(!e.foes.length||t.clock>150)){t.on=!1,t.t=24;let n=20+t.wave*5;e.earn(n),e.events.push({k:`held`,n:t.wave,gold:n});let r=L(t.wave+1);if(r>t.open){t.open=r,t.t=45;let n=t.gates[r-1];e.events.push({k:`gate`,x:n.x,y:n.y})}}!t.on&&(t.t-=.05)<=0&&at(e)}var st=(e,t,n)=>Math.round(e*(t?[1,1.4,2.4][t]:1+n*.12)/5)*5,ct=(e,t)=>n[e].reach+(t-1)*.5,lt=(e,t,r)=>n[t].hit*[1,1.9,3.3][r-1]*(1+.15*e.up(`arms`)),ut=e=>[.55,.45,.36][e-1];function dt(e){for(let t of e.foes)t.slow=1;for(let t of e.towers){let r=ct(t.kind,t.level);if(t.gap-=F,t.kind===`tap`){for(let n of e.foes)Math.hypot(n.x-t.x,n.y-t.y)<=r&&(n.slow=Math.min(n.slow,n.kind===`dragon`?.8:ut(t.level)));continue}if(t.gap>0)continue;let i=null,o=1e9;for(let n of e.foes){if(n.asleep||n.hp<=0||Math.hypot(n.x-t.x,n.y-t.y)>r)continue;let a=e.prey[e.cell(n)],s=a<0?900:a;s<o&&(o=s,i=n)}if(!i)continue;if(t.gap=n[t.kind].gap,t.aim=Math.atan2(i.y-t.y,i.x-t.x),t.kind===`bow`){e.hurt(i,lt(e,`bow`,t.level)),e.events.push({k:`bolt`,x:t.x,y:t.y,tx:i.x,ty:i.y});continue}let s=.35+Math.hypot(i.x-t.x,i.y-t.y)*.05,c=i.act===`walk`?a[i.kind].speed*i.slow*s:0,l=i.plan[0]??e.cell(i),u=Math.sign(l%e.w-i.x),d=Math.sign(Math.floor(l/e.w)-i.y);e.shots.push({id:e.id(),kind:`dwarf`,x:t.x,y:t.y,tx:i.x+u*c,ty:i.y+(u?0:d*c),t:0,life:s,hit:lt(e,`cannon`,t.level),r:1.45}),e.events.push({k:`shot`,x:t.x,y:t.y,what:`dwarf`})}}function ft(e){if(e.shots.length){for(let t of e.shots)if(!((t.t+=.05)<t.life)){if(t.kind===`axe`)_t(e,t.tx,t.ty);else{e.events.push({k:`land`,x:t.tx,y:t.ty,what:`dwarf`});for(let n of e.foes)Math.hypot(n.x-t.tx,n.y-t.ty)<=t.r+ +(n.kind===`dragon`)&&e.hurt(n,t.hit)}}e.shots=e.shots.filter(e=>e.t<e.life)}}function pt(e,t){let n=e.cell(t);for(;e.signs.length;){let r=e.signs[0],i=r.path.filter(t=>O(e.rock[t]));if(!i.length){e.signs.shift();continue}let a=t=>e.sides().some(n=>D(e.rock[t+n])&&e.home[t+n]>=0);!a(i[0])&&a(i.at(-1))&&i.reverse();let o=Math.max(0,i.findIndex(a)),s=i[o],c=e.reach(n,!1,900,t=>e.sides().includes(t-s)),l=[...c.keys()].find(t=>e.sides().includes(t-s))??-1,u;if(l>=0)u=[l,...e.way(c,l)].reverse().slice(1),u.push(s);else{if(c=e.reach(n,!0,900,e=>e===s),!c.has(s)){e.signs.shift(),e.events.push({k:`sign`,x:r.x,y:r.y,came:0});continue}u=[s,...e.way(c,s)].reverse().slice(1),l=s}t.order=r.id,t.wary=0,t.plan=u;for(let n=o+1;n<i.length&&e.sides().includes(i[n]-i[n-1]);n++)t.plan.push(i[n]);return}for(let r of e.chests)if(!r.by&&e.known[e.at(r.x,r.y)]){let i=e.at(r.x,r.y),a=e.reach(i,!1,200,e=>e===n);if(a.has(n)&&(r.by=t.id,t.chest=r.id,t.plan=e.way(a,n),t.plan.length))return}let r=e.home[n];if(r>1){let i=e.sides().map(e=>n+e).find(t=>e.home[t]>=0&&e.home[t]<r);i!==void 0&&(t.plan=[i])}}var mt=[3,6,9],ht=e=>Math.min(5,1+Math.floor(e/5));function gt(e){let t=e.fair,n=1+e.time/60;if(t.mood=Math.max(0,t.mood-F),(t.t-=.05)<=0){t.t=(.95-e.time*.008)*(.7+e.rng.next()*.6);let n=e.rng.pick(mt),r=e.rng.next()<.5,i=r?1:e.w-2,a=e.rng.next();if(a<.13){let t=e.extra(i,n);t.hx=r?1:-1,t.order=-1,t.face=r?0:Math.PI}else{let t=e.foe(a<.62?`goblin`:a<.84?`spider`:a<.95?`bones`:`sapper`,i,n,!1,-1);t.lead=r?1:-1,t.face=r?0:Math.PI,t.act=`walk`,t.hp=t.max=t.kind===`sapper`?3:t.kind===`bones`?2:1}}let r=(t,n,r)=>(t.px=t.x,t.py=t.y,t.x+=n*r*F,t.pace+=r*F*5.4,t.x<.6||t.x>e.w-1.6);for(let t of[...e.foes])t.hurt=Math.max(0,t.hurt-F),r(t,t.lead,Math.min(4.6,(1.2+a[t.kind].speed*.5)*n))&&e.foes.splice(e.foes.indexOf(t),1);for(let i of[...e.miners])i.order===-1?(i.act=`walk`,r(i,i.hx,1.5*n)&&e.miners.splice(e.miners.indexOf(i),1)):(i.px=i.x,i.py=i.y,i.act=t.mood>0?`cheer`:`idle`)}function _t(e,t,n){let r=e.fair,i=e=>Math.min(Math.hypot(e.x-t,e.y-n),Math.hypot(e.x-t,e.y-.6-n)),a=e.miners.filter(e=>e.order===-1).sort((e,t)=>i(e)-i(t))[0],o=[...e.foes].sort((e,t)=>i(e)-i(t))[0];if(e.events.push({k:`land`,x:t,y:n,what:`axe`}),o&&i(o)<(o.kind===`sapper`?1:.8)&&!(a&&i(a)<i(o))){if(r.hits++,r.streak++,r.best=Math.max(r.best,r.streak),r.mood=1,o.hp--,o.hurt=.2,o.hp>0)return;let t=[15,10,5][mt.indexOf(Math.round(o.y))]*(o.kind===`sapper`?5:o.kind===`bones`?3:o.kind===`spider`?2:1)*ht(r.streak);e.foes.splice(e.foes.indexOf(o),1),e.tally.slain++,e.earn(t),e.events.push({k:`slain`,x:o.x,y:o.y,kind:o.kind},{k:`prize`,x:o.x,y:o.y,gold:t})}else if(a&&i(a)<.7){r.streak=0;let t=Math.min(e.gold,40);e.gold-=t,e.score-=t,e.say(a.id,e.pick(l.pie)),e.events.push({k:`ouch`,x:a.x,y:a.y,gold:t})}else r.streak=0}var vt=class{g;wait=0;skill;used={};constructor(e,t=.9){this.g=e,this.skill=t}did(e){return this.used[e]=(this.used[e]??0)+1,this.wait=this.skill,!0}step(){this.wait-=.05,this.wait<=0&&!this.g.over&&(this.act()||(this.wait=.25))}act(){let e=this.g;return e.siege?this.hold():this.stopFlood()||this.stopDigger()||this.fight()||this.spend()||this.steer()||!e.setup.dark&&this.sealGoal()}stopDigger(){let e=this.g,t=e.miners.filter(e=>e.warn).sort((e,t)=>t.warn-e.warn)[0];if(!t)return!1;let n=e.caves[t.warnCave];if(this.welcome(n.kind))return!1;if(!e.refuse(`shout`,Math.round(t.x),Math.round(t.y)))return e.shout(Math.round(t.x),Math.round(t.y)),this.did(`shout`);let r=t.plan[0];return r!==void 0&&O(e.rock[r])&&!e.braced[r]&&!e.refuse(`brace`,r%e.w,Math.floor(r/e.w))?(e.brace(r%e.w,Math.floor(r/e.w),!0),this.did(`brace`)):!1}welcome(e){let t=this.g.guards.length,n=this.g.setup.goal;return e===`goblins`||e===`spiders`?t>=5:e===`crypt`?t>=6:e===`hoard`?t>=14||!!n?.dragon&&t>=12:!1}stopFlood(){let e=this.g;for(let[t,n,r]of[[`lava`,e.lava,.1],[`flood`,e.water,.36]]){let i=e.alarms.find(e=>e.kind===t);if(!i||!e.has(`wall`))continue;let a=e.at(i.x,i.y);if(t===`flood`){let t=0;for(let n=0;n<e.n;n++)e.known[n]&&e.water[n]>1&&t++;if(!t&&e.home[a]>12)continue}for(let t=0;t<5;t++){let i=e.sides().map(e=>a+e).filter(t=>D(e.rock[t])&&e.home[t]>=0&&(e.home[a]<0||e.home[t]<e.home[a])).sort((t,n)=>e.home[t]-e.home[n])[0];if(i===void 0||(a=i,t>=2&&n[a]<r*.8))break}let o=a%e.w,s=Math.floor(a/e.w);if(e.home[a]>1&&!e.refuse(`wall`,o,s))return e.wall(o,s,!0),this.did(`wall`),t===`lava`&&!e.refuse(`brace`,o,s)&&e.brace(o,s,!0),!0;if(t===`lava`&&e.gold>120&&!e.bombs.length&&e.home[a]>6&&!e.refuse(`bomb`,o,s))return e.bomb(o,s),this.did(`bomb`)}return!1}fight(){let e=this.g,n=e.foes.filter(e=>!e.asleep),r=e.alarms.find(e=>e.kind===`foes`||e.kind===`dragon`||e.kind===`raid`);if(!e.has(`guard`))return!1;let i=n.length?Math.min(20,3+n.length*.8+(n.some(e=>e.kind===`dragon`)?9:0)):Math.min(e.setup.goal?.dragon?15:5,e.time/70+(e.setup.goal?.dragon?6:0)+(e.setup.goal?.nests?4:0)),a={x:e.hx,y:e.hy+3};return e.guards.length<i&&e.gold>=t.guard.cost+(n.length?0:60)&&!e.refuse(`guard`,a.x,a.y)?(e.guard(a.x,a.y),this.did(`guard`)):r&&r.kind!==`raid`&&e.guards.length>=3&&e.time>(this.used.hornAt??0)&&!e.refuse(`horn`,r.x,r.y)?(e.horn(r.x,r.y),this.used.hornAt=e.time+9,this.did(`horn`)):!1}spend(){let e=this.g,t=e.gold-70-Math.min(180,e.time*.5);for(let n of[`beer`,`picks`,`sense`,`beer`,`arms`,`lungs`,`hall`])if(t>=i(r.find(e=>e.id===n),e.ups[n])&&e.buy(n))return this.did(`up-${n}`);if(e.has(`post`)&&t>260&&e.homes.length<4){let t=e.miners.find(t=>e.home[e.cell(t)]>18&&!e.refuse(`post`,Math.round(t.x),Math.round(t.y)));if(t)return e.outpost(Math.round(t.x),Math.round(t.y)),this.did(`post`)}return!1}steer(){let e=this.g;if(e.signs.length>2||e.gold<25||e.tick%40>4)return!1;let t=e.setup.goal,n=e.caves.find(n=>!n.open&&!n.sealed&&(n.seen||e.rng.next()<.02)&&(t?.nests&&(n.kind===`goblins`||n.kind===`spiders`)&&e.guards.length>=5||t?.dragon&&n.kind===`hoard`&&e.guards.length>=12||t?.chests&&n.kind===`vault`||n.kind===`vault`||n.kind===`lost`)),r=-1,i=0;for(let t=0;t<e.n;t++)if(k(e.rock[t])&&!e.braced[t]){let n=t%e.w,a=Math.floor(t/e.w),o=[5,10,20,50][e.rock[t]-T.COPPER],s=this.closest(e.miners,n,a);if(!s||!e.setup.dark&&this.risky(n,a))continue;let c=o/(4+Math.hypot(s.x-n,s.y-a));c>i&&(i=c,r=t)}if(n&&!e.setup.dark&&e.rng.next()<.6&&(r=e.at(n.x,n.y)),r<0)return!1;let a=r%e.w,o=Math.floor(r/e.w),s=this.closest(e.miners,a,o);if(!s)return!1;let c=Math.round(s.x),l=Math.round(s.y),u=a-c,d=o-l,f=Math.abs(u)>Math.abs(d);return e.sign(f?c:a,f?o:l,f?Math.sign(u):0,f?0:Math.sign(d),Math.max(Math.abs(u),Math.abs(d))+1)?this.did(`sign`):!1}loop=[];roads=0;todo=[];built=0;hold(){let e=this.g,t=e.siege,n=(t,n)=>e.at(e.hx+t,e.hy+n);if(!this.loop.length){let e=[];for(let t=3;t<=6;t++)e.push(n(0,t));for(let t=-1;t>=-7;t--)e.push(n(t,6));for(let t=5;t>=-6;t--)e.push(n(-7,t));for(let t=-6;t<=7;t++)e.push(n(t,-6));for(let t=-5;t<=7;t++)e.push(n(7,t));this.loop=e;for(let t=0;t<e.length-1;t+=25)this.todo.push(e.slice(t,t+26))}if(this.roads<t.open&&this.roads<t.gates.length){let e=this.road(t.gates[this.roads++]);for(let t=0;t<e.length-1;t+=30)this.todo.push(e.slice(t,t+31))}if(this.todo.length&&e.gold>=5&&e.signs.length<10){if(e.route(this.todo[0]))return this.todo.shift(),this.did(`sign`);this.todo.shift()}let r=[`bow`,`bow`,`tap`,`cannon`,`bow`,`cannon`][this.built%6];if(e.towers.length>6){for(let t of e.towers)if(t.level<3&&t.kind!==`tap`&&this.built%2&&e.gold>=e.price(t.kind,t.x,t.y)&&e.tower(t.kind,t.x,t.y))return this.built++,this.did(`better`)}if(e.gold>330&&e.ups.arms<5&&e.buy(`arms`))return this.did(`up-arms`);if(e.gold<e.price(r,0,0))return!1;let i=-1,a=0,o=ct(r,1);for(let t of this.loop)for(let n of[1,-1,e.w,-e.w]){let s=t+n,c=s%e.w,l=Math.floor(s/e.w);if(this.loop.includes(s)||!O(e.rock[s])||e.refuse(r,c,l))continue;let u=0;for(let t of this.loop)D(e.rock[t])&&Math.hypot(t%e.w-c,Math.floor(t/e.w)-l)<=o&&u++;r===`tap`&&e.towers.some(e=>e.kind===`tap`&&Math.hypot(e.x-c,e.y-l)<5)&&(u=0),u>a&&(a=u,i=s)}return i>=0&&e.tower(r,i%e.w,Math.floor(i/e.w))?(this.built++,this.did(r)):(this.built++,!1)}road(e){let t=this.g,n=this.loop.at(-1),r=t.at(e.x,e.y),i=new Map([[n,0]]),a=new Map([[n,-1]]),o=new Set([n]),s=e=>{if(e===r)return!1;let n=e%t.w,i=Math.floor(e/t.w);return n<2||i<2||n>t.w-3||i>t.h-3||Math.abs(n-t.hx)<=8&&Math.abs(i-t.hy)<=7&&!(n>=t.hx+7&&i>=t.hy+7)||c(e,0)},c=(e,n)=>{for(let r=-n;r<=n;r++)for(let i=-n;i<=n;i++)if(t.cave[e+i+r*t.w]>=0)return!0;return!1};for(;o.size;){let e=-1,n=1e9;for(let t of o)i.get(t)<n&&(n=i.get(t),e=t);if(o.delete(e),e===r)break;for(let r of t.sides()){let l=e+r;if(s(l))continue;let u=n+1+E[t.rock[l]].secs+(c(l,1)?60:0);u<(i.get(l)??1e9)&&(i.set(l,u),a.set(l,e),o.add(l))}}return a.has(r)?[r,...t.way(a,r)].reverse():[]}closest(e,t,n){let r=null,i=1e9;for(let a of e){let e=Math.hypot(a.x-t,a.y-n);e<i&&(i=e,r=a)}return r}risky(e,t){return this.g.caves.some(n=>!n.open&&!n.sealed&&n.seen&&s[n.kind].danger&&Math.hypot(n.x-e,n.y-t)<n.r+2.5)}sealGoal(){let e=this.g;if(!e.has(`brace`)||e.gold<90)return!1;let t=e.caves.filter(e=>!e.open&&!e.sealed&&e.seen&&s[e.kind].danger&&!this.welcome(e.kind)&&e.kind!==`hoard`).map(t=>({q:t,d:Math.min(...e.miners.map(e=>Math.hypot(e.x-t.x,e.y-t.y)-t.r),99)})).sort((e,t)=>e.d-t.d)[0];if(!t||t.d>9)return!1;let n=0;for(let r of e.rimOf(t.q))n<8&&O(e.rock[r])&&!e.braced[r]&&e.brace(r%e.w,Math.floor(r/e.w),!0)&&n++;return n>0&&this.did(`brace`)}},yt=1,bt={Uint8Array,Int16Array,Int32Array,Float32Array},xt=e=>Object.keys(bt).find(t=>e instanceof bt[t])??null;function St(e,t){let n=0;for(let t of e)t!==0&&n++;if(n*5<e.length){let n=[],r=[];return e.forEach((e,t)=>{e!==0&&(n.push(t),r.push(e))}),{k:t,n:e.length,i:n,v:r}}let r=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),i=``;for(let e=0;e<r.length;e+=8192)i+=String.fromCharCode(...r.subarray(e,e+8192));return{k:t,n:e.length,b:btoa(i)}}function Ct(e){let t=new bt[e.k](e.n);if(e.b===void 0)return e.i.forEach((n,r)=>{t[n]=e.v[r]}),t;let n=atob(e.b),r=new Uint8Array(t.buffer);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);return t}var wt=new Set([`setup`,`rng`,`flow`,`queue`,`events`,`g`]),Tt=e=>{let t={};for(let[n,r]of Object.entries(e)){if(wt.has(n))continue;let e=xt(r);t[n]=e?{z:St(r,e)}:r}return t},Et=(e,t)=>{for(let[n,r]of Object.entries(t)){let t=r?.z;e[n]=t?Ct(t):r}},en=e=>JSON.stringify({form:yt,setup:e.setup,dice:e.rng.s,flow:Tt(e.flow),game:Tt(e)});function tn(e){try{let t=JSON.parse(e);if(t.form!==yt)return null;let n=new I(t.setup);return Et(n,t.game),Et(n.flow,t.flow),n.rng.s=t.dice,n}catch{return null}}var nn={sound:.8,music:.5,shake:+!(typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches),quality:`auto`,tips:!0,big:!1,mute:!1,level:`normal`,minutes:10,dark:!1},rn={stars:{},best:{},learned:[]},an=`dont-dig-there-settings`,on=`dont-dig-there-progress`;try{Object.assign(nn,JSON.parse(localStorage.getItem(an)??`{}`)),Object.assign(rn,JSON.parse(localStorage.getItem(on)??`{}`))}catch{}function sn(){try{localStorage.setItem(an,JSON.stringify(nn)),localStorage.setItem(on,JSON.stringify(rn))}catch{}}var cn=`dont-dig-there-games`,ln=`dont-dig-there-game-`,un=[];try{un=JSON.parse(localStorage.getItem(cn)??`[]`).filter(e=>localStorage.getItem(ln+e.mode))}catch{}function dn(e){un=un.filter(t=>t.mode!==e);try{localStorage.removeItem(ln+e),localStorage.setItem(cn,JSON.stringify(un))}catch{}}var fn=e=>(Math.random()*2-1)*e,pn=[0,0,-4,-2,0,5,7,0],mn=[[0,3,5,7],[7,5,3,5],[8,7,5,3],[5,3,2,-2],[0,3,7,10],[12,10,8,5],[7,10,7,2],[3,2,0,0]],hn=class{c=null;fx;tune;hall;noise;loops={};beat=0;at=0;last=new Map;known=new Set;wet=0;hot=0;look=0;ear={x:0,y:0,dist:24};start(){if(this.c){this.c.state===`suspended`&&!document.hidden&&this.c.resume();return}let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=this.c=new e,n=t.createDynamicsCompressor();n.threshold.value=-15,n.ratio.value=5,n.connect(t.destination),this.fx=t.createGain(),this.tune=t.createGain(),this.fx.connect(n),this.tune.connect(n),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let r=this.noise.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=fn(1);let i=t.createBuffer(2,t.sampleRate*2.2,t.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=fn(1)*(1-e/t.length)**3}this.hall=t.createConvolver(),this.hall.buffer=i;let a=t.createGain();a.gain.value=.32,this.hall.connect(a),a.connect(n);for(let[e,n,r,i]of[[`cave`,210,.5,`lowpass`],[`water`,760,.5,`bandpass`],[`lava`,170,.8,`lowpass`]]){let a=t.createBufferSource(),o=t.createBiquadFilter(),s=t.createGain();a.buffer=this.noise,a.loop=!0,a.playbackRate.value=.9+Math.random()*.2,o.type=i,o.frequency.value=n,o.Q.value=r,s.gain.value=0,a.connect(o),o.connect(s),s.connect(this.fx),a.start(0,Math.random()),this.loops[e]={g:s,f:o}}this.levels(),this.at=t.currentTime+.6}levels(){this.c&&(this.fx.gain.setTargetAtTime(nn.mute?0:nn.sound**1.6,this.c.currentTime,.05),this.tune.gain.setTargetAtTime(nn.mute?0:nn.music**1.6*.55,this.c.currentTime,.05))}quiet(e){this.c&&(e?this.c.suspend():this.c.resume())}tone(e,t,n,r={}){let i=this.c;if(!i||n<.004)return;let a=i.currentTime+(r.delay??0),o=i.createOscillator(),s=i.createGain();o.type=r.type??`sine`,o.frequency.setValueAtTime(e,a),r.to&&o.frequency.exponentialRampToValueAtTime(Math.max(20,r.to),a+t),s.gain.setValueAtTime(0,a),s.gain.linearRampToValueAtTime(n,a+(r.attack??.006)),s.gain.exponentialRampToValueAtTime(4e-4,a+t);let c=o;if(r.cut){let e=i.createBiquadFilter();e.type=`lowpass`,e.frequency.value=r.cut,o.connect(e),c=e}c.connect(s),s.connect(r.out??this.fx),r.hall&&s.connect(this.hall),o.start(a),o.stop(a+t+.05)}hiss(e,t,n,r={}){let i=this.c;if(!i||t<.004)return;let a=i.currentTime+(r.delay??0),o=i.createBufferSource(),s=i.createBiquadFilter(),c=i.createGain();o.buffer=this.noise,o.loop=!0,s.type=r.type??`bandpass`,s.Q.value=r.q??.8,s.frequency.setValueAtTime(n,a),r.to&&s.frequency.exponentialRampToValueAtTime(r.to,a+e),c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(t,a+(r.attack??.004)),c.gain.exponentialRampToValueAtTime(4e-4,a+e),o.connect(s),s.connect(c),c.connect(r.out??this.fx),r.hall&&c.connect(this.hall),o.start(a,Math.random()),o.stop(a+e+.05)}often(e,t){let n=this.c?.currentTime??0;return n-(this.last.get(e)??-9)<t?!1:(this.last.set(e,n),!0)}near(e,t){return 1/(1+(Math.hypot(e-this.ear.x,t-this.ear.y)/(6+this.ear.dist*.55))**2)*(1.1-Math.min(.6,this.ear.dist/110))}voice(e,t,n,r,i=0){this.tone(e,n,r,{type:`sawtooth`,to:t,cut:1300,delay:i,attack:.02,hall:!0}),this.tone(e*2.02,n*.8,r*.4,{type:`square`,to:t*2,cut:1900,delay:i,attack:.02})}click(e=`tap`){e===`no`?(this.tone(196,.1,.14,{type:`square`,to:150,cut:900}),this.tone(147,.16,.14,{type:`square`,to:110,delay:.09,cut:900})):e===`pick`?(this.tone(420+fn(20),.07,.15,{type:`triangle`}),this.tone(840+fn(20),.09,.08,{type:`triangle`,delay:.03})):this.tone(560+fn(25),.05,.12,{type:`triangle`})}chord(e,t,n,r,i){e.forEach((e,a)=>this.tone(t*2**(e/12),r,i,{delay:a*n,hall:!0,type:`triangle`}))}whisper(e,t=1){if(e===`lake`)for(let e=0;e<3;e++)this.tone(900+Math.random()*700,.1,.16*t,{to:1900,delay:e*.23+Math.random()*.05,hall:!0});else if(e===`lava`){this.tone(62,.9,.4*t,{to:44,attack:.1});for(let e=0;e<4;e++)this.tone(120+fn(30),.12,.25*t,{to:210,delay:.15*e})}else if(e===`gas`)this.hiss(1.1,.22*t,4200,{type:`highpass`,attack:.3});else if(e===`goblins`)for(let e=0;e<4;e++)this.voice(330+fn(60),440+fn(90),.09,.1*t,e*.12);else if(e===`spiders`)for(let e=0;e<9;e++)this.hiss(.02,.28*t,3200+fn(900),{delay:e*.06+Math.random()*.03,q:3});else if(e===`crypt`)for(let e=0;e<6;e++)this.tone(700+fn(260),.05,.16*t,{type:`square`,cut:2200,delay:e*.085,hall:!0});else e===`hoard`&&(this.tone(48,1.8,.5*t,{to:60,attack:.6}),this.hiss(1.8,.2*t,220,{type:`lowpass`,attack:.7,hall:!0}))}event(e,t){if(!this.c)return;let n=`x`in t?this.near(t.x,t.y):1;switch(t.k){case`chip`:if(n>.12&&this.often(`chip`,.05)){let e=t.rock!==T.DIRT;this.hiss(.035,.24*n,e?2600+fn(400):900+fn(150)),e?this.tone(1500+fn(350),.07,.07*n,{type:`triangle`,hall:!0}):this.tone(170+fn(30),.06,.16*n,{to:90})}break;case`dug`:n>.08&&this.often(`dug`,.05)&&this.hiss(.16,.3*n,420,{to:180,type:`lowpass`}),t.gold>=5&&this.often(`ore`,.06)&&(t.gold>=50?[0,7,12,16]:t.gold>=20?[0,7,12]:t.gold>=10?[0,7]:[0]).forEach((e,r)=>this.tone(1175*2**(e/12),.22,(.05+t.gold*.0012)*(.35+n),{delay:r*.06,hall:!0,type:`triangle`}));break;case`pay`:case`chest`:for(let e=0;e<8;e++)this.tone(1400+Math.random()*1600,.14,.07,{delay:e*.045,type:`triangle`,hall:!0});this.chord([0,4,7,12],587,.07,.5,.09);break;case`sealed`:this.tone(220,.5,.25,{type:`triangle`,hall:!0}),this.chord([0,7,12,16],440,.08,.7,.11);break;case`milestone`:this.chord([0,4,7,12,16],523,.07,.5,.09);break;case`scout`:this.whisper(e.caves[t.cave].kind,.9);break;case`breach`:{let n=e.caves[t.cave].kind;n===`lake`?(this.hiss(1.6,.7,500,{to:1700,attack:.05,hall:!0}),this.tone(90,.7,.5,{to:40})):n===`lava`?(this.hiss(1.5,.6,260,{to:700,type:`lowpass`,hall:!0}),this.tone(60,1.2,.6,{to:34})):n===`gas`?this.hiss(1.8,.4,3600,{type:`highpass`,attack:.1}):n===`vault`||n===`mushrooms`||n===`lost`?this.chord([0,4,7,11,14],523,.09,.8,.1):(this.whisper(n,1.6),this.tone(98,.8,.35,{type:`sawtooth`,to:92,cut:500,hall:!0}));break}case`say`:if(this.often(`say`,.12)){let n=e.miners.find(e=>e.id===t.id)??e.guards.find(e=>e.id===t.id);if(n){let e=this.near(n.x,n.y),r=210+n.id*37%120,i=Math.min(3,Math.ceil(t.text.length/4));for(let n=0;n<i;n++)this.voice(r*(1+fn(.12)),r*(t.text.endsWith(`?`)?1.5:.85),.09,.13*e,n*.1)}}break;case`died`:if(this.often(`died`,.09)){let e=420+fn(80);this.voice(e,e*.4,.4,.1+.16*n),this.tone(294,.9,.07,{delay:.35,hall:!0,type:`triangle`,to:277})}break;case`born`:t.guard?(this.tone(700,.2,.09,{type:`triangle`,to:720,hall:!0}),this.hiss(.05,.16,3e3)):this.often(`born`,.4)&&this.tone(196,.1,.1*n,{type:`triangle`,to:260});break;case`boom`:this.hiss(1.2,.95,1500,{to:55,type:`lowpass`,hall:!0}),this.tone(125,.9,.9,{to:27}),this.hiss(.08,.6,3e3,{type:`highpass`});for(let e=0;e<6;e++)this.hiss(.05,.12,1e3+fn(400),{delay:.4+Math.random()*.8});break;case`flame`:this.often(`flame`,.06)&&this.hiss(t.strong?.6:.25,(t.strong?.6:.2)*n,700,{to:160,type:`lowpass`});break;case`steam`:case`cool`:this.often(`steam`,.14)&&this.hiss(.4,.14*n,5200,{type:`highpass`});break;case`glass`:this.often(`glass`,.05)&&(this.hiss(.5,.25*n,4600,{type:`highpass`}),this.tone(1900+fn(500),.3,.05*n,{hall:!0}));break;case`burnt`:this.hiss(.5,.35*n,800,{to:300});break;case`full`:this.often(`full`,.2)&&this.hiss(.3,.2*n,500,{to:1600});break;case`shout`:this.voice(300,470,.16,.42),this.voice(480,250,.42,.42,.14);break;case`sign`:this.tone(130,.12,.35,{to:70}),this.hiss(.05,.3,1300),this.tone(130,.1,.25,{to:70,delay:.11});break;case`wall`:this.often(`wall`,.05)&&(this.hiss(.05,.36,900),this.tone(t.on?150:110,.12,.36,{to:70}));break;case`brace`:if(this.often(`brace`,.04)){let e=t.on?700+fn(60):430;this.tone(e,.22,.13,{type:`triangle`,hall:!0}),this.tone(e*2.76,.12,.06),this.hiss(.03,.2,2600)}break;case`fuse`:this.hiss(2.9,.12,4200,{type:`highpass`,attack:.05});for(let e=0;e<3;e++)this.tone(880,.05,.1,{delay:e,type:`square`,cut:2e3});break;case`horn`:for(let[e,t,n]of[[147,0,.3],[220,.26,.9]])this.tone(e,n,.3,{type:`sawtooth`,cut:900,delay:t,attack:.05,hall:!0}),this.tone(e*1.005,n,.2,{type:`sawtooth`,cut:700,delay:t,attack:.05});break;case`post`:for(let e=0;e<3;e++)this.tone(120+e*25,.16,.4,{to:60,delay:e*.13}),this.hiss(.06,.25,1200,{delay:e*.13});break;case`hit`:this.often(`hit`,.06)&&(this.hiss(.04,.3*n,2200+fn(500)),this.tone(t.foe?520+fn(90):230+fn(40),.09,.12*n,{type:`triangle`,to:t.foe?480:120}));break;case`slain`:t.kind===`dragon`?(this.tone(110,2.4,.6,{type:`sawtooth`,to:30,cut:500,hall:!0}),this.chord([0,7,12,16,19,24],294,.14,1.6,.16)):this.often(`slain`,.06)&&this.voice(300+fn(60),110,.2,.2*n);break;case`rise`:this.whisper(`crypt`,.7*n);break;case`bolt`:this.often(`bolt`,.08)&&(this.tone(300,.08,.18*n,{type:`triangle`,to:900}),this.hiss(.05,.2*n,2400,{delay:.06}));break;case`nest`:case`homeLost`:this.hiss(.8,.5,700,{to:120,type:`lowpass`,hall:!0}),t.k===`nest`&&this.chord([0,5,9],440,.09,.5,.09);break;case`homeHurt`:this.often(`home`,.8)&&(this.tone(82,.4,.5,{to:50}),this.hiss(.2,.3,500,{type:`lowpass`}));break;case`raid`:for(let e=0;e<4;e++)this.tone(e%2?87:73,.4,.5,{to:45,delay:e*.32,hall:!0});break;case`wake`:this.tone(70,2.6,.7,{type:`sawtooth`,to:130,cut:420,attack:.5,hall:!0}),this.hiss(2.4,.4,300,{to:900,attack:.6,hall:!0});break;case`breath`:this.hiss(1.1,.6*Math.max(.3,n),500,{to:1300,attack:.1});break;case`wave`:for(let e=0;e<6;e++)this.tone(e%3?98:73,.3,.45,{to:50,delay:e*.17,hall:!0});this.tone(147,1,.2,{type:`sawtooth`,cut:700,delay:.2,attack:.1,hall:!0});break;case`held`:this.chord([0,4,7,12],392,.08,.6,.11);break;case`gate`:this.tone(65,1.4,.6,{to:40,hall:!0}),this.hiss(1,.5,400,{to:90,type:`lowpass`,hall:!0});break;case`tower`:this.tone(150,.14,.4,{to:70}),this.hiss(.05,.3,1100),t.level>1&&this.chord([0,7],587,.07,.3,.07);break;case`shot`:t.what===`axe`?this.hiss(.16,.22,900,{to:2200}):this.often(`shot`,.07)&&(this.tone(140,.25,.45*n,{to:45}),this.hiss(.2,.3*n,700,{to:160,type:`lowpass`}),this.voice(420+fn(120),760,.35,.12*n,.05));break;case`land`:t.what===`axe`?(this.tone(190,.08,.25,{to:110}),this.hiss(.04,.25,1700)):this.often(`land`,.07)&&this.hiss(.16,.35*n,380,{to:150,type:`lowpass`});break;case`prize`:this.chord([0,4,7].slice(0,1+Math.min(2,Math.floor(t.gold/15))),587+(e.fair?.streak??0)*12,.05,.25,.09);break;case`ouch`:this.voice(520,230,.4,.3),this.tone(110,.3,.25,{type:`sawtooth`,cut:500});break;case`up`:this.chord([0,5,9,12],392,.06,.35,.1);break;case`level`:this.chord([0,7],659,.08,.3,.07);break;case`end`:t.won?this.chord([0,4,7,12,16,19,24],294,.13,1.8,.16):([0,-1,-3,-7,-12].forEach((e,t)=>this.tone(220*2**(e/12),1.6,.18,{delay:t*.34,hall:!0,type:`triangle`})),this.tone(55,3,.4,{to:30,attack:.3}))}}frame(e,t,n){let r=this.c;if(!r||r.state!==`running`)return;let i=r.currentTime;if((this.look-=t)<0){this.look=.25;let t=0,r=0,i=this.ear.dist;for(let n=Math.max(0,Math.floor(this.ear.y-i/2));n<Math.min(e.h,this.ear.y+i/2);n+=2)for(let a=Math.max(0,Math.floor(this.ear.x-i));a<Math.min(e.w,this.ear.x+i);a+=2){let i=e.at(a,n);e.known[i]&&(e.water[i]>.1&&t++,e.lava[i]>.1&&r++)}this.wet=Math.min(1,t/40),this.hot=Math.min(1,r/25);let a=new Set(e.alarms.map(e=>e.key));if(n){for(let t of e.alarms)if(!this.known.has(t.key)){if(t.level>=4)for(let e=0;e<2;e++)this.tone(1318,.5,.13,{delay:e*.2,type:`triangle`,hall:!0}),this.tone(1975,.3,.05,{delay:e*.2});t.kind===`dig`&&this.whisper(e.caves[Number(t.key.slice(3))].kind,t.level>=4?1.2:.6)}}this.known=a}let a=(e,t)=>{this.loops[e].g.gain.setTargetAtTime(n?t:t*.2,i,.3)};a(`cave`,.11),a(`water`,this.wet*.2),a(`lava`,this.hot*.6),n&&Math.random()<t*.35&&this.tone(1300+Math.random()*1500,.09,.018,{to:2600,hall:!0}),this.music(e,n)}music(e,t){let n=this.c,r=(t?Math.max(0,...e.alarms.map(e=>e.level)):0)>=3,i=this.tune,a=r?.2:.27;for(this.at<n.currentTime-1&&(this.at=n.currentTime+.1);this.at<n.currentTime+.25;){let e=this.beat++,t=e%8,o=Math.floor(e/8)%8,s=Math.floor(e/64),c=Math.max(0,this.at-n.currentTime),l=(e,t=0)=>146.8*2**(t+e/12),u=pn[o];if((t===0||t===4||r&&t===6)&&this.tone(l(u+(t===4?7:0),-1),.5,.26,{delay:c,type:`triangle`,cut:420,out:i}),t%4==2&&(this.hiss(.03,.05,3e3,{delay:c,out:i}),this.tone(1760,.09,.022,{delay:c,type:`triangle`,out:i,hall:!0})),(t===0||r&&t%2==0)&&this.tone(r?98:80,.18,r?.34:.2,{delay:c,to:42,out:i}),s%4!=3&&t%2==0){let e=l(mn[o][t/2],s%2?1:0);(t!==6||o%2!=0)&&(this.tone(e,.55,.12,{delay:c,type:s%4==2?`sawtooth`:`triangle`,cut:s%4==2?1e3:1700,out:i,hall:!0}),s%2&&this.tone(e/2,.5,.05,{delay:c,type:`triangle`,out:i}))}if(t===0&&o%2==0)for(let e of[0,3,7])this.tone(l(u+((u===5||u===7||u===-4||u===-2)&&e===3?4:e)),a*15,.028,{delay:c,type:`sawtooth`,cut:600,attack:.6,out:i,hall:!0});this.at+=a*(e%2?.88:1.12)}}},gn={hello:{icon:`hall`,title:`This is your hall`,text:`Dwarfs come out of it and start digging. They dig where they like, they never look first, and they never ask you. If the hall falls, the mine is lost.`},look:{icon:`hand`,title:`Look around`,text:`Hold the right mouse button and drag to move the view, or use W A S D. The wheel zooms. Point at anything to see what it is.`,finger:`Drag with one finger to move the view. Pinch with two to zoom. Tap anything to see what it is.`},sign:{icon:`sign`,title:`Point them at something shiny`,tool:`sign`,text:`Dwarfs do listen to signs. The three nearest will come and dig along your line.`,step:`Press on the first lit square and drag along the line to the ore.`},hole:{icon:`eye`,title:`Black holes are caves`,text:`You can see that something is there. The dwarfs cannot. When a tunnel gets close, you will see what is inside. Some are full of gold. Some are full of teeth.`},beer:{icon:`beer`,title:`Gold buys beer`,up:`beer`,text:`Everything the dwarfs dig up is yours to spend. Beer brings new dwarfs sooner, and makes room for 10 more. The list is on the right.`,finger:`Everything the dwarfs dig up is yours to spend. Beer brings new dwarfs sooner, and makes room for 10 more. Open the list with the arrow on the right.`},lake:{icon:`brace`,title:`That is a lake`,tool:`brace`,text:`If a dwarf digs into it, it all comes out, and water wrecks the hall. Nobody can dig through iron. Close the whole rim, 8 gold a square, and the king pays you for it.`,step:`Press on the lake to close all of it. Or drag over the blue squares yourself.`},dig:{icon:`shout`,title:`{who} is about to dig into {what}!`,tool:`shout`,text:`They will not stop by themselves. A shout sends everyone in the circle running home, and nobody digs there for 20 seconds.`,step:`Press on the dwarf.`},flood:{icon:`wall`,title:`The water is loose!`,tool:`wall`,text:`A wall stops it. Build a few squares ahead of the water, between it and the hall. Anyone still behind the wall has to swim.`,step:`Press on the lit square.`},lava:{icon:`lava`,title:`That is lava`,text:`It moves slowly, but it burns through wooden walls. Put an iron brace on top of a wooden wall and it turns to stone. Lava cannot burn stone. Where lava meets water, it turns to glass.`},burn:{icon:`bomb`,title:`The lava is loose!`,tool:`bomb`,text:`Dynamite leaves a deep hole that swallows lava. It goes off after 3 seconds, and it is not good for dwarfs.`,step:`Press on the lit square, ahead of the lava.`},gas:{icon:`gas`,title:`Bad air`,text:`Dwarfs who stand in it get sleepy and die after a while. One spark, one bit of lava or one stick of dynamite, and all of it goes off at once. Iron round the rim keeps it in.`},goblins:{icon:`guard`,title:`A goblin den`,tool:`guard`,text:`When it opens, they all come out, and the den keeps making more until it is broken. Guards fight. Three or four of them can clear a small den.`,step:`Press on a tunnel. A guard walks there and stays.`},horn:{icon:`horn`,title:`Call them together`,tool:`horn`,text:`Guards stay where you put them. With no tool in hand you can press one guard, then a tunnel, to move just that one. The horn calls all of them to one spot. Send them at the den to break it.`,step:`Press where the fight is.`},spiders:{icon:`foes`,title:`A spider nest`,text:`Spiders are weak, but quick, and there are a lot of them. Seal the nest with iron, or have guards ready before anyone digs in.`},crypt:{icon:`skull`,title:`An old crypt`,text:`The skeletons in there get up again the first time you beat them. There is a chest inside, if your guards can manage it.`},hoard:{icon:`dragon`,title:`Let it sleep`,text:`That is a dragon. It breathes fire down whole tunnels. Close it in with iron, or come back with a dozen good guards. It sits on a great deal of gold.`},good:{icon:`gold`,title:`This one is good!`,text:`Not every cave wants to eat you. Treasure pays at once, mushrooms bring more dwarfs, and a lost patrol joins your guards. Draw a sign into it.`},post:{icon:`post`,title:`You can afford an outpost`,tool:`post`,text:`It shoots at monsters, dwarfs hide in it, and new guards come out of it. Handy when the hall is far away.`,step:`Press on a tunnel, well away from the hall.`},raid:{icon:`raid`,title:`Goblins are coming`,text:`A goblin digger is tunnelling straight for the hall, with friends behind it. It stops for nothing. Put guards near the hall, or meet it on the way.`},road:{icon:`gate`,title:`You decide which way they come`,tool:`sign`,text:`Monsters will come out of the red gate and walk the tunnels to your hall. Your one digger makes those tunnels, and only where you draw. Make the way long and full of corners. If there is no way at all, they dig one themselves, straight at you.`,step:`Press beside the hall and drag toward the gate. You can draw several lines, one after another.`},tower:{icon:`bow`,title:`Now give them a warm welcome`,tool:`bow`,text:`Towers stand on the rock beside a tunnel. A spot that looks out over several bends gets more shots in. Beer taps slow monsters down, and the cannon hits a whole crowd. Every tower you build makes the next one of its kind dearer, so making them better pays off.`,step:`Press on a rock right beside the tunnel. The little red marks show the way they will come.`},send:{icon:`time`,title:`They held!`,text:`You have a little time before the next wave. Make the road longer, or build. If you are ready, press Send them now on the left, and get gold for every second you did not need.`},fair:{icon:`axe`,title:`The axe stall`,text:`Press where the axe should land. The far shelf pays most, and every five hits in a row pay more. Skeletons need two axes, goblin diggers three. The dwarfs with pies are not a target. You have one minute.`},dark:{icon:`eye`,title:`Lights out`,text:`Here you only see what the dwarfs have dug. When one of them hears something behind the rock, you get a warning. Listen: water drips, lava rumbles, bones rattle.`},time:{icon:`pause`,title:`You can stop time`,text:`Press P to stop time. You can still use every tool while it stands still. Space jumps to the worst trouble. With no tool in hand, the right mouse button shouts.`,finger:`Press the pause button at the top to stop time. You can still use every tool while it stands still. Press a warning to jump to it.`}},_n=class{now=null;task=null;g;queue=[];lake=-1;holeT=0;constructor(e){this.g=e;let t=e.setup;if(e.fair)this.add(`fair`,null),this.next();else if(e.siege){this.add(`look`,null);let t=e.siege.gates[0];this.add(`road`,{x:(t.x+e.hx)/2,y:(t.y+e.hy)/2,r:0,dist:Math.max(34,(Math.abs(t.y-e.hy)+6)/.46)}),this.next()}else{if(this.add(`hello`,{x:e.hx,y:e.hy,r:3,dist:20}),this.add(`look`,null),t.dark&&this.add(`dark`,null),e.has(`sign`)){let e=this.toOre();this.add(`sign`,e.length?this.mid(e):null,e)}this.next()}}knows(e){return rn.learned.includes(e)||this.now?.id===e||this.queue.some(t=>t.id===e)}add(e,t,n=[],r={},i=!1){let a=gn[e];if(!nn.tips||this.knows(e)||a.tool&&!this.g.has(a.tool)||a.up&&!this.g.setup.ups.includes(a.up))return;let o={id:e,text:a,title:a.title.replace(/\{(\w+)\}/g,(e,t)=>r[t]??``),spot:t,path:n};i?this.queue.unshift(o):this.queue.push(o)}next(){this.now=this.queue.shift()??null}get frozen(){return!!this.now}finish(){this.now&&(rn.learned.push(this.now.id),sn(),this.next())}used(e){this.now?.text.tool===e&&this.finish()}bought(e){this.now?.text.up===e&&this.finish()}mid(e){let t=this.g,n=e[0],r=e.at(-1);return{x:(n%t.w+r%t.w)/2,y:(Math.floor(n/t.w)+Math.floor(r/t.w))/2,r:0,dist:20}}toOre(){let e=this.g,t=e.at(e.hx,e.hy+2),n=-1,r=e.reach(t,!0,220,t=>k(e.rock[t])&&E[e.rock[t]].gold>=5&&Math.hypot(t%e.w-e.hx,Math.floor(t/e.w)-e.hy)>8?(n=t,!0):!1);if(n<0)return[];let i=[n,...e.way(r,n)].reverse(),a=i.findIndex(t=>!D(e.rock[t]));return a<0?[]:i.slice(a)}ahead(e,t,n){let r=this.g,i=r.at(e,t),a=new Set([i]);for(let e=0;e<n;e++){let e=r.sides().map(e=>i+e).filter(e=>D(r.rock[e])&&r.home[e]>=0&&!a.has(e)).sort((e,t)=>r.home[e]-r.home[t])[0];if(e===void 0||r.home[e]<2)break;i=e,a.add(i)}return i}look(e,n){let i=this.g,a=e=>{let t=i.caves[e];return{x:t.x,y:t.y,r:t.r+1,dist:18}};for(let n of e){if(n.k===`scout`){let e=i.caves[n.cave].kind,t=s[e].danger,r={hoard:`hoard`};e===`lake`&&!this.knows(`lake`)&&i.has(`brace`)&&(this.lake=n.cave),this.add(t?r[e]??e:`good`,a(n.cave))}if(n.k===`breach`){let e=i.caves[n.cave].kind;if((e===`lake`||e===`lava`)&&i.home[i.at(n.x,n.y)]!==void 0){let r=this.ahead(n.x,n.y,6),a=r%i.w,o=Math.floor(r/i.w),s=e===`lake`?`flood`:`burn`,c=gn[s].tool;i.gold>=t[c].cost&&!i.refuse(c,a,o)&&this.add(s,{x:a,y:o,r:.8,dist:18},[r],{},!0)}e===`gas`&&this.add(`gas`,a(n.cave),[],{},!0)}n.k===`held`&&this.add(`send`,null),n.k===`raid`&&this.add(`raid`,{x:n.x,y:n.y,r:2.5,dist:24})}let o=i.alarms.find(e=>e.kind===`dig`&&e.level>=4);if(o&&!(i.cool.shout??0)){let e=i.caves[Number(o.key.slice(3))];this.add(`dig`,{x:o.x,y:o.y,r:1.2,dist:16},[],{who:o.text.split(` `)[0],what:i.setup.dark?`something`:s[e.kind].what},!0)}if((this.holeT+=n)>14&&!i.setup.dark){let e=i.caves.filter(e=>!e.seen).sort((e,t)=>Math.hypot(e.x-i.hx,e.y-i.hy)-Math.hypot(t.x-i.hx,t.y-i.hy))[0];e&&this.add(`hole`,a(e.id))}let c=r.find(e=>e.id===`beer`);if(i.gold>=c.cost+10&&!i.ups.beer&&this.add(`beer`,null),i.siege&&i.tally.dug>9&&!i.towers.length&&this.add(`tower`,{x:i.hx,y:i.hy,r:0,dist:22}),i.time>75&&i.has(`shout`)&&this.add(`time`,null),i.guards.length>1){let e=i.alarms.find(e=>e.kind===`foes`);e&&i.known[i.at(e.x,e.y)]&&!i.refuse(`horn`,e.x,e.y)&&this.add(`horn`,{x:e.x,y:e.y,r:1.5,dist:20})}if(i.gold>=230&&i.time>60){let e=i.miners.find(e=>e.act===`dig`&&i.home[i.cell(e)]>14&&!i.refuse(`post`,Math.round(e.x),Math.round(e.y)));e&&this.add(`post`,{x:Math.round(e.x),y:Math.round(e.y),r:2,dist:22})}let l=i.caves[this.lake],u=l&&!l.open&&!l.sealed?i.rimOf(l).filter(e=>E[i.rock[e]].secs>0&&!i.braced[e]).length:0;this.task=u&&!this.now?{icon:`brace`,text:`${l.name}: ${u} blue square${u===1?``:`s`} left to brace`}:null,this.now||this.next()}},vn=class{keys=new Set;x=innerWidth/2;y=innerHeight/2;over=!1;touch=!1;touches=new Map;doing=`none`;moved=0;wait=0;constructor(e,t){let n=()=>{let[e,t]=[...this.touches.values()];return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,d:Math.hypot(e.x-t.x,e.y-t.y)}},r={x:0,y:0,d:1};e.addEventListener(`pointerdown`,i=>{t.any(),this.over=!0,this.touch=i.pointerType===`touch`,this.x=i.clientX,this.y=i.clientY,this.moved=0;try{e.setPointerCapture(i.pointerId)}catch{}if(document.activeElement?.blur?.(),this.touch){if(this.touches.set(i.pointerId,{x:i.clientX,y:i.clientY}),this.touches.size===2){clearTimeout(this.wait),this.doing===`draw`&&t.cancel(),this.doing=`view`,r=n();return}if(this.touches.size>2)return;this.doing=`wait`,t.mode()===`draw`&&(t.move(this.x,this.y),this.wait=window.setTimeout(()=>{this.doing===`wait`&&this.touches.size===1&&(this.doing=`draw`,t.down(this.x,this.y))},80));return}if(i.button!==0){this.doing=`view`;return}let a=t.mode();a===`draw`?(this.doing=`draw`,t.down(i.clientX,i.clientY)):a===`tap`?(this.doing=`none`,t.tap(i.clientX,i.clientY)):this.doing=`wait`}),e.addEventListener(`pointermove`,e=>{if(e.pointerType===`touch`){let i=this.touches.get(e.pointerId);if(!i)return;if(i.x=e.clientX,i.y=e.clientY,this.touches.size>=2){let e=n();t.pan(e.x-r.x,e.y-r.y),r.d>10&&t.zoom(r.d/Math.max(10,e.d),e.x,e.y),r=e;return}}let i=e.clientX-this.x,a=e.clientY-this.y;this.x=e.clientX,this.y=e.clientY,this.over=!0,this.moved+=Math.abs(i)+Math.abs(a),this.doing===`wait`&&this.moved>9&&t.mode()!==`draw`&&(this.doing=`view`),this.doing===`view`&&t.pan(i,a),t.move(e.clientX,e.clientY)});let i=e=>{let i=this.doing,a=e.type===`pointercancel`;if(e.pointerType===`touch`&&(this.touches.delete(e.pointerId),clearTimeout(this.wait),this.touches.size)){if(this.touches.size>=2)r=n();else{this.doing=`view`;let e=[...this.touches.values()][0];this.x=e.x,this.y=e.y}}else this.doing=`none`,i===`draw`?a?t.cancel():t.up(e.clientX,e.clientY):i===`wait`&&!a?t.mode()===`draw`?(t.down(e.clientX,e.clientY),t.up(e.clientX,e.clientY)):t.tap(e.clientX,e.clientY):i===`view`&&this.moved<6&&e.button===2&&t.back(e.clientX,e.clientY),this.touch&&(this.over=!1)};e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i),e.addEventListener(`pointerleave`,()=>{this.doing===`none`&&(this.over=!1)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`wheel`,e=>{e.preventDefault(),t.zoom(Math.exp(Math.max(-60,Math.min(60,e.deltaMode?e.deltaY*24:e.deltaY))*.0026),e.clientX,e.clientY)},{passive:!1}),addEventListener(`keydown`,e=>{let n=e.target;if(/^(SELECT|TEXTAREA)$/.test(n.tagName)||n.tagName===`INPUT`&&e.key!==`Escape`||e.ctrlKey||e.metaKey||e.altKey)return;let r=e.key.toLowerCase();if(r===` `||r.startsWith(`arrow`)){if(n.tagName===`BUTTON`&&r===` `)return;e.preventDefault()}(n.tagName!==`BUTTON`||r!==`enter`)&&(this.keys.has(r)||t.key(r),this.keys.add(r))}),addEventListener(`keyup`,e=>this.keys.delete(e.key.toLowerCase())),addEventListener(`blur`,()=>{this.keys.clear(),this.doing===`draw`&&t.cancel(),this.doing=`none`,this.touches.clear()})}axis(){let e=this.keys,t=(...t)=>+!!t.some(t=>e.has(t));return{x:t(`d`,`arrowright`)-t(`a`,`arrowleft`),y:t(`s`,`arrowdown`)-t(`w`,`arrowup`)}}},yn=1e3,bn=1001,xn=1002,Sn=1003,Cn=1004,wn=1005,Tn=1006,En=1007,er=1008,tr=1009,nr=1010,rr=1011,ir=1012,ar=1013,or=1014,sr=1015,cr=1016,lr=1017,ur=1018,dr=1020,fr=35902,pr=35899,mr=1021,hr=1022,gr=1023,_r=1026,vr=1027,yr=1028,br=1029,xr=1030,Sr=1031,Cr=1033,wr=33776,Tr=33777,Er=33778,ei=33779,ti=35840,ni=35841,ri=35842,ii=35843,ai=36196,oi=37492,si=37496,ci=37488,li=37489,ui=37490,di=37491,fi=37808,pi=37809,mi=37810,hi=37811,gi=37812,_i=37813,vi=37814,yi=37815,bi=37816,xi=37817,Si=37818,Ci=37819,wi=37820,Ti=37821,Ei=36492,ea=36494,ta=36495,na=36283,ra=36284,ia=36285,aa=36286,oa=2300,sa=2301,ca=2302,la=2303,ua=2400,da=2401,fa=2402,pa=3200,ma=`srgb`,ha=`srgb-linear`,ga=`linear`,_a=`srgb`,va=7680,ya=35044,ba=35048,xa=2e3;function Sa(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ca(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function wa(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ta(){let e=wa(`canvas`);return e.style.display=`block`,e}var Ea={};function eo(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function to(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=to(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=to(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function no(...e){let t=e.join(` `);t in Ea||(Ea[t]=!0,R(...e))}function ro(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var io={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ao=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},oo=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),so=Math.PI/180,co=180/Math.PI;function lo(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(oo[e&255]+oo[e>>8&255]+oo[e>>16&255]+oo[e>>24&255]+`-`+oo[t&255]+oo[t>>8&255]+`-`+oo[t>>16&15|64]+oo[t>>24&255]+`-`+oo[n&63|128]+oo[n>>8&255]+`-`+oo[n>>16&255]+oo[n>>24&255]+oo[r&255]+oo[r>>8&255]+oo[r>>16&255]+oo[r>>24&255]).toLowerCase()}function uo(e,t,n){return Math.max(t,Math.min(n,e))}function fo(e,t){return(e%t+t)%t}function po(e,t,n){return(1-n)*e+n*t}function mo(e){return 2**Math.floor(Math.log2(e))}function ho(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function go(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ho(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function _o(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ho(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=uo(this.x,e.x,t.x),this.y=uo(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=uo(this.x,e,t),this.y=uo(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(uo(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(uo(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vo=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(uo(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bo.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=uo(this.x,e.x,t.x),this.y=uo(this.y,e.y,t.y),this.z=uo(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=uo(this.x,e,t),this.y=uo(this.y,e,t),this.z=uo(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(uo(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yo.copy(this).projectOnVector(e),this.sub(yo)}reflect(e){return this.sub(yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(uo(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yo=new V,bo=new vo,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return no(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(xo.makeScale(e,t)),this}rotate(e){return no(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(xo.makeRotation(-e)),this}translate(e,t){return no(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(xo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xo=new H,So=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Co=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),wo=function(){let e={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=To(e.r),e.g=To(e.g),e.b=To(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Eo(e.r),e.g=Eo(e.g),e.b=Eo(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ga:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ha]:{primaries:t,whitePoint:r,transfer:ga,toXYZ:So,fromXYZ:Co,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ma},outputColorSpaceConfig:{drawingBufferColorSpace:ma}},[ma]:{primaries:t,whitePoint:r,transfer:_a,toXYZ:So,fromXYZ:Co,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ma}}}),e}();function To(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Eo(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var es,ts=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{es===void 0&&(es=wa(`canvas`)),es.width=e.width,es.height=e.height;let t=es.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=wa(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=To(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(To(t[e]/255)*255):t[e]=To(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ns=0,rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ns++}),this.uuid=lo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(is(r[t].image)):e.push(is(r[t]))}else e=is(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function is(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ts.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var as=0,os=new V,ss=class e extends ao{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=bn,i=bn,a=Tn,o=er,s=gr,c=tr,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:as++}),this.uuid=lo(),this.name=``,this.source=new rs(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(os).x}get height(){return this.source.getSize(os).y}get depth(){return this.source.getSize(os).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yn:e.x-=Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case xn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case yn:e.y-=Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case xn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ss.DEFAULT_IMAGE=null,ss.DEFAULT_MAPPING=300,ss.DEFAULT_ANISOTROPY=1;var cs=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=uo(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=uo(this.x,e.x,t.x),this.y=uo(this.y,e.y,t.y),this.z=uo(this.z,e.z,t.z),this.w=uo(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=uo(this.x,e,t),this.y=uo(this.y,e,t),this.z=uo(this.z,e,t),this.w=uo(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(uo(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ls=class extends ao{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new cs(0,0,e,t),this.scissorTest=!1,this.viewport=new cs(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ss({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new rs(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},us=class extends ls{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ds=class extends ss{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},fs=class extends ss{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ps=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ms.setFromMatrixColumn(e,0).length(),i=1/ms.setFromMatrixColumn(e,1).length(),a=1/ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gs,e,_s)}lookAt(e,t,n){let r=this.elements;return bs.subVectors(e,t),bs.lengthSq()===0&&(bs.z=1),bs.normalize(),vs.crossVectors(n,bs),vs.lengthSq()===0&&(Math.abs(n.z)===1?bs.x+=1e-4:bs.z+=1e-4,bs.normalize(),vs.crossVectors(n,bs)),vs.normalize(),ys.crossVectors(bs,vs),r[0]=vs.x,r[4]=ys.x,r[8]=bs.x,r[1]=vs.y,r[5]=ys.y,r[9]=bs.y,r[2]=vs.z,r[6]=ys.z,r[10]=bs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ms.set(r[0],r[1],r[2]).length(),o=ms.set(r[4],r[5],r[6]).length(),s=ms.set(r[8],r[9],r[10]).length();i<0&&(a=-a),hs.copy(this);let c=1/a,l=1/o,u=1/s;return hs.elements[0]*=c,hs.elements[1]*=c,hs.elements[2]*=c,hs.elements[4]*=l,hs.elements[5]*=l,hs.elements[6]*=l,hs.elements[8]*=u,hs.elements[9]*=u,hs.elements[10]*=u,t.setFromRotationMatrix(hs),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xa,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xa,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ms=new V,hs=new ps,gs=new V(0,0,0),_s=new V(1,1,1),vs=new V,ys=new V,bs=new V,xs=new ps,Ss=new vo,Cs=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(uo(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-uo(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(uo(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-uo(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(uo(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-uo(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xs.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xs,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ss.setFromEuler(this),this.setFromQuaternion(Ss,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cs.DEFAULT_ORDER=`XYZ`;var ws=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Ts=0,Es=new V,ec=new vo,tc=new ps,nc=new V,rc=new V,ic=new V,ac=new vo,oc=new V(1,0,0),sc=new V(0,1,0),cc=new V(0,0,1),lc={type:`added`},uc={type:`removed`},dc={type:`childadded`,child:null},fc={type:`childremoved`,child:null},pc=!0,mc=!0,hc=class e extends ao{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ts++}),this.uuid=lo(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new Cs,r=new vo,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ps},normalMatrix:{value:new H}}),this.matrix=new ps,this.matrixWorld=new ps,this.matrixAutoUpdate=pc,this.matrixWorldAutoUpdate=mc,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ec.setFromAxisAngle(e,t),this.quaternion.multiply(ec),this}rotateOnWorldAxis(e,t){return ec.setFromAxisAngle(e,t),this.quaternion.premultiply(ec),this}rotateX(e){return this.rotateOnAxis(oc,e)}rotateY(e){return this.rotateOnAxis(sc,e)}rotateZ(e){return this.rotateOnAxis(cc,e)}translateOnAxis(e,t){return Es.copy(e).applyQuaternion(this.quaternion),this.position.add(Es.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oc,e)}translateY(e){return this.translateOnAxis(sc,e)}translateZ(e){return this.translateOnAxis(cc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tc.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nc.copy(e):nc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),rc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tc.lookAt(rc,nc,this.up):tc.lookAt(nc,rc,this.up),this.quaternion.setFromRotationMatrix(tc),r&&(tc.extractRotation(r.matrixWorld),ec.setFromRotationMatrix(tc),this.quaternion.premultiply(ec.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lc),dc.child=e,this.dispatchEvent(dc),dc.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uc),fc.child=e,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tc.multiply(e.parent.matrixWorld)),e.applyMatrix4(tc),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lc),dc.child=e,this.dispatchEvent(dc),dc.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rc,e,ic),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rc,ac,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return no(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),pc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){no(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),pc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return no(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){no(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),mc=e}};hc.DEFAULT_UP=new V(0,1,0);var gc=class extends hc{constructor(){super(),this.isGroup=!0,this.type=`Group`}},_c={type:`move`},vc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_c)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gc;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},bc={h:0,s:0,l:0},xc={h:0,s:0,l:0};function Sc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Cc=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ma){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wo.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=wo.workingColorSpace){return this.r=e,this.g=t,this.b=n,wo.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=wo.workingColorSpace){if(e=fo(e,1),t=uo(t,0,1),n=uo(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Sc(i,r,e+1/3),this.g=Sc(i,r,e),this.b=Sc(i,r,e-1/3)}return wo.colorSpaceToWorking(this,r),this}setStyle(e,t=ma){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ma){let n=yc[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=To(e.r),this.g=To(e.g),this.b=To(e.b),this}copyLinearToSRGB(e){return this.r=Eo(e.r),this.g=Eo(e.g),this.b=Eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ma){return wo.workingToColorSpace(wc.copy(this),e),Math.round(uo(wc.r*255,0,255))*65536+Math.round(uo(wc.g*255,0,255))*256+Math.round(uo(wc.b*255,0,255))}getHexString(e=ma){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wo.workingColorSpace){wo.workingToColorSpace(wc.copy(this),t);let n=wc.r,r=wc.g,i=wc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=wo.workingColorSpace){return wo.workingToColorSpace(wc.copy(this),t),e.r=wc.r,e.g=wc.g,e.b=wc.b,e}getStyle(e=ma){wo.workingToColorSpace(wc.copy(this),e);let t=wc.r,n=wc.g,r=wc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(bc),this.setHSL(bc.h+e,bc.s+t,bc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bc),e.getHSL(xc),bc.s===0&&(bc.h=xc.h),xc.s===0&&(xc.h=bc.h);let n=po(bc.h,xc.h,t),r=po(bc.s,xc.s,t),i=po(bc.l,xc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wc=new Cc;Cc.NAMES=yc;var Tc=class extends hc{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cs,this.environmentIntensity=1,this.environmentRotation=new Cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ec=new V,el=new V,tl=new V,nl=new V,rl=new V,il=new V,al=new V,ol=new V,sl=new V,cl=new V,ll=new cs,ul=new cs,dl=new cs,fl=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ec.subVectors(e,t),r.cross(Ec);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ec.subVectors(r,t),el.subVectors(n,t),tl.subVectors(e,t);let a=Ec.dot(Ec),o=Ec.dot(el),s=Ec.dot(tl),c=el.dot(el),l=el.dot(tl),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,nl)!==null&&nl.x>=0&&nl.y>=0&&nl.x+nl.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,nl)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,nl.x),s.addScaledVector(a,nl.y),s.addScaledVector(o,nl.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ll.setScalar(0),ul.setScalar(0),dl.setScalar(0),ll.fromBufferAttribute(e,t),ul.fromBufferAttribute(e,n),dl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ll,i.x),a.addScaledVector(ul,i.y),a.addScaledVector(dl,i.z),a}static isFrontFacing(e,t,n,r){return Ec.subVectors(n,t),el.subVectors(e,t),Ec.cross(el).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ec.subVectors(this.c,this.b),el.subVectors(this.a,this.b),Ec.cross(el).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;rl.subVectors(r,n),il.subVectors(i,n),ol.subVectors(e,n);let s=rl.dot(ol),c=il.dot(ol);if(s<=0&&c<=0)return t.copy(n);sl.subVectors(e,r);let l=rl.dot(sl),u=il.dot(sl);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(rl,a);cl.subVectors(e,i);let f=rl.dot(cl),p=il.dot(cl);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(il,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return al.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(al,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(rl,a).addScaledVector(il,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pl=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hl.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hl.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hl.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,hl):hl.fromBufferAttribute(r,t),hl.applyMatrix4(e.matrixWorld),this.expandByPoint(hl);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),gl.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),gl.copy(e.boundingBox)),gl.applyMatrix4(e.matrixWorld),this.union(gl)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,hl),hl.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Cl),wl.subVectors(this.max,Cl),_l.subVectors(e.a,Cl),vl.subVectors(e.b,Cl),yl.subVectors(e.c,Cl),!tu(eu,_l,vl,yl,wl)))return!1;bl.subVectors(vl,_l),xl.subVectors(yl,vl),Sl.subVectors(_l,yl);let t=[0,-bl.z,bl.y,0,-xl.z,xl.y,0,-Sl.z,Sl.y,bl.z,0,-bl.x,xl.z,0,-xl.x,Sl.z,0,-Sl.x,-bl.y,bl.x,0,-xl.y,xl.x,0,-Sl.y,Sl.x,0];return tu(t,_l,vl,yl,wl)?(Tl.crossVectors(bl,xl),t=[Tl.x,Tl.y,Tl.z],tu(t,_l,vl,yl,wl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hl).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hl).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ml[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ml[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ml[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ml[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ml[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ml[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ml[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ml[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ml)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ml=[new V,new V,new V,new V,new V,new V,new V,new V],hl=new V,gl=new pl,_l=new V,vl=new V,yl=new V,bl=new V,xl=new V,Sl=new V,Cl=new V,wl=new V,Tl=new V,El=new V,eu=[1,0,0,0,1,0,0,0,1];function tu(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){El.fromArray(e,a);let o=i.x*Math.abs(El.x)+i.y*Math.abs(El.y)+i.z*Math.abs(El.z),s=t.dot(El),c=n.dot(El),l=r.dot(El);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var nu=new V,ru=new B,iu=0,au=class extends ao{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iu++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ya,this.updateRanges=[],this.gpuType=sr,this.version=0,this._normalizationScale=e===void 0?void 0:ho(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ru.fromBufferAttribute(this,t),ru.applyMatrix3(e),this.setXY(t,ru.x,ru.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nu.fromBufferAttribute(this,t),nu.applyMatrix3(e),this.setXYZ(t,nu.x,nu.y,nu.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nu.fromBufferAttribute(this,t),nu.applyMatrix4(e),this.setXYZ(t,nu.x,nu.y,nu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nu.fromBufferAttribute(this,t),nu.applyNormalMatrix(e),this.setXYZ(t,nu.x,nu.y,nu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nu.fromBufferAttribute(this,t),nu.transformDirection(e),this.setXYZ(t,nu.x,nu.y,nu.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?go(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_o(e,this.array):Math.round(e*t)}},ou=class extends au{constructor(e,t,n){super(new Uint16Array(e),t,n)}},su=class extends au{constructor(e,t,n){super(new Uint32Array(e),t,n)}},cu=class extends au{constructor(e,t,n){super(new Float32Array(e),t,n)}},lu=new pl,uu=new V,du=new V,fu=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?lu.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uu.subVectors(e,this.center);let t=uu.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(uu,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(du.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uu.copy(e.center).add(du)),this.expandByPoint(uu.copy(e.center).sub(du))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pu=0,mu=new ps,hu=new hc,gu=new V,_u=new pl,vu=new pl,yu=new V,bu=new V,xu=new V,Su=class e extends ao{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=lo(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Sa(e)?su:ou)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mu.makeRotationFromQuaternion(e),this.applyMatrix4(mu),this}rotateX(e){return mu.makeRotationX(e),this.applyMatrix4(mu),this}rotateY(e){return mu.makeRotationY(e),this.applyMatrix4(mu),this}rotateZ(e){return mu.makeRotationZ(e),this.applyMatrix4(mu),this}translate(e,t,n){return mu.makeTranslation(e,t,n),this.applyMatrix4(mu),this}scale(e,t,n){return mu.makeScale(e,t,n),this.applyMatrix4(mu),this}lookAt(e){return hu.lookAt(e),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gu).negate(),this.translate(gu.x,gu.y,gu.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new cu(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_u.setFromBufferAttribute(n),this.morphTargetsRelative?(bu.addVectors(this.boundingBox.min,_u.min),xu.addVectors(this.boundingBox.max,_u.max),this.boundingBox.expandByPoint(bu),this.boundingBox.expandByPoint(xu)):(this.boundingBox.expandByPoint(_u.min),this.boundingBox.expandByPoint(_u.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(_u.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vu.setFromBufferAttribute(n),this.morphTargetsRelative?(bu.addVectors(_u.min,vu.min),xu.addVectors(_u.max,vu.max),_u.expandByPoint(bu),_u.expandByPoint(xu)):(_u.expandByPoint(vu.min),_u.expandByPoint(vu.max))}_u.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yu.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yu));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yu.fromBufferAttribute(a,t),o&&(gu.fromBufferAttribute(e,t),yu.add(gu)),r=Math.max(r,n.distanceToSquared(yu))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new au(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new au(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yu.fromBufferAttribute(e,t),yu.normalize(),e.setXYZ(t,yu.x,yu.y,yu.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new au(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Cu=new V,wu=new V,Tu=new H,Eu=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Cu.subVectors(n,t).cross(wu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Cu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tu.getNormalMatrix(e),r=this.coplanarPoint(Cu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ed=0,td=class extends ao{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=lo(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Cc(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Cc().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Eu().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},nd=new V,rd=new V,id=new V,ad=new V,od=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nd)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=nd.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nd.copy(this.origin).addScaledVector(this.direction,t),nd.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){rd.copy(e).add(t).multiplyScalar(.5),id.copy(t).sub(e).normalize(),ad.copy(this.origin).sub(rd);let i=e.distanceTo(t)*.5,a=-this.direction.dot(id),o=ad.dot(this.direction),s=-ad.dot(id),c=ad.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(rd).addScaledVector(id,d),f}intersectSphere(e,t){if(e.radius<0)return null;nd.subVectors(e.center,this.origin);let n=nd.dot(this.direction),r=nd.dot(nd)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,nd)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=re*(ue*D+de*A+fe*M);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sd=class extends td{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Cc(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cs,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cd=new ps,ld=new od,ud=new fu,dd=new V,fd=new V,pd=new V,md=new V,hd=new V,gd=new V,_d=new V,vd=new B,yd=new B,bd=new B,xd=new cs,Sd=new cs,Cd=new V,wd=new V,Td=class extends hc{constructor(e=new Su,t=new sd){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Sd.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(xd.fromBufferAttribute(a[e],t),o?Sd.addScaledVector(xd,r):Sd.addScaledVector(xd.sub(n),r))}n.add(Sd)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ud.copy(n.boundingSphere),ud.applyMatrix4(i),ld.copy(e.ray).recast(e.near),ud.containsPoint(ld.origin)===!1&&(ld.intersectSphere(ud,dd)===null||ld.origin.distanceToSquared(dd)>(e.far-e.near)**2)||(cd.copy(i).invert(),ld.copy(e.ray).applyMatrix4(cd),(n.boundingBox===null||ld.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ld)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ef(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ef(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ef(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ef(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ed(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;wd.copy(s),wd.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(wd);return c<n.near||c>n.far?null:{distance:c,point:wd.clone(),object:e}}function ef(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,fd),e.getVertexAttribute(`position`,c,pd),e.getVertexAttribute(`position`,l,md);let u=Ed(e,t,n,r,fd,pd,md,Cd);if(u){let t=new V;fl.getBarycoord(Cd,fd,pd,md,t),i&&(e.getVertexAttribute(`uv`,s,vd),e.getVertexAttribute(`uv`,c,yd),e.getVertexAttribute(`uv`,l,bd),u.uv=new B().addScaledVector(vd,t.x).addScaledVector(yd,t.y).addScaledVector(bd,t.z)),a&&(e.getVertexAttribute(`uv1`,s,vd),e.getVertexAttribute(`uv1`,c,yd),e.getVertexAttribute(`uv1`,l,bd),u.uv1=new B().addScaledVector(vd,t.x).addScaledVector(yd,t.y).addScaledVector(bd,t.z)),o&&(e.getVertexAttribute(`normal`,s,hd),e.getVertexAttribute(`normal`,c,gd),e.getVertexAttribute(`normal`,l,_d),u.normal=new V().addScaledVector(hd,t.x).addScaledVector(gd,t.y).addScaledVector(_d,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};fl.getNormal(fd,pd,md,n.normal),u.face=n,u.barycoord=t}return u}var tf=class extends ss{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Sn,l=Sn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nf=class extends au{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rf=new ps,af=new ps,of=[],sf=new pl,cf=new ps,lf=new Td,uf=new fu,df=class extends Td{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,cf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pl),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rf),sf.copy(e.boundingBox).applyMatrix4(rf),this.boundingBox.union(sf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fu),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rf),uf.copy(e.boundingSphere).applyMatrix4(rf),this.boundingSphere.union(uf)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(lf.geometry=this.geometry,lf.material=this.material,lf.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uf.copy(this.boundingSphere),uf.applyMatrix4(n),e.ray.intersectsSphere(uf)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,rf),af.multiplyMatrices(n,rf),lf.matrixWorld=af,lf.raycast(e,of);for(let e=0,n=of.length;e<n;e++){let n=of[e];n.instanceId=i,n.object=this,t.push(n)}of.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new nf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new tf(new Float32Array(r*this.count),r,this.count,yr,sr));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ff=new fu,pf=new B(.5,.5),mf=new V,hf=class{constructor(e=new Eu,t=new Eu,n=new Eu,r=new Eu,i=new Eu,a=new Eu){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xa,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ff.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ff.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ff)}intersectsSprite(e){return ff.center.set(0,0,0),ff.radius=.7071067811865476+pf.distanceTo(e.center),ff.applyMatrix4(e.matrixWorld),this.intersectsSphere(ff)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(mf.x=r.normal.x>0?e.max.x:e.min.x,mf.y=r.normal.y>0?e.max.y:e.min.y,mf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(mf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gf=new ps,_f=class e{constructor(){this.coordinateSystem=xa,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];gf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new hf),n[e].setFromProjectionMatrix(gf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new hf),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},vf=class extends ss{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yf=class extends ss{constructor(e,t,n=or,r,i,a,o=Sn,s=Sn,c,l=_r,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bf=class extends yf{constructor(e,t=or,n=301,r,i,a=Sn,o=Sn,s,c=_r){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xf=class extends ss{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sf=class e extends Su{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new cu(c,3)),this.setAttribute(`normal`,new cu(l,3)),this.setAttribute(`uv`,new cu(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Cf=class e extends Su{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new cu(u,3)),this.setAttribute(`normal`,new cu(d,3)),this.setAttribute(`uv`,new cu(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wf=class e extends Cf{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tf=class e extends Su{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new cu(i,3)),this.setAttribute(`normal`,new cu(i.slice(),3)),this.setAttribute(`uv`,new cu(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ef=class e extends Tf{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ep=class e extends Tf{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},tp=class e extends Su{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new cu(p,3)),this.setAttribute(`normal`,new cu(m,3)),this.setAttribute(`uv`,new cu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},np=class e extends Su{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new cu(c,3)),this.setAttribute(`normal`,new cu(l,3)),this.setAttribute(`uv`,new cu(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function rp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ap(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ap(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ip(e){let t={};for(let n=0;n<e.length;n++){let r=rp(e[n]);for(let e in r)t[e]=r[e]}return t}function ap(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function op(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function sp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:wo.workingColorSpace}var cp={clone:rp,merge:ip},lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dp=class extends td{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rp(e.uniforms),this.uniformsGroups=op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Cc().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new cs().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ps().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fp=class extends dp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},pp=class extends td{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pa,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mp=class extends td{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function gp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var _p=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},vp=class extends _p{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ua,endingEnd:ua}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case da:i=e,o=2*t-n;break;case fa:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case da:a=e,s=2*n-t;break;case fa:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},yp=class extends _p{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},bp=class extends _p{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xp=class extends _p{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=wp(n,t,g,y,r);i[p]=Sp(x,o,_,b,m)}return i}};function Sp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Cp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function wp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Sp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Cp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Tp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=hp(t,this.TimeBufferType),this.values=hp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hp(e.times,Array),values:hp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),gp(e.settings)&&(n.settings={inTangents:hp(e.settings.inTangents,Array),outTangents:hp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case sa:t=this.InterpolantFactoryMethodLinear;break;case ca:t=this.InterpolantFactoryMethodSmooth;break;case la:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return ca;case this.InterpolantFactoryMethodBezier:return la}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;gp(this.settings)&&(Ep(this.settings.inTangents,e),Ep(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;gp(this.settings)&&(em(this.settings.inTangents,e),em(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ca(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ca,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,gp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ep(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function em(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Tp.prototype.ValueTypeName=``,Tp.prototype.TimeBufferType=Float32Array,Tp.prototype.ValueBufferType=Float32Array,Tp.prototype.DefaultInterpolation=sa;var tm=class extends Tp{constructor(e,t,n){super(e,t,n)}};tm.prototype.ValueTypeName=`bool`,tm.prototype.ValueBufferType=Array,tm.prototype.DefaultInterpolation=oa,tm.prototype.InterpolantFactoryMethodLinear=void 0,tm.prototype.InterpolantFactoryMethodSmooth=void 0;var nm=class extends Tp{constructor(e,t,n,r){super(e,t,n,r)}};nm.prototype.ValueTypeName=`color`;var rm=class extends Tp{constructor(e,t,n,r){super(e,t,n,r)}};rm.prototype.ValueTypeName=`number`;var im=class extends _p{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)vo.slerpFlat(i,0,a,c-o,a,c,s);return i}},am=class extends Tp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new im(this.times,this.values,this.getValueSize(),e)}};am.prototype.ValueTypeName=`quaternion`,am.prototype.InterpolantFactoryMethodSmooth=void 0;var om=class extends Tp{constructor(e,t,n){super(e,t,n)}};om.prototype.ValueTypeName=`string`,om.prototype.ValueBufferType=Array,om.prototype.DefaultInterpolation=oa,om.prototype.InterpolantFactoryMethodLinear=void 0,om.prototype.InterpolantFactoryMethodSmooth=void 0;var sm=class extends Tp{constructor(e,t,n,r){super(e,t,n,r)}};sm.prototype.ValueTypeName=`vector`;var cm=new V,lm=new vo,um=new V,dm=class extends hc{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ps,this.projectionMatrix=new ps,this.projectionMatrixInverse=new ps,this.coordinateSystem=xa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cm,lm,um),um.x===1&&um.y===1&&um.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cm,lm,um.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(cm,lm,um),um.x===1&&um.y===1&&um.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cm,lm,um.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},fm=new V,pm=new B,mm=new B,hm=class extends dm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return co*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fm.x,fm.y).multiplyScalar(-e/fm.z),fm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fm.x,fm.y).multiplyScalar(-e/fm.z)}getViewSize(e,t){return this.getViewBounds(e,pm,mm),t.subVectors(mm,pm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(so*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gm=class extends dm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_m=class extends Su{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},vm=-90,ym=1,bm=class extends hc{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hm(vm,ym,e,t);r.layers=this.layers,this.add(r);let i=new hm(vm,ym,e,t);i.layers=this.layers,this.add(i);let a=new hm(vm,ym,e,t);a.layers=this.layers,this.add(a);let o=new hm(vm,ym,e,t);o.layers=this.layers,this.add(o);let s=new hm(vm,ym,e,t);s.layers=this.layers,this.add(s);let c=new hm(vm,ym,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xm=class extends hm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sm=RegExp(`[\\[\\]\\.:\\/]`,`g`),Cm=`[^\\[\\]\\.:\\/]`,wm=`((?:WC+[\\/:])*)`.replace(`WC`,Cm),Tm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Cm),Em=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Cm),eh=RegExp(`^`+wm+`([^\\[\\]:\\/]+)?`+Tm+Em+`$`),th=[`material`,`materials`,`bones`,`map`],nh=[`__proto__`,`constructor`,`prototype`],rh=class{constructor(e,t,n){let r=n||ih.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ih=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Sm,``)}static parseTrackName(e){let t=eh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);th.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(nh.includes(r)||nh.includes(n.objectIndex)||nh.includes(i)||nh.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ih.Composite=rh,ih.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ih.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ih.prototype.GetterByBindingType=[ih.prototype._getValue_direct,ih.prototype._getValue_array,ih.prototype._getValue_arrayElement,ih.prototype._getValue_toArray],ih.prototype.SetterByBindingTypeAndVersioning=[[ih.prototype._setValue_direct,ih.prototype._setValue_direct_setNeedsUpdate,ih.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ih.prototype._setValue_array,ih.prototype._setValue_array_setNeedsUpdate,ih.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ih.prototype._setValue_arrayElement,ih.prototype._setValue_arrayElement_setNeedsUpdate,ih.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ih.prototype._setValue_fromArray,ih.prototype._setValue_fromArray_setNeedsUpdate,ih.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function ah(e,t,n,r){let i=oh(r);switch(n){case mr:return e*t;case yr:case br:return e*t/i.components*i.byteLength;case xr:case Sr:return e*t*2/i.components*i.byteLength;case hr:return e*t*3/i.components*i.byteLength;case gr:case Cr:return e*t*4/i.components*i.byteLength;case wr:case Tr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Er:case ei:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ni:case ii:return Math.max(e,16)*Math.max(t,8)/4;case ti:case ri:return Math.max(e,8)*Math.max(t,8)/2;case ai:case oi:case ci:case li:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case si:case ui:case di:case fi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pi:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case mi:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case hi:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case gi:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _i:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case vi:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case yi:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case bi:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xi:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Si:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ci:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case wi:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ti:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ei:case ea:case ta:return Math.ceil(e/4)*Math.ceil(t/4)*16;case na:case ra:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ia:case aa:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function oh(e){switch(e){case tr:case nr:return{byteLength:1,components:1};case ir:case rr:case cr:return{byteLength:2,components:1};case lr:case ur:return{byteLength:2,components:4};case or:case ar:case sr:return{byteLength:4,components:1};case fr:case pr:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function sh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ch(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var U={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},lh=class extends us{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new vf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sf(5,5,5),i=new dp({name:`CubemapFromEquirect`,uniforms:rp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Td(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Tn),new bm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},uh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bm(1,10,null),this._boxMesh=new Td(new Sf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ph(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dh(e,t,n){return new lh(e,{minFilter:er,generateMipmaps:t,type:cr,colorSpace:ha,depthBuffer:n})}function fh(e,t,n){return new dp({name:e,uniforms:t,vertexShader:U.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ph(e){return fh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function mh(e){return fh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hh=256,gh=256,_h=512,vh=class{constructor(e){this._cubeMapGenerator=new uh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(mo(6/i),16),hh),o=Math.min(2*a,gh),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=dh(a,!1,!1),n.texture.minFilter=Tn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=yh());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(mo(n),gh),_h);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function yh(){return fh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var W={common:{diffuse:{value:new Cc(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Cc(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Cc(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new Cc(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},bh={basic:{uniforms:ip([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:U.meshbasic_vert,fragmentShader:U.meshbasic_frag},lambert:{uniforms:ip([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new Cc(0)},envMapIntensity:{value:1}}]),vertexShader:U.meshlambert_vert,fragmentShader:U.meshlambert_frag},phong:{uniforms:ip([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new Cc(0)},specular:{value:new Cc(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:U.meshphong_vert,fragmentShader:U.meshphong_frag},standard:{uniforms:ip([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new Cc(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag},toon:{uniforms:ip([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new Cc(0)}}]),vertexShader:U.meshtoon_vert,fragmentShader:U.meshtoon_frag},matcap:{uniforms:ip([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:U.meshmatcap_vert,fragmentShader:U.meshmatcap_frag},points:{uniforms:ip([W.points,W.fog]),vertexShader:U.points_vert,fragmentShader:U.points_frag},dashed:{uniforms:ip([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U.linedashed_vert,fragmentShader:U.linedashed_frag},depth:{uniforms:ip([W.common,W.displacementmap]),vertexShader:U.depth_vert,fragmentShader:U.depth_frag},normal:{uniforms:ip([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:U.meshnormal_vert,fragmentShader:U.meshnormal_frag},sprite:{uniforms:ip([W.sprite,W.fog]),vertexShader:U.sprite_vert,fragmentShader:U.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U.background_vert,fragmentShader:U.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:U.backgroundCube_vert,fragmentShader:U.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U.cube_vert,fragmentShader:U.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U.equirect_vert,fragmentShader:U.equirect_frag},distance:{uniforms:ip([W.common,W.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:U.distance_vert,fragmentShader:U.distance_frag},shadow:{uniforms:ip([W.lights,W.fog,{color:{value:new Cc(0)},opacity:{value:1}}]),vertexShader:U.shadow_vert,fragmentShader:U.shadow_frag}};bh.physical={uniforms:ip([bh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new Cc(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new Cc(0)},specularColor:{value:new Cc(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag};var xh={r:0,b:0,g:0},Sh=new ps,Ch=new H;Ch.set(-1,0,0,0,1,0,0,0,1);function wh(e,t,n,r,i,a){let o=new Cc(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new vh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(xh,sp(e)),n.buffers.color.setClear(xh.r,xh.g,xh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Td(new Sf(1,1,1),new dp({name:`BackgroundCubeMaterial`,uniforms:rp(bh.backgroundCube.uniforms),vertexShader:bh.backgroundCube.vertexShader,fragmentShader:bh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ch),l.material.toneMapped=wo.getTransfer(i.colorSpace)!==_a,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Td(new tp(2,2),new dp({name:`BackgroundMaterial`,uniforms:rp(bh.background.uniforms),vertexShader:bh.background.vertexShader,fragmentShader:bh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=wo.getTransfer(i.colorSpace)!==_a,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Th(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function Eh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function eg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function tg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Eu,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ng=256,rg=3,ig=20,ag=256,og=16,sg=3,cg=new V,lg=new Cc,ug=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=cg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(lg));let h=new bm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ng,mo(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ng:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dh(e,!1,!1),n=Math.log2(e)-rg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dg(),this._integrationMaterial=fg());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/og);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-sg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ag*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pg());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function dg(){return fh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ag}u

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
	`)}function fg(){return fh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:og}},`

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
	`)}function pg(){return fh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ig}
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
	`)}function mg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new lh(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ug(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new ug(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function hg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&no(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?su:ou)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function _g(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function vg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function yg(e,t,n){let r=new WeakMap,i=new cs;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ds(h,p,m,u);g.type=sr,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new B(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function bg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var xg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Sg(e,t,n,r,i,a){let o=new us(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Su;u.setAttribute(`position`,new cu([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new cu([0,2,0,0,2,0],2));let d=new fp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Td(u,d),p=new gm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new us(t,n,{type:cr,depthBuffer:!1,stencilBuffer:!1}),c=new us(t,n,{type:cr,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new yf(t,n),a===!0&&(l.format=vr,l.type=dr)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},wo.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=xg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Cg=new ss,wg=new yf(1,1),Tg=new bf(1),Eg=new ds,e_=new fs,t_=new vf,n_=[],r_=[],i_=new Float32Array(16),a_=new Float32Array(9),o_=new Float32Array(4);function s_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=n_[i];if(a===void 0&&(a=new Float32Array(i),n_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function c_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function l_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function u_(e,t){let n=r_[t];n===void 0&&(n=new Int32Array(t),r_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function d_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c_(n,t))return;e.uniform2fv(this.addr,t),l_(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(c_(n,t))return;e.uniform3fv(this.addr,t),l_(n,t)}}function m_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c_(n,t))return;e.uniform4fv(this.addr,t),l_(n,t)}}function h_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),l_(n,t)}else{if(c_(n,r))return;o_.set(r),e.uniformMatrix2fv(this.addr,!1,o_),l_(n,r)}}function g_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),l_(n,t)}else{if(c_(n,r))return;a_.set(r),e.uniformMatrix3fv(this.addr,!1,a_),l_(n,r)}}function __(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),l_(n,t)}else{if(c_(n,r))return;i_.set(r),e.uniformMatrix4fv(this.addr,!1,i_),l_(n,r)}}function v_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c_(n,t))return;e.uniform2iv(this.addr,t),l_(n,t)}}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c_(n,t))return;e.uniform3iv(this.addr,t),l_(n,t)}}function x_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c_(n,t))return;e.uniform4iv(this.addr,t),l_(n,t)}}function S_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c_(n,t))return;e.uniform2uiv(this.addr,t),l_(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c_(n,t))return;e.uniform3uiv(this.addr,t),l_(n,t)}}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c_(n,t))return;e.uniform4uiv(this.addr,t),l_(n,t)}}function E_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function e1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?E_(wg):Cg,n.setTexture2D(t||a,i)}function t1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||e_,i)}function n1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?E_(Tg):t_,n.setTextureCube(t||a,i)}function r1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Eg,i)}function i1(e){switch(e){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return h_;case 35675:return g_;case 35676:return __;case 5124:case 35670:return v_;case 35667:case 35671:return y_;case 35668:case 35672:return b_;case 35669:case 35673:return x_;case 5125:return S_;case 36294:return C_;case 36295:return w_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return r1}}function a1(e,t){e.uniform1fv(this.addr,t)}function o1(e,t){let n=s_(t,this.size,2);e.uniform2fv(this.addr,n)}function s1(e,t){let n=s_(t,this.size,3);e.uniform3fv(this.addr,n)}function c1(e,t){let n=s_(t,this.size,4);e.uniform4fv(this.addr,n)}function l1(e,t){let n=s_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function u1(e,t){let n=s_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function d1(e,t){let n=s_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function f1(e,t){e.uniform1iv(this.addr,t)}function p1(e,t){e.uniform2iv(this.addr,t)}function m1(e,t){e.uniform3iv(this.addr,t)}function h1(e,t){e.uniform4iv(this.addr,t)}function g1(e,t){e.uniform1uiv(this.addr,t)}function _1(e,t){e.uniform2uiv(this.addr,t)}function v1(e,t){e.uniform3uiv(this.addr,t)}function y1(e,t){e.uniform4uiv(this.addr,t)}function b1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i),o;c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?E_(wg):Cg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function x1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i);c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||e_,a[e])}function S1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i),o;c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?E_(Tg):t_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function C1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i);c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Eg,a[e])}function w1(e){switch(e){case 5126:return a1;case 35664:return o1;case 35665:return s1;case 35666:return c1;case 35674:return l1;case 35675:return u1;case 35676:return d1;case 5124:case 35670:return f1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return h1;case 5125:return g1;case 36294:return _1;case 36295:return v1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return C1}}var T1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=i1(t.type)}},E1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=w1(t.type)}},e0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},t0=/(\w+)(\])?(\[|\.)?/g;function n0(e,t){e.seq.push(t),e.map[t.id]=t}function r0(e,t,n){let r=e.name,i=r.length;for(t0.lastIndex=0;;){let a=t0.exec(r),o=t0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){n0(n,l===void 0?new T1(s,e,t):new E1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new e0(s),n0(n,e)),n=e}}}var i0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);r0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function a0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var o0=37297,s0=0;function c0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var l0=new H;function u0(e){wo._getMatrix(l0,wo.workingColorSpace,e);let t=`mat3( ${l0.elements.map(e=>e.toFixed(4))} )`;switch(wo.getTransfer(e)){case ga:return[t,`LinearTransferOETF`];case _a:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function d0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+c0(e.getShaderSource(t),r)}return i}var f0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},p0=new V;function m0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function h0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function g0(e){return e!==``}function _0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function v0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function b0(e){return e.replace(y0,x0)}function x0(e,t){let n=U[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return b0(n)}var S0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C0(e){return e.replace(S0,w0)}function w0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function T0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var E0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ev={302:`ENVMAP_MODE_REFRACTION`},tv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function nv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return E0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ev[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:tv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(g0).join(`
`),p=m0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(g0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(g0).join(`
`)).length>0&&(g+=`
`)):(h=[T0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(g0).join(`
`),g=[T0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:U.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=f0[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,U.colorspace_pars_fragment,function(e,t){let n=u0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(wo.getLuminanceCoefficients(p0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${p0.x.toFixed(4)}, ${p0.y.toFixed(4)}, ${p0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(g0).join(`
`)),o=b0(o),o=_0(o,n),o=v0(o,n),s=b0(s),s=_0(s,n),s=v0(s,n),o=C0(o),s=C0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=a0(i,i.VERTEX_SHADER,v),x=a0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=d0(i,b,`vertex`),n=d0(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new i0(i,m),w=h0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,o0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=s0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var rv=0,iv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new av(e),t.set(e,n)),n}},av=class{constructor(e){this.id=rv++,this.code=e,this.usedTimes=0}};function ov(e,t,n,r,i,a){let o=new ws,s=new iv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=bh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,N=ge&&!!i.diffuseRoughnessMap,Ee=ye&&!!i.iridescenceMap,et=ye&&!!i.iridescenceThicknessMap,tt=be&&!!i.sheenColorMap,P=be&&!!i.sheenRoughnessMap,F=!!i.specularMap,I=!!i.specularColorMap,L=!!i.specularIntensityMap,nt=xe&&!!i.transmissionMap,rt=xe&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:wo.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ut.length-1:null,envMapSize:ae?ut[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:N,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:be,sheenColorMap:tt,sheenRoughnessMap:P,specularMap:F,specularColorMap:I,specularIntensityMap:L,transmission:xe,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:N&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:P&&p(i.sheenRoughnessMap.channel),specularMapUv:F&&p(i.specularMap.channel),specularColorMapUv:I&&p(i.specularColorMap.channel),specularIntensityMapUv:L&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&wo.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&wo.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=bh[t];n=cp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new nv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function sv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function cv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function uv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||cv),r.length>1&&r.sort(t||lv),i.length>1&&i.sort(t||lv)}}}function dv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new uv,e.set(t,[i])):n>=r.length?(i=new uv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function fv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new Cc};break;case`SpotLight`:n={position:new V,direction:new V,color:new Cc,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new Cc,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new Cc,groundColor:new Cc};break;case`RectAreaLight`:n={color:new Cc,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function pv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var mv=0;function hv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function gv(e){let t=new fv,n=pv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new ps,o=new ps;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(hv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=mv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function _v(e){let t=new gv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function vv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _v(e),t.set(n,[a])):r>=i.length?(a=new _v(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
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
}`,xv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Sv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Cv=new ps,wv=new V,Tv=new V;function Ev(e,t,n){let r=new hf,i=new B,a=new B,o=new cs,s=new pp,c=new mp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new dp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:yv,fragmentShader:bv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Su;m.setAttribute(`position`,new au(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Td(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new us(i.x,i.y,{format:xr,type:cr,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new yf(i.x,i.y,sr),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=_r,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Sn,d.map.depthTexture.magFilter=Sn}else l.isPointLight?(d.map=new lh(i.x),d.map.depthTexture=new bf(i.x,or)):(d.map=new us(i.x,i.y),d.map.depthTexture=new yf(i.x,i.y,or)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=_r,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Tn,d.map.depthTexture.magFilter=Tn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Sn,d.map.depthTexture.magFilter=Sn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),wv.setFromMatrixPosition(l.matrixWorld),e.position.copy(wv),Tv.copy(e.position),Tv.add(xv[t]),e.up.copy(Sv[t]),e.lookAt(Tv),e.updateMatrixWorld(),n.makeTranslation(-wv.x,-wv.y,-wv.z),Cv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Cv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new us(i.x,i.y,{format:xr,type:cr}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ey(e,t){let n=new function(){let t=!1,n=new cs,r=null,i=new cs(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=io[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Cc(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new cs().fromArray(ne),ae=new cs().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Cc(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ty(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):wa(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ga:wo.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[yn]:e.REPEAT,[bn]:e.CLAMP_TO_EDGE,[xn]:e.MIRRORED_REPEAT},oe={[Sn]:e.NEAREST,[Cn]:e.NEAREST_MIPMAP_NEAREST,[wn]:e.NEAREST_MIPMAP_LINEAR,[Tn]:e.LINEAR,[En]:e.LINEAR_MIPMAP_NEAREST,[er]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&no(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Sn,s=s!==1003&&s!==1006&&a.mipmaps.length>0?Cn:Sn),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=wo.getPrimaries(wo.workingColorSpace),r=o.colorSpace===``?null:wo.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=xe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===vr,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&de(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=ah(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=ah(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Se(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=wo.getPrimaries(wo.workingColorSpace),r=o.colorSpace===``?null:wo.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ce(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===vr,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(wo.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&be(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function ny(e,t){return{convert:function(n,r=``){let i,a=wo.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iy=`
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

}`,ay=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dp({vertexShader:ry,fragmentShader:iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Td(new tp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oy=class extends ao{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ay,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=null,T=new hm;T.viewport=new cs;let E=new hm;E.viewport=new cs;let D=[T,E],O=new xm,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new vc,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new vc,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new vc,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?vr:_r,a=_.stencil?dr:or);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new us(d.textureWidth,d.textureHeight,{format:gr,type:tr,depthTexture:new yf(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new us(f.framebufferWidth,f.framebufferHeight,{format:gr,type:tr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=co*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new sh;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new hm,o.layers.enable(n),o.viewport=new cs,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new xf,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},sy=new ps,cy=new H;cy.set(-1,0,0,0,1,0,0,0,1);function ly(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(sy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(cy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,sp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function uy(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var dy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fy=null;function py(){return fy===null&&(fy=new tf(dy,16,16,xr,cr),fy.name=`DFG_LUT`,fy.minFilter=Tn,fy.magFilter=Tn,fy.wrapS=bn,fy.wrapT=bn,fy.generateMipmaps=!1,fy.needsUpdate=!0),fy}var my=class{constructor(e={}){let{canvas:t=Ta(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=tr}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Cr,Sr,br]),g=new Set([tr,or,ir,dr,lr,ur]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ma;let j=0,ee=0,M=null,te=-1,ne=null,re=new cs,ie=new cs,ae=null,oe=new Cc(0),se=0,ce=t.width,le=t.height,ue=1,de=null,fe=null,pe=new cs(0,0,ce,le),me=new cs(0,0,ce,le),he=!1,ge=new hf,_e=new _f,ve=!1,ye=!1,be=new ps,xe=new V,Se=new cs,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Te(){return M===null?ue:1}let N=n;function Ee(e,n){return t.getContext(e,n)}let et,tt,P,F,I,L,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,xt,!1),t.addEventListener(`webglcontextrestored`,St,!1),t.addEventListener(`webglcontextcreationerror`,Ct,!1),N===null){let t=`webgl2`;if((N=Ee(t,e))===null)throw Ee(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}yt()}catch(e){throw t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),z(`WebGLRenderer: `+e.message),e}function yt(){et=new hg(N),et.init(),gt=new ny(N,et),tt=new eg(N,et,e,gt),P=new ey(N,et),tt.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),O=N.createFramebuffer(),k=N.createFramebuffer(),A=N.createFramebuffer(),F=new vg(N),I=new sv,L=new ty(N,et,P,I,tt,gt,F),nt=new mg(T),rt=new ch(N),_t=new Th(N,rt),it=new gg(N,rt,F,_t),at=new bg(N,it,rt,_t,F),pt=new yg(N,tt,L),ut=new tg(I),ot=new ov(T,nt,et,tt,_t,ut),st=new ly(T,I),ct=new dv,lt=new vv(et),ft=new wh(T,nt,P,at,p,s),dt=new Ev(T,at,tt),vt=new uy(N,F,tt,P),mt=new Eh(N,et,F),ht=new _g(N,et,F),F.programs=ot.programs,T.capabilities=tt,T.extensions=et,T.properties=I,T.renderLists=ct,T.shadowMap=dt,T.state=P,T.info=F}m!==1009&&(w=new Sg(m,t.width,t.height,o,r,i));let bt=new oy(T,N);this.xr=bt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=et.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=et.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&e!==ue&&(ue=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){bt.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*ue,le*ue).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),P.viewport(re.copy(pe).multiplyScalar(Te()).round())},this.getScissor=function(e){return e.copy(me)},this.setScissor=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),P.scissor(ie.copy(me).multiplyScalar(Te()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){P.setScissorTest(he=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ft.getClearColor(),r=ft.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,N.clearBufferuiv(N.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,N.clearBufferiv(N.COLOR,0,v))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),w!==null&&w.dispose(),ft.dispose(),ct.dispose(),lt.dispose(),L.dispose(),I.dispose(),nt.dispose(),at.dispose(),it.dispose(),_t.dispose(),vt.dispose(),ot.dispose(),bt.dispose(),bt.removeEventListener(`sessionstart`,en),bt.removeEventListener(`sessionend`,tn),nn.stop()};function xt(e){e.preventDefault(),eo(`WebGLRenderer: Context Lost.`),E=!0}function St(){eo(`WebGLRenderer: Context Restored.`),E=!1;let e=F.autoReset,t=dt.enabled,n=dt.autoUpdate,r=dt.needsUpdate,i=dt.type;yt(),F.autoReset=e,dt.enabled=t,dt.autoUpdate=n,dt.needsUpdate=r,dt.type=i}function Ct(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function wt(e){let t=e.target;t.removeEventListener(`dispose`,wt),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){ot.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ot.releaseShaderCache(e)})(e),I.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=mn(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=it.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;_t.setup(i,r,s,n,c);let h,g=mt;if(c!==null&&(h=rt.get(c),(g=ht).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*Te()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*Te()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(et.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?rt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Tt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ve===!0&&ut.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,un(e,t,r),e.side=0,e.needsUpdate=!0,un(e,t,r),e.side=2):un(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=lt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ye=this.localClippingEnabled,(ve=ut.init(this.clippingPlanes,ye))===!0&&ut.setGlobalState(this.clippingPlanes,t),D!==null&&dt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Tt(o,n,t,e),r.add(o)}else Tt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}et.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Et=null;function en(){nn.stop()}function tn(){nn.start()}let nn=new sh;nn.setAnimationLoop(function(e){Et&&Et(e)}),typeof self<`u`&&nn.setContext(self),this.setAnimationLoop=function(e){Et=e,bt.setAnimationLoop(e),e===null?nn.stop():nn.start()},bt.addEventListener(`sessionstart`,en),bt.addEventListener(`sessionend`,tn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=bt.enabled===!0&&bt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(t),t=bt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=lt.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),be.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?_e.setFromArrayCamera(t):ge.setFromProjectionMatrix(be,xa,t.reversedDepth),ye=this.localClippingEnabled,ve=ut.init(this.clippingPlanes,ye),b=ct.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&rn(e,t,-1/0,T.sortObjects)}rn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,fe),(we=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1)&&ft.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ve===!0&&ut.beginShadows();let i=x.state.shadowsArray;if(dt.render(i,e,t),ve===!0&&ut.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)on(n,r,e,i[t]);we&&ft.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];an(b,e,n,n.viewport)}}else r.length>0&&on(n,r,e,t),we&&ft.render(e),an(b,e,t)}M!==null&&ee===0&&(L.updateMultisampleRenderTarget(M),L.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),_t.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),ve===!0&&ut.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function rn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(be);let i=at.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Se.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=at.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Se.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(be)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Se.z,s,t)}}else a.visible&&b.push(e,i,a,n,Se.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rn(i[e],t,n,r)}function an(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ve===!0&&ut.setGlobalState(T.clippingPlanes,n),r&&P.viewport(re.copy(r)),i.length>0&&sn(i,t,n),a.length>0&&sn(a,t,n),o.length>0&&sn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function on(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=et.has(`EXT_color_buffer_half_float`)||et.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new us(1,1,{generateMipmaps:!0,type:e?cr:tr,minFilter:er,samples:Math.max(4,tt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wo.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),we&&ft.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ve===!0&&ut.setGlobalState(T.clippingPlanes,r),sn(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),et.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&cn(o,t,n,s,l,c)}}function cn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ln(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function un(e,t,n){t.isScene!==!0&&(t=Ce);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ot.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ot.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=nt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,wt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return pn(e,s),d}else s.uniforms=ot.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ot.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ut.uniform),pn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ln(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function dn(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=un(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function fn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=i0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function pn(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function mn(e,t,n,r,i){t.isScene!==!0&&(t=Ce),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:wo.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=nt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(ve===!0&&(ye===!0||e!==ne)){let t=e===ne&&r.id===te;ut.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ut.numPlanes||v.numIntersection!==ut.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ln(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?dn(r,t,i,s,h):un(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(P.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(N,`projectionMatrix`,e.projectionMatrix),A.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(N,xe.setFromMatrixPosition(e.matrixWorld)),tt.logarithmicDepthBuffer&&A.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(N,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(N,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(N,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(N,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(N,i,`bindMatrix`),A.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(N,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(N,i,`batchingTexture`),A.setValue(N,`batchingTexture`,i._matricesTexture,L),A.setOptional(N,i,`batchingIdTexture`),A.setValue(N,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(N,`batchingColorTexture`,i._colorsTexture,L));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&pt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=py()),O){if(A.setValue(N,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&hn(j,k),a&&r.fog===!0&&st.refreshFogUniforms(j,a),st.refreshMaterialUniforms(j,r,ue,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}i0.upload(N,fn(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(i0.upload(N,fn(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(N,`center`,i.center),A.setValue(N,`modelViewMatrix`,i.modelViewMatrix),A.setValue(N,`normalMatrix`,i.normalMatrix),A.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];vt.update(n,w),vt.bind(n,w)}}return w}function hn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,P.viewport(re),P.scissor(ie),P.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(pe).multiplyScalar(ue).round(),ie.copy(me).multiplyScalar(ue).round(),ae=he;if(n!==0&&(r=O),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(re),P.scissor(ie),P.setScissorTest(ae),i){let r=I.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}te=-1};function gn(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=tt.textureFormatReadable(e.format),t.__typeReadable=tt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=gn(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,gt.convert(c),gt.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=gn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,gt.convert(u),gt.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ro(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gt.convert(t.format),_=gt.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,k),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,P.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wo._getDrawingBufferColorSpace(e),t.unpackColorSpace=wo._getUnpackColorSpace()}};function hy(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Su;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=gy(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=gy(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function gy(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?sr:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new au(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var _y=new tf(new Uint8Array([0,0,0,255]),1,1,gr),vy={uTime:{value:0},uMap:{value:new B(1,1)},uDark:{value:0},uEye:{value:new V},uLight:{value:_y},uGas:{value:_y},uKind:{value:_y},uFlow:{value:_y}},yy=`
uniform float uTime; uniform vec2 uMap; uniform float uDark; uniform vec3 uEye;
uniform sampler2D uLight;
float hash1(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 hash2(vec2 p) { return vec2(hash1(p), hash1(p + 17.7)); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash1(i), hash1(i + vec2(1, 0)), f.x), mix(hash1(i + vec2(0, 1)), hash1(i + vec2(1, 1)), f.x), f.y); }
vec3 mineLight(vec2 c) { vec3 l = texture2D(uLight, (c + 0.5) / uMap).rgb; return l * l * 2.6; }
`,by=`
vec3 lit(vec3 base, vec3 p, vec3 n, float glow) {
  vec3 l = mineLight(p.xz + n.xz * 0.3);
  float up = 0.62 + 0.38 * n.y, side = max(dot(n, normalize(vec3(-0.5, 0.75, 0.55))), 0.0);
  vec3 amb = mix(vec3(0.62, 0.61, 0.70), vec3(0.07, 0.07, 0.10), uDark);
  return base * (amb * (0.48 + 0.72 * side) + l * (0.25 * up + 0.42 * side)) + base * glow;
}`,xy=class{list=[];m=new ps;q=new vo;c=new Cc;part=0;paint=0;glow=0;on(e,t=0,n=0){return this.part=e,this.paint=t,this.glow=n,this}add(e,t,n=0,r=0,i=0,a=1,o=a,s=a,c=0,l=0,u=0,d=0){let f=e.index?e.toNonIndexed():e.clone();for(let e of Object.keys(f.attributes))e!==`position`&&f.deleteAttribute(e);let p=f.attributes.position;if(d)for(let e=0;e<p.count;e++){let t=t=>{let n=Math.sin(Math.round(p.getX(e)*50)*12.9+Math.round(p.getY(e)*50)*78.2+Math.round(p.getZ(e)*50)*37.7+t*9.1)*43758.5;return(n-Math.floor(n)-.5)*d};p.setXYZ(e,p.getX(e)+t(1),p.getY(e)+t(2),p.getZ(e)+t(3))}this.q.setFromEuler(new Cs(c,l,u)),this.m.compose(new V(n,r,i),this.q,new V(a,o,s)),f.applyMatrix4(this.m),f.computeVertexNormals(),this.c.set(t);let m=p.count,h=new Float32Array(m*3),g=new Float32Array(m*3);for(let e=0;e<m;e++){let n=Math.floor(e/3),r=Math.sin((n+1)*91.7+t)*43758.5,i=.93+(r-Math.floor(r))*.14;h[e*3]=this.c.r*i,h[e*3+1]=this.c.g*i,h[e*3+2]=this.c.b*i,g[e*3]=this.part,g[e*3+1]=this.paint,g[e*3+2]=this.glow}return f.setAttribute(`color`,new au(h,3)),f.setAttribute(`aKit`,new au(g,3)),this.list.push(f),this}box(e,t,n,r,i,a,o,s=0,c=0,l=0,u=0){return this.add(Sy,e,t,n,r,i,a,o,s,c,l,u)}build(){let e=hy(this.list,!1);return e.computeBoundingSphere(),e}},Sy=new Sf(1,1,1),G=(e,t,n=8)=>new Cf(e,t,1,n),Cy=(e=8)=>new wf(1,1,e),K=(e=1)=>new Ef(1,e),wy=(e=.2,t=5,n=10)=>new np(1,e,t,n),Ty=()=>new dp({uniforms:vy,vertexShader:`attribute vec3 color; attribute vec3 aKit; varying vec3 vC; varying vec3 vP; varying vec3 vN; varying float vG;
    void main() { vC = color; vG = aKit.z; mat4 m = modelMatrix * instanceMatrix; vec4 p = m * vec4(position, 1.0); vP = p.xyz; vN = normalize(mat3(m) * normal); gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`${yy}${by} varying vec3 vC; varying vec3 vP; varying vec3 vN; varying float vG;
    void main() { float f = 0.85 + 0.15 * sin(uTime * 9.0 + vP.x * 3.0) * sin(uTime * 5.3 + vP.z * 2.0); gl_FragColor = vec4(lit(vC, vP, normalize(vN), vG * f), 1.0); }`}),Ey=()=>new dp({uniforms:vy,side:1,vertexShader:`attribute vec3 color; attribute vec3 aKit; void main() { mat4 m = modelMatrix * instanceMatrix; vec3 n = normalize(mat3(m) * normal); vec4 p = m * vec4(position, 1.0); p.xyz += n * 0.035 - vec3(0.0, 0.02, 0.0); gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`void main() { gl_FragColor = vec4(0.016, 0.010, 0.012, 1.0); }`}),e2=(e,t,n)=>Math.max(t,Math.min(n,e)),t2=e=>{let t=Math.sin(e*127.1+11.7)*43758.5453;return t-Math.floor(t)},n2=`${yy}
attribute vec3 color; attribute vec3 aKit; attribute vec4 iAt; attribute vec4 iPose; attribute vec4 iMisc; attribute vec3 iA; attribute vec3 iB;
uniform vec3 uPivot[7]; uniform float uHip;
varying vec3 vC; varying vec3 vP; varying vec3 vN; varying float vG; varying float vHurt; varying float vGhost;
vec3 rx(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z); }
vec3 rz(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z); }
vec3 ry(vec3 p, float a) { float s = sin(a), c = cos(a); return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z); }
void main() {
  int part = int(aKit.x + 0.5);
  vec3 p = position, n = normal, piv = uPivot[part];
  float a = part == 2 ? iPose.x : part == 3 ? iPose.y : part == 4 ? iPose.z : part == 5 ? -iPose.z : part == 1 ? iMisc.y * 0.4 : 0.0;
  if (part == 6) { float f = p.x > 0.0 ? iPose.x : -iPose.x; p = rz(p - piv, f) + piv; n = rz(n, f); }
  p = rx(p - piv, a) + piv; n = rx(n, a);
  if (part < 4 || part == 6) { vec3 h = vec3(0.0, uHip, 0.0); p = rx(p - h, iPose.w) + h; n = rx(n, iPose.w); }
  p = rz(p, iMisc.y); n = rz(n, iMisc.y);
  if (iMisc.w > 1.5) { p = rx(p, -1.45); n = rx(n, -1.45); }
  // People are drawn as if seen more from the front than the floor is, like in old tile games.
  p = ry(p * iMisc.x, iAt.w) * vec3(1.0, 1.14, 0.6); n = ry(n, iAt.w);
  p += iAt.xyz;
  vP = p; vN = n; vG = aKit.z; vHurt = iMisc.z; vGhost = iMisc.w > 0.5 && iMisc.w < 1.5 ? 1.0 : 0.0;
  vC = aKit.y > 1.5 ? color * iB : aKit.y > 0.5 ? color * iA : color;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,r2=`${yy}${by}
varying vec3 vC; varying vec3 vP; varying vec3 vN; varying float vG; varying float vHurt; varying float vGhost;
void main() {
  vec3 n = normalize(vN);
  vec3 c = lit(vC, vP, n, vG);
  // A thin bright edge, so small people stand out against dark floors.
  float rim = pow(1.0 - max(dot(n, normalize(vec3(0.0, 1.0, 0.8))), 0.0), 3.0);
  c += (vec3(0.16, 0.15, 0.2) * (1.0 - uDark * 0.7) + mineLight(vP.xz) * 0.25) * rim;
  c = mix(c, vec3(1.5, 0.35, 0.2), vHurt * 0.7);
  if (vGhost > 0.5) c = vec3(0.55, 0.8, 1.0) * (0.35 + rim * 1.6 + 0.3 * n.y);
  gl_FragColor = vec4(c, 1.0);
}`,i2=n2.replace(`gl_Position =`,`if (vGhost > 0.5) p = vec3(0.0, -999.0, 0.0); p += normalize(n + normalize(position - piv + vec3(0.0, 0.001, 0.0)) * 0.6) * 0.036 * iMisc.x - vec3(0.0, 0.02, 0.0); gl_Position =`),a2=class{mesh;n=0;g;at;pose;misc;a;b;max;constructor(e,t,n,r){this.max=t;let i=this.g=new _m;for(let t of Object.keys(e.attributes))i.setAttribute(t,e.attributes[t]);i.index=e.index;let a=(e,n)=>{let r=new nf(new Float32Array(t*n),n);return r.setUsage(ba),i.setAttribute(e,r),r};for(this.at=a(`iAt`,4),this.pose=a(`iPose`,4),this.misc=a(`iMisc`,4),this.a=a(`iA`,3),this.b=a(`iB`,3);n.length<7;)n.push([0,0,0]);this.mesh=new Td(i,new dp({uniforms:{...vy,uPivot:{value:n.map(e=>new V(...e))},uHip:{value:r}},vertexShader:n2,fragmentShader:r2})),this.mesh.frustumCulled=!1;let o=new Td(i,new dp({uniforms:{...vy,uPivot:{value:n.map(e=>new V(...e))},uHip:{value:r}},vertexShader:i2,fragmentShader:`varying vec3 vC; void main() { gl_FragColor = vec4(0.016 + vC.r * 0.0, 0.010, 0.012, 1.0); }`,side:1}));o.frustumCulled=!1,this.mesh.add(o)}put(e,t,n,r,i,a,o,s,c,l,u,d,f,p){let m=this.n;m>=this.max||(this.n++,this.at.setXYZW(m,e,t,n,r),this.pose.setXYZW(m,i,a,o,s),this.misc.setXYZW(m,c,l,u,d),this.a.setXYZ(m,f.r,f.g,f.b),this.b.setXYZ(m,p.r,p.g,p.b))}done(){this.g.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of[this.at,this.pose,this.misc,this.a,this.b])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0;this.n=0}},o2=0xffffff,s2=0x9aa6b8,c2=2762032,l2=0xe9ad84,u2=8015146;function d2(e){let t=new xy;t.on(0,1).add(K(1),o2,0,.33,0,.215,.2,.185).add(G(.19,.225,8),o2,0,.22,0,1,.16,.86),t.on(0).add(wy(.16,4,10),4861726,0,.25,0,.215,.19,.2,Math.PI/2).box(0xe8b93c,0,.25,.2,.075,.07,.03),t.on(1).add(K(1),l2,0,.56,.01,.165,.15,.15).add(K(0),0xd98a66,0,.545,.165,.048,.043,.05).add(K(0),1840152,.062,.59,.145,.022,.028,.016).add(K(0),1840152,-.062,.59,.145,.022,.028,.016),t.on(1,2).add(Cy(7),o2,0,.37,.105,.185,.36,.115,Math.PI,0,0,.03).add(K(0),o2,0,.5,.115,.17,.085,.085).add(K(0),o2,.075,.525,.155,.075,.032,.035,0,0,-.35).add(K(0),o2,-.075,.525,.155,.075,.032,.035,0,0,.35).add(K(0),o2,0,.55,-.06,.17,.13,.12),e?(t.on(1).add(K(1),s2,0,.655,-.005,.185,.13,.18).add(wy(.16,4,12),0xd8a93a,0,.625,0,.187,.182,.2,Math.PI/2).add(Cy(6),0xf2ead8,.2,.74,0,.042,.19,.042,0,0,-.5).add(Cy(6),0xf2ead8,-.2,.74,0,.042,.19,.042,0,0,.5).box(s2,0,.61,.17,.035,.09,.02),t.on(0).add(K(0),s2,.215,.43,0,.09,.075,.1).add(K(0),s2,-.215,.43,0,.09,.075,.1),t.on(2,1).add(G(.055,.05,6),o2,.235,.32,0,1,.2,1),t.on(2).add(G(.2,.2,10),8015146,.29,.24,.08,1,.035,1,0,0,Math.PI/2).add(wy(.12,4,12),s2,.295,.24,.08,.2,.2,.2,0,Math.PI/2).add(K(0),0xd8a93a,.315,.24,.08,.05),t.on(3,1).add(G(.055,.05,6),o2,-.235,.32,0,1,.2,1),t.on(3).add(K(0),l2,-.235,.2,0,.058).add(G(.02,.02,5),u2,-.235,.2,.16,1,.5,1,Math.PI/2).box(0xd5dee8,-.235,.27,.36,.03,.2,.13,0,0,0,.12).box(0xd5dee8,-.235,.15,.36,.03,.12,.09,0,0,0,.12)):(t.on(1).add(K(1),9407104,0,.655,-.005,.18,.115,.175).add(G(.2,.21,10),8091246,0,.625,0,1,.028,1),t.on(1,0,2.4).add(K(0),0xffe09a,0,.69,.165,.045,.045,.035),t.on(2,1).add(G(.055,.048,6),o2,.225,.32,0,1,.2,1),t.on(2).add(K(0),l2,.225,.205,0,.056),t.on(3,1).add(G(.055,.048,6),o2,-.225,.32,0,1,.2,1),t.on(3).add(K(0),l2,-.225,.205,0,.056).add(G(.02,.02,5),u2,-.225,.2,.17,1,.46,1,Math.PI/2).add(Cy(4),s2,-.225,.33,.37,.034,.22,.034).add(Cy(4),s2,-.225,.09,.37,.034,.18,.034,Math.PI));for(let e of[1,-1])t.on(e>0?4:5).add(G(.07,.065,6),4930122,.095*e,.1,0,1,.13,1).add(K(0),3810328,.095*e,.045,.03,.08,.05,.115);return t.build()}function f2(e){let t=new xy,n=e?6262586:7778371,r=e?5978662:9062956;t.on(0).add(K(1),n,0,.32,0,.15,.17,.13).add(G(.12,.19,7),r,0,.23,0,1,.16,.85),t.on(1).add(K(1),n,0,.56,.03,.17,.145,.155).add(Cy(5),n,.25,.6,-.01,.055,.28,.03,0,0,-1.2).add(Cy(5),n,-.25,.6,-.01,.055,.28,.03,0,0,1.2).add(Cy(5),6264372,0,.55,.22,.035,.14,.035,1.5).box(0xf5efd8,.05,.475,.16,.022,.045,.02).box(0xf5efd8,-.05,.475,.16,.022,.045,.02),t.on(1,0,1.6).add(K(0),0xffd23a,.07,.6,.15,.034,.03,.02).add(K(0),0xffd23a,-.07,.6,.15,.034,.03,.02),e&&t.on(1).add(K(1),7172732,0,.67,0,.18,.1,.17).add(wy(.16,4,10),0xc4622d,0,.64,.03,.18,.17,.2,Math.PI/2),t.on(2).add(G(.04,.035,5),n,.17,.32,0,1,.24,1).add(K(0),n,.17,.19,0,.045),t.on(3).add(G(.04,.035,5),n,-.17,.32,0,1,.24,1).add(K(0),n,-.17,.19,0,.045),e?t.add(G(.05,.05,6),4935512,-.13,.19,.16,1,.3,1,Math.PI/2).add(Cy(7),0xb9c2cf,-.13,.19,.46,.13,.36,.13,Math.PI/2,0,0,.05):t.add(G(.02,.02,5),u2,-.17,.19,.12,1,.42,1,Math.PI/2).box(0xaab2ba,-.17,.2,.36,.05,.12,.09,.5,0,0,.2);for(let e of[1,-1])t.on(e>0?4:5).add(G(.045,.04,5),n,.075*e,.1,0,1,.16,1).add(K(0),n,.075*e,.035,.04,.05,.035,.09);return t.build()}function p2(){let e=new xy,t=3878725;e.on(0).add(K(1),t,0,.25,-.17,.2,.18,.23).add(K(0),0xb8443a,0,.4,-.2,.07,.045,.11).add(K(1),5522271,0,.22,.12,.13,.11,.13),e.on(1,0,2).add(K(0),0xff4a3a,.045,.27,.225,.025).add(K(0),0xff4a3a,-.045,.27,.225,.025).add(K(0),0xff4a3a,.09,.25,.2,.016).add(K(0),0xff4a3a,-.09,.25,.2,.016);for(let n=0;n<8;n++){let r=n%2?1:-1,i=Math.floor(n/2),a=-.75+i*.5;e.on((i+n%2)%2?4:5).box(t,r*.24,.31,.08+a*.19,.28,.035,.035,0,-r*a,r*.55).box(t,r*.42,.18,.08+a*.34,.035,.36,.035,0,0,r*.28)}return e.build()}function m2(){let e=new xy,t=0xe6e0cc;e.on(0).add(G(.03,.03,5),t,0,.36,0,1,.26,1);for(let n=0;n<3;n++)e.add(wy(.16,4,8),t,0,.31+n*.065,.01,.12-n*.008,.085,.13,Math.PI/2);e.add(K(0),t,0,.22,0,.1,.05,.07),e.on(1).add(K(1),t,0,.62,0,.14,.135,.14).box(t,0,.515,.055,.13,.05,.1).add(K(0),c2,.055,.63,.12,.036,.042,.03).add(K(0),c2,-.055,.63,.12,.036,.042,.03),e.on(1,0,2.2).add(K(0),9071615,.055,.63,.142,.016).add(K(0),9071615,-.055,.63,.142,.016),e.on(1).add(K(1),6969914,0,.7,-.01,.15,.08,.15),e.on(2).add(G(.024,.024,5),t,.15,.34,0,1,.24,1),e.on(3).add(G(.024,.024,5),t,-.15,.34,0,1,.24,1).box(9277334,-.15,.21,.24,.02,.05,.48).box(6969914,-.15,.21,.03,.12,.04,.03);for(let n of[1,-1])e.on(n>0?4:5).add(G(.026,.024,5),t,.065*n,.11,0,1,.2,1).box(t,.065*n,.018,.035,.05,.03,.11);return e.build()}function h2(){let e=new xy,t=0xb02a24,n=8133154;e.on(0).add(K(1),t,0,.34,-.05,.22,.2,.34).add(K(1),0xe0a24a,0,.27,.05,.17,.15,.27);for(let t=0;t<5;t++)e.add(Cy(4),n,0,.55-Math.abs(t-1.5)*.025,.12-t*.12,.03,.11,.05);for(let n=0;n<6;n++)e.add(K(0),t,Math.sin(n*.55)*.07,.26-n*.028,-.4-n*.115,.13-n*.018,.11-n*.014,.12);e.add(Cy(4),n,Math.sin(3.3)*.07,.11,-1.12,.075,.17,.03,-1.5),e.on(1).add(K(0),t,0,.47,.3,.11,.13,.12).add(K(0),t,0,.58,.39,.1,.12,.11).add(K(1),t,0,.67,.52,.12,.1,.16).add(K(0),t,0,.645,.67,.085,.06,.11).box(0xf3ead0,.05,.59,.71,.018,.05,.018).box(0xf3ead0,-.05,.59,.71,.018,.05,.018).add(Cy(5),0xf3e2b8,.07,.78,.44,.026,.2,.026,-.8).add(Cy(5),0xf3e2b8,-.07,.78,.44,.026,.2,.026,-.8),e.on(1,0,2.6).add(K(0),0xffc23a,.085,.7,.57,.026).add(K(0),0xffc23a,-.085,.7,.57,.026);for(let r of[1,-1])e.on(6).box(n,r*.38,.55,0,.46,.03,.04,0,0,r*.25).box(t,r*.36,.52,-.16,.4,.012,.32,0,0,r*.25,.16).box(t,r*.64,.6,-.12,.22,.012,.22,0,r*.35,r*.15,.2),e.on(r>0?2:3).add(G(.05,.045,6),t,r*.16,.13,.16,1,.24,1).add(K(0),n,r*.16,.03,.2,.06,.035,.09),e.on(r>0?4:5).add(G(.075,.05,6),t,r*.18,.14,-.2,1,.26,1).add(K(0),n,r*.18,.03,-.16,.075,.035,.11);return e.build()}var g2=[0xb5442f,4157352,6130234,0xc98a2b,8211343,3967622,0xa85a7a,9071173],_2=[0xd9762b,9062946,0xe8c36a,4863020,0xb9b4ac,0xc4552a,0xf0e6d2],v2=[[0,.24,0],[0,.45,0],[.23,.42,0],[-.23,.42,0],[.09,.17,0],[-.09,.17,0],[0,.4,0]],y2=class e{group=new gc;herd={miner:new a2(d2(!1),260,v2.map(e=>[...e]),.2),guard:new a2(d2(!0),90,v2.map(e=>[...e]),.2),goblin:new a2(f2(!1),120,v2.map(e=>[...e]),.2),sapper:new a2(f2(!0),12,v2.map(e=>[...e]),.2),spider:new a2(p2(),90,[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,.26,.05],[0,.26,.05]],.2),bones:new a2(m2(),60,v2.map(e=>[...e]),.2),dragon:new a2(h2(),2,[[0,.3,0],[0,.42,.25],[.16,.24,.16],[-.16,.24,.16],[.18,.24,-.2],[-.18,.24,-.2],[0,.5,0]],.3)};ghosts=[];a=new Cc;b=new Cc;white=new Cc(1,1,1);constructor(){for(let e of Object.values(this.herd))this.group.add(e.mesh)}clear(){this.ghosts=[]}ghost(e,t){this.ghosts.length<24&&this.ghosts.push({x:e,z:t,t:0,a:this.white.clone(),b:this.white.clone()})}static spot(e,t){let n=t2(e.id)-.5,r=t2(e.id+.5)-.5;return{x:e.px+(e.x-e.px)*t+n*.34,z:e.py+(e.y-e.py)*t+r*.3+.12}}depth(e,t){let n=e.cell(t),r=e.water[n];return r>.4?-Math.min(.55,.2+r*.35):0}update(e,t,n,r,i){let a=e.setup.dark,o=this.herd;for(let r of e.miners)this.miner(e,r,t,n,i);for(let r of e.guards)this.guard(e,r,t,n,i);for(let r of e.foes)(e.shows(e.cell(r))||!a&&(r.lead||r.kind===`sapper`))&&this.foe(r,t,n);for(let n of e.shots)if(n.kind===`dwarf`){let e=Math.min(1,(n.t+t*.05)/n.life);this.a.setHex(g2[n.id%g2.length]),this.b.setHex(_2[n.id%_2.length]),o.miner.put(n.x+(n.tx-n.x)*e,.6+Math.sin(e*Math.PI)*1.9,n.y+(n.ty-n.y)*e,Math.PI/2-Math.atan2(n.ty-n.y,n.tx-n.x),-2.7,-2.7,.5,e*9,1.4,0,0,0,this.a,this.b)}for(let e of this.ghosts){e.t+=r;let t=e.t/2.4;o.miner.put(e.x+Math.sin(e.t*3)*.12,.3+e.t*1.15,e.z,e.t*1.2,-2.2+Math.sin(e.t*6)*.3,-2.2-Math.sin(e.t*6)*.3,0,0,1.3*Math.min(1,e.t*5)*Math.min(1,(1-t)*4),Math.sin(e.t*3)*.15,0,1,e.a,e.b)}this.ghosts=this.ghosts.filter(e=>e.t<2.4);for(let e of Object.values(o))e.done()}miner(t,n,r,i,a){let o=e.spot(n,r),s=t2(n.id*1.7),c=i+s*9,l=.12,u=-.5,d=0,f=0,p=0,m=0,h=n.pace+s*6;if(n.act===`walk`)d=Math.sin(h)*.75,l=-d,u=-.5+d*.5,p=Math.abs(Math.cos(h))*.045,m=Math.sin(h)*.06,f=.08;else if(n.act===`run`)d=Math.sin(h)*1.05,l=-2.8+Math.sin(c*22)*.35,u=-2.8-Math.sin(c*22)*.35,p=Math.abs(Math.cos(h))*.09,f=.22,m=Math.sin(h)*.1;else if(n.act===`dig`){let e=(n.swing*2+s)%1,t=e<.55?e/.55:1-(e-.55)/.45,r=t*t*(3-2*t);u=.25-r*2.7,l=u*.7,f=.3-r*.42,p=r*.02}else n.act===`swim`?(l=-2.9+Math.sin(c*13)*.7,u=-2.9-Math.sin(c*13)*.7,m=Math.sin(c*6)*.25,d=Math.sin(c*12)*.6):n.act===`cheer`?(l=-2.7+Math.sin(c*16)*.4,u=-2.7-Math.sin(c*16)*.4,p=Math.abs(Math.sin(c*9))*.22):(p=Math.sin(c*2.4)*.008,m=Math.sin(c*.9)*.03);n.foul>0&&(m+=Math.sin(c*2.2)*.22);let g=this.depth(t,n);p+=g<0?g+Math.sin(c*4)*.05:0,this.a.setHex(g2[Math.floor(s*g2.length)]),this.b.setHex(_2[Math.floor(t2(n.id*3.1)*_2.length)]),n.habit===`greedy`&&this.a.setHex(0xe0ac2c);let _=(n.habit===`strong`?1.5:1.3)*(.96+t2(n.id+9)*.1);this.herd.miner.put(o.x,p,o.z,Math.PI/2-n.face,l,u,d,f,n.id===a?_*1.12:_,m,0,0,this.a,this.b)}guard(t,n,r,i,a){let o=e.spot(n,r),s=t2(n.id*1.7),c=i+s*9,l=n.pace+s*6,u=-.35,d=-.7,f=0,p=0,m=0;if(n.act===`run`||n.act===`walk`)f=Math.sin(l)*.85,u=-.5-f*.3,d=-.7+f*.5,m=Math.abs(Math.cos(l))*.05,p=.12;else if(n.act===`hit`){let e=Math.max(0,Math.min(1,n.gap/.7)),t=e>.75?(1-e)*4:e/.75;d=-.2-t*2.5,p=.25-t*.35}else m=Math.sin(c*2)*.006;let h=this.depth(t,n);m+=h,this.a.setHex([9318202,8007566,0xd8a020][n.level-1]),this.b.setHex(_2[Math.floor(t2(n.id*3.1)*_2.length)]),this.herd.guard.put(o.x,m,o.z,Math.PI/2-n.face,u,d,f,p,(1.36+n.level*.07)*(n.id===a?1.1:1),0,0,0,this.a,this.b)}foe(t,n,r){let i=e.spot(t,n),a=r+t2(t.id)*9,o=t.pace*(t.kind===`spider`?1.6:1)+t2(t.id)*6,s=t.act===`walk`,c=-.2,l=-.6,u=s?Math.sin(o)*.8:0,d=0,f=s?Math.abs(Math.cos(o))*.04:0,p=0,m=0;if(t.act===`hit`||t.act===`dig`){let e=t.act===`dig`?Math.sin(a*14)*.15:0,n=Math.max(0,Math.min(1,t.gap/.8));l=t.act===`dig`?-1+e:-.2-n*2.3,d=.2}else s&&(c=-u*.7,l=-.7+u*.5,d=.15);t.slow<1&&(m=Math.sin(a*3.4)*.3,d+=Math.sin(a*2.3)*.1),this.a.setRGB(1,1,1);let h=+(t.hurt>0);if(t.kind===`dragon`){let e=t.asleep;c=e?.15+Math.sin(a*1.1)*.05:t.act===`breathe`?-.75:Math.sin(a*3)*.28-.2,u=s?Math.sin(t.pace*.8)*.5:0,d=t.act===`breathe`?-.12:0,f=e?-.12:0,this.herd.dragon.put(i.x,f,i.z,Math.PI/2-t.face,c,0,u,e?.1+Math.sin(a*1.1)*.02:d,2.9,0,h,0,this.a,this.a);return}if(t.kind===`spider`){this.herd.spider.put(i.x,t.asleep?-.08:f*.4+(t.act===`hit`?.1*Math.max(0,Math.sin(a*12)):0),i.z,Math.PI/2-t.face,0,0,s?Math.sin(o)*.55:0,0,1.35,0,h,0,this.a,this.a);return}t.asleep||t.kind===`bones`&&t.act===`sleep`?(p=2,f=.14):m+=s?Math.sin(o)*.07:0;let g=t.kind===`sapper`?1.75:t.kind===`bones`?1.38:1.3;this.herd[t.kind].put(i.x,f,i.z,Math.PI/2-t.face,c,l,u,d,g,m,h,p,this.a,this.a)}},b2=`#1b1118`,x2=e=>`<svg viewBox="0 0 48 48" fill="none" stroke="${b2}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${e}</svg>`,S2=e=>`<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">${e}</svg>`,C2={shout:x2(`<path fill="#e9ad84" d="M5 19c0-8 6-12 12-12 5 0 9 3 10 7l-3 4 3 3-3 3 3 3-2 8c-3 5-9 6-13 4C7 36 5 28 5 19z"/><path fill="#d9762b" d="M7 26c4 2 9 2 14 3l5-1-1 8c-3 6-10 7-14 4-4-3-5-9-4-14z"/><path d="M33 16c3 4 3 11 0 15M39 11c6 7 6 18 0 25" stroke="#ffc857" stroke-width="4"/>`),sign:x2(`<path fill="#8a5a30" d="M20 26h7v18h-7z"/><path fill="#f3d9a0" d="M4 8h26l14 10-14 10H4z"/><path stroke="#b8402a" stroke-width="4" d="M11 18h18M24 12l7 6-7 6"/>`),brace:x2(`<path fill="#4c5464" d="M5 5h38v38H5z"/><path stroke="#c9d3e6" stroke-width="7" d="M11 11l26 26M37 11L11 37"/><path stroke="#c9d3e6" stroke-width="5" d="M8 8h32v32H8z"/><path stroke-width="2.4" d="M4 4h40v40H4zM13 13h22v22H13z" opacity=".75"/><circle cx="24" cy="24" r="3.4" fill="#ffc857"/>`),wall:x2(`<path fill="#9a6838" d="M6 7h9v36H6zM24 7h9v36h-9z"/><path fill="#b98048" d="M15 5h9v38h-9zM33 5h9v38h-9z"/><path fill="#6b4425" d="M3 14h42v7H3zM3 29h42v7H3z"/>`),bomb:x2(`<path fill="#d23a2c" d="M8 18h10v25H8zM30 18h10v25H30zM19 15h10v28H19z"/><path fill="#3a2a20" d="M6 26h36v7H6z"/><path d="M24 15c0-6 5-4 7-9" stroke-width="3.4"/><path fill="#ffdf6a" d="M32 1l2 4 5-1-3 4 3 4-5-1-2 4-2-4-5 1 3-4-3-4 5 1z" stroke-width="2"/>`),guard:x2(`<path fill="#d9762b" d="M13 24h22v9c0 6-5 11-11 11s-11-5-11-11z"/><path fill="#e9ad84" d="M15 21h18v8H15z"/><path fill="#9aa6b8" d="M10 23C10 12 16 6 24 6s14 6 14 17z"/><path fill="#ffc857" d="M8 21h32v5H8z"/><path fill="#f2ead8" d="M10 16C4 14 3 8 5 4c2 5 6 6 9 7zM38 16c6-2 7-8 5-12-2 5-6 6-9 7z"/>`),horn:x2(`<path fill="#f2e2c0" d="M4 13c10 3 13 12 22 13 7 1 10-7 9-15l9 1c2 16-6 28-20 28C11 40 5 28 4 13z"/><path fill="#ffc857" d="M34 9l11 1v7l-11-1zM2 11l6-1 1 6-6 1z"/><path fill="#b8402a" d="M17 25l5-3 5 14-6 1z"/>`),post:x2(`<path fill="#7a7585" d="M11 20h26l3 24H8z"/><path fill="#8d8896" d="M8 9h7v5h6V9h7v5h6V9h7v12H8z"/><path fill="#ffc860" d="M20 30c0-6 8-6 8 0v7h-8z"/>`),bow:x2(`<path fill="#8a5a30" d="M20 14h8v30h-8z"/><path stroke-width="9" d="M5 24C10 10 38 10 43 24"/><path stroke="#b97f45" stroke-width="4.5" d="M5 24C10 10 38 10 43 24"/><path stroke="#f2ead8" stroke-width="2.4" d="M6 24l18 10 18-10"/><path fill="#c9d3e6" d="M24 2l6 9H18z"/>`),tap:x2(`<path fill="#a8703a" d="M9 14h24v28H9z"/><path fill="#5b6474" d="M7 18h28v5H7zM7 33h28v5H7z"/><path fill="#ffc857" d="M33 25h10v5h-3v5h-5v-5h-2z"/><path fill="#ffd77a" d="M35 37h5v7h-5z"/><path fill="#fff6e4" d="M8 15c-3-5 3-9 7-7 3-5 9-4 11 0 5-2 9 3 7 7z"/>`),cannon:x2(`<path fill="#4c5464" d="M8 26L30 8l10 12-22 17c-9 4-15-4-10-11z"/><path fill="#ffc857" d="M27 6l5-4 13 15-5 5z"/><circle cx="17" cy="36" r="9" fill="#8a5a30"/><circle cx="17" cy="36" r="3" fill="#ffc857"/>`),axe:x2(`<path stroke-width="9" d="M12 42L32 12"/><path stroke="#9a6838" stroke-width="4.5" d="M12 42L32 12"/><path fill="#c9d3e6" d="M24 8c6-7 18-4 20 7-6-1-8 4-6 9-9 0-15-7-14-16z"/>`),gate:x2(`<circle cx="24" cy="24" r="20" fill="#6f6a7c"/><circle cx="24" cy="24" r="12.5" fill="#d8361f"/><path stroke="#ff9a5a" stroke-width="3" d="M18 26c2-6 9-7 12-2"/>`),beer:x2(`<path fill="none" d="M34 20h5c4 0 4 14 0 14h-5" stroke-width="5"/><path fill="#c9862c" d="M8 14h26v29H8z"/><path d="M15 22v14M21 22v14M27 22v14" stroke="#f0b850" stroke-width="3"/><path fill="#fff6e4" d="M6 16c-3-6 4-9 7-7 2-5 10-5 12-1 5-3 12 1 10 8-2 4-5 1-7 3-3 3-6-1-9 1-4 2-6-2-8-1-3 0-4-1-5-3z"/>`),picks:x2(`<path stroke="#1b1118" stroke-width="9" d="M12 40L32 16"/><path stroke="#9a6838" stroke-width="4.5" d="M12 40L32 16"/><path fill="#b8c3d4" d="M12 6c13-3 28 7 31 23l-6-5C32 16 26 12 14 12z"/>`),sense:x2(`<path fill="#ffe08a" d="M24 4c10 0 15 8 14 15-1 6-6 8-6 14H16c0-6-5-8-6-14C9 12 14 4 24 4z"/><path fill="#9aa6b8" d="M16 34h16v6l-4 4h-8l-4-4z"/><path d="M19 20l5 5 5-5" stroke-width="2.6"/>`),lungs:x2(`<path fill="#e87a86" d="M20 16c-10 1-15 12-15 23 0 5 7 5 12 2 5-2 5-8 5-13V16zM28 16c10 1 15 12 15 23 0 5-7 5-12 2-5-2-5-8-5-13V16z"/><path stroke-width="5" d="M24 4v16"/><path stroke="#f3c1c6" stroke-width="2.4" d="M24 4v16"/>`),arms:x2(`<path fill="#4f78b8" d="M24 4c6 4 12 5 17 5 1 17-5 29-17 35C12 38 6 26 7 9c5 0 11-1 17-5z"/><path fill="#ffc857" d="M21 8h6v11h11v6H27v14l-3 2-3-2V25H10v-6h11z" stroke-width="2.4"/>`),hall:x2(`<path fill="#8d8896" d="M9 22h30v21H9z"/><path fill="#a5432e" d="M3 24L24 5l21 19-5 3L24 13 8 27z"/><path fill="#3a2418" d="M19 43V32c0-6 10-6 10 0v11z"/>`),gold:x2(`<circle cx="24" cy="24" r="19" fill="#ffc23a"/><circle cx="24" cy="24" r="12.5" fill="#ffe07a" stroke="#c98516"/><path d="M19 19l5-4 5 4M24 15v18M19 33h10" stroke="#a5650c"/>`),dwarf:x2(`<path fill="#d9762b" d="M9 25h30c2 10-6 19-15 19S7 35 9 25z"/><path fill="#e9ad84" d="M12 20h24v8c0 3-4 3-6 2-1 4-11 4-12 0-2 1-6 1-6-2z"/><path fill="#8b8794" d="M8 22C8 11 15 5 24 5s16 6 16 17z"/><circle cx="24" cy="12" r="4.4" fill="#ffe9a8"/><path d="M18 25v1M30 25v1" stroke-width="4"/>`),time:x2(`<path fill="#e9dfc8" d="M12 8h24c0 9-8 11-8 16s8 7 8 16H12c0-9 8-11 8-16s-8-7-8-16z"/><path fill="#ffc23a" d="M16 38c2-6 8-5 8-10 0 5 6 4 8 10z" stroke="none"/><path stroke-width="5" d="M10 6h28M10 42h28"/>`),heart:x2(`<path fill="#e0503c" d="M24 42C10 32 5 25 5 17 5 7 18 4 24 14 30 4 43 7 43 17c0 8-5 15-19 25z"/>`),skull:x2(`<path fill="#efe8d8" d="M24 5c12 0 18 8 18 17 0 6-3 9-7 11v8H13v-8c-4-2-7-5-7-11C6 13 12 5 24 5z"/><circle cx="17" cy="23" r="4.4" fill="#1b1118"/><circle cx="31" cy="23" r="4.4" fill="#1b1118"/><path d="M20 41v-5M24 41v-5M28 41v-5" stroke-width="2.4"/>`),star:x2(`<path fill="currentColor" d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z"/>`),flood:x2(`<path fill="#4fb4e8" d="M24 4c8 12 14 18 14 26a14 14 0 0 1-28 0C10 22 16 16 24 4z"/><path stroke="#d8f3ff" d="M17 30c0 4 3 7 6 7"/>`),lava:x2(`<path fill="#ff6a2a" d="M24 3c3 9 14 12 14 26a14 14 0 0 1-28 0c0-7 4-9 5-15 3 2 4 4 5 7 3-5 5-10 4-18z"/><path fill="#ffd35a" d="M24 24c2 4 6 6 6 11a6 6 0 0 1-12 0c0-5 5-6 6-11z" stroke="none"/>`),gas:x2(`<path fill="#a8cc3c" d="M12 38c-9 0-10-12-2-13-2-9 10-12 14-6 6-5 16 0 13 8 8 2 6 11-1 11z"/><path d="M15 31h1M24 28h1M32 32h1" stroke-width="4"/><path stroke="#a8cc3c" stroke-width="4" d="M16 12c0-4 4-3 4-7M29 13c0-4 4-3 4-7"/>`),foes:x2(`<path fill="#76b043" d="M10 20L2 13l10-1C15 6 33 6 36 12l10 1-8 7c1 12-6 22-14 22S9 32 10 20z"/><path d="M16 20l5 3M32 20l-5 3" stroke-width="3.4"/><path fill="#fff" d="M16 31h16l-3 5-3-4-3 4-3-4z" stroke-width="2.4"/>`),raid:x2(`<path fill="#8a8f9c" d="M6 34L30 10l8 8-24 24z"/><path fill="#c9d3e6" d="M30 10l14-6-6 14z"/><path d="M12 28l8 8M18 22l8 8M24 16l8 8"/>`),dragon:x2(`<path fill="#c4342a" d="M5 25c6-3 8-8 15-10l-3-10 11 9c9 1 15 8 16 16l-7 3 2 4-8-1c-4 5-11 7-17 5l4-7C12 34 7 31 5 25z"/><circle cx="30" cy="21" r="3" fill="#ffd35a"/>`),eye:x2(`<path fill="#f4ecd8" d="M3 24C10 13 17 9 24 9s14 4 21 15C38 35 31 39 24 39S10 35 3 24z"/><circle cx="24" cy="24" r="8" fill="#3f6fa8"/><circle cx="24" cy="24" r="3" fill="#1b1118"/>`),gear:S2(`<path fill-rule="evenodd" d="M20 4h8l1 6 4 2 5-3 6 6-3 5 2 4 6 1v0l-1 8-6 1-2 4 3 5-6 6-5-3-4 2-1 4h-8l-1-5-4-2-5 3-6-6 3-5-2-4-5-1v-8l6-1 2-4-3-5 6-6 5 3 4-2zM24 16a8 8 0 1 0 0 16 8 8 0 0 0 0-16z"/>`),undo:S2(`<path d="M18 6v9h9c9 0 15 6 15 14s-6 13-14 13H13v-7h15c4 0 7-2 7-6s-3-7-8-7h-9v9L4 18z"/>`),sound:S2(`<path d="M4 17h9L25 7v34L13 31H4z"/><path fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" d="M32 17c4 4 4 10 0 14M38 11c8 7 8 19 0 26"/>`),mute:S2(`<path d="M4 17h9L25 7v34L13 31H4z"/><path fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" d="M32 18l12 12M44 18L32 30"/>`),pause:S2(`<path d="M12 8h9v32h-9zM27 8h9v32h-9z"/>`),play:S2(`<path d="M13 7l26 17-26 17z"/>`),fast:S2(`<path d="M5 9l19 15L5 39zM24 9l19 15-19 15z"/>`),menu:S2(`<path d="M7 10h34v6H7zM7 21h34v6H7zM7 32h34v6H7z"/>`),hand:S2(`<path d="M22 3l8 8h-5v10h10v-5l8 8-8 8v-5H25v10h5l-8 8-8-8h5V27H9v5l-8-8 8-8v5h10V11h-5z"/>`),tick:S2(`<path d="M8 25l6-6 7 7L36 9l6 6-21 24z"/>`),lock:S2(`<path d="M14 21v-6a10 10 0 0 1 20 0v6h4v22H10V21zm6 0h8v-6a4 4 0 0 0-8 0z"/>`),up:S2(`<path d="M24 6l17 19H31v16H17V25H7z"/>`)};C2.dig=C2.picks;var q=e=>C2[e]??``,w2=e=>`${Math.floor(Math.max(0,e)/60)}:${String(Math.floor(Math.max(0,e)%60)).padStart(2,`0`)}`,J=e=>document.querySelector(e),T2=(e,t)=>{e.was!==t&&(e.was=t,e.innerHTML=t)},E2=e=>`<span class="stars">${[1,2,4].map(t=>`<i class="${e&t?`on`:``}">${q(`star`)}</i>`).join(``)}</span>`,e4=(e,t)=>`${e} ${t}${e===1?``:`s`}`,t4={water:[`water`,`Iron round a lake keeps it in. Once it is loose, a wall a few squares ahead of it holds it back.`],lava:[`lava`,`Dynamite a few squares ahead of it leaves a hole that swallows it. It burns wooden walls, but not stone ones.`],blast:[`your own dynamite`,`It hurts everything in its circle, the hall too.`],fire:[`burning air`,`Bad air goes off at the first spark. Iron round the rim keeps it in.`],gas:[`bad air`,`Iron round the rim keeps it in. Better lungs help you shout them out of it.`],goblin:[`goblins`,`Close a den with iron before anyone digs in, and keep three or four guards near the hall.`],spider:[`spiders`,`They are weak but quick. Close the nest with iron, or have guards waiting.`],bones:[`skeletons`,`They get up once after they fall. Water keeps them down.`],sapper:[`goblin diggers`,`They come straight for the hall. Put guards there when you hear them.`],dragon:[`the dragon`,`Close it in with iron, or bring a dozen good guards.`]},n4={[T.FLOOR]:[214,160,104],[T.PIT]:[30,22,22],[T.DIRT]:[92,58,32],[T.STONE]:[84,80,98],[T.HARD]:[44,52,86],[T.COPPER]:[226,104,48],[T.SILVER]:[212,224,240],[T.GOLD]:[255,204,50],[T.GEM]:[90,226,255],[T.BASALT]:[60,34,32],[T.GLASS]:[96,58,146],[T.WALL]:[150,96,50],[T.BLOCK]:[190,188,202],[T.HOME]:[200,60,40],[T.EDGE]:[18,16,24],[T.TOWER]:[255,226,150]},r4=class{busy=!0;h;g=null;floats=[];spare=[];pins=new Map;names=new Map;news=[];bannerT=0;infoT=0;hintT=0;tool=null;tipOf=null;pressing=!1;map;image=null;mapT=0;blink=0;constructor(t){this.h=t,J(`#ui`).innerHTML=`<div id="hud" hidden>
      <div id="names"></div><div id="floats"></div><div id="pins"></div>
      <header id="bar"><div class="stat" id="s-dwarfs" data-say="Dwarfs in the mine, and how many there is room for. Beer makes more room.">${q(`dwarf`)}<b></b></div><div class="stat" id="s-guards" data-say="Guards">${q(`guard`)}<b></b></div><div class="stat gold" id="s-gold" data-say="Gold to spend">${q(`gold`)}<b></b></div><div class="stat hall" id="s-hall" data-say="How much the hall can still take">${q(`hall`)}<span class="life"><i></i></span></div><div class="stat" id="s-score" data-say="All the gold you have earned">${q(`star`)}<b></b></div><div class="stat" id="s-lost" data-say="Dwarfs lost">${q(`skull`)}<b></b></div><div class="stat" id="s-time" data-say="Time">${q(`time`)}<b></b></div>
        <div id="run"><button data-act="pause" data-say="Stop time, and go on again. Key: P" aria-label="Stop time"></button><button data-act="speed" data-say="Faster, up to three times. Key: F" aria-label="Faster"></button><button data-act="mute" data-say="Sound on or off. Key: M" aria-label="Sound"></button><button data-act="menu" data-say="Menu. Key: Esc" aria-label="Menu">${q(`menu`)}</button></div></header>
      <section id="left"><div id="goals" class="box" hidden></div><button id="send" data-act="wave" hidden></button><button id="undo" data-act="undo" hidden data-say="Takes the last line away again and gives the gold back. Key: Z">${q(`undo`)}Take back the last line</button><div id="alarms"></div></section>
      <section id="ups" class="box"><button id="ups-open" data-act="ups" title="Things to buy">${q(`up`)}</button><div class="list"></div></section>
      <div id="news"></div><div id="banner"></div><canvas id="map" class="box" title="Press to go there"></canvas>
      <footer id="foot"><div id="info"></div><div id="tools" class="box">${e.map(e=>`<button class="tool" data-tool="${e.id}" aria-label="${e.name}">${q(e.id)}<kbd>${e.key}</kbd><b>${e.cost||``}</b><em>${e.name.replace(`Dwarf cannon`,`Cannon`)}</em><i class="cool"></i></button>`).join(``)}</div></footer>
      <div id="label" class="box" hidden></div></div><div id="card" hidden></div><div id="page" hidden></div><div id="tip" class="box" hidden></div>`,this.map=J(`#map`).getContext(`2d`),J(`#ups .list`).innerHTML=r.map(e=>`<button class="up" data-up="${e.id}">${q(e.id)}<span><b>${e.name}</b><em class="pips"></em></span><strong></strong></button>`).join(``),J(`#ui`).addEventListener(`click`,e=>this.press(e));let n=e=>e.target.closest(`[data-tool],[data-up],[data-say]`);J(`#hud`).addEventListener(`pointerover`,e=>{e.pointerType!==`touch`&&(this.tipOf=n(e),this.tip())}),J(`#hud`).addEventListener(`pointerout`,e=>{this.tipOf&&e.relatedTarget instanceof Node&&this.tipOf.contains(e.relatedTarget)||(this.tipOf=null,this.tip())}),J(`#alarms`).addEventListener(`pointerdown`,()=>{this.pressing=!0});for(let e of[`pointerup`,`pointercancel`])addEventListener(e,()=>{this.pressing=!1});let i=e=>{let n=this.g;if(!n||!e.buttons)return;let r=J(`#map`).getBoundingClientRect();t.go((e.clientX-r.left)/r.width*n.w,(e.clientY-r.top)/r.height*n.h)};J(`#map`).addEventListener(`pointerdown`,i),J(`#map`).addEventListener(`pointermove`,i)}tip(){let e=J(`#tip`),n=this.tipOf,a=this.g;if(!n||!a||!n.isConnected||!n.offsetWidth||this.busy){e.hidden=!0;return}let o=n.dataset,s=e=>a.gold<e?`<p class="no">You need ${e-a.gold} more gold.</p>`:``,c=`<p>${o.say??``}</p>`;if(o.tool){let e=t[o.tool],n=a.siege?a.price(e.id,0,0):e.cost,r=a.cool[e.id]??0;c=`<b>${e.name}</b><em>${n?`${n} gold, key ${e.key}`:`Free, key ${e.key}`}</em><p>${e.text}</p>${r>.5?`<p class="no">Ready in ${Math.ceil(r)}.</p>`:s(n)}`}if(o.up){let e=r.find(e=>e.id===o.up),t=a.ups[e.id];c=`<b>${e.name}</b><em>${t>=e.most?`As good as it gets`:`Bought ${t} of ${e.most}`}</em><p>${e.text}</p>${t>=e.most?``:s(i(e,t))}`}T2(e,c),e.hidden=!1;let l=n.getBoundingClientRect(),u=e.offsetWidth,d=e.offsetHeight,f=!!o.up,p=l.top>innerHeight/2,m=f?l.left-u-14:l.left+l.width/2-u/2,h=f?l.top+l.height/2-d/2:p?l.top-d-12:l.bottom+12;e.style.transform=`translate(${Math.round(Math.max(8,Math.min(innerWidth-u-8,m)))}px, ${Math.round(Math.max(8,Math.min(innerHeight-d-8,h)))}px)`}key(e){(e===`enter`||e===`escape`)&&document.querySelector(e===`enter`?`#page .main`:`#page [data-act=close], #page [data-act=home]`)?.click()}press(e){let t=e.target.closest(`button, [data-act]`);if(!t)return;let n=t.dataset,r=this.h;if(n.tool)r.tool(n.tool===this.tool?null:n.tool);else if(n.up)r.buy(n.up);else if(n.sure&&!t.classList.contains(`sure`)){let e=t.textContent;r.click(),t.classList.add(`sure`),t.textContent=n.sure,setTimeout(()=>{t.classList.remove(`sure`),t.textContent=e},3e3)}else if(n.carry)r.click(`pick`),r.carry(n.carry);else if(n.shout)r.shout(Number(n.x),Number(n.y));else if(n.x)r.click(),r.go(Number(n.x),Number(n.y));else if(n.story)r.click(`pick`),r.story(n.story);else if(n.set){r.click();let[e,i]=n.set.split(`:`);Object.assign(nn,{[e]:i===`true`?!0:i===`false`?!1:/^[\d.]+$/.test(i)?Number(i):i}),(e===`sound`||e===`music`)&&(nn.mute=!1),sn(),r.settingsChanged();for(let e of t.parentElement.children)e.classList.toggle(`on`,e===t);this.best()}else switch(n.act){case`pause`:r.pause();break;case`speed`:r.speed();break;case`ok`:r.learned();break;case`ups`:r.click(),J(`#ups`).classList.toggle(`open`);break;case`menu`:r.click(),this.menu();break;case`close`:r.click(),r.close();break;case`quit`:r.click(),r.menu();break;case`again`:r.click(`pick`),r.again();break;case`next`:r.click(`pick`),r.next();break;case`arcade`:r.click(`pick`),r.arcade();break;case`rush`:r.click(`pick`),r.rush();break;case`today`:r.click(`pick`),r.today();break;case`siege`:r.click(`pick`),r.siege();break;case`fair`:r.click(`pick`),r.fair();break;case`wave`:r.wave();break;case`mute`:r.mute();break;case`undo`:r.undo();break;case`home`:r.click(),this.title(this.day);break;case`sets`:r.click(),this.page(`<section class="box panel"><div class="sets">${this.sets()}</div><div class="row"><button class="big main" data-act="home">Back</button></div></section>`,`menu end`);break;case`relearn`:rn.learned=[],sn(),r.click(`pick`),t.textContent=`Done. They will come back.`}}page(e,t){let n=J(`#page`);n.className=t,n.innerHTML=e,n.hidden=!1,this.busy=!0,n.scrollTop=0,this.tip(),this.label(``,0,0)}close(){J(`#page`).hidden=!0,this.busy=!1}pick(e,t){return`<div class="pick">${t.map(([t,n])=>`<button data-set="${e}:${t}" class="${nn[e]===t?`on`:``}">${n}</button>`).join(``)}</div>`}bestId(){return`${nn.level}-${nn.minutes||`endless`}${nn.dark?`-dark`:``}`}best(){let e=document.querySelector(`#arcade-best`);if(!e)return;let t=m.find(e=>e.id===nn.level),n=rn.best[this.bestId()];e.innerHTML=`${t.text} ${n?`Best: <b>${n}</b> gold.`:``}`}day=``;title(e){this.day=e,J(`#hud`).hidden=!0,this.card(null,!1);let t=g.findIndex(e=>!(rn.stars[e.id]??0)),n=t<0?g.length:t,[r,...i]=un,a=g[t],o=r?`<button class="big main" data-carry="${r.mode}">Carry on: ${r.name}<small>${r.note}</small></button>`:a?`<button class="big main" data-story="${a.id}">${t?`Dig mine ${t+1}: ${a.name}`:`Start digging`}</button>`:``;this.page(`<div class="titles"><h1><span>Don't</span><span>Dig</span><span>There!</span></h1><p class="sub">The dwarfs dig by themselves. Stopping them is your job.</p><div class="row go">${o}${i.map(e=>`<button data-carry="${e.mode}">${e.name}<small>${e.note}</small></button>`).join(``)}</div></div><button id="gear" data-act="sets">${q(`gear`)}Settings</button>
      <div class="cols"><div class="stack left"><section class="box story"><h2>Story</h2><div class="mines">${g.map((e,t)=>{let r=rn.stars[e.id]??0,i=t>n;return`<button class="mine ${t===n?`new`:``}" data-story="${e.id}" ${i?`disabled`:``}><em>${i?q(`lock`):t+1}</em><b>${e.name}</b><small>${i?`Finish the one before it first.`:e.blurb}</small>${E2(r)}</button>`}).join(``)}</div></section></div>
      <div class="stack"><section class="box"><h2>Arcade</h2><p>Dig up as much gold as you can before the time runs out.</p>${this.pick(`level`,m.map(e=>[e.id,e.name]))}${this.pick(`minutes`,[[5,`5 min`],[10,`10 min`],[20,`20 min`],[0,`Endless`]])}${this.pick(`dark`,[[!1,`Lights on`],[!0,`Lights out`]])}<p id="arcade-best"></p><button class="wide" data-act="arcade">Dig</button></section>
      <section class="box two"><button data-act="siege">${q(`gate`)}<span><b>Siege</b><small>One digger makes the road the monsters must walk. Line it with towers.${rn.best.siege?` Best: ${rn.best.siege} wave${rn.best.siege===1?``:`s`}.`:``}</small></span></button><button data-act="today">${q(`time`)}<span><b>Today's mine</b><small>The same mine for everyone, 10 minutes. New one tomorrow.${rn.best[e]?` Best today: ${rn.best[e]}.`:``}</small></span></button><button data-act="rush">${q(`dwarf`)}<span><b>Stampede</b><small>Dwarfs pour in. Lose 100 of them and it is over.${rn.best.rush?` Best: ${rn.best.rush}.`:``}</small></span></button><button data-act="fair">${q(`axe`)}<span><b>The fair</b><small>Throw axes at goblins for one minute. Mind the pies.${rn.best.fair?` Best: ${rn.best.fair}.`:``}</small></span></button></section></div></div>`,`title`),this.best()}sets(){let e=[0,.25,.5,.8,1].map(e=>[e,e?`${e*100}%`:`Off`]);return`<h2>Settings</h2><div class="set"><span>Sound</span>${this.pick(`sound`,e)}</div><div class="set"><span>Music</span>${this.pick(`music`,e)}</div><div class="set"><span>Shaking</span>${this.pick(`shake`,[[1,`On`],[0,`Off`]])}</div><div class="set"><span>Picture</span>${this.pick(`quality`,[[`auto`,`Automatic`],[0,`Fast`],[1,`Good`],[2,`Best`]])}</div><div class="set"><span>Text</span>${this.pick(`big`,[[!1,`Normal`],[!0,`Large`]])}</div><div class="set"><span>Lessons</span>${this.pick(`tips`,[[!0,`On`],[!1,`Off`]])}</div><button class="plain" data-act="relearn">Show all lessons again</button>`}menu(){let t=this.g;t&&!t.over&&this.page(`<section class="box panel"><h1>${t.setup.name}</h1><div class="row"><button class="big main" data-act="close">Keep digging</button><button data-act="again" ${t.time>30?`data-sure="Really? Press again"`:``}>Start over</button><button data-act="quit">${t.fair||t.time<20?`Leave`:`Save and leave`}</button></div><div class="halves"><div class="sets">${this.sets()}</div><div class="keyed"><h2>Keys</h2><ul class="keys">${[[`Drag right, or W A S D`,`move the view`],[`Wheel`,`zoom`],[`1 to 8`,`pick a tool`],[`Right click`,t.has(`shout`)?`put the tool away, or shout if there is none in your hand`:`put the tool away`],[`Space`,`go to the worst trouble`],[`H`,`go to the hall`],[`P`,`stop time`],[`F`,`faster`],[`M`,`sound on or off`],...t.siege?[[`Z`,`take back the last line`]]:[]].map(([e,t])=>`<li><kbd>${e}</kbd>${t}</li>`).join(``)}</ul></div></div><h2>Tools</h2><ul class="help">${e.filter(e=>t.has(e.id)).map(e=>`<li>${q(e.id)}<span><b>${e.name}</b>${e.cost?` ${e.cost} gold`:``} <kbd>${e.key}</kbd><br>${e.text}</span></li>`).join(``)}</ul></section>`,`menu`)}end(e,t,n,r){let i=e.setup,a=i.mode===`story`,o=e.over,s=g.find(e=>e.id===i.id),c=g.findIndex(e=>e.id===i.id),l=a&&o.won&&c<g.length-1,u=e.tally,d=e.fallen,f=(e,t)=>`<li><b>${e}</b> ${t}</li>`;this.page(`<section class="box panel ${o.won?`won`:`lost`}"><h1>${o.won?a?i.id===`hoard`?`You beat the dragon!`:`Mine complete!`:e.fair?`Time!`:`Still standing!`:i.mode===`rush`?`Enough is enough`:`The hall has fallen`}</h1><p>${o.why===`Mine complete.`||o.why===`The hall has fallen.`?``:o.why} ${a?``:`${w2(e.time)} played.`}</p>${o.won?``:this.blame(e)}
      ${a&&s?`<ul class="earned">${[[1,`Finish the mine`],[2,s.few?`Lose at most ${s.few} (you lost ${e.lost})`:`Lose nobody (you lost ${e.lost})`],[4,`Finish in ${w2(s.quick)} (you took ${w2(e.time)})`]].map(([e,r])=>`<li class="${t&e?`on`:n&e?`had`:``}">${q(`star`)}<span>${r}</span></li>`).join(``)}</ul>`:`<p class="score">${q(e.siege?`gate`:`gold`)}<b>${e.siege?this.held(e):e.score}</b> ${e.siege?`wave${this.held(e)===1?``:`s`} held`:`gold`}${r?`<em>New best!</em>`:rn.best[i.id]?`<small>Best: ${rn.best[i.id]}</small>`:``}</p>`}
      <ul class="tally">${e.fair?`${f(e.fair.hits,`hits`)}${f(e.fair.thrown,`axes thrown`)}${f(e.fair.best,`hits in a row`)}`:e.siege?`${f(u.slain,`monsters beaten`)}${f(e.towers.length,`towers`)}${f(u.dug,`squares dug`)}${f(e.score,`gold earned`)}`:`${f(u.dug,`squares dug`)}${f(u.sealed,`caves sealed`)}${f(u.chests,`chests opened`)}${f(u.slain,`monsters beaten`)}${f(u.came,`dwarfs hired`)}${f(e.lost,`lost`)}`}</ul>
      ${e.fair?``:d.length?`<h2>In memory of</h2><ul class="grave">${d.map(e=>`<li>${q(`skull`)}<span><b>${e.name}</b> ${e.how}${e.dug?`, after ${e.dug} square${e.dug===1?``:`s`}`:``}.</span></li>`).join(``)}</ul>`:`<h2>${o.won?`Nobody was lost. The dwarfs will never know how close it was.`:`Everyone got out. They are already digging somewhere else.`}</h2>`}
      <div class="row">${l?`<button class="big main" data-act="next">Next mine</button>`:``}<button class="${l?``:`big main`}" data-act="again">${o.won&&a?`Play it again`:`Try again`}</button><button data-act="quit">Main menu</button></div></section>`,`menu end`)}blame(e){let t={};if(e.homes[0].hp>0)for(let n of e.fallen)t[n.doom]=(t[n.doom]??0)+1;else Object.assign(t,e.harm);let n=Object.entries(t).filter(([e])=>t4[e]).sort((e,t)=>t[1]-e[1]),r=n.reduce((e,t)=>e+t[1],0);if(!n.length)return``;let[i,a]=n[0],[o,s]=t4[i],c=a/r;return`<p class="blame">${e.homes[0].hp>0?c>.5?`Most of them were lost to`:`More were lost to one thing than to any other:`:c>.95?`All the damage came from`:c>.5?`Most of the damage came from`:`The worst of the damage came from`} <b>${o}</b>. ${e.siege&&i!==`dragon`?`A longer road with more bends gives every tower more shots.`:s}</p>`}held(e){return e.siege?e.siege.wave-+!!e.siege.on:0}card(e,n){let r=J(`#card`);if(document.querySelectorAll(`.want`).forEach(e=>e.classList.remove(`want`)),!e){r.hidden=!0;return}let i=e.text,a=i.tool?`<ol><li class="${this.tool===i.tool?`done`:`now`}">Pick <b>${t[i.tool].name}</b> below${n||matchMedia(`(pointer: coarse)`).matches?``:` (or press ${t[i.tool].key})`}.</li><li class="${this.tool===i.tool?`now`:``}">${i.step}</li></ol>`:``;T2(r,`<div class="box"><div class="face">${q(i.icon)}</div><div><h2>${e.title}</h2><p>${n&&i.finger?i.finger:i.text}</p>${a}<div class="row">${i.tool||i.up?`<button class="plain" data-act="ok">Skip</button>`:`<button class="big" data-act="ok">Got it</button>`}</div></div></div>`),r.hidden=!1,i.tool&&this.tool!==i.tool&&J(`[data-tool="${i.tool}"]`).classList.add(`want`),i.up&&(J(`#ups`).classList.add(`open`),J(`[data-up="${i.up}"]`).classList.add(`want`))}play(e){this.g=e,this.close(),J(`#hud`).hidden=!1,J(`#hud`).classList.toggle(`fair`,!!e.fair),J(`#hud`).classList.toggle(`siege`,!!e.siege),J(`#undo`).hidden=!0,J(`#ups`).hidden=!e.setup.ups.length,J(`#send`).hidden=!0,J(`#s-score`).dataset.say=e.siege?`Waves you have held`:`All the gold you have earned`,T2(J(`#s-score`),`${q(e.siege?`gate`:`star`)}<b></b>`),J(`#ups`).classList.remove(`open`);for(let e of this.floats)this.drop(e);this.floats=[];for(let e of this.news)e.el.remove();this.news=[];for(let e of[...this.pins.values(),...this.names.values()])e.remove();this.pins.clear(),this.names.clear(),J(`#banner`).className=``,this.label(``,0,0);let t=J(`#map`);t.width=e.w,t.height=e.h,t.style.aspectRatio=`${e.w} / ${e.h}`,this.image=this.map.createImageData(e.w,e.h);for(let t of document.querySelectorAll(`[data-tool]`))t.hidden=!e.has(t.dataset.tool);for(let t of document.querySelectorAll(`[data-up]`))t.hidden=!e.setup.ups.includes(t.dataset.up);this.setTool(null)}setTool(e){this.tool=e;for(let t of document.querySelectorAll(`[data-tool]`))t.classList.toggle(`on`,t.dataset.tool===e);e&&!this.tipOf?this.info(`<b>${t[e].name}</b> ${t[e].text}`,4):this.infoT=.01}note(e,t=3){this.info(e,t)}sound(){T2(J(`[data-act=mute]`),q(nn.mute?`mute`:`sound`)),J(`[data-act=mute]`).classList.toggle(`on`,nn.mute)}running(e,t){T2(J(`[data-act=pause]`),q(e?`play`:`pause`)),J(`[data-act=pause]`).classList.toggle(`on`,e),T2(J(`[data-act=speed]`),`${q(`fast`)}<b>${t}×</b>`),J(`#hud`).classList.toggle(`paused`,e)}info(e,t){T2(J(`#info`),e),J(`#info`).className=`on`,this.infoT=t,this.hintT=0}hint(e){T2(J(`#info`),e),J(`#info`).className=`on no`,this.infoT=0,this.hintT=2.2}banner(e,t=``,n=``){let r=J(`#banner`);r.innerHTML=`<b>${e}</b>${n?`<span>${n}</span>`:``}`,r.className=``,r.offsetWidth,r.className=`on ${t}`,this.bannerT=3.4}tell(e,t=``){let n=document.createElement(`p`);for(n.className=t,n.innerHTML=e.replace(/^(<svg.*?<\/svg>)?(.*)$/s,`$1<span>$2</span>`),J(`#news`).prepend(n),this.news.unshift({el:n,t:0});this.news.length>5;)this.news.pop().el.remove()}float(e,t,n,r,i,a,o=0,s=0){if(this.floats.length>34)return;let c=this.spare.pop()??J(`#floats`).appendChild(document.createElement(`span`));c.textContent=e,c.className=t,c.hidden=!1,this.floats.push({el:c,id:o,x:n,y:r,up:s,t:0,life:i,rise:a})}drop(e){e.el.hidden=!0,this.spare.push(e.el)}event(e,t,n){switch(t.k){case`say`:if(n){for(let e of this.floats)e.id===t.id&&(e.t=e.life);this.float(t.text,`say`,0,0,1.7,0,t.id,1.35)}break;case`dug`:n&&t.gold>=5&&this.float(`+${t.gold}`,t.gold>=20?`coin much`:`coin`,t.x,t.y,.9,1.1,0,.6);break;case`pay`:case`chest`:this.float(`+${t.gold}`,`coin much`,t.x,t.y,1.6,1.5,0,.8),this.tell(`${q(`gold`)}${t.k===`chest`?`A chest`:`A reward`}: <b>${t.gold} gold</b>`,`good`);break;case`sealed`:{let n=e.caves[t.cave];this.float(`+${t.gold}`,`coin much`,n.x,n.y,1.8,1.5),this.banner(`${n.seen?n.name:`Whatever that was`} is sealed`,`good`,`The king pays ${t.gold} gold.`);break}case`milestone`:this.tell(`${q(`picks`)}<b>${t.n} squares dug.</b> The king sends ${t.gold} gold.`,`good`);break;case`scout`:{let n=e.caves[t.cave],r=s[n.kind];this.tell(`${q(`eye`)}<b>${n.name}</b>: ${r.name.toLowerCase()}`,r.danger?`bad`:`good`);break}case`breach`:{let n=e.caves[t.cave],r=n.kind;if(!s[r].danger){this.banner(n.name,`good`,r===`vault`?`Somebody left a chest in here.`:r===`mushrooms`?`3 dwarfs were living in here. There is room for 6 more.`:`The lost patrol joins you, and brings 40 gold.`);break}this.banner({lake:`The water is loose!`,lava:`The lava is loose!`,gas:`Bad air is leaking out!`,goblins:`Goblins!`,spiders:`Spiders!`,crypt:`The dead are awake!`,hoard:`The dragon is awake!`}[r],`bad`,n.name);break}case`raid`:this.banner(`Goblins are digging in`,`bad`,`They are coming for the hall.`);break;case`died`:this.tell(`${q(`skull`)}<b>${t.name}</b> ${t.how}.`,`bad`);break;case`nest`:this.banner(`Nest destroyed`,`good`);break;case`homeLost`:this.banner(`An outpost has fallen`,`bad`);break;case`slain`:t.kind===`dragon`&&this.banner(`The dragon is dead!`,`good`,`${a.dragon.gold} gold.`);break;case`level`:{let n=e.guards.find(e=>e.id===t.id);n&&this.tell(`${q(`guard`)}<b>${n.name}</b> is now a ${n.level===3?`champion`:`veteran`}.`,`good`);break}case`wave`:this.banner(`Wave ${t.n}`,`bad`,t.text.charAt(0).toUpperCase()+t.text.slice(1));break;case`held`:this.banner(`Wave ${t.n} held`,`good`,`${t.gold} gold.`);break;case`gate`:this.banner(`Another gate opens`,`bad`,`The next wave comes through it too.`);break;case`prize`:this.float(`+${t.gold}`,t.gold>=20?`coin much`:`coin`,t.x,t.y,.9,1.4,0,.8);break;case`ouch`:this.float(`-${t.gold}`,`coin bad`,t.x,t.y,1.2,1.2,0,.8);break;case`sign`:t.came||this.hint(`Nobody could find a way there.`)}}frame(e,t,n,r){let i=(e,t,n)=>{e.style.transform=`translate(${t.toFixed(1)}px, ${n.toFixed(1)}px)`};for(let a of this.floats){if(a.t+=n,a.t>=a.life){this.drop(a);continue}if(a.id){let t=e.miners.find(e=>e.id===a.id)??e.guards.find(e=>e.id===a.id);if(!t){a.t=a.life;continue}let n=y2.spot(t,r);a.x=n.x,a.y=n.z}let o=t.screen(a.x,a.y-a.rise*a.t,a.up);i(a.el,o.x,o.y),a.el.style.opacity=String(Math.min(1,(a.life-a.t)*4))}this.floats=this.floats.filter(e=>e.t<e.life);let a=innerWidth,o=innerHeight,c=new Set;for(let n of e.alarms.slice(0,8)){c.add(n.key);let r=this.pins.get(n.key);r||(r=document.createElement(`button`),r.innerHTML=`<i></i>${q(n.kind)}${n.kind===`dig`?q(`shout`):``}`,this.pins.set(n.key,r),J(`#pins`).append(r));let s=t.screen(n.x,n.y,n.kind===`dragon`?4.4:n.kind===`hall`?4:1.9),l=a-40,u=o-140,d=s.x>40&&s.x<l&&s.y>96&&s.y<u,f=d&&n.kind===`dig`&&!this.tool&&e.has(`shout`);if(r.className=`pin lv${n.level}${d?``:` far`}${f?` act`:``}`,f?(r.dataset.shout=`1`,r.dataset.say=`Press to shout here.`):(delete r.dataset.shout,delete r.dataset.say),r.dataset.x=String(n.x),r.dataset.y=String(n.y),d)i(r,s.x,s.y);else{let e=a/2,t=o/2,n=s.x-e,c=s.y-t,d=Math.min((n>0?l-e:e-40)/Math.max(1,Math.abs(n)),(c>0?u-t:t-96)/Math.max(1,Math.abs(c)));i(r,e+n*d,t+c*d),r.style.setProperty(`--turn`,`${Math.atan2(c,n)}rad`)}}for(let[e,t]of this.pins)c.has(e)||(t.remove(),this.pins.delete(e));for(let n of e.caves){let e=n.seen&&t.rig.dist<40?t.screen(n.x,n.y+n.r+.9):null,r=this.names.get(n.id);if(!e?.on){r&&(r.remove(),this.names.delete(n.id));continue}r||(r=document.createElement(`span`),this.names.set(n.id,r),J(`#names`).append(r));let a=n.sealed?`safe`:n.open?`open`:s[n.kind].danger?`bad`:`good`;r.className!==a&&(r.className=a,r.innerHTML=`${n.sealed?q(`tick`):``}${n.name}`),i(r,e.x,e.y)}this.bannerT>0&&(this.bannerT-=n)<=0&&(J(`#banner`).className=``),this.infoT>0&&(this.infoT-=n)<=0&&this.hintT<=0&&(J(`#info`).className=``),this.hintT>0&&(this.hintT-=n)<=0&&(J(`#info`).className=``);for(let e of this.news)e.t+=n,e.t>9&&e.el.classList.add(`old`)}slow(t,n,a){this.tipOf&&this.tip();let o=t.setup,s=(e,t)=>{T2(J(`#s-${e} b`),String(t))};s(`dwarfs`,`${t.miners.length}<small>/${t.room}</small>`),s(`guards`,t.guards.length),J(`#s-guards`).hidden=!t.has(`guard`)&&!t.guards.length,s(`gold`,t.gold),s(`score`,t.siege?this.held(t):t.score),s(`lost`,o.mayLose?`${t.lost}<small>/${o.mayLose}</small>`:t.lost),s(`time`,w2(o.secs?o.secs-t.time:t.time)),J(`#s-time`).classList.toggle(`low`,!!o.secs&&o.secs-t.time<30);let c=t.homes[0],l=c.hp/c.max;J(`#s-hall .life i`).style.width=`${l*100}%`,J(`#s-hall`).classList.toggle(`low`,l<.5);for(let n of e){if(!t.has(n.id))continue;let e=J(`[data-tool="${n.id}"]`),r=t.cool[n.id]??0,i=t.siege?t.price(n.id,0,0):n.cost;t.siege&&i&&T2(e.querySelector(`b`),String(i)),e.classList.toggle(`poor`,t.gold<i),e.style.setProperty(`--cool`,String(r>0?r/t.coolTime(n.id):0))}for(let e of r){if(!o.ups.includes(e.id))continue;let n=J(`[data-up="${e.id}"]`),r=t.ups[e.id],a=r>=e.most,s=i(e,r);T2(n.querySelector(`strong`),a?`Full`:String(s)),T2(n.querySelector(`.pips`),Array.from({length:e.most},(e,t)=>`<i class="${t<r?`on`:``}"></i>`).join(``)),n.classList.toggle(`poor`,a||t.gold<s)}J(`#ups`).classList.toggle(`can`,r.some(e=>o.ups.includes(e.id)&&t.ups[e.id]<e.most&&t.gold>=i(e,t.ups[e.id])));let u=t.goalDone(),d=g.find(e=>e.id===o.id),f=J(`#goals`),p=t.siege,m=t.fair;if(f.hidden=!u.length&&!a&&!p&&!m,p){let e=J(`#send`);J(`#undo`).hidden=!t.signs.length||!!t.over,e.hidden=p.on||p.t<2||!t.towers.length||!!t.over,T2(e,`Send them now <b>+${Math.round(p.t/2)}</b>${q(`gold`)}`),T2(f,`<h3>${p.on?`Wave ${p.wave}`:`Wave ${p.wave+1} in ${Math.ceil(p.t)}`}</h3><p><span>${p.on?`${t.foes.length+p.queue.length} monsters left`:`${it(p.wave+1).replace(/^./,e=>e.toUpperCase())}, from ${p.open===1?`one gate`:`${p.open} gates`}`}</span></p>${p.on||!n.roads.length?``:n.roads.some(e=>!e.length)?`<p class="bad">${q(`raid`)}<span>${n.roads.length>1?`One gate has no road`:`No road yet`}. They will dig straight at you.</span></p>`:`<p>${q(`gate`)}<span>Their road to the hall: ${n.roads.map(e=>e.length).join(` and `)} squares</span></p>`}${t.signs.length?`<p class="task">${q(`sign`)}<span>${t.signs.length} line${t.signs.length===1?``:`s`} to dig</span></p>`:``}`)}else m?T2(f,`<h3>${m.streak} in a row</h3><p><span>Every goblin pays</span><b>×${ht(m.streak)}</b></p>`):T2(f,`${u.length?`<h3>${o.name}</h3>`:``}${u.map(e=>`<p class="${e.done?`done`:``}">${e.done?q(`tick`):`<i class="dot"></i>`}<span>${e.text}</span><b>${e.want>1?`${e.have}/${e.want}`:``}</b></p>`).join(``)}${d&&u.length?`<p class="star ${t.lost>d.few?`gone`:``}">${q(`star`)}<span>${d.few?`Lose at most ${d.few}`:`Lose nobody`}</span><b>${t.lost}</b></p><p class="star ${t.time>d.quick?`gone`:``}">${q(`star`)}<span>Finish in ${w2(d.quick)}</span></p>`:``}${a?`<p class="task">${q(a.icon)}<span>${a.text}</span></p>`:``}`);let h=!matchMedia(`(pointer: coarse)`).matches&&!rn.learned.includes(`space`),_=(t.cool.shout??0)>0;this.pressing||T2(J(`#alarms`),t.alarms.slice(0,5).map((e,n)=>`<div class="warn"><button class="alarm lv${e.level}" data-x="${e.x}" data-y="${e.y}">${q(e.kind)}<span>${e.text}</span>${h&&!n?`<kbd>Space</kbd>`:``}</button>${e.kind===`dig`&&t.has(`shout`)?`<button class="do${_?` poor`:``}" data-shout="1" data-x="${e.x}" data-y="${e.y}" data-say="Shout there, without going." aria-label="Shout there">${q(`shout`)}</button>`:``}</div>`).join(``)),(this.mapT+=1)%2==0&&this.drawMap(t,n)}drawMap(e,t){let n=this.image.data,r=e.setup.dark;this.blink^=1;let i=(t,r,i)=>{let a=e.at(Math.round(t),Math.round(r))*4;n[a]=i[0],n[a+1]=i[1],n[a+2]=i[2]};for(let t=0;t<e.n;t++){let i=e.rock[t],a=t*4,o=e.shows(t),s=n4[i];D(i)?o?e.water[t]>.15?s=[60,150,230]:e.lava[t]>.05?s=[255,96,20]:e.gas[t]>.15&&(s=[160,200,60]):s=r?n4[T.DIRT]:[0,0,0]:e.braced[t]&&(s=[150,170,205]);let c=r&&!o&&!e.braced[t]?.4:1;n[a]=s[0]*c,n[a+1]=s[1]*c,n[a+2]=s[2]*c,n[a+3]=255}for(let t of e.miners)i(t.x,t.y,[120,255,120]);for(let t of e.guards)i(t.x,t.y,[255,255,255]);for(let t of e.foes)(e.shows(e.cell(t))||t.lead||t.kind===`sapper`)&&i(t.x,t.y,[255,40,40]);if(this.blink){for(let t of e.alarms)if(t.level>=3)for(let[n,r]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])t.x+n>0&&t.y+r>0&&t.x+n<e.w&&t.y+r<e.h&&i(t.x+n,t.y+r,[255,255,80])}this.map.putImageData(this.image,0,0);let a=t.rig,o=a.dist,s=o*t.aspect;this.map.strokeStyle=`rgba(255,243,220,.9)`,this.map.lineWidth=1,this.map.strokeRect(a.x-s/2,a.z-o/2,s,o)}holding(e,n,r,i,a,o,c,l,u){let d=(e,t=0)=>({html:e,id:-1,wait:t});if(c)return d(`${c.n?`<b>${e4(c.n,`square`)}</b><p>${c.on?`${c.gold} gold.`:`Taken away.`}</p>`:``}${c.why?`<p class="no">${c.why}</p>`:``}`);if(l.length)return d(`<b>${e4(l.length,`square`)}</b><p>Let go to put the sign up.</p>`);let f=n===`brace`?e.closable(r,i):null;if(f){let n=e.gapsOf(f).length,r=t.brace.cost,i=Math.min(n,Math.floor(e.gold/r));if(n)return d(`<b>Close ${f.seen?f.name:`this cave`}</b><p>${e4(n,`square`)}, ${n*r} gold.${f.seen?` Pays ${e.rimOf(f).length*s[f.kind].sealGold}.`:` Nobody knows what is inside.`}</p>${i<n?`<p class="no">${i?`You have gold for ${i}. Those nearest to a dwarf come first.`:`You need ${r} gold.`}</p>`:``}${u&&i?`<p>Press again to do it.</p>`:``}`)}let p=r>0&&i>0&&r<e.w-1&&i<e.h-1?e.refuse(n,r,i):null;if(p)return d(`<p class="no">${p}</p>`,.3);if(n===`shout`||n===`bomb`){let t=n===`shout`?e.shoutSize():2.5,a=e.miners.filter(e=>Math.hypot(e.x-r,e.y-i)<=t).length+(n===`bomb`?e.guards.filter(e=>Math.hypot(e.x-r,e.y-i)<=t).length:0);return d(a?n===`shout`?`<b>${e4(a,`dwarf`)} will hear it</b>`:`<p class="no">${e4(a,`dwarf`)} too close.${e.has(`shout`)?` You have 3 seconds to shout.`:``}</p>`:``)}let m=this.describe(e,r,i,a,o);return m.wait?d(``):m}describe(e,n,r,i,c){let l=(e,t,n)=>e.map(e=>{let n=y2.spot(e,1);return{u:e,d:Math.hypot(n.x-i,(n.z-t-c)*.8)}}).filter(e=>e.d<n).sort((e,t)=>e.d-t.d)[0]?.u,u=l(e.miners,.45,.6);if(u){let t=o[u.habit];return e.siege?{id:u.id,html:`<b>${u.name}</b><em>The digger</em><p>Digs along your lines, and goes home when they are done. Has dug ${u.dug}.</p>`}:{id:u.id,html:`<b>${u.name}</b>${t.name?`<em>${t.name}</em>`:``}<p>${t.text} ${u.dug?`Has dug ${u.dug}.`:`New here.`}</p>`}}let d=l(e.guards,.45,.6);if(d)return{id:d.id,html:`<b>${d.name}</b><em>${[`Guard`,`Veteran`,`Champion`][d.level-1]}</em><p>${Math.ceil(d.hp)} of ${Math.round(d.max)} health. ${d.kills?`${d.kills} monster${d.kills===1?``:`s`} beaten.`:``}</p>${this.tool?``:`<p class="how">Press to send this one somewhere.</p>`}`};if(!(n>=0&&r>=0&&n<e.w&&r<e.h))return{html:``,id:-1};let f=e.at(n,r),p=e.shows(f),m=e.rock[f],h=l(e.foes.filter(t=>e.shows(e.cell(t))),.4,.7);if(h)return{id:h.id,html:`<b>${a[h.kind].name}</b><em>${h.asleep?`Asleep`:`Awake`}</em><p>${Math.ceil(h.hp)} health. Hits for ${a[h.kind].hit}.</p>`};let g=(e,t=0)=>({html:e,id:-1,wait:t});if(m===T.HOME){let t=e.homes.find(e=>Math.abs(e.x-n)<=+!!e.hall&&Math.abs(e.y-r)<=+!!e.hall);return g(t?`<b>${t.hall?`The hall`:`Outpost`}</b><p>${Math.ceil(t.hp)} of ${t.max}. ${t.hall?`Keep water, lava and goblins away from it.`:`Shoots at monsters.`}</p>`:``)}let _=e.towers.find(e=>e.x===n&&e.y===r);if(_){let i=_.level,a=_.kind===`tap`?`Monsters walk at ${Math.round(ut(i)*100)}% speed.`:`Hits for ${lt(e,_.kind,i).toFixed(1)}${_.kind===`cannon`?`, and everyone around`:``}.`;return g(`<b>${t[_.kind].name}</b><em>Level ${i}</em><p>${a} Reaches ${ct(_.kind,i)} squares. ${i<3?`Press it with the same tool to make it better: ${e.price(_.kind,n,r)} gold.`:``}</p>`)}if(e.siege?.gates.some(e=>Math.abs(e.x-n)<=1&&Math.abs(e.y-r)<=1))return g(`<b>Gate</b><p>${e.siege.gates.findIndex(e=>Math.abs(e.x-n)<=1&&Math.abs(e.y-r)<=1)<e.siege.open?`They come from here.`:`Still shut. It opens in a later wave.`}</p>`);let v=e.cave[f]>=0?e.caves[e.cave[f]]:null;if(D(m)&&!p)return g(e.setup.dark?`<b>${E[T.DIRT].name}</b><p>You cannot see from here.</p>`:`<b>A cave</b><p>Nobody has looked inside yet. ${e.rimOf(v).some(t=>!e.braced[t]&&E[e.rock[t]].secs>0)?`It can be dug into.`:`It is closed all round.`}</p>`);if(e.nests.some(e=>Math.abs(e.x-n)<=1&&Math.abs(e.y-r)<=1))return g(`<b>Nest</b><p>Makes more monsters until guards or dynamite break it.</p>`);if(e.chests.some(e=>e.x===n&&e.y===r))return g(`<b>Chest</b><p>Dwarfs will fetch it once they can walk there.</p>`);if(D(m)&&e.lava[f]>.05)return g(`<b>Lava</b><p>Burns dwarfs and wooden walls.</p>`);if(D(m)&&e.water[f]>.1)return g(`<b>Water</b><p>${e.water[f]>.55?`Too deep to stand in.`:`Shallow.`}</p>`);if(D(m)&&e.gas[f]>.12)return g(`<b>Bad air</b><p>Do not breathe it. Do not light it.</p>`);if(v&&D(m)){let t=s[v.kind];return g(`<b>${v.name}</b><em>${t.name}</em>${v.sealed?`<p>Sealed.</p>`:v.open?``:t.danger?`<p>Pays ${e.rimOf(v).length*t.sealGold} gold when sealed.</p>`:`<p>Safe to dig into.</p>`}`)}return m===T.FLOOR?g(``):e.braced[f]?g(`<b>${E[m].name}</b><em>Braced</em><p>Nobody can dig here.</p>`,.6):g(`<b>${E[m].name}</b><p>${E[m].note}</p>`,.6)}label(e,t,n){let r=J(`#label`);if(r.hidden=!e,!e)return;T2(r,e);let i=r.offsetWidth,a=r.offsetHeight;r.style.transform=`translate(${Math.min(innerWidth-i-8,t+20)}px, ${n+a+26>innerHeight?n-a-14:n+22}px)`}},i4=900,a4=420,o4=24,Y=(e,t)=>e+Math.random()*(t-e),s4=class{group=new gc;bits=[];puffs=[];rings=[];bm;bc;pm;pa;pb;pg;rm;rg;ra;rb;m=new ps;q=new vo;e=new Cs;p=new V;s=new V;constructor(){let e=new Ef(.5,0);e.computeVertexNormals(),this.bc=new nf(new Float32Array(i4*4),4),this.bc.setUsage(ba),e.setAttribute(`iC`,this.bc),this.bm=new df(e,new dp({uniforms:vy,vertexShader:`attribute vec4 iC; varying vec4 vC; varying vec3 vP; varying vec3 vN; void main() { vC = iC; vec4 p = instanceMatrix * vec4(position, 1.0); vP = p.xyz; vN = normalize(mat3(instanceMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`${yy}${by} varying vec4 vC; varying vec3 vP; varying vec3 vN; void main() { gl_FragColor = vec4(lit(vC.rgb, vP, normalize(vN), vC.a), 1.0); }`}),i4),this.bm.frustumCulled=!1,this.group.add(this.bm);let t=e=>{let t=new _m,n=new tp(1,1);t.index=n.index,t.setAttribute(`position`,n.attributes.position);let r=new nf(new Float32Array(e*4),4),i=new nf(new Float32Array(e*4),4);return r.setUsage(ba),i.setUsage(ba),t.setAttribute(`iA`,r),t.setAttribute(`iB`,i),[t,r,i]};[this.pg,this.pa,this.pb]=t(a4),this.pm=new Td(this.pg,new dp({uniforms:vy,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:`attribute vec4 iA; attribute vec4 iB; varying vec2 vU; varying vec4 vB; varying vec3 vP; void main() { vU = position.xy * 2.0; vB = iB; vP = iA.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(iA.x + position.x * iA.w, iA.y, iA.z - position.y * iA.w, 1.0); }`,fragmentShader:`${yy} varying vec2 vU; varying vec4 vB; varying vec3 vP; void main() { float d = length(vU); if (d > 1.0) discard; float n = noise(vU * 2.2 + vP.xz); float a = smoothstep(1.0, 0.25, d + n * 0.35); float hot = step(1.0, vB.a), k = a * (vB.a - hot); vec3 c = mix(vB.rgb * (0.35 + mineLight(vP.xz) * 0.9), vB.rgb, hot); gl_FragColor = vec4(c * k, k * (1.0 - hot)); }`})),this.pm.frustumCulled=!1,this.pm.renderOrder=6,this.group.add(this.pm),[this.rg,this.ra,this.rb]=t(o4),this.rm=new Td(this.rg,new dp({uniforms:vy,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,vertexShader:`attribute vec4 iA; attribute vec4 iB; varying vec2 vU; varying vec4 vB; void main() { vU = position.xy * 2.0; vB = iB; gl_Position = projectionMatrix * viewMatrix * vec4(iA.x + position.x * iA.w * 2.2, 0.05, iA.z + position.y * iA.w * 2.2, 1.0); }`,fragmentShader:`varying vec2 vU; varying vec4 vB; void main() { float d = length(vU) * 1.1; float a = smoothstep(vB.a, 0.0, abs(d - 0.95)); gl_FragColor = vec4(vB.rgb * a, 1.0); }`})),this.rm.frustumCulled=!1,this.rm.renderOrder=7,this.group.add(this.rm)}clear(){this.bits=[],this.puffs=[],this.rings=[]}bit(e,t,n,r,i={}){this.bits.length>=i4&&this.bits.shift(),this.bits.push({x:e,y:t,z:n,vx:Y(-1.6,1.6),vy:Y(1.6,4),vz:Y(-1.6,1.6),t:0,life:Y(.5,.9),size:Y(.05,.13),glow:0,r:(r>>16)/255,g:(r>>8&255)/255,b:(r&255)/255,fall:12,floor:.03,spin:Y(-9,9),...i})}puff(e,t,n,r,i,a,o={}){this.puffs.length>=a4&&this.puffs.shift(),this.puffs.push({x:e,y:t,z:n,vx:Y(-.3,.3),vy:Y(.3,.9),vz:Y(-.3,.3),t:0,life:Y(.6,1.2),from:.3,to:1.1,a:.5,hot:0,r,g:i,b:a,...o})}ring(e,t,n,r,i=.6,a=.16){this.rings.length>=o4&&this.rings.shift(),this.rings.push({x:e,z:t,t:0,life:i,r:n,red:r[0],green:r[1],blue:r[2],wide:a})}chips(e,t,n,r,i=.6){for(let a=0;a<r;a++)this.bit(e+Y(-.35,.35),i+Y(-.2,.3),t+Y(-.35,.35),n)}dust(e,t,n=2){for(let r=0;r<n;r++)this.puff(e+Y(-.3,.3),.5,t+Y(-.3,.3),.55,.45,.36,{a:.3,to:1.3})}coins(e,t,n){for(let r=0;r<n;r++)this.bit(e+Y(-.2,.2),.8,t+Y(-.2,.2),0xffc93a,{vy:Y(3.4,6),glow:.55,size:Y(.09,.14),life:Y(.7,1.1),fall:11})}splash(e,t,n){for(let r=0;r<n;r++)this.bit(e+Y(-.4,.4),.5,t+Y(-.4,.4),0x9ad8ee,{vy:Y(2,5),size:Y(.05,.1),glow:.12})}embers(e,t,n){for(let r=0;r<n;r++)this.bit(e+Y(-.4,.4),.4,t+Y(-.4,.4),0xff8a2a,{vy:Y(1,3.4),fall:2,glow:2.6,size:Y(.04,.09),life:Y(.6,1.5)})}steam(e,t,n=2){for(let r=0;r<n;r++)this.puff(e+Y(-.4,.4),.7,t+Y(-.4,.4),.9,.95,1,{a:.42,to:1.8,vy:Y(.8,1.7),life:Y(.9,1.7)})}flame(e,t,n){this.puff(e,.6,t,2.6,1,.22,{hot:1,a:.85,from:.8,to:n?2.4:1.7,life:.42,vy:1}),this.puff(e,.6,t,3.2,2.3,.9,{hot:1,a:.7,from:.5,to:1,life:.26}),this.embers(e,t,n?5:2),n&&this.puff(e,1,t,.16,.14,.13,{a:.4,to:2.2,life:1.6,vy:1.2})}boom(e,t,n){this.ring(e,t,n*2.1,[3.2,1.8,.7],.5,.3);for(let r=0;r<16;r++){let r=Y(0,6.28),i=Y(0,n*.8);this.puff(e+Math.cos(r)*i,.8,t+Math.sin(r)*i,3,Y(.9,1.7),.3,{hot:1,a:.95,from:.9,to:Y(1.8,3),life:Y(.3,.6),vy:Y(.6,2)})}for(let r=0;r<20;r++){let r=Y(0,6.28),i=Y(0,n);this.puff(e+Math.cos(r)*i,1,t+Math.sin(r)*i,.22,.18,.16,{a:.6,from:1,to:Y(2.2,3.6),life:Y(1.2,2.6),vy:Y(.6,1.8),vx:Math.cos(r)*.9,vz:Math.sin(r)*.9})}for(let n=0;n<46;n++){let r=Y(0,6.28),i=Y(2,8);this.bit(e,.8,t,[8018492,6249062,9062954][n%3],{vx:Math.cos(r)*i,vz:Math.sin(r)*i,vy:Y(3,9),size:Y(.08,.26),life:Y(.8,1.6)})}this.embers(e,t,22)}update(e,t){let n=this.bm,r=0;for(let i of this.bits){if(i.t+=e,i.t>=i.life)continue;if(i.vy-=i.fall*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.vy<0&&i.fall>5){let e=t(i.x,i.z)+.04;i.y<e&&i.y>e-.9&&(i.y=e,i.vy=Math.abs(i.vy)*.35,i.vx*=.6,i.vz*=.6)}let a=Math.min(1,(1-i.t/i.life)*3)*i.size;this.e.set(i.t*i.spin,i.t*i.spin*.7,0),this.q.setFromEuler(this.e),n.setMatrixAt(r,this.m.compose(this.p.set(i.x,i.y,i.z),this.q,this.s.set(a,a,a))),this.bc.setXYZW(r,i.r,i.g,i.b,i.glow),r++}this.bits=this.bits.filter(e=>e.t<e.life),n.count=r,n.visible=r>0,n.instanceMatrix.needsUpdate=!0,this.bc.needsUpdate=!0,r=0;for(let t of this.puffs){if(t.t+=e,t.t>=t.life)continue;t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e;let n=t.t/t.life,i=t.a*Math.min(1,n*8)*(1-n);this.pa.setXYZW(r,t.x,t.y,t.z,t.from+(t.to-t.from)*(1-(1-n)**2)),this.pb.setXYZW(r,t.r,t.g,t.b,t.hot?1.0001+i:i*.99),r++}this.puffs=this.puffs.filter(e=>e.t<e.life),this.pg.instanceCount=r,this.pm.visible=r>0,this.pa.needsUpdate=!0,this.pb.needsUpdate=!0,r=0;for(let t of this.rings){if(t.t+=e,t.t>=t.life)continue;let n=t.t/t.life,i=(1-n)**1.4;this.ra.setXYZW(r,t.x,0,t.z,t.r*(.15+.85*(1-(1-n)**3))),this.rb.setXYZW(r,t.red*i,t.green*i,t.blue*i,t.wide),r++}this.rings=this.rings.filter(e=>e.t<e.life),this.rg.instanceCount=r,this.rm.visible=r>0,this.ra.needsUpdate=!0,this.rb.needsUpdate=!0}},c4=Object.keys(s),l4=20,u4=14,d4=(e,t,n)=>{let r=new tf(new Uint8Array(e*t*4),e,t,gr);return r.magFilter=r.minFilter=n?Tn:Sn,r.wrapS=r.wrapT=bn,r},f4=`varying vec2 vQ; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vQ = p.xz; gl_Position = projectionMatrix * viewMatrix * p; }`,p4=`${yy}
uniform sampler2D uKind; uniform sampler2D uFlow; varying vec2 vQ;
vec4 kindAt(vec2 c) { return floor(texture2D(uKind, (c + 0.5) / uMap) * 255.0 + 0.5); }
float solid(float id) { return step(1.5, id) * step(id, 14.5); }
// Stones packed together: x = distance to the nearest gap, y = which stone.
vec2 cobble(vec2 p) { vec2 i = floor(p), f = fract(p); float a = 9.0, b = 9.0, who = 0.0; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)), h = hash2(i + o); float d = length(o + 0.5 + (h - 0.5) * 0.8 - f); if (d < a) { b = a; a = d; who = h.x; } else if (d < b) b = d; } return vec2(b - a, who); }
vec3 oreColor(float k) { if (k < 5.5) return vec3(0.93, 0.37, 0.15); if (k < 6.5) return vec3(0.72, 0.80, 0.92); if (k < 7.5) return vec3(1.0, 0.70, 0.12); return vec3(0.25, 0.82, 1.0); }
vec3 dots(vec2 p, vec3 low, vec3 high, float n) { vec2 g = p * n, i = floor(g), f = fract(g) - 0.5; vec2 h = hash2(i); float r = 0.17 + 0.17 * h.x, d = length(f - (h - 0.5) * 0.3) - r; vec3 c = mix(low, high, smoothstep(0.05, -0.03, d)); return c * (1.0 + 0.22 * smoothstep(0.02, -0.12, length(f - (h - 0.5) * 0.3 + 0.08) - r * 0.6)); }
vec3 rock(float id, vec2 p, vec2 f, vec2 c, out float shine) {
  shine = 0.0; vec3 col; float h = hash1(c * 1.13 + 2.7);
  if (id < 2.5) col = dots(p, vec3(0.235, 0.130, 0.066), vec3(0.345, 0.205, 0.108), 4.0);
  else if (id < 3.5 || (id > 4.5 && id < 8.5)) { vec2 v = cobble(p * 2.0); col = mix(vec3(0.115, 0.108, 0.135), mix(vec3(0.235, 0.225, 0.275), vec3(0.30, 0.285, 0.335), v.y), smoothstep(0.03, 0.12, v.x)); }
  else if (id < 4.5) { vec2 v = cobble(p * 1.35 + 5.0); col = mix(vec3(0.045, 0.055, 0.095), mix(vec3(0.105, 0.125, 0.205), vec3(0.145, 0.165, 0.255), v.y), smoothstep(0.03, 0.10, v.x)); col += 0.05 * smoothstep(0.88, 1.0, sin((p.x + p.y) * 9.0 + h * 6.0)); }
  else if (id < 9.5) { vec2 v = cobble(p * 1.7 + 11.0); col = mix(vec3(0.20, 0.06, 0.035), vec3(0.095, 0.075, 0.08) * (0.8 + 0.5 * v.y), smoothstep(0.02, 0.09, v.x)); }
  else if (id < 10.5) { vec2 v = cobble(vec2(p.x + p.y, p.x - p.y) * 1.3); col = mix(vec3(0.32, 0.17, 0.52), mix(vec3(0.09, 0.045, 0.16), vec3(0.17, 0.08, 0.27), v.y), smoothstep(0.02, 0.07, v.x)); shine = 0.25 * step(0.8, v.y); }
  else col = vec3(0.036, 0.034, 0.046) * (0.8 + 0.5 * step(0.5, fract((p.x + p.y) * 1.5)));
  if (id > 4.5 && id < 8.5) {
    vec3 ore = oreColor(id);
    for (int k = 0; k < 5; k++) {
      vec2 q = vec2(0.5) + vec2(cos(float(k) * 2.4 + h * 6.28), sin(float(k) * 2.4 + h * 6.28)) * (k == 0 ? 0.0 : 0.27 + 0.05 * h);
      float r = 0.095 + 0.055 * hash1(c + float(k) * 3.1); vec2 e = f - q; vec3 o = ore;
      if (id > 7.5) { o = mod(float(k), 2.0) < 0.5 ? ore : vec3(1.0, 0.32, 0.78); e = abs(e); r *= 1.25; }
      float d = id > 7.5 ? (e.x * 1.25 + e.y * 0.8) - r : max(length(e), max(abs(e.x + e.y), abs(e.x - e.y)) * 0.78) - r;
      col = mix(col, vec3(0.05, 0.03, 0.03), smoothstep(0.055, 0.035, d));
      vec2 s = f - q; float up = smoothstep(0.06, -0.09, s.x + s.y);
      col = mix(col, o * (0.55 + 0.6 * up), smoothstep(0.012, -0.008, d));
      float tw = pow(max(0.0, sin(uTime * 1.3 + h * 40.0 + float(k) * 9.0)), 40.0);
      shine = max(shine, step(d, 0.0) * (0.10 + (id > 7.5 ? 0.20 : 0.0) + tw * 1.6));
    }
  }
  return col;
}
vec3 floorTile(vec2 p, vec2 f, vec2 c, float cave, float plaza) {
  float h = hash1(c * 0.91 + 6.1); vec3 col = dots(p + 0.37, vec3(0.565, 0.385, 0.235), vec3(0.455, 0.295, 0.170), 5.0) * (0.93 + 0.13 * h);
  col = mix(col, vec3(0.565, 0.385, 0.235) * (0.93 + 0.13 * h), 0.45);
  if (plaza > 0.5) { vec2 b = vec2(f.x * 2.0 + (f.y > 0.5 ? 0.5 : 0.0), f.y * 2.0), g = fract(b); float e = min(min(g.x, 1.0 - g.x), min(g.y, 1.0 - g.y)); col = mix(vec3(0.13, 0.13, 0.155), vec3(0.30, 0.30, 0.345) * (0.85 + 0.3 * hash1(floor(b) + c * 2.0)), smoothstep(0.03, 0.11, e)); }
  if (cave < 0.5) return col;
  if (cave < 1.5) col *= vec3(0.55, 0.72, 0.78); else if (cave < 2.5) col = dots(p, vec3(0.12, 0.055, 0.045), vec3(0.20, 0.08, 0.05), 4.0); else if (cave < 3.5) col = mix(col, vec3(0.30, 0.33, 0.12), 0.55);
  else if (cave < 4.5) col = dots(p, vec3(0.30, 0.215, 0.12), vec3(0.22, 0.15, 0.085), 4.0);
  else if (cave < 5.5) { col = vec3(0.235, 0.215, 0.25) * (0.9 + 0.2 * h); vec2 q = f - vec2(step(0.5, h), step(0.5, fract(h * 7.0))); float r = length(q), a = atan(q.y, q.x); col += 0.16 * step(r, 0.95) * max(smoothstep(0.02, 0.0, abs(fract(r * 4.0 - 0.15 * cos(a * 8.0)) - 0.5) - 0.02), smoothstep(0.03, 0.0, abs(sin(a * 4.0)) * r)); }
  else if (cave < 6.5) { vec2 g = fract(p * 1.0 + 0.5); float e = min(min(g.x, 1.0 - g.x), min(g.y, 1.0 - g.y)); col = mix(vec3(0.085, 0.075, 0.125), vec3(0.235, 0.215, 0.32) * (0.85 + 0.3 * h), smoothstep(0.02, 0.07, e)); }
  else if (cave < 7.5) col = mix(col, vec3(0.62, 0.47, 0.20), 0.45);
  else if (cave < 8.5) col = dots(p, vec3(0.10, 0.215, 0.185), vec3(0.15, 0.31, 0.24), 4.0);
  else if (cave > 9.5) { vec2 g = p * 4.0, i = floor(g); vec2 q = fract(g) - 0.5 - (hash2(i) - 0.5) * 0.4; col = mix(vec3(0.30, 0.18, 0.09), vec3(0.95, 0.66, 0.16), step(length(q), 0.24) * step(0.35, hash1(i + 4.0))); }
  return col;
}
void main() {
  vec2 p = vQ, c = floor(p + 0.5), f = p + 0.5 - c;
  vec4 k = kindAt(c);
  float id = k.r, cave = k.g, no = k.b / 100.0, flags = floor(k.a / 32.0), dmg = mod(k.a, 32.0) / 31.0;
  float plaza = mod(flags, 2.0), iron = step(1.5, mod(flags, 4.0));
  float iN = kindAt(c + vec2(0, -1)).r, iS = kindAt(c + vec2(0, 1)).r, iE = kindAt(c + vec2(1, 0)).r, iW = kindAt(c + vec2(-1, 0)).r;
  float sN = solid(iN), sS = solid(iS), sE = solid(iE), sW = solid(iW), me = solid(id);
  float wob = (noise(p * 7.0) - 0.5) * 0.06;
  vec3 col, glow = vec3(0.0); float shine = 0.0, amb = 0.62;
  if (id > 19.5) { col = vec3(0.004, 0.004, 0.008); gl_FragColor = vec4(col + (noise(p * 3.0 + uTime * 0.05) - 0.5) * 0.006, 1.0); return; }
  if (me > 0.5) {
    col = rock(id, p, f, c, shine);
    // Every square of rock has its own soft edge, so the grid can be read.
    float e = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y));
    col *= 0.80 + 0.20 * smoothstep(0.0, 0.07, e); col += 0.018 * (smoothstep(0.10, 0.05, f.y) + smoothstep(0.10, 0.05, f.x)) * step(0.03, e);
    // Dark lip where the rock ends.
    float d = 9.0;
    if (sE < 0.5) d = min(d, 1.0 - f.x); if (sW < 0.5) d = min(d, f.x); if (sN < 0.5) d = min(d, f.y); if (sS < 0.5) d = min(d, 1.0 - f.y);
    if (sN > 0.5 && sE > 0.5 && solid(kindAt(c + vec2(1, -1)).r) < 0.5) d = min(d, length(vec2(1.0 - f.x, f.y))); if (sN > 0.5 && sW > 0.5 && solid(kindAt(c + vec2(-1, -1)).r) < 0.5) d = min(d, length(f));
    if (sS > 0.5 && sE > 0.5 && solid(kindAt(c + vec2(1, 1)).r) < 0.5) d = min(d, length(1.0 - f)); if (sS > 0.5 && sW > 0.5 && solid(kindAt(c + vec2(-1, 1)).r) < 0.5) d = min(d, length(vec2(f.x, 1.0 - f.y)));
    d += wob;
    col = mix(col, col * 1.55 + 0.03, smoothstep(0.25, 0.19, d)); col = mix(col, vec3(0.030, 0.017, 0.012), smoothstep(0.125, 0.095, d));
    // Cracks spread as somebody digs.
    if (dmg > 0.01) { vec2 v = cobble(p * 3.0 + 40.0); float r = length(f - 0.5) * 1.3; float crack = smoothstep(0.10, 0.03, v.x) * step(r, dmg * 1.25); col = mix(col, vec3(0.02, 0.012, 0.01), crack); col *= 1.0 - 0.25 * dmg; }
    if (iron > 0.5) {
      float b = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)), x = min(abs(f.x - f.y), abs(f.x + f.y - 1.0)) * 0.707, bar = min(b - 0.045, x + 0.02);
      vec3 steel = vec3(0.42, 0.47, 0.56) * (0.85 + 0.25 * noise(p * 9.0)); steel *= 0.72 + 0.5 * smoothstep(0.02, 0.0, abs(b - 0.045)) + 0.28 * step(x, 0.02);
      col = mix(col, vec3(0.03), smoothstep(0.125, 0.105, bar)); col = mix(col, steel, smoothstep(0.09, 0.075, bar)); vec2 q = abs(f - 0.5) - 0.41; col = mix(col, vec3(0.8, 0.85, 0.95), smoothstep(0.045, 0.03, length(q)));
      shine = 0.0;
    }
  } else {
    col = floorTile(p, f, c, cave, plaza); amb = 0.60;
    float e = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)); col *= 0.93 + 0.07 * smoothstep(0.0, 0.05, e);
    // Shade along the walls.
    float sh = 1.0; if (sW > 0.5) sh *= 0.62 + 0.38 * smoothstep(0.0, 0.22, f.x + wob); if (sE > 0.5) sh *= 0.78 + 0.22 * smoothstep(0.0, 0.14, 1.0 - f.x + wob); if (sS > 0.5) sh *= 0.8 + 0.2 * smoothstep(0.0, 0.12, 1.0 - f.y + wob); if (sN > 0.5) sh *= 0.5 + 0.5 * smoothstep(0.28, 0.58, f.y + wob);
    col *= sh;
    if (id > 0.5) { float r = max(abs(f.x - 0.5), abs(f.y - 0.5)) + wob * 0.6; col = mix(col, vec3(0.16, 0.10, 0.07) , smoothstep(0.47, 0.42, r)); col = mix(col, vec3(0.006, 0.005, 0.008), smoothstep(0.38, 0.30, r)); }
    // Water and lava, square by square.
    vec4 q = texture2D(uFlow, (c + 0.5) / uMap); float w = q.r, l = q.g, lev = max(w, l);
    if (lev > 0.02) {
      float blot = 0.10 + 0.78 * noise(p * 3.3), m = smoothstep(blot - 0.05, blot + 0.05, lev * 3.3);
      float dry = 9.0; for (int s = 0; s < 4; s++) { vec2 o = s == 0 ? vec2(1, 0) : s == 1 ? vec2(-1, 0) : s == 2 ? vec2(0, 1) : vec2(0, -1); vec4 z = textureLod(uFlow, (c + o + 0.5) / uMap, 0.0); float side = s == 0 ? 1.0 - f.x : s == 1 ? f.x : s == 2 ? 1.0 - f.y : f.y; float rk = s == 0 ? sE : s == 1 ? sW : s == 2 ? sS : sN; if (max(z.r, z.g) < 0.05 && rk < 0.5) dry = min(dry, side); }
      vec3 wet; float t = uTime;
      if (l > w) {
        float a = noise(p * 1.7 + vec2(t * 0.14, -t * 0.1)), b = noise(p * 4.0 - vec2(t * 0.2, t * 0.13) + a * 2.0), crust = smoothstep(0.42, 0.66, a * 0.5 + b * 0.5 + (0.3 - min(l, 0.3)) * 0.7);
        wet = mix(mix(vec3(1.25, 0.24, 0.03), vec3(1.7, 0.72, 0.10), smoothstep(0.5, 0.25, b)), vec3(0.17, 0.035, 0.02), crust); wet = mix(wet, vec3(1.9, 1.0, 0.25), smoothstep(0.14, 0.05, dry + wob));
        glow = wet * m; col = mix(col, vec3(0.0), m);
      } else {
        wet = mix(vec3(0.13, 0.45, 0.58), vec3(0.035, 0.17, 0.36), smoothstep(0.03, 0.42, q.b)); float e2 = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)); wet *= 0.94 + 0.06 * smoothstep(0.0, 0.05, e2);
        float web = abs(noise(p * 2.3 + vec2(t * 0.35, -t * 0.22) + noise(p * 1.1 - t * 0.2)) - 0.5); wet += vec3(0.20, 0.33, 0.36) * smoothstep(0.05, 0.02, web) * smoothstep(0.35, 0.6, noise(p * 1.3 + 9.0 + t * 0.1));
        wet = mix(wet, vec3(0.75, 0.93, 0.97), smoothstep(0.13, 0.06, dry + wob + 0.02 * sin(t * 3.0 + p.x * 4.0 + p.y * 3.0)));
        col = mix(col, wet * mix(1.0, sh, 0.6), m * 0.92);
      }
    }
    // The cut face of the rock above, like looking a little way into the tunnel.
    if (sN > 0.5) {
      float hgt = 0.30 + wob * 0.5; if (f.y < hgt) { float s2; vec3 fc = rock(iN, p, vec2(f.x, 0.3), c + vec2(0, -1), s2); col = fc * (1.05 - 1.35 * f.y) * 0.8; if (iN > 13.5) col *= 1.6; glow = vec3(0.0); shine = 0.0; } col = mix(col, vec3(0.03, 0.017, 0.012), smoothstep(0.035, 0.015, abs(f.y - hgt)));
    }
  }
  vec3 light = mineLight(p);
  vec3 a3 = mix(vec3(0.93, 0.92, 1.08) * amb, vec3(0.035, 0.035, 0.05), uDark);
  vec3 o = col * (a3 + light * (me > 0.5 ? 0.55 : 0.85)) + col * shine * mix(1.0, min(1.0, light.r * 1.5), uDark) + glow;
  if (no > 0.0) { float st = smoothstep(0.30, 0.36, abs(fract((p.x + p.y) * 1.0) - 0.5)); o = mix(o, vec3(0.62, 0.07, 0.05), st * min(1.0, no) * 0.42); }
  gl_FragColor = vec4(o, 1.0);
}`,m4=`${yy} uniform sampler2D uGas; varying vec2 vQ;
void main() {
  float g = texture2D(uGas, (vQ + 0.5) / uMap).r; if (g < 0.02) discard;
  float t = uTime * 0.25; vec2 q = vQ * 0.8; float n = noise(q + vec2(t, -t)) * 0.6 + noise(q * 2.4 - vec2(t * 1.4, t * 0.6)) * 0.4, puff = smoothstep(0.30, 0.62, n + g * 0.22);
  gl_FragColor = vec4(mix(vec3(0.22, 0.32, 0.05), vec3(0.66, 0.84, 0.20), smoothstep(0.4, 0.8, n)) * mix(0.85, 0.35, uDark), smoothstep(0.0, 0.4, g) * (0.22 + 0.5 * puff));
}`,h4=class{group=new gc;gas=null;kind;flow;foul;level;setGame(e){for(let e of this.group.children)e.geometry.dispose(),e.material.dispose();this.group.clear();for(let e of[this.kind,this.flow,this.foul])e?.dispose();this.kind=d4(e.w,e.h,!1),this.flow=d4(e.w,e.h,!1),this.foul=d4(e.w,e.h,!0),this.level=new Float32Array(e.n*3),vy.uKind.value=this.kind,vy.uFlow.value=this.flow,vy.uGas.value=this.foul,vy.uMap.value.set(e.w,e.h);let t=new Td(new tp(e.w+120,e.h+120).rotateX(-Math.PI/2),new dp({uniforms:vy,vertexShader:f4,fragmentShader:p4}));t.position.set(e.w/2-.5,0,e.h/2-.5),t.frustumCulled=!1,this.group.add(t);let n=this.gas=new Td(new tp(e.w,e.h).rotateX(-Math.PI/2),new dp({uniforms:vy,vertexShader:f4,fragmentShader:m4,transparent:!0,depthWrite:!1,depthTest:!1}));n.position.copy(t.position),n.renderOrder=5,n.visible=!1,n.frustumCulled=!1,this.group.add(n)}update(e,t){let{n,w:r}=e,i=e.setup.dark,a=this.kind.image.data,o=this.flow.image.data,s=this.foul.image.data,c=this.level,l=1-Math.exp(-t*10),u=!1;for(let t=0;t<n;t++){let n=e.rock[t],d=t*4,f=e.cave[t],p=f>=0?e.caves[f]:null,m=D(n)&&!e.known[t]&&(i||!!p&&!p.seen),h=!m;a[d]=m?i?T.DIRT:l4:n===T.HOME||n===T.WALL||n===T.BLOCK?T.FLOOR:n===T.TOWER?T.STONE:n===T.EDGE?u4:n,a[d+1]=p&&h&&D(n)?c4.indexOf(p.kind)+1:0;let g=e.noDig[t]-e.time;a[d+2]=g>0?Math.min(100,g*30):0;let _=t%r-e.hx,v=Math.floor(t/r)-e.hy,y=+(Math.hypot(_*.92,v)<3.6);a[d+3]=(y+(e.braced[t]?2:0))*32+Math.min(31,Math.round(Math.min(1,D(n)?0:e.dmg[t])*31));let b=t*3;c[b]+=((h?e.water[t]:0)-c[b])*l,c[b+1]+=((h?e.lava[t]:0)-c[b+1])*l,c[b+2]+=((h?e.gas[t]:0)-c[b+2])*l,o[d]=Math.min(255,c[b]*255),o[d+1]=Math.min(255,c[b+1]*255),o[d+2]=Math.min(255,Math.max(c[b],c[b+1])/8*255),o[d+3]=255,s[d]=Math.min(255,c[b+2]*140),s[d]>3&&(u=!0)}this.kind.needsUpdate=!0,this.flow.needsUpdate=!0,this.foul.needsUpdate=!0,this.gas.visible=u}},g4=[1,.56,.22],_4=[1,.66,.34],v4=[1.35,.36,.07],y4=[2.4,1.3,.45],b4=[.42,.32,.17],x4={lake:[.05,.2,.32],gas:[.2,.3,.05],mushrooms:[.1,.5,.46],crypt:[.26,.18,.55],spiders:[.16,.2,.14],vault:[.5,.36,.12],hoard:[.55,.36,.1],lost:[.4,.26,.12],goblins:[.2,.11,.04]},S4=class{a=new Float32Array;show=new Float32Array;thru=new Float32Array;tex=null;t=0;setGame(e){this.a=new Float32Array(e.n*3),this.show=new Float32Array(e.n*3),this.thru=new Float32Array(e.n),this.t=0,this.tex?.dispose();let t=this.tex=new tf(new Uint8Array(e.n*4),e.w,e.h,gr);t.magFilter=t.minFilter=Tn,vy.uLight.value=t;for(let t=0;t<12;t++)this.update(e,1)}put(e,t,n){let r=this.a,i=e*3;t[0]*n>r[i]&&(r[i]=t[0]*n),t[1]*n>r[i+1]&&(r[i+1]=t[1]*n),t[2]*n>r[i+2]&&(r[i+2]=t[2]*n)}update(e,t){if(this.t-=t,this.t>0)return;this.t=.08;let{w:n,n:r}=e,i=this.a,a=e.setup.dark,o=this.thru;i.fill(0);for(let t=0;t<r;t++){let n=e.rock[t],r=D(n);if(o[t]=r?.86:n===T.HOME?.9:.5,r&&!e.shows(t)){o[t]=.5;continue}e.torch[t]&&this.put(t,g4,e.water[t]>.5?0:.98),e.lava[t]>.03&&this.put(t,v4,Math.min(1,.35+e.lava[t])),e.fire[t]>0&&this.put(t,y4,1),e.burn[t]>0&&this.put(t,y4,.7),e.gas[t]>.1&&this.put(t,x4.gas,Math.min(1,e.gas[t])),n===T.GEM&&!a&&this.put(t,[.1,.22,.34],1);let i=e.cave[t];if(i>=0&&r){let n=e.caves[i].kind,r=x4[n];r&&!(n===`lake`&&e.water[t]<.05)&&n!==`gas`&&this.put(t,r,1)}}for(let t of e.homes)this.put(e.at(t.x,t.y),_4,t.hall?1.12:1);for(let t of e.nests)e.shows(e.at(t.x,t.y))&&this.put(e.at(t.x,t.y),t.kind===`goblin`?[1.15,.5,.14]:[.3,.36,.22],1);for(let t of e.miners)this.put(e.cell(t),b4,t.wet>.5?.4:1);for(let t of e.guards)this.put(e.cell(t),b4,1.15);for(let t of e.towers)this.put(e.at(t.x,t.y),b4,1);if(e.siege&&e.siege.gates.forEach((t,n)=>this.put(e.at(t.x,t.y),n<e.siege.open?[1.3,.3,.14]:[.16,.14,.2],e.siege.on?1:.7)),e.fair)for(let t=2;t<n-1;t+=3)for(let n of[2,5,8,12])this.put(e.at(t,n),_4,.95);for(let t of e.bombs)this.put(e.at(t.x,t.y),y4,.3+.3*Math.sin(e.time*20)**2);let s=(e,t,n)=>{let r=e*3,a=t*3,s=n*o[e];i[a]*s>i[r]&&(i[r]=i[a]*s),i[a+1]*s>i[r+1]&&(i[r+1]=i[a+1]*s),i[a+2]*s>i[r+2]&&(i[r+2]=i[a+2]*s)};for(let e=0;e<2;e++){for(let e=n+1;e<r-n-1;e++)s(e,e-1,1),s(e,e-n,1),s(e,e-n-1,.93),s(e,e-n+1,.93);for(let e=r-n-2;e>n;e--)s(e,e+1,1),s(e,e+n,1),s(e,e+n+1,.93),s(e,e+n-1,.93)}let c=this.show,l=this.tex.image.data;for(let e=0;e<r*3;e++)c[e]+=(i[e]-c[e])*.38;for(let e=0;e<r;e++)l[e*4]=Math.min(255,Math.sqrt(c[e*3]/2.6)*255),l[e*4+1]=Math.min(255,Math.sqrt(c[e*3+1]/2.6)*255),l[e*4+2]=Math.min(255,Math.sqrt(c[e*3+2]/2.6)*255),l[e*4+3]=255;this.tex.needsUpdate=!0}},C4=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,w4=`varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float first;
void main() {
  vec3 a = texture2D(tex, vUv).rgb * 4.0;
  a += texture2D(tex, vUv + px * vec2(-1.0, -1.0)).rgb + texture2D(tex, vUv + px * vec2(1.0, -1.0)).rgb + texture2D(tex, vUv + px * vec2(-1.0, 1.0)).rgb + texture2D(tex, vUv + px).rgb;
  a /= 8.0;
  gl_FragColor = vec4(min(a, vec3(24.0)), 1.0);
}`,T4=`varying vec2 vUv; uniform sampler2D tex;
void main() { vec3 c = texture2D(tex, vUv).rgb; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(1.0, 2.2, l), 1.0); }`,E4=`varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float gain;
void main() {
  vec3 a = texture2D(tex, vUv + px * vec2(-1.0, 0.0)).rgb + texture2D(tex, vUv + px * vec2(1.0, 0.0)).rgb + texture2D(tex, vUv + px * vec2(0.0, 1.0)).rgb + texture2D(tex, vUv + px * vec2(0.0, -1.0)).rgb;
  a = a * 2.0 + texture2D(tex, vUv + px * vec2(-0.5, 0.5)).rgb + texture2D(tex, vUv + px * vec2(0.5, 0.5)).rgb + texture2D(tex, vUv + px * vec2(0.5, -0.5)).rgb + texture2D(tex, vUv + px * vec2(-0.5, -0.5)).rgb;
  gl_FragColor = vec4(a / 12.0 * gain, 1.0);
}`,e3=`varying vec2 vUv; uniform sampler2D tex; uniform sampler2D glow; uniform sampler2D soft; uniform float lens; uniform float uFlash; uniform vec3 tint;
vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main() {
  vec3 c = texture2D(tex, vUv).rgb;
  c = mix(c, texture2D(soft, vUv).rgb, smoothstep(0.3, 0.62, abs(vUv.y - 0.48)) * lens);
  c += texture2D(glow, vUv).rgb * 0.55;
  c = mix(c, c * vec3(0.9, 0.3, 0.26) + vec3(0.42, 0.03, 0.01), uFlash * smoothstep(0.46, 0.78, length(vUv - 0.5)));
  vec2 v = vUv - 0.5; c *= 1.0 - dot(v, v) * 0.55;
  c = aces(c * tint);
  float l = dot(c, vec3(0.3, 0.59, 0.11));
  c = mix(vec3(l), c, 1.12);
  c = pow(max(c, 0.0), vec3(1.0 / 2.2));
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  gl_FragColor = vec4(c, 1.0);
}`,t3=class{main;chain=[];half;pick;cam=new gm(-1,1,1,-1,0,1);quad=new Td(new tp(2,2));scene=new Tc;down;up;pickM;final;bloom=!0;r;constructor(e,t){this.r=e;let n=(e=0)=>new us(4,4,{type:cr,samples:e,depthBuffer:e>=0&&e!==-1});this.main=n(t),this.half=n(),this.pick=n();for(let e=0;e<5;e++)this.chain.push(n());let r=(e,t,n=0)=>new dp({vertexShader:C4,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,blending:n});this.down=r(w4,{tex:{value:null},px:{value:new B},first:{value:0}}),this.pickM=r(T4,{tex:{value:null}}),this.up=r(E4,{tex:{value:null},px:{value:new B},gain:{value:1}},2),this.final=r(e3,{tex:{value:null},glow:{value:null},soft:{value:null},lens:{value:0},uFlash:{value:0},tint:{value:new V(1,1,1)}}),this.quad.frustumCulled=!1,this.scene.add(this.quad)}size(e,t){this.main.setSize(e,t);let n=Math.max(2,e>>1),r=Math.max(2,t>>1);this.half.setSize(n,r),this.pick.setSize(n,r);for(let e of this.chain)n=Math.max(2,n>>1),r=Math.max(2,r>>1),e.setSize(n,r)}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}shrink(e,t){this.down.uniforms.tex.value=e.texture,this.down.uniforms.px.value.set(1/e.width,1/e.height),this.pass(this.down,t)}render(e,t){let n=this.r;n.setRenderTarget(this.main),n.clear(),n.render(e,t);let r=n.autoClear;this.shrink(this.main,this.half),n.autoClear=!1,this.pickM.uniforms.tex.value=this.half.texture,this.pass(this.pickM,this.pick);let i=this.pick,a=this.bloom?this.chain.length:2;for(let e=0;e<a;e++)this.shrink(i,this.chain[e]),i=this.chain[e];for(let e=a-2;e>=-1;e--){let t=e<0?this.pick:this.chain[e];this.up.uniforms.tex.value=i.texture,this.up.uniforms.px.value.set(1/i.width,1/i.height),this.up.uniforms.gain.value=.85,this.pass(this.up,t),i=t}this.shrink(this.half,this.chain[0]);let o=this.final.uniforms;o.tex.value=this.main.texture,o.glow.value=this.pick.texture,o.soft.value=this.chain[0].texture,this.pass(this.final,null),n.autoClear=r}},n3=9067056,r3=7029797,i3=9275542,a3=5989492,o3=0xf0b429,s3={torch:()=>new xy().add(G(.035,.025,5),r3,0,.42,0,1,.42,1,.28).on(0,0,3.2).add(K(0),0xffa63a,0,.7,.08,.075,.12,.075).add(K(0),0xffe08a,0,.67,.08,.045,.07,.045).build(),wall:()=>{let e=new xy;for(let t=0;t<5;t++)e.box(t%2?n3:0x9a6838,-.4+t*.2,.5,0,.19,1.06+t%3*.08,.3,0,0,0,.05);e.box(r3,0,.3,.18,1.04,.13,.07).box(r3,0,.8,.18,1.04,.13,.07).box(r3,0,.3,-.18,1.04,.13,.07).box(r3,0,.8,-.18,1.04,.13,.07);for(let t of[-.4,0,.4])e.add(K(0),a3,t,.8,.23,.035).add(K(0),a3,t,.35,.23,.035);return e.build()},block:()=>{let e=new xy;for(let t=0;t<4;t++)for(let n=0;n<2;n++)e.box(t%2===n?i3:8025477,-.26+n*.52+(t%2?.05:-.05),.15+t*.28,0,.5,.26,.96,0,0,0,.05);return e.box(a3,0,.6,0,1.06,.1,1.02).build()},chest:()=>new xy().box(8079908,0,.17,0,.62,.3,.42).add(G(.21,.21,8),9262889,0,.32,0,1,.62,1,0,0,Math.PI/2).box(o3,.24,.24,0,.06,.44,.46).box(o3,-.24,.24,0,.06,.44,.46).on(0,0,.5).box(0xffd04a,0,.3,.22,.12,.13,.05).build(),den:()=>{let e=new xy().add(Cy(7),8018488,0,.5,0,.62,1.05,.62,0,0,0,.08).add(Cy(7),9851182,0,.78,0,.36,.6,.36).box(1708048,0,.24,.5,.28,.44,.1,-.3);for(let t=0;t<6;t++)e.add(Cy(4),0xe6dcc0,Math.cos(t)*.68,.2,Math.sin(t)*.68,.05,.42,.05,Math.sin(t)*.4,0,-Math.cos(t)*.4);return e.add(K(0),0xe6dcc0,0,1.12,0,.13,.12,.13).on(0,0,3).add(K(0),0xff8a2a,.7,.12,.5,.13,.2,.13).build()},eggs:()=>{let e=new xy;for(let t=0;t<6;t++)e.add(K(1),t%2?0xe9e6ee:0xd3cddd,Math.cos(t*1.1)*.33*!!t,.22+(t?0:.2),Math.sin(t*1.1)*.33*!!t,.22,.29,.22);for(let t=0;t<7;t++)e.box(0xf5f2ff,Math.cos(t*.9)*.6,.35,Math.sin(t*.9)*.6,.02,.02,1,.5,-t*.9+1.57);return e.on(0,0,.8).add(K(0),0xb04a7a,0,.45,.16,.07).build()},shroom:()=>new xy().add(G(.06,.09,6),0xe6dcc6,0,.18,0,1,.36,1).on(0,0,.75).add(K(1),3520678,0,.4,0,.24,.14,.24).add(K(0),0xbff5e4,.1,.5,.06,.045).add(K(0),0xbff5e4,-.09,.51,-.05,.035).on(0).add(G(.035,.05,5),0xe6dcc6,.24,.09,.14,1,.18,1).on(0,0,.75).add(K(0),4902072,.24,.2,.14,.12,.075,.12).build(),tomb:()=>new xy().box(7828362,0,.13,0,.5,.26,.92,0,0,0,.03).box(9210016,0,.29,0,.58,.08,1,0,.06).box(0xb0a9c8,0,.35,-.12,.08,.05,.5).box(0xb0a9c8,0,.35,-.2,.28,.05,.08).build(),pile:()=>{let e=new xy().add(Cy(11),0x9a5f10,0,.1,0,.6,.26,.56,0,0,0,.1).add(Cy(9),0xc98a1c,.05,.2,0,.4,.3,.38,0,0,0,.1);for(let t=0;t<26;t++){let n=t*2.4,r=.1+.46*Math.sqrt(t/26);e.add(G(.085,.085,7),[0xffd95e,0xe8a828,0xfff0a0][t%3],Math.cos(n)*r,.36-r*.52,Math.sin(n)*r,1,.045,1,(t2(t)-.5)*1.4,0,(t2(t+1)-.5)*1.4)}return e.build()},camp:()=>new xy().add(Cy(4),0x9c8a5a,0,.3,0,.5,.6,.5,0,.78).box(2365972,0,.18,.33,.2,.3,.1,-.35).on(0,0,3).add(K(0),0xff9a3a,.62,.12,.3,.1,.16,.1).build(),sign:()=>new xy().add(G(.06,.06,5),r3,0,.6,0,1,1.2,1).on(0,0,.32).box(0xf3d9a0,.05,1.3,0,.95,.1,.44).add(G(1,1,3),0xf3d9a0,.72,1.3,0,.44,.1,.5,0,Math.PI/2).on(0,0,.1).box(0xa03a22,.05,1.36,0,.8,.03,.12).build(),bomb:()=>{let e=new xy;for(let[t,n]of[[-.12,0],[.12,0],[0,.19]])e.add(G(.1,.1,8),0xd23a2c,t,1,n,1,.52,1).add(G(.102,.102,8),0xf2e6c8,t,1.08,n,1,.07,1);return e.box(3811872,0,1,.06,.52,.09,.42).on(0,0,4).add(K(0),0xffdf6a,0,1.42,.05,.08).build()},gate:()=>new xy().add(wy(.16,6,22),7301756,0,.12,0,1.18,1.18,1,Math.PI/2).add(wy(.05,5,22),a3,0,.2,0,.86,.86,1,Math.PI/2).box(9275542,1.2,.15,0,.34,.3,.44).box(9275542,-1.2,.15,0,.34,.3,.44).box(9275542,0,.15,1.2,.44,.3,.34).box(9275542,0,.15,-1.2,.44,.3,.34).build(),glow:()=>new xy().on(0,0,2.4).add(G(.86,.86,20),0xc8281a,0,.03,0,1,.04,1).add(G(.5,.5,16),0xff7a3a,0,.05,0,1,.04,1).build(),tapkeg:()=>new xy().box(i3,0,.14,0,.92,.28,.92,0,0,0,.04).add(G(.36,.36,12),0xa8703a,0,.62,0,1,.74,1).add(G(.385,.385,12),a3,0,.42,0,1,.07,1).add(G(.385,.385,12),a3,0,.84,0,1,.07,1).box(o3,0,.5,.42,.1,.1,.22).box(o3,0,.6,.46,.05,.16,.05).on(0,0,.4).add(K(1),0xfff6e4,0,1.02,0,.33,.12,.33).add(K(0),0xfff6e4,.2,1.06,.1,.13).add(K(0),0xfff6e4,-.16,1.07,.12,.11).build(),mount:()=>new xy().box(i3,0,.16,0,.94,.32,.94,0,0,0,.04).box(8025477,0,.42,0,.7,.26,.7,0,.4,0,.03).build(),barrel:()=>new xy().add(G(.2,.29,10),4146774,0,.2,.18,1,.92,1,Math.PI/2-.35).add(G(.24,.24,10),o3,0,.36,.6,1,.12,1,Math.PI/2-.35).add(K(1),4146774,0,.06,-.24,.29).add(G(.2,.2,8),n3,.33,0,0,1,.1,1,0,0,Math.PI/2).add(G(.2,.2,8),n3,-.33,0,0,1,.1,1,0,0,Math.PI/2).build(),pip:()=>new xy().on(0,0,.9).add(new ep(1),0xffd35a,0,0,0,.11,.11,.11).build(),pie:()=>new xy().add(G(.34,.24,12),0xc98a48,0,0,0,1,.16,1).add(G(.3,.3,12),0xf0c878,0,.09,0,1,.05,1).add(K(0),0xc8283a,0,.14,0,.1).add(K(0),0xc8283a,.16,.12,.08,.06).add(K(0),0xc8283a,-.15,.12,.09,.06).build(),axe:()=>new xy().box(n3,0,0,0,.09,.09,1).box(0xc9d3e6,.18,0,.36,.36,.07,.34).box(0xeef3fb,.36,0,.36,.08,.05,.42).build(),flag:()=>new xy().add(G(.03,.03,5),0xd8c9a8,0,.8,0,1,1.6,1).on(0,0,.3).box(0xb03a48,.24,1.38,0,.46,.34,.03,0,0,0,.06).box(0xf0c04a,.24,1.38,.02,.14,.14,.02,0,0,.78).build()},c3={torch:1200,wall:600,block:400,chest:40,den:16,eggs:16,shroom:240,tomb:60,pile:60,camp:12,sign:14,bomb:40,flag:60,gate:4,glow:4,tapkeg:60,mount:200,barrel:80,pip:400,axe:12,pie:12};function l3(){let e=new xy;e.box(7170168,0,.2,0,3.1,.4,3.1,0,0,0,.04).box(0x9a7a52,0,.95,0,2.5,1.2,2.3);for(let t of[-1.25,1.25])for(let n of[-1.15,1.15])e.add(G(.16,.2,6),8222600,t,.95,n,1,1.7,1).add(Cy(6),o3,t,1.95,n,.17,.3,.17);for(let t of[1,-1])for(let n=0;n<6;n++)for(let r=0;r<9;r++)e.box([6041384,6763819,5319205][(r*7+n*5)%3],-1.36+r*.34+(n%2?.08:-.08),1.52+n*.2,t*(1.42-n*.245),.32,.1,.42,t*.68,0,0,.04);return e.box(r3,0,2.66,0,3.2,.2,.24).add(Cy(5),0xf2ead8,1.75,2.9,0,.1,.6,.1,0,0,-.5).add(Cy(5),0xf2ead8,-1.75,2.9,0,.1,.6,.1,0,0,.5),e.box(3810328,0,.72,1.2,.85,1.05,.12).box(n3,0,1.3,1.22,1.1,.14,.16).box(n3,.5,.75,1.22,.14,1.1,.16).box(n3,-.5,.75,1.22,.14,1.1,.16),e.add(G(.3,.3,10),0x9c6534,1.45,.62,1.35,1,.55,1,Math.PI/2,0,0).add(wy(.12,4,12),a3,1.45,.62,1.52,.31,.31,.4).add(G(.3,.3,10),0x9c6534,-1.5,.6,1.3,1,.6,1),e.box(6117480,.85,2.5,-.3,.42,1.1,.42).box(9275542,.85,3.08,-.3,.56,.14,.56).box(1708568,.85,3.16,-.3,.3,.04,.3),e.on(0,0,2.2).box(0xffc860,.85,1.05,1.17,.36,.4,.05).box(0xffc860,-.85,1.05,1.17,.36,.4,.05).add(K(0),0xffb24a,.62,1,1.42,.09).add(K(0),0xffb24a,-.62,1,1.42,.09),e.on(0,0,.5).add(new ep(1),0xffd35a,0,1.62,1.36,.2,.2,.06),e.build()}var u3=()=>{let e=new xy;for(let t=0;t<4;t++)e.box(t%2?i3:8025477,0,.25+t*.42,0,.98-t*.06,.42,.98-t*.06,0,t*.05,0,.04);e.box(r3,0,1.95,0,1.16,.14,1.16);for(let t of[-.5,.5])for(let n of[-.5,.5])e.box(n3,t,2.12,n,.14,.3,.14);return e.on(0,0,2.2).box(0xffc860,0,.75,.47,.22,.3,.05).build()},d3=()=>new xy().box(n3,0,.22,.05,.1,.1,.8).box(r3,.26,.22,.32,.5,.06,.07,0,.5).box(r3,-.26,.22,.32,.5,.06,.07,0,-.5).box(0xdfe6ee,0,.29,.2,.03,.03,.7).add(G(.07,.1,6),a3,0,.08,0,1,.2,1).build(),f3=class{group=new gc;mesh={};count={};hall;base;bow;m=new ps;q=new vo;e=new Cs;p=new V;s=new V;seen=-1;lit=-1;popAt=new Map;constructor(){let e=Ty(),t=Ey();for(let n of Object.keys(s3)){let r=new df(s3[n](),e,c3[n]);r.frustumCulled=!1,this.mesh[n]=r,this.group.add(r),this.line(r,t)}let n=(n,r)=>{let i=new df(n,e,r);return i.frustumCulled=!1,this.group.add(i),this.line(i,t),i};this.hall=n(l3(),1),this.base=n(u3(),24),this.bow=n(d3(),90)}line(e,t){let n=new df(e.geometry,t,1);n.instanceMatrix=e.instanceMatrix,n.frustumCulled=!1,e.add(n),this.inks.push([e,n])}inks=[];reset(){this.seen=-1,this.lit=-1,this.popAt.clear()}pop(e,t){this.popAt.set(e,t),this.seen=-1}put(e,t,n,r,i=0,a=1,o=a,s=0){let c=typeof e==`string`?this.mesh[e]:e,l=typeof e==`string`?this.count[e]++:c.count++;l>=c.instanceMatrix.count||(this.e.set(s,i,0),this.q.setFromEuler(this.e),c.setMatrixAt(l,this.m.compose(this.p.set(t,n,r),this.q,this.s.set(a,o,a))))}finish(e){for(let t of e){let e=this.mesh[t];e.count=Math.min(this.count[t],c3[t]),e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0}}update(e,t){let n=t=>e.shows(t),r=!1;for(let[e,n]of this.popAt)t-n>.5?this.popAt.delete(e):r=!0;let i=0;for(let t=0;t<e.n;t++)i+=e.torch[t];if(this.seen!==e.version||this.lit!==i||r){this.seen=r?-1:e.version,this.lit=i;let a=[`torch`,`wall`,`block`,`shroom`,`tomb`,`pile`,`camp`];for(let e of a)this.count[e]=0;for(let r=0;r<e.n;r++){let i=e.rock[r],a=r%e.w,o=Math.floor(r/e.w),s=t2(r),c=this.popAt.get(r),l=c===void 0?1:Math.min(1,(t-c)*4),u=c===void 0?0:(1-l)**2*1.6,d=c===void 0?1:1+Math.sin(Math.min(1,(t-c)*3)*Math.PI)*.25;if(e.torch[r]&&D(i)){let t=[[0,-1],[1,0],[-1,0],[0,1]].find(([t,n])=>!D(e.rock[r+t+n*e.w]));this.put(`torch`,a+(t?t[0]*.36:0),.1,o+(t?t[1]*.36:.3),t?Math.atan2(-t[0],-t[1]):0,1.15)}if(i===T.WALL||i===T.BLOCK){let t=!D(e.rock[r+1])&&!D(e.rock[r-1]);this.put(i===T.WALL?`wall`:`block`,a,u,o,t?0:Math.PI/2,1,d)}let f=e.cave[r];if(f<0||!D(i)||i===T.PIT||!n(r))continue;let p=e.caves[f],m=a===p.x&&o===p.y;p.kind===`mushrooms`&&s>.42&&e.water[r]<.4?this.put(`shroom`,a+(t2(r+1)-.5)*.5,0,o+(t2(r+2)-.5)*.5,s*6,.7+t2(r+4)*.8):p.kind===`crypt`&&!m&&s>.72?this.put(`tomb`,a,0,o,t2(r+1)>.5?0:Math.PI/2,.95):p.kind===`hoard`&&s>.55&&Math.hypot(a-p.x,o-p.y)>1.5?this.put(`pile`,a,0,o,s*6,.7+t2(r+1)*.6):p.kind===`lost`&&m&&this.put(`camp`,a,0,o,.4,1.2)}this.finish(a)}let a=[`chest`,`den`,`eggs`,`sign`,`bomb`,`flag`];for(let e of a)this.count[e]=0;for(let r of e.chests)n(e.at(r.x,r.y))&&this.put(`chest`,r.x,Math.abs(Math.sin(t*2+r.id))*.03,r.y,t2(r.id)*.8-.4,1.15);for(let r of e.nests)n(e.at(r.x,r.y))&&this.put(r.kind===`goblin`?`den`:`eggs`,r.x,0,r.y,.2,1.15,1.15*(1+Math.sin(t*3+r.id)*(r.kind===`spider`?.05:0)));for(let t of e.signs){let n=t.until-e.time;this.put(`sign`,t.x,n<.4?n*2-.8:0,t.y,Math.atan2(-t.dy,t.dx),1)}for(let t of e.bombs){let e=1+Math.max(0,Math.sin((3-t.t)**2*6))*.18;this.put(`bomb`,t.x,-.72,t.y,.3,e*1.15)}let o=new Map;for(let t of e.guards)o.set(t.post,(o.get(t.post)??0)+1);for(let n of o.keys())this.put(`flag`,n%e.w+.3,0,Math.floor(n/e.w)-.3,Math.sin(t*2+n)*.2,1);this.finish(a),this.hall.count=this.base.count=this.bow.count=0;let s=[`gate`,`glow`,`tapkeg`,`mount`,`barrel`,`pip`,`axe`,`pie`];for(let e of s)this.count[e]=0;for(let n of e.towers){let r=t-(this.popAt.get(e.at(n.x,n.y))??-9),i=r<.4?1+Math.sin(r/.4*Math.PI)*.3:1,a=n.kind===`cannon`?Math.max(0,n.gap-2.4)*.5:0;n.kind===`tap`?this.put(`tapkeg`,n.x,0,n.y,0,1,i):(this.put(`mount`,n.x,0,n.y,0,1,i),n.kind===`bow`?this.put(this.bow,n.x,.5,n.y,Math.PI/2-n.aim,1.05+n.level*.08):this.put(`barrel`,n.x-Math.cos(n.aim)*a,.6,n.y-Math.sin(n.aim)*a,Math.PI/2-n.aim,.95+n.level*.08));for(let e=1;e<n.level;e++)this.put(`pip`,n.x-.3+(e-1)*.24,.3,n.y+.5,t*2)}e.siege&&e.siege.gates.forEach((n,r)=>{this.put(`gate`,n.x,0,n.y),r<e.siege.open&&this.put(`glow`,n.x,0,n.y,0,e.siege.on?.94+Math.sin(t*7)*.08:.55)});for(let t of e.shots)if(t.kind===`axe`){let e=Math.min(1,t.t/t.life);this.put(`axe`,t.x+(t.tx-t.x)*e,.6+Math.sin(e*Math.PI)*1.1,t.y+(t.ty-t.y)*e,.4,1.25,1.25,-e*14)}if(e.fair)for(let t of e.miners)t.order===-1&&this.put(`pie`,t.x,1.5,t.y+.15,0,1.3);this.finish(s);for(let n of e.homes){let e=n.hurt>0?Math.sin(t*60)*.03*n.hurt:0;n.hall?this.put(this.hall,n.x+e,0,n.y,0,1):(this.put(this.base,n.x+e,0,n.y,0,1),this.put(this.bow,n.x,1.98,n.y,Math.PI/2-n.aim,1))}for(let e of[this.hall,this.base,this.bow])e.instanceMatrix.needsUpdate=!0;for(let[e,t]of this.inks)t.count=e.count}},p3=.8,m3={[T.DIRT]:9067062,[T.STONE]:8222344,[T.HARD]:4870768,[T.COPPER]:0xe0703a,[T.SILVER]:0xd0dcea,[T.GOLD]:0xffc23a,[T.GEM]:7004415,[T.BASALT]:3813426,[T.GLASS]:5913222,[T.WALL]:9067056,[T.BLOCK]:9275542},h3=class{r;scene=new Tc;cam=new dm;ground=new h4;light=new S4;folk=new y2;things=new f3;fx=new s4;rig={x:0,z:0,dist:24};want={x:0,z:0,dist:24};aspect=1;roads=[];chosen=-1;hint=[];ringAt=null;ringT=0;quality=2;shakeLevel=1;time=0;picked=-1;post;g=null;wob=0;half={x:1,y:1,ox:0,oy:0};cells;circle;marks;arrows;canvas;m=new ps;c=new Cc;hurtT=0;constructor(e){this.canvas=e,this.r=new my({canvas:e,antialias:!1,powerPreference:`high-performance`}),this.r.outputColorSpace=ha,this.r.info.autoReset=!1,this.r.setClearColor(460555,1),this.post=new t3(this.r,4),this.scene.add(this.ground.group,this.things.group,this.folk.group,this.fx.group);let t=new tp(.94,.94).rotateX(-Math.PI/2),n=e=>new dp({uniforms:{...vy,uSoft:{value:e}},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 vU; varying vec3 vC; void main() { vU = position.xz * 2.0 / 0.94; vC = instanceColor; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uTime; uniform float uSoft; varying vec2 vU; varying vec3 vC; void main() { float e = max(abs(vU.x), abs(vU.y)); float a = smoothstep(0.74, 0.84, e) + 0.16; gl_FragColor = vec4(vC, a * mix(0.95, 0.35 + 0.3 * sin(uTime * 4.0), uSoft)); }`}),r=(e,r)=>{let i=new df(t,n(r),e);return i.instanceColor=new nf(new Float32Array(e*3).fill(1),3),i.frustumCulled=!1,i.count=0,i.renderOrder=8,this.scene.add(i),i};this.cells=r(160,0),this.marks=r(1400,1),this.arrows=new df(new tp(.62,.62).rotateX(-Math.PI/2),new dp({transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 vU; void main() { vU = position.xz * 2.0 / 0.62; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vU; void main() { float d = abs(vU.x + abs(vU.y) * 0.9 - 0.35), in1 = step(abs(vU.y), 0.8); float body = 1.0 - smoothstep(0.2, 0.26, d), rim = 1.0 - smoothstep(0.42, 0.5, d); if (rim * in1 < 0.02) discard; gl_FragColor = vec4(mix(vec3(0.09, 0.03, 0.03), vec3(1.0, 0.3, 0.14), body), rim * in1 * 0.92); }`}),500),this.arrows.frustumCulled=!1,this.arrows.count=0,this.arrows.renderOrder=7,this.scene.add(this.arrows),this.circle=new Td(new tp(1,1).rotateX(-Math.PI/2),new dp({uniforms:{...vy,uCol:{value:new Cc(1,.9,.6)}},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 vU; void main() { vU = position.xz * 2.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uTime; uniform vec3 uCol; varying vec2 vU; void main() { float d = length(vU), a = atan(vU.y, vU.x); float dash = smoothstep(0.3, 0.4, abs(fract(a * 3.8197 + uTime * 0.6) - 0.5) + 0.12); float k = smoothstep(0.045, 0.0, abs(d - 0.94)) * dash + (1.0 - smoothstep(0.9, 0.96, d)) * 0.10; gl_FragColor = vec4(uCol, k); }`})),this.circle.visible=!1,this.circle.renderOrder=8,this.scene.add(this.circle),this.resize()}setGame(e){this.g=e,this.light.setGame(e),this.ground.setGame(e),this.things.reset(),this.fx.clear(),this.folk.clear(),this.time=0,vy.uDark.value=+!!e.setup.dark,this.picked=this.chosen=-1,this.roads=[],e.fair?this.jump(e.hx-.5,9,Math.max(19.5,30/this.aspect)):this.jump(e.hx,e.hy+1,Math.min(44,Math.max(e.siege?30:24,17/this.aspect))),this.ground.update(e,9)}lesson=!1;jump(e,t,n=this.want.dist){this.want.x=this.rig.x=e,this.want.z=this.rig.z=t,this.want.dist=this.rig.dist=n}look(e,t,n=this.want.dist){this.want.x=e,this.want.z=t,this.want.dist=n}shake(e){this.wob=Math.max(this.wob,e*this.shakeLevel)}setQuality(e){this.quality=e2(e,0,2),this.post.bloom=this.quality>0,this.resize()}resize(){let e=this.canvas.clientWidth||innerWidth,t=this.canvas.clientHeight||innerHeight,n=[.75,1,Math.min(2,devicePixelRatio)][this.quality];this.r.setPixelRatio(n),this.r.setSize(e,t,!1),this.post.size(Math.round(e*n),Math.round(t*n)),this.aspect=e/t}place(){let e=this.rig,t=this.wob*e.dist*.02,n=e.dist/2,r=n*this.aspect,i=e.x+(Math.random()-.5)*t,a=e.z+(Math.random()-.5)*t;this.half={x:r,y:n,ox:i,oy:a},this.cam.projectionMatrix.set(1/r,0,0,-i/r,0,p3/n,-1/n,a/n,0,-.0025,-.0025*p3,.0025*p3*a,0,0,0,1),this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert()}pick(e,t){let n=this.canvas.getBoundingClientRect(),r=this.half,i=r.ox+((e-n.left)/n.width*2-1)*r.x,a=r.oy+((t-n.top)/n.height*2-1)*r.y;return{x:Math.round(i),y:Math.round(a),fx:i,fy:a}}screen(e,t,n=0){let r=this.canvas.getBoundingClientRect(),i=this.half,a=(e-i.ox)/i.x,o=(t-i.oy-n*p3)/i.y;return{x:(a+1)/2*r.width,y:(o+1)/2*r.height,on:Math.abs(a)<1&&Math.abs(o)<1}}event(e){let t=this.g,n=this.fx,r=(e,t)=>Math.abs(e-this.rig.x)<this.half.x+3&&Math.abs(t-this.rig.z)<this.half.y+3,i=this.rig.dist>46;if(!(`x`in e)||!r(e.x,e.y)&&e.k!==`boom`){if(e.k===`sealed`){let r=t.caves[e.cave];n.ring(r.x,r.y,r.r+3,[.8,1.6,2.4],1.1,.1)}}else switch(e.k){case`chip`:!i&&Math.random()<.6&&n.chips(e.x,e.y,m3[e.rock]??9067062,2);break;case`dug`:n.chips(e.x,e.y,m3[e.rock]??9067062,i?3:7),i||n.dust(e.x,e.y),e.gold>=4&&n.coins(e.x,e.y,Math.min(12,2+e.gold/5));break;case`pay`:n.coins(e.x,e.y,14);break;case`chest`:n.coins(e.x,e.y,34),n.ring(e.x,e.y,3,[2.4,1.7,.5],.7);break;case`breach`:{let r=t.caves[e.cave].kind;n.ring(e.x,e.y,5,r===`lake`?[.4,1.4,2.4]:r===`lava`?[3,.9,.2]:r===`gas`?[1.2,1.8,.3]:r===`vault`||r===`mushrooms`||r===`lost`?[2,1.8,.6]:[2.4,.5,.5],.9),r===`lake`&&n.splash(e.x,e.y,26),r===`lava`&&n.embers(e.x,e.y,26),this.shake(.35);break}case`died`:this.folk.ghost(e.x,e.y),e.doom===`water`?n.splash(e.x,e.y,8):e.doom===`lava`||e.doom===`fire`||e.doom===`dragon`?(n.embers(e.x,e.y,12),n.puff(e.x,.8,e.y,.15,.13,.13,{a:.6,to:1.6})):n.dust(e.x,e.y,4);break;case`born`:n.dust(e.x,e.y,2),e.guard&&n.ring(e.x,e.y,1.6,[1.6,1.1,.4],.5);break;case`boom`:n.boom(e.x,e.y,e.r),this.shake(r(e.x,e.y)?1.1:.2);break;case`flame`:n.flame(e.x,e.y,e.strong),e.strong&&this.shake(.3);break;case`steam`:n.steam(e.x,e.y,2);break;case`glass`:n.steam(e.x,e.y,5),n.chips(e.x,e.y,6965910,6);break;case`cool`:n.steam(e.x,e.y,2);break;case`burnt`:n.embers(e.x,e.y,12),n.chips(e.x,e.y,3811872,8);break;case`full`:n.splash(e.x,e.y,8);break;case`shout`:n.ring(e.x,e.y,e.r,[2.6,2,.8],.55,.2),n.ring(e.x,e.y,e.r*.7,[2,1.3,.5],.75,.14),this.shake(.12);break;case`sign`:n.ring(e.x,e.y,1.6,[1.6,1.3,.6],.4);break;case`wall`:case`brace`:e.on?(this.things.pop(t.at(e.x,e.y),this.time),n.dust(e.x,e.y,2)):n.chips(e.x,e.y,9067056,6,1);break;case`horn`:n.ring(e.x,e.y,4,[2.2,.7,.5],.8,.12);break;case`post`:n.dust(e.x,e.y,10),n.ring(e.x,e.y,3,[2,1.5,.6],.7),this.shake(.25);break;case`hit`:i||(e.foe?n.chips(e.x,e.y,e.kind===`bones`?0xe6e0cc:e.kind===`nest`?9071173:0xffe6a0,3,.5):n.chips(e.x,e.y,0xffd0b0,3,.5));break;case`slain`:n.puff(e.x,.5,e.y,.5,.55,.45,{a:.6,to:1.5}),n.chips(e.x,e.y,e.kind===`bones`?0xe6e0cc:e.kind===`spider`?5522271:7778371,e.kind===`dragon`?60:8),e.kind===`dragon`&&(n.boom(e.x,e.y,3),n.coins(e.x,e.y,60),this.shake(1.4));break;case`rise`:n.ring(e.x,e.y,1.4,[1,.7,2.2],.7);break;case`bolt`:for(let t=0;t<5;t++){let r=t/5;n.bit(e.x+(e.tx-e.x)*r,1.9-1.5*r,e.y+(e.ty-e.y)*r,0xffe6b0,{vx:(e.tx-e.x)*3,vz:(e.ty-e.y)*3,vy:-1,fall:0,glow:1.6,size:.09,life:.14+.05*t})}break;case`nest`:case`homeLost`:n.boom(e.x,e.y,1.4),this.shake(.4);break;case`raid`:n.dust(e.x,e.y,14);break;case`scout`:{let r=t.caves[e.cave];n.ring(r.x,r.y,r.r+2,[1.2,1.1,.8],.8,.1);break}case`wake`:this.shake(1.2),n.ring(e.x,e.y,9,[3,.6,.3],1.4,.1);break;case`breath`:for(let t=0;t<34;t++){let t=1+Math.random()*5,r=(Math.random()-.5)*t*.55;n.puff(e.x+e.dx*1.6,1.3,e.y+e.dy*1.6,3.2,.9+Math.random(),.25,{hot:1,a:.9,from:.4,to:1.7,life:.45+Math.random()*.35,vx:(e.dx*t-e.dy*r)*1.9,vz:(e.dy*t+e.dx*r)*1.9,vy:-.7})}this.shake(.5);break;case`gate`:n.boom(e.x,e.y,1.6),n.ring(e.x,e.y,6,[3,.7,.3],1.2,.12),this.shake(.5);break;case`tower`:this.things.pop(t.at(e.x,e.y),this.time),n.dust(e.x,e.y,6),n.ring(e.x,e.y,1.8,[2,1.5,.6],.5),e.level>1&&n.coins(e.x,e.y,6);break;case`shot`:e.what===`dwarf`&&(n.puff(e.x,1,e.y,.8,.78,.74,{a:.7,from:.4,to:1.7}),n.flame(e.x,e.y-.4,!1),this.shake(.08));break;case`land`:e.what===`dwarf`?(n.dust(e.x,e.y,5),n.ring(e.x,e.y,1.7,[2.2,1.7,.9],.35,.22),n.chips(e.x,e.y,0xffe6a0,8,.4)):n.chips(e.x,e.y,0xc9a070,5,.3);break;case`prize`:n.coins(e.x,e.y,Math.min(26,5+e.gold/4)),n.ring(e.x,e.y,1.5,[2.4,1.8,.6],.4);break;case`ouch`:n.chips(e.x,e.y,0xf0d090,16,.8),n.ring(e.x,e.y,1.5,[2.4,.5,.4],.5)}}aim(e){let t=this.cells,n=this.g,r=e.ok?this.c.set(1,.88,.5):this.c.set(1,.28,.2),i=0,a=(e,a,o=r)=>{i>=160||e<0||a<0||e>=n.w||a>=n.h||(t.setMatrixAt(i,this.m.makeTranslation(e,0,a)),t.setColorAt(i,o),i++)};if(this.circle.visible=!1,e.tool!==`axe`){if(e.tool===`shout`||e.tool===`bomb`||e.tool===`bow`||e.tool===`tap`||e.tool===`cannon`)this.circle.visible=!0,this.circle.position.set(e.x,0,e.y),this.circle.scale.setScalar(e.size*2/.94),this.circle.material.uniforms.uCol.value.copy(r),e.tool!==`shout`&&a(e.x,e.y);else if(e.tool===`sign`){if(e.path.length)for(let t of e.path)a(t%n.w,Math.floor(t/n.w));else a(e.x,e.y)}else if(e.tool===`post`)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)a(e.x+n,e.y+t);else if(e.tool){if(e.path.length)for(let t of e.path)a(t%n.w,Math.floor(t/n.w));else a(e.x,e.y)}}t.count=i,t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0;let o=this.marks;if(i=0,e.tool===`brace`&&!n.setup.dark){for(let e of n.caves)if(!e.open&&!e.sealed&&!(e.seen&&[`vault`,`mushrooms`,`lost`].includes(e.kind)))for(let t of n.rimOf(e))O(n.rock[t])&&!n.braced[t]&&i<1400&&(o.setMatrixAt(i,this.m.makeTranslation(t%n.w,0,Math.floor(t/n.w))),o.setColorAt(i,this.c.set(.45,.85,1.2)),i++)}if(n.siege)for(let e of n.signs)for(let t of e.path)O(n.rock[t])&&i<1400&&(o.setMatrixAt(i,this.m.makeTranslation(t%n.w,0,Math.floor(t/n.w))),o.setColorAt(i,this.c.set(1,.75,.3)),i++);let s=0;for(let e of this.roads)for(let t=this.time*1.5%3;t<e.length-1&&s<500;t+=3){let r=Math.floor(t),i=t-r,a=e[r],o=e[r+1],c=a%n.w,l=Math.floor(a/n.w),u=o%n.w-c,d=Math.floor(o/n.w)-l;this.arrows.setMatrixAt(s++,this.m.makeRotationY(-Math.atan2(d,u)).setPosition(c+u*i,0,l+d*i))}this.arrows.count=s,this.arrows.instanceMatrix.needsUpdate=!0;let c=!e.tool&&this.chosen>=0?n.guards.find(e=>e.id===this.chosen):null;c&&(this.circle.visible=!0,this.circle.position.set(c.x,0,c.y),this.circle.scale.setScalar(2.2),this.circle.material.uniforms.uCol.value.set(.6,.95,1),e.x>=0&&(t.setMatrixAt(0,this.m.makeTranslation(e.x,0,e.y)),t.setColorAt(0,e.ok?this.c.set(.6,.95,1):this.c.set(1,.28,.2)),t.count=1,t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0));for(let e of this.hint)i<1400&&(o.setMatrixAt(i,this.m.makeTranslation(e%n.w,0,Math.floor(e/n.w))),o.setColorAt(i,this.c.set(1.3,1,.35)),i++);o.count=i,o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0}ping(e,t){this.fx.ring(e,t,1.4,[1.2,2,2.4],.5,.2)}floorAt=()=>0;update(e,t){let n=this.g;if(!n)return;this.time+=e,vy.uTime.value=this.time;let r=this.want,i=this.rig,a=1-Math.exp(-e*9);if(r.dist=e2(r.dist,9,Math.max(40,n.h+6)),!n.fair){let e=Math.min(n.w/2,r.dist*this.aspect*.39),t=Math.min(n.h/2,r.dist*.27);r.x=e2(r.x,e-.5,n.w-e-.5),r.z=e2(r.z,t-.5,this.lesson?n.h:n.h-t-.5)}i.x+=(r.x-i.x)*a,i.z+=(r.z-i.z)*a,i.dist+=(r.dist-i.dist)*a,this.wob*=Math.exp(-e*6),this.wob<.004&&(this.wob=0),this.ringAt&&(this.ringT-=e)<0&&(this.ringT=.7,this.fx.ring(this.ringAt.x,this.ringAt.y,this.ringAt.r+1.2,[2.2,1.7,.6],.9,.12)),this.place();for(let e=0;e<14;e++){let e=Math.round(i.x+(Math.random()-.5)*this.half.x*2),t=Math.round(i.z+(Math.random()-.5)*i.dist);if(e<1||t<1||e>=n.w||t>=n.h)continue;let r=n.at(e,t);n.shows(r)?(n.lava[r]>.2&&Math.random()<.5&&this.fx.embers(e,t,1),n.burn[r]>0&&this.fx.flame(e,t,!1),n.home[r]>=0&&n.water[r]>.4&&Math.random()<.3&&this.fx.splash(e,t,1)):this.eyes(r,e,t)}for(let t of n.towers)if(t.kind===`tap`&&Math.random()<e*5){let e=Math.random()*6.28,r=Math.random()*2.7,i=t.x+Math.cos(e)*r,a=t.y+Math.sin(e)*r,o=n.at(Math.round(i),Math.round(a));n.rock[o]===T.FLOOR&&this.fx.puff(i,.1,a,1,.86,.5,{a:.5,from:.1,to:.5,life:.9})}if(this.hurtT-=e,this.hurtT<0){this.hurtT=.16;for(let e of n.homes)e.hp<e.max*.5&&this.fx.puff(e.x+(Math.random()-.5)*2,2.2,e.y-.3,.12,.11,.12,{a:.5,to:2,life:1.8,vy:1.4});for(let e of n.nests)e.kind===`goblin`&&n.shows(n.at(e.x,e.y))&&this.fx.embers(e.x+.8,e.y+.6,1)}this.light.update(n,e),this.ground.update(n,e),this.things.update(n,this.time),this.folk.update(n,t,this.time,e,this.picked),this.fx.update(e,this.floorAt)}alarm(e){this.post.final.uniforms.uFlash.value=e}eyes(e,t,n){let r=this.g,i=r.caves[r.cave[e]];if(!i||r.setup.dark||![`goblins`,`spiders`,`crypt`,`hoard`].includes(i.kind)||Math.random()>.02)return;let a=i.kind===`goblins`?[1.6,1.2,.2]:i.kind===`spiders`?[1.8,.25,.2]:i.kind===`crypt`?[.8,.6,2]:[2,.9,.2],o=i.kind===`hoard`?2:1;for(let e of[-.11,.11])this.fx.puff(t+e*o,.02,n,...a,{hot:1,a:.99,from:.13*o,to:.13*o,life:1.1,vx:0,vy:0,vz:0})}render(){this.r.info.reset(),this.post.render(this.scene,this.cam)}},g3=document.getElementById(`view`),X=new h3(g3),_3=new hn,v3=()=>({...b(m[0],0,!1,3+Math.floor(Math.random()*40)),start:14,gold:400}),Z=new I(v3()),y3=new vt(Z),b3=null,x3=!1,S3=!1,C3=1,w3=null,Q={x:0,y:0,fx:0,fy:0},T3=[],E3=null,e6=0,t6=0,n6=-1,r6=-1,i6=0,a6=()=>{let e=new Date;return`today-${e.getFullYear()}-${e.getMonth()+1}-${e.getDate()}`},o6=e=>e.id.startsWith(`today`)?`today`:e.mode;function s6(){if(!x3||Z.over||Z.fair||Z.time<20)return;let e=Z.setup,t=g.findIndex(t=>t.id===e.id),n=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`;cb=0,function(e,t){try{return localStorage.setItem(ln+e.mode,t),un=[e,...un.filter(t=>t.mode!==e.mode)],localStorage.setItem(cn,JSON.stringify(un)),!0}catch{return dn(e.mode),!1}}({mode:o6(e),name:t>=0?`mine ${t+1}, ${e.name}`:e.name,note:Z.siege?`wave ${Z.siege.wave+ +!Z.siege.on}`:e.mode===`rush`?`${Z.lost} lost of 100`:e.secs?`${n(e.secs-Z.time)} left`:`${n(Z.time)} played`},en(Z))}function c6(e){let t=function(e){try{return localStorage.getItem(ln+e)}catch{return null}}(e),n=t?tn(t):null;if(!n)dn(e),$.title(a6());else{u6(n);for(let e=0;e<30;e++)X.light.update(Z,1);S3=!0,$.running(!0,C3)}}var l6=e=>u6(new I(e));function u6(e){s6(),Z=e,cb=vb=0,y3=null,x3=!0,S3=!1,C3=1,T3=[],E3=null,xb.length=0,fb=0,X.setGame(Z),$.play(Z),f6(Z.fair?`axe`:null),b3=new _n(Z),m6(),$.running(!1,1),$.slow(Z,X,null)}function d6(){s6(),x3=!1,b3=null,Z=new I(v3()),y3=new vt(Z),fb=0,X.setGame(Z),X.alarm(0),f6(null),$.title(a6())}function f6(e){(!e||Z.has(e))&&(w3&&!e&&(i6=performance.now()),w3=e,T3=[],E3=null,r6=-1,v6(-1),$.setTool(e),g3.classList.toggle(`holding`,!!e),b3?.now&&$.card(b3.now,rb.touch))}var p6=``;function m6(){let e=b3?.now??null;if($.card(e,rb.touch),X.lesson=!!e,X.hint=e?.path??[],e&&e.id!==p6&&(_3.click(`pick`),e.spot)){let t=Math.max(e.spot.dist??X.want.dist,Math.min(44,17/X.aspect));X.look(e.spot.x,e.spot.y+t*.2,t)}p6=e?.id??``,X.ringAt=e?.spot&&e.spot.r?e.spot:null}function h6(e){b3?.used(e),b3&&p6!==(b3.now?.id??``)&&m6()}function g6(e){rb.touch?$.hint(e):mb=ob=9,_3.click(`no`)}function _6(e,t,n){let r=Z.refuse(e,t,n);return r&&g6(r),!!r}function v6(e){n6=X.chosen=e;let t=Z.guards.find(t=>t.id===e);t&&(_3.click(`pick`),$.note(`<b>${t.name}</b> Press a tunnel to send this one there.`,6))}function y6(e,t){Z.cool.shout?($.hint(`You have to catch your breath first.`),_3.click(`no`)):Z.use(`shout`,e,t)&&h6(`shout`)}var b6=(e,t)=>e>0&&t>0&&e<Z.w&&t<Z.h&&D(Z.rock[Z.at(e,t)])&&Z.known[Z.at(e,t)]>0;function x6(){let e=$.describe(Z,Q.x,Q.y,Q.fx,Q.fy),t=Z.guards.find(t=>t.id===e.id);t?v6(t.id===n6?-1:t.id):n6<0||(Z.order(n6,Q.x,Q.y)?(_3.click(`pick`),X.ping(Q.x,Q.y),v6(-1)):($.hint(`Pick a tunnel they can walk to.`),_3.click(`no`)))}function S6(e,t){if(w3===`axe`){Z.throwAxe(Q.fx,Q.fy);return}if(!w3||_6(w3,e,t))return;let n=w3;Z.use(n,e,t)&&(h6(n),n===`post`&&f6(null))}function C6(e,t){if(!E3||!w3)return;let n=Z.at(e,t);if(n===E3.at||e<1||t<1||e>=Z.w-1||t>=Z.h-1)return;let r=E3.at,i=r<0?1:Math.max(Math.abs(e-r%Z.w),Math.abs(t-Math.floor(r/Z.w)));for(let n=1;n<=i;n++){let a=r<0?e:Math.round(r%Z.w+(e-r%Z.w)*n/i),o=r<0?t:Math.round(Math.floor(r/Z.w)+(t-Math.floor(r/Z.w))*n/i),s=Z.at(a,o);if((w3===`wall`?Z.rock[s]===T.WALL:Z.braced[s]>0||Z.rock[s]===T.BLOCK)===E3.on)continue;let c=Z.refuse(w3,a,o);if(c){E3.why||(rb.touch&&$.hint(c),r<0&&_3.click(`no`)),E3.why=c;continue}let l=w3,u=Z.gold;if((l===`wall`?Z.wall(a,o,E3.on):Z.brace(a,o,E3.on))!==null&&(E3.n++,E3.gold+=u-Z.gold,E3.why=``,h6(l),!E3))return}E3.at=n}function w6(e,t){if(!(!T3.length||e<1||t<1||e>=Z.w-1||t>=Z.h-1))for(let n=0;n<60;n++){let n=T3.at(-1),r=n%Z.w,i=Math.floor(n/Z.w),a=e-r,o=t-i;if(!a&&!o)return;let s=Math.abs(a)>=Math.abs(o)?n+Math.sign(a):n+Math.sign(o)*Z.w,c=T3.indexOf(s);if(c>=0)T3.length=c+1;else if(T3.length<40&&Z.rock[s]!==T.HOME)T3.push(s);else return}}var $=new r4({tool:e=>{_3.start(),_3.click(e?`pick`:`tap`),f6(e)},buy:e=>{if(Z.buy(e))b3?.bought(e),m6();else{_3.click(`no`);let t=r.find(t=>t.id===e);$.hint(Z.ups[e]>=t.most?`That is as good as it gets.`:`You need ${i(t,Z.ups[e])} gold.`)}},go:(e,t)=>{X.look(e,t)},pause:()=>eb(),speed:()=>{C3=C3===3?1:C3+1,_3.click(),$.running(S3,C3)},learned:()=>{_3.click(),b3?.finish(),m6()},settingsChanged:()=>tb(),click:e=>{_3.start(),_3.click(e)},story:e=>l6(y(g.find(t=>t.id===e))),arcade:()=>l6(b(m.find(e=>e.id===nn.level)??m[1],nn.minutes,nn.dark,1+Math.floor(Math.random()*1e6))),rush:()=>l6(x(1+Math.floor(Math.random()*1e6))),siege:()=>l6(C(1+Math.floor(Math.random()*1e6))),fair:()=>l6(w(1+Math.floor(Math.random()*1e6))),wave:()=>{Z.callWave()&&_3.click(`pick`)},today:()=>{let e=new Date,t=a6();l6({...b(m[1],10,!1,e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate()),id:t,name:`Today's mine`})},again:()=>{let e=Z.setup;dn(o6(e)),x3=!1,l6(Z.setup.mode!==`story`&&!Z.setup.id.startsWith(`today`)&&Z.over?{...e,seed:1+Math.floor(Math.random()*1e6)}:e)},next:()=>{let e=g.findIndex(e=>e.id===Z.setup.id);l6(y(g[Math.min(g.length-1,e+1)]))},menu:()=>d6(),close:()=>$.close(),shout:(e,t)=>y6(e,t),undo:()=>T6(),mute:()=>E6(),carry:e=>c6(e)});function T6(){Z.takeBack()&&(_3.click(),$.note(`The last line is gone. You have the gold back.`))}function E6(){nn.mute=!nn.mute,sn(),_3.levels(),$.sound(),_3.click()}function eb(){x3&&(S3=!S3,_3.click(),$.running(S3,C3),S3&&s6())}function tb(){document.documentElement.classList.toggle(`big`,nn.big),X.shakeLevel=nn.shake,nn.quality!==`auto`&&X.setQuality(nn.quality),_3.levels(),$.sound()}function nb(){let e=Z.alarms;if(!e.length){X.look(Z.hx,Z.hy+1);return}let t=performance.now();e6=t-t6<4e3?(e6+1)%e.length:0,t6=t;let n=e[e6];X.look(n.x,n.y,Math.min(X.want.dist,26)),rn.learned.includes(`space`)||(rn.learned.push(`space`),sn())}var rb=new vn(g3,{any:()=>_3.start(),mode:()=>w3?w3===`sign`||t[w3].paint?`draw`:`tap`:`look`,move:(e,t)=>{Q=X.pick(e,t),x3&&!$.busy&&(E3?C6(Q.x,Q.y):T3.length&&w6(Q.x,Q.y))},down:(e,n)=>{if(!x3||$.busy||!w3)return;Q=X.pick(e,n);let r=Z.at(Q.x,Q.y);if(w3===`sign`){_6(`sign`,Q.x,Q.y)||(T3=[r]);return}let i=w3===`brace`?Z.closable(Q.x,Q.y):null;if(i&&Z.gapsOf(i).length){if(rb.touch&&r6!==i.id){r6=i.id,$.label($.holding(Z,w3,Q.x,Q.y,Q.fx,Q.fy,null,[],!0).html,e,n),hb=6;return}r6=-1,$.label(``,0,0),Z.closeCave(i)?h6(`brace`):g6(`You need ${t.brace.cost} gold.`)}else r6=-1,_6(w3,Q.x,Q.y)||(E3={n:0,gold:0,why:``,on:w3===`wall`?Z.rock[r]!==T.WALL:!(Z.braced[r]>0||Z.rock[r]===T.BLOCK),at:-1},C6(Q.x,Q.y))},up:()=>{if(E3=null,T3.length){let e=T3;T3=[],e.length<2?($.hint(`Press and drag. The line shows them where to dig.`),_3.click(`no`)):Z.route(e)&&h6(`sign`)}},cancel:()=>{E3=null,T3=[]},tap:(e,t)=>{if(Q=X.pick(e,t),x3&&!$.busy){if(w3)S6(Q.x,Q.y);else if(x6(),rb.touch&&n6<0){let n=$.describe(Z,Q.x,Q.y,Q.fx,Q.fy);X.picked=n.id,$.label(n.html,e,t),hb=3.5}}},pan:(e,t)=>{if(!x3)return;let n=X.rig.dist/innerHeight;X.want.x-=e*n,X.want.z-=t*n,X.rig.x-=e*n,X.rig.z-=t*n},zoom:(e,t,n)=>{if(!x3||$.busy)return;let r=X.pick(t,n),i=X.want.dist;X.want.dist=Math.max(9,Math.min(Math.max(40,Z.h+6),i*e));let a=1-X.want.dist/i;X.want.x+=(r.fx-X.want.x)*a,X.want.z+=(r.fy-X.want.z)*a},back:(e,t)=>{x3&&!$.busy&&w3!==`axe`&&(w3||n6>=0?(_3.click(),f6(null),i6=performance.now()):Z.has(`shout`)&&performance.now()-i6>450&&(Q=X.pick(e,t),y6(Q.x,Q.y)))},key:e=>{if(e===`m`)E6();else if($.busy)$.key(e);else if(x3){if(e===`escape`)w3&&w3!==`axe`||n6>=0?f6(null):document.querySelector(`[data-act=menu]`).click();else if(e===`enter`&&b3?.now&&!b3.now.text.tool&&!b3.now.text.up)b3.finish(),m6();else if(e===` `)nb();else if(e===`z`||e===`backspace`)T6();else if(e===`p`)eb();else if(e===`f`)C3=C3===3?1:C3+1,$.running(S3,C3);else if(e===`h`)X.look(Z.hx,Z.hy+1);else{let n=Object.values(t).find(t=>t.key===e&&Z.has(t.id));n&&n.id!==`axe`&&(_3.click(`pick`),f6(n.id===w3?null:n.id))}}}});function ib(){let e=Z.setup,t=Z.over,n=rn.stars[e.id]??0,r=0,i=!1;if(e.mode===`story`){let i=g.find(t=>t.id===e.id);t.won&&(r=1+(Z.lost<=i.few?2:0)+(Z.time<=i.quick?4:0),rn.stars[e.id]=n|r)}else{let t=Z.siege?$.held(Z):Z.score;(i=t>(rn.best[e.id]??0))&&(rn.best[e.id]=t)}dn(o6(e)),sn(),f6(null),b3=null,m6(),$.end(Z,r,n,i)}function ab(){return!rb.over||$.busy||Z.fair?{html:``,id:-1}:w3?$.holding(Z,w3,Q.x,Q.y,Q.fx,Q.fy,E3,T3,!1):$.describe(Z,Q.x,Q.y,Q.fx,Q.fy)}var ob=0,sb=-1,cb=0,lb=0,ub=0,db=performance.now(),fb=0,pb=0,mb=0,hb=0,gb=0,_b=0,vb=0,yb=0,bb=!1,xb=[],Sb=[];function Cb(e){requestAnimationFrame(Cb);let t=(e-db)/1e3;db=e,bb||wb(t)}function wb(e){let n=Math.min(.1,e),r=!!b3?.frozen,i=x3?$.busy||S3||r?0:C3:1;if(x3&&!$.busy){let e=rb.axis(),t=X.rig.dist*.95*n;X.want.x+=e.x*t,X.want.z+=e.y*t,rb.over&&(e.x||e.y||Math.abs(X.want.x-X.rig.x)+Math.abs(X.want.z-X.rig.z)+Math.abs(X.want.dist-X.rig.dist)>.02)&&(Q=X.pick(rb.x,rb.y))}fb+=n*i;let a=0;for(;fb>=.05&&a<8;){fb-=F,a++,y3?.step(),Z.step();for(let e of Z.events)xb.push(e);Z.events.length=0}a===8&&(fb=0);for(let e of Z.events)xb.push(e);Z.events.length=0;let o=(e,t)=>Math.abs(e-X.rig.x)<X.rig.dist*X.aspect*.55&&Math.abs(t-X.rig.z)<X.rig.dist*.55,s=X.rig.dist<44;for(let e of xb)X.event(e),x3&&(e.k===`dug`&&!(s&&o(e.x,e.y))?_3.event(Z,e):($.event(Z,e,s),_3.event(Z,e),e.k===`homeHurt`&&Z.homes[0].id===e.id&&(yb=1),e.k===`end`&&(vb=1.7),Sb.push(e)));if(xb.length=0,yb=Math.max(0,yb-n*2.2),!x3){let e=Z.miners.find(e=>e.act===`dig`);e&&Math.random()<n*.12&&X.look(e.x,e.y,17),X.want.dist=17,(Z.over||Z.time>500)&&(Z=new I(v3()),y3=new vt(Z),X.setGame(Z))}if(vb>0&&(vb-=n)<=0&&ib(),x3){let e=rb.over&&!$.busy,n=e?Q.x:-99,r=e?Q.y:-99,i=n>0&&r>0&&n<Z.w&&r<Z.h,a=w3===`brace`&&!E3?r6>=0?Z.caves[r6]:i?Z.closable(n,r):null:null,o=a?Z.gapsOf(a):[];X.aim({tool:w3,x:i?n:-99,y:i?r:-99,ok:w3?T3.length>0||(o.length?Z.gold>=t.brace.cost:!Z.refuse(w3,n,r)):n6>=0&&b6(n,r),path:T3.length?T3:o,size:w3===`bomb`?2.2:w3===`bow`||w3===`tap`||w3===`cannon`?ct(w3,Z.towers.find(e=>e.x===n&&e.y===r)?.level??1):Z.shoutSize()}),X.alarm(yb*(nn.shake?.7:.35))}else X.aim({tool:null,x:-99,y:-99,ok:!1,path:[],size:1});let c=i?Math.min(1,fb/F):1;if(X.update(n*(i||r||!x3?1:.15),c),X.render(),_3.ear.x=X.rig.x,_3.ear.y=X.rig.z,_3.ear.dist=X.rig.dist,_3.frame(Z,n,x3&&i>0),x3){if($.frame(Z,X,n,c),hb-=n,(mb+=n)>.07){if(mb=0,rb.touch)hb<=0&&($.label(``,0,0),X.picked=r6=-1);else{let e=ab(),t=Z.at(Q.x,Q.y);t===sb?ob+=.075:(sb=t,ob=0),X.picked=e.id,g3.classList.toggle(`press`,!w3&&(n6>=0||Z.guards.some(t=>t.id===e.id))),$.label(ob>=(e.wait??0)?e.html:``,rb.x,rb.y)}}!Z.siege&&Z.alarms.some(e=>e.level>=4)?(lb>8&&C3>1&&!Z.over&&(C3=1,$.running(S3,1),$.note(`Trouble. Time is back to normal speed.`)),lb=0):lb+=n,(cb+=n*+!!i)>60&&s6(),n6>=0&&!Z.guards.some(e=>e.id===n6)&&v6(-1),(pb+=n)>.15&&(Z.siege&&!Z.siege.on&&!Z.over?ub++%4==0&&(X.roads=Z.roads()):X.roads=[],b3&&!Z.over&&!$.busy&&(b3.look(Sb,r?0:pb),(b3.now?.id??``)!==p6&&m6()),Sb.length=0,pb=0,$.slow(Z,X,b3?.task??null))}nn.quality===`auto`&&!bb&&performance.now()>5e3&&e<.25&&(gb++,(_b+=e)>3&&(_b/gb>1/52&&X.quality>0&&X.setQuality(X.quality-1),_b=gb=0))}addEventListener(`resize`,()=>X.resize()),document.addEventListener(`visibilitychange`,()=>{_3.quiet(document.hidden),document.hidden&&x3&&!Z.over&&!bb&&(S3||$.busy?s6():eb())}),addEventListener(`pagehide`,s6),tb(),X.resize(),d6(),requestAnimationFrame(Cb),Object.assign(window,{dd:{get g(){return Z},get guide(){return b3},view:X,ui:$,sound:_3,input:rb,begin:l6,push:function(e,t=30){bb=!0;for(let n=0;n<Math.round(e*t);n++)wb(1/t)},skip:function(e,t=1.2){let n=new vt(Z,t);for(let t=0;t<e*20&&!Z.over;t++)n.step(),Z.step(),Z.events.length=0;X.things.reset();for(let e=0;e<30;e++)X.light.update(Z,1)},save:s6,carry:c6,Bot:vt,Game:I,STORY:g,LEVELS:m,storySetup:y,wildSetup:b,rushSetup:x,siegeSetup:C,fairSetup:w,settings:nn,progress:rn}});