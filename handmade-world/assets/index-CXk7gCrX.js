(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={NONE:0,WATER:1,BRINE:2,WOOD:3,CHARCOAL:4,ASH:5,SAND:6,GLASS:7,CLAY:8,BRICK:9,STONE:10,LIMESTONE:11,QUICKLIME:12,SLAKED:13,SALT:14,MALACHITE:15,COPPER:16,CASSITERITE:17,TIN:18,BRONZE:19,HEMATITE:20,IRON:21,STEEL:22,SULFUR:23,SALTPETER:24,GUNPOWDER:25,OIL:26,LAVA:27,OBSIDIAN:28,ACID:29,LYE:30,SOAP:31,ICE:32,SODIUM:33,GYPSUM:34,SEED:35,SPROUT:36,CROP:37,ALUMINIUM:38,FIRE:39,TREE:40,FOOD:60,DRINK:61},t={NONE:0,SMOKE:1,STEAM:2,CO2:3,SO2:4,H2:5},n=[``,`Smoke`,`Steam`,`Carbon dioxide`,`Sulfur dioxide`,`Hydrogen`],r={SEA:0,SAND:1,GRASS:2,DIRT:3,ROCK:4,BURNT:5,PAVED:6,BASIN:7},i={NONE:0,SODIUM:1,COPPER:2,POTASSIUM:3,SULFUR:4,WHITE:5},a=(e,t,n,r,i={})=>({name:e,formula:t,color:n,kind:r,...i}),o={[e.WATER]:a(`Water`,`H₂O`,4169688,`liquid`,{pile:.1,conduct:.24,hot:{at:100,to:e.NONE,p:.12,gas:t.STEAM,rx:`boil`},cold:{at:-2,to:e.ICE,p:.15,rx:`freeze`}}),[e.BRINE]:a(`Salt water`,`NaCl + H₂O`,6272969,`liquid`,{pile:.1,conduct:.24,hot:{at:102,to:e.SALT,p:.08,gas:t.STEAM,rx:`evaporate`},cold:{at:-20,to:e.ICE,p:.1}}),[e.WOOD]:a(`Wood`,`cellulose`,9395509,`solid`,{pile:.55,conduct:.12,ignite:280,burnsAt:780,fuel:360,fume:t.SMOKE}),[e.CHARCOAL]:a(`Charcoal`,`C`,2828848,`powder`,{pile:.4,conduct:.16,ignite:420,burnsAt:1180,fuel:560,fume:t.CO2}),[e.ASH]:a(`Wood ash`,`K₂CO₃`,0xb9b4ad,`powder`,{pile:.15}),[e.SAND]:a(`Sand`,`SiO₂`,0xe6cb86,`powder`,{pile:.3,conduct:.14}),[e.GLASS]:a(`Glass`,`SiO₂ + K₂O`,0xa9e6dc,`solid`,{pile:.35}),[e.CLAY]:a(`Clay`,`Al₂Si₂O₅(OH)₄`,0xb4735a,`solid`,{pile:.45,conduct:.08,hot:{at:650,to:e.BRICK,p:.02,gas:t.STEAM,rx:`fireClay`}}),[e.BRICK]:a(`Fired brick`,`mullite`,0xc4512d,`solid`,{pile:.6,conduct:.05}),[e.STONE]:a(`Stone`,`silicate rock`,9145748,`solid`,{pile:.65,conduct:.05}),[e.LIMESTONE]:a(`Limestone`,`CaCO₃`,0xe9e2cd,`solid`,{pile:.5,conduct:.14,hot:{at:825,to:e.QUICKLIME,p:.03,gas:t.CO2,rx:`calcine`}}),[e.QUICKLIME]:a(`Quicklime`,`CaO`,16513e3,`powder`,{pile:.35}),[e.SLAKED]:a(`Slaked lime`,`Ca(OH)₂`,0xf0efe9,`powder`,{pile:.3}),[e.SALT]:a(`Salt`,`NaCl`,0xffffff,`powder`,{pile:.25,tint:i.SODIUM}),[e.MALACHITE]:a(`Malachite`,`Cu₂CO₃(OH)₂`,2072682,`powder`,{pile:.4,conduct:.18,tint:i.COPPER}),[e.COPPER]:a(`Copper`,`Cu`,0xd9774a,`solid`,{pile:.4,conduct:.24,tint:i.COPPER,glows:!0}),[e.CASSITERITE]:a(`Tin stone`,`SnO₂`,5982790,`powder`,{pile:.4,conduct:.18}),[e.TIN]:a(`Tin`,`Sn`,0xcfd6dc,`solid`,{pile:.35,conduct:.24,glows:!0}),[e.BRONZE]:a(`Bronze`,`Cu + Sn`,0xcf9a3a,`solid`,{pile:.45,conduct:.24,glows:!0}),[e.HEMATITE]:a(`Iron ore`,`Fe₂O₃`,9187110,`powder`,{pile:.4,conduct:.18}),[e.IRON]:a(`Iron`,`Fe`,7831690,`solid`,{pile:.45,conduct:.24,glows:!0}),[e.STEEL]:a(`Steel`,`Fe + C`,0xaebccb,`solid`,{pile:.5,conduct:.24,glows:!0}),[e.SULFUR]:a(`Sulfur`,`S`,0xf2da2e,`powder`,{pile:.3,ignite:232,burnsAt:520,fuel:220,fume:t.SO2,tint:i.SULFUR}),[e.SALTPETER]:a(`Saltpeter`,`KNO₃`,0xe9e6f5,`powder`,{pile:.25,tint:i.POTASSIUM}),[e.GUNPOWDER]:a(`Gunpowder`,`KNO₃ + S + C`,3816772,`powder`,{pile:.3}),[e.OIL]:a(`Plant oil`,`triglyceride`,0xc9a227,`liquid`,{pile:.1,ignite:300,burnsAt:920,fuel:420,fume:t.SMOKE}),[e.LAVA]:a(`Lava`,`molten rock`,0xff5a1f,`liquid`,{pile:.3,conduct:.12,cold:{at:640,to:e.STONE,p:.05,rx:`lavaCool`}}),[e.OBSIDIAN]:a(`Obsidian`,`volcanic glass`,2892608,`solid`,{pile:.6,conduct:.05}),[e.ACID]:a(`Sulfuric acid`,`H₂SO₄`,0xc6e84a,`liquid`,{pile:.1}),[e.LYE]:a(`Lye`,`KOH`,0xc8b8e8,`liquid`,{pile:.1}),[e.SOAP]:a(`Soap`,`C₁₇H₃₅COOK`,0xf7c6d8,`solid`,{pile:.4}),[e.ICE]:a(`Ice`,`H₂O`,0xc7ecff,`solid`,{pile:.4,conduct:.16,hot:{at:1,to:e.WATER,p:.05,rx:`melt`}}),[e.SODIUM]:a(`Sodium`,`Na`,0xdedbd2,`solid`,{pile:.35,ignite:260,burnsAt:900,fuel:160,tint:i.SODIUM}),[e.GYPSUM]:a(`Gypsum`,`CaSO₄`,0xe7dcd6,`powder`,{pile:.3}),[e.SEED]:a(`Seeds`,`starch + hope`,0xd7b45a,`plant`,{pile:.08,ignite:300,burnsAt:600,fuel:40}),[e.SPROUT]:a(`Sprouts`,`C₆H₁₂O₆`,8372302,`plant`,{pile:.02,ignite:320,burnsAt:600,fuel:60}),[e.CROP]:a(`Ripe grain`,`(C₆H₁₀O₅)ₙ`,0xe9b93c,`plant`,{pile:.02,ignite:260,burnsAt:700,fuel:90,fume:t.SMOKE}),[e.ALUMINIUM]:a(`Aluminium`,`Al`,0xe3e8ec,`powder`,{pile:.3}),[e.FIRE]:a(`Fire`,`heat + light`,0xffa53a,`fire`,{pile:0}),[e.TREE]:a(`Tree`,`living wood`,5077562,`plant`,{pile:0,conduct:.1,ignite:360,burnsAt:760,fuel:420,fume:t.SMOKE}),[e.FOOD]:a(`Food`,``,0xe9b93c,`plant`),[e.DRINK]:a(`Fresh water`,``,4169688,`liquid`)},s=[{rx:`slake`,a:e.QUICKLIME,b:e.WATER,to:[e.SLAKED,e.NONE],p:.35,heat:330,gas:t.STEAM},{rx:`dissolve`,a:e.SALT,b:e.WATER,to:[e.NONE,e.BRINE],p:.05},{rx:`smeltCopper`,a:e.MALACHITE,b:e.CHARCOAL,to:[e.COPPER,e.CHARCOAL],p:.05,min:780,gas:t.CO2},{rx:`smeltTin`,a:e.CASSITERITE,b:e.CHARCOAL,to:[e.TIN,e.CHARCOAL],p:.05,min:850,gas:t.CO2},{rx:`smeltIron`,a:e.HEMATITE,b:e.CHARCOAL,to:[e.IRON,e.CHARCOAL],p:.05,min:1200,gas:t.CO2},{rx:`bronze`,a:e.COPPER,b:e.TIN,to:[e.BRONZE,e.BRONZE],p:.08,min:900},{rx:`steel`,a:e.IRON,b:e.CHARCOAL,to:[e.STEEL,e.NONE],p:.012,min:1300},{rx:`glass`,a:e.SAND,b:e.ASH,to:[e.GLASS,e.GLASS],p:.04,min:900},{rx:`rust`,a:e.IRON,b:e.WATER,to:[e.HEMATITE,e.NONE],p:.004},{rx:`rust`,a:e.IRON,b:e.BRINE,to:[e.HEMATITE,e.NONE],p:.02},{rx:`lye`,a:e.ASH,b:e.WATER,to:[e.NONE,e.LYE],p:.05},{rx:`soap`,a:e.LYE,b:e.OIL,to:[e.SOAP,e.SOAP],p:.06},{rx:`saltIce`,a:e.SALT,b:e.ICE,to:[e.NONE,e.BRINE],p:.08,heat:-12},{rx:`acidLime`,a:e.ACID,b:e.LIMESTONE,to:[e.NONE,e.GYPSUM],p:.12,gas:t.CO2},{rx:`neutral`,a:e.ACID,b:e.SLAKED,to:[e.WATER,e.GYPSUM],p:.15,heat:60},{rx:`neutral`,a:e.ACID,b:e.LYE,to:[e.WATER,e.WATER],p:.15,heat:60},{rx:`acidIron`,a:e.ACID,b:e.IRON,to:[e.NONE,e.NONE],p:.08,gas:t.H2},{rx:`acidWood`,a:e.ACID,b:e.WOOD,to:[e.NONE,e.CHARCOAL],p:.08,heat:90,gas:t.STEAM},{rx:`sodium`,a:e.SODIUM,b:e.WATER,to:[e.LYE,e.NONE],p:.5,heat:500,gas:t.H2,boom:5},{rx:`sodium`,a:e.SODIUM,b:e.BRINE,to:[e.LYE,e.NONE],p:.5,heat:500,gas:t.H2,boom:5},{rx:`lavaWater`,a:e.LAVA,b:e.WATER,to:[e.OBSIDIAN,e.NONE],p:.4,heat:-500,gas:t.STEAM},{rx:`thermite`,a:e.ALUMINIUM,b:e.HEMATITE,to:[e.IRON,e.STONE],p:.5,min:700,heat:2200}],c={fire:{name:`Burning wood`,eq:`C₆H₁₀O₅ + 6 O₂ → 6 CO₂ + 5 H₂O`,text:`Wood catches at about 280° and burns near 780°.`,hint:`Something your people can gather, and a spark.`},charcoal:{name:`Making charcoal`,eq:`wood → C + vapour`,text:`Wood heated without enough air cooks instead of burning. Pack the pile tight.`,hint:`A big, tightly packed wood fire leaves something in the middle.`},sprout:{name:`Growing`,eq:`6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂`,text:`Seeds on wet soil turn light, air and water into food.`,hint:`Seeds and wet ground.`},fertilise:{name:`Feeding the soil`,eq:`K⁺ and NO₃⁻ → roots`,text:`Potash and saltpeter are both plant food. Crops beside them shoot up.`,hint:`Ash is not useless to a farmer.`},boil:{name:`Boiling`,eq:`H₂O (l) → H₂O (g)`,text:`Water above 100° leaves as steam and takes heat with it.`,hint:`Water and heat.`},quench:{name:`Putting out fire`,eq:`heat + H₂O → steam`,text:`Water steals the heat a fire needs to keep going.`,hint:`Water on burning wood.`},fireClay:{name:`Firing clay`,eq:`Al₂Si₂O₅(OH)₄ → brick + 2 H₂O`,text:`Above 650° clay loses its water for good and turns to brick.`,hint:`Clay next to a hot fire.`},smeltCopper:{name:`Smelting copper`,eq:`Cu₂CO₃(OH)₂ + C → 2 Cu + 2 CO₂ + H₂O`,text:`Hot charcoal pulls the oxygen out of green malachite and leaves copper.`,hint:`A green stone mixed into burning charcoal.`},smeltTin:{name:`Smelting tin`,eq:`SnO₂ + C → Sn + CO₂`,text:`The same trick as copper, on a heavy dark stone.`,hint:`Tin stone mixed into burning charcoal.`},bronze:{name:`Bronze`,eq:`Cu + Sn → bronze`,text:`A little tin melted into copper makes something harder than either.`,hint:`Two metals, touching, very hot.`},calcine:{name:`Burning lime`,eq:`CaCO₃ → CaO + CO₂`,text:`Limestone above 825° breathes out carbon dioxide and becomes quicklime.`,hint:`Limestone in a charcoal fire.`},slake:{name:`Slaking lime`,eq:`CaO + H₂O → Ca(OH)₂ + heat`,text:`Quicklime drinks water so fiercely that it boils. It can start fires.`,hint:`Quicklime is very, very dry.`},set:{name:`Mortar setting`,eq:`Ca(OH)₂ + CO₂ → CaCO₃ + H₂O`,text:`Slaked lime slowly breathes carbon dioxide back in and turns to stone again.`,hint:`Slaked lime left near a fire's breath.`},dissolve:{name:`Dissolving salt`,eq:`NaCl → Na⁺ + Cl⁻`,text:`Salt vanishes into water, but it is still in there.`,hint:`Salt and water.`},evaporate:{name:`Salt pans`,eq:`NaCl (aq) → NaCl (s) + steam`,text:`Boil salt water away and the salt comes back.`,hint:`Heat some salt water.`},freeze:{name:`Freezing`,eq:`H₂O (l) → H₂O (s)`,text:`Cold water locks into crystals.`,hint:`Frost on water.`},melt:{name:`Melting`,eq:`H₂O (s) → H₂O (l)`,text:`Ice gives up above 0°.`,hint:`Leave ice in the sun.`},saltIce:{name:`Salting ice`,eq:`NaCl + ice → colder brine`,text:`Salt melts ice, and the melting makes it colder still.`,hint:`Salt on ice.`},glass:{name:`Glass`,eq:`SiO₂ + K₂CO₃ → glass + CO₂`,text:`Potash helps sand melt at a heat a charcoal fire can reach.`,hint:`Sand, potash, and a fierce fire.`},fulgurite:{name:`Fulgurite`,eq:`SiO₂ → glass (at 1,700°+)`,text:`Lightning melts sand into glass in an instant. No potash needed.`,hint:`Lightning on sand.`},nitrogen:{name:`Lightning feeds the soil`,eq:`N₂ + O₂ → 2 NO → … → NO₃⁻`,text:`Lightning is hot enough to burn the air itself. What falls out feeds plants, and gunpowder.`,hint:`Lightning on wet ground.`},lye:{name:`Lye`,eq:`K₂CO₃ + H₂O → 2 K⁺ + OH⁻ + HCO₃⁻`,text:`Water dripped through ash turns slippery and harsh.`,hint:`Water on ash.`},soap:{name:`Soap`,eq:`fat + 3 KOH → soap + glycerol`,text:`Lye splits oil apart and makes the first soap.`,hint:`Oil, and the slippery water from ash.`},grease:{name:`Grease fire`,eq:`burning oil + H₂O → fireball`,text:`Water sinks under burning oil, flashes to steam and throws the fire everywhere. Never do this.`,hint:`Something you should never pour on burning oil.`},smother:{name:`Smothering`,eq:`no O₂, no fire`,text:`Carbon dioxide is heavy. It sits on a flame and starves it.`,hint:`Fires need to breathe.`},smeltIron:{name:`Smelting iron`,eq:`2 Fe₂O₃ + 3 C → 4 Fe + 3 CO₂`,text:`Iron needs over 1,200°, more than charcoal manages alone. Give the fire more air.`,hint:`Iron ore in burning charcoal, plus wind.`},steel:{name:`Steel`,eq:`Fe + C → steel`,text:`Leave iron in fierce charcoal and it takes in a little carbon.`,hint:`Iron, charcoal and wind, for longer.`},rust:{name:`Rust`,eq:`4 Fe + 3 O₂ → 2 Fe₂O₃`,text:`Wet iron goes back to being ore. Salt water does it faster.`,hint:`Leave iron out in the rain.`},burnSulfur:{name:`Burning sulfur`,eq:`S + O₂ → SO₂`,text:`It burns blue, and the choking gas hurts anyone who breathes it.`,hint:`Set the yellow powder alight.`},acidRain:{name:`Sulfuric acid`,eq:`2 SO₂ + O₂ + 2 H₂O → 2 H₂SO₄`,text:`Sulfur smoke soaking into water makes a fierce acid.`,hint:`Let sulfur smoke drift over water.`},acidLime:{name:`Acid on limestone`,eq:`H₂SO₄ + CaCO₃ → CaSO₄ + CO₂ + H₂O`,text:`It fizzes, and leaves soft white gypsum.`,hint:`Acid on limestone.`},acidIron:{name:`Hydrogen`,eq:`Fe + H₂SO₄ → FeSO₄ + H₂`,text:`Acid eats iron and gives off the lightest gas there is.`,hint:`Acid on iron.`},acidWood:{name:`Acid on wood`,eq:`C₆H₁₀O₅ → 6 C + 5 H₂O`,text:`The acid drags the water out of wood and leaves only carbon.`,hint:`Acid on wood.`},neutral:{name:`Neutralising`,eq:`H⁺ + OH⁻ → H₂O`,text:`An acid and a base cancel out into water, salt and warmth.`,hint:`Acid, and its opposite.`},hydrogen:{name:`Hydrogen pop`,eq:`2 H₂ + O₂ → 2 H₂O`,text:`Hydrogen burns in one bang and leaves nothing but water.`,hint:`A flame near the lightest gas.`},gunpowder:{name:`Gunpowder`,eq:`KNO₃ + S + C → black powder`,text:`Three harmless powders, mixed. A thin trail burns like a fuse. A heap does not.`,hint:`Saltpeter, sulfur and charcoal, stirred together.`},explosion:{name:`Explosion`,eq:`10 KNO₃ + 3 S + 8 C → gas + heat`,text:`Packed gunpowder turns to hot gas all at once.`,hint:`You know what to do with gunpowder.`},lavaCool:{name:`New rock`,eq:`molten rock → stone`,text:`Lava that cools slowly turns to stone.`,hint:`Wait for lava to cool.`},lavaWater:{name:`Obsidian`,eq:`molten rock + H₂O → volcanic glass`,text:`Lava that cools in an instant has no time to form crystals.`,hint:`Water on lava.`},sodium:{name:`Sodium in water`,eq:`2 Na + 2 H₂O → 2 NaOH + H₂`,text:`A metal that explodes in water. Keep it dry.`,hint:`A soft metal and a puddle.`},thermite:{name:`Thermite`,eq:`Fe₂O₃ + 2 Al → 2 Fe + Al₂O₃`,text:`Aluminium steals the oxygen from rust and gets hot enough to pour iron.`,hint:`Aluminium, iron ore, and enough heat to start it.`},flameSodium:{name:`Yellow flame`,eq:`Na: 589 nm`,text:`Salt turns fire a deep yellow.`,hint:`Throw things in a fire and watch its colour.`},flameCopper:{name:`Green flame`,eq:`Cu: 510 nm`,text:`Copper turns fire green.`,hint:`Throw things in a fire and watch its colour.`},flamePotassium:{name:`Lilac flame`,eq:`K: 766 nm`,text:`Saltpeter turns fire lilac, and feeds it.`,hint:`Throw things in a fire and watch its colour.`}},l=class{s;constructor(e=1){this.s=e>>>0||1}next(){let e=this.s;return e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,this.s=e,e/4294967296}range(e,t){return e+(t-e)*this.next()}int(e){return Math.floor(this.next()*e)}pick(e){return e[this.int(e.length)]}},u=64,d=new Float32Array(u).fill(.2),f=new Float32Array(u).fill(.009),p=new Float32Array(u).fill(1e9),m=new Float32Array(u),h=new Float32Array(u),g=new Uint8Array(u),_=new Float32Array(u).fill(1e9),v=new Float32Array(u).fill(-1e9),y=new Uint8Array(u),b=new Uint8Array(u),x=new Uint8Array(u),S=new Uint8Array(u),C=new Uint8Array(4096),w=new Uint8Array(u);f[e.NONE]=.06,d[e.NONE]=.17;for(let t of Object.keys(o)){let n=Number(t),r=o[n];n>=u||(r.conduct!==void 0&&(d[n]=r.conduct),r.ignite&&(p[n]=r.ignite,m[n]=r.burnsAt??700,h[n]=r.fuel??100,g[n]=r.fume??0),r.hot&&(_[n]=r.hot.at),r.cold&&(v[n]=r.cold.at),r.tint&&(y[n]=r.tint),r.kind===`liquid`&&(b[n]=1),(r.kind===`solid`||r.kind===`powder`)&&(S[n]=1),r.kind===`plant`&&n!==e.TREE&&(x[n]=1))}s.forEach((e,t)=>{C[e.a*u+e.b]=t+1,C[e.b*u+e.a]=t+1|128,w[e.a]=1,w[e.b]=1});var T=[0,.975,.95,.985,.988,.985],E=[``,`flameSodium`,`flameCopper`,`flamePotassium`,``,``],D=[-1,1,-256,256],O=class{mat=new Uint8Array(65536);temp=new Float32Array(65536).fill(18);life=new Float32Array(65536);lit=new Uint8Array(65536);gas=new Uint8Array(65536);gasN=new Float32Array(65536);ground=new Uint8Array(65536);wet=new Float32Array(65536);height=new Float32Array(65536);draft=new Float32Array(65536);tint=new Uint8Array(65536);made=new Uint8Array(65536);block=new Uint8Array(65536);awake=new Uint8Array(256);ambient=18;windX=.4;windY=.15;tick=0;litCount=0;landVersion=0;events=[];rng;seen=new Set;booms=[];constructor(e=7){this.rng=new l(e)}inside(e,t){return e>=2&&t>=2&&e<254&&t<254}at(e,t){return this.inside(e,t)?this.mat[(t|0)*256+(e|0)]:0}heightAt(e,t){let n=Math.max(0,Math.min(254,e)),r=Math.max(0,Math.min(254,t)),i=n|0,a=r|0,o=n-i,s=r-a,c=a*256+i,l=this.height;return(l[c]*(1-o)+l[c+1]*o)*(1-s)+(l[c+256]*(1-o)+l[c+256+1]*o)*s}wake(e,t,n=0){let r=Math.max(0,(e-n)/16|0),i=Math.min(15,(e+n)/16|0),a=Math.max(0,(t-n)/16|0),o=Math.min(15,(t+n)/16|0);for(let e=a;e<=o;e++)for(let t=r;t<=i;t++)this.awake[e*16+t]=20}each(e,t,n,r){let i=Math.max(2,Math.ceil(e-n)),a=Math.min(253,Math.floor(e+n)),o=Math.max(2,Math.ceil(t-n)),s=Math.min(253,Math.floor(t+n));for(let c=o;c<=s;c++)for(let o=i;o<=a;o++){let i=Math.hypot(o-e,c-t);i<=n&&r(c*256+o,i,o,c)}}count(e,t,n,r){let i=0;return this.each(t,n,r,t=>{this.mat[t]===e&&i++}),i}rx(e,t){this.seen.has(e)||(this.seen.add(e),this.events.push({k:`rx`,id:e,x:t%256,y:t/256|0}))}set(e,t,n=0){this.mat[e]=t,this.lit[e]=0,this.life[e]=0,this.tint[e]=0,this.made[e]=n}puff(e,t,n){(this.gas[e]===t||this.gasN[e]<n)&&(this.gasN[e]=(this.gas[e]===t?this.gasN[e]:0)+n,this.gas[e]=t)}drop(t,n,i,a=7){if(!this.inside(t,n))return-1;let o=(n|0)*256+(t|0);if((i===e.WATER||i===e.BRINE)&&this.lit[o])return this.douse(o,this.mat[o]),this.wake(t,n,2),o;if(i===e.FIRE&&this.mat[o]!==e.NONE&&this.mat[o]!==e.FIRE&&!this.block[o]){if(p[this.mat[o]]>=1e8){let e=3.6,r=o;this.each(t|0,n|0,3.5,(t,n)=>{n<e&&p[this.mat[t]]<1e8&&!this.lit[t]&&this.wet[t]<.15&&!x[this.mat[t]]&&(e=n,o=t)}),this.temp[r]=Math.max(this.temp[r],420)}let r=this.mat[o];return this.temp[o]=Math.max(this.temp[o],p[r]<1e8?950:420),r===e.GUNPOWDER?this.light(o):p[r]<1e8&&this.wet[o]<.15&&!this.lit[o]&&(this.lit[o]=1,this.life[o]=h[r],(r===e.WOOD||r===e.TREE)&&this.rx(`fire`,o),r===e.SULFUR&&this.rx(`burnSulfur`,o)),this.wake(t,n,2),o}let s=-1,c=1e9;for(let i=0;i<=a&&s<0;i++)for(let a=-i;a<=i;a++)for(let o=-i;o<=i;o++){if(Math.max(Math.abs(o),Math.abs(a))!==i)continue;let l=(t|0)+o,u=(n|0)+a;if(!this.inside(l,u))continue;let d=u*256+l;if(this.mat[d]!==e.NONE&&this.mat[d]!==e.FIRE||this.block[d]||this.ground[d]===r.SEA)continue;let f=o*o+a*a+this.rng.next()*.9;f<c&&(c=f,s=d)}if(s<0)return-1;let l=this.mat[o];return S[i]&&S[l]&&l!==i&&!this.block[o]&&this.rng.next()<.8&&(this.set(s,l,this.made[o]),this.lit[s]=this.lit[o],this.life[s]=this.life[o],this.tint[s]=this.tint[o],this.temp[s]=this.temp[o],this.wet[s]=this.wet[o],this.wake(s%256,s/256|0,2),s=o,this.temp[o]*=.5),this.set(s,i),i===e.FIRE?(this.life[s]=26+this.rng.int(16),this.temp[s]=900):i===e.LAVA?this.temp[s]=1150:i===e.ICE?this.temp[s]=-30:this.temp[s]<200&&(this.temp[s]=this.ambient),this.wake(s%256,s/256|0,2),s}step(){this.tick++,this.seen.clear();let e=this.tick&1,t=0;for(let n=0;n<256;n++){let r=e?n:255-n;if(!this.awake[r])continue;let i=this.chunk(r,e);if(i){t+=i-1,this.awake[r]=20;let e=r%16,n=r/16|0;e>0&&this.awake[r-1]<2&&(this.awake[r-1]=2),e<15&&this.awake[r+1]<2&&(this.awake[r+1]=2),n>0&&this.awake[r-16]<2&&(this.awake[r-16]=2),n<15&&this.awake[r+16]<2&&(this.awake[r+16]=2)}else this.awake[r]--}if(this.litCount=t,this.booms.length){let e=this.booms;this.booms=[];for(let t of e)this.explode(t.i%256,t.i/256|0,t.power)}this.slow()}chunk(n,r){let{mat:i,temp:a,life:s,lit:c,gas:l,gasN:u,draft:m,height:g,wet:y,rng:x}=this,S=this.ambient,C=n%16*16,T=(n/16|0)*16,E=Math.max(2,C),O=Math.min(254,C+16),k=Math.max(2,T),A=Math.min(254,T+16),j=!1,M=0;for(let n=k;n<A;n++){let C=r?n:A-1-(n-k);for(let n=E;n<O;n++){let T=r?n:O-1-(n-E),k=C*256+T,A=i[k],N=a[k],P=a[k-1]+a[k+1]+a[k-256]+a[k+256];if((N>S+3||N<S-3||P>4*S+16||P<4*S-16)&&(N+=d[A]*(P-4*N),N+=(S-N)*f[A],j=!0),m[k]>0&&(m[k]=m[k]>.03?m[k]*.985:0,j=!0),u[k]>0&&(j=!0,this.moveGas(k,N)),a[k]=N,A!==e.NONE){if(A===e.FIRE){j=!0,M++,a[k]=900+m[k]*300,s[k]--;let t=s[k]<=0;for(let n=0;n<4;n++){let r=k+D[n],o=i[r];p[o]<1e8&&!c[r]&&(a[r]+=45),(o===e.WATER||o===e.BRINE)&&(t=!0)}t&&this.set(k,e.NONE)}else if(c[k])j=!0,M++,this.burn(k,A);else if(N>p[A]&&y[k]>.15&&A!==e.OIL)j=!0,y[k]-=.02,a[k]=Math.min(N,180),x.next()<.1&&this.puff(k,t.STEAM,.5);else{if(N>p[A]){j=!0;let n=+(m[k]>.2||N>700);for(let t=0;t<4;t++){let r=k+D[t],a=i[r];(c[r]||a===e.FIRE)&&n++}if(!(l[k]===t.CO2&&u[k]>1.5)&&(A!==e.CHARCOAL||n)){c[k]=1,s[k]=h[A]*(.8+.4*x.next()),(A===e.WOOD||A===e.TREE)&&this.rx(`fire`,k),A===e.SULFUR&&this.rx(`burnSulfur`,k),M++;continue}}if(N>_[A]){let n=o[A].hot;if(x.next()<n.p){this.set(k,n.to,1),n.gas&&this.puff(k,n.gas,n.gas===t.CO2?.5:.8),n.rx&&this.rx(n.rx,k),A===e.WATER&&(a[k]=100),A===e.ICE&&(a[k]=4),j=!0;continue}}else if(N<v[A]){let e=o[A].cold;if(x.next()<e.p){this.set(k,e.to,1),e.rx&&this.rx(e.rx,k),j=!0;continue}}if(A===e.GUNPOWDER){let t=N>290&&x.next()<.3;for(let n=0;n<4&&!t;n++)t=(c[k+D[n]]===1||i[k+D[n]]===e.FIRE)&&x.next()<.3;if(t){this.light(k),j=!0;continue}}else if(A===e.SALTPETER&&N<200&&this.mixPowder(k)){j=!0;continue}(w[A]&&this.react(k,A,N)||b[A]&&this.flow(k,A,g[k]))&&(j=!0)}}}}return j?1+M:0}burn(n,a){let{mat:o,temp:s,life:c,lit:l,gas:u,gasN:d,draft:f,tint:h,rng:_}=this,v=0,b=0,x=-1,S=0;for(let t=0;t<4;t++){let r=n+D[t],a=o[r];(a===e.NONE||a===e.FIRE)&&v++,l[r]||a===e.FIRE?b++:a===e.WATER||a===e.BRINE?x=r:p[a]<1e8&&(s[r]+=8);let c=y[a];c&&c!==i.SULFUR&&_.next()<.06&&(h[n]=c,this.rx(E[c],n),a===e.SALT&&_.next()<.04&&this.set(r,e.NONE),a===e.SALTPETER&&(S=1,_.next()<.5&&this.set(r,e.NONE)))}if(y[a]&&(h[n]=y[a]),S&&(f[n]=1),x>=0){let t=o[x];this.set(x,t===e.BRINE?e.SALT:e.NONE,1),t===e.BRINE&&this.rx(`evaporate`,x),this.douse(n,a);return}if(u[n]===t.CO2&&d[n]>1.5&&f[n]<.2){l[n]=0,s[n]=Math.min(s[n],200),this.rx(`smother`,n);return}let C=f[n],w=m[a]+C*340;if(s[n]+=(w-s[n])*.5,c[n]-=1+C*1.5,g[a]&&v&&_.next()<.09&&this.puff(n,g[a],g[a]===t.SO2?.7:g[a]===t.CO2?.2:.35),a===e.CHARCOAL&&b<2&&C<.1&&_.next()<.012){l[n]=0,s[n]=240;return}if(c[n]>0)return;let T=_.next(),O=e.NONE;a===e.WOOD?v?O=T<.7?e.ASH:e.NONE:(O=T<.85?e.CHARCOAL:e.ASH,this.rx(`charcoal`,n)):a===e.TREE?O=T<.5?e.CHARCOAL:e.ASH:(a===e.CHARCOAL||a===e.CROP||a===e.SPROUT)&&(O=T<.3?e.ASH:e.NONE),this.ground[n]===r.GRASS&&(this.ground[n]=r.BURNT),this.set(n,O,1)}douse(n,r){if(r===e.OIL){this.rx(`grease`,n),this.set(n,e.NONE);let t=n%256,r=n/256|0;this.each(t,r,3.6,t=>{this.mat[t]===e.NONE&&!this.block[t]&&this.rng.next()<.65&&(this.set(t,e.FIRE),this.life[t]=14+this.rng.int(14)),this.mat[t]===e.OIL&&(this.temp[t]=700)}),this.wake(t,r,5)}else if(r!==e.SODIUM){this.lit[n]=0,this.temp[n]=90,this.wet[n]=1;for(let e=0;e<4;e++){let t=n+D[e];this.temp[t]>300&&(this.temp[t]-=160)}r===e.FIRE&&this.set(n,e.NONE),this.puff(n,t.STEAM,1.2),this.rx(`quench`,n)}}react(n,r,i){let{mat:a,temp:o,rng:c}=this;for(let l=0;l<4;l++){let d=n+D[l],f=C[r*u+a[d]];if(!f)continue;let p=s[(f&127)-1];if(p.min&&Math.max(i,o[d])<p.min||c.next()>=p.p)continue;let m=f&128?1:0,g=this.made[n],_=this.made[d],v=p.to[m],y=p.to[1-m],b=a[n],x=a[d];if(this.set(n,v,v===b?g:1),this.set(d,y,y===x?_:1),y===e.CHARCOAL||v===e.CHARCOAL){let t=y===e.CHARCOAL?d:n;o[t]>700&&(this.lit[t]=1,this.life[t]=h[e.CHARCOAL]*.5)}return p.heat&&(o[n]=Math.max(-40,o[n]+p.heat),o[d]=Math.max(-40,o[d]+p.heat)),p.gas&&this.puff(n,p.gas,p.gas===t.CO2?p.min?.3:1.6:1),p.boom&&this.booms.push({i:n,power:p.boom}),this.rx(p.rx,n),!0}return!1}flow(t,n,i){let{mat:a,height:o,rng:s,block:c,ground:l,temp:u}=this;if(l[t]===r.SEA)return this.set(t,e.NONE),!0;if(n===e.LAVA&&s.next()>.12)return!0;let d=s.int(4),f=-1,p=i-.004,m=0,h=-1;for(let r=0;r<4;r++){let s=t+D[r+d&3],l=a[s];if(l===n&&m++,l!==e.NONE||c[s])continue;let u=o[s];u<p?(p=u,f=s):u<i+.03&&(h=s)}if(f<0&&m>=2&&h>=0&&s.next()<.4&&(f=h),f>=0)return a[f]=n,this.made[f]=this.made[t],this.lit[f]=0,this.life[f]=0,this.tint[f]=0,n===e.LAVA?u[f]=u[t]:u[f]=u[t]*.7+u[f]*.3,a[t]=e.NONE,this.made[t]=0,!0;if(l[t]===r.BASIN||n===e.LAVA)return!1;if(s.next()<(n===e.WATER?.014:.003)&&(this.set(t,e.NONE),n===e.WATER)){this.wet[t]=1;for(let e=0;e<4;e++){let n=t+D[e];this.wet[n]=Math.min(1,this.wet[n]+.45)}}return!0}moveGas(n,r){let{gas:i,gasN:a,height:o,rng:s,mat:c}=this,l=i[n],u=a[n]*T[l];if(u<.03){a[n]=0,i[n]=0;return}if(l===t.H2&&(r>450||this.lit[n]||c[n]===e.FIRE)){a[n]=0,i[n]=0,this.rx(`hydrogen`,n),c[n]===e.NONE&&(this.set(n,e.FIRE),this.life[n]=5),this.temp[n]+=260;for(let e=0;e<4;e++){let r=n+D[e];i[r]===t.H2&&(this.temp[r]+=700)}u>.7&&s.next()<.12&&this.booms.push({i:n,power:2});return}l===t.SO2&&c[n]===e.WATER&&s.next()<.08&&(this.set(n,e.ACID,1),this.rx(`acidRain`,n),u*=.4),l===t.CO2&&c[n]===e.SLAKED&&u>.15&&s.next()<.02&&(this.set(n,e.LIMESTONE,1),this.rx(`set`,n),u*=.3);let d=s.int(4);l===t.CO2||l===t.SO2?o[n+D[d]]>o[n]+.02&&(d=s.int(4)):s.next()<.5&&(d=s.next()<Math.abs(this.windX)/(Math.abs(this.windX)+Math.abs(this.windY)+1e-6)?+(this.windX>0):this.windY>0?3:2);let f=n+D[d],p=u*.42;(i[f]===l||a[f]<p)&&(a[f]=(i[f]===l?a[f]:0)+p,i[f]=l,u-=p),a[n]=u}mixPowder(t){let n=-1,r=-1;for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++){let o=t+i*256+a;this.mat[o]===e.SULFUR?n=o:this.mat[o]===e.CHARCOAL&&!this.lit[o]&&(r=o)}return n<0||r<0?!1:(this.rng.next()>.12||(this.set(t,e.GUNPOWDER,1),this.set(n,e.GUNPOWDER,1),this.set(r,e.GUNPOWDER,1),this.rx(`gunpowder`,t)),!0)}light(t){let n=t%256,r=t/256|0,i=0;if(this.each(n,r,2.3,t=>{this.mat[t]===e.GUNPOWDER&&i++}),i<9){this.set(t,e.FIRE),this.life[t]=7,this.temp[t]=900;return}let a=0,o=[t];for(this.mat[t]=e.NONE;o.length&&a<500;){let t=o.pop();a++;for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++){let i=t+n*256+r;this.mat[i]===e.GUNPOWDER&&(this.mat[i]=e.NONE,o.push(i))}}this.rx(`explosion`,t),this.booms.push({i:t,power:a})}explode(t,n,i){let{rng:a}=this,o=Math.min(20,2+Math.sqrt(i)*.95),s=[];this.each(t,n,o,(i,c,l,u)=>{if(this.block[i])return;let d=1-c/o,f=this.mat[i];if(this.ground[i]!==r.SEA&&this.ground[i]!==r.BASIN&&(this.height[i]=Math.max(-.4,this.height[i]-d*Math.min(.8,o*.06)),this.ground[i]!==r.ROCK&&a.next()<d*1.6&&(this.ground[i]=r.BURNT)),this.temp[i]=Math.max(this.temp[i],250+d*900),f===e.NONE||f===e.FIRE)a.next()<d*.5&&(this.set(i,e.FIRE),this.life[i]=4+a.int(12));else if(f!==e.GUNPOWDER&&(this.set(i,e.NONE),f!==e.TREE&&a.next()<.7)){let e=(o-c)*(.8+a.next())+1,r=Math.atan2(u-n,l-t)+a.range(-.5,.5);s.push([l+Math.cos(r)*e,u+Math.sin(r)*e,f])}});for(let[e,t,n]of s)this.drop(e,t,n,3);this.wake(t,n,o+6),this.landVersion++,this.events.push({k:`boom`,x:t,y:n,r:o})}strike(t,n){let{rng:i}=this;this.each(t,n,4,(t,n)=>{let a=this.mat[t],o=1-n/5;if(!(this.block[t]||this.ground[t]===r.SEA)){if(a===e.SAND||a===e.NONE&&this.ground[t]===r.SAND&&n<2)this.set(t,e.GLASS,1),this.rx(`fulgurite`,t),this.temp[t]=900;else{if(a===e.NONE){if(this.wet[t]>.25&&i.next()<.3*o){this.set(t,e.SALTPETER,1),this.rx(`nitrogen`,t);return}i.next()<.35*o&&(this.set(t,e.FIRE),this.life[t]=8+i.int(20))}this.temp[t]=Math.max(this.temp[t],1500*o),this.ground[t]===r.GRASS&&i.next()<o&&(this.ground[t]=r.BURNT)}}}),this.wake(t,n,8),this.events.push({k:`strike`,x:t,y:n})}gust(e,t,n,r,i=13){this.each(e,t,i,(e,t)=>{this.draft[e]=Math.max(this.draft[e],Math.min(1,1.5*(1-t/i)))});let a=Math.hypot(n,r)||1;this.windX=n/a,this.windY=r/a,this.wake(e,t,i+2)}frost(t,n,r=9){this.each(t,n,r,(t,n)=>{this.temp[t]=this.temp[t]>300?this.temp[t]-500:-45*(1-n/(r*1.4)),this.mat[t]===e.FIRE&&this.set(t,e.NONE)}),this.wake(t,n,r+2)}shape(t,n,i,a=9){this.each(t,n,a,(t,n)=>{if(this.block[t]||this.ground[t]===r.BASIN)return;let o=.5+.5*Math.cos(Math.PI*n/a);this.height[t]=Math.max(-1.2,Math.min(7,this.height[t]+i*o)),this.height[t]>.12&&this.ground[t]===r.SEA?this.ground[t]=r.SAND:this.height[t]<0&&this.ground[t]!==r.SEA&&(this.ground[t]=r.SEA,this.set(t,e.NONE))}),this.wake(t,n,a+2),this.landVersion++}slow(){let{mat:t,wet:n,life:i,ground:a,rng:o,temp:s}=this,c=this.tick*4%256;for(let l=Math.max(2,c);l<Math.min(254,c+4);l++)for(let c=2;c<254;c++){let u=l*256+c;n[u]>0&&(n[u]=n[u]>.02?n[u]*.988:0);let d=a[u];d===r.BURNT&&o.next()<.012&&s[u]<60&&(a[u]=r.GRASS);let f=t[u];if(!x[f]||f===e.CROP)continue;if(s[u]>90||s[u]<-4){this.set(u,e.NONE);continue}if(d!==r.GRASS&&d!==r.DIRT&&d!==r.BURNT||n[u]<.12){f===e.SPROUT&&(i[u]-=.02,i[u]<-.4&&this.set(u,e.NONE));continue}let p=1;for(let n=0;n<4;n++){let r=u+D[n],i=t[r];if(i===e.ASH||i===e.SALTPETER){p=3,o.next()<.25&&this.set(r,e.NONE),this.rx(`fertilise`,u);break}}n[u]-=.008,i[u]+=(f===e.SEED?.34:.055)*p*(.7+.6*o.next()),i[u]<1||(f===e.SEED?(this.set(u,e.SPROUT),this.rx(`sprout`,u)):(this.set(u,e.CROP),i[u]=o.next()))}}},k={x:128,y:128},A={hearth:{x:128,y:128},totem:{x:128,y:110},basin:{x:148,y:141,r:6.5},stock:{x:107,y:124,r:7},crucible:{x:163,y:120,r:9},kiln:{x:145,y:105},field:{x:126,y:156,r:11},gate:{x:187,y:83,r:6},wonder:{x:204,y:64},shore:{x:70,y:214}},j=[[101,143],[89,133],[93,104],[107,95],[84,118],[123,90],[139,88],[156,97],[178,113],[180,129],[171,142],[160,156]],M=(e,t,n,r,i,a,o,s,c,l)=>({id:e,name:t,mat:n,era:r,faith:i,cap:a,refill:o,pour:s,spread:c,about:l}),N=[M(`water`,`Water`,e.WATER,0,0,140,7,60,2,`Drink, grow things, put out fires.`),M(`seeds`,`Seeds`,e.SEED,0,0,36,1.4,22,4.5,`Scatter on grass, then keep it wet.`),M(`ember`,`Ember`,e.FIRE,0,6,12,.7,14,1,`Sets things alight. Be careful.`),M(`wood`,`Wood`,e.WOOD,0,30,45,1.8,26,2.4,`Fuel and walls. Packed tight, it makes charcoal.`),M(`clay`,`Clay`,e.CLAY,1,0,50,2.2,26,2.4,`Soft until it is fired.`),M(`stone`,`Stone`,e.STONE,1,130,45,1.8,24,2.4,`Does not burn. Good for walls around a fire.`),M(`sand`,`Sand`,e.SAND,1,190,50,2.2,34,2.6,`Smothers fires. Melts, if you can get it hot enough.`),M(`malachite`,`Malachite`,e.MALACHITE,2,0,45,2,26,2.4,`A pretty green stone with a metal hiding in it.`),M(`limestone`,`Limestone`,e.LIMESTONE,2,360,45,2,26,2.4,`Old seashells, pressed into rock.`),M(`salt`,`Salt`,e.SALT,2,430,36,1.5,26,2.4,`Colours flames, melts ice, keeps food.`),M(`tinstone`,`Tin stone`,e.CASSITERITE,3,0,45,2,26,2.4,`Heavy, dark and dull. Worth it.`),M(`oil`,`Plant oil`,e.OIL,3,800,45,2,34,2,`Burns hot. Never put it out with water.`),M(`hematite`,`Iron ore`,e.HEMATITE,4,0,45,2,26,2.4,`Needs a hotter fire than charcoal makes alone.`),M(`sulfur`,`Sulfur`,e.SULFUR,4,1300,40,1.7,26,2.4,`Yellow, smelly, burns blue.`),M(`saltpeter`,`Saltpeter`,e.SALTPETER,4,1500,45,2,26,2.4,`Feeds plants. Feeds fire much faster.`),M(`lava`,`Lava`,e.LAVA,5,0,45,1.4,24,2,`The inside of the world.`),M(`aluminium`,`Aluminium`,e.ALUMINIUM,5,2300,45,1.8,26,2.4,`Light, and hungry for oxygen.`),M(`sodium`,`Sodium`,e.SODIUM,5,2500,24,.9,10,1.8,`Keep it dry.`),M(`acid`,`Acid`,e.ACID,5,2700,40,1.6,26,2,`Eats iron, stone and careless people.`)],P=[{id:`rain`,name:`Rain`,era:0,faith:16,cool:45,about:`A cloud that waters a wide patch of land.`},{id:`bless`,name:`Bless`,era:0,faith:55,cool:40,about:`Heals people and hurries crops.`},{id:`wind`,name:`Wind`,era:1,faith:95,cool:9,about:`Drag to blow. Fires burn hotter and faster.`},{id:`lightning`,name:`Lightning`,era:1,faith:160,cool:20,about:`Melts sand, feeds soil, starts fires, scares wolves.`},{id:`raise`,name:`Raise land`,era:2,faith:290,cool:12,about:`Pulls up a hill.`},{id:`sink`,name:`Lower land`,era:2,faith:330,cool:12,about:`Presses down a hollow.`},{id:`frost`,name:`Frost`,era:3,faith:650,cool:28,about:`Freezes water and kills fires.`},{id:`star`,name:`Falling star`,era:5,faith:2100,cool:60,about:`A piece of the sky, delivered.`}],F={max:100,start:20,found:7,boom:6,strike:3,flame:2,birth:1,prayer:.25,death:-14,throwPerson:-2,fade:.08,fadeTo:30,possess:8,possessDrain:.7,avatar:30,avatarDrain:1.3,hasten:7},ee={prayer:.17,idle:.018,found:8,foundPerEra:7,birth:2,eraBonus:20,witness:1.5},te=[{name:`Stone Age`,opening:`Six people, one island, and you.`,cloth:0xa9835a,accent:0xe8d9b5,goals:[{k:`learn`,rx:`fire`,text:`Show them fire`},{k:`harvest`,n:60},{k:`store`,mat:e.WOOD,n:20},{k:`people`,n:8}]},{name:`Clay Age`,opening:`They have fire and fields. Now give them something to shape.`,cloth:0xc77b4f,accent:0xf3cf9a,goals:[{k:`learn`,rx:`fireClay`,text:`Show them fired clay`},{k:`store`,mat:e.BRICK,n:28},{k:`store`,mat:e.CHARCOAL,n:16},{k:`people`,n:11}]},{name:`Copper Age`,opening:`There is metal inside the green stone.`,cloth:5217420,accent:0xe58a56,goals:[{k:`learn`,rx:`smeltCopper`,text:`Show them copper`},{k:`store`,mat:e.COPPER,n:24},{k:`store`,mat:e.SLAKED,n:16},{k:`people`,n:14}]},{name:`Bronze Age`,opening:`Two soft metals make one hard one.`,cloth:9259627,accent:0xe3b34c,goals:[{k:`store`,mat:e.BRONZE,n:24},{k:`store`,mat:e.GLASS,n:14},{k:`store`,mat:e.SOAP,n:10},{k:`people`,n:17}]},{name:`Iron Age`,opening:`Red rock, black coal and your own breath.`,cloth:4678031,accent:0xc9d3dd,goals:[{k:`store`,mat:e.IRON,n:24},{k:`store`,mat:e.STEEL,n:8},{k:`store`,mat:e.GUNPOWDER,n:24},{k:`gate`}]},{name:`Age of Powder`,opening:`They want to build something you will see from up there.`,cloth:6963087,accent:0xffd56b,goals:[{k:`wonder`}]}],ne={[e.GUNPOWDER]:30,[e.STEEL]:12,[e.COPPER]:12,[e.SALT]:12,[e.SALTPETER]:12},re=[{rx:`charcoal`,needs:{[e.WOOD]:3},out:e.CHARCOAL,n:3,secs:5,keep:20},{rx:`fireClay`,needs:{[e.CLAY]:3,[e.WOOD]:1},out:e.BRICK,n:3,secs:5,keep:14},{rx:`smeltCopper`,needs:{[e.MALACHITE]:3,[e.CHARCOAL]:1},out:e.COPPER,n:3,secs:6,keep:12},{rx:`calcine`,needs:{[e.LIMESTONE]:3,[e.CHARCOAL]:1},out:e.QUICKLIME,n:3,secs:5,keep:6},{rx:`slake`,needs:{[e.QUICKLIME]:3},out:e.SLAKED,n:3,secs:4,keep:8,water:!0},{rx:`smeltTin`,needs:{[e.CASSITERITE]:3,[e.CHARCOAL]:1},out:e.TIN,n:3,secs:6,keep:9},{rx:`bronze`,needs:{[e.COPPER]:3,[e.TIN]:1,[e.CHARCOAL]:1},out:e.BRONZE,n:4,secs:7,keep:8},{rx:`glass`,needs:{[e.SAND]:3,[e.ASH]:1,[e.CHARCOAL]:1},out:e.GLASS,n:3,secs:7,keep:8},{rx:`soap`,needs:{[e.OIL]:2,[e.ASH]:1},out:e.SOAP,n:2,secs:5,keep:6,water:!0},{rx:`smeltIron`,needs:{[e.HEMATITE]:3,[e.CHARCOAL]:2},out:e.IRON,n:3,secs:8,keep:12},{rx:`steel`,needs:{[e.IRON]:2,[e.CHARCOAL]:1},out:e.STEEL,n:2,secs:8,keep:6},{rx:`gunpowder`,needs:{[e.SALTPETER]:2,[e.SULFUR]:1,[e.CHARCOAL]:1},out:e.GUNPOWDER,n:4,secs:6,keep:6}],ie={[e.CLAY]:10,[e.WOOD]:6},ae=[{name:`Hide tent`,cost:{[e.WOOD]:8},room:2,warm:.45},{name:`Brick hut`,cost:{[e.BRICK]:8,[e.WOOD]:4},room:3,warm:.65},{name:`Limewashed house`,cost:{[e.BRICK]:6,[e.SLAKED]:3,[e.WOOD]:4},room:3,warm:.8},{name:`Glazed house`,cost:{[e.BRICK]:6,[e.GLASS]:2,[e.BRONZE]:2},room:4,warm:.92},{name:`Stone house`,cost:{[e.STONE]:8,[e.IRON]:2,[e.WOOD]:6},room:4,warm:1},{name:`Tall house`,cost:{[e.STONE]:8,[e.STEEL]:2,[e.GLASS]:2},room:5,warm:1}],oe=`Ama.Bero.Cato.Dunn.Esk.Fina.Goro.Hesh.Ilka.Joss.Kiv.Luma.Moro.Nim.Oda.Pell.Quin.Runa.Sab.Tovi.Ugo.Vesh.Wren.Xan.Yara.Zed.Arlo.Bix.Cori.Dax.Emi.Fenn.Gala.Huck.Inga.Juno.Kett.Lark.Mika.Noor.Orin.Pia.Rook.Suki.Tamsin.Ulla.Vito.Willa.Yuri.Zola`.split(`.`),se=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function ce(e){let t=(t,n)=>{let r=t*374761393+n*668265263+e*0x4bf19f61|0;return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296};return(e,n)=>{let r=Math.floor(e),i=Math.floor(n),a=e-r,o=n-i,s=a*a*(3-2*a),c=o*o*(3-2*o);return(t(r,i)*(1-s)+t(r+1,i)*s)*(1-c)+(t(r,i+1)*(1-s)+t(r+1,i+1)*s)*c}}function le(e,t){let n=ce(t),i=new l(t*7+3),{height:a,ground:o}=e;for(let e=0;e<256;e++)for(let t=0;t<256;t++){let r=e*256+t,i=t-k.x,o=e-k.y,s=Math.hypot(i,o*1.04)+(n(t/26,e/26)-.5)*34+(n(t/9+40,e/9)-.5)*7,c=-.9+2.1*se(116,82,s);c+=(n(t/18+9,e/18+4)-.5)*.7*se(116,90,s);let l=Math.hypot(t-204,e-62)+(n(t/11+70,e/11)-.5)*12;c+=2.7*se(46,20,l)*se(112,96,Math.hypot(i,o)*.98),c+=1.3*se(34,4,Math.hypot(t-60,e-82));let u=se(66,50,Math.hypot(i,o));c=c*(1-u)+(1.2+(n(t/14,e/14)-.5)*.1)*u;let d=se(17,11,Math.hypot(t-A.wonder.x,e-A.wonder.y));c=c*(1-d)+3.6*d,a[r]=c}let s=A.basin;e.each(s.x,s.y,s.r,(e,t)=>{a[e]=1.12-.5*(1-(t/s.r)**2)});for(let e=1;e<255;e++)for(let t=1;t<255;t++){let i=e*256+t,s=a[i],c=Math.abs(a[i+1]-a[i-1])+Math.abs(a[i+256]-a[i-256]);o[i]=s<0?r.SEA:s<.42+(n(t/6,e/6)-.5)*.2?r.SAND:c>.3||s>2.7?r.ROCK:r.GRASS}e.each(s.x,s.y,s.r,e=>{o[e]=r.BASIN});let c=A.field;e.each(c.x,c.y,c.r,(e,t)=>{t<c.r-n(e%256/3,e/256/3)*3&&(o[e]=r.DIRT)});let u=A.crucible;e.each(u.x,u.y,u.r,e=>{o[e]=r.PAVED}),e.each(A.hearth.x,A.hearth.y,3.5,e=>{o[e]=r.PAVED}),e.each(A.stock.x,A.stock.y,A.stock.r,e=>{o[e]=r.PAVED});let d=(e,t,n)=>{for(let[r,i]of j)if(Math.hypot(r-e,i-t)<n+7)return!1;for(let r of[A.basin,A.crucible,A.stock,A.field,A.gate])if(Math.hypot(r.x-e,r.y-t)<r.r+n+2)return!1;for(let r of[A.hearth,A.totem,A.kiln])if(Math.hypot(r.x-e,r.y-t)<n+9)return!1;return Math.hypot(A.wonder.x-e,A.wonder.y-t)>15},f=[];for(let e=0;e<6e3&&f.length<230;e++){let e=i.range(20,236),t=i.range(20,236);o[(t|0)*256+(e|0)]===r.GRASS&&d(e,t,2)&&(Math.hypot(e-k.x,t-k.y)<44||n(e/22+200,t/22+10)<.46&&i.next()>.06||f.some(n=>Math.hypot(n.x-e,n.y-t)<4.2)||f.push({id:f.length,x:e,y:t,size:i.range(.75,1.25),grow:1,kind:+(n(e/30+77,t/30)>.55),gone:0}))}for(let t of f)de(e,t);let p=[];for(let t=0;t<3e3&&p.length<18;t++){let t=i.range(0,Math.PI*2),n=i.range(36,74),a=k.x+Math.cos(t)*n,o=k.y+Math.sin(t)*n;e.ground[(o|0)*256+(a|0)]===r.GRASS&&d(a,o,2)&&(f.some(e=>Math.hypot(e.x-a,e.y-o)<4)||p.some(e=>Math.hypot(e.x-a,e.y-o)<7)||p.push({id:p.length,x:a,y:o,berries:5,wait:0}))}let m=[];for(let t=0;t<3e3&&m.length<16;t++){let t=i.range(30,226),n=i.range(30,226),a=e.ground[(n|0)*256+(t|0)];a!==r.GRASS&&a!==r.ROCK||!d(t,n,3)||Math.hypot(t-k.x,n-k.y)<46||f.some(e=>Math.hypot(e.x-t,e.y-n)<5)||m.some(e=>Math.hypot(e.x-t,e.y-n)<12)||m.push({id:m.length,x:t,y:n,r:i.range(2.2,3.4),z:0,vx:0,vy:0,vz:0,held:!1})}return{trees:f,bushes:p,boulders:m}}var ue=[[0,0],[1,0],[-1,0],[0,1],[0,-1]];function de(t,n){for(let[r,i]of ue){let a=((n.y|0)+i)*256+(n.x|0)+r;t.mat[a]===e.NONE&&t.set(a,e.TREE)}}function fe(t,n){let r=0,i=0;for(let[a,o]of ue){let s=((n.y|0)+o)*256+(n.x|0)+a;t.mat[s]===e.TREE&&(r++,t.lit[s]&&i++)}return{left:r,lit:i}}function pe(t,n){for(let[r,i]of ue){let a=((n.y|0)+i)*256+(n.x|0)+r;t.mat[a]===e.TREE&&t.set(a,e.NONE)}}var me=9,he=.4,ge=new Set([e.WOOD,e.CHARCOAL,e.ASH,e.SAND,e.GLASS,e.CLAY,e.BRICK,e.STONE,e.LIMESTONE,e.QUICKLIME,e.SLAKED,e.SALT,e.MALACHITE,e.COPPER,e.CASSITERITE,e.TIN,e.BRONZE,e.HEMATITE,e.IRON,e.STEEL,e.SULFUR,e.SALTPETER,e.GUNPOWDER,e.OBSIDIAN,e.SOAP,e.GYPSUM,e.ALUMINIUM,e.OIL]);function _e(t){let{mat:n,temp:r,lit:i,made:a}=t.chem,o=[],s=[],c=A.crucible,l=!1;t.chem.each(c.x,c.y,c.r,e=>{(i[e]||r[e]>90)&&(l=!0)});for(let u=6;u<26;u++)for(let d=6;d<26;d++){if(Math.hypot(d*8+4-k.x,u*8+4-k.y)>66)continue;let f=t.s.time-t.touched[u*32+d],p=0,m=0,h=0,g=0,_=0,v=0;for(let t=u*8;t<u*8+8;t++)for(let o=d*8;o<d*8+8;o++){let s=t*256+o,u=n[s];u&&(u===e.CROP?(g++,_=o,v=t):f<6||!ge.has(u)||i[s]||r[s]>70||Math.hypot(o-c.x,t-c.y)<=c.r+.5&&(l||!a[s]||f<14)||(p++,m=o,h=t))}p&&o.push({x:m,y:h,n:p}),g&&s.push({x:_,y:v,n:g})}return{piles:o,crops:s}}function ve(e,t,n){let r=e.s.nextId++,i={id:r,name:oe[(r*7+e.s.seed)%oe.length],look:e.rng.int(1e4),x:t,y:n,z:0,vx:0,vy:0,vz:0,px:t,py:n,pz:0,dir:e.rng.range(0,6.28),pace:0,food:.8,water:.7,warm:1,rest:.9,hp:1,mood:.7,age:1,home:-1,task:null,load:null,held:!1,indoors:!1,hot:0,inspired:0,think:``,act:`idle`,actT:0};return e.s.people.push(i),i}function ye(e,t,n,r){t.hp-=n,t.hot=Math.max(t.hot,.6),t.indoors=!1,t.hp<=0&&be(e,t,r)}function be(e,t,n){let r=e.s.people.indexOf(t);if(!(r<0)){e.s.people.splice(r,1),t.load&&e.put(t.load.mat,t.load.n),e.s.deaths++,e.events.push({k:`death`,x:t.x,y:t.y,name:t.name,why:n}),e.awe(F.death,`${t.name} died`);for(let t of e.s.people)t.mood*=.8}}var xe=(e,t,n,r=0,i)=>({k:e,x:t,y:n,step:0,t:0,ref:r,...i?{rx:i}:{}});function Se(t,n,i,a){let o=t.chem;if(!o.inside(i,a))return!0;let s=(a|0)*256+(i|0);if(o.block[s])return!o.block[(n.y|0)*256+(n.x|0)];let c=o.ground[s],l=o.mat[s];return c===r.SEA&&o.height[s]<-.25||c===r.BASIN&&Math.hypot(i-A.basin.x,a-A.basin.y)<A.basin.r-1||l===e.LAVA||l===e.ACID||o.temp[s]>95&&o.temp[(n.y|0)*256+(n.x|0)]<95}var I=[0,.5,-.5,1,-1,1.6,-1.6,2.2,-2.2];function Ce(e,t,n,r,i,a=1){let o=n-t.x,s=r-t.y,c=Math.hypot(o,s);if(c<=i)return!0;let l=t.rest<.1||t.food<.05?.6:1,u=Math.min(c,me*a*l*(t.inspired>0?1.35:1)*(t.age<1?.8:1)*R),d=Math.atan2(s,o),f=t.look&1?1:-1;for(let n of I){let r=d+n*f,i=t.x+Math.cos(r)*u,a=t.y+Math.sin(r)*u;if(Se(e,t,t.x+Math.cos(r)*(u+.9),t.y+Math.sin(r)*(u+.9)))continue;t.x=i,t.y=a,t.pace+=u;let o=r-t.dir;o=Math.atan2(Math.sin(o),Math.cos(o)),t.dir+=o*.35;break}return t.act=`walk`,!1}var we=(e,t,n)=>{e.dir=Math.atan2(n-e.y,t-e.x)};function Te(e){let t=e.s;for(let n of[...t.people])if(n.px=n.x,n.py=n.y,n.pz=n.z,n.hot>0&&(n.hot-=R),n.inspired>0&&(n.inspired-=R),n.held)n.act=`held`;else if(n.z>0||n.vz!==0||Math.hypot(n.vx,n.vy)>.5){let t=e.fly(n,!1);n.act=`fall`,t>34&&(ye(e,n,(t-34)/110,`a long fall`),e.events.push({k:`thud`,x:n.x,y:n.y,s:20})),t&&e.chem.ground[(n.y|0)*256+(n.x|0)]===r.SEA&&(e.events.push({k:`splash`,x:n.x,y:n.y}),L(e,n))}else Ee(e,n),n.hp<=0||(et(e,n),n.hp<=0||(t.possessed===n.id?mt(e,n):(n.age<1&&(n.age=Math.min(1,n.age+R/70)),tt(e,n),n.task||=it(e,n),ut(e,n,n.task))));let n=t.people;for(let e=0;e<n.length;e++)for(let t=e+1;t<n.length;t++){let r=n[e],i=n[t];if(r.indoors||i.indoors||r.held||i.held)continue;let a=i.x-r.x,o=i.y-r.y,s=a*a+o*o;if(s>3.2||s<1e-4)continue;let c=.03/Math.sqrt(s);r.x-=a*c,r.y-=o*c,i.x+=a*c,i.y+=o*c}let i=A.hearth;for(let e of n){let t=e.x-i.x,n=e.y-i.y,r=Math.hypot(t,n);if(r<3.4&&r>.01&&!e.held&&e.z<=0&&!e.indoors){let i=Math.min(.35,3.4-r)/r;e.x+=t*i,e.y+=n*i}}}function L(e,t){let n=Math.atan2(k.y-t.y,k.x-t.x);for(let i=0;i<120&&(t.x+=Math.cos(n),t.y+=Math.sin(n),e.chem.ground[(t.y|0)*256+(t.x|0)]===r.SEA);i++);t.px=t.x,t.py=t.y,t.vx=t.vy=t.vz=0,t.z=0,t.water=Math.min(1,t.water),t.warm*=.6}function Ee(t,n){let r=t.s,i=t.night||t.dusk;n.food=Math.max(0,n.food-R/210),n.water=Math.max(0,n.water-R/210);let a=n.act===`sleep`;if(n.rest=Math.max(0,Math.min(1,n.rest+(a?R/40:-R/230))),r.hearth.lit&&Math.hypot(n.x-A.hearth.x,n.y-A.hearth.y)<17||t.chem.temp[(n.y|0)*256+(n.x|0)]>26)n.warm=Math.min(1,n.warm+R/12);else if(!i)n.warm=Math.min(1,n.warm+R/25);else{let e=n.indoors&&n.home>=0?r.houses[n.home]:void 0,t=e&&e.tier>=0?ae[e.tier].warm:0;n.warm=Math.max(0,n.warm-R/48*(1-t)*(r.hearth.lit?.6:1))}let o=``;n.food<=0&&(n.hp-=R/75,o=`hunger`),n.water<=0&&(n.hp-=R/60,o=`thirst`),n.warm<=0&&(n.hp-=R/60,o=`cold`),o||(n.hp=Math.min(1,n.hp+R/60*(t.has(e.SOAP)>0?2:1)));let s=(.3*Math.min(1,n.food*1.6)+.3*Math.min(1,n.water*1.6)+.25*n.warm+.15*Math.min(1,n.rest*2))*(.4+.6*n.hp);n.mood+=(s-n.mood)*R*.15,n.think=n.water<.3?`water`:n.food<.25?`food`:n.warm<.35?`cold`:n.hp<.4?`hurt`:``,n.hp<=0&&be(t,n,o)}function et(t,n){if(n.indoors)return;let r=t.chem,i=(n.y|0)*256+(n.x|0),a=r.mat[i],o=0,s=``;r.lit[i]||a===e.FIRE||r.temp[i]>260?(o=.22,s=`fire`):a===e.LAVA?(o=1.2,s=`lava`):a===e.ACID&&(o=.3,s=`acid`),t.choking(n.x,n.y)&&(o+=.035,s||=`sulfur smoke`),o&&(ye(t,n,o*R,s),n.hp>0&&n.task?.k!==`flee`&&t.s.possessed!==n.id&&(n.task=xe(`flee`,n.x+t.rng.range(-2,2),n.y+t.rng.range(-2,2))))}function tt(t,n){let r=n.task?.k;if(r===`flee`||r===`drink`||r===`eat`||n.indoors&&n.water>.12&&n.food>.08)return;let i=t.s.wolves.find(e=>!e.held&&!e.leaving&&Math.hypot(e.x-n.x,e.y-n.y)<11+t.s.era);if(i&&r!==`fight`)n.task=n.age>=1&&n.hp>.45&&(t.s.era>=1||t.s.people.filter(e=>Math.hypot(e.x-i.x,e.y-i.y)<14).length>2)?xe(`fight`,i.x,i.y,i.id):xe(`flee`,i.x,i.y);else if(n.water<.32&&t.basinWater+t.basinBad>0)n.indoors=!1,n.task=xe(`drink`,A.basin.x,A.basin.y);else if(n.food<.3&&t.has(e.FOOD)>=1)n.indoors=!1,n.task=xe(`eat`,A.stock.x,A.stock.y);else{if(n.food<.3&&r!==`forage`){let e=nt(t,n);if(e>=0){n.indoors=!1,n.task=xe(`forage`,t.s.bushes[e].x,t.s.bushes[e].y,e);return}}n.warm<.3&&t.s.hearth.lit&&r!==`warm`&&r!==`sleep`&&(n.task=xe(`warm`,A.hearth.x,A.hearth.y))}}function nt(e,t){let n=-1,r=1e9;for(let i of e.s.bushes){let e=Math.hypot(i.x-t.x,i.y-t.y);i.berries>0&&e<r&&(r=e,n=i.id)}return n}var rt=(e,t)=>{let n=e.id*.618%1*Math.PI*2,r=t+e.id%3*1.6;return[Math.cos(n)*r,Math.sin(n)*r]};function it(t,n){let r=t.s,i=A.stock;if(n.load){let e=_t(n.load.mat);return{...xe(`haul`,e.x,e.y),step:2}}if(t.dusk&&n.age>=.3){let[e,t]=rt(n,6.5);return xe(`pray`,A.totem.x+e,A.totem.y+1+t)}if(t.night){if(r.hearth.fuel<14&&t.has(e.WOOD)>=2&&!r.people.some(e=>e.task?.k===`stoke`))return xe(`stoke`,i.x,i.y);let a=n.home>=0?r.houses[n.home]:void 0;if(a&&a.tier>=0)return xe(`sleep`,a.x,a.y,1);let[o,s]=rt(n,5.5);return xe(`sleep`,A.hearth.x+o,A.hearth.y+s,0)}if(n.age<.6)return at(t,n);let a=e=>r.people.reduce((t,r)=>t+ +(r!==n&&r.task?.k===e),0),o=r.people.length,s=null,c=0,l=(e,r)=>{let i=e-Math.hypot(r.x-n.x,r.y-n.y)*.018+t.rng.next()*.4;i>c&&(c=i,s=r)},u=r.hearth.lit?26:t.knows(`fire`)?60:0;r.hearth.fuel<u&&t.has(e.WOOD)>=2&&!a(`stoke`)&&l(9,xe(`stoke`,i.x,i.y));let d=(e,t,i,o)=>{if(!(a(t)>=o))for(let a of e)r.people.some(e=>e!==n&&e.task?.k===t&&e.task.step<2&&Math.hypot(e.task.x-a.x,e.task.y-a.y)<5)||l(i+Math.min(1,a.n/20),xe(t,a.x,a.y))};d(t.crops,`harvest`,7.4,Math.ceil(o/2)),d(t.piles,`haul`,7,Math.ceil(o/2));let f=t.has(e.FOOD);if(f<o*2.5&&a(`forage`)<Math.ceil(o/3)){let e=nt(t,n);e>=0&&l(f<o?8:5.6,xe(`forage`,r.bushes[e].x,r.bushes[e].y,e))}let p=t.has(e.WOOD);if(p<22+r.era*6&&a(`chop`)<Math.max(1,Math.floor(o/5))){let e=-1,t=1e9;for(let a of r.trees){if(a.gone||a.grow<.8)continue;let o=Math.hypot(a.x-n.x,a.y-n.y)+Math.hypot(a.x-i.x,a.y-i.y)*.7;o<t&&!r.people.some(e=>e!==n&&e.task?.k===`chop`&&e.task.ref===a.id)&&(t=o,e=a.id)}e>=0&&l(p<6?8:5.8,xe(`chop`,r.trees[e].x,r.trees[e].y,e))}if(a(`build`)<3){let e=ot(t);e!==null&&l(7.8,xe(`build`,i.x,i.y,e))}if(a(`craft`)<1+Math.floor(r.era/2)+ +(o>11)){let e=t.recipeFor();e&&l(6.8,xe(`craft`,i.x,i.y,0,e))}if(r.era===5&&!r.wonder.ready&&r.gate.open&&a(`wonder`)<5){for(let[e,n]of Object.entries(ne))if((r.wonder.got[Number(e)]??0)<n&&t.has(Number(e))>0){l(8.2,xe(`wonder`,i.x,i.y,Number(e)));break}}return s??at(t,n)}function at(e,t){let n=e.rng.range(0,6.28),r=e.rng.range(6,24);return xe(`wander`,k.x+Math.cos(n)*r,k.y+Math.sin(n)*r)}function ot(e){let t=e.s,n=(t,n)=>{let r=Object.entries(t).filter(([e,t])=>(n[Number(e)]??0)<t);return!r.length||r.some(([t])=>e.has(Number(t))>0)};if(t.era>=1&&!t.kiln.built)return n(ie,t.kiln.got)?-1:null;for(let e=0;e<t.houses.length;e++){let r=t.houses[e];if((r.tier<0||r.want>r.tier)&&n(ae[r.want].cost,r.got))return e}if(t.houses.some(e=>e.tier<0||e.want>e.tier))return null;let r=t.people.length+2>=e.room,i=n=>{let i=te[t.era].goals.find(e=>e.k===`store`&&e.mat===n);return e.has(n)-(r||!i||i.k!==`store`?0:i.n)},a=e=>Object.entries(ae[e].cost).every(([e,t])=>i(Number(e))>=t),o=-1;for(let e=Math.min(t.era,ae.length-1);e>=0&&o<0;e--)a(e)&&(o=e);if(o<0)return null;if(r&&t.houses.length<j.length){let[e,n]=j[t.houses.length];return t.houses.push({plot:t.houses.length,x:e,y:n,tier:-1,want:o,got:{},work:0,hp:1}),t.houses.length-1}let s=t.houses.findIndex(e=>e.tier>=0&&e.tier<o);return s<0?null:(t.houses[s].want=o,t.houses[s].got={},t.houses[s].work=0,s)}function st(e){e.task=null,e.act=`idle`}function ct(e,t){t.load&&=(e.put(t.load.mat,t.load.n),e.events.push({k:`stored`,mat:t.load.mat,n:t.load.n}),null)}var lt=(e,t,n,r,i,a)=>{t.actT+=R,t.actT>=n&&(t.actT=0,e.events.push({k:`work`,what:r,x:i,y:a}))};function ut(t,n,r){let i=t.s,a=t.chem,o=(1+i.era*.14)*(n.inspired>0?1.5:1);if(r.t+=R,r.t>55&&r.k!==`sleep`&&r.k!==`pray`)n.indoors=!1,st(n);else switch(r.k){case`drink`:{let i=A.basin,o=Math.atan2(n.y-i.y,n.x-i.x);if(!r.step){Ce(t,n,i.x+Math.cos(o)*(i.r+.5),i.y+Math.sin(o)*(i.r+.5),1.2,1.15)&&(r.step=1,r.t=0);return}if(n.act=`drink`,we(n,i.x,i.y),r.t<1.3)return;let s=2,c=0;a.each(i.x,i.y,i.r+1,n=>{if(!s)return;let r=a.mat[n];r===e.WATER?(a.set(n,e.NONE),s--):(r===e.BRINE||r===e.ACID||r===e.LYE||r===e.OIL)&&(c=Math.max(c,r===e.BRINE?.08:.25),t.basinWater<2&&(a.set(n,e.NONE),s--))}),a.wake(i.x,i.y,i.r),s<2&&(n.water=Math.min(1,n.water+.45*(2-s))),c&&ye(t,n,c,`bad water`),st(n);return}case`eat`:{let i=_t(e.FOOD);if(!r.step){Ce(t,n,i.x,i.y,1.8,1.1)&&(r.step=1,r.t=0);return}if(n.act=`eat`,r.t<1.2)return;t.has(e.FOOD)>=1&&(t.put(e.FOOD,-1),n.food=Math.min(1,n.food+.5)),st(n);return}case`forage`:{let a=i.bushes[r.ref];if(!r.step){if(a.berries<1){st(n);return}Ce(t,n,a.x,a.y,2)&&(r.step=1,r.t=0);return}if(n.act=`pick`,we(n,a.x,a.y),lt(t,n,.6,`pick`,a.x,a.y),r.t<2.4/o)return;let s=Math.min(4,a.berries);a.berries-=s,n.food<.5&&s>0&&(s--,n.food=Math.min(1,n.food+.55)),s>0&&(n.load={mat:e.FOOD,n:s}),st(n);return}case`harvest`:{if(!r.step){Ce(t,n,r.x,r.y,1.2)&&(r.step=1,r.t=0);return}if(n.act=`pick`,lt(t,n,.35,`pick`,n.x,n.y),r.t<1.1/o)return;let s=0,c=8+i.era*2;a.each(r.x,r.y,3.6,n=>{s>=c||a.mat[n]!==e.CROP||(s++,a.set(n,t.rng.next()<.5?e.SEED:e.NONE))}),s&&(n.load={mat:e.FOOD,n:s*he},i.harvested+=s),st(n);return}case`haul`:if(!r.step){Ce(t,n,r.x,r.y,1.4)&&(r.step=1,r.t=0);return}if(r.step===1){if(n.act=`pick`,r.t<.5)return;let t=0,o=0,s=10+i.era*2;if(a.each(r.x,r.y,4.2,n=>{let r=a.mat[n];if(t>=s||!ge.has(r)||a.lit[n]||a.temp[n]>70||o&&r!==o)return;let i=n%256,c=n/256|0;Math.hypot(i-A.crucible.x,c-A.crucible.y)<=A.crucible.r+.5&&!a.made[n]||(o=r,t++,a.set(n,e.NONE))}),!t){st(n);return}n.load={mat:o,n:t};let c=_t(o);r.x=c.x,r.y=c.y,r.step=2,r.t=0;return}Ce(t,n,r.x,r.y,1.5,.92)&&(ct(t,n),st(n));return;case`chop`:{let s=i.trees[r.ref];if(s.gone){st(n);return}if(!r.step){Ce(t,n,s.x,s.y,2.3)&&(r.step=1,r.t=0);return}if(n.act=`chop`,we(n,s.x,s.y),lt(t,n,.55,`chop`,s.x,s.y),r.t<4/o)return;pe(a,s),s.gone=170+t.rng.int(120),t.events.push({k:`timber`,id:s.id}),n.load={mat:e.WOOD,n:7+i.era},st(n);return}case`stoke`:{let a=_t(e.WOOD),o=A.hearth;if(!r.step){if(!Ce(t,n,a.x,a.y,1.6))return;let i=Math.min(4,t.has(e.WOOD));if(i<1){st(n);return}t.put(e.WOOD,-i),n.load={mat:e.WOOD,n:i},r.step=1;return}if(!Ce(t,n,o.x,o.y,4))return;if(n.load&&(i.hearth.fuel=Math.min(70,i.hearth.fuel+n.load.n*8),n.load=null,r.t=0),n.act=`pick`,we(n,o.x,o.y),i.hearth.lit||!t.knows(`fire`)){st(n);return}r.t>1.6&&(i.hearth.lit=!0,t.events.push({k:`hearth`,lit:!0}),st(n));return}case`build`:return dt(t,n,r,o);case`craft`:return pt(t,n,r,o);case`wonder`:{let e=A.wonder;if(!r.step){let e=_t(r.ref);if(!Ce(t,n,e.x,e.y,1.6))return;let a=Math.min(10,t.has(r.ref),(ne[r.ref]??0)-(i.wonder.got[r.ref]??0));if(a<1){st(n);return}t.put(r.ref,-a),n.load={mat:r.ref,n:a},r.step=1,r.t=0;return}if(!Ce(t,n,e.x,e.y,5))return;n.load&&(i.wonder.got[n.load.mat]=(i.wonder.got[n.load.mat]??0)+n.load.n,n.load=null,t.events.push({k:`work`,what:`hammer`,x:e.x,y:e.y})),st(n);return}case`pray`:{if(!t.dusk){st(n);return}if(!r.step){Ce(t,n,r.x,r.y,.8,1.15)&&(r.step=1);return}n.act=`pray`,we(n,A.totem.x,A.totem.y);let e=ee.prayer*(.3+n.mood)*(1+i.era*.4)*R;i.faith+=e,t.awe(F.prayer/i.people.length*R,``),n.actT+=R,n.actT>1.5&&(n.actT=0,t.events.push({k:`orb`,x:n.x,y:n.y}));return}case`sleep`:if(!t.night){n.indoors=!1,st(n);return}if(!r.step){Ce(t,n,r.x,r.y,r.ref?5.2:.9)&&(r.step=1);return}r.ref&&(n.indoors=!0),n.act=`sleep`,!r.ref&&i.hearth.fuel<10&&t.has(e.WOOD)>=2&&!i.people.some(e=>e.task?.k===`stoke`)&&(n.task=xe(`stoke`,A.stock.x,A.stock.y));return;case`warm`:{let[e,r]=rt(n,5);Ce(t,n,A.hearth.x+e,A.hearth.y+r,1)&&(n.act=`warm`,we(n,A.hearth.x,A.hearth.y),n.warm>.9||!i.hearth.lit)&&st(n);return}case`flee`:{let e=Math.hypot(n.x-r.x,n.y-r.y)+.01;if(e>20||r.t>3.5){st(n);return}let a=i.wolves.length>0&&i.hearth.lit;Ce(t,n,a?A.hearth.x:n.x+(n.x-r.x)/e*8,a?A.hearth.y:n.y+(n.y-r.y)/e*8,5,1.7)?st(n):n.act=`run`;return}case`gape`:if(r.step===2&&!Ce(t,n,r.x,r.y,11+n.id*7%12,1.9))return;we(n,r.x,r.y),n.act=r.step&&(r.step!==2||n.id%4!=0)?`cheer`:`gape`,r.t>1.8&&st(n);return;case`fight`:{let e=i.wolves.find(e=>e.id===r.ref);if(!e||e.leaving){st(n);return}if(!Ce(t,n,e.x,e.y,2.2,1.4))return;n.act=`chop`,we(n,e.x,e.y),n.actT+=R,n.actT>.8&&(n.actT=0,e.hp-=.16+.07*i.era,t.events.push({k:`work`,what:`hit`,x:e.x,y:e.y}));return}case`mourn`:case`wander`:if(!r.step){Ce(t,n,r.x,r.y,1,.6)&&(r.step=1,r.t=0);return}n.act=`idle`,r.t>2+n.id%3&&st(n)}}function dt(t,n,r,i){let a=t.s,o=r.ref<0,s=o?null:a.houses[r.ref];if(!o&&(!s||s.tier>=0&&s.want<=s.tier)||o&&a.kiln.built){st(n);return}let c=o?ie:ae[s.want].cost,l=o?a.kiln.got:s.got,u=o?A.kiln.x:s.x,d=o?A.kiln.y:s.y;if(!r.step){let e=Object.entries(c).filter(([e,t])=>(l[Number(e)]??0)<t).map(([e])=>Number(e));if(!e.length){r.step=2;return}let i=e.find(e=>t.has(e)>=1);if(i===void 0){st(n);return}let a=_t(i);if(!Ce(t,n,a.x,a.y,1.6))return;let o=Math.min(6,t.has(i),c[i]-(l[i]??0));t.put(i,-o),n.load={mat:i,n:o},r.step=1,r.t=0;return}if(r.step===1){if(!Ce(t,n,u,d,6))return;n.load&&=(l[n.load.mat]=(l[n.load.mat]??0)+n.load.n,null),r.step=Object.entries(c).every(([e,t])=>(l[Number(e)]??0)>=t)?2:0,r.t=0;return}if(!Ce(t,n,u,d,6))return;n.act=`hammer`,we(n,u,d),lt(t,n,.5,`hammer`,u,d);let f=o?a.kiln:s;if(f.work+=R*i,!(f.work<7)){o?(a.kiln.built=!0,t.events.push({k:`built`,x:u,y:d,name:`Kiln`})):(s.tier=s.want,s.hp=1,s.work=0,s.got={},t.events.push({k:`built`,x:u,y:d,name:ae[s.tier].name})),ft(t),t.placeBlocks(),t.chem.each(u,d,4.4,n=>{let r=t.chem.mat[n];r&&(t.chem.set(n,e.NONE),ge.has(r)&&t.put(r,1))});for(let e of a.people){let t=Math.hypot(e.x-u,e.y-d);t<5&&!e.indoors&&(e.x=u+(e.x-u)/(t+.01)*5.4,e.y=d+(e.y-d)/(t+.01)*5.4+.1)}st(n)}}function ft(e){let t=e.s.houses.map(e=>e.tier>=0?ae[e.tier].room:0);for(let n of e.s.people)n.home>=0&&t[n.home]>0?t[n.home]--:n.home=-1;for(let n of e.s.people)if(n.home<0){let e=t.findIndex(e=>e>0);e>=0&&(n.home=e,t[e]--)}}function pt(t,n,r,i){let a=re.find(e=>e.rx===r.rx),o=t.s,s=A.kiln,c=Object.entries(a.needs).map(([e,t])=>[Number(e),t]);if(!r.step){let e=_t(c[0][0]);if(!Ce(t,n,e.x,e.y,1.6))return;if(!c.every(([e,n])=>t.has(e)>=n)){st(n);return}for(let[e,n]of c)t.put(e,-n);n.load={mat:c[0][0],n:0},r.step=1,r.t=0}else if(r.step===1)Ce(t,n,s.x-3+n.id%3*3,s.y+5.5,1.2)&&(r.step=2,r.t=0,n.load=null);else if(n.act=`craft`,we(n,s.x,s.y),lt(t,n,.7,`craft`,s.x,s.y),o.kiln.busy=1.2,!(r.t<a.secs/i)){if(a.water){let n=2;t.chem.each(A.basin.x,A.basin.y,A.basin.r,r=>{n&&t.chem.mat[r]===e.WATER&&(t.chem.set(r,e.NONE),n--)})}n.load={mat:a.out,n:a.n},t.events.push({k:`crafted`,mat:a.out,x:s.x,y:s.y}),a.needs[e.CHARCOAL]&&t.rng.next()<.5&&t.put(e.ASH,1),st(n)}}function mt(t,n){let r=t.s,i=t.chem,a=Math.hypot(t.steer.x,t.steer.y);n.hp=Math.min(1,n.hp+R*.05),n.inspired=1;for(let e of r.people)e!==n&&Math.hypot(e.x-n.x,e.y-n.y)<18&&(e.inspired=8);a>.1?Ce(t,n,n.x+t.steer.x/a*4,n.y+t.steer.y/a*4,.1,1.75):n.act=`idle`;let o=r.wolves.find(e=>!e.held&&Math.hypot(e.x-n.x,e.y-n.y)<3.4);if(o){n.act=`chop`,we(n,o.x,o.y),(n.actT+=.05)>.3&&(n.actT=0,o.hp-=.5,t.events.push({k:`work`,what:`hit`,x:o.x,y:o.y}));return}Math.hypot(n.x-A.stock.x,n.y-A.stock.y)<A.stock.r&&n.load&&ct(t,n),Math.hypot(n.x-A.basin.x,n.y-A.basin.y)<A.basin.r+2&&n.water<.8&&t.basinWater>2&&(n.water=1);let s=r.houses.find(e=>(e.tier<0||e.want>e.tier)&&Math.hypot(e.x-n.x,e.y-n.y)<7);if(s&&a<.1){let e=ae[s.want].cost;Object.entries(e).every(([e,t])=>(s.got[Number(e)]??0)>=t)&&(n.act=`hammer`,we(n,s.x,s.y),lt(t,n,.3,`hammer`,s.x,s.y),s.work+=R*3)}let c=n.load?.mat,l=30-(n.load?.n??0);if(l<=0)return;let u=(e,t)=>{n.load={mat:e,n:Math.min(30,(n.load?.n??0)+t)}};if(!c||c===e.FOOD){let a=0;i.each(n.x,n.y,2.6,n=>{i.mat[n]===e.CROP&&a<l&&(a++,i.set(n,t.rng.next()<.5?e.SEED:e.NONE))}),a&&(u(e.FOOD,a*he),r.harvested+=a,t.events.push({k:`work`,what:`pick`,x:n.x,y:n.y}));let o=r.bushes.find(e=>e.berries>0&&Math.hypot(e.x-n.x,e.y-n.y)<2.6);o&&(u(e.FOOD,o.berries),o.berries=0,t.events.push({k:`work`,what:`pick`,x:o.x,y:o.y}))}if(!c||c===e.WOOD){let a=r.trees.find(e=>!e.gone&&e.grow>.6&&Math.hypot(e.x-n.x,e.y-n.y)<3);if(a){n.act=`chop`,we(n,a.x,a.y),lt(t,n,.2,`chop`,a.x,a.y),(n.hot=0)==0&&(a.grow-=.025)<.61&&(pe(i,a),a.gone=170+t.rng.int(120),a.grow=1,t.events.push({k:`timber`,id:a.id}),u(e.WOOD,9));return}}i.each(n.x,n.y,2.2,t=>{let r=i.mat[t];!ge.has(r)||i.lit[t]||i.temp[t]>70||n.load&&(n.load.mat!==r||n.load.n>=30)||(i.set(t,e.NONE),u(r,1))})}function ht(t){let n=t.s;if(t.night&&t.day>=2&&n.wolfDay<t.day&&t.phase>.72){n.wolfDay=t.day;let e=Math.min(6,1+Math.floor(t.day/2)),i=t.rng.range(0,6.28),a=0;for(let o=0;o<60&&a<e;o++){let e=k.x+Math.cos(i+t.rng.range(-.3,.3))*t.rng.range(68,86),o=k.y+Math.sin(i+t.rng.range(-.3,.3))*t.rng.range(68,86);t.chem.inside(e,o)&&t.chem.ground[(o|0)*256+(e|0)]!==r.SEA&&(n.wolves.push({id:n.nextId++,x:e,y:o,z:0,vx:0,vy:0,vz:0,px:e,py:o,pz:0,dir:0,pace:0,hp:1,held:!1,full:0,bite:0,leaving:!1}),a++)}a&&t.events.push({k:`howl`})}for(let i of[...n.wolves]){i.px=i.x,i.py=i.y,i.pz=i.z;let a=(i.y|0)*256+(i.x|0);if((t.chem.temp[a]>220||t.chem.mat[a]===e.ACID||t.chem.mat[a]===e.LAVA)&&(i.hp-=R*.8,i.leaving=!0),i.hp<=0){n.wolves.splice(n.wolves.indexOf(i),1),t.events.push({k:`wolfdown`,x:i.x,y:i.y}),t.awe(1.5,`Wolf driven off`);continue}if(i.held)continue;if(i.z>0||i.vz!==0||Math.hypot(i.vx,i.vy)>.5){let e=t.fly(i,!1);e&&(i.hp-=e/60,i.leaving=!0,t.chem.ground[(i.y|0)*256+(i.x|0)]===r.SEA&&(t.events.push({k:`splash`,x:i.x,y:i.y}),i.hp=0));continue}(!t.night||i.full>2)&&(i.leaving=!0);let o=0,s=0,c=null,l=60;if(!i.leaving)for(let e of n.people){if(e.indoors||e.held)continue;let t=Math.hypot(e.x-i.x,e.y-i.y);t<l&&(l=t,c=e)}if(i.leaving){let e=Math.atan2(i.y-k.y,i.x-k.x);if(o=i.x+Math.cos(e)*10,s=i.y+Math.sin(e)*10,Math.hypot(i.x-k.x,i.y-k.y)>88){n.wolves.splice(n.wolves.indexOf(i),1);continue}}else c?(o=c.x,s=c.y):(o=A.stock.x,s=A.stock.y);let u=o-i.x,d=s-i.y,f=Math.hypot(u,d)+.001;u/=f,d/=f;let p=(e,t,n)=>{let r=i.x-e,a=i.y-t,o=Math.hypot(r,a)+.01;if(o<n){let e=(n-o)/n*5;u+=r/o*e-a/o*.6,d+=a/o*e+r/o*.6}};if(n.hearth.lit&&p(A.hearth.x,A.hearth.y,25),t.chem.awake[(i.y/16|0)*16+(i.x/16|0)]&&t.chem.litCount>0&&t.chem.each(i.x,i.y,6,(e,n,r,i)=>{t.chem.lit[e]&&p(r,i,7)}),n.avatar&&p(n.avatar.x,n.avatar.y,26),i.bite=Math.max(0,i.bite-R),!i.leaving&&c&&l<2){i.bite||(i.bite=1.1,ye(t,c,.2-.02*n.era,`a wolf`),i.full+=.4,t.events.push({k:`work`,what:`hit`,x:c.x,y:c.y}));continue}if(!i.leaving&&!c&&f<3){i.bite||(i.bite=1.5,i.full+=.7,t.put(e.FOOD,-2));continue}let m=Math.hypot(u,d)||1,h=(i.leaving?16:11)*R,g=i.x+u/m*h,_=i.y+d/m*h;t.chem.inside(g,_)&&!t.chem.block[(_|0)*256+(g|0)]?(i.x=g,i.y=_):(i.x+=d/m*h,i.y-=u/m*h),i.pace+=h,i.dir=Math.atan2(d,u)}}var R=.05,gt=[e.FOOD,e.WOOD,e.CHARCOAL,e.BRICK,e.STONE,e.CLAY,e.ASH,e.SAND,e.GLASS,e.MALACHITE,e.COPPER,e.LIMESTONE,e.QUICKLIME,e.SLAKED,e.SALT,e.CASSITERITE,e.TIN,e.BRONZE,e.OIL,e.SOAP,e.HEMATITE,e.IRON,e.STEEL,e.SULFUR,e.SALTPETER,e.GUNPOWDER,e.GYPSUM,e.OBSIDIAN,e.ALUMINIUM];function _t(e){let t=Math.max(0,gt.indexOf(e)),n=1.25*Math.sqrt(t+.3),r=t*2.39996;return{x:A.stock.x+Math.cos(r)*n,y:A.stock.y+Math.sin(r)*n}}var vt=gt,yt=class{chem;s;rng;events=[];clouds=[];blessing=null;scoop=null;piles=[];crops=[];basinWater=0;basinBad=0;touched=new Float32Array(1024).fill(-99);dull=0;danger=null;pourLeft=0;second=0;wasReady=!1;constructor(t=4,n){if(n){this.chem=n.chem,this.s=n.state,this.rng=new l(n.state.time*1e3|7),this.placeBlocks(),this.scan();return}this.chem=new O(t+100),this.rng=new l(t);let r=le(this.chem,t);this.s={version:1,seed:t,time:6.8,era:0,faith:0,awe:F.start,people:[],wolves:[],...r,houses:[],stores:{[e.FOOD]:10,[e.WOOD]:4},hearth:{lit:!1,fuel:34},kiln:{built:!1,got:{},work:0,busy:0},gate:{open:!1},wonder:{got:{},ready:!1,lit:0},charge:{},cool:{},open:[],found:[],avatar:null,possessed:-1,nextId:1,harvested:0,births:0,deaths:0,birthIn:20,strangersIn:0,wolfDay:0,tips:[],won:!1};for(let e=0;e<6;e++){let t=e/6*Math.PI*2,n=ve(this,k.x+Math.cos(t)*8,k.y+Math.sin(t)*8);n.food=this.rng.range(.6,.95),n.water=this.rng.range(.42,.6)}this.unlock(!0),this.placeBlocks(),this.scan()}get phase(){return this.s.time/170%1}get day(){return Math.floor(this.s.time/170)+1}get night(){return this.phase>.68&&this.phase<.95}get dusk(){return this.phase>.58&&this.phase<=.68}get light(){let e=this.phase;return e<.05?.5+e*10:e<.56?1:e<.7?1-(e-.56)/.14:e<.93?0:(e-.93)/.07*.5}get room(){return 6+this.s.houses.reduce((e,t)=>e+(t.tier>=0?ae[t.tier].room:0),0)}get mood(){return this.s.people.length?this.s.people.reduce((e,t)=>e+t.mood,0)/this.s.people.length:0}knows(e){return this.s.found.includes(e)}has(e){return this.s.stores[e]??0}put(e,t){this.s.stores[e]=Math.max(0,this.has(e)+t)}person(e){return this.s.people.find(t=>t.id===e)}step(){let e=this.s,t=this.chem;if(e.time+=R,t.ambient=5+14*this.light,this.rng.next()<.002){let e=this.rng.range(0,6.28);t.windX=Math.cos(e)*.5,t.windY=Math.sin(e)*.5}t.step();for(let e of t.events)e.k===`rx`?this.found(e.id,e.x,e.y):e.k===`boom`?this.boomed(e.x,e.y,e.r):(this.events.push(e),this.spectacle(F.strike,`Lightning`),this.scare(e.x,e.y,16));t.events.length=0;for(let t of N)e.open.includes(t.id)&&(e.charge[t.id]=Math.min(t.cap,(e.charge[t.id]??0)+t.refill*R));for(let t of P)e.cool[t.id]&&(e.cool[t.id]=Math.max(0,e.cool[t.id]-R));this.dull=Math.max(0,this.dull-R*.35),e.awe>F.fadeTo&&(e.awe-=F.fade*R),this.danger&&(this.danger.t-=.05)<=0&&(this.danger=null),this.rain(),this.hearth(),this.wonderFuse(),this.bodies(),ht(this),Te(this),this.embodied(),e.kiln.busy>0&&(e.kiln.busy-=R),(this.second+=.05)>=1&&(this.second=0,this.everySecond())}everySecond(){let t=this.s,n=this.chem;this.scan();for(let e of t.trees)e.gone>0?(e.gone--,e.gone===0&&(e.grow=.15,de(n,e))):(e.grow<1&&(e.grow=Math.min(1,e.grow+.012)),fe(n,e).left===0&&(e.gone=170+this.rng.int(120),this.events.push({k:`timber`,id:e.id})));for(let e of t.bushes)e.berries>=5||(++e.wait>80&&(e.wait=0,e.berries++),n.temp[(e.y|0)*256+(e.x|0)]>200&&(e.berries=0,e.wait=-60));for(let r of t.houses){if(r.tier<0)continue;let t=0;n.each(r.x,r.y,6.5,r=>{(n.lit[r]||n.mat[r]===e.FIRE||n.mat[r]===e.LAVA)&&t++});let i=r.tier===0?1:r.tier<3?.4:.15;r.hp=Math.min(1,r.hp-Math.min(.12,t*.012)*i+.01),r.hp<=0&&this.wreck(r)}this.checkWonder(),this.population(),t.houses.length&&t.people.some(e=>e.home<0)&&ft(this),this.unlock();let r=this.canAdvance();r&&!this.wasReady&&this.events.push({k:`ready`}),this.wasReady=r}scan(){let t=_e(this);this.piles=t.piles,this.crops=t.crops;let n=0,r=0;this.chem.each(A.basin.x,A.basin.y,A.basin.r+1,t=>{let i=this.chem.mat[t];i===e.WATER?n++:b[i]&&r++}),this.basinWater=n,this.basinBad=r}placeBlocks(){let e=this.chem.block;e.fill(0);let t=(t,n,r)=>this.chem.each(t,n,r,t=>{e[t]=1});t(A.totem.x,A.totem.y,2.2),this.s.kiln.built&&t(A.kiln.x,A.kiln.y,3.4);for(let e of this.s.houses)e.tier>=0&&t(e.x,e.y,4.4);this.s.gate.open||t(A.gate.x,A.gate.y,A.gate.r)}found(e,t,n){if(this.s.found.includes(e))return;this.s.found.push(e);let r=ee.found+ee.foundPerEra*this.s.era;this.s.faith+=r,this.events.push({k:`found`,id:e,x:t,y:n,faith:r}),this.awe(F.found,`Discovery`)}awe(e,t){let n=this.s.awe;this.s.awe=Math.max(0,Math.min(F.max,n+e)),Math.abs(e)>=1&&this.events.push({k:`awe`,n:e,why:t})}spectacle(e,t){let n=e*Math.max(.1,1-this.dull/8);this.dull+=e,this.awe(n,t),this.s.faith+=ee.witness*(n/e)}scare(e,t,n){for(let r of this.s.people)r.held||r.indoors||r.id===this.s.possessed||Math.hypot(r.x-e,r.y-t)>n+14||(r.task={k:Math.hypot(r.x-e,r.y-t)<n?`flee`:`gape`,x:e,y:t,step:0,t:0,ref:0})}unlock(e=!1){let t=this.s;for(let n of N)!t.open.includes(n.id)&&t.era>=n.era&&t.faith>=n.faith&&(t.open.push(n.id),t.charge[n.id]=n.cap,e||this.events.push({k:`gift`,id:n.id}));for(let n of P)!t.open.includes(n.id)&&t.era>=n.era&&t.faith>=n.faith&&(t.open.push(n.id),t.cool[n.id]=0,e||this.events.push({k:`power`,id:n.id}))}nextUnlock(){let e=this.s,t=[...N,...P].filter(t=>t.era<=e.era&&!e.open.includes(t.id)).sort((e,t)=>e.faith-t.faith);if(!t[0])return null;let n=Math.max(0,...[...N,...P].filter(t=>e.open.includes(t.id)).map(e=>e.faith));return{name:t[0].name,from:Math.min(n,t[0].faith-1),at:t[0].faith}}goal(t){let n=this.s,r=(e,t,n,r=0)=>({label:e,have:Math.min(Math.floor(t),n),need:n,done:t>=n,mat:r});if(t.k===`learn`)return r(t.text,+!!this.knows(t.rx),1);if(t.k===`store`)return r(o[t.mat].name,this.has(t.mat),t.n,t.mat);if(t.k===`people`)return r(`People`,n.people.length,t.n);if(t.k===`harvest`)return r(`Grain harvested`,n.harvested,t.n,e.CROP);if(t.k===`gate`)return r(`Blast open the old gate`,+!!n.gate.open,1);let i=Object.entries(ne).reduce((e,[t,r])=>e+Math.min(r,n.wonder.got[Number(t)]??0),0),a=Object.values(ne).reduce((e,t)=>e+t,0);return n.wonder.ready?r(`Light the great firework`,+(n.wonder.lit>0),1):r(`Build the great firework`,i,a)}goals(){return te[this.s.era].goals.map(e=>this.goal(e))}canAdvance(){return this.s.era<te.length-1&&this.goals().every(e=>e.done)}advance(){if(!this.canAdvance())return!1;let e=this.s;for(let t of te[e.era].goals)t.k===`store`&&this.put(t.mat,-t.n);e.era++,e.faith+=ee.eraBonus*e.era,this.awe(20,`A new age`),this.wasReady=!1,this.events.push({k:`era`,era:e.era});for(let t of e.people)!t.held&&!t.indoors&&(t.task={k:`gape`,x:A.totem.x,y:A.totem.y,step:1,t:-3,ref:0});return this.unlock(),!0}gift(e){return N.find(t=>t.id===e)}touch(e,t){let n=(t/8|0)*32+(e/8|0);n>=0&&n<1024&&(this.touched[n]=this.s.time)}tap(){this.pourLeft=Math.max(1,this.pourLeft)}pour(e,t,n,r){let i=this.gift(e);if(!i||!this.s.open.includes(e))return 0;let a=this.s.charge[e]??0;this.pourLeft=Math.min(4,this.pourLeft+i.pour*r);let o=0;for(;this.pourLeft>=1&&a-o>=1;)this.pourLeft--,this.spill(i.mat,t,n,i.spread)<0||o++;return this.s.charge[e]=a-o,o}spill(t,n,i,a){let o=this.rng.range(0,Math.PI*2),s=a*Math.sqrt(this.rng.next()),c=n+Math.cos(o)*s,l=i+Math.sin(o)*s;if(t===e.SEED){let t=(l|0)*256+(c|0),n=this.chem.ground[t];if(!this.chem.inside(c,l)||this.chem.mat[t]!==e.NONE||n!==r.GRASS&&n!==r.DIRT&&n!==r.BURNT)return-1}let u=this.chem.drop(c,l,t);return u>=0&&this.touch(c,l),u}gather(t,n,i){let a=this.chem,o=60-(this.scoop?.n??0);if(o<=0)return!1;if(Math.hypot(t-A.stock.x,n-A.stock.y)<A.stock.r+1){let r=0,a=1.7;for(let i of vt){if(i===e.FOOD||this.has(i)<1||this.scoop&&this.scoop.mat!==i)continue;let o=_t(i),s=Math.hypot(o.x-t,o.y-n);s<a&&(a=s,r=i)}if(!r)return!1;let s=Math.min(o,this.has(r),Math.max(1,Math.round(40*i)));return this.put(r,-s),this.scoop={mat:r,n:(this.scoop?.n??0)+s},!0}let s=!1,c=Math.min(o,Math.max(1,Math.round(70*i)));return a.each(t,n,3,t=>{let n=a.mat[t];c<=0||!n||n===e.TREE||n===e.FIRE||n===e.SPROUT||n===e.CROP||a.lit[t]||a.ground[t]===r.BASIN||this.scoop&&this.scoop.mat!==n||(a.set(t,e.NONE),this.scoop={mat:n,n:(this.scoop?.n??0)+1},c--,s=!0)}),s&&a.wake(t,n,4),s}pourScoop(e,t,n){if(!this.scoop)return 0;this.pourLeft=Math.min(4,this.pourLeft+32*n);let r=0;for(;this.pourLeft>=1&&this.scoop.n-r>=1;)this.pourLeft--,this.spill(this.scoop.mat,e,t,2.2)>=0&&r++;return this.scoop.n-=r,this.scoop.n<1&&(this.scoop=null),r}cast(t,n,r,i=1,a=0){let o=P.find(e=>e.id===t),s=this.s,c=this.chem;if(!o||!s.open.includes(t))return!1;if((s.cool[t]??0)>0)return this.events.push({k:`refuse`,why:`${o.name} is still resting.`}),!1;if(s.cool[t]=o.cool,this.touch(n,r),this.events.push({k:`cast`,id:t,x:n,y:r,dx:i,dy:a}),t===`rain`)this.clouds.push({x:n,y:r,t:7}),this.spectacle(1.5,`Rain`);else if(t===`bless`){this.blessing={x:n,y:r,t:6};for(let e of s.people)Math.hypot(e.x-n,e.y-r)<18&&(e.hp=Math.min(1,e.hp+.5),e.mood=1,e.inspired=20);c.each(n,r,14,t=>{(c.mat[t]===e.SEED||c.mat[t]===e.SPROUT)&&(c.life[t]+=.55,c.wet[t]=1)}),this.spectacle(1.5,`Blessing`)}else if(t===`wind`){c.gust(n,r,i,a);for(let e of s.people)Math.hypot(e.x-n,e.y-r)<9&&!e.indoors&&(e.vx+=i*6,e.vy+=a*6)}else if(t===`lightning`){c.strike(n,r);for(let e of[...s.people]){let t=Math.hypot(e.x-n,e.y-r);t<4&&!e.indoors&&ye(this,e,.7*(1-t/5),`lightning`)}for(let e of s.wolves){let t=Math.hypot(e.x-n,e.y-r);t<7?e.hp=0:t<34&&(e.leaving=!0)}for(let e of[...s.boulders])Math.hypot(e.x-n,e.y-r)<e.r+2&&this.crack(e)}else if(t===`raise`)c.shape(n,r,.9);else if(t===`sink`)c.shape(n,r,-.9);else if(t===`frost`){c.frost(n,r,11);for(let e of s.people)Math.hypot(e.x-n,e.y-r)<10&&(e.warm=Math.max(0,e.warm-.4))}else if(t===`star`){c.explode(n,r,90);for(let t=0;t<40;t++)this.spill([e.IRON,e.HEMATITE,e.OBSIDIAN,e.LAVA][this.rng.int(4)],n,r,6);this.spectacle(16,`A falling star`)}return!0}hasten(e){let t=this.s,n=this.gift(e);return!t.open.includes(e)||(n?(t.charge[e]??0)>n.cap*.9:!(t.cool[e]??0))?!1:t.awe<F.hasten?(this.events.push({k:`refuse`,why:`Not enough awe.`}),!1):(this.awe(-F.hasten,`Hastened`),n?t.charge[e]=n.cap:t.cool[e]=0,!0)}pickAt(e,t,n=3.2){let r=null,i=n;for(let n of this.s.people){let a=Math.hypot(n.x-e,n.y-t)-.8;!n.indoors&&a<i&&(i=a,r={kind:`person`,id:n.id})}for(let n of this.s.wolves){let a=Math.hypot(n.x-e,n.y-t)-1;a<i&&(i=a,r={kind:`wolf`,id:n.id})}for(let n of this.s.boulders){let a=Math.hypot(n.x-e,n.y-t)-n.r;a<Math.min(i,1)&&(i=a,r={kind:`boulder`,id:n.id})}return r}thing(e){return e.kind===`person`?this.person(e.id):e.kind===`wolf`?this.s.wolves.find(t=>t.id===e.id):this.s.boulders.find(t=>t.id===e.id)}grab(e){let t=this.thing(e);if(!t)return!1;if(t.held=!0,t.vx=t.vy=t.vz=0,e.kind===`person`){let e=t;e.load&&=(this.put(e.load.mat,e.load.n),null),e.task=null,e.act=`held`}return!0}carry(e,t,n,r){let i=this.thing(e);return!i||!i.held?!1:(i.x=Math.max(3,Math.min(252,t)),i.y=Math.max(3,Math.min(252,n)),i.z=r,!0)}letGo(e,t,n){let r=this.thing(e);if(!r)return;let i=Math.hypot(t,n),a=i>95?95/i:1;r.held=!1,r.vx=t*a,r.vy=n*a,r.vz=i>14?Math.min(26,8+i*.2):0,e.kind===`person`&&i>40&&this.awe(F.throwPerson,`Threw someone`)}fly(e,t){if(e.held)return 0;if(e.z<=0&&e.vz<=0&&Math.abs(e.vx)+Math.abs(e.vy)<.5)return e.z=0,e.vx=e.vy=e.vz=0,0;if(e.vz-=70*R,e.x+=e.vx*R,e.y+=e.vy*R,e.z+=e.vz*R,(e.x<4||e.x>251)&&(e.vx*=-.5,e.x=Math.max(4,Math.min(251,e.x))),(e.y<4||e.y>251)&&(e.vy*=-.5,e.y=Math.max(4,Math.min(251,e.y))),e.z>0)return 0;let n=Math.hypot(e.vx*.7,e.vy*.7,e.vz);return e.z=0,e.vz=e.vz<-14?-e.vz*(t?.22:.3):0,e.vx*=t?.72:.5,e.vy*=t?.72:.5,n}bodies(){let e=this.s;for(let t of[...e.boulders]){let n=t.held||t.z>0||Math.hypot(t.vx,t.vy)>2,i=this.fly(t,!0);if(!n||t.held)continue;let a=(t.y|0)*256+(t.x|0);if(i>12){if(this.events.push({k:`thud`,x:t.x,y:t.y,s:i}),this.chem.ground[a]===r.SEA){this.events.push({k:`splash`,x:t.x,y:t.y}),e.boulders.splice(e.boulders.indexOf(t),1);continue}for(let n of[...e.people])!n.held&&!n.indoors&&Math.hypot(n.x-t.x,n.y-t.y)<t.r+1.2&&ye(this,n,i/90,`a falling rock`);for(let n of e.houses)n.tier>=0&&Math.hypot(n.x-t.x,n.y-t.y)<6&&(n.hp-=i/80,n.hp<=0&&this.wreck(n))}for(let n of e.wolves)!n.held&&Math.hypot(n.x-t.x,n.y-t.y)<t.r+1.4&&(n.hp=0);i>52&&this.crack(t)}}crack(t){let n=this.s,r=n.boulders.indexOf(t);if(!(r<0)){n.boulders.splice(r,1);for(let n=0;n<Math.round(t.r*7);n++)this.spill(this.rng.next()<.82?e.STONE:e.LIMESTONE,t.x,t.y,t.r+1.5);this.events.push({k:`crack`,x:t.x,y:t.y})}}wreck(e){e.want=e.tier,e.tier=-1,e.got={},e.work=0,e.hp=1;for(let t of this.s.people)t.indoors&&Math.hypot(t.x-e.x,t.y-e.y)<6&&(t.indoors=!1,t.task=null);this.placeBlocks(),this.events.push({k:`wrecked`,x:e.x,y:e.y})}boomed(t,n,r){let i=this.s;this.events.push({k:`boom`,x:t,y:n,r}),r>3.5&&this.spectacle(F.boom*Math.min(1.8,r/9),`Explosion`);for(let e of[...i.people]){let i=Math.hypot(e.x-t,e.y-n);if(i>r+2||e.held)continue;let a=1-i/(r+3);e.indoors=!1,i<r+1&&(e.vx=(e.x-t)/(i+.5)*34*a,e.vy=(e.y-n)/(i+.5)*34*a,e.vz=24*a,e.z=.1),ye(this,e,a*.75,`an explosion`)}for(let e of i.wolves)Math.hypot(e.x-t,e.y-n)<r+3?e.hp=0:Math.hypot(e.x-t,e.y-n)<r+40&&(e.leaving=!0);for(let e of[...i.boulders])Math.hypot(e.x-t,e.y-n)<r+1&&this.crack(e);for(let e of i.houses){let i=Math.hypot(e.x-t,e.y-n);e.tier>=0&&i<r+4&&(e.hp-=1.1*(1-i/(r+6)),e.hp<=0&&this.wreck(e))}if(!i.gate.open&&r>=6&&Math.hypot(A.gate.x-t,A.gate.y-n)<A.gate.r+r*.7){i.gate.open=!0,this.placeBlocks();for(let t=0;t<40;t++)this.spill(e.STONE,A.gate.x,A.gate.y,9);this.events.push({k:`gate`}),this.awe(15,`The gate falls`)}this.danger={x:t,y:n,t:3},this.scare(t,n,r+8)}rain(){let t=this.chem;for(let n of this.clouds){n.t-=R,n.x+=t.windX*1.5*R,n.y+=t.windY*1.5*R;for(let i=0;i<9;i++){let i=this.rng.range(0,6.283),a=15*Math.sqrt(this.rng.next()),o=n.x+Math.cos(i)*a,s=n.y+Math.sin(i)*a;if(!t.inside(o,s))continue;let c=(s|0)*256+(o|0);t.wet[c]=1;for(let e of[c+1,c-1,c+256,c-256])t.wet[e]=Math.max(t.wet[e],.7);(t.lit[c]||t.mat[c]===e.FIRE||t.ground[c]===r.BASIN||this.rng.next()<.18)&&t.drop(o,s,e.WATER,1)}}this.clouds=this.clouds.filter(e=>e.t>0);let n=this.blessing;n&&(n.t-=.05)<=0&&(this.blessing=null)}hearth(){let t=this.s.hearth,n=this.chem,r=A.hearth;if(n.tick%4)return;let i=0,a=0;if(n.each(r.x,r.y,2.4,r=>{n.mat[r]===e.WATER&&a++,n.temp[r]>280&&i++,n.mat[r]===e.WOOD&&t.fuel<60&&(n.set(r,e.NONE),t.fuel+=3)}),t.lit){if(t.fuel-=(this.night||this.dusk?.36:.1)*R*4,a>4||t.fuel<=0){t.lit=!1,t.fuel=Math.max(0,t.fuel),this.events.push({k:`hearth`,lit:!1});return}let i=()=>(r.y+this.rng.range(-1.6,1.6)|0)*256+(r.x+this.rng.range(-1.6,1.6)|0);for(let t=0;t<2;t++){let t=i();n.mat[t]===e.NONE&&(n.set(t,e.FIRE),n.life[t]=12,n.wake(r.x,r.y,3))}this.rng.next()<.01&&this.put(e.ASH,1)}else i>0&&!a&&t.fuel>0&&(t.lit=!0,this.found(`fire`,r.x,r.y),this.events.push({k:`hearth`,lit:!0}))}population(){let t=this.s,n=t.people.length;if(n<4&&!t.strangersIn&&(t.strangersIn=14),t.strangersIn&&--t.strangersIn<=0){t.strangersIn=0;for(let e=0;e<3;e++){let t=ve(this,A.shore.x+e*3,A.shore.y-e*2);t.task={k:`wander`,x:k.x+e*3,y:k.y+8,step:0,t:-30,ref:0}}this.events.push({k:`strangers`,x:A.shore.x,y:A.shore.y,n:3})}if(n<2||n>=this.room||this.mood<.5||this.has(e.FOOD)<n*.7+4||this.night||--t.birthIn>0)return;t.birthIn=22+n*2,this.put(e.FOOD,-4);let r=ve(this,A.totem.x+this.rng.range(-4,4),A.totem.y+6);r.age=0,r.food=.9,r.water=.8,t.births++,t.faith+=ee.birth,this.awe(F.birth,`A child`),this.events.push({k:`birth`,x:r.x,y:r.y,name:r.name})}checkWonder(){let e=this.s,t=e.wonder,n=A.wonder;e.era<5||e.won||(!t.ready&&Object.entries(ne).every(([e,n])=>(t.got[Number(e)]??0)>=n)&&(t.ready=!0,this.events.push({k:`built`,x:n.x,y:n.y,name:`The great firework`})),t.lit&&++t.lit>34&&(e.won=!0,e.faith+=500,this.awe(100,`They will remember this`),this.events.push({k:`won`})))}wonderFuse(){let t=this.s.wonder,n=A.wonder;if(!t.ready||t.lit||this.chem.tick%3)return;let r=!1;if(this.chem.each(n.x,n.y,5,t=>{(this.chem.temp[t]>280||this.chem.mat[t]===e.FIRE)&&(r=!0)}),r){t.lit=1,this.events.push({k:`finale`});for(let e of this.s.people)e.held||(e.indoors=!1,e.load=null,e.task={k:`gape`,x:n.x,y:n.y,step:2,t:-36,ref:0});for(let e of this.s.wolves)e.leaving=!0}}possess(e){let t=this.s,n=this.person(e);return!n||t.avatar?!1:t.awe<F.possess?(this.events.push({k:`refuse`,why:`Not enough awe.`}),!1):(this.awe(-F.possess,`Possession`),n.load&&=(this.put(n.load.mat,n.load.n),null),n.task=null,n.indoors=!1,n.held=!1,t.possessed=e,!0)}embody(e,t){let n=this.s;if(n.avatar||n.possessed>=0)return!1;if(n.awe<F.avatar)return this.events.push({k:`refuse`,why:`Not enough awe.`}),!1;this.chem.ground[(t|0)*256+(e|0)]===r.SEA&&(e=k.x,t=k.y+14),this.awe(-F.avatar,`Took a body`),n.avatar={x:e,y:t,px:e,py:t,dir:0,pace:0,era:n.era,swing:0,cool:0},this.events.push({k:`cast`,id:`avatar`,x:e,y:t,dx:0,dy:0});for(let r of n.people)Math.hypot(r.x-e,r.y-t)<40&&(r.mood=Math.min(1,r.mood+.3));return!0}leave(){let e=this.s;!e.avatar&&e.possessed<0||(e.avatar=null,e.possessed=-1,this.steer={x:0,y:0},this.events.push({k:`leave`}))}steer={x:0,y:0};stomp(){let t=this.s.avatar;if(!t||t.cool>0)return!1;t.cool=1.1,t.swing=.5;let n=this.s,r=9+t.era;this.events.push({k:`thud`,x:t.x,y:t.y,s:70});for(let e of n.wolves)Math.hypot(e.x-t.x,e.y-t.y)<r&&(e.hp=0);for(let e of[...n.boulders])Math.hypot(e.x-t.x,e.y-t.y)<r&&this.crack(e);for(let e of n.trees)!e.gone&&Math.hypot(e.x-t.x,e.y-t.y)<r*.7&&this.uproot(e,9);return this.chem.each(t.x,t.y,r*.8,t=>{this.chem.mat[t]===e.FIRE?this.chem.set(t,e.NONE):this.chem.lit[t]&&(this.chem.lit[t]=0,this.chem.temp[t]=60)}),!0}uproot(t,n){pe(this.chem,t),t.gone=170+this.rng.int(120),this.events.push({k:`timber`,id:t.id});for(let r=0;r<n;r++)this.spill(e.WOOD,t.x,t.y,2.5)}embodied(){let e=this.s,t=e.avatar;if(t){t.px=t.x,t.py=t.y,t.cool=Math.max(0,t.cool-R),t.swing=Math.max(0,t.swing-R);let n=Math.hypot(this.steer.x,this.steer.y);if(n>.1){let e=17*R*Math.min(1,n),r=t.x+this.steer.x/n*e,i=t.y+this.steer.y/n*e;this.chem.inside(r,i)&&this.chem.heightAt(r,i)>-.7&&(t.x=r,t.y=i),t.dir=Math.atan2(this.steer.y,this.steer.x),t.pace+=e}for(let n of e.people)Math.hypot(n.x-t.x,n.y-t.y)<24&&(n.inspired=6,n.mood=Math.min(1,n.mood+.04*R),e.faith+=ee.idle*2*R);for(let n of e.wolves)Math.hypot(n.x-t.x,n.y-t.y)<26&&(n.leaving=!0);e.awe-=F.avatarDrain*R}e.possessed>=0&&(e.awe-=F.possessDrain*R,this.person(e.possessed)||this.leave()),(t||e.possessed>=0)&&e.awe<=0&&(e.awe=0,this.leave())}gasAt(e,t,n){let r=(t|0)*256+(e|0);return this.chem.gas[r]===n?this.chem.gasN[r]:0}choking(e,n){return this.gasAt(e,n,t.SO2)>.25}recipeFor(){if(!this.s.kiln.built)return null;let e=null,t=1;for(let n of re){if(!this.knows(n.rx)||n.water&&this.basinWater<6)continue;let r=this.wanted(n.out,n.keep),i=this.has(n.out)/r;i>=t||!Object.entries(n.needs).every(([e,t])=>this.has(Number(e))>=t)||(t=i,e=n.rx)}return e}wanted(e,t){let n=t;for(let t of te[this.s.era].goals)t.k===`store`&&t.mat===e&&(n+=t.n);return this.s.era===5&&!this.s.wonder.ready&&(n+=ne[e]??0),n}},bt=[[],[{rx:`charcoal`,mix:[[`wood`,40]]},{rx:`fireClay`,mix:[[`wood`,28],[`clay`,18]]}],[{rx:`smeltCopper`,mix:[[`wood`,40],[`malachite`,16]]},{rx:`calcine`,mix:[[`wood`,40],[`limestone`,16]]},{rx:`slake`,mix:[[e.QUICKLIME,6],[`water`,14]],dry:!0}],[{rx:`smeltTin`,mix:[[`wood`,40],[`tinstone`,16]]},{rx:`bronze`,mix:[[`wood`,38],[e.COPPER,9],[e.TIN,8]]},{rx:`glass`,mix:[[`wood`,38],[`sand`,14],[e.ASH,10]]},{rx:`soap`,mix:[[e.ASH,10],[`water`,16],[`oil`,16]],dry:!0}],[{rx:`smeltIron`,mix:[[`wood`,40],[`hematite`,16]],wind:!0},{rx:`steel`,mix:[[`wood`,40],[`hematite`,16]],wind:!0},{rx:`gunpowder`,mix:[[e.CHARCOAL,8],[`sulfur`,10],[`saltpeter`,18]],dry:!0}],[]],xt=[[],[[`clay`,e.CLAY,18],[`stone`,e.STONE,8]],[[`malachite`,e.MALACHITE,14],[`limestone`,e.LIMESTONE,14],[`clay`,e.CLAY,12]],[[`malachite`,e.MALACHITE,12],[`tinstone`,e.CASSITERITE,10],[`sand`,e.SAND,12],[`oil`,e.OIL,10],[`clay`,e.CLAY,10]],[[`hematite`,e.HEMATITE,16],[`sulfur`,e.SULFUR,8],[`saltpeter`,e.SALTPETER,14],[`stone`,e.STONE,12]],[[`saltpeter`,e.SALTPETER,24],[`sulfur`,e.SULFUR,10],[`malachite`,e.MALACHITE,12],[`salt`,e.SALT,14],[`hematite`,e.HEMATITE,12],[`stone`,e.STONE,12]]],St=class{g;lab=null;wait=0;busy=0;lazy;constructor(e,t=0){this.g=e,this.lazy=t}held(){return this.g.scoop?.n??0}pourOut(e,t,n,r){return this.busy+=r,this.g.pour(e,t,n,r)}place(e,t,n,r){let i=this.g;if(typeof e==`string`){let a=i.gift(e);return this.pourOut(e,t,n,Math.min(.15,r/a.pour))}let a=_t(e);return!i.scoop&&!i.gather(a.x,a.y,Math.min(.5,r/40))?0:(this.busy+=.3,i.pourScoop(t,n,.15))}step(){let t=this.g,n=t.s;if(this.experiment(),this.wait-=R,this.wait>0||(this.wait=1+this.lazy*3,this.lazy&&t.rng.next()<this.lazy))return;if(t.canAdvance()){t.advance();return}t.basinWater<60&&this.pourOut(`water`,A.basin.x,A.basin.y,.8);let r=A.field,i=0,a=0;if(t.chem.each(r.x,r.y,r.r,e=>{x[t.chem.mat[e]]&&(i++,t.chem.wet[e]<.25&&a++)}),i<60&&t.rng.next()<.5&&this.pourOut(`seeds`,r.x+t.rng.range(-5,5),r.y+t.rng.range(-5,5),.5),a>12&&(n.open.includes(`rain`)&&!n.cool.rain?t.cast(`rain`,r.x,r.y):t.basinWater>40&&this.pourOut(`water`,r.x+t.rng.range(-6,6),r.y+t.rng.range(-6,6),.8)),!n.hearth.lit&&n.hearth.fuel>0&&(t.dusk||t.night||!t.knows(`fire`))&&this.pourOut(`ember`,A.hearth.x,A.hearth.y,.2),t.has(e.WOOD)<14&&(n.charge.wood??0)>20&&!this.lab&&this.pourOut(`wood`,A.stock.x+4,A.stock.y+14,.8),n.wolves.some(e=>!e.leaving)&&n.open.includes(`lightning`)&&!n.cool.lightning){let e=n.wolves.find(e=>!e.leaving);Math.hypot(e.x-128,e.y-128)>30&&t.cast(`lightning`,e.x,e.y)}if(n.open.includes(`bless`)&&!n.cool.bless&&n.people.some(e=>e.hp<.5)){let e=n.people.find(e=>e.hp<.5);t.cast(`bless`,e.x,e.y)}for(let[e,r,i]of xt[n.era]){let a=0;if(t.chem.each(A.stock.x+4,A.stock.y+15,7,e=>{t.chem.mat[e]===r&&a++}),t.has(r)+a<i&&(n.charge[e]??0)>14){this.pourOut(e,A.stock.x+4,A.stock.y+15,.7);break}}if(!this.lab&&!t.night&&n.people.length>2){let e=bt[n.era].find(e=>!t.knows(e.rx)&&e.mix.every(([e,n])=>typeof e==`string`||t.has(e)>=n));e&&e.mix.every(([e,r])=>typeof e==`string`?n.open.includes(e)&&(n.charge[e]??0)>=r*.95:t.has(e)>=r)&&(this.lab={l:e,t:0,k:0,put:0})}if(n.era===4&&!n.gate.open&&t.has(e.GUNPOWDER)>=26&&!t.scoop){let n=_t(e.GUNPOWDER),r=A.gate;for(let e=0;e<40&&this.held()<40;e++)t.gather(n.x,n.y,R);let i=Math.atan2(128-r.y,128-r.x),a=r.x+Math.cos(i)*(r.r+3.5),o=r.y+Math.sin(i)*(r.r+3.5);for(let e=0;e<60&&t.scoop;e++)t.pourScoop(a,o,R);this.pourOut(`ember`,a,o,.3),this.busy+=5}n.wonder.ready&&!n.wonder.lit&&this.pourOut(`ember`,A.wonder.x,A.wonder.y,.3)}try(e){this.lab={l:e,t:0,k:0,put:0}}tinker(){this.experiment()}experiment(){let t=this.g,n=this.lab,r=A.crucible;if(!n)return;let i=n.l;if(n.t+=R,n.k<i.mix.length){let[e,a]=i.mix[n.k],o=this.place(e,r.x+t.rng.range(-1,1),r.y+t.rng.range(-1,1),a-n.put);n.put+=o,(n.put>=a-1||n.t>12)&&(n.k++,n.put=0,n.t=0,t.scoop=null)}else!i.dry&&n.t<.2&&this.pourOut(`ember`,r.x,r.y,.2),i.wind&&Math.abs(n.t%9.2)<.05&&n.t>3&&t.cast(`wind`,r.x,r.y,1,0),(t.knows(i.rx)||n.t>60)&&(n.t>60&&t.chem.each(r.x,r.y,r.r,n=>{t.chem.lit[n]||t.chem.set(n,e.NONE)}),n.t>60||n.t>25)&&(this.lab=null)}},Ct=e=>{let t=``;for(let n=0;n<e.length;n+=8192)t+=String.fromCharCode(...e.subarray(n,n+8192));return btoa(t)},wt=e=>{let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n};function Tt(e){let t=[];for(let n=0;n<e.length;){let r=1;for(;r<255&&e[n+r]===e[n];)r++;t.push(r,e[n]),n+=r}return Ct(Uint8Array.from(t))}function Et(e,t){let n=wt(e),r=new Uint8Array(t);for(let e=0,t=0;e<n.length;e+=2)r.fill(n[e+1],t,t+n[e]),t+=n[e];return r}var en=e=>new Uint8Array(e.buffer,e.byteOffset,e.byteLength);function tn(e){let t=e.chem,n=Int16Array.from(t.height,e=>Math.round(e*1e3)),r=Int16Array.from(t.temp,e=>Math.round(e/4)),i=Int16Array.from(t.life,e=>Math.round(e*40)),a=Uint8Array.from(t.wet,e=>Math.round(e*60));return JSON.stringify({game:`handmade-world`,state:e.s,grid:{mat:Tt(t.mat),ground:Tt(t.ground),made:Tt(t.made),lit:Tt(t.lit),wet:Tt(a),height:Ct(en(n)),temp:Tt(en(r)),life:Tt(en(i))}})}function nn(e){let t=JSON.parse(e);if(t.game!==`handmade-world`||t.state?.version!==1)throw Error(`This is not a Handmade World save.`);let n=new O(t.state.seed+100),r=65536;n.mat.set(Et(t.grid.mat,r)),n.ground.set(Et(t.grid.ground,r)),n.made.set(Et(t.grid.made,r)),n.lit.set(Et(t.grid.lit,r));let i=Et(t.grid.wet,r),a=new Int16Array(wt(t.grid.height).buffer),o=new Int16Array(Et(t.grid.temp,r*2).buffer),s=new Int16Array(Et(t.grid.life,r*2).buffer);for(let e=0;e<r;e++)n.wet[e]=i[e]/60,n.height[e]=a[e]/1e3,n.temp[e]=o[e]*4,n.life[e]=s[e]/40;n.awake.fill(20);for(let e of t.state.people)e.held=!1,e.z>0&&(e.z=.01);for(let e of[...t.state.boulders,...t.state.wolves])e.held=!1;return new yt(t.state.seed,{state:t.state,chem:n})}var rn=`handmade-world-settings`,an=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,on={sound:.8,music:.5,shake:+!an,flash:an?.2:1,quality:`auto`,tips:!0,big:!1};try{Object.assign(on,JSON.parse(localStorage.getItem(rn)??`{}`))}catch{}function sn(){try{localStorage.setItem(rn,JSON.stringify(on))}catch{}}var cn=e=>(Math.random()*2-1)*e,ln=[{root:110,scale:[0,3,5,7,10],gap:1.15,tone:`triangle`,bright:700},{root:123.5,scale:[0,2,5,7,9],gap:.95,tone:`triangle`,bright:1e3},{root:130.8,scale:[0,2,4,7,9],gap:.8,tone:`triangle`,bright:1500},{root:146.8,scale:[0,2,3,5,7,9,10],gap:.68,tone:`triangle`,bright:1900},{root:110,scale:[0,2,3,5,7,8,10],gap:.6,tone:`sawtooth`,bright:1300},{root:130.8,scale:[0,2,4,6,7,9,11],gap:.5,tone:`triangle`,bright:2600}],un=class{c=null;fx;tune;hall;noise;loops={};beat=0;at=0;phrase=[];last=new Map;pourT=0;ear={x:128,y:128,dist:27};start(){if(this.c){this.c.resume();return}let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=this.c=new e,n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.connect(t.destination),this.fx=t.createGain(),this.tune=t.createGain(),this.fx.connect(n),this.tune.connect(n),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let r=this.noise.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=cn(1);let i=t.createBuffer(2,t.sampleRate*1.8,t.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=cn(1)*(1-e/t.length)**2.6}this.hall=t.createConvolver(),this.hall.buffer=i;let a=t.createGain();a.gain.value=.3,this.hall.connect(a),a.connect(n);for(let[e,n,r,i]of[[`wind`,340,.6,`lowpass`],[`sea`,520,.4,`lowpass`],[`fire`,900,.5,`bandpass`],[`pour`,1600,.9,`bandpass`],[`rain`,2600,.3,`highpass`]]){let a=t.createBufferSource(),o=t.createBiquadFilter(),s=t.createGain();a.buffer=this.noise,a.loop=!0,a.playbackRate.value=.9+Math.random()*.2,o.type=i,o.frequency.value=n,o.Q.value=r,s.gain.value=0,a.connect(o),o.connect(s),s.connect(this.fx),a.start(0,Math.random()),this.loops[e]={g:s,f:o}}this.levels(),this.at=t.currentTime+1}levels(){this.c&&(this.fx.gain.setTargetAtTime(on.sound**1.6,this.c.currentTime,.05),this.tune.gain.setTargetAtTime(on.music**1.6*.6,this.c.currentTime,.05))}quiet(e){this.c&&(e?this.c.suspend():this.c.resume())}tone(e,t,n,r={}){let i=this.c;if(!i||n<.004)return;let a=i.currentTime+(r.delay??0),o=i.createOscillator(),s=i.createGain();o.type=r.type??`sine`,o.frequency.setValueAtTime(e,a),r.to&&o.frequency.exponentialRampToValueAtTime(Math.max(20,r.to),a+t),s.gain.setValueAtTime(0,a),s.gain.linearRampToValueAtTime(n,a+(r.attack??.006)),s.gain.exponentialRampToValueAtTime(4e-4,a+t);let c=o;if(r.cut){let e=i.createBiquadFilter();e.type=`lowpass`,e.frequency.value=r.cut,o.connect(e),c=e}c.connect(s),s.connect(r.out??this.fx),r.hall&&s.connect(this.hall),o.start(a),o.stop(a+t+.05)}hiss(e,t,n,r={}){let i=this.c;if(!i||t<.004)return;let a=i.currentTime+(r.delay??0),o=i.createBufferSource(),s=i.createBiquadFilter(),c=i.createGain();o.buffer=this.noise,o.loop=!0,s.type=r.type??`bandpass`,s.Q.value=r.q??.8,s.frequency.setValueAtTime(n,a),r.to&&s.frequency.exponentialRampToValueAtTime(r.to,a+e),c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(t,a+(r.attack??.004)),c.gain.exponentialRampToValueAtTime(4e-4,a+e),o.connect(s),s.connect(c),c.connect(this.fx),r.hall&&c.connect(this.hall),o.start(a,Math.random()),o.stop(a+e+.05)}often(e,t){let n=this.c?.currentTime??0;return n-(this.last.get(e)??-9)<t?!1:(this.last.set(e,n),!0)}near(e,t){return 1/(1+(Math.hypot(e-this.ear.x,t-this.ear.y)/(18+this.ear.dist))**2)*(1.15-Math.min(.55,this.ear.dist/90))}click(e=`tap`){e===`no`?(this.tone(196,.1,.16,{type:`square`,to:150,cut:900}),this.tone(147,.16,.16,{type:`square`,to:110,delay:.09,cut:900})):e===`pick`?(this.tone(520+cn(20),.09,.14,{type:`triangle`}),this.tone(780+cn(20),.12,.1,{type:`triangle`,delay:.035})):this.tone(620+cn(25),.06,.12,{type:`triangle`})}grab(){this.hiss(.09,.2,900,{to:500}),this.tone(300,.1,.12,{to:420})}letGo(e){e?this.hiss(.35,.28,500,{to:1900,q:1.5}):this.tone(380,.09,.1,{to:260})}yelp(e){let t=e===`wolf`?330:560+cn(110);this.tone(t,.22,.13,{type:`triangle`,to:t*1.5,attack:.03}),this.tone(t*1.45,.16,.09,{type:`triangle`,to:t*1.05,delay:.16})}pour(t){let n=this.c;if(!n)return;this.pourT=.12;let r=this.loops.pour,i=t===e.WATER||t===e.OIL||t===e.ACID||t===e.LAVA;r.f.frequency.setTargetAtTime((i?900:t===e.WOOD||t===e.STONE?1500:3400)+cn(260),n.currentTime,.03),(i?Math.random()<.3:Math.random()<.22)&&(i?this.tone(420+Math.random()*700,.07,.05,{to:900+Math.random()*500}):this.tone(t===e.WOOD?240+cn(50):t===e.COPPER||t===e.IRON||t===e.TIN||t===e.BRONZE||t===e.STEEL?1500+cn(500):480+cn(160),.05,.08,{type:`triangle`}))}bang(e,t,n){let r=Math.min(1,.35+n/26)*this.near(e,t)*1.1;this.hiss(.9+n*.03,r*.85,1500,{to:60,type:`lowpass`,hall:!0}),this.tone(120,.7,r*.8,{to:28}),this.hiss(.08,r*.7,3e3,{type:`highpass`});for(let e=0;e<5;e++)this.hiss(.05,r*.14,1200+cn(500),{delay:.35+Math.random()*.7})}firework(e){let t=700+cn(200);this.tone(t,.5,.05,{to:t*2.1}),this.hiss(.7,e?.5:.32,1300,{to:160,type:`lowpass`,delay:.42,hall:!0});for(let e=0;e<6;e++)this.hiss(.05,.07,4200+cn(900),{delay:.7+Math.random()*.6,type:`highpass`})}event(e){if(this.c){if(e.k===`found`)[0,4,7,12,16].forEach((e,t)=>{this.tone(523*2**(e/12),.7,.13,{delay:t*.075,hall:!0,type:`triangle`}),this.tone(1046*2**(e/12),.5,.05,{delay:t*.075+.01,hall:!0})});else if(e.k===`gift`||e.k===`power`)[0,7,12].forEach((e,t)=>this.tone(392*2**(e/12),.9,.12,{delay:.25+t*.12,hall:!0,type:`triangle`}));else if(e.k===`orb`){if(this.often(`orb`,.11)){let e=[0,2,4,7,9,12][Math.floor(Math.random()*6)];this.tone(1046*2**(e/12),.35,.035,{hall:!0})}}else if(e.k===`boom`)this.bang(e.x,e.y,e.r);else if(e.k===`strike`){let t=this.near(e.x,e.y);this.hiss(.16,.7*t,5e3,{to:1800,type:`highpass`}),this.hiss(2.1,.75*t,900,{to:50,type:`lowpass`,delay:.05,hall:!0}),this.tone(70,1.1,.5*t,{to:30,delay:.04})}else if(e.k===`work`){let t=this.near(e.x,e.y);if(!this.often(e.what,.07))return;if(e.what===`chop`)this.hiss(.05,.3*t,1100+cn(150)),this.tone(170+cn(20),.08,.3*t,{type:`triangle`,to:90});else if(e.what===`hammer`||e.what===`craft`){let n=e.what===`craft`?1250+cn(90):420+cn(40);this.tone(n,.14,.11*t,{type:`triangle`}),this.tone(n*2.76,.09,.05*t),this.hiss(.03,.12*t,2500)}else e.what===`pick`?this.hiss(.09,.12*t,2800,{to:1800}):(this.hiss(.08,.34*t,500),this.tone(130,.1,.32*t,{to:60}))}else if(e.k===`timber`)this.hiss(.6,.22,500,{to:1400,q:1.4}),this.tone(85,.35,.4,{to:40,delay:.72}),this.hiss(.3,.3,700,{delay:.72});else if(e.k===`thud`){let t=Math.min(1,e.s/60)*this.near(e.x,e.y);this.tone(100,.28,.6*t,{to:38}),this.hiss(.16,.3*t,380,{type:`lowpass`})}else if(e.k===`splash`)this.hiss(.5,.35*this.near(e.x,e.y),700,{to:2600}),this.tone(320,.2,.12,{to:900,delay:.05});else if(e.k===`crack`)this.hiss(.25,.5*this.near(e.x,e.y),1700,{to:400}),this.tone(190,.15,.3,{type:`square`,to:60,cut:700});else if(e.k===`howl`)this.tone(330,1.9,.12,{to:460,attack:.5,hall:!0,type:`triangle`}),this.tone(392,1.7,.09,{to:300,attack:.4,delay:1.1,hall:!0,type:`triangle`});else if(e.k===`birth`)[0,4,9].forEach((e,t)=>this.tone(659*2**(e/12),.4,.09,{delay:t*.09,hall:!0}));else if(e.k===`strangers`)[0,5,9].forEach((e,t)=>this.tone(330*2**(e/12),.6,.1,{delay:t*.14,hall:!0,type:`triangle`}));else if(e.k===`death`)[0,-3,-7].forEach((e,t)=>this.tone(330*2**(e/12),1.1,.12,{delay:t*.22,hall:!0}));else if(e.k===`built`)this.tone(262,.3,.14,{type:`triangle`}),this.tone(392,.5,.14,{type:`triangle`,delay:.12,hall:!0});else if(e.k===`era`){[0,7,12,16,19,24].forEach((e,t)=>{this.tone(196*2**(e/12),2.6,.13,{delay:.1+t*.13,attack:.05,hall:!0,type:`triangle`})});for(let e=0;e<3;e++)this.tone(80,.5,.5,{to:45,delay:e*.28}),this.hiss(.12,.16,300,{delay:e*.28,type:`lowpass`})}else if(e.k===`gate`)this.bang(187,83,26),this.hiss(1.8,.35,260,{to:90,type:`lowpass`,delay:.2,hall:!0});else if(e.k===`wrecked`)this.hiss(.7,.4,500,{to:180});else if(e.k===`refuse`)this.click(`no`);else if(e.k===`hearth`)e.lit?this.hiss(.6,.3,500,{to:1500,attack:.1}):this.hiss(.9,.22,4200,{to:1500,type:`highpass`});else if(e.k===`leave`)this.tone(520,.4,.12,{to:180,hall:!0});else if(e.k===`cast`){let t=.4;if(e.id===`wind`)this.hiss(.9,.5,300,{to:1300,q:1.1,attack:.12});else if(e.id===`rain`)this.hiss(1.2,.2,1800,{attack:.4});else if(e.id===`bless`)[0,4,7,11,14].forEach((e,t)=>this.tone(440*2**(e/12),1.4,.07,{delay:t*.07,hall:!0}));else if(e.id===`raise`||e.id===`sink`)this.hiss(.9,t,140,{to:e.id===`raise`?360:70,type:`lowpass`,attack:.08}),this.tone(e.id===`raise`?50:85,.8,t,{to:e.id===`raise`?95:38});else if(e.id===`frost`){for(let e=0;e<9;e++)this.tone(1800+Math.random()*2400,.35,.035,{delay:e*.045,hall:!0});this.hiss(.6,.16,5200,{type:`highpass`})}else e.id===`star`?this.hiss(.5,.5,3e3,{to:300}):e.id===`avatar`&&(this.tone(55,1.6,.5,{to:82,attack:.1}),[0,7,12].forEach(e=>this.tone(110*2**(e/12),1.8,.12,{attack:.2,type:`sawtooth`,cut:900,hall:!0})))}}}frame(e,t,n){let r=this.c;if(!r||r.state!==`running`)return;let i=r.currentTime,a=(e,t)=>{this.loops[e].g.gain.setTargetAtTime(n?t:t*.15,i,.25)};this.pourT-=t,this.loops.pour.g.gain.setTargetAtTime(this.pourT>0?.13:0,i,.03);let o=Math.min(1,this.ear.dist/55),s=Math.min(1,Math.hypot(this.ear.x-128,this.ear.y-128)/100);if(a(`wind`,.05+o*.1+.02*Math.sin(i*.3)),a(`sea`,(.015+s*.09)*(.7+.3*Math.sin(i*.55))),a(`fire`,Math.min(.13,e.chem.litCount*6e-4+(e.s.hearth.lit?.015:0))*(1.2-o)),a(`rain`,e.clouds.length?.09:0),n){if(e.chem.litCount>3&&Math.random()<t*Math.min(14,1+e.chem.litCount*.1)&&this.hiss(.025,.05+Math.random()*.06,1200+Math.random()*2600,{q:2}),e.night&&Math.random()<t*1.3){let e=3900+cn(300);for(let t=0;t<3;t++)this.tone(e,.045,.012,{delay:t*.07})}else if(e.light>.7&&Math.random()<t*.22){let e=1900+Math.random()*1500;for(let t=0;t<2+Math.random()*3;t++)this.tone(e*(1+cn(.12)),.09,.018,{delay:t*.12,to:e*(1.1+cn(.25)),hall:!0})}this.music(e)}}music(e){let t=this.c,n=ln[e.s.era],r=n.gap*(e.night?1.5:1);for(this.at<t.currentTime-1&&(this.at=t.currentTime+.1);this.at<t.currentTime+.25;){let i=this.beat++%16,a=Math.max(0,this.at-t.currentTime),o=(e,t)=>{let r=n.scale.length;return n.root*2**(t+Math.floor(e/r)+n.scale[(e%r+r)%r]/12)};if(i===0&&(!this.phrase.length||Math.random()<.45)){let t=2+Math.floor(Math.random()*3);this.phrase=Array.from({length:16},(n,r)=>(t=Math.max(0,Math.min(9,t+Math.round(cn(2.4)))),Math.random()<(r%4==0?.85:r%2?.28+e.s.era*.05:.5)?t:-1))}let s=this.tune,c=this.phrase[i];if(c>=0){let t=o(c,1);this.tone(t,1.7,.13,{delay:a,type:n.tone,cut:n.bright,hall:!0,out:s}),e.s.era>=2&&this.tone(t*2,.8,.03,{delay:a,hall:!0,out:s})}if(i%8==0){let t=[0,0,3,4][Math.floor(this.beat/8)%4];this.tone(o(t,0),r*8,.13,{delay:a,attack:.5,cut:500,type:`triangle`,out:s}),e.s.era>=3&&(this.tone(o(t+2,1),r*8,.035,{delay:a,attack:.9,cut:900,type:`sawtooth`,out:s,hall:!0}),this.tone(o(t+4,1),r*8,.03,{delay:a,attack:1.1,cut:900,type:`sawtooth`,out:s,hall:!0}))}!e.night&&(i%4==0||e.s.era>=1&&i%8==6)&&this.tone(i%8==0?92:128,.22,i%8==0?.2:.1,{delay:a,to:50,out:s}),this.at+=r/2*(i%2?.94:1.06)}}},dn=(e,t)=>{let n=0;return e.chem.each(A.field.x,A.field.y,A.field.r+2,r=>{x[e.chem.mat[r]]&&(!t||e.chem.wet[r]>.2)&&n++}),n},fn=e=>t=>t.knows(e),pn=e=>t=>t.s.era===e,mn=e=>t=>t.s.open.includes(e),hn=A.crucible,gn=[{id:`water`,text:`Your people are thirsty. Hold Water over the stone pool.`,done:e=>e.basinWater>=45,at:A.basin,tool:`water`},{id:`seeds`,text:`Now scatter Seeds on the brown field.`,done:e=>dn(e,!1)>=28,at:A.field,tool:`seeds`},{id:`wet`,text:`Seeds only grow on wet soil. Water them.`,done:e=>dn(e,!0)>=18,at:A.field,tool:`water`},{id:`fire`,when:mn(`ember`),text:`They have never seen fire. Drop an Ember on the logs.`,done:fn(`fire`),at:{...A.hearth,r:5},tool:`ember`},{id:`dark`,when:e=>e.knows(`fire`)&&(e.dusk||e.night)&&!e.s.hearth.lit,text:`The fire is out and the night is cold. Give it Wood if it has none, then an Ember.`,done:e=>e.s.hearth.lit,at:{...A.hearth,r:5},tool:`ember`,again:!0,urgent:!0},{id:`wolves`,when:e=>e.s.wolves.some(e=>!e.leaving),text:`Wolves! Pick them up with the Hand and throw them, or scare them with something loud.`,done:e=>e.s.wolves.every(e=>e.leaving),again:!0,urgent:!0,tool:`hand`},{id:`grab`,when:e=>e.knows(`fire`),text:`Use the Hand to pick up people, boulders and wolves. Let go while moving to throw.`,done:e=>e.s.tips.includes(`did-grab`),tool:`hand`,secs:40},{id:`wood`,when:mn(`wood`),text:`Pour Wood on open ground near the flags. They will carry it off and build.`,done:t=>t.s.houses.some(e=>e.tier>=0)||t.has(e.WOOD)>=14,at:{x:A.stock.x+4,y:A.stock.y+15,r:5},tool:`wood`},{id:`rain`,when:mn(`rain`),text:`Rain waters the whole field at once. Tap where you want it.`,done:e=>e.s.tips.includes(`did-rain`)||(e.s.cool.rain??0)>0,at:A.field,tool:`rain`,secs:60},{id:`brick`,when:pn(1),text:`Inside the standing stones: pour Clay, cover it with Wood, then add an Ember.`,done:fn(`fireClay`),at:hn,tool:`clay`},{id:`cool`,when:e=>pn(1)(e)&&e.knows(`fireClay`)&&!e.s.kiln.built,text:`They saw that. Once it cools they collect it. Leave Clay and Wood lying around and they will build a kiln.`,done:e=>e.s.kiln.built,at:{...A.kiln,r:5}},{id:`coal`,when:pn(1),text:`Charcoal: heap a lot of Wood tightly in one spot and light it. The middle cooks instead of burning.`,done:fn(`charcoal`),at:hn,tool:`wood`,hint:`charcoal`},{id:`kiln`,when:e=>e.s.kiln.built,text:`Anything they have seen, they can now make at the kiln. Your job is to keep raw materials coming.`,done:()=>!1,at:{...A.kiln,r:5},secs:16},{id:`wind`,when:mn(`wind`),text:`Wind: press, drag and let go. Fires in the wind burn much hotter.`,done:e=>e.s.tips.includes(`did-wind`),tool:`wind`,secs:60},{id:`body`,when:e=>e.s.era>=1&&e.s.awe>=55&&!e.night,text:`You have awe to spare. Take a body and walk among them, or possess one of them.`,done:e=>e.s.tips.includes(`did-body`),secs:45},{id:`copper`,when:pn(2),text:`Mix Malachite into a big heap of Wood inside the stones and light it. Charcoal frees the copper.`,done:fn(`smeltCopper`),at:hn,tool:`malachite`,hint:`smeltCopper`},{id:`lime`,when:e=>pn(2)(e)&&mn(`limestone`)(e),text:`Burn Limestone in a big wood fire, the same way as Malachite.`,done:fn(`calcine`),at:hn,tool:`limestone`,hint:`calcine`},{id:`scoop`,when:t=>t.s.era>=2&&t.has(e.QUICKLIME)>=4,text:`The Hand can scoop too. Hold it over a pile between the flags, then hold somewhere else to pour it out.`,done:e=>e.s.tips.includes(`did-scoop`),at:A.stock,tool:`hand`},{id:`slake`,when:e=>pn(2)(e)&&e.knows(`calcine`),text:`Scoop some quicklime out of the stores, drop it on bare ground and add Water. Stand back.`,done:fn(`slake`),at:hn,hint:`slake`},{id:`tin`,when:pn(3),text:`Smelt Tin stone in a wood fire, just like copper.`,done:fn(`smeltTin`),at:hn,tool:`tinstone`,hint:`smeltTin`},{id:`bronze`,when:e=>pn(3)(e)&&e.knows(`smeltTin`),text:`Scoop copper and tin from the stores into the same heap of Wood, then light it.`,done:fn(`bronze`),at:hn,hint:`bronze`},{id:`glass`,when:pn(3),text:`Glass: Sand and ash under a big wood fire. Lightning on Sand works too.`,done:e=>e.knows(`glass`),at:hn,tool:`sand`,hint:`glass`},{id:`soap`,when:e=>pn(3)(e)&&mn(`oil`)(e),text:`Soap: scoop ash onto bare ground, add Water to make lye, then Plant oil.`,done:fn(`soap`),at:hn,hint:`soap`},{id:`iron`,when:pn(4),text:`Mix Iron ore into burning Wood and blow Wind across it, again and again.`,done:fn(`smeltIron`),at:hn,tool:`hematite`,hint:`smeltIron`},{id:`steel`,when:e=>pn(4)(e)&&e.knows(`smeltIron`),text:`Same fire, more Wood, more Wind. Iron that stays hot in charcoal turns to steel.`,done:fn(`steel`),at:hn,hint:`steel`},{id:`powder`,when:e=>pn(4)(e)&&mn(`saltpeter`)(e),text:`Away from any fire: scoop charcoal out, then stir in Sulfur and twice as much Saltpeter.`,done:fn(`gunpowder`),at:hn,hint:`gunpowder`},{id:`gate`,when:t=>pn(4)(t)&&t.has(e.GUNPOWDER)>=24&&!t.s.gate.open,text:`Scoop gunpowder, heap it against the old gate, drop an Ember, and get everyone out of the way.`,done:e=>e.s.gate.open,at:{...A.gate,r:9},urgent:!0},{id:`wonder`,when:e=>e.s.era===5&&!e.s.wonder.ready,text:`They are building something for you past the gate. Give them saltpeter, sulfur, salt, malachite and iron ore.`,done:e=>e.s.wonder.ready,at:{...A.wonder,r:9},secs:30},{id:`light`,when:e=>e.s.wonder.ready&&!e.s.wonder.lit,text:`It is finished, and it is for you. Light it.`,done:e=>e.s.wonder.lit>0,at:{...A.wonder,r:9},tool:`ember`,urgent:!0}],_n=class{shown=null;t=0;heat=new Map;look(e,t){let n=e.s.tips;if(e.canAdvance())return{id:`advance`,text:`They are ready for a new age. Press the glowing button.`,at:null,tool:null};let r=gn.filter(t=>!n.includes(t.id)&&(!t.when||t.when(e)));for(let t of r)t.done(e)&&!t.again&&n.push(t.id);let i=r.filter(t=>!t.done(e)),a=i.find(e=>e.urgent)??i[0]??null;if(a!==this.shown&&(this.shown=a,this.t=0),!a)return null;if(this.t+=t,a.secs&&this.t>a.secs)return n.push(a.id),null;let o=(this.heat.get(a.id)??0)+t;return this.heat.set(a.id,o),a.hint&&o<45?{id:`${a.id}?`,text:`They need something new. A hint: ${c[a.hint].hint.charAt(0).toLowerCase()}${c[a.hint].hint.slice(1)}`,at:a.at??null,tool:null}:{id:a.id,text:a.text,at:a.at??null,tool:a.tool??null}}},vn=`attached`,yn=1e3,bn=1001,xn=1002,Sn=1003,Cn=1004,wn=1005,Tn=1006,En=1007,er=1008,tr=1009,nr=1010,rr=1011,ir=1012,ar=1013,or=1014,sr=1015,cr=1016,lr=1017,ur=1018,dr=1020,fr=35902,pr=35899,mr=1021,hr=1022,gr=1023,_r=1026,vr=1027,yr=1028,br=1029,xr=1030,Sr=1031,Cr=1033,wr=33776,Tr=33777,Er=33778,ei=33779,ti=35840,ni=35841,ri=35842,ii=35843,ai=36196,oi=37492,si=37496,ci=37488,li=37489,ui=37490,di=37491,fi=37808,pi=37809,mi=37810,hi=37811,gi=37812,_i=37813,vi=37814,yi=37815,bi=37816,xi=37817,Si=37818,Ci=37819,wi=37820,Ti=37821,Ei=36492,ea=36494,ta=36495,na=36283,ra=36284,ia=36285,aa=36286,oa=2300,sa=2301,ca=2302,la=2303,ua=2400,da=2401,fa=2402,pa=3200,ma=3201,ha=`srgb`,ga=`srgb-linear`,_a=`linear`,va=`srgb`,ya=7680,ba=35044,xa=35048,Sa=2e3;function Ca(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function wa(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ta(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ea(){let e=Ta(`canvas`);return e.style.display=`block`,e}var eo={};function to(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function no(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=no(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=no(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ro(...e){let t=e.join(` `);t in eo||(eo[t]=!0,z(...e))}function io(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ao={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},oo=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},so=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),co=Math.PI/180,lo=180/Math.PI;function uo(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(so[e&255]+so[e>>8&255]+so[e>>16&255]+so[e>>24&255]+`-`+so[t&255]+so[t>>8&255]+`-`+so[t>>16&15|64]+so[t>>24&255]+`-`+so[n&63|128]+so[n>>8&255]+`-`+so[n>>16&255]+so[n>>24&255]+so[r&255]+so[r>>8&255]+so[r>>16&255]+so[r>>24&255]).toLowerCase()}function fo(e,t,n){return Math.max(t,Math.min(n,e))}function po(e,t){return(e%t+t)%t}function mo(e,t,n){return(1-n)*e+n*t}function ho(e){return 2**Math.floor(Math.log2(e))}function go(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function _o(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=go(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function vo(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=go(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=fo(this.x,e.x,t.x),this.y=fo(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=fo(this.x,e,t),this.y=fo(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fo(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fo(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yo=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fo(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xo.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=fo(this.x,e.x,t.x),this.y=fo(this.y,e.y,t.y),this.z=fo(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=fo(this.x,e,t),this.y=fo(this.y,e,t),this.z=fo(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fo(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bo.copy(this).projectOnVector(e),this.sub(bo)}reflect(e){return this.sub(bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fo(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bo=new H,xo=new yo,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ro(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(So.makeScale(e,t)),this}rotate(e){return ro(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(So.makeRotation(-e)),this}translate(e,t){return ro(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},So=new U,Co=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wo=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),To=function(){let e={enabled:!0,workingColorSpace:ga,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Eo(e.r),e.g=Eo(e.g),e.b=Eo(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=es(e.r),e.g=es(e.g),e.b=es(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_a:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ga]:{primaries:t,whitePoint:r,transfer:_a,toXYZ:Co,fromXYZ:wo,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ha},outputColorSpaceConfig:{drawingBufferColorSpace:ha}},[ha]:{primaries:t,whitePoint:r,transfer:va,toXYZ:Co,fromXYZ:wo,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ha}}}),e}();function Eo(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function es(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ts,ns=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=Ta(`canvas`)),ts.width=e.width,ts.height=e.height;let t=ts.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ta(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Eo(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Eo(t[e]/255)*255):t[e]=Eo(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},rs=0,is=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rs++}),this.uuid=uo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(as(r[t].image)):e.push(as(r[t]))}else e=as(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function as(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ns.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var os=0,ss=new H,cs=class e extends oo{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=bn,i=bn,a=Tn,o=er,s=gr,c=tr,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:os++}),this.uuid=uo(),this.name=``,this.source=new is(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ss).x}get height(){return this.source.getSize(ss).y}get depth(){return this.source.getSize(ss).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yn:e.x-=Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case xn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case yn:e.y-=Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case xn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cs.DEFAULT_IMAGE=null,cs.DEFAULT_MAPPING=300,cs.DEFAULT_ANISOTROPY=1;var ls=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=fo(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=fo(this.x,e.x,t.x),this.y=fo(this.y,e.y,t.y),this.z=fo(this.z,e.z,t.z),this.w=fo(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=fo(this.x,e,t),this.y=fo(this.y,e,t),this.z=fo(this.z,e,t),this.w=fo(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fo(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},us=class extends oo{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ls(0,0,e,t),this.scissorTest=!1,this.viewport=new ls(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new cs({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new is(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ds=class extends us{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fs=class extends cs{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ps=class extends cs{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ms=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/hs.setFromMatrixColumn(e,0).length(),i=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_s,e,vs)}lookAt(e,t,n){let r=this.elements;return xs.subVectors(e,t),xs.lengthSq()===0&&(xs.z=1),xs.normalize(),ys.crossVectors(n,xs),ys.lengthSq()===0&&(Math.abs(n.z)===1?xs.x+=1e-4:xs.z+=1e-4,xs.normalize(),ys.crossVectors(n,xs)),ys.normalize(),bs.crossVectors(xs,ys),r[0]=ys.x,r[4]=bs.x,r[8]=xs.x,r[1]=ys.y,r[5]=bs.y,r[9]=xs.y,r[2]=ys.z,r[6]=bs.z,r[10]=xs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=hs.set(r[0],r[1],r[2]).length(),o=hs.set(r[4],r[5],r[6]).length(),s=hs.set(r[8],r[9],r[10]).length();i<0&&(a=-a),gs.copy(this);let c=1/a,l=1/o,u=1/s;return gs.elements[0]*=c,gs.elements[1]*=c,gs.elements[2]*=c,gs.elements[4]*=l,gs.elements[5]*=l,gs.elements[6]*=l,gs.elements[8]*=u,gs.elements[9]*=u,gs.elements[10]*=u,t.setFromRotationMatrix(gs),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Sa,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Sa,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hs=new H,gs=new ms,_s=new H(0,0,0),vs=new H(1,1,1),ys=new H,bs=new H,xs=new H,Ss=new ms,Cs=new yo,ws=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(fo(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-fo(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(fo(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-fo(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(fo(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-fo(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ss.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ss,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cs.setFromEuler(this),this.setFromQuaternion(Cs,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ws.DEFAULT_ORDER=`XYZ`;var Ts=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Es=0,ec=new H,tc=new yo,nc=new ms,rc=new H,ic=new H,ac=new H,oc=new yo,sc=new H(1,0,0),cc=new H(0,1,0),lc=new H(0,0,1),uc={type:`added`},dc={type:`removed`},fc={type:`childadded`,child:null},pc={type:`childremoved`,child:null},mc=!0,hc=!0,gc=class e extends oo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Es++}),this.uuid=uo(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new ws,r=new yo,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ms},normalMatrix:{value:new U}}),this.matrix=new ms,this.matrixWorld=new ms,this.matrixAutoUpdate=mc,this.matrixWorldAutoUpdate=hc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tc.setFromAxisAngle(e,t),this.quaternion.multiply(tc),this}rotateOnWorldAxis(e,t){return tc.setFromAxisAngle(e,t),this.quaternion.premultiply(tc),this}rotateX(e){return this.rotateOnAxis(sc,e)}rotateY(e){return this.rotateOnAxis(cc,e)}rotateZ(e){return this.rotateOnAxis(lc,e)}translateOnAxis(e,t){return ec.copy(e).applyQuaternion(this.quaternion),this.position.add(ec.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sc,e)}translateY(e){return this.translateOnAxis(cc,e)}translateZ(e){return this.translateOnAxis(lc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nc.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rc.copy(e):rc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ic.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nc.lookAt(ic,rc,this.up):nc.lookAt(rc,ic,this.up),this.quaternion.setFromRotationMatrix(nc),r&&(nc.extractRotation(r.matrixWorld),tc.setFromRotationMatrix(nc),this.quaternion.premultiply(tc.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uc),fc.child=e,this.dispatchEvent(fc),fc.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dc),pc.child=e,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nc.multiply(e.parent.matrixWorld)),e.applyMatrix4(nc),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uc),fc.child=e,this.dispatchEvent(fc),fc.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ic,e,ac),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ic,oc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ro(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ro(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ro(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ro(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hc=e}};gc.DEFAULT_UP=new H(0,1,0);var _c=class extends gc{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vc={type:`move`},yc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _c,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _c,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _c,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vc)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _c;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},xc={h:0,s:0,l:0},Sc={h:0,s:0,l:0};function Cc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ha){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,To.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=To.workingColorSpace){return this.r=e,this.g=t,this.b=n,To.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=To.workingColorSpace){if(e=po(e,1),t=fo(t,0,1),n=fo(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Cc(i,r,e+1/3),this.g=Cc(i,r,e),this.b=Cc(i,r,e-1/3)}return To.colorSpaceToWorking(this,r),this}setStyle(e,t=ha){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ha){let n=bc[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Eo(e.r),this.g=Eo(e.g),this.b=Eo(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ha){return To.workingToColorSpace(wc.copy(this),e),Math.round(fo(wc.r*255,0,255))*65536+Math.round(fo(wc.g*255,0,255))*256+Math.round(fo(wc.b*255,0,255))}getHexString(e=ha){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=To.workingColorSpace){To.workingToColorSpace(wc.copy(this),t);let n=wc.r,r=wc.g,i=wc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=To.workingColorSpace){return To.workingToColorSpace(wc.copy(this),t),e.r=wc.r,e.g=wc.g,e.b=wc.b,e}getStyle(e=ha){To.workingToColorSpace(wc.copy(this),e);let t=wc.r,n=wc.g,r=wc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xc),this.setHSL(xc.h+e,xc.s+t,xc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xc),e.getHSL(Sc),xc.s===0&&(xc.h=Sc.h),Sc.s===0&&(Sc.h=xc.h);let n=mo(xc.h,Sc.h,t),r=mo(xc.s,Sc.s,t),i=mo(xc.l,Sc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wc=new W;W.NAMES=bc;var Tc=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ec=class extends gc{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ws,this.environmentIntensity=1,this.environmentRotation=new ws,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},el=new H,tl=new H,nl=new H,rl=new H,il=new H,al=new H,ol=new H,sl=new H,cl=new H,ll=new H,ul=new ls,dl=new ls,fl=new ls,pl=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),el.subVectors(e,t),r.cross(el);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){el.subVectors(r,t),tl.subVectors(n,t),nl.subVectors(e,t);let a=el.dot(el),o=el.dot(tl),s=el.dot(nl),c=tl.dot(tl),l=tl.dot(nl),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,rl)!==null&&rl.x>=0&&rl.y>=0&&rl.x+rl.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,rl)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,rl.x),s.addScaledVector(a,rl.y),s.addScaledVector(o,rl.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ul.setScalar(0),dl.setScalar(0),fl.setScalar(0),ul.fromBufferAttribute(e,t),dl.fromBufferAttribute(e,n),fl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ul,i.x),a.addScaledVector(dl,i.y),a.addScaledVector(fl,i.z),a}static isFrontFacing(e,t,n,r){return el.subVectors(n,t),tl.subVectors(e,t),el.cross(tl).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return el.subVectors(this.c,this.b),tl.subVectors(this.a,this.b),el.cross(tl).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;il.subVectors(r,n),al.subVectors(i,n),sl.subVectors(e,n);let s=il.dot(sl),c=al.dot(sl);if(s<=0&&c<=0)return t.copy(n);cl.subVectors(e,r);let l=il.dot(cl),u=al.dot(cl);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(il,a);ll.subVectors(e,i);let f=il.dot(ll),p=al.dot(ll);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(al,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ol.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ol,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(il,a).addScaledVector(al,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ml=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gl.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gl.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gl.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,gl):gl.fromBufferAttribute(r,t),gl.applyMatrix4(e.matrixWorld),this.expandByPoint(gl);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),_l.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),_l.copy(e.boundingBox)),_l.applyMatrix4(e.matrixWorld),this.union(_l)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,gl),gl.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wl),Tl.subVectors(this.max,wl),vl.subVectors(e.a,wl),yl.subVectors(e.b,wl),bl.subVectors(e.c,wl),!nu(tu,vl,yl,bl,Tl)))return!1;xl.subVectors(yl,vl),Sl.subVectors(bl,yl),Cl.subVectors(vl,bl);let t=[0,-xl.z,xl.y,0,-Sl.z,Sl.y,0,-Cl.z,Cl.y,xl.z,0,-xl.x,Sl.z,0,-Sl.x,Cl.z,0,-Cl.x,-xl.y,xl.x,0,-Sl.y,Sl.x,0,-Cl.y,Cl.x,0];return nu(t,vl,yl,bl,Tl)?(El.crossVectors(xl,Sl),t=[El.x,El.y,El.z],nu(t,vl,yl,bl,Tl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gl).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gl).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(hl[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hl[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hl[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hl[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hl[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hl[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hl[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hl[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hl)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hl=[new H,new H,new H,new H,new H,new H,new H,new H],gl=new H,_l=new ml,vl=new H,yl=new H,bl=new H,xl=new H,Sl=new H,Cl=new H,wl=new H,Tl=new H,El=new H,eu=new H,tu=[1,0,0,0,1,0,0,0,1];function nu(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){eu.fromArray(e,a);let o=i.x*Math.abs(eu.x)+i.y*Math.abs(eu.y)+i.z*Math.abs(eu.z),s=t.dot(eu),c=n.dot(eu),l=r.dot(eu);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ru=new H,iu=new V,au=0,ou=class extends oo{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:au++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ba,this.updateRanges=[],this.gpuType=sr,this.version=0,this._normalizationScale=e===void 0?void 0:go(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)iu.fromBufferAttribute(this,t),iu.applyMatrix3(e),this.setXY(t,iu.x,iu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ru.fromBufferAttribute(this,t),ru.applyMatrix3(e),this.setXYZ(t,ru.x,ru.y,ru.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ru.fromBufferAttribute(this,t),ru.applyMatrix4(e),this.setXYZ(t,ru.x,ru.y,ru.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ru.fromBufferAttribute(this,t),ru.applyNormalMatrix(e),this.setXYZ(t,ru.x,ru.y,ru.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ru.fromBufferAttribute(this,t),ru.transformDirection(e),this.setXYZ(t,ru.x,ru.y,ru.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?_o(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vo(e,this.array):Math.round(e*t)}},su=class extends ou{constructor(e,t,n){super(new Uint16Array(e),t,n)}},cu=class extends ou{constructor(e,t,n){super(new Uint32Array(e),t,n)}},lu=class extends ou{constructor(e,t,n){super(new Float32Array(e),t,n)}},uu=new ml,du=new H,fu=new H,pu=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?uu.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;du.subVectors(e,this.center);let t=du.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(du,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(du.copy(e.center).add(fu)),this.expandByPoint(du.copy(e.center).sub(fu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mu=0,hu=new ms,gu=new gc,_u=new H,vu=new ml,yu=new ml,bu=new H,xu=new H,Su=new H,Cu=class e extends oo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=uo(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ca(e)?cu:su)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hu.makeRotationFromQuaternion(e),this.applyMatrix4(hu),this}rotateX(e){return hu.makeRotationX(e),this.applyMatrix4(hu),this}rotateY(e){return hu.makeRotationY(e),this.applyMatrix4(hu),this}rotateZ(e){return hu.makeRotationZ(e),this.applyMatrix4(hu),this}translate(e,t,n){return hu.makeTranslation(e,t,n),this.applyMatrix4(hu),this}scale(e,t,n){return hu.makeScale(e,t,n),this.applyMatrix4(hu),this}lookAt(e){return gu.lookAt(e),gu.updateMatrix(),this.applyMatrix4(gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_u).negate(),this.translate(_u.x,_u.y,_u.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new lu(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ml);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vu.setFromBufferAttribute(n),this.morphTargetsRelative?(xu.addVectors(this.boundingBox.min,vu.min),Su.addVectors(this.boundingBox.max,vu.max),this.boundingBox.expandByPoint(xu),this.boundingBox.expandByPoint(Su)):(this.boundingBox.expandByPoint(vu.min),this.boundingBox.expandByPoint(vu.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(vu.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yu.setFromBufferAttribute(n),this.morphTargetsRelative?(xu.addVectors(vu.min,yu.min),Su.addVectors(vu.max,yu.max),vu.expandByPoint(xu),vu.expandByPoint(Su)):(vu.expandByPoint(yu.min),vu.expandByPoint(yu.max))}vu.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bu.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bu));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bu.fromBufferAttribute(a,t),o&&(_u.fromBufferAttribute(e,t),bu.add(_u)),r=Math.max(r,n.distanceToSquared(bu))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ou(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ou(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bu.fromBufferAttribute(e,t),bu.normalize(),e.setXYZ(t,bu.x,bu.y,bu.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ou(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},wu=new H,Tu=new H,Eu=new U,ed=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wu.subVectors(n,t).cross(Tu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Eu.getNormalMatrix(e),r=this.coplanarPoint(wu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},td=0,nd=class extends oo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=uo(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ya,this.stencilZFail=ya,this.stencilZPass=ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ed().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},rd=new H,id=new H,ad=new H,od=new H,sd=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rd)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rd.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rd.copy(this.origin).addScaledVector(this.direction,t),rd.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){id.copy(e).add(t).multiplyScalar(.5),ad.copy(t).sub(e).normalize(),od.copy(this.origin).sub(id);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ad),o=od.dot(this.direction),s=-od.dot(ad),c=od.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(id).addScaledVector(ad,d),f}intersectSphere(e,t){if(e.radius<0)return null;rd.subVectors(e.center,this.origin);let n=rd.dot(this.direction),r=rd.dot(rd)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,rd)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,te=T-P*D,ne=E-F*D,re=O-P*A,ie=k-F*A,ae=j-P*N,oe=M-F*N,se=ae*ie-oe*re,ce=te*oe-ne*ae,le=re*ne-ie*te;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=ee*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cd=class extends nd{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ld=new ms,ud=new sd,dd=new pu,fd=new H,pd=new H,md=new H,hd=new H,gd=new H,_d=new H,vd=new H,yd=new V,bd=new V,xd=new V,Sd=new ls,Cd=new ls,wd=new H,Td=new H,Ed=class extends gc{constructor(e=new Cu,t=new cd){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Cd.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Sd.fromBufferAttribute(a[e],t),o?Cd.addScaledVector(Sd,r):Cd.addScaledVector(Sd.sub(n),r))}n.add(Cd)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dd.copy(n.boundingSphere),dd.applyMatrix4(i),ud.copy(e.ray).recast(e.near),dd.containsPoint(ud.origin)===!1&&(ud.intersectSphere(dd,fd)===null||ud.origin.distanceToSquared(fd)>(e.far-e.near)**2)||(ld.copy(i).invert(),ud.copy(e.ray).applyMatrix4(ld),(n.boundingBox===null||ud.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ud)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=tf(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=tf(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=tf(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=tf(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ef(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Td.copy(s),Td.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Td);return c<n.near||c>n.far?null:{distance:c,point:Td.clone(),object:e}}function tf(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,pd),e.getVertexAttribute(`position`,c,md),e.getVertexAttribute(`position`,l,hd);let u=ef(e,t,n,r,pd,md,hd,wd);if(u){let t=new H;pl.getBarycoord(wd,pd,md,hd,t),i&&(e.getVertexAttribute(`uv`,s,yd),e.getVertexAttribute(`uv`,c,bd),e.getVertexAttribute(`uv`,l,xd),u.uv=new V().addScaledVector(yd,t.x).addScaledVector(bd,t.y).addScaledVector(xd,t.z)),a&&(e.getVertexAttribute(`uv1`,s,yd),e.getVertexAttribute(`uv1`,c,bd),e.getVertexAttribute(`uv1`,l,xd),u.uv1=new V().addScaledVector(yd,t.x).addScaledVector(bd,t.y).addScaledVector(xd,t.z)),o&&(e.getVertexAttribute(`normal`,s,gd),e.getVertexAttribute(`normal`,c,_d),e.getVertexAttribute(`normal`,l,vd),u.normal=new H().addScaledVector(gd,t.x).addScaledVector(_d,t.y).addScaledVector(vd,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};pl.getNormal(pd,md,hd,n.normal),u.face=n,u.barycoord=t}return u}var nf=new ls,rf=new ls,af=new ls,of=new ls,sf=new ls,cf=new H,lf=new pu,uf=new ms,df=new sd,ff=class extends Ed{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=vn,this.bindMatrix=new ms,this.bindMatrixInverse=new ms,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ml),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,cf),this.boundingBox.expandByPoint(cf)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pu),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,cf),this.boundingSphere.expandByPoint(cf)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lf.copy(this.boundingSphere),lf.applyMatrix4(r),e.ray.intersectsSphere(lf)!==!1&&(uf.copy(r).invert(),df.copy(e.ray).applyMatrix4(uf),this.boundingBox===null||df.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,df))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(sf.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,sf),n.x=sf.x,n.y=sf.y,n.z=sf.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ls,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;rf.fromBufferAttribute(r.attributes.skinIndex,e),af.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(nf.copy(t),t.set(0,0,0,0)):(nf.set(t.x,t.y,t.z,1),t.set(0,0,0)),nf.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=af.getComponent(e);if(r!==0){let i=rf.getComponent(e);of.copy(nf).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(of,r)}}return t.isVector4&&(t.w=nf.w),t.applyMatrix4(this.bindMatrixInverse)}},pf=class extends gc{constructor(){super(),this.isBone=!0,this.type=`Bone`}},mf=class extends cs{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Sn,l=Sn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hf=new ms,gf=new ms,_f=class e{constructor(e=[],t=[]){this.uuid=uo(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new ms)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new ms;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:gf;hf.multiplyMatrices(i,t[r]),hf.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mf(t,e,e,gr,sr);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new pf),this.bones.push(i),this.boneInverses.push(new ms().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},vf=class extends ou{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yf=new ms,bf=new ms,xf=[],Sf=new ml,Cf=new ms,wf=new Ed,Tf=new pu,Ef=class extends Ed{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Cf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ml),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yf),Sf.copy(e.boundingBox).applyMatrix4(yf),this.boundingBox.union(Sf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pu),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yf),Tf.copy(e.boundingSphere).applyMatrix4(yf),this.boundingSphere.union(Tf)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(wf.geometry=this.geometry,wf.material=this.material,wf.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tf.copy(this.boundingSphere),Tf.applyMatrix4(n),e.ray.intersectsSphere(Tf)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,yf),bf.multiplyMatrices(n,yf),wf.matrixWorld=bf,wf.raycast(e,xf);for(let e=0,n=xf.length;e<n;e++){let n=xf[e];n.instanceId=i,n.object=this,t.push(n)}xf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new mf(new Float32Array(r*this.count),r,this.count,yr,sr));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ep=new pu,tp=new V(.5,.5),np=new H,rp=class{constructor(e=new ed,t=new ed,n=new ed,r=new ed,i=new ed,a=new ed){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sa,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ep.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ep.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ep)}intersectsSprite(e){return ep.center.set(0,0,0),ep.radius=.7071067811865476+tp.distanceTo(e.center),ep.applyMatrix4(e.matrixWorld),this.intersectsSphere(ep)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(np.x=r.normal.x>0?e.max.x:e.min.x,np.y=r.normal.y>0?e.max.y:e.min.y,np.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(np)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ip=new ms,ap=class e{constructor(){this.coordinateSystem=Sa,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ip.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new rp),n[e].setFromProjectionMatrix(ip,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rp),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},op=class extends cs{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sp=class extends cs{constructor(e,t,n=or,r,i,a,o=Sn,s=Sn,c,l=_r,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new is(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cp=class extends sp{constructor(e,t=or,n=301,r,i,a=Sn,o=Sn,s,c=_r){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lp=class extends cs{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},up=class e extends Cu{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new lu(c,3)),this.setAttribute(`normal`,new lu(l,3)),this.setAttribute(`uv`,new lu(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},dp=class e extends Cu{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new lu(u,3)),this.setAttribute(`normal`,new lu(d,3)),this.setAttribute(`uv`,new lu(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fp=class e extends dp{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pp=class e extends Cu{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new lu(i,3)),this.setAttribute(`normal`,new lu(i.slice(),3)),this.setAttribute(`uv`,new lu(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},mp=class e extends pp{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},hp=class e extends pp{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gp=class e extends Cu{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new lu(p,3)),this.setAttribute(`normal`,new lu(m,3)),this.setAttribute(`uv`,new lu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_p=class e extends Cu{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new lu(s,3)),this.setAttribute(`normal`,new lu(c,3)),this.setAttribute(`uv`,new lu(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},vp=class e extends Cu{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new lu(c,3)),this.setAttribute(`normal`,new lu(l,3)),this.setAttribute(`uv`,new lu(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function yp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(xp(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(xp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function bp(e){let t={};for(let n=0;n<e.length;n++){let r=yp(e[n]);for(let e in r)t[e]=r[e]}return t}function xp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Sp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Cp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:To.workingColorSpace}var wp={clone:yp,merge:bp},Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,em=class extends nd{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yp(e.uniforms),this.uniformsGroups=Sp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ls().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ms().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tm=class extends em{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},nm=class extends nd{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rm=class extends nd{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},im=class extends nd{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pa,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},am=class extends nd{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function om(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function sm(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var cm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},lm=class extends cm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ua,endingEnd:ua}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case da:i=e,o=2*t-n;break;case fa:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case da:a=e,s=2*n-t;break;case fa:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},um=class extends cm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},dm=class extends cm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fm=class extends cm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=hm(n,t,g,y,r);i[p]=pm(x,o,_,b,m)}return i}};function pm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function mm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function hm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=pm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=mm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var gm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=om(t,this.TimeBufferType),this.values=om(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:om(e.times,Array),values:om(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),sm(e.settings)&&(n.settings={inTangents:om(e.settings.inTangents,Array),outTangents:om(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new um(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case sa:t=this.InterpolantFactoryMethodLinear;break;case ca:t=this.InterpolantFactoryMethodSmooth;break;case la:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return ca;case this.InterpolantFactoryMethodBezier:return la}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;sm(this.settings)&&(_m(this.settings.inTangents,e),_m(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;sm(this.settings)&&(vm(this.settings.inTangents,e),vm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&wa(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ca,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,sm(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _m(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function vm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}gm.prototype.ValueTypeName=``,gm.prototype.TimeBufferType=Float32Array,gm.prototype.ValueBufferType=Float32Array,gm.prototype.DefaultInterpolation=sa;var ym=class extends gm{constructor(e,t,n){super(e,t,n)}};ym.prototype.ValueTypeName=`bool`,ym.prototype.ValueBufferType=Array,ym.prototype.DefaultInterpolation=oa,ym.prototype.InterpolantFactoryMethodLinear=void 0,ym.prototype.InterpolantFactoryMethodSmooth=void 0;var bm=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}};bm.prototype.ValueTypeName=`color`;var xm=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}};xm.prototype.ValueTypeName=`number`;var Sm=class extends cm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yo.slerpFlat(i,0,a,c-o,a,c,s);return i}},Cm=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Sm(this.times,this.values,this.getValueSize(),e)}};Cm.prototype.ValueTypeName=`quaternion`,Cm.prototype.InterpolantFactoryMethodSmooth=void 0;var wm=class extends gm{constructor(e,t,n){super(e,t,n)}};wm.prototype.ValueTypeName=`string`,wm.prototype.ValueBufferType=Array,wm.prototype.DefaultInterpolation=oa,wm.prototype.InterpolantFactoryMethodLinear=void 0,wm.prototype.InterpolantFactoryMethodSmooth=void 0;var Tm=class extends gm{constructor(e,t,n,r){super(e,t,n,r)}};Tm.prototype.ValueTypeName=`vector`;var Em=class extends gc{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},eh=class extends Em{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(gc.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},th=new ms,nh=new H,rh=new H,ih=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=tr,this.map=null,this.mapPass=null,this.matrix=new ms,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rp,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new ls(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nh.setFromMatrixPosition(e.matrixWorld),t.position.copy(nh),rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(th,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ah=new H,oh=new yo,sh=new H,ch=class extends gc{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ms,this.projectionMatrix=new ms,this.projectionMatrixInverse=new ms,this.coordinateSystem=Sa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ah,oh,sh),sh.x===1&&sh.y===1&&sh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ah,oh,sh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ah,oh,sh),sh.x===1&&sh.y===1&&sh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ah,oh,sh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},lh=new H,uh=new V,dh=new V,fh=class extends ch{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lh.x,lh.y).multiplyScalar(-e/lh.z),lh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lh.x,lh.y).multiplyScalar(-e/lh.z)}getViewSize(e,t){return this.getViewBounds(e,uh,dh),t.subVectors(dh,uh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(co*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ph=class extends ch{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mh=class extends ih{constructor(){super(new ph(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hh=class extends Em{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(gc.DEFAULT_UP),this.updateMatrix(),this.target=new gc,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},gh=class extends Cu{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},_h=-90,vh=1,yh=class extends gc{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fh(_h,vh,e,t);r.layers=this.layers,this.add(r);let i=new fh(_h,vh,e,t);i.layers=this.layers,this.add(i);let a=new fh(_h,vh,e,t);a.layers=this.layers,this.add(a);let o=new fh(_h,vh,e,t);o.layers=this.layers,this.add(o);let s=new fh(_h,vh,e,t);s.layers=this.layers,this.add(s);let c=new fh(_h,vh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},bh=class extends fh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},xh=RegExp(`[\\[\\]\\.:\\/]`,`g`),Sh=`[^\\[\\]\\.:\\/]`,Ch=`((?:WC+[\\/:])*)`.replace(`WC`,Sh),wh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Sh),Th=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Sh),Eh=RegExp(`^`+Ch+`([^\\[\\]:\\/]+)?`+wh+Th+`$`),eg=[`material`,`materials`,`bones`,`map`],tg=[`__proto__`,`constructor`,`prototype`],ng=class{constructor(e,t,n){let r=n||rg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(xh,``)}static parseTrackName(e){let t=Eh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);eg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(tg.includes(r)||tg.includes(n.objectIndex)||tg.includes(i)||tg.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rg.Composite=ng,rg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},rg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},rg.prototype.GetterByBindingType=[rg.prototype._getValue_direct,rg.prototype._getValue_array,rg.prototype._getValue_arrayElement,rg.prototype._getValue_toArray],rg.prototype.SetterByBindingTypeAndVersioning=[[rg.prototype._setValue_direct,rg.prototype._setValue_direct_setNeedsUpdate,rg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rg.prototype._setValue_array,rg.prototype._setValue_array_setNeedsUpdate,rg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rg.prototype._setValue_arrayElement,rg.prototype._setValue_arrayElement_setNeedsUpdate,rg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rg.prototype._setValue_fromArray,rg.prototype._setValue_fromArray_setNeedsUpdate,rg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function ig(e,t,n,r){let i=ag(r);switch(n){case mr:return e*t;case yr:case br:return e*t/i.components*i.byteLength;case xr:case Sr:return e*t*2/i.components*i.byteLength;case hr:return e*t*3/i.components*i.byteLength;case gr:case Cr:return e*t*4/i.components*i.byteLength;case wr:case Tr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Er:case ei:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ni:case ii:return Math.max(e,16)*Math.max(t,8)/4;case ti:case ri:return Math.max(e,8)*Math.max(t,8)/2;case ai:case oi:case ci:case li:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case si:case ui:case di:case fi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pi:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case mi:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case hi:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case gi:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _i:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case vi:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case yi:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case bi:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xi:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Si:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ci:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case wi:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ti:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ei:case ea:case ta:return Math.ceil(e/4)*Math.ceil(t/4)*16;case na:case ra:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ia:case aa:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ag(e){switch(e){case tr:case nr:return{byteLength:1,components:1};case ir:case rr:case cr:return{byteLength:2,components:1};case lr:case ur:return{byteLength:2,components:4};case or:case ar:case sr:return{byteLength:4,components:1};case fr:case pr:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function og(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function sg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var cg={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},lg=class extends ds{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new op(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new up(5,5,5),i=new em({name:`CubemapFromEquirect`,uniforms:yp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ed(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Tn),new yh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ug=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new yh(1,10,null),this._boxMesh=new Ed(new up(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=mg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dg(e,t,n){return new lg(e,{minFilter:er,generateMipmaps:t,type:cr,colorSpace:ga,depthBuffer:n})}function fg(e,t,n){return new em({name:e,uniforms:t,vertexShader:cg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function pg(e){return fg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function mg(e){return fg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hg=256,gg=256,_g=512,vg=class{constructor(e){this._cubeMapGenerator=new ug(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ho(6/i),16),hg),o=Math.min(2*a,gg),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=dg(a,!1,!1),n.texture.minFilter=Tn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=yg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ho(n),gg),_g);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function yg(){return fg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var G={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},bg={basic:{uniforms:bp([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:cg.meshbasic_vert,fragmentShader:cg.meshbasic_frag},lambert:{uniforms:bp([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:cg.meshlambert_vert,fragmentShader:cg.meshlambert_frag},phong:{uniforms:bp([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:cg.meshphong_vert,fragmentShader:cg.meshphong_frag},standard:{uniforms:bp([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:cg.meshphysical_vert,fragmentShader:cg.meshphysical_frag},toon:{uniforms:bp([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new W(0)}}]),vertexShader:cg.meshtoon_vert,fragmentShader:cg.meshtoon_frag},matcap:{uniforms:bp([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:cg.meshmatcap_vert,fragmentShader:cg.meshmatcap_frag},points:{uniforms:bp([G.points,G.fog]),vertexShader:cg.points_vert,fragmentShader:cg.points_frag},dashed:{uniforms:bp([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:cg.linedashed_vert,fragmentShader:cg.linedashed_frag},depth:{uniforms:bp([G.common,G.displacementmap]),vertexShader:cg.depth_vert,fragmentShader:cg.depth_frag},normal:{uniforms:bp([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:cg.meshnormal_vert,fragmentShader:cg.meshnormal_frag},sprite:{uniforms:bp([G.sprite,G.fog]),vertexShader:cg.sprite_vert,fragmentShader:cg.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:cg.background_vert,fragmentShader:cg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:cg.backgroundCube_vert,fragmentShader:cg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:cg.cube_vert,fragmentShader:cg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:cg.equirect_vert,fragmentShader:cg.equirect_frag},distance:{uniforms:bp([G.common,G.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:cg.distance_vert,fragmentShader:cg.distance_frag},shadow:{uniforms:bp([G.lights,G.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:cg.shadow_vert,fragmentShader:cg.shadow_frag}};bg.physical={uniforms:bp([bg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:cg.meshphysical_vert,fragmentShader:cg.meshphysical_frag};var xg={r:0,b:0,g:0},Sg=new ms,Cg=new U;Cg.set(-1,0,0,0,1,0,0,0,1);function wg(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new vg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(xg,Cp(e)),n.buffers.color.setClear(xg.r,xg.g,xg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ed(new up(1,1,1),new em({name:`BackgroundCubeMaterial`,uniforms:yp(bg.backgroundCube.uniforms),vertexShader:bg.backgroundCube.vertexShader,fragmentShader:bg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Cg),l.material.toneMapped=To.getTransfer(i.colorSpace)!==va,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ed(new gp(2,2),new em({name:`BackgroundMaterial`,uniforms:yp(bg.background.uniforms),vertexShader:bg.background.vertexShader,fragmentShader:bg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=To.getTransfer(i.colorSpace)!==va,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Tg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function Eg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function e_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function t_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ed,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var n_=256,r_=3,i_=20,a_=256,o_=16,s_=3,c_=new H,l_=new W,u_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ug(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=c_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(l_));let h=new yh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(n_,ho(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?n_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dg(e,!1,!1),n=Math.log2(e)-r_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=d_(),this._integrationMaterial=f_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/o_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-s_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(a_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=p_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function d_(){return fg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${a_}u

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
	`)}function f_(){return fg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:o_}},`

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
	`)}function p_(){return fg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i_}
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
	`)}function m_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new lg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new u_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new u_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function h_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ro(`WebGLRenderer: `+e+` extension not supported.`),t}}}function g_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?cu:su)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function __(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function v_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function y_(e,t,n){let r=new WeakMap,i=new ls;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new fs(h,p,m,u);g.type=sr,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function b_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var x_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function S_(e,t,n,r,i,a){let o=new ds(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Cu;u.setAttribute(`position`,new lu([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new lu([0,2,0,0,2,0],2));let d=new tm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ed(u,d),p=new ph(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ds(t,n,{type:cr,depthBuffer:!1,stencilBuffer:!1}),c=new ds(t,n,{type:cr,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new sp(t,n),a===!0&&(l.format=vr,l.type=dr)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},To.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=x_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var C_=new cs,w_=new sp(1,1),T_=new cp(1),E_=new fs,e1=new ps,t1=new op,n1=[],r1=[],i1=new Float32Array(16),a1=new Float32Array(9),o1=new Float32Array(4);function s1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=n1[i];if(a===void 0&&(a=new Float32Array(i),n1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function c1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function l1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function u1(e,t){let n=r1[t];n===void 0&&(n=new Int32Array(t),r1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function d1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c1(n,t))return;e.uniform2fv(this.addr,t),l1(n,t)}}function p1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(c1(n,t))return;e.uniform3fv(this.addr,t),l1(n,t)}}function m1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c1(n,t))return;e.uniform4fv(this.addr,t),l1(n,t)}}function h1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),l1(n,t)}else{if(c1(n,r))return;o1.set(r),e.uniformMatrix2fv(this.addr,!1,o1),l1(n,r)}}function g1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),l1(n,t)}else{if(c1(n,r))return;a1.set(r),e.uniformMatrix3fv(this.addr,!1,a1),l1(n,r)}}function _1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),l1(n,t)}else{if(c1(n,r))return;i1.set(r),e.uniformMatrix4fv(this.addr,!1,i1),l1(n,r)}}function v1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function y1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c1(n,t))return;e.uniform2iv(this.addr,t),l1(n,t)}}function b1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c1(n,t))return;e.uniform3iv(this.addr,t),l1(n,t)}}function x1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c1(n,t))return;e.uniform4iv(this.addr,t),l1(n,t)}}function S1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function C1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c1(n,t))return;e.uniform2uiv(this.addr,t),l1(n,t)}}function w1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c1(n,t))return;e.uniform3uiv(this.addr,t),l1(n,t)}}function T1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c1(n,t))return;e.uniform4uiv(this.addr,t),l1(n,t)}}function E1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function e0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?E1(w_):C_,n.setTexture2D(t||a,i)}function t0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||e1,i)}function n0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?E1(T_):t1,n.setTextureCube(t||a,i)}function r0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||E_,i)}function i0(e){switch(e){case 5126:return d1;case 35664:return f1;case 35665:return p1;case 35666:return m1;case 35674:return h1;case 35675:return g1;case 35676:return _1;case 5124:case 35670:return v1;case 35667:case 35671:return y1;case 35668:case 35672:return b1;case 35669:case 35673:return x1;case 5125:return S1;case 36294:return C1;case 36295:return w1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return r0}}function a0(e,t){e.uniform1fv(this.addr,t)}function o0(e,t){let n=s1(t,this.size,2);e.uniform2fv(this.addr,n)}function s0(e,t){let n=s1(t,this.size,3);e.uniform3fv(this.addr,n)}function c0(e,t){let n=s1(t,this.size,4);e.uniform4fv(this.addr,n)}function l0(e,t){let n=s1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function u0(e,t){let n=s1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function d0(e,t){let n=s1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function f0(e,t){e.uniform1iv(this.addr,t)}function p0(e,t){e.uniform2iv(this.addr,t)}function m0(e,t){e.uniform3iv(this.addr,t)}function h0(e,t){e.uniform4iv(this.addr,t)}function g0(e,t){e.uniform1uiv(this.addr,t)}function _0(e,t){e.uniform2uiv(this.addr,t)}function v0(e,t){e.uniform3uiv(this.addr,t)}function y0(e,t){e.uniform4uiv(this.addr,t)}function b0(e,t,n){let r=this.cache,i=t.length,a=u1(n,i),o;c1(r,a)||(e.uniform1iv(this.addr,a),l1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?E1(w_):C_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function x0(e,t,n){let r=this.cache,i=t.length,a=u1(n,i);c1(r,a)||(e.uniform1iv(this.addr,a),l1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||e1,a[e])}function S0(e,t,n){let r=this.cache,i=t.length,a=u1(n,i),o;c1(r,a)||(e.uniform1iv(this.addr,a),l1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?E1(T_):t1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function C0(e,t,n){let r=this.cache,i=t.length,a=u1(n,i);c1(r,a)||(e.uniform1iv(this.addr,a),l1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||E_,a[e])}function w0(e){switch(e){case 5126:return a0;case 35664:return o0;case 35665:return s0;case 35666:return c0;case 35674:return l0;case 35675:return u0;case 35676:return d0;case 5124:case 35670:return f0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return h0;case 5125:return g0;case 36294:return _0;case 36295:return v0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return x0;case 35680:case 36300:case 36308:case 36293:return S0;case 36289:case 36303:case 36311:case 36292:return C0}}var T0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=i0(t.type)}},E0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=w0(t.type)}},ev=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},tv=/(\w+)(\])?(\[|\.)?/g;function nv(e,t){e.seq.push(t),e.map[t.id]=t}function rv(e,t,n){let r=e.name,i=r.length;for(tv.lastIndex=0;;){let a=tv.exec(r),o=tv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){nv(n,l===void 0?new T0(s,e,t):new E0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ev(s),nv(n,e)),n=e}}}var iv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);rv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function av(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ov=37297,sv=0;function cv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var lv=new U;function uv(e){To._getMatrix(lv,To.workingColorSpace,e);let t=`mat3( ${lv.elements.map(e=>e.toFixed(4))} )`;switch(To.getTransfer(e)){case _a:return[t,`LinearTransferOETF`];case va:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function dv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+cv(e.getShaderSource(t),r)}return i}var fv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},pv=new H;function mv(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function hv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function gv(e){return e!==``}function _v(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function bv(e){return e.replace(yv,xv)}function xv(e,t){let n=cg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return bv(n)}var Sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cv(e){return e.replace(Sv,wv)}function wv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Tv(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Ev={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ey={302:`ENVMAP_MODE_REFRACTION`},ty={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ny(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Ev[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ey[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ty[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(gv).join(`
`),p=mv(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gv).join(`
`)).length>0&&(g+=`
`)):(h=[Tv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(gv).join(`
`),g=[Tv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:cg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=fv[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,cg.colorspace_pars_fragment,function(e,t){let n=uv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(To.getLuminanceCoefficients(pv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${pv.x.toFixed(4)}, ${pv.y.toFixed(4)}, ${pv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(gv).join(`
`)),o=bv(o),o=_v(o,n),o=vv(o,n),s=bv(s),s=_v(s,n),s=vv(s,n),o=Cv(o),s=Cv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=av(i,i.VERTEX_SHADER,v),x=av(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=dv(i,b,`vertex`),n=dv(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new iv(i,m),w=hv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ov)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ry=0,iy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ay(e),t.set(e,n)),n}},ay=class{constructor(e){this.id=ry++,this.code=e,this.usedTimes=0}};function oy(e,t,n,r,i,a){let o=new Ts,s=new iy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=bg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,I=pe&&!!i.diffuseRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,L=_e&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ve&&!!i.transmissionMap,rt=ve&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:To.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?ut.length-1:null,envMapSize:ne?ut[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:I,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:L,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ve,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:L&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&To.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&To.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=bg[t];n=wp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ny(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function sy(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function cy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ly(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function uy(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||cy),r.length>1&&r.sort(t||ly),i.length>1&&i.sort(t||ly)}}}function dy(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new uy,e.set(t,[i])):n>=r.length?(i=new uy,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function fy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new W};break;case`SpotLight`:n={position:new H,direction:new H,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function py(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var my=0;function hy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function gy(e){let t=new fy,n=py(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new ms,o=new ms;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(hy);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=my++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function _y(e){let t=new gy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function vy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _y(e),t.set(n,[a])):r>=i.length?(a=new _y(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,by=`uniform sampler2D shadow_pass;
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
}`,xy=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Sy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Cy=new ms,wy=new H,Ty=new H;function Ey(e,t,n){let r=new rp,i=new V,a=new V,o=new ls,s=new im,c=new am,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new em({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:yy,fragmentShader:by}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Cu;m.setAttribute(`position`,new ou(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Ed(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ds(i.x,i.y,{format:xr,type:cr,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new sp(i.x,i.y,sr),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=_r,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Sn,d.map.depthTexture.magFilter=Sn}else l.isPointLight?(d.map=new lg(i.x),d.map.depthTexture=new cp(i.x,or)):(d.map=new ds(i.x,i.y),d.map.depthTexture=new sp(i.x,i.y,or)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=_r,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Tn,d.map.depthTexture.magFilter=Tn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Sn,d.map.depthTexture.magFilter=Sn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),wy.setFromMatrixPosition(l.matrixWorld),e.position.copy(wy),Ty.copy(e.position),Ty.add(xy[t]),e.up.copy(Sy[t]),e.lookAt(Ty),e.updateMatrixWorld(),n.makeTranslation(-wy.x,-wy.y,-wy.z),Cy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Cy,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ds(i.x,i.y,{format:xr,type:cr}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function e2(e,t){let n=new function(){let t=!1,n=new ls,r=null,i=new ls(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ao[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new ls().fromArray(F),ne=new ls().fromArray(ee);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function t2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Ta(`canvas`)}function v(e,t,n){let r=1,i=ye(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_a:To.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ee(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ne={[yn]:e.REPEAT,[bn]:e.CLAMP_TO_EDGE,[xn]:e.MIRRORED_REPEAT},re={[Sn]:e.NEAREST,[Cn]:e.NEAREST_MIPMAP_NEAREST,[wn]:e.NEAREST_MIPMAP_LINEAR,[Tn]:e.LINEAR,[En]:e.LINEAR_MIPMAP_NEAREST,[er]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ro(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Sn,s=s!==1003&&s!==1006&&a.mipmaps.length>0?Cn:Sn),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function le(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=To.getPrimaries(To.workingColorSpace),r=o.colorSpace===``?null:To.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ve(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===vr,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&ce(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=ig(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=ig(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ye(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ye(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=To.getPrimaries(To.workingColorSpace),r=o.colorSpace===``?null:To.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ve(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ae(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===vr,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ye(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ge(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):ee(i.depthTexture,0);let u=c.__webglTexture,d=ge(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)pe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?pe(i.__webglFramebuffer[0],t,0):pe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let he=[];function ge(e){return Math.min(i.maxSamples,e.samples)}function _e(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ve(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(To.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=ee,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&me(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&_e(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ge(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),de(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&me(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(_e(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(he.length=0,he.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&he.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,he))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=de,this.useMultisampledRTT=_e,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function n2(e,t){return{convert:function(n,r=``){let i,a=To.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var r2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i2=`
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

}`,a2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new em({vertexShader:r2,fragmentShader:i2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ed(new gp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},o2=class extends oo{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new a2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new fh;T.viewport=new ls;let E=new fh;E.viewport=new ls;let D=[T,E],O=new bh,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new yc,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new yc,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new yc,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?vr:_r,a=_.stencil?dr:or);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ds(d.textureWidth,d.textureHeight,{format:gr,type:tr,depthTexture:new sp(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ds(f.framebufferWidth,f.framebufferHeight,{format:gr,type:tr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=lo*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ee=null,te=new og;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new fh,o.layers.enable(n),o.viewport=new ls,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new lp,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ee&&ee(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ee=e},this.dispose=function(){}}},s2=new ms,c2=new U;c2.set(-1,0,0,0,1,0,0,0,1);function l2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(s2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(c2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Cp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function u2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var d2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),f2=null;function p2(){return f2===null&&(f2=new mf(d2,16,16,xr,cr),f2.name=`DFG_LUT`,f2.minFilter=Tn,f2.magFilter=Tn,f2.wrapS=bn,f2.wrapT=bn,f2.generateMipmaps=!1,f2.needsUpdate=!0),f2}var m2=class{constructor(e={}){let{canvas:t=Ea(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=tr}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Cr,Sr,br]),g=new Set([tr,or,ir,dr,lr,ur]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ha;let j=0,M=0,N=null,P=-1,F=null,ee=new ls,te=new ls,ne=null,re=new W(0),ie=0,ae=t.width,oe=t.height,se=1,ce=null,le=null,ue=new ls(0,0,ae,oe),de=new ls(0,0,ae,oe),fe=!1,pe=new rp,me=new ap,he=!1,ge=!1,_e=new ms,ve=new H,ye=new ls,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Se(){return N===null?se:1}let I=n;function Ce(e,n){return t.getContext(e,n)}let we,Te,L,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,R,gt,_t;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,bt,!1),t.addEventListener(`webglcontextrestored`,xt,!1),t.addEventListener(`webglcontextcreationerror`,St,!1),I===null){let t=`webgl2`;if((I=Ce(t,e))===null)throw Ce(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}vt()}catch(e){throw t.removeEventListener(`webglcontextlost`,bt,!1),t.removeEventListener(`webglcontextrestored`,xt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),B(`WebGLRenderer: `+e.message),e}function vt(){we=new h_(I),we.init(),R=new n2(I,we),Te=new e_(I,we,e,R),L=new e2(I,we),Te.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Ee=new v_(I),et=new sy,tt=new t2(I,we,L,et,Te,R,Ee),nt=new m_(T),rt=new sg(I),gt=new Tg(I,rt),it=new g_(I,rt,Ee,gt),at=new b_(I,it,rt,gt,Ee),pt=new y_(I,Te,tt),ut=new t_(et),ot=new oy(T,nt,we,Te,gt,ut),st=new l2(T,et),ct=new dy,lt=new vy(we),ft=new wg(T,nt,L,at,p,s),dt=new Ey(T,at,Te),_t=new u2(I,Ee,Te,L),mt=new Eg(I,we,Ee),ht=new __(I,we,Ee),Ee.programs=ot.programs,T.capabilities=Te,T.extensions=we,T.properties=et,T.renderLists=ct,T.shadowMap=dt,T.state=L,T.info=Ee}m!==1009&&(w=new S_(m,t.width,t.height,o,r,i));let yt=new o2(T,I);this.xr=yt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=we.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=we.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(e){e!==void 0&&e!==se&&(se=e,this.setSize(ae,oe,!1))},this.getSize=function(e){return e.set(ae,oe)},this.setSize=function(e,n,r=!0){yt.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,oe=n,t.width=Math.floor(e*se),t.height=Math.floor(n*se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*se,oe*se).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,oe=n,se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ee)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),L.viewport(ee.copy(ue).multiplyScalar(Se()).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),L.scissor(te.copy(de).multiplyScalar(Se()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){L.setScissorTest(fe=e)},this.setOpaqueSort=function(e){ce=e},this.setTransparentSort=function(e){le=e},this.getClearColor=function(e){return e.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ft.getClearColor(),r=ft.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,bt,!1),t.removeEventListener(`webglcontextrestored`,xt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),w!==null&&w.dispose(),ft.dispose(),ct.dispose(),lt.dispose(),tt.dispose(),et.dispose(),nt.dispose(),at.dispose(),it.dispose(),gt.dispose(),_t.dispose(),ot.dispose(),yt.dispose(),yt.removeEventListener(`sessionstart`,Et),yt.removeEventListener(`sessionend`,en),tn.stop()};function bt(e){e.preventDefault(),to(`WebGLRenderer: Context Lost.`),E=!0}function xt(){to(`WebGLRenderer: Context Restored.`),E=!1;let e=Ee.autoReset,t=dt.enabled,n=dt.autoUpdate,r=dt.needsUpdate,i=dt.type;vt(),Ee.autoReset=e,dt.enabled=t,dt.autoUpdate=n,dt.needsUpdate=r,dt.type=i}function St(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ct(e){let t=e.target;t.removeEventListener(`dispose`,Ct),function(e){(function(e){let t=et.get(e).programs;t!==void 0&&(t.forEach(function(e){ot.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ot.releaseShaderCache(e)})(e),et.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=pn(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=it.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;gt.setup(i,r,s,n,c);let h,g=mt;if(c!==null&&(h=rt.get(c),(g=ht).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Se()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Se()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(we.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?rt.get(c).bytesPerElement:1,o=et.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function wt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&ut.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ln(e,t,r),e.side=0,e.needsUpdate=!0,ln(e,t,r),e.side=2):ln(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=lt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,(he=ut.init(this.clippingPlanes,ge))===!0&&ut.setGlobalState(this.clippingPlanes,t),D!==null&&dt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];wt(o,n,t,e),r.add(o)}else wt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=et.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}we.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Tt=null;function Et(){tn.stop()}function en(){tn.start()}let tn=new og;tn.setAnimationLoop(function(e){Tt&&Tt(e)}),typeof self<`u`&&tn.setContext(self),this.setAnimationLoop=function(e){Tt=e,yt.setAnimationLoop(e),e===null?tn.stop():tn.start()},yt.addEventListener(`sessionstart`,Et),yt.addEventListener(`sessionend`,en),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=yt.enabled===!0&&yt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(t),t=yt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=lt.get(e,C.length),x.init(t),x.state.textureUnits=tt.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(_e,Sa,t.reversedDepth),ge=this.localClippingEnabled,he=ut.init(this.clippingPlanes,ge),b=ct.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&nn(e,t,-1/0,T.sortObjects)}nn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ce,le),(xe=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1)&&ft.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&ut.beginShadows();let i=x.state.shadowsArray;if(dt.render(i,e,t),he===!0&&ut.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)an(n,r,e,i[t]);xe&&ft.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];rn(b,e,n,n.viewport)}}else r.length>0&&an(n,r,e,t),xe&&ft.render(e),rn(b,e,t)}N!==null&&M===0&&(tt.updateMultisampleRenderTarget(N),tt.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),gt.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],tt.setTextureUnits(x.state.textureUnits),he===!0&&ut.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function nn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=at.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=at.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ye.z,s,t)}}else a.visible&&b.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)nn(i[e],t,n,r)}function rn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&ut.setGlobalState(T.clippingPlanes,n),r&&L.viewport(ee.copy(r)),i.length>0&&on(i,t,n),a.length>0&&on(a,t,n),o.length>0&&on(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function an(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=we.has(`EXT_color_buffer_half_float`)||we.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ds(1,1,{generateMipmaps:!0,type:e?cr:tr,minFilter:er,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:To.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ee;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),(ie=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),xe&&ft.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&ut.setGlobalState(T.clippingPlanes,r),on(e,n,r),tt.updateMultisampleRenderTarget(a),tt.updateRenderTargetMipmap(a),we.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(tt.updateMultisampleRenderTarget(a),tt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function on(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&sn(o,t,n,s,l,c)}}function sn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ln(e,t,n){t.isScene!==!0&&(t=be);let r=et.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ot.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ot.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=nt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return fn(e,s),d}else s.uniforms=ot.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ot.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ut.uniform),fn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=cn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function un(e,t,n,r,i){let a=et.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ln(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function dn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=iv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function fn(e,t){let n=et.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pn(e,t,n,r,i){t.isScene!==!0&&(t=be),tt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:To.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=nt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=et.get(r),b=x.state.lights;if(he===!0&&(ge===!0||e!==F)){let t=e===F&&r.id===P;ut.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ut.numPlanes||v.numIntersection!==ut.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===cn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?un(r,t,i,s,h):ln(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,ve.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,tt),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,tt),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,tt),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,tt)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,tt))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,tt),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,tt),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,tt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&pt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=p2()),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&mn(j,k),a&&r.fog===!0&&st.refreshFogUniforms(j,a),st.refreshMaterialUniforms(j,r,se,oe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}iv.upload(I,dn(v),j,tt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(iv.upload(I,dn(v),j,tt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];_t.update(n,w),_t.bind(n,w)}}return w}function mn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=et.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),et.get(e.texture).__webglTexture=t,et.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=et.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=et.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),ee.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest,L.viewport(ee),L.scissor(te),L.setScissorTest(ne),P=-1;return}if(o.__webglFramebuffer===void 0)tt.setupRenderTarget(e);else if(o.__hasExternalTextures)tt.rebindTextures(e,et.get(e.texture).__webglTexture,et.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&et.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);tt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=et.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&tt.useMultisampledRTT(e)===!1?et.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ee.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else ee.copy(ue).multiplyScalar(se).round(),te.copy(de).multiplyScalar(se).round(),ne=fe;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(ee),L.scissor(te),L.setScissorTest(ne),i){let r=et.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=et.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=et.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}P=-1};function hn(e){let t=et.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Te.textureFormatReadable(e.format),t.__typeReadable=Te.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=et.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=hn(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,R.convert(c),R.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=et.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=hn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,R.convert(u),R.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await io(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;tt.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=R.convert(t.format),_=R.convert(t.type),v;t.isData3DTexture?(tt.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(tt.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(tt.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=et.get(e),r=et.get(t),h=et.get(n.__renderTarget),g=et.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,et.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,et.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||et.has(e)){let n=et.get(e),r=et.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){et.get(e).__webglFramebuffer===void 0&&tt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?tt.setTextureCube(e,0):e.isData3DTexture?tt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?tt.setTexture2DArray(e,0):tt.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,L.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Sa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=To._getDrawingBufferColorSpace(e),t.unpackColorSpace=To._getUnpackColorSpace()}};function h2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Cu;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=g2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=g2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function g2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?sr:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ou(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var _2=.25,v2=128,K=e=>(e-v2)*_2,q=e=>(e-v2)*_2,y2=e=>e/_2+v2,b2=e=>e/_2+v2,x2=new Uint8Array(16384),S2=new mf(x2,64,64,gr);S2.magFilter=S2.minFilter=Tn;var C2={uTime:{value:0},uNight:{value:0},uFire:{value:S2},uWind:{value:new V(.4,.15)},uHand:{value:new ls(0,-99,0,0)},uHandColor:{value:new W(0xffe2a8)}},w2=`
varying vec3 vWPos;
uniform float uTime; uniform vec2 uWind;
`,T2=`
varying vec3 vWPos;
uniform sampler2D uFire; uniform float uTime; uniform float uNight; uniform vec4 uHand; uniform vec3 uHandColor;
vec3 fireLight(vec3 p, vec3 n) {
  vec2 uv = (p.xz / ${(256*_2).toFixed(1)}) + 0.5;
  vec3 l = texture2D(uFire, uv).rgb;
  l = l * l * (1.3 + 2.3 * uNight);
  float up = clamp(1.25 - max(p.y - 1.2, 0.0) * 0.16, 0.25, 1.25);
  vec3 d = uHand.xyz - p;
  float near = uHand.w / (1.0 + dot(d, d) * 0.55) * smoothstep(0.15, 1.0, length(d));
  float face = 0.55 + 0.45 * clamp(dot(normalize(d + vec3(0.001)), n), 0.0, 1.0);
  return l * up + uHandColor * near * face;
}
`;function E2(e,t={}){e.onBeforeCompile=e=>{Object.assign(e.uniforms,C2,t.uniforms??{}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${w2}${t.head??``}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
${t.normal??``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${t.vert??``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 wp_ = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wp_ = instanceMatrix * wp_;
        #endif
        vWPos = (modelMatrix * wp_).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${T2}${t.fragHead??``}`).replace(`#include <color_fragment>`,`#include <color_fragment>
${t.color??``}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        totalEmissiveRadiance += (diffuseColor.rgb * 0.92 + vec3(0.035, 0.022, 0.012)) * fireLight(vWPos, normalize((vec4(normal, 0.0) * viewMatrix).xyz));
        ${t.glow??``}`)};let n=JSON.stringify([t.vert,t.head,t.fragHead,t.color,t.glow,t.normal]);return e.customProgramCacheKey=()=>n,e}function e4(e){let t=new im({depthPacking:ma});t.onBeforeCompile=t=>{Object.assign(t.uniforms,C2,e.uniforms??{}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${w2}${e.head??``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${e.vert??``}`)};let n=`shadow${e.vert??``}${e.head??``}`;return t.customProgramCacheKey=()=>n,t}var J=class{parts=[];m=new ms;q=new yo;c=new W;add(e,t,n=0,r=0,i=0,a=1,o=a,s=a,c=0,l=0,u=0,d=0,f=0){let p=e.index?e.toNonIndexed():e.clone();for(let e of Object.keys(p.attributes))e!==`position`&&e!==`normal`&&p.deleteAttribute(e);let m=p.attributes.position;if(f){for(let e=0;e<m.count;e++){let t=t=>{let n=Math.sin(Math.round(m.getX(e)*50)*12.9+Math.round(m.getY(e)*50)*78.2+Math.round(m.getZ(e)*50)*37.7+t*9.1)*43758.5;return(n-Math.floor(n)-.5)*f};m.setXYZ(e,m.getX(e)+t(1),m.getY(e)+t(2),m.getZ(e)+t(3))}p.computeVertexNormals()}this.q.setFromEuler(new ws(c,l,u)),this.m.compose(new H(n,r,i),this.q,new H(a,o,s)),p.applyMatrix4(this.m),this.c.set(t);let h=m.count,g=new Float32Array(h*3),_=new Float32Array(h).fill(d);for(let e=0;e<h;e+=3){let n=Math.sin((e+1)*91.7+t)*43758.5,r=.94+(n-Math.floor(n))*.12;for(let t=0;t<3;t++)g[(e+t)*3]=this.c.r*r,g[(e+t)*3+1]=this.c.g*r,g[(e+t)*3+2]=this.c.b*r}return p.setAttribute(`color`,new ou(g,3)),p.setAttribute(`aGlow`,new ou(_,1)),p=p.index?p.toNonIndexed():p,this.parts.push(p),this}box(e,t,n,r,i,a,o,s=0,c=0,l=0){return this.add(t4,e,t,n,r,i,a,o,0,s,0,c,l)}build(){let e=h2(this.parts,!1);return e.computeBoundingSphere(),e}},t4=new up(1,1,1),Y=(e,t,n=8)=>new dp(e,t,1,n),n4=(e=8)=>new fp(1,1,e),X=(e=1)=>new mp(1,e),r4=(e={})=>E2(new rm({vertexColors:!0,flatShading:!0}),{...e,head:`attribute float aGlow; varying float vGlow;
${e.head??``}`,vert:`vGlow = aGlow;
${e.vert??``}`,fragHead:`varying float vGlow;
${e.fragHead??``}`,glow:`totalEmissiveRadiance += diffuseColor.rgb * vGlow * (0.25 + 2.2 * uNight);
${e.glow??``}`}),i4=e=>1-(1-e)**3,a4=(e,t,n)=>Math.max(t,Math.min(n,e)),o4=e=>{let t=Math.sin(e*127.1+11.7)*43758.5453;return t-Math.floor(t)},s4=0xffffff,c4={lump:()=>new J().add(X(0),s4,0,.05,0,.17,.11,.17,0,0,0,0,.12).build(),block:()=>new J().box(s4,0,.09,0,.23,.2,.22,0,0,.16).build(),brick:()=>new J().box(s4,0,.065,-.06,.25,.11,.115).box(0xe8e0d8,0,.065,.065,.25,.11,.115).build(),log:()=>new J().add(Y(.075,.075,7),s4,0,.075,0,1,.32,1,0,0,Math.PI/2).add(Y(.055,.055,7),0xffe2b8,0,.075,0,1,.33,1,0,0,Math.PI/2).build(),ingot:()=>new J().add(Y(.62,.9,4),s4,0,.06,0,.13,.12,.2,0,Math.PI/4,0).build(),crystal:()=>new J().add(new hp(1,0),s4,0,.12,0,.1,.19,.1,.2,0,.15).add(new hp(1,0),0xdde6ee,.08,.07,.04,.06,.12,.06,-.3,0,-.4).build(),seed:()=>new J().add(X(0),s4,0,.02,0,.045,.025,.03).add(X(0),s4,.07,.02,.05,.04,.025,.03).build(),sprout:()=>new J().add(n4(3),9359706,.03,.1,0,.035,.22,.035,0,0,-.4).add(n4(3),7650120,-.03,.09,.02,.035,.18,.035,.2,0,.45).build(),wheat:()=>new J().add(Y(.012,.016,3),0xc7b04a,0,.18,0,1,.36,1).add(Y(.012,.016,3),0xb9a844,.06,.15,.03,1,.3,1,0,0,-.2).add(X(0),s4,0,.42,0,.045,.11,.045).add(X(0),s4,.1,.34,.03,.04,.095,.04,0,0,-.35).build(),sack:()=>new J().add(X(1),s4,0,.13,0,.17,.15,.17).add(Y(.05,.08,6),0xe0b070,0,.29,0,1,.07,1).build()},l4={[e.WOOD]:[`log`,1],[e.CHARCOAL]:[`block`,.8],[e.ASH]:[`lump`,.8],[e.SAND]:[`lump`,1.15],[e.GLASS]:[`crystal`,1.05],[e.CLAY]:[`lump`,1.35],[e.BRICK]:[`brick`,1],[e.STONE]:[`block`,1.1],[e.LIMESTONE]:[`block`,1.05],[e.QUICKLIME]:[`lump`,1.1],[e.SLAKED]:[`lump`,1.05],[e.SALT]:[`lump`,.95],[e.MALACHITE]:[`block`,.95],[e.COPPER]:[`ingot`,1],[e.CASSITERITE]:[`block`,.95],[e.TIN]:[`ingot`,.95],[e.BRONZE]:[`ingot`,1.05],[e.HEMATITE]:[`block`,1],[e.IRON]:[`ingot`,1.05],[e.STEEL]:[`ingot`,1.1],[e.SULFUR]:[`lump`,1.05],[e.SALTPETER]:[`crystal`,.75],[e.GUNPOWDER]:[`lump`,1],[e.OBSIDIAN]:[`crystal`,1.25],[e.SOAP]:[`brick`,.85],[e.ICE]:[`crystal`,1.15],[e.SODIUM]:[`ingot`,.8],[e.GYPSUM]:[`lump`,1.05],[e.SEED]:[`seed`,1],[e.SPROUT]:[`sprout`,1],[e.CROP]:[`wheat`,1],[e.ALUMINIUM]:[`lump`,1],[e.FOOD]:[`sack`,1],[e.OIL]:[`sack`,.8],[e.WATER]:[`lump`,.6],[e.BRINE]:[`lump`,.6],[e.ACID]:[`lump`,.6],[e.LYE]:[`lump`,.6],[e.LAVA]:[`lump`,.8],[e.FIRE]:[`seed`,1.4]},u4=new Map;for(let e of Object.keys(o))u4.set(Number(e),new W(o[Number(e)].color));u4.set(e.FOOD,new W(0xd9b06a)),u4.set(e.SPROUT,new W(0xffffff));var d4={head:`attribute vec4 aAt; attribute vec4 aCol; attribute vec3 aHow; varying vec4 vTint; varying float vShine;`,vert:`float cs_ = cos(aAt.w), sn_ = sin(aAt.w);
    transformed *= aHow.x;
    transformed.xz += (uWind * 0.5 + uWind * sin(uTime * 2.1 + aAt.x * 1.4 + aAt.z) * 0.5) * aHow.y * transformed.y * transformed.y * 2.4;
    transformed = vec3(cs_ * transformed.x + sn_ * transformed.z, transformed.y, cs_ * transformed.z - sn_ * transformed.x) + aAt.xyz;
    vTint = aCol; vShine = aHow.z;`,fragHead:`varying vec4 vTint; varying float vShine;`,color:`diffuseColor.rgb *= vTint.rgb; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.06, 0.03, 0.03), min(0.7, vTint.a * 1.2));`,glow:`float hot_ = vTint.a;
    totalEmissiveRadiance += mix(mix(vec3(0.7, 0.04, 0.0), vec3(1.7, 0.42, 0.04), smoothstep(0.15, 0.6, hot_)), vec3(2.6, 1.7, 0.7), smoothstep(0.6, 1.1, hot_)) * smoothstep(0.0, 0.35, hot_) * (0.85 + 0.15 * sin(uTime * 7.0 + vWPos.x * 9.0 + vWPos.z * 7.0));
    vec3 v_ = normalize(cameraPosition - vWPos);
    vec3 n_ = normalize((vec4(normal, 0.0) * viewMatrix).xyz);
    float spec_ = pow(max(0.0, dot(n_, normalize(v_ + vec3(0.45, 0.75, 0.35)))), 18.0);
    totalEmissiveRadiance += (diffuseColor.rgb * 0.7 + 0.3) * spec_ * vShine * (1.0 - uNight * 0.7);`},f4={[e.COPPER]:1.3,[e.TIN]:1.3,[e.BRONZE]:1.4,[e.IRON]:.9,[e.STEEL]:1.5,[e.GLASS]:1.6,[e.ICE]:1.4,[e.OBSIDIAN]:1.6,[e.SALT]:.7,[e.SODIUM]:1.2,[e.ALUMINIUM]:1,[e.MALACHITE]:.5,[e.SALTPETER]:.8,[e.CHARCOAL]:.35,[e.SOAP]:.5},p4=class{group=new _c;sets=new Map;constructor(e,t=!0){let n=E2(new rm({vertexColors:!0,flatShading:!0}),d4),r=e4(d4);for(let i of Object.keys(c4)){let a=c4[i](),o=new gh;for(let e of[`position`,`normal`,`color`])o.setAttribute(e,a.attributes[e]);let s=new Float32Array(e*4),c=new Float32Array(e*4),l=new Float32Array(e*3),u=(e,t,n)=>{let r=new vf(t,n);r.setUsage(xa),o.setAttribute(e,r)};u(`aAt`,s,4),u(`aCol`,c,4),u(`aHow`,l,3),o.instanceCount=0;let d=new Ed(o,n);d.frustumCulled=!1,d.castShadow=t,d.receiveShadow=!0,d.customDepthMaterial=r,this.group.add(d),this.sets.set(i,{mesh:d,at:s,col:c,how:l,n:0,max:e})}}begin(){for(let e of this.sets.values())e.n=0}push(e,t,n,r,i,a=0,o=1,s=.5){let c=l4[e],l=u4.get(e);if(!c||!l)return;let u=this.sets.get(c[0]);if(u.n>=u.max)return;let d=u.n++,f=.86+s*.28;u.at[d*4]=t,u.at[d*4+1]=n,u.at[d*4+2]=r,u.at[d*4+3]=i,u.col[d*4]=l.r*f,u.col[d*4+1]=l.g*f,u.col[d*4+2]=l.b*f,u.col[d*4+3]=a,u.how[d*3]=c[1]*o,u.how[d*3+1]=+(c[0]===`wheat`||c[0]===`sprout`),u.how[d*3+2]=f4[e]??0}end(){for(let e of this.sets.values()){let t=e.mesh.geometry;if(t.instanceCount=e.n,e.mesh.visible=e.n>0,e.n)for(let[n,r]of[[`aAt`,4],[`aCol`,4],[`aHow`,3]]){let i=t.attributes[n];i.clearUpdateRanges(),i.addUpdateRange(0,e.n*r),i.needsUpdate=!0}}}},m4=e=>Math.max(0,Math.min(1.1,(e-430)/850));function h4(t,n){let r=n.chem,{mat:i,temp:a,height:o,life:s,ground:c}=r;t.begin();for(let n=3;n<253;n++)for(let r=3;r<253;r++){let c=n*256+r,l=i[c];if(l===e.NONE||l===e.FIRE||l===e.TREE||l===e.WATER||l===e.BRINE||l===e.OIL||l===e.ACID||l===e.LYE||l===e.LAVA)continue;let u=o4(c),d=0,f=.92+u*.2;if(l===e.SEED||l===e.SPROUT||l===e.CROP)l===e.SPROUT&&(f*=.5+Math.max(0,s[c])*.9);else{let e=0,t=0;for(let n of[1,-1,256,-256])g4(i[c+n])&&e++,g4(i[c+n*2])&&t++,g4(i[c+n*3])&&t++;d=e/4*.09+(t/8)**2*.34}t.push(l,K(r+.5)+(u-.5)*.09,o[c]+d,q(n+.5)+(o4(c+.5)-.5)*.09,l===e.BRICK?u<.5?0:1.57:u*6.28,m4(a[c]),f,o4(c+.25))}vt.forEach(i=>{let a=n.has(i);if(a<1)return;let o=_t(i),s=r.heightAt(o.x,o.y),c=Math.min(13,Math.ceil(a/(i===e.FOOD?6:3)));for(let e=0;e<c;e++){let n=e<6?0:e<10?1:e<12?2:3,r=e*2.1+i,a=[.16,.1,.05,0][n];t.push(i,K(o.x)+Math.cos(r)*a,s+n*.11,q(o.y)+Math.sin(r)*a,r*1.7,0,.8,o4(e+i))}}),t.end()}var g4=t=>t!==e.NONE&&t!==e.FIRE&&t!==e.SEED&&t!==e.SPROUT&&t!==e.CROP&&t!==e.WATER,_4=(e,t=24)=>`<svg viewBox="0 0 ${t} ${t}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,v4={hand:_4(`<path d="M7.5 12.5V6.2a1.4 1.4 0 0 1 2.8 0V11m0-1V4.4a1.4 1.4 0 0 1 2.8 0V11m0-.6V5.6a1.4 1.4 0 0 1 2.8 0V12m0-.8V8a1.3 1.3 0 0 1 2.6 0v6.2c0 4-2.300 6.800-6.200 6.800-3 0-4.300-1.300-5.800-3.900L4.300 13.700c-.9-1.700 1.200-2.900 2.300-1.500l.9 1.200"/>`),possess:_4(`<circle cx="12" cy="8" r="3.4"/><path d="M5.500 20.500c.4-4 2.900-6.300 6.500-6.300s6.100 2.300 6.500 6.300"/><path d="M12 1.200v1.300M5.300 3.800l.9.900M18.700 3.800l-.9.900M3.600 9h1.300M19.100 9h1.300"/>`),avatar:_4(`<path d="M9.300 6.500h5.400M9.800 3h4.400v4H9.800zM6.500 8.800h11l1.300 6.200-2 .6-.8-3.300V21h-2.800v-4.800h-2.400V21H8v-8.700l-.8 3.300-2-.6z"/>`),rain:_4(`<path d="M7 14.500a4 4 0 1 1 .8-7.900 5 5 0 0 1 9.400 1.400 3.300 3.300 0 0 1-.2 6.500z"/><path d="M8.500 17.500l-.9 2.400M12.500 17.500l-.9 2.400M16.500 17.500l-.9 2.400"/>`),bless:_4(`<path d="M12 3.200l1.900 5.100 5.100 1.900-5.100 1.900-1.900 5.100-1.900-5.100L5 10.200l5.100-1.900z"/><path d="M18.500 16.200v4M16.500 18.200h4M5.500 16.500v2.600M4.200 17.800h2.600"/>`),wind:_4(`<path d="M3 9h10.500a2.500 2.500 0 1 0-2.300-3.500M3 13h15a2.700 2.700 0 1 1-2.500 3.700M3 17h7.500a2 2 0 1 1-1.800 2.900"/>`),lightning:_4(`<path d="M13.500 2.500L5.500 13.500h5.200l-1.700 8 9-12h-5.500z"/>`),raise:_4(`<path d="M3 20h18M5 20c2.500 0 3.500-6.500 7-6.500s4.500 6.500 7 6.500"/><path d="M12 10.500V3.500M9 6.200l3-3 3 3"/>`),sink:_4(`<path d="M3 13h2.500c2.500 0 3 6.500 6.500 6.500s4-6.500 6.500-6.500H21"/><path d="M12 3.500v8.500M9 9.200l3 3 3-3"/>`),frost:_4(`<path d="M12 2.500v19M3.800 7.200l16.400 9.600M20.200 7.200L3.800 16.800M9.700 4.200L12 6.400l2.300-2.200M9.700 19.800l2.300-2.200 2.300 2.200"/>`),star:_4(`<path d="M15.500 9.200l1.700 3.300 3.700.5-2.700 2.600.7 3.700-3.400-1.700-3.300 1.700.6-3.700-2.700-2.600 3.700-.5z"/><path d="M3 3l6.500 6M3.500 8.500l4 3.600M8.500 3l3 3"/>`),book:_4(`<path d="M12 6.200C10.200 4.700 7.300 4.200 3.500 4.500v13.600c3.800-.3 6.700.2 8.500 1.700 1.800-1.500 4.700-2 8.500-1.700V4.500c-3.800-.3-6.700.2-8.500 1.700zM12 6.200v13.600"/>`),stores:_4(`<path d="M4 8.500l8-4.300 8 4.300v8.200l-8 4.300-8-4.300zM4 8.500l8 4.200 8-4.200M12 12.700V21"/>`),gear:_4(`<circle cx="12" cy="12" r="3"/><path d="M12 2.800v3M12 18.200v3M2.800 12h3M18.200 12h3M5.500 5.500l2.100 2.100M16.400 16.400l2.100 2.100M18.500 5.500l-2.100 2.100M7.600 16.400l-2.100 2.100"/>`),pause:_4(`<path d="M8.500 5.500v13M15.500 5.500v13" stroke-width="3"/>`),play:_4(`<path d="M8 5.200l10.500 6.800L8 18.800z" fill="currentColor"/>`),fast:_4(`<path d="M4 6l7.500 6L4 18zM12.500 6l7.500 6-7.500 6z" fill="currentColor"/>`),people:_4(`<circle cx="9" cy="8.500" r="3"/><path d="M3.500 19.500c.3-3.500 2.400-5.400 5.500-5.400s5.200 1.900 5.500 5.400"/><path d="M15 5.800a2.800 2.800 0 0 1 0 5.400M17 14.300c2.200.6 3.400 2.300 3.600 5.200"/>`),water:_4(`<path d="M12 3.200c3.500 4.300 5.600 7.300 5.600 10.200a5.600 5.600 0 0 1-11.200 0c0-2.900 2.100-5.900 5.600-10.200z"/>`),food:_4(`<path d="M12 21V8M12 8c-2-1-2.600-3-1.500-5 1.700 1 2.300 3 1.500 5zM12 13c-2.700 0-4.300-1.500-4.500-4 2.700 0 4.300 1.500 4.500 4zM12 13c2.700 0 4.300-1.500 4.500-4-2.700 0-4.300 1.500-4.500 4zM12 18c-2.700 0-4.300-1.500-4.500-4 2.700 0 4.300 1.500 4.500 4zM12 18c2.700 0 4.300-1.500 4.500-4-2.700 0-4.300 1.500-4.500 4z"/>`),cold:_4(`<path d="M12 21c-3.700 0-6-2.300-6-5.500 0-3 2.500-4.300 3-7.500 2 .8 2.800 2.400 2.800 4 1-.8 1.500-3.500.7-6.500 3.300 1.700 5.500 5.700 5.500 9.700 0 3.500-2.300 5.800-6 5.800z"/>`),hurt:_4(`<path d="M12 20C6 16 3.500 12.700 3.500 9.300A4.300 4.300 0 0 1 12 7.600a4.300 4.300 0 0 1 8.500 1.700C20.500 12.700 18 16 12 20z"/>`),mood:_4(`<circle cx="12" cy="12" r="8.500"/><path d="M8.300 14c.9 1.700 2.100 2.500 3.700 2.500s2.800-.8 3.700-2.500M9 9.300v.8M15 9.300v.8"/>`),faith:_4(`<circle cx="12" cy="12" r="4"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100"/>`),awe:_4(`<path d="M2.500 12c2.500-4.300 5.700-6.500 9.500-6.500s7 2.200 9.500 6.500c-2.500 4.300-5.700 6.500-9.500 6.500S5 16.300 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>`),leave:_4(`<path d="M12 20V5M6 11l6-6 6 6"/>`),smash:_4(`<path d="M7 4.500h9.500a2 2 0 0 1 2 2V11a4 4 0 0 1-4 4H9.500a3.500 3.500 0 0 1-3.500-3.500V5.500zM10 4.500v4M13.500 4.500v4"/><path d="M4 20l2-2M20 20l-2-2M12 21v-2.500"/>`),check:_4(`<path d="M4.500 12.500l5 5 10-11" stroke-width="2.800"/>`),close:_4(`<path d="M6 6l12 12M18 6L6 18" stroke-width="2.400"/>`),lock:_4(`<path d="M7 11V8a5 5 0 0 1 10 0v3M5.500 11h13v9h-13z"/>`),wolf:_4(`<path d="M4 4l4 3.500h8L20 4l.5 8-4 3.500L12 21l-4.500-5.500-4-3.500zM8.800 11.500l1.700 1M15.200 11.500l-1.700 1"/>`)},y4=e=>`#${e.toString(16).padStart(6,`0`)}`,b4=(e,t)=>y4(new W(e).lerp(new W(t>0?0xffffff:0),Math.abs(t)).getHex()),x4=`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M33 4c3 12 17 19 17 36 0 11-8 20-18 20S14 52 14 41c0-9 6-13 7-22 5 2 8 7 8 12 4-6 6-15 4-27z" fill="#ff7a1f"/><path d="M33 26c1 7 9 11 9 20 0 7-4 11-10 11s-10-4-10-10c0-5 3-7 4-11 3 1 4 3 4 6 2-4 4-9 3-16z" fill="#ffd34d"/></svg>`,S4=new Map;function C4(t){var n;if(t===e.FIRE)return x4;t===e.FOOD&&(t=e.CROP);let r=S4.get(t);return r?`<img src="${r}" alt="" draggable="false">`:(n=o[t]?.color??8947848,`<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="d${n}" cx=".38" cy=".6" r=".7"><stop offset="0" stop-color="${b4(n,.45)}"/><stop offset=".55" stop-color="${y4(n)}"/><stop offset="1" stop-color="${b4(n,-.35)}"/></radialGradient></defs><path d="M32 6c12 15 19 25 19 34a19 19 0 0 1-38 0C13 31 20 21 32 6z" fill="url(#d${n})"/><path d="M22 38c0-5 2-9 5-13" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round" fill="none"/></svg>`)}var w4=class{keys=new Set;x=innerWidth/2;y=innerHeight/2;over=!1;touches=new Map;mode=`none`;moved=0;wait=0;constructor(e,t){let n=()=>{let[e,t]=[...this.touches.values()];return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,d:Math.hypot(e.x-t.x,e.y-t.y),a:Math.atan2(t.y-e.y,t.x-e.x)}},r={x:0,y:0,d:1,a:0};e.addEventListener(`pointerdown`,i=>{t.any(),this.over=!0;try{e.setPointerCapture(i.pointerId)}catch{}this.x=i.clientX,this.y=i.clientY,document.activeElement?.blur?.(),i.pointerType===`touch`?(this.touches.set(i.pointerId,{x:i.clientX,y:i.clientY}),this.touches.size===2?(clearTimeout(this.wait),this.mode===`hand`&&t.cancel(),this.mode=`view`,r=n()):this.touches.size===1&&(this.mode=`none`,t.move(i.clientX,i.clientY),this.wait=window.setTimeout(()=>{this.touches.size===1&&(this.mode=`hand`,t.down(this.x,this.y))},70))):i.button===0?(this.mode=`hand`,t.down(i.clientX,i.clientY)):(this.mode=`view`,this.moved=0)}),e.addEventListener(`pointermove`,e=>{let i=e.clientX-this.x,a=e.clientY-this.y;if(e.pointerType===`touch`){let i=this.touches.get(e.pointerId);if(!i)return;if(i.x=e.clientX,i.y=e.clientY,this.mode===`view`&&this.touches.size>=2){let e=n();t.pan(e.x-r.x,e.y-r.y),r.d>10&&t.zoom(r.d/Math.max(10,e.d),e.x,e.y);let i=e.a-r.a;i=Math.atan2(Math.sin(i),Math.cos(i)),t.turn(i),r=e;return}this.x=e.clientX,this.y=e.clientY,this.mode!==`view`&&t.move(e.clientX,e.clientY)}else this.over=!0,this.x=e.clientX,this.y=e.clientY,this.mode===`view`&&(this.moved+=Math.abs(i)+Math.abs(a),e.shiftKey||e.buttons&4?t.turn(i*.006):t.pan(i,a)),t.move(e.clientX,e.clientY)});let i=e=>{e.pointerType===`touch`?(this.touches.delete(e.pointerId),clearTimeout(this.wait),this.mode===`hand`?(this.mode=`none`,e.type===`pointercancel`?t.cancel():t.up(e.clientX,e.clientY)):this.mode===`none`&&e.type===`pointerup`&&(t.down(e.clientX,e.clientY),t.up(e.clientX,e.clientY)),this.touches.size===0?this.mode=`none`:this.touches.size>=2&&(r=n())):(this.mode===`hand`?t.up(e.clientX,e.clientY):this.mode===`view`&&this.moved<6&&e.button===2&&t.back(),this.mode=`none`)};e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i),e.addEventListener(`pointerleave`,()=>{this.mode===`none`&&(this.over=!1)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`wheel`,e=>{e.preventDefault(),t.zoom(Math.exp(Math.max(-60,Math.min(60,e.deltaMode?e.deltaY*24:e.deltaY))*.0024),e.clientX,e.clientY)},{passive:!1}),addEventListener(`keydown`,e=>{let n=e.target;if(/^(SELECT|TEXTAREA)$/.test(n.tagName)||n.tagName===`INPUT`&&e.key!==`Escape`||e.ctrlKey||e.metaKey||e.altKey)return;let r=e.key.toLowerCase();this.keys.has(r)||t.key(r,e),this.keys.add(r),(r===` `||r.startsWith(`arrow`)||r===`tab`)&&e.preventDefault()}),addEventListener(`keyup`,e=>this.keys.delete(e.key.toLowerCase())),addEventListener(`blur`,()=>{this.keys.clear(),this.mode===`hand`&&t.cancel(),this.mode=`none`,this.touches.clear()})}axis(){let e=this.keys,t=(...t)=>+!!t.some(t=>e.has(t));return{x:t(`d`,`arrowright`)-t(`a`,`arrowleft`),y:t(`s`,`arrowdown`)-t(`w`,`arrowup`)}}},T4=`1234567890`,E4=`ZXCVBNM,`,e3=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),t3=(e,t=document)=>t.querySelector(e),n3=e=>Math.round(Math.max(0,Math.min(1,e))*100),r3=class{root=t3(`#ui`);slots=[];known=``;goalText=``;needText=``;tipId=``;toolId=`hand`;h;bubbles=[];tagT=0;page=null;touch=matchMedia(`(pointer: coarse)`).matches;stick={id:-1,x:0,y:0};g;constructor(e){this.h=e,this.root.innerHTML=`
      <div id="bubbles"></div><div id="under"></div>
      <div id="left"><section id="status" class="card">
        <header><b id="era"></b><span id="day"></span></header>
        <div class="gauge faith" title="Faith never goes down. It brings new gifts and powers.">${v4.faith}<div class="bar"><i></i></div><b></b></div>
        <p id="next"></p>
        <div class="gauge awe" title="Awe comes from wonders and discoveries. It pays for walking among them, and deaths cost it.">${v4.awe}<div class="bar"><i></i><u></u></div><b></b></div>
        <div id="needs"></div>
      </section>
      <section id="goals" class="card"><header><b></b></header><ul></ul></section></div>
      <button id="advance" hidden></button>
      <nav id="top">
        <div id="dial" title="Time of day"><i></i><b></b></div>
        <div class="group" id="speeds"><button data-speed="0" aria-label="Pause" title="Pause (Space)">${v4.pause}</button><button data-speed="1" aria-label="Normal speed" title="Normal speed">${v4.play}</button><button data-speed="3" aria-label="Fast" title="Fast (F)">${v4.fast}</button></div>
        <button data-page="stores" aria-label="Stores" title="What they have (T)">${v4.stores}</button>
        <button data-page="book" aria-label="Book of Reactions" title="Book of Reactions (R)">${v4.book}<em id="new" hidden></em></button>
        <button data-page="settings" aria-label="Settings" title="Settings">${v4.gear}</button>
      </nav>
      <div id="feed" aria-live="polite"></div>
      <div id="tip" role="status"></div>
      <div id="tag"></div>
      <div id="bodybar" hidden><button id="smash">${v4.smash}<span>Smash</span><kbd>Space</kbd></button><button id="leave">${v4.leave}<span>Leave this body</span><kbd>Esc</kbd></button></div>
      <div id="stick" hidden><i></i></div>
      <div id="tray"><div id="body" class="row"></div><div id="powers" class="row"></div><div id="gifts" class="row"></div></div>
      <div id="banner"></div>
      <div id="page" hidden></div>
      <div id="title"></div>`,t3(`#body`).innerHTML=this.button(`hand`,v4.hand,`Hand`,`H`)+this.button(`possess`,v4.possess,`Possess someone`,`P`,F.possess)+this.button(`avatar`,v4.avatar,`Take a body`,`O`,F.avatar),this.root.addEventListener(`click`,e=>this.clicked(e)),this.root.addEventListener(`pointerover`,e=>{let t=e.target.closest(`[data-tool]`);t&&e.pointerType===`mouse`&&this.tag(t.dataset.tool,0)}),this.root.addEventListener(`pointerout`,e=>{e.target.closest(`[data-tool]`)&&e.pointerType===`mouse`&&(this.tagT=Math.min(this.tagT,.15))}),this.root.addEventListener(`contextmenu`,e=>e.preventDefault());let t=t3(`#stick`),n=t3(`#stick i`);t.addEventListener(`pointerdown`,e=>{let n=t.getBoundingClientRect();this.stick={id:e.pointerId,x:n.x+n.width/2,y:n.y+n.height/2},t.setPointerCapture(e.pointerId)}),t.addEventListener(`pointermove`,t=>{if(t.pointerId!==this.stick.id)return;let r=(t.clientX-this.stick.x)/46,i=(t.clientY-this.stick.y)/46,a=Math.max(1,Math.hypot(r,i));r/=a,i/=a,n.style.transform=`translate(${r*40}px, ${i*40}px)`,e.steer(r,i)});let r=t=>{t.pointerId===this.stick.id&&(this.stick.id=-1,n.style.transform=``,e.steer(0,0))};t.addEventListener(`pointerup`,r),t.addEventListener(`pointercancel`,r),document.documentElement.classList.toggle(`big`,on.big)}button(e,t,n,r,i=0){return`<button class="tool" data-tool="${e}" aria-label="${e3(n)}"><span class="ring"></span><span class="face">${t}</span>${i?`<small class="price">${v4.awe}${i}</small>`:``}${r?`<kbd>${r}</kbd>`:``}</button>`}clicked(e){let t=e.target,n=t.closest(`button`);if(!n){t.id===`page`&&this.open(null);return}let r=n.dataset;r.tool?(this.h.pick(r.tool),this.tag(r.tool,4)):r.hasten?this.h.hasten(r.hasten):r.speed?this.h.speed(Number(r.speed)):r.page?(this.h.click(),this.open(this.page===r.page?null:r.page)):n.id===`advance`?this.h.advance():n.id===`leave`?this.h.leave():n.id===`smash`?this.h.smash():r.act&&this.act(r.act,n)}tray(e){let t=e.s.open.join();if(t===this.known)return;let n=this.known?e.s.open.filter(e=>!this.known.split(`,`).includes(e)):[];this.known=t;let r=N.filter(t=>e.s.open.includes(t.id)),i=P.filter(t=>e.s.open.includes(t.id));t3(`#gifts`).innerHTML=r.map((e,t)=>this.button(e.id,C4(e.mat),e.name,T4[t]??``)).join(``),t3(`#powers`).innerHTML=i.map((e,t)=>this.button(e.id,v4[e.id],e.name,E4[t]??``)).join(``),this.slots=[...r,...i].map(e=>({b:t3(`[data-tool="${e.id}"]`),last:-1,ready:!0,id:e.id}));for(let e of n){let t=t3(`[data-tool="${e}"]`);t.classList.add(`fresh`),t.scrollIntoView({inline:`center`,block:`nearest`}),setTimeout(()=>t.classList.remove(`fresh`),9e3)}this.setTool(this.toolId)}byKey(e){let t=T4.indexOf(e),n=E4.indexOf(e.toUpperCase());return t>=0?N.filter(e=>this.g.s.open.includes(e.id))[t]?.id??null:n>=0&&e?P.filter(e=>this.g.s.open.includes(e.id))[n]?.id??null:null}setTool(e){this.toolId=e;for(let t of this.root.querySelectorAll(`.tool`)){let n=t.dataset.tool===e;t.classList.toggle(`on`,n),t.setAttribute(`aria-pressed`,String(n))}}tag(e,t){let n=N.find(t=>t.id===e),r=P.find(t=>t.id===e),[i,a,s]=n?[n.name,n.about,o[n.mat].formula]:r?[r.name,r.about,`ready every ${r.cool} s`]:e===`hand`?[`Hand`,`Pick up people, wolves and boulders. Scoop up anything loose.`,``]:e===`possess`?[`Possess someone`,`Step into one of your people and do things yourself.`,`${F.possess} awe, then a little each second`]:[`Take a body`,`Walk the island as a giant. Everyone near you works harder.`,`${F.avatar} awe, then a little each second`];t3(`#tag`).innerHTML=`<b>${i}</b> ${a}${s?` <i>${s}</i>`:``}`,t3(`#tag`).classList.add(`on`),this.tagT=t||99}cant(e){let t=this.root.querySelector(`[data-tool="${e}"]`);t&&(t.classList.remove(`cant`),t.offsetWidth,t.classList.add(`cant`))}frame(e,t){this.g=e,this.tray(e);for(let t of this.slots){let n=N.find(e=>e.id===t.id),r=n?null:P.find(e=>e.id===t.id),i=n?(e.s.charge[t.id]??0)/n.cap:1-(e.s.cool[t.id]??0)/r.cool,a=n3(i),o=n?i>.06:i>=1;a!==t.last&&(t.b.style.setProperty(`--p`,String(a)),t.last=a),o!==t.ready&&(t.b.classList.toggle(`empty`,!o),o&&r&&(t.b.classList.remove(`pop`),t.b.offsetWidth,t.b.classList.add(`pop`)),t.ready=o)}this.tagT>0&&(this.tagT-=t)<=0&&t3(`#tag`).classList.remove(`on`)}slow(e){let t=e.s,n=e.nextUnlock(),r=(e,t)=>{let n=t3(e);n.textContent!==t&&(n.textContent=t)};r(`#era`,te[t.era].name),r(`#day`,`Day ${e.day}`),r(`.faith b`,String(Math.floor(t.faith))),r(`.awe b`,String(Math.floor(t.awe))),t3(`.faith i`).style.width=`${n?n3((t.faith-n.from)/(n.at-n.from)):100}%`,r(`#next`,n?`${n.name} at ${n.at} faith`:t.era<5?`The next age brings more`:`Every gift is yours`),t3(`.awe i`).style.width=`${n3(t.awe/F.max)}%`,t3(`.awe u`).style.left=`${F.avatar}%`;let i=e=>t.people.length?t.people.reduce((t,n)=>t+e(n),0)/t.people.length:0,a=[[`water`,`Water`,i(e=>e.water)],[`food`,`Food`,i(e=>e.food)],[`cold`,`Warmth`,i(e=>e.warm)],[`hurt`,`Health`,i(e=>e.hp)],[`mood`,`Mood`,e.mood]],o=`${t.people.length}/${e.room}/${a.map(e=>n3(e[2])>>2).join()}`;if(o!==this.needText){this.needText=o;let n=t.people.length>=e.room;t3(`#needs`).innerHTML=`<span class="who${n?` low`:``}" title="People, and how many have a place to sleep">${v4.people}<b>${t.people.length}</b>/${e.room}</span>`+a.map(([e,t,n])=>`<span class="need${n<.35?` low`:``}" title="${t} ${n3(n)}%" aria-label="${t} ${n3(n)}%">${v4[e]}<i style="--v:${n3(n)}%"></i></span>`).join(``)}let s=t.won?[{label:`Reactions seen`,have:t.found.length,need:Object.keys(c).length,done:t.found.length>=Object.keys(c).length,mat:0}]:e.goals(),l=e.canAdvance(),u=s.map(e=>`${e.label}${e.have}`).join()+l;if(u!==this.goalText){this.goalText=u,r(`#goals header b`,t.era<5?`To reach the ${te[t.era+1].name}`:t.won?`Now just play`:`One last thing`),t3(`#goals ul`).innerHTML=s.map(e=>`<li class="${e.done?`done`:``}">${e.done?`<span class="tick">${v4.check}</span>`:e.mat?`<span class="pic">${C4(e.mat)}</span>`:`<span class="dot"></span>`}<span>${e3(e.label)}</span>${e.need>1?`<b>${e.have}/${e.need}</b>`:``}</li>`).join(``);let e=t3(`#advance`);e.hidden=!l,l&&(e.innerHTML=`Begin the ${te[t.era+1].name}`)}let d=t3(`#dial`);d.style.setProperty(`--t`,`${e.phase*360}deg`),d.classList.toggle(`night`,e.night),r(`#dial b`,e.night?`Night`:e.dusk?`Dusk`:`Day`);let f=t3(`#bodybar`),p=!!t.avatar||t.possessed>=0;f.hidden=!p,t3(`#smash`).hidden=!t.avatar,t3(`#stick`).hidden=!p||!this.touch,this.root.classList.toggle(`inside`,p);for(let[e,n]of[[`possess`,F.possess],[`avatar`,F.avatar]])t3(`[data-tool="${e}"]`).classList.toggle(`empty`,t.awe<n||p);let m=P.find(e=>e.id===this.toolId&&(t.cool[e.id]??0)>1.5)??N.find(e=>e.id===this.toolId&&(t.charge[e.id]??0)<e.cap*.12),h=m?`<button data-hasten="${m.id}" ${t.awe<F.hasten?`disabled`:``}>Refill ${m.name} now <small>${v4.awe}${F.hasten}</small></button>`:``,g=t3(`#under`);(g.innerHTML.length!==h.length||!h!=!g.innerHTML||m&&!g.querySelector(`[data-hasten="${m.id}"]`))&&(g.innerHTML=h),this.page===`stores`&&this.drawStores()}tip(e){let t=e&&on.tips?e.id:``;if(t!==this.tipId){this.tipId=t;let n=t3(`#tip`);n.classList.remove(`on`),t&&e&&(n.innerHTML=`<span>${e.text}</span>`,n.offsetWidth,n.classList.add(`on`));for(let e of this.root.querySelectorAll(`.tool.hint`))e.classList.remove(`hint`);t&&e?.tool&&this.root.querySelector(`[data-tool="${e.tool}"]`)?.classList.add(`hint`),t3(`#advance`).classList.toggle(`hint`,t===`advance`)}}speed(e){for(let t of t3(`#speeds`).children)t.classList.toggle(`on`,Number(t.dataset.speed)===e);document.documentElement.classList.toggle(`paused`,e===0)}signs(e){let t=t3(`#bubbles`);for(;this.bubbles.length<e.length;){let e=document.createElement(`div`);e.className=`bubble`,t.append(e),this.bubbles.push(e)}this.bubbles.forEach((t,n)=>{let r=e[n];r?(t.style.display!==``&&(t.style.display=``),t.dataset.k!==r.k&&(t.dataset.k=r.k,t.innerHTML=v4[r.k===`hurt`?`hurt`:r.k]),t.style.transform=`translate(${r.x.toFixed(1)}px, ${r.y.toFixed(1)}px) translate(-50%, -100%)`):t.style.display!==`none`&&(t.style.display=`none`)})}label(e,t,n){let r=document.getElementById(`label`);r||(r=document.createElement(`div`),r.id=`label`,this.root.prepend(r)),e?(r.innerHTML!==e&&(r.innerHTML=e),r.className=`on`,r.style.transform=`translate(${Math.min(t+26,innerWidth-250)}px, ${Math.max(8,n-14)}px)`):r.className&&(r.className=``)}describe(t,r,i){let a=t.pickAt(r,i,1.6),s=(i|0)*256+(r|0),c=t.chem,l=c.mat[s];if(a?.kind===`person`){let e=t.person(a.id),n=e.hp<.45?`hurt`:e.water<.35?`thirsty`:e.food<.3?`hungry`:e.warm<.35?`cold`:e.mood<.35?`miserable`:e.mood>.75?`happy`:`doing fine`;return`<b>${e3(e.name)}</b> ${e.age<.95?`a child, `:``}${n}`}if(a?.kind===`wolf`)return`<b>Wolf</b> hungry`;if(l&&l!==e.TREE){let e=o[l],t=c.temp[s];return`<b>${e.name}</b> ${e.formula}${t>60||t<0?` <i>${Math.round(t/10)*10}°</i>`:``}`}if((c.gas[s]?c.gasN[s]:0)>.3)return`<b>${n[c.gas[s]]??``}</b>`;if(a?.kind===`boulder`)return`<b>Boulder</b>`;let u=t.s.houses.find(e=>Math.hypot(e.x-r,e.y-i)<4);return u?u.tier<0||u.want>u.tier?`<b>${ae[u.want].name}</b> needs ${Object.entries(ae[u.want].cost).map(([e,t])=>[o[Number(e)].name.toLowerCase(),t-(u.got[Number(e)]??0)]).filter(e=>e[1]>0).map(e=>`${Math.ceil(e[1])} ${e[0]}`).join(`, `)||`a builder`}`:`<b>${ae[u.tier].name}</b> sleeps ${ae[u.tier].room}`:``}note(e,t=``,n=4.5){let r=document.createElement(`div`);r.className=`note ${t}`,r.innerHTML=e;let i=t3(`#feed`);for(i.append(r);i.children.length>4;)i.firstElementChild.remove();setTimeout(()=>{r.classList.add(`gone`),setTimeout(()=>r.remove(),400)},n*1e3)}event(e,t){if(t.k===`found`){let e=c[t.id];this.note(`<small>Discovered <em>+${Math.round(t.faith)} faith</em></small><b>${e.name}</b><code>${e.eq}</code><p>${e.text}</p>`,`found`,9);let n=t3(`#new`);n.hidden=!1,n.textContent=String((Number(n.textContent)||0)+1)}else if(t.k===`gift`){let e=N.find(e=>e.id===t.id);this.note(`<span class="pic">${C4(e.mat)}</span><small>New gift</small><b>${e.name}</b><p>${e.about}</p>`,`gift`,7)}else if(t.k===`power`){let e=P.find(e=>e.id===t.id);this.note(`<span class="pic">${v4[e.id]}</span><small>New power</small><b>${e.name}</b><p>${e.about}</p>`,`gift`,7)}else t.k===`death`?this.note(`<b>${e3(t.name)} died</b><p>${e3(t.why)}</p>`,`bad`,6):t.k===`birth`?this.note(`<b>${e3(t.name)} was born</b>`,`good`,3.5):t.k===`strangers`?this.note(`<b>${t.n} strangers</b><p>They saw the light and came ashore.</p>`,`good`,5):t.k===`howl`?this.note(`<b>Wolves are coming</b><p>They hate fire and loud noises.</p>`,`bad`,6):t.k===`built`?this.note(`<b>${e3(t.name)} finished</b>`,`good`,3):t.k===`wrecked`?this.note(`<b>A house is gone</b>`,`bad`,4):t.k===`refuse`?this.note(`<b>${e3(t.why)}</b>`,`bad small`,2):t.k===`hearth`&&!t.lit?this.note(`<b>The fire went out</b>`,`bad`,4):t.k===`gate`?this.note(`<b>The old gate is open</b><p>There is a hill behind it, high enough for everyone to see.</p>`,`good`,7):t.k===`era`?this.banner(te[t.era].name,te[t.era].opening):t.k===`won`&&this.ending(e)}show(e){document.documentElement.classList.toggle(`show`,e)}banner(e,t){let n=t3(`#banner`);n.innerHTML=`<h1>${e}</h1><p>${t}</p>`,n.classList.remove(`on`),n.offsetWidth,n.classList.add(`on`)}get busy(){return this.page!==null||t3(`#title`).classList.contains(`on`)}open(e){this.page=e;let t=t3(`#page`);t.hidden=!e,t.className=e??``;for(let t of this.root.querySelectorAll(`[data-page]`))t.classList.toggle(`on`,t.dataset.page===e);if(e===`book`){this.drawBook();let e=t3(`#new`);e.hidden=!0,e.textContent=``}else e===`stores`?(t.innerHTML=this.sheet(`What they have`,`<div class="body"></div>`),this.storeText=``,this.drawStores()):e===`settings`&&this.drawSettings()}sheet(e,t){return`<div class="sheet card" role="dialog" aria-label="${e}"><header><h2>${e}</h2><button data-act="close" aria-label="Close">${v4.close}</button></header>${t}</div>`}drawBook(){let e=this.g.s,t=Object.entries(c),n=e.found.filter(e=>c[e]),r=n.map(e=>{let t=c[e],n=re.find(t=>t.rx===e);return`<article><h3>${t.name}</h3><code>${t.eq}</code><p>${t.text}</p>${n?`<div class="kiln">At the kiln: ${Object.entries(n.needs).map(([e,t])=>`<span class="pic">${C4(Number(e))}</span>${t}`).join(` `)} <span class="arrow">→</span> <span class="pic">${C4(n.out)}</span>${n.n}</div>`:``}</article>`}).join(``),i=t.filter(([t])=>!e.found.includes(t)).map(([,e])=>`<article class="hidden"><h3>${v4.lock} Not seen yet</h3><p>${e.hint}</p></article>`).join(``);t3(`#page`).innerHTML=this.sheet(`Book of Reactions <small>${n.length} of ${t.length}</small>`,`<div class="body pages">${r}${i}</div>`)}storeText=``;drawStores(){let t=this.g,n=new Map;for(let e of te[t.s.era].goals)e.k===`store`&&n.set(e.mat,e.n);for(let e of t.s.houses)if(e.tier<0||e.want>e.tier)for(let[t,r]of Object.entries(ae[e.want].cost))(e.got[Number(t)]??0)<r&&!n.has(Number(t))&&n.set(Number(t),r);let r=Object.entries(t.s.stores).map(([e,t])=>[Number(e),Math.floor(t)]).filter(([e,t])=>t>0||n.has(e)),i=new Set(r.map(e=>e[0]));for(let e of n.keys())i.has(e)||r.push([e,0]);r.sort((e,t)=>Number(n.has(t[0]))-Number(n.has(e[0]))||t[1]-e[1]);let a=t.recipeFor(),s=a?re.find(e=>e.rx===a):null,c=`<p class="kilnline">${t.s.kiln.built?s?`Making ${o[s.out].name.toLowerCase()} next`:`The kiln has nothing to make`:t.s.era?`No kiln yet. They need clay and wood for one.`:`They can only gather for now`}</p><div class="crates">${r.map(([t,r])=>`<div class="${n.has(t)?`want`:``}"><span class="pic">${C4(t)}</span><b>${r}</b><span>${t===e.FOOD?`Food`:o[t].name}</span></div>`).join(``)||`<p>Nothing at all.</p>`}</div>`;c!==this.storeText&&(this.storeText=c,t3(`#page .body`).innerHTML=c)}drawSettings(){let e=on,t=(e,t,n)=>`<label><span>${t}</span><input type="range" min="0" max="1" step="0.05" value="${n}" data-set="${e}"></label>`,n=(e,t,n)=>`<label><span>${t}</span><input type="checkbox" ${n?`checked`:``} data-set="${e}"></label>`;t3(`#page`).innerHTML=this.sheet(`Settings`,`<div class="body form">${t(`sound`,`Sounds`,e.sound)}${t(`music`,`Music`,e.music)}${t(`shake`,`Camera shake`,e.shake)}${t(`flash`,`Bright flashes`,e.flash)}
      <label><span>Picture</span><select data-set="quality">${[[`auto`,`Automatic`],[`2`,`Best looking`],[`1`,`Balanced`],[`0`,`Fastest`]].map(([t,n])=>`<option value="${t}" ${String(e.quality)===t?`selected`:``}>${n}</option>`).join(``)}</select></label>${n(`tips`,`Show tips`,e.tips)}${n(`big`,`Bigger text`,e.big)}
      <h3>Your world</h3><p>It saves by itself in this browser. Keep a copy as a file if you want to be safe.</p><div class="buttons"><button data-act="export">Save to a file</button><button data-act="import">Load a file</button><button data-act="restart" class="danger">Start over</button></div><p id="said" role="status"></p>
      <h3>Controls</h3><ul class="keys"><li><b>Left mouse</b> use the hand, gift or power</li><li><b>Right mouse, drag</b> move the view</li><li><b>Wheel</b> zoom</li><li><b>W A S D</b> move the view, or walk when you have a body</li><li><b>Q E</b> turn the view</li><li><b>Right click</b> back to the plain hand</li><li><b>Touch</b> one finger acts, two fingers move, pinch and turn</li></ul></div>`),t3(`#page`).oninput=e=>{let t=e.target,n=t.dataset.set;n&&(on[n]=t.type===`checkbox`?t.checked:n===`quality`&&t.value===`auto`?`auto`:Number(t.value),sn(),document.documentElement.classList.toggle(`big`,on.big),this.h.changed())}}act(e,t){let n=e=>{let t=document.getElementById(`said`);t&&(t.textContent=e)};if(this.h.click(),e===`close`)this.open(null);else if(e===`begin`)this.title(!1),this.h.begin(!1);else if(e===`fresh`)t.dataset.sure?(this.title(!1),this.h.begin(!0)):(t.dataset.sure=`1`,t.textContent=`Your old world will be lost. Sure?`);else if(e===`export`){let e=URL.createObjectURL(new Blob([this.h.exportSave()],{type:`application/json`})),t=document.createElement(`a`);t.href=e,t.download=`handmade-world-day-${this.g.day}.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(e),5e3),n(`Saved to your downloads.`)}else if(e===`import`){let e=document.createElement(`input`);e.type=`file`,e.accept=`.json,application/json`,e.onchange=async()=>{let t=await e.files?.[0]?.text();if(t){let e=this.h.importSave(t);e?n(e):this.open(null)}},e.click()}else e===`restart`?t.dataset.sure?(this.open(null),this.h.restart()):(t.dataset.sure=`1`,t.textContent=`Lose this world? Press again`):e===`stay`&&(t3(`#title`).classList.remove(`on`),t3(`#title`).innerHTML=``)}title(e,t=null){let n=t3(`#title`);n.classList.toggle(`on`,e),document.documentElement.classList.toggle(`titled`,e),n.innerHTML=e?`<div><h1>Handmade World</h1><p>You are the hand. They will do the rest.</p><button data-act="begin" class="go">${t?`Continue <small>${t}</small>`:`Begin`}</button>${t?`<button data-act="fresh">Start a new world</button>`:``}</div>`:``}ending(e){let t=e.s,n=t3(`#title`);setTimeout(()=>{n.classList.add(`on`),n.innerHTML=`<div class="end"><h1>They made that for you</h1><p>From six people and a pile of sticks to this, in ${e.day} days.</p><dl><div><dt>People</dt><dd>${t.people.length}</dd></div><div><dt>Born</dt><dd>${t.births}</dd></div><div><dt>Lost</dt><dd>${t.deaths}</dd></div><div><dt>Faith</dt><dd>${Math.floor(t.faith)}</dd></div><div><dt>Reactions seen</dt><dd>${t.found.length} of ${Object.keys(c).length}</dd></div></dl><button data-act="stay" class="go">Stay with them</button></div>`},1500)}},i3=[0xf0c49a,0xd9a06e,0xb97a4c,9263672,7226153,0xe6b184],a3=[2891812,5058594,8014374,0xb5762f,9407110,0x9c3f22],o3=72,s3={body:[0,.3,0],head:[0,.62,0],hair:[0,.62,0],armL:[.17,.55,0],armR:[-.17,.55,0],legL:[.08,.3,0],legR:[-.08,.3,0],gear:[0,.62,0],tool:[-.17,.55,0]},c3=0xffffff;function l3(e){let t=te[e].accent,n=new J().add(Y(.12,.19,8),c3,0,.13,0,1,.34,.86).add(new vp(1,.2,5,10),t,0,.07,0,.155,.135,.12,Math.PI/2);e===0&&n.add(X(0),0xc9a679,.08,.27,0,.11,.06,.13),e>=2&&n.add(Y(.15,.13,8),t,0,.28,0,1,.05,.86),e>=4&&n.box(5916214,0,.13,.13,.17,.27,.03);let r=new J;e===0?r.add(new vp(1,.13,4,10),0xb54f35,0,.13,0,.165,.165,.16,Math.PI/2):e===1?r.add(new vp(1,.2,4,10),t,0,.17,0,.16,.16,.18,Math.PI/2):e===2?r.add(n4(8),0xe6c77e,0,.29,0,.25,.13,.25):e===3?r.add(X(1),0x9a2f4e,0,.21,.01,.185,.13,.185).add(new vp(1,.16,4,10),t,0,.19,0,.175,.175,.2,Math.PI/2):e===4?r.add(Y(.12,.19,8),7042690,0,.27,0,1,.13,1).add(Y(.21,.21,10),5858158,0,.21,0,1,.03,1):r.add(Y(.13,.13,10),3089728,0,.32,0,1,.2,1).add(Y(.22,.22,10),3089728,0,.22,0,1,.03,1).add(Y(.135,.135,10),t,0,.25,0,1,.04,1);let i=[0x9aa0a8,0x9aa0a8,0xd9774a,0xcf9a3a,0x9fa9b4,0xc3d0dd][e];return{body:n.build(),head:new J().add(X(1),c3,0,.12,0,.155,.15,.15).add(X(0),2759708,.055,.125,.137,.018,.026,.014).add(X(0),2759708,-.055,.125,.137,.018,.026,.014).add(X(0),0xe8a487,0,.09,.15,.022,.018,.02).build(),hair:new J().add(X(1),c3,0,.17,-.025,.168,.125,.16).add(X(0),c3,.09,.09,-.09,.07,.11,.07).add(X(0),c3,-.09,.09,-.09,.07,.11,.07).build(),armL:new J().add(Y(.045,.04,6),c3,0,-.12,0,1,.24,1).add(X(0),c3,0,-.25,0,.05).build(),armR:new J().add(Y(.045,.04,6),c3,0,-.12,0,1,.24,1).add(X(0),c3,0,-.25,0,.05).build(),legL:new J().add(Y(.055,.05,6),c3,0,-.13,0,1,.26,1).add(X(0),7031349,0,-.27,.02,.058,.04,.08).build(),legR:new J().add(Y(.055,.05,6),c3,0,-.13,0,1,.26,1).add(X(0),7031349,0,-.27,.02,.058,.04,.08).build(),gear:r.build(),tool:new J().add(Y(.018,.018,5),8016432,0,-.25,.14,1,.42,1,Math.PI/2).box(i,0,-.25,.32,.03,.16,.09,0,0,.02).build()}}var u3=class{group=new _c;mesh={};era=-1;mat=r4();wolves=[];wolfGeo={body:f3(),leg:new J().add(Y(.035,.025,5),4145741,0,-.12,0,1,.26,1).build(),tail:new J().add(X(0),9212581,0,0,-.16,.055,.055,.2).build()};avatar=new m3;m=new ms;root=new ms;q=new yo;e=new ws;c=new W;one=new H(1,1,1);zero=new ms().makeScale(0,0,0);constructor(){for(let e of Object.keys(s3)){let t=new Ef(new up,this.mat,o3);t.frustumCulled=!1,t.castShadow=!0,t.receiveShadow=!0,t.instanceColor=new vf(new Float32Array(216).fill(1),3),this.mesh[e]=t,this.group.add(t)}this.group.add(this.avatar.group)}dressFor(e){if(e===this.era)return;this.era=e;let t=l3(e);for(let e of Object.keys(t))this.mesh[e].geometry.dispose(),this.mesh[e].geometry=t[e]}update(e,t,n,r,i,a){let o=e.s,s=o.people,c=this.c;this.dressFor(o.era);let l=0;for(let r of s){if(l>=o3)break;r.indoors||this.person(e,r,l++,t,n,i,c,a)}for(let e of Object.keys(s3)){let t=this.mesh[e];t.count=l,t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0}this.pack(e,t,n),this.avatar.update(e,t,n,r)}set(e,t,n,r,i,a,o=0,s=0,c=!1){let l=this.mesh[e];if(c){l.setMatrixAt(t,this.zero);return}let u=s3[e];this.e.set(n,r,i),this.q.setFromEuler(this.e),this.m.compose(new H(u[0],u[1]+o,u[2]+s),this.q,this.one).premultiply(this.root),l.setMatrixAt(t,this.m),a!==null&&l.setColorAt(t,typeof a==`number`?d3.setHex(a):a)}person(e,t,n,r,i,a,o,s){let c=t.px+(t.x-t.px)*r,l=t.py+(t.y-t.py)*r,u=t.pz+(t.z-t.pz)*r,d=Math.max(-.12,e.chem.heightAt(c,l))+u*_2,f=o4(t.look),p=o4(t.look+1),m=i*(.95+f*.1)+f*9,h=(.55+.45*t.age)*(.95+p*.13)*1.08,g=t.act,_=g===`walk`||g===`run`,v=0,y=0,b=.1,x=-.1,S=.14,C=-.14,w=0,T=0,E=0,D=0,O=0,k=!1,A=t.pace*1.05;if(_){let e=Math.sin(A)*.85;w=e,T=-e,b=-e*.8,x=e*.8,v=Math.abs(Math.cos(A))*.045,y=g===`run`?.3:.1,g===`run`&&(x=b=-2.6),t.load&&(x=b=-1.25)}else if(g===`chop`||g===`hammer`){let e=m*(g===`chop`?1.8:2)%1,t=e<.6?e/.6:1-(e-.6)/.4;x=-.3-t*2.3,b=x*.75,y=.12+(1-t)*.25,k=!0}else if(g===`pick`)y=.75+Math.sin(m*9)*.08,b=-.9+Math.sin(m*9)*.4,x=-.9-Math.sin(m*9)*.4;else if(g===`craft`)b=-1.2+Math.sin(m*8)*.3,x=-1.2-Math.sin(m*8)*.3,y=.25;else if(g===`pray`){let e=m*.55%1,n=Math.sin(e*Math.PI);t.id%3?(x=b=-2.7*n-.2,v=Math.max(0,Math.sin(m*6))*.12,D=Math.sin(m*3)*.1):(y=.2+n*.9,x=b=-1.4-n,O=-.12,T=w=-1.3)}else g===`cheer`?(v=Math.abs(Math.sin(m*9))*.2,b=-2.8+Math.sin(m*14)*.3,x=-2.8-Math.sin(m*14)*.3):g===`gape`?(E=-.35,x=b=-.7,S=.5,C=-.5,y=-.08):g===`drink`||g===`eat`?(y=g===`drink`?.7:.1,x=-1.9+Math.sin(m*5)*.2,E=-.2):g===`warm`?(x=b=-1.3,y=.15,v=Math.sin(m*2)*.01):g===`held`||g===`fall`?(b=-2.5+Math.sin(m*17)*.6,x=-2.5-Math.sin(m*17)*.6,w=Math.sin(m*15)*.8,T=-w,D=g===`fall`?m*6:Math.sin(m*5)*.25):(v=Math.sin(m*2.2)*.008,E=Math.sin(m*.7)*.1);let j=g===`sleep`;this.e.set(j?-Math.PI/2:0,Math.PI/2-t.dir,0,`YXZ`),this.q.setFromEuler(this.e),this.root.compose(new H(K(c),d+(j?.13:v+O),q(l)),this.q,new H(h,h,h)),D&&this.root.multiply(new ms().makeRotationZ(D));let M=t.hot>0&&Math.sin(i*40)>0,N=t.id===s;o.setHex(te[e.s.era].cloth).offsetHSL((f-.5)*.09,(p-.5)*.2,(o4(t.look+2)-.5)*.16),M&&o.setRGB(1.6,.3,.2),N&&o.setRGB(2.4,1.9,.9);let P=N?0xffe9b0:i3[Math.floor(f*i3.length)],F=a3[Math.floor(p*a3.length)];this.set(`body`,n,y,0,0,o);let ee=-(1-Math.cos(y))*.32,ne=Math.sin(y)*.32;if(this.set(`head`,n,y*.45+E,0,0,P,ee,ne),this.set(`hair`,n,y*.45+E,0,0,F,ee,ne),this.set(`gear`,n,y*.45+E,0,0,null,ee,ne,t.age<.95||j),this.set(`armL`,n,b+y,0,S,P,ee*.8,ne*.8),this.set(`armR`,n,x+y,0,C,P,ee*.8,ne*.8),this.set(`tool`,n,x+y,0,C,null,ee*.8,ne*.8,!k),this.set(`legL`,n,w,0,0,P),this.set(`legR`,n,T,0,0,P),t.load&&t.load.n>0){let e=Math.cos(t.dir)*.27,n=Math.sin(t.dir)*.27,r=Math.min(6,Math.ceil(t.load.n/2));for(let i=0;i<r;i++)a.push(t.load.mat,K(c)+e+(o4(i+t.id)-.5)*.12,d+.42*h+v+Math.floor(i/2)*.09,q(l)+n+(o4(i*3+t.id)-.5)*.12,-t.dir+1.57+i,0,.62,.5)}}pack(e,t,n){let r=e.s.wolves;for(;this.wolves.length<r.length;){let e=new _c;e.add(new Ed(this.wolfGeo.body,this.mat));for(let[t,n]of[[.1,.22],[-.1,.22],[.1,-.2],[-.1,-.2]]){let r=new Ed(this.wolfGeo.leg,this.mat);r.position.set(t,.26,n),e.add(r)}let t=new Ed(this.wolfGeo.tail,this.mat);t.position.set(0,.42,-.3),e.add(t),e.traverse(e=>{e.castShadow=!0}),this.wolves.push(e),this.group.add(e)}this.wolves.forEach((i,a)=>{let o=r[a];if(i.visible=!!o,!o)return;let s=o.px+(o.x-o.px)*t,c=o.py+(o.y-o.py)*t,l=o.pz+(o.z-o.pz)*t;i.position.set(K(s),Math.max(-.1,e.chem.heightAt(s,c))+l*_2,q(c)),i.rotation.set(o.held?.4:0,Math.PI/2-o.dir,0),i.scale.setScalar(1.35);let u=o.held||o.z>0?n*16:o.pace*.75;for(let e=0;e<4;e++)i.children[1+e].rotation.x=Math.sin(u+(e===0||e===3?0:Math.PI))*.8;i.children[0].position.y=Math.abs(Math.sin(u))*.03,i.children[5].rotation.x=.5+Math.sin(n*5)*.2})}},d3=new W;function f3(){return new J().add(X(1),6975362,0,.38,0,.14,.14,.32).add(X(1),0xa7adbd,0,.45,-.02,.08,.1,.3).add(X(1),9212581,0,.44,.17,.16,.16,.16).add(X(1),8094101,0,.52,.36,.12,.11,.13).add(X(0),0xb4bac8,0,.48,.5,.06,.05,.1).add(X(0),2302763,0,.5,.6,.025,.022,.022).add(n4(4),5988466,.075,.645,.31,.05,.1,.03,-.1,0,-.2).add(n4(4),5988466,-.075,.645,.31,.05,.1,.03,-.1,0,.2).add(X(0),0xffd24a,.055,.575,.45,.026,.022,.022,0,0,0,2.6).add(X(0),0xffd24a,-.055,.575,.45,.026,.022,.022,0,0,0,2.6).build()}var p3=[[9145748,7311181,0xffe6a0],[0xb4663f,0xe0b27a,0xffb35a],[4168835,0xd9774a,0x9affd4],[0xcf9a3a,8010326,0xffe08a],[5858158,0x9aa8b5,0xff8a3c],[2892624,0xd8b45a,0xbfe3ff]],m3=class{group=new _c;limbs=[];era=-1;mat=r4();grown=0;build(e){this.era=e,this.group.clear(),this.limbs=[];let[t,n,r]=p3[e],i=e<2?.22:.08,a=(e,t,n,r)=>{let i=new _c,a=new Ed(e.build(),this.mat);return a.castShadow=!0,i.add(a),i.position.set(t,n,r),this.group.add(i),this.limbs.push(i),i},o=new J().add(X(1),t,0,.95,0,.85,.8,.62,0,0,0,0,i).add(X(1),t,0,.25,0,.55,.45,.45,0,0,0,0,i).add(X(1),n,.72,1.35,0,.42,.36,.42,0,0,0,0,i).add(X(1),n,-.72,1.35,0,.42,.36,.42,0,0,0,0,i).add(new hp(1,0),r,0,1,.55,.16,.22,.12,0,0,0,3);for(let e=0;e<5;e++)o.box(r,.3*Math.sin(e*2.4),.5+e*.2,.52,.03,.22,.05,e,2);a(o,0,1.25,0);let s=new J().add(X(1),t,0,.32,.05,.42,.4,.4,0,0,0,0,i).box(n,0,.5,.33,.62,.13,.2,0,0,.05).add(X(0),r,.15,.36,.41,.07,.05,.05,0,0,0,4).add(X(0),r,-.15,.36,.41,.07,.05,.05,0,0,0,4);if(e===0)s.add(n4(4),n,.1,.78,0,.12,.3,.12,0,0,-.2).add(n4(4),n,-.12,.74,0,.1,.25,.1,0,0,.3);else for(let t=0;t<3+e;t++){let i=t/(2+e)*Math.PI;s.add(n4(4),t%2?r:n,Math.cos(i)*.36,.45+Math.sin(i)*.34,-.05,.06,.32,.06,0,0,i-Math.PI/2,t%2?1.5:0)}a(s,0,2.75,0);for(let e of[1,-1])a(new J().add(X(1),t,0,-.35,0,.24,.5,.26,0,0,0,0,i).add(X(1),n,0,-1,.05,.27,.42,.29,0,0,0,0,i).add(X(1),t,0,-1.45,.08,.31,.29,.33,0,0,0,0,i),.98*e,2.55,0);for(let e of[1,-1])a(new J().add(X(1),t,0,-.35,0,.29,.45,.31,0,0,0,0,i).add(X(1),n,0,-.85,0,.27,.36,.3,0,0,0,0,i).box(t,0,-1.12,.1,.5,.22,.72,0,0,.08),.36*e,1.22,0)}update(e,t,n,r){let i=e.s.avatar;if(this.grown+=(+!!i-this.grown)*(1-Math.exp(-r*7)),this.group.visible=this.grown>.02,!this.group.visible)return;if(i){this.era!==i.era&&this.build(i.era);let n=i.px+(i.x-i.px)*t,a=i.py+(i.y-i.py)*t;this.group.position.set(K(n),Math.max(-.35,e.chem.heightAt(n,a)),q(a));let o=Math.PI/2-i.dir-this.group.rotation.y;o=Math.atan2(Math.sin(o),Math.cos(o)),this.group.rotation.y+=o*(1-Math.exp(-r*10))}this.group.scale.set(this.grown,this.grown*(1+(1-this.grown)*.6),this.grown);let[a,o,s,c,l,u]=this.limbs,d=(i?.pace??0)*.34,f=i&&Math.hypot(e.steer.x,e.steer.y)>.1?1:0,p=Math.sin(d)*.6*f,m=i&&i.swing>0?Math.sin((1-i.swing/.5)*Math.PI):0;l.rotation.x=p,u.rotation.x=-p,s.rotation.x=-p*.8-m*2.6,c.rotation.x=p*.8-m*2.6,s.rotation.z=.12,c.rotation.z=-.12,a.rotation.set(.06+m*.4,Math.sin(d)*.1*f,0),a.position.y=1.25+Math.abs(Math.cos(d))*.08*f+Math.sin(n*1.6)*.02,o.rotation.set(Math.sin(n*.9)*.06+m*.3,Math.sin(n*.5)*.15,0)}},h3=e=>[e>>16&255,e>>8&255,e&255],g3={[r.SEA]:h3(0xc9b98a),[r.SAND]:h3(0xecd29a),[r.GRASS]:h3(7777612),[r.DIRT]:h3(9660479),[r.ROCK]:h3(9274516),[r.BURNT]:h3(4338991),[r.PAVED]:h3(0xb9a78c),[r.BASIN]:h3(0x9b9486)},_3={[i.NONE]:[1,.3,.05],[i.SODIUM]:[1,.62,.02],[i.COPPER]:[.04,.9,.22],[i.POTASSIUM]:[.5,.13,1],[i.SULFUR]:[.08,.16,1],[i.WHITE]:[1,1,1]},v3={[e.WATER]:h3(3120854),[e.BRINE]:h3(5752004),[e.OIL]:h3(0xa8741a),[e.ACID]:h3(0xb9ea2c),[e.LYE]:h3(0xc3a6ee),[e.LAVA]:h3(0xff5a14)},y3=class{group=new _c;chem;land=new Uint8Array(262144);pool=new Uint8Array(262144);shape=new Float32Array(262144);landTex;poolTex;shapeTex;seenLand=-1;sweep=0;grass;tufts=[];tuftAt=0;lightA=new Float32Array(12288);lightB=new Float32Array(12288);flicker=0;constructor(e){this.chem=e;let t=(e,t)=>{let n=new mf(e,256,256,gr);return n.magFilter=n.minFilter=Tn,t&&(n.colorSpace=ha),n};this.landTex=t(this.land,!0),this.poolTex=t(this.pool,!0),this.shapeTex=new mf(this.shape,256,256,gr,sr),this.shapeTex.magFilter=this.shapeTex.minFilter=Sn,this.reshape();for(let e=0;e<256;e++)this.paint(e);let n={uLand:{value:this.landTex},uPool:{value:this.poolTex},uShape:{value:this.shapeTex}},r=new gp(256*_2,256*_2,255,255);r.rotateX(-Math.PI/2);let i=E2(new nm({roughness:.95,metalness:0}),{uniforms:n,head:`uniform sampler2D uShape; varying vec2 vCell;`,normal:`vec2 cell_ = floor(uv * 255.0 + 0.5); cell_.y = 255.0 - cell_.y; vec4 shape_ = texelFetch(uShape, ivec2(cell_), 0); objectNormal = shape_.yzw;`,vert:`transformed.y = shape_.x; vCell = cell_ + 0.5;`,fragHead:`uniform sampler2D uLand; uniform sampler2D uPool; varying vec2 vCell; vec4 pool_; float deep_;
        float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }`,color:`
        vec2 wob_ = vec2(vn(vCell * 0.9), vn(vCell * 0.9 + 31.7)) - 0.5;
        vec4 land_ = texture2D(uLand, (vCell + wob_ * 1.7) / 256.0);
        float big_ = vn(vCell * 0.11), mid_ = vn(vCell * 0.45 + 9.0), fine_ = vn(vCell * 2.3);
        vec3 c_ = land_.rgb * (0.84 + 0.2 * big_ + 0.1 * mid_ + 0.08 * step(0.55, fine_));
        c_ = mix(c_, c_ * vec3(1.16, 1.06, 0.72), smoothstep(0.55, 0.85, big_) * 0.6);
        c_ *= mix(vec3(1.0), vec3(0.56, 0.6, 0.66), land_.a);
        pool_ = texture2D(uPool, (vCell + wob_ * 0.5) / 256.0);
        deep_ = smoothstep(0.32, 0.46, pool_.a);
        vec3 liquid_ = pool_.rgb / max(pool_.a, 0.01);
        float ripple_ = vn(vCell * 0.8 + vec2(uTime * 0.9, uTime * 0.5)) * vn(vCell * 1.3 - vec2(uTime * 0.6, -uTime * 0.7));
        liquid_ = liquid_ * (0.72 + 0.5 * smoothstep(0.3, 0.9, pool_.a)) + vec3(0.5, 0.6, 0.62) * smoothstep(0.42, 0.62, ripple_) * 0.7;
        liquid_ = mix(liquid_, vec3(0.92, 0.97, 1.0), (1.0 - smoothstep(0.42, 0.56, pool_.a)) * 0.4);
        diffuseColor.rgb = mix(c_, liquid_, deep_);`,glow:`
        float lava_ = deep_ * step(0.55, liquidHot(pool_));
        totalEmissiveRadiance += lava_ * mix(vec3(1.6, 0.22, 0.02), vec3(3.2, 1.5, 0.3), vn(vCell * 0.7 + uTime * 0.25)) * 1.2;`}),a=i.onBeforeCompile;i.onBeforeCompile=(e,t)=>{a(e,t),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`float liquidHot(vec4 p) { vec3 c = p.rgb / max(p.a, 0.01); return c.r - c.g * 1.4 - c.b; }
void main() {`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.12, deep_);`)};let o=new Ed(r,i);o.receiveShadow=!0,o.frustumCulled=!1,this.group.add(o,this.sea()),this.grass=this.makeGrass(),this.group.add(this.grass)}reshape(){let{height:e}=this.chem,t=this.shape;for(let n=0;n<256;n++)for(let r=0;r<256;r++){let i=n*256+r,a=e[i],o=e[i-+(r>0)],s=e[i+ +(r<255)],c=e[i-(n>0?256:0)],l=e[i+(n<255?256:0)],u=(o-s)/(2*_2),d=(c-l)/(2*_2),f=Math.hypot(u,1,d);t[i*4]=a,t[i*4+1]=u/f,t[i*4+2]=1/f,t[i*4+3]=d/f}this.shapeTex.needsUpdate=!0,this.seenLand=this.chem.landVersion}paint(t){let{ground:n,wet:i,mat:a,height:o,temp:s}=this.chem,c=this.land,l=this.pool,u=t%16*16,d=(t/16|0)*16;for(let t=d;t<d+16;t++)for(let d=u;d<u+16;d++){let u=t*256+d,f=u*4,p=n[u],m=a[u],h=g3[p],g=m&&m!==e.FIRE&&!v3[m]?.72:1,_=p===r.GRASS?Math.min(1,Math.max(0,(o[u]-1.35)*.8)):0;c[f]=(h[0]+_*26)*g,c[f+1]=(h[1]-_*6)*g,c[f+2]=(h[2]+_*22)*g,c[f+3]=Math.min(255,i[u]*200);let v=v3[m];v?(l[f]=v[0],l[f+1]=v[1],l[f+2]=v[2],l[f+3]=255):l[f+3]&&(l[f+3]=0,l[f]=l[f+1]=l[f+2]=0),s[u]<-3&&!m&&(c[f]=225,c[f+1]=240,c[f+2]=250)}}sea(){let e=new gp(420,420,1,1);e.rotateX(-Math.PI/2);let t=new Ed(e,E2(new nm({roughness:.22,metalness:0,transparent:!0}),{uniforms:{uShape:{value:this.shapeTex}},fragHead:`uniform sampler2D uShape;
        float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
        float depthAt(vec2 c) { c = clamp(c, vec2(0.5), vec2(254.5)); ivec2 i = ivec2(floor(c)); vec2 f = fract(c);
          return mix(mix(texelFetch(uShape, i, 0).x, texelFetch(uShape, i + ivec2(1, 0), 0).x, f.x), mix(texelFetch(uShape, i + ivec2(0, 1), 0).x, texelFetch(uShape, i + ivec2(1, 1), 0).x, f.x), f.y); }
        float foam_;`,color:`
        vec2 cell_ = vWPos.xz / ${_2.toFixed(2)} + ${v2}.0;
        float depth_ = -depthAt(cell_);
        float edge_ = max(abs(vWPos.x), abs(vWPos.z));
        depth_ = max(depth_, smoothstep(26.0, 33.0, edge_) * 0.95);
        float w1_ = vn(vWPos.xz * 0.55 + vec2(uTime * 0.16, uTime * 0.1)), w2_ = vn(vWPos.xz * 1.5 - vec2(uTime * 0.22, uTime * 0.13));
        vec3 shallow_ = vec3(0.16, 0.62, 0.6), mid_ = vec3(0.03, 0.34, 0.47), far_ = vec3(0.012, 0.1, 0.24);
        vec3 c_ = mix(shallow_, mid_, smoothstep(0.02, 0.42, depth_));
        c_ = mix(c_, far_, smoothstep(0.4, 1.0, depth_ + (w1_ - 0.5) * 0.12));
        c_ += vec3(0.08, 0.16, 0.16) * smoothstep(0.58, 0.8, w1_ * 0.6 + w2_ * 0.5);
        float wave_ = depth_ * 15.0 - uTime * 0.85 + w1_ * 2.6;
        float line_ = smoothstep(0.8, 0.97, sin(wave_)) * smoothstep(0.45, 0.06, depth_) * step(0.36, w2_ + 0.1);
        foam_ = max(line_ * 0.8, smoothstep(0.055, 0.02, depth_ + (w2_ - 0.5) * 0.04));
        diffuseColor.rgb = mix(c_, vec3(0.96, 1.0, 0.98), clamp(foam_, 0.0, 1.0));
        diffuseColor.a = mix(0.72, 1.0, max(smoothstep(0.0, 0.5, depth_), foam_));`,glow:`totalEmissiveRadiance += vec3(1.0, 1.0, 0.92) * smoothstep(0.8, 1.0, vn(vWPos.xz * vec2(5.0, 15.0) + uTime * 0.6) * vn(vWPos.xz * vec2(4.1, 12.0) - uTime * 0.45) * 1.3) * (1.0 - uNight * 0.85) * 0.45;`}));return t.position.y=.02,t.receiveShadow=!0,t.renderOrder=1,t}makeGrass(){let e=[],t=[];for(let n=0;n<3;n++){let r=n*2.1,i=Math.cos(r),a=Math.sin(r),o=.08,s=[-.028*i,0,-.028*a],c=[.028*i,0,.028*a],l=[a*o,.24+n*.05,-i*o];e.push(...s,...c,...l,...c,...s,...l);for(let e=0;e<6;e++)t.push(0,1,0)}let n=new Cu;n.setAttribute(`position`,new lu(e,3)),n.setAttribute(`normal`,new lu(t,3));let i=E2(new rm,{vert:`vec4 root_ = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float bend_ = position.y * position.y * 6.0;
        float gust_ = sin(uTime * 1.7 + root_.x * 0.7 + root_.z * 0.5) + 0.5 * sin(uTime * 3.9 + root_.x * 2.0);
        transformed.xz += (uWind * 0.35 + uWind * gust_ * 0.22) * bend_ * 0.5; vTip = position.y * 3.2;`,head:`varying float vTip;`,fragHead:`varying float vTip;`,color:`diffuseColor.rgb *= 0.74 + 0.34 * vTip;`}),a=7e3,o=new Ef(n,i,a),{ground:s}=this.chem,c=new ms,l=new W;for(let e=0;e<4e4&&this.tufts.length<a;e++){let t=14+o4(e*1.3)*228,n=14+o4(e*2.7+5)*228,i=(n|0)*256+(t|0);if(s[i]!==r.GRASS||Math.sin(t*.13)*Math.sin(n*.11+2)+o4(e)*.9<.35)continue;let a=this.tufts.length;this.tufts.push({i,x:t,y:n,on:!0,s:.7+o4(e*3.1)*.8}),l.setHSL(.245+o4(e*5.5)*.04,.46,.34+o4(e*7.7)*.08),o.setColorAt(a,l)}return o.count=this.tufts.length,this.tufts.forEach((e,t)=>o.setMatrixAt(t,this.tuftMatrix(c,e))),o.receiveShadow=!0,o.frustumCulled=!1,o}tuftMatrix(e,t){let n=t.on?t.s:0;return e.makeRotationY(t.x*7).scale(new H(n,n,n)),e.setPosition(K(t.x),this.chem.heightAt(t.x,t.y)-.01,q(t.y)),e}set detail(e){this.grass.visible=e}tick(){let{chem:e}=this;if(e.landVersion!==this.seenLand){this.reshape();let e=new ms;this.tufts.forEach((t,n)=>this.grass.setMatrixAt(n,this.tuftMatrix(e,t))),this.grass.instanceMatrix.needsUpdate=!0}for(let t=0;t<256;t++)e.awake[t]&&this.paint(t);for(let e=0;e<6;e++)this.sweep=(this.sweep+1)%256,this.paint(this.sweep);this.landTex.needsUpdate=!0,this.poolTex.needsUpdate=!0;let t=!1,n=new ms;for(let i=0;i<160;i++){this.tuftAt=(this.tuftAt+1)%this.tufts.length;let i=this.tufts[this.tuftAt],a=e.ground[i.i]===r.GRASS&&!e.mat[i.i]&&!e.block[i.i];a!==i.on&&(i.on=a,this.grass.setMatrixAt(this.tuftAt,this.tuftMatrix(n,i)),t=!0)}t&&(this.grass.instanceMatrix.needsUpdate=!0),this.lights()}extra=[];lights(){let{chem:t,lightA:n,lightB:r}=this;n.fill(0),this.flicker++;let i=(e,t,r,i,a)=>{let o=((t/4|0)*64+(e/4|0))*3;o<0||o>=n.length||(n[o]+=r,n[o+1]+=i,n[o+2]+=a)};for(let n=0;n<256;n++){if(!t.awake[n])continue;let r=n%16*16,a=(n/16|0)*16;for(let n=a;n<a+16;n++)for(let a=r;a<r+16;a++){let r=n*256+a,o=t.mat[r],s=t.temp[r];if(t.lit[r]||o===e.FIRE){let e=_3[t.tint[r]];i(a,n,e[0]*.5,e[1]*.55+.05,e[2]*.5)}else s>600&&o&&i(a,n,.3,.09,.02)}}let a=.9+.1*Math.sin(this.flicker*.9)+.06*Math.sin(this.flicker*2.3);for(let e of this.extra)i(e.x,e.y,e.r,e.g,e.b);for(let e=0;e<3;e++){let t=e&1?r:n,i=e&1?n:r;for(let e=1;e<63;e++)for(let n=1;n<63;n++){let r=(e*64+n)*3;for(let e=r;e<r+3;e++)i[e]=t[e]*.32+(t[e-3]+t[e+3]+t[e-192]+t[e+192])*.13+(t[e-192-3]+t[e-192+3]+t[e+192-3]+t[e+192+3])*.04}}for(let e=0,t=0;e<x2.length;e+=4,t+=3)for(let n=0;n<3;n++){let i=255*Math.min(1,Math.sqrt(r[t+n]*a/3.4));x2[e+n]=x2[e+n]+(i-x2[e+n])*.35}S2.needsUpdate=!0}},b3={PUFF:0,SPARK:1,RING:2,STAR:3,STREAK:4,ORB:5},x3=3200,S3=()=>{let e=new gh;return e.setAttribute(`position`,new lu([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e},C3=`float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }`,w3=class{group=new _c;bits=[];pos=new Float32Array(x3*4);col=new Float32Array(x3*4);how=new Float32Array(x3*4);geo=S3();flameGeo=S3();fAt;fCol;maxFlames=1500;bolts=[];flash=0;budget=1;constructor(){let e=(e,t,n,r)=>{let i=new vf(n,r);i.setUsage(xa),e.setAttribute(t,i)};e(this.geo,`aPos`,this.pos,4),e(this.geo,`aCol`,this.col,4),e(this.geo,`aHow`,this.how,4);let t={transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendEquation:100},n=new em({...t,uniforms:{uTime:C2.uTime},vertexShader:`attribute vec4 aPos; attribute vec4 aCol; attribute vec4 aHow; varying vec2 vP; varying vec4 vCol; varying vec4 vHow;
        void main() { vP = position.xy; vCol = aCol; vHow = aHow;
          vec4 c = viewMatrix * vec4(aPos.xyz, 1.0);
          vec2 q = position.xy * aPos.w;
          if (aHow.x > 3.5 && aHow.x < 4.5) { q = vec2(position.x * 0.012, position.y * aPos.w); }
          if (aHow.x > 1.5 && aHow.x < 2.5) { gl_Position = projectionMatrix * viewMatrix * vec4(aPos.xyz + vec3(position.x, 0.0, -position.y) * aPos.w, 1.0); return; }
          c.xy += q; c.z += aPos.w * 0.3; gl_Position = projectionMatrix * c; }`,fragmentShader:`varying vec2 vP; varying vec4 vCol; varying vec4 vHow; uniform float uTime; ${C3}
        void main() { float r = length(vP), a = 0.0; vec3 c = vCol.rgb;
          if (vHow.x < 0.5) { float n = vn(vP * 2.2 + vHow.y * 17.0 + uTime * 0.15); a = smoothstep(1.0, 0.25, r + (n - 0.5) * 0.7); c *= 0.75 + 0.45 * smoothstep(-0.6, 0.8, vP.y + (n - 0.5)); }
          else if (vHow.x < 1.5) a = smoothstep(1.0, 0.1, r);
          else if (vHow.x < 2.5) a = smoothstep(0.78, 0.95, r) * smoothstep(1.0, 0.95, r);
          else if (vHow.x < 3.5) { float s = max(0.0, 1.0 - abs(vP.x) * 7.0) * (1.0 - abs(vP.y)) + max(0.0, 1.0 - abs(vP.y) * 7.0) * (1.0 - abs(vP.x)); a = clamp(s + smoothstep(0.4, 0.0, r), 0.0, 1.0); }
          else if (vHow.x < 4.5) a = 1.0 - abs(vP.y);
          else { a = smoothstep(1.0, 0.0, r); a = a * a + smoothstep(0.42, 0.34, r); }
          a *= vCol.a; if (a < 0.004) discard;
          gl_FragColor = vec4(c * a, a * (1.0 - vHow.z)); }`}),r=new Ed(this.geo,n);r.frustumCulled=!1,r.renderOrder=5,this.geo.instanceCount=0,this.fAt=new Float32Array(this.maxFlames*4),this.fCol=new Float32Array(this.maxFlames*4),e(this.flameGeo,`aAt`,this.fAt,4),e(this.flameGeo,`aCol`,this.fCol,4);let i=new em({...t,uniforms:{uTime:C2.uTime,uWind:C2.uWind},vertexShader:`attribute vec4 aAt; attribute vec4 aCol; varying vec2 vP; varying vec4 vCol; varying float vSeed; uniform float uTime; uniform vec2 uWind;
        void main() { vP = position.xy; vCol = aCol; vSeed = aAt.w;
          vec3 right = normalize(vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]));
          vec3 upv = normalize(vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]) * 0.45 + vec3(0.0, 0.8, 0.0));
          float h = position.y * 0.5 + 0.5, s = aCol.a * (0.85 + 0.25 * sin(uTime * 6.0 + aAt.w * 40.0));
          vec3 p = aAt.xyz + right * position.x * s * 0.42 + upv * h * s * 1.25;
          p.xz += uWind * h * h * s * 0.55;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:`varying vec2 vP; varying vec4 vCol; varying float vSeed; uniform float uTime; ${C3}
        void main() { float h = vP.y * 0.5 + 0.5, t = uTime * 2.6 + vSeed * 31.0;
          float n = vn(vec2(vP.x * 1.7 + vSeed * 9.0, h * 2.4 - t)) * 0.65 + vn(vec2(vP.x * 3.6, h * 4.6 - t * 1.7)) * 0.35;
          float w = (1.0 - h) * (0.35 + 0.65 * smoothstep(0.0, 0.18, h)) * 1.15;
          float f = w - abs(vP.x + (n - 0.5) * 0.7 * h) + (n - 0.55) * 0.5;
          if (f < 0.0) discard;
          vec3 core = mix(vCol.rgb, vec3(1.0, 0.66, 0.14), 0.62);
          vec3 c = mix(vCol.rgb * vec3(1.0, 0.72, 0.65), vCol.rgb * 1.25, smoothstep(0.03, 0.12, f));
          c = mix(c, core * 1.35, smoothstep(0.3, 0.56, f + (0.4 - h) * 0.25));
          float a = smoothstep(0.0, 0.04, f);
          gl_FragColor = vec4(c * a * 1.3, a * 0.9); }`}),a=new Ed(this.flameGeo,i);a.frustumCulled=!1,a.renderOrder=4,this.flameGeo.instanceCount=0,this.group.add(a,r)}add(e){if(this.bits.length>=x3*this.budget){if(Math.random()<.5)return;this.bits.shift()}this.bits.push({vx:0,vy:0,vz:0,t:0,life:1,s0:.1,s1:.1,r:1,g:1,b:1,a:1,add:0,kind:0,drag:.6,fall:0,home:null,...e})}puff(e,t,n,r,i,a=1.2,o=.6,s=.6){let c=T3.set(r);this.add({x:e,y:t,z:n,vx:Z(.4),vy:s*(.6+Math.random()*.7),vz:Z(.4),life:a*(.7+Math.random()*.6),s0:i*.5,s1:i*1.5,r:c.r,g:c.g,b:c.b,a:o})}sparks(e,t,n,r,i,a,o=.05,s=.7){let c=T3.set(r);for(let r=0;r<i;r++){let r=Math.random()*6.283,i=Math.random(),l=a*(.4+Math.random()*.8);this.add({x:e,y:t,z:n,vx:Math.cos(r)*l*(1-i*.5),vy:l*(.3+i),vz:Math.sin(r)*l*(1-i*.5),life:s*(.6+Math.random()*.8),s0:o,s1:o*.3,r:c.r*2.2,g:c.g*2.2,b:c.b*2.2,add:1,kind:b3.SPARK,fall:5,drag:.8})}}ring(e,t,n,r,i,a=.5,o=.8){let s=T3.set(r);this.add({x:e,y:t,z:n,life:a,s0:i*.15,s1:i,r:s.r,g:s.g,b:s.b,a:o,add:.6,kind:b3.RING,drag:0})}boom(e,t,n,r){let i=r*_2;this.flash=Math.max(this.flash,Math.min(.5,i*.12)),this.ring(e,t+.15,n,0xfff0c8,i*2.6,.45,.9),this.ring(e,t+.1,n,0xffa24a,i*1.7,.7,.6);for(let r=0;r<10+i*14;r++){let r=Math.random()*6.283,a=Math.random()*i*.7;this.add({x:e+Math.cos(r)*a*.5,y:t+.2+Math.random()*i*.4,z:n+Math.sin(r)*a*.5,vx:Math.cos(r)*i*2.2,vy:1.5+Math.random()*i*2.2,vz:Math.sin(r)*i*2.2,life:.25+Math.random()*.4,s0:i*.32,s1:i*.55,r:3.2,g:1.5,b:.45,a:.9,add:.9,drag:3.4})}for(let r=0;r<8+i*12;r++){let r=Math.random()*6.283;this.add({x:e+Z(i*.5),y:t+.3,z:n+Z(i*.5),vx:Math.cos(r)*i*1.1,vy:.8+Math.random()*i*1.3,vz:Math.sin(r)*i*1.1,life:1.2+Math.random()*1.6,s0:i*.25,s1:i*.85,r:.2,g:.18,b:.19,a:.62,drag:2.2})}this.sparks(e,t+.3,n,0xffc060,Math.round(16+i*18),3+i*2.6,.05,1)}bolt(e,t,n){let r=(e,n,r,i,a)=>{let o=[],s=e+Z(i),c=n+Z(i*.4),l=t+r;for(let u=1;u<=11;u++){let d=u/11,f=u===11?e:e+Z(i)*(1-d),p=u===11?n:n+Z(i)*.4*(1-d),m=t+r*(1-d),h=a*(.5+.5*(1-d));o.push(s-h,l,c,s+h,l,c,f+h,m,p,s-h,l,c,f+h,m,p,f-h,m,p),s=f,l=m,c=p}let u=new Cu;u.setAttribute(`position`,new lu(o,3));let d=new Ed(u,new cd({color:new W(5,6,9),side:2,transparent:!0,depthWrite:!1,blending:2}));return d.frustumCulled=!1,d.renderOrder=6,d};for(let t=0;t<3;t++){let i=r(e,n,13,t?3.4:1.8,t?.03:.09);this.group.add(i),this.bolts.push({m:i,t:.12+t*.09})}this.flash=.55,this.ring(e,t+.1,n,0xcfe4ff,3,.4),this.sparks(e,t+.2,n,0xcfe6ff,40,6,.05,.7)}burst(e,t,n,r,i=1){let a=T3.set(r).clone(),o=Math.round(90*i*this.budget);for(let r=0;r<o;r++){let s=1-2*(r+.5)/o,c=r*2.39996,l=Math.sqrt(1-s*s),u=6.4*i*(.86+Math.random()*.28);this.add({x:e,y:t,z:n,vx:Math.cos(c)*l*u,vy:s*u,vz:Math.sin(c)*l*u,life:1.5+Math.random()*.8,s0:.15,s1:.03,r:a.r*3,g:a.g*3,b:a.b*3,add:1,kind:b3.SPARK,fall:1.5,drag:1.7})}this.add({x:e,y:t,z:n,life:.25,s0:1.6*i,s1:3*i,r:a.r*2,g:a.g*2,b:a.b*2,a:.7,add:1,kind:b3.ORB,drag:0}),this.flash=Math.max(this.flash,.07)}tick(n){let r=0,i=Math.round(this.maxFlames*(.4+.6*this.budget)),a=Math.max(1,Math.ceil(n.litCount/i)),o=C2.uWind.value.x,s=C2.uWind.value.y;for(let c=0;c<256;c++){if(!n.awake[c])continue;let l=c%16*16,u=(c/16|0)*16;for(let c=Math.max(2,u);c<Math.min(254,u+16);c++)for(let u=Math.max(2,l);u<Math.min(254,l+16);u++){let l=c*256+u,d=n.mat[l];if((n.lit[l]||d===e.FIRE)&&r<i&&l*7%a==0){let t=_3[n.tint[l]],i=o4(l),f=r*4,p=d===e.FIRE?.34+Math.min(1,n.life[l]/14)*.3:d===e.CHARCOAL?.3:d===e.TREE?1.15:.55+Math.min(.2,n.life[l]/900);this.fAt[f]=K(u+.5)+(i-.5)*.12,this.fAt[f+1]=n.height[l]+(d===e.TREE?.5+i*.9:d===e.FIRE?0:.12),this.fAt[f+2]=q(c+.5)+.04,this.fAt[f+3]=i,this.fCol[f]=t[0],this.fCol[f+1]=t[1],this.fCol[f+2]=t[2],this.fCol[f+3]=p*(.8+i*.5)*(1+n.draft[l]*.7)*Math.min(1.5,Math.sqrt(a)),r++,Math.random()<.006&&this.add({x:K(u),y:n.height[l]+.4,z:q(c),vx:o*.8+Z(.5),vy:1+Math.random()*1.6,vz:s*.8+Z(.5),life:.8+Math.random(),s0:.035,s1:.01,r:t[0]*3,g:t[1]*2.6,b:t[2]*2,add:1,kind:b3.SPARK,drag:.4})}let f=n.gasN[l];if(f>.08&&Math.random()<Math.min(.3,f*.13)*this.budget){let e=n.gas[l],r=n.height[l]+.15;e===t.SMOKE?this.puff(K(u),r+.5,q(c),4933200,.42,2.2,.26,1.1):e===t.STEAM?this.puff(K(u),r+.1,q(c),0xf4f8ff,.34,1.3,.36,1.2):e===t.CO2?this.puff(K(u),r,q(c),0xb9c8e0,.42,1.3,.13,.06):e===t.SO2?this.puff(K(u),r,q(c),0xd8dc5a,.5,1.8,.3,.22):e===t.H2&&this.puff(K(u),r+.1,q(c),0xe6c8ff,.22,.9,.3,1.5)}}}this.flameGeo.instanceCount=r;for(let e of[`aAt`,`aCol`]){let t=this.flameGeo.attributes[e];t.clearUpdateRanges(),t.addUpdateRange(0,r*4),t.needsUpdate=!0}}update(e){let t=this.bits,{pos:n,col:r,how:i}=this,a=0;for(let o=0;o<t.length;o++){let s=t[o];if(s.t+=e,s.t>=s.life)continue;let c=s.t/s.life,l=Math.exp(-s.drag*e);if(s.home){let t=s.home(),n=Math.min(1,c*c*1.6);s.x+=(t.x-s.x)*n*e*9,s.y+=(t.y-s.y)*n*e*9,s.z+=(t.z-s.z)*n*e*9}s.vx*=l,s.vy=s.vy*l-s.fall*e,s.vz*=l,s.kind===b3.PUFF&&!s.add&&(s.vx+=C2.uWind.value.x*e*.8,s.vz+=C2.uWind.value.y*e*.8),s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e;let u=a*4,d=s.kind===b3.PUFF?Math.min(1,c*6)*(1-c):1-c*c;n[u]=s.x,n[u+1]=s.y,n[u+2]=s.z,n[u+3]=s.s0+(s.s1-s.s0)*(1-(1-c)**2),r[u]=s.r,r[u+1]=s.g,r[u+2]=s.b,r[u+3]=s.a*d,i[u]=s.kind,i[u+1]=o*.137%1,i[u+2]=s.add,i[u+3]=0,t[a++]=s}t.length=a,this.geo.instanceCount=a;for(let e of[`aPos`,`aCol`,`aHow`]){let t=this.geo.attributes[e];t.clearUpdateRanges(),t.addUpdateRange(0,a*4),t.needsUpdate=!0}this.flash=Math.max(0,this.flash-e*2.6),this.bolts=this.bolts.filter(t=>(t.t-=e,t.m.visible=t.t>0&&Math.random()>.15,t.t>0||(this.group.remove(t.m),t.m.geometry.dispose(),t.m.material.dispose(),!1)))}get count(){return this.bits.length}},T3=new W,Z=e=>(Math.random()*2-1)*e,E3=[{base:[-.4,.02,-.52],dir:[-.1,.02,-1],len:[.44,.31,.25],r:.135},{base:[-.13,.05,-.58],dir:[-.02,.03,-1],len:[.5,.35,.27],r:.14},{base:[.14,.04,-.55],dir:[.06,.02,-1],len:[.45,.33,.26],r:.133},{base:[.38,-.01,-.44],dir:[.17,0,-1],len:[.35,.25,.21],r:.115},{base:[-.36,-.08,.16],dir:[-.78,-.12,-.62],len:[.38,.34,.27],r:.155}],e6=[];for(let[e,t]of E3.entries()){let n=Math.hypot(...t.dir),r=t.dir.map(e=>e/n),i=t.base;t.len.forEach((n,a)=>{let o=[i[0]+r[0]*n,i[1]+r[1]*n,i[2]+r[2]*n];e6.push({a:i,b:o,ra:t.r*(1.08-a*.07),rb:t.r*(1-a*.09),finger:e}),i=o})}function t6(e,t,n,r){let i=r.b[0]-r.a[0],a=r.b[1]-r.a[1],o=r.b[2]-r.a[2],s=e-r.a[0],c=t-r.a[1],l=n-r.a[2],u=a4((s*i+c*a+l*o)/(i*i+a*a+o*o),0,1);return Math.hypot(s-i*u,c-a*u,l-o*u)-(r.ra+(r.rb-r.ra)*u)}var n6=(e,t,n)=>{let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25};function r6(e,t,n){let r=(r,i,a,o,s,c,l)=>{let u=Math.abs(e-r)-o,d=Math.abs(t-i)-s,f=Math.abs(n-a)-c;return Math.hypot(Math.max(u,0),Math.max(d,0),Math.max(f,0))+Math.min(Math.max(u,d,f),0)-l},i=r(0,0,-.05,.34,.03,.42,.17);i=n6(i,r(-.24,-.08,.18,.08,.02,.16,.17),.2);let a=a4((n-.4)/1.6,0,1),o=.27+a*.12,s=.21+a*.12,c=(Math.hypot(e/o,(t-.02)/s)-1)*Math.min(o,s);i=n6(i,Math.max(c,.4-n,n-2.3),.22);for(let r=0;r<4;r++){let a=E3[r].base;i=n6(i,Math.hypot(e-a[0],t-a[1]-.06,n-a[2])-E3[r].r*.95,.1)}return i}function i6(e,t,n){let r=r6(e,t,n),i=r;for(let a=0;a<5;a++){let o=9;for(let r of e6)r.finger===a&&(o=Math.min(o,t6(e,t,n,r)));i=Math.min(i,n6(r,o,.13))}return i}function a6(e,t,n,r){let i=Math.ceil((n[0]-t[0])/r),a=Math.ceil((n[1]-t[1])/r),o=Math.ceil((n[2]-t[2])/r),s=(e,t,n)=>e+(i+1)*(t+(a+1)*n),c=new Float32Array((i+1)*(a+1)*(o+1));for(let n=0;n<=o;n++)for(let o=0;o<=a;o++)for(let a=0;a<=i;a++)c[s(a,o,n)]=e(t[0]+a*r,t[1]+o*r,t[2]+n*r);let l=new Int32Array(c.length).fill(-1),u=[],d=[],f=[],p=[];for(let e=0;e<8;e++)for(let t of[1,2,4])e&t||p.push([e,e|t]);for(let n=0;n<o;n++)for(let o=0;o<a;o++)for(let a=0;a<i;a++){let i=[],f=0;for(let e=0;e<8;e++){let t=c[s(a+(e&1),o+(e>>1&1),n+(e>>2&1))];i.push(t),t<0&&(f|=1<<e)}if(f===0||f===255)continue;let m=0,h=0,g=0,_=0;for(let[e,t]of p){let n=i[e],r=i[t];if(n<0==r<0)continue;let a=n/(n-r);_++,m+=(e&1)+a*((t&1)-(e&1)),h+=(e>>1&1)+a*((t>>1&1)-(e>>1&1)),g+=(e>>2&1)+a*((t>>2&1)-(e>>2&1))}let v=t[0]+(a+m/_)*r,y=t[1]+(o+h/_)*r,b=t[2]+(n+g/_)*r,x=.02;l[s(a,o,n)]=u.length/3,u.push(v,y,b);let S=e(v+x,y,b)-e(v-x,y,b),C=e(v,y+x,b)-e(v,y-x,b),w=e(v,y,b+x)-e(v,y,b-x),T=Math.hypot(S,C,w)||1;d.push(S/T,C/T,w/T)}let m=(e,t,n,r,i)=>{e<0||t<0||n<0||r<0||(i?f.push(e,n,t,e,r,n):f.push(e,t,n,e,n,r))};for(let e=1;e<o;e++)for(let t=1;t<a;t++)for(let n=1;n<i;n++){let r=c[s(n,t,e)]<0;r!==c[s(n+1,t,e)]<0&&m(l[s(n,t-1,e-1)],l[s(n,t,e-1)],l[s(n,t,e)],l[s(n,t-1,e)],!r),r!==c[s(n,t+1,e)]<0&&m(l[s(n-1,t,e-1)],l[s(n-1,t,e)],l[s(n,t,e)],l[s(n,t,e-1)],!r),r!==c[s(n,t,e+1)]<0&&m(l[s(n-1,t-1,e)],l[s(n,t-1,e)],l[s(n,t,e)],l[s(n-1,t,e)],!r)}let h=new Cu;return h.setAttribute(`position`,new lu(u,3)),h.setAttribute(`normal`,new lu(d,3)),h.setIndex(f),h}var o6=null;function s6(){return o6??=a6(i6,[-1.45,-.5,-1.95],[.95,.5,2.2],.052)}var c6={open:{curl:[.14,.08,.14,.22,.1],tilt:[.16,.1,.06],lift:1.25},pour:{curl:[.62,.66,.72,.8,.55],tilt:[.2,.08,-.22],lift:1.7},grab:{curl:[.95,.95,1,1.05,.75],tilt:[.24,0,0],lift:.75},hold:{curl:[.72,.74,.8,.86,.62],tilt:[.2,0,0],lift:1},point:{curl:[.05,1.15,1.2,1.25,.7],tilt:[.34,.12,0],lift:1.2},blow:{curl:[.02,0,.02,.06,-.1],tilt:[-.25,0,.75],lift:1.6},fist:{curl:[1.25,1.25,1.25,1.25,.95],tilt:[.15,0,0],lift:.6},pinch:{curl:[.62,.42,.3,.24,.62],tilt:[.3,.1,-.1],lift:1.2}},l6=[0xf5e7c8,0xc06a42,0xe08a55,0xe0ac45,0x9fb0bf,0xffd76a],u6=class{group=new _c;bones=[];curl=[0,0,0,0,0];tilt=new H(.4,0,0);lift=1.5;pose=`open`;target=new H;at=new H(0,6,0);vel=new H;press=0;height=0;wrist=new _c;bands=[];era=-1;mat;scale=.95;constructor(){let e=s6().clone(),t=e.attributes.position,n=t.count,r=new Uint16Array(n*4),i=new Float32Array(n*4);for(let e=0;e<n;e++){let n=t.getX(e),a=t.getY(e),o=t.getZ(e),s=0,c=9;e6.forEach((e,t)=>{let r=t6(n,a,o,e);r<c&&(c=r,s=t)});let l=e6[s].finger,u=[[0,r6(n,a,o)]];e6.forEach((e,t)=>{e.finger===l&&u.push([t+1,t6(n,a,o,e)])}),u.sort((e,t)=>e[1]-t[1]);let d=u[0][1],f=0,p=u.map(([,e])=>Math.exp(-(e-d)*24));p.forEach(e=>{f+=e}),u.forEach(([t],n)=>{n<4&&(r[e*4+n]=t,i[e*4+n]=p[n]/f)})}e.setAttribute(`skinIndex`,new ou(r,4)),e.setAttribute(`skinWeight`,new ou(i,4)),this.mat=E2(new nm({color:0xc98f62,roughness:.5,metalness:.05,transparent:!0}),{head:`varying vec3 vRest;`,vert:`vRest = position;`,fragHead:`varying vec3 vRest;
        float hh(vec3 p) { return fract(sin(dot(floor(p), vec3(12.9, 78.2, 37.7))) * 43758.5); }`,color:`diffuseColor.a = smoothstep(2.05, 0.75, vRest.z + 0.16 * sin(vRest.x * 9.0 + uTime * 1.4) * smoothstep(0.7, 1.6, vRest.z));
        float vein_ = abs(sin(vRest.x * 7.0 + sin(vRest.z * 5.0) * 1.3) * sin(vRest.z * 6.0 + vRest.y * 9.0));
        vein_ = smoothstep(0.1, 0.0, vein_);`,glow:`vec3 nv_ = normalize(normal); float rim_ = pow(1.0 - clamp(dot(nv_, normalize(vViewPosition)), 0.0, 1.0), 2.6);
        totalEmissiveRadiance += uHandColor * (rim_ * 0.75 + 0.02 + vein_ * (0.16 + 0.1 * sin(uTime * 2.0 + vRest.z * 4.0)) + smoothstep(0.7, 1.7, vRest.z) * 0.7 + uNight * 0.05) + diffuseColor.rgb * uNight * 0.22;`});let a=new pf;this.bones.push(a),E3.forEach((e,t)=>{let n=a,r=[0,0,0];e6.filter(e=>e.finger===t).forEach(e=>{let t=new pf;t.position.set(e.a[0]-r[0],e.a[1]-r[1],e.a[2]-r[2]),n.add(t),this.bones.push(t),n=t,r=e.a})});let o=new ff(e,this.mat);o.add(a),o.bind(new _f(this.bones)),o.frustumCulled=!1,o.castShadow=!0,this.wrist.add(o),this.group.add(this.wrist),this.dressFor(0)}dressFor(e){if(e===this.era)return;this.era=e;for(let e of this.bands)e.parent?.remove(e),e.geometry.dispose();this.bands=[];let t=r4(),n=l6[e],r=new J;if(e===0)for(let e=0;e<14;e++){let t=e/14*6.283;r.add(X(0),e%2?0xf5e7c8:0xb98f5e,Math.cos(t)*.315,.02+Math.sin(t)*.25,.6,.065)}else{r.add(new vp(1,.14,6,22),n,0,.02,.62,.33,.27,.4),e>=2&&r.add(new vp(1,.09,6,22),n,0,.02,.76,.34,.28,.4);for(let t=0;t<e+2;t++){let n=t/(e+2)*Math.PI+.2;r.add(new hp(1,0),e>=5?0x9fe8ff:4699034,Math.cos(n)*.35,.02+Math.sin(n)*.29,.62,.06,.06,.06,0,0,0,1)}}let i=new Ed(r.build(),t);if(i.castShadow=!0,this.wrist.add(i),this.bands.push(i),e>=2){let e=E3[2],r=new Ed(new J().add(new vp(1,.2,6,16),n,0,0,-.18,e.r*1.08).add(new hp(1,0),0xffe08a,0,e.r*1.2,-.18,.06,.06,.06,0,0,0,1).build(),t);this.bones[7].add(r),this.bands.push(r)}if(e>=4){let e=new Ed(new J().add(Y(.9,1.1,10),n,0,0,-.12,+E3[0].r,.16,E3[0].r,Math.PI/2).build(),t);this.bones[1].add(e),this.bands.push(e)}}update(e,t,n,r){let i=c6[this.pose],a=1-Math.exp(-e*16);for(let e=0;e<5;e++)this.curl[e]+=(i.curl[e]-this.curl[e])*a;this.press+=(0-this.press)*(1-Math.exp(-e*10)),this.lift+=(i.lift-this.lift)*a;let o=n+this.lift*this.scale+this.height+Math.sin(r*1.7)*.05-this.press*.7,s=this.at.x,c=this.at.y,l=this.at.z,u=1-Math.exp(-e*30);if(this.at.x+=(this.target.x-this.at.x)*u,this.at.z+=(this.target.z-this.at.z)*u,this.at.y+=(o-this.at.y)*(1-Math.exp(-e*14)),e>0){let t=1-Math.exp(-e*12);this.vel.x+=((this.at.x-s)/e-this.vel.x)*t,this.vel.y+=((this.at.y-c)/e-this.vel.y)*t,this.vel.z+=((this.at.z-l)/e-this.vel.z)*t}this.tilt.lerp(new H(i.tilt[0],i.tilt[1],i.tilt[2]),a);let d=Math.cos(t),f=Math.sin(t),p=this.vel.x*d-this.vel.z*f,m=this.vel.x*f+this.vel.z*d;this.group.position.copy(this.at),this.group.rotation.set(0,t,0),this.wrist.position.set(.12,.1,.95*this.scale),this.wrist.rotation.set(-this.tilt.x+a4(m*.02,-.4,.4),this.tilt.y,this.tilt.z-a4(p*.03,-.55,.55),`YXZ`),this.wrist.scale.setScalar(this.scale),E3.forEach((e,t)=>{let n=this.curl[t]+Math.sin(r*1.3+t*.8)*.03;for(let e=0;e<3;e++){let r=this.bones[1+t*3+e];t===4?(r.rotation.set(-n*(e?.35:.5),0,0,`XYZ`),r.rotation.y=-n*(e?.7:.45)):r.rotation.x=-n*[.75,1.05,.8][e]}})}},d6=(()=>{let e=[[-.5,0,.5],[.5,0,.5],[0,1,.5],[-.5,0,-.5],[.5,0,-.5],[0,1,-.5]],t=[0,1,2,4,3,5,1,4,5,1,5,2,3,0,2,3,2,5,0,3,4,0,4,1],n=new Cu;return n.setAttribute(`position`,new lu(t.flatMap(t=>[...e[t]]),3)),n.computeVertexNormals(),n})(),f6=(e,t,n,r,i,a)=>e.add(d6,t,0,n,0,r,i,a).add(d6,t,0,n+.03,0,r*.9,i*1.05,a*1.04,0,0,0,0,0),p6=[()=>{let e=new J().add(n4(9),0xc89a66,0,.8,0,1.02,1.62,1.02,0,0,0,0,.05).add(n4(9),0x9a6d42,0,.98,0,.83,1.3,.83,0,.35,0).add(n4(3),2824724,0,.42,.74,.3,.86,.2).add(n4(3),0xffb14f,0,.3,.83,.14,.45,.1,0,0,0,1.4);for(let t=0;t<6;t++){let n=t*1.05;e.add(Y(.025,.035,4),6044966,Math.cos(n)*.1,1.72,Math.sin(n)*.1,1,.55,1,Math.sin(n)*.35,0,-Math.cos(n)*.35)}for(let t=0;t<7;t++)e.add(X(0),0xd9553d,Math.cos(t*.9)*.72,.55,Math.sin(t*.9)*.72,.05);return e.build()},()=>{let e=new J().add(Y(.9,.96,12),0xc05a37,0,.42,0,1,.86,1);for(let t=0;t<26;t++){let n=t*2.4,r=.14+t%5*.16;e.box(t%2?0xa84a2c:0xd6744d,Math.cos(n)*.92,r,Math.sin(n)*.92,.2,.09,.07,Math.PI/2-n)}return e.add(n4(12),0xd0a055,0,1.28,0,1.27,.95,1.27,0,0,0,0,.05).add(n4(12),0xc39a45,0,1.52,0,.8,.72,.8,0,.3,0).add(X(0),0xb54f35,0,1.92,0,.09).box(2758674,0,.36,.9,.44,.7,.16).box(0xffb14f,0,.3,.965,.26,.5,.06,0,1.3).box(0xffb14f,.72,.52,.58,.2,.18,.08,.9,1.6),e.build()},()=>{let e=new J().box(0xf2ecdd,0,.48,0,1.7,.96,1.36).box(9274516,0,.07,0,1.8,.16,1.46);for(let t of[-.83,-.3,.3,.83])e.box(7030057,t,.5,.69,.08,.94,.05);return e.box(7030057,0,.93,.69,1.74,.08,.06),f6(e,0xb88443,.94,2.05,.82,1.7).box(0xa0694a,.5,1.55,-.25,.24,.7,.24).box(4992798,0,.36,.71,.34,.66,.06).box(0xffc46a,-.57,.52,.7,.24,.26,.05,0,1.6).box(0xffc46a,.57,.52,.7,.24,.26,.05,0,1.6).box(0xffc46a,.86,.52,0,.05,.26,.3,0,1.6),e.build()},()=>{let e=new J().box(0xb5563a,0,.45,0,1.75,.9,1.45).box(0xf0e4cf,0,1.2,0,1.9,.66,1.55).box(5978920,0,.9,0,1.94,.08,1.6);for(let t of[-.9,-.45,0,.45,.9])e.box(5978920,t,1.2,.78,.06,.66,.04);f6(e,0x9c3f33,1.52,2.15,.78,1.85).add(n4(6),0xe0ac45,0,2.5,0,.09,.4,.09).add(X(0),0xe0ac45,0,2.3,0,.1).box(3875866,0,.38,.73,.36,.72,.05);for(let t of[-.67,-.22,.22,.67])e.box(0x9fe8dc,t,1.22,.79,.28,.36,.03,0,1.3);return e.box(0x9fe8dc,-.57,.5,.73,.3,.32,.04,0,1.3).box(0x9fe8dc,.57,.5,.73,.3,.32,.04,0,1.3).box(0x9fe8dc,.96,1.22,0,.03,.36,.7,0,1.3),e.build()},()=>{let e=new J().box(0x9a97a3,0,.55,0,1.85,1.1,1.5,0,0,.02);for(let t=0;t<16;t++)e.box(t%2?8354954:0xb0adb9,-.8+t%6*.32,.2+t*7%5*.19,.76,.22,.12,.04);return f6(e,4148843,1.1,2.15,1,1.8).box(7828607,-.55,1.75,-.3,.3,.95,.3).box(5858158,-.55,2.23,-.3,.36,.07,.36).box(3548443,0,.42,.77,.42,.8,.05).box(5858158,0,.56,.8,.44,.05,.04).box(5858158,0,.28,.8,.44,.05,.04).box(0xffcb74,-.6,.62,.77,.26,.34,.05,0,1.6).box(0xffcb74,.6,.62,.77,.26,.34,.05,0,1.6).box(0xffcb74,0,1.45,.91,.24,.24,.03,0,1.6),e.build()},()=>{let e=new J().box(9144472,0,.5,0,1.75,1,1.5).box(0xe9dfd0,0,1.35,0,1.62,.78,1.4).box(0xe9dfd0,0,2.05,0,1.42,.68,1.24).box(4140888,0,.98,0,1.85,.08,1.6).box(4140888,0,1.73,0,1.72,.07,1.5);f6(e,5061240,2.38,1.7,1.15,1.5).add(Y(.02,.02,4),0xc9d3dd,0,3.75,0,1,.6,1).box(0xffd56b,.17,3.9,0,.34,.2,.02);for(let t of[1.35,2.05])for(let n of[-.45,0,.45])e.box(0xffdc8a,n,t,t>2?.63:.71,.22,.36,.03,0,1.7);return e.box(2891582,0,.4,.76,.4,.78,.05).box(0xffdc8a,-.56,.56,.76,.28,.36,.04,0,1.7).box(0xffdc8a,.56,.56,.76,.28,.36,.04,0,1.7),e.build()}],m6=[0x9b6b42,0xbb6a45,5217420,0xb98a35,7306120,5061240];function h6(e){let t=m6[e],n=new J().add(Y(.62,.78,8),9274516,0,.11,0,1,.24,1,0,0,0,0,.03),r=2+Math.ceil(e/2);for(let e=0;e<r;e++){let r=.52+e*.58,i=e%2?.18:-.12,a=e%2?0xe9d9b8:t;n.box(a,0,r,0,.62-e*.05,.54,.56-e*.05,i,0,.02);for(let t of[1,-1])n.box(2758674,t*.14,r+.07,.29-e*.02,.13,.1,.04,i).box(0xffc86a,t*.14,r+.07,.31-e*.02,.06,.05,.03,i,2.2);n.box(2758674,0,r-.14,.29-e*.02,.26,.06,.04,i).box(e%2?t:0xe9d9b8,0,r+0,.33-e*.02,.08,.16,.08,i)}let i=.52+r*.58;for(let e of[1,-1])n.box(t,e*.5,i-.55,0,.5,.13,.12,0).box(0xd9553d,e*.68,i-.66,0,.1,.2,.04);return n.add(s6(),0xf0dcb4,0,i+.42,0,.5,.5,.5,Math.PI/2,0,0,.25),n.build()}function g6(e,t,n,r,i,a=.7){for(let o=0;o<r;o++){let s=o/r*6.2832,c=i*(.8+o4(o+n)*.5);e.add(X(0),t,Math.cos(s)*n,c*.35,Math.sin(s)*n,c,c*a,c,o4(o)*3,s,0,0,.1)}return e}var _6=class{group=new _c;mat=r4();trees=[];treeSlot=[];stumps;falling=new Map;treeState=[];bushes;berries;rocks;stands=new Map;clouds=[];cloudGeo;time=0;m=new ms;q=new yo;v=new H;s=new H;constructor(e){let t=r4({vert:`vec4 r_ = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0); float b_ = max(0.0, position.y - 0.3); b_ *= b_ * 0.05;
      transformed.xz += (uWind * 0.6 + uWind * sin(uTime * 1.3 + r_.x * 0.5 + r_.z * 0.4) * 0.7 + 0.12 * vec2(sin(uTime * 2.7 + r_.x * 3.0 + position.y * 3.0), cos(uTime * 2.3 + r_.z * 3.0))) * b_;`}),n=new J().add(Y(.09,.16,6),7227952,0,.45,0,1,.95,1).add(Y(.05,.07,5),7227952,.2,.92,0,1,.5,1,0,0,-.7).add(X(1),6265406,0,1.35,0,.62,.52,.62,0,0,0,0,.16).add(X(1),7647306,.38,1.18,.16,.4,.34,.4,0,1,0,0,.16).add(X(1),6989124,-.36,1.2,-.12,.42,.36,.42,0,2,0,0,.16).add(X(1),9093719,.04,1.68,.08,.38,.3,.38,0,3,0,0,.16).build(),r=new J().add(Y(.07,.13,6),5913387,0,.3,0,1,.62,1).add(n4(8),3107662,0,.88,0,.62,.85,.62,0,0,0,0,.1).add(n4(8),3767384,0,1.34,0,.48,.76,.48,0,.5,0,0,.1).add(n4(8),4624741,0,1.78,0,.32,.66,.32,0,1,0,0,.08).build(),i=e.s.trees.length;for(let e of[n,r]){let n=new Ef(e,t,i);n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n.count=0,n.customDepthMaterial=void 0,this.trees.push(n),this.group.add(n)}e.s.trees.forEach(e=>{let t=this.trees[e.kind];this.treeSlot.push({set:e.kind,k:t.count++}),this.treeState.push(-1),t.setColorAt(t.count-1,new W().setHSL(.28+(o4(e.id)-.5)*.08,.12,.88+o4(e.id+9)*.12))}),this.stumps=new Ef(new J().add(Y(.12,.16,7),7227952,0,.08,0,1,.18,1).add(Y(.1,.1,7),0xd9b27c,0,.175,0,1,.02,1).build(),this.mat,i),this.bushes=new Ef(new J().add(X(1),5214021,0,.24,0,.36,.3,.36,0,0,0,0,.16).add(X(1),6530129,.2,.2,.14,.24,.22,.24,0,0,0,0,.16).add(X(1),5937740,-.2,.18,.08,.25,.22,.25,0,0,0,0,.16).build(),t,e.s.bushes.length),this.berries=new Ef(new J().add(X(0),0xe2365a,0,0,0,.055).build(),this.mat,e.s.bushes.length*5),this.rocks=new Ef(new J().add(X(1),9867680,0,0,0,1,.86,1,0,0,0,0,.24).build(),this.mat,40);for(let e of[this.stumps,this.bushes,this.berries,this.rocks])e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,this.group.add(e);this.cloudGeo=new J().add(X(1),0xffffff,0,0,0,1.6,.7,1.2).add(X(1),0xffffff,1.3,-.1,.3,1.1,.55,.9).add(X(1),0xffffff,-1.35,-.12,-.1,1.15,.55,.95).add(X(1),0xffffff,.3,.4,-.3,1,.65,.8).add(X(1),0xffffff,-.4,-.05,.9,1.1,.5,.7).build(),this.fixed(e)}put(e,t,n,r,i,a,o,s){let c=this.stands.get(e);if(c?.key===t){c.mesh.position.y=a;return}c&&(this.group.remove(c.mesh),c.mesh.geometry.dispose());let l=new Ed(n(),this.mat);l.castShadow=l.receiveShadow=!0,l.position.set(K(r),a,q(i)),l.rotation.y=o,this.group.add(l),this.stands.set(e,{mesh:l,key:t,born:s})}drop(e){let t=this.stands.get(e);t&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),this.stands.delete(e))}fixed(e){let t=t=>e.chem.heightAt(t.x,t.y);this.put(`hearth`,``,()=>{let e=g6(new J,9274516,.82,11,.19);for(let t=0;t<5;t++)e.add(Y(.06,.07,6),5059107,0,.12,0,1,.85,1,Math.PI/2-.25,t*1.256,0);return e.build()},A.hearth.x,A.hearth.y,t(A.hearth),0,-9),this.put(`basin`,``,()=>g6(new J,0xa39cab,A.basin.r*_2+.1,22,.22,.6).build(),A.basin.x,A.basin.y,1.12,0,-9),this.put(`stock`,``,()=>{let e=A.stock.r*_2+.35,t=g6(new J,9273204,e,26,.13,.6);for(let n=0;n<6;n++){let r=n*1.047+.3;t.add(Y(.035,.05,5),7030057,Math.cos(r)*e,.5,Math.sin(r)*e,1,1.05,1);for(let n=1;n<6;n++){let i=r+n/6*1.047,a=Math.sin(n/6*Math.PI)*.16;t.add(n4(3),[0xd9553d,0xf0c860,5217420][n%3],Math.cos(i)*e,.92-a,Math.sin(i)*e,.055,.13,.02,Math.PI,-i+1.57,0)}}return t.build()},A.stock.x,A.stock.y,t(A.stock),0,-9),this.put(`crucible`,``,()=>{let e=A.crucible.r*_2+.42,t=new J;for(let n=0;n<9;n++){let r=n/9*6.2832+.35,i=.95+o4(n+3)*.55,a=Math.cos(r)*e,o=Math.sin(r)*e;t.add(new up(1,1,1,1,3,1),8222345,a,i*.46,o,.4,i,.25,(o4(n)-.5)*.12,Math.PI/2-r,(o4(n+5)-.5)*.14,0,.1),t.add(new hp(1,0),8119295,a*.945,i*.6,o*.945,.07,.11,.04,0,Math.PI/2-r,0,1.6).box(8119295,a*.945,i*.38,o*.945,.03,.14,.03,Math.PI/2-r,1.6)}return t.build()},A.crucible.x,A.crucible.y,t(A.crucible),0,-9),this.put(`scarecrow`,``,()=>new J().add(Y(.03,.035,5),7030057,0,.5,0,1,1,1).add(Y(.025,.025,5),7030057,0,.72,0,1,.85,1,0,0,Math.PI/2).add(Y(.1,.2,7),0x9c5a3c,0,.62,0,1,.42,.7).add(X(1),0xe8c987,0,.98,0,.14).add(n4(8),0xc79a45,0,1.13,0,.24,.2,.24).box(2758674,.05,1,.13,.03,.03,.02).box(2758674,-.05,1,.13,.03,.03,.02).build(),A.field.x+8,A.field.y-6,t(A.field),.3,-9)}fell(e){this.falling.has(e)||this.falling.set(e,this.time)}tick(e){let t=e.s,n=e.chem,r=this.time;this.put(`totem`,String(t.era),()=>h6(t.era),A.totem.x,A.totem.y,n.heightAt(A.totem.x,A.totem.y),0,r);for(let e of t.houses){let t=Math.atan2(k.x-e.x,k.y-e.y),i=n.heightAt(e.x,e.y),a=`house${e.plot}`;if(e.tier>=0)this.put(a,`t${e.tier}`,p6[e.tier],e.x,e.y,i,t,r);else{let n=Object.values(e.got).reduce((e,t)=>e+t,0),o=Math.min(3,Math.floor(n/4))+ +(e.work>3);this.put(a,`site${o}`,()=>{let e=g6(new J,0x9a8a78,1,9,.12);for(let t=0;t<4;t++){let n=t*1.57+.78;e.add(Y(.035,.045,5),8016432,Math.cos(n)*.9,.2+o*.14,Math.sin(n)*.9,1,.4+o*.28,1),o>1&&e.box(9396792,Math.cos(n+.78)*.64,.3+o*.2,Math.sin(n+.78)*.64,1.3,.05,.05,-n+.78)}return e.build()},e.x,e.y,i,t,r)}}let i=A.kiln;t.kiln.built?this.put(`kiln`,`k${Math.min(3,t.era)}`,()=>{let e=[0xb4683f,0xb4683f,0xc27a4a,9202266][Math.min(3,t.era)],n=new J().add(Y(1,1.06,12),9274516,0,.1,0,.86,.22,.86).add(X(2),e,0,.2,0,.8,.86,.8,0,0,0,0,.05).add(Y(.17,.24,8),e,0,1.12,-.12,1,.55,1).add(Y(.2,.2,8),7029815,0,1.38,-.12,1,.07,1).add(Y(1,1,10),2823698,0,.36,.68,.32,.16,.32,Math.PI/2).add(Y(1,1,10),0xff8a35,0,.36,.745,.23,.06,.23,Math.PI/2,0,0,2.6);for(let e=0;e<14;e++){let t=e*.449;n.box(e%2?0xd9835a:0x9a5233,Math.cos(t)*.36,.36+Math.sin(t)*.36,.72,.11,.09,.1)}return n.build()},i.x,i.y,n.heightAt(i.x,i.y),Math.atan2(k.x-i.x,k.y-i.y)*.4,r):t.era>=1&&this.put(`kiln`,`site`,()=>g6(new J,0xb4683f,.85,12,.15).box(0xb4683f,.2,.1,.1,.4,.2,.3).build(),i.x,i.y,n.heightAt(i.x,i.y),0,r);let a=A.gate,o=Math.atan2(k.x-a.x,k.y-a.y);if(this.put(`gate`,t.gate.open?`open`:`shut`,()=>{let e=new J;for(let t of[1,-1]){e.box(7630208,t*1.55,1.1,0,.75,2.5,.85,0,0,.12).box(9406619,t*1.55,2.45,0,.95,.3,1.05,0,0,.08);for(let n=0;n<3;n++)e.box(0xffb75a,t*1.55,.7+n*.6,.44,.1,.24,.04,0,1.4)}return t.gate.open||e.box(9275032,0,2.75,0,4.1,.45,.95,0,0,.12).box(6643312,0,1.1,0,2.5,2.6,.55,0,0,.08).add(s6(),0xc9bfae,0,.95,.27,.62,.3,.62,Math.PI/2,0,0,.35),e.build()},a.x,a.y,n.heightAt(a.x,a.y)-.1,o,r),t.era>=5){let e=A.wonder,i=Object.values(t.wonder.got).reduce((e,t)=>e+t,0),a=Object.values(ne).reduce((e,t)=>e+t,0),o=t.wonder.ready?6:Math.floor(i/a*5.99);this.put(`wonder`,`w${o}`,()=>{let e=new J().add(Y(1.7,1.95,10),9144472,0,.16,0,1,.34,1,0,0,0,0,.04).add(Y(1.3,1.5,10),0xa5a1b2,0,.42,0,1,.24,1);for(let t=0;t<6;t++){let n=t*1.047;o<6&&e.add(Y(.03,.04,5),9396792,Math.cos(n)*1.35,1.4,Math.sin(n)*1.35,1,2.6,1)}for(let t=0;t<Math.min(5,o);t++){let n=t*1.2566,r=t?Math.cos(n)*.72:0,i=t?Math.sin(n)*.72:0,a=t?1.5:2.6,s=[0xb23a48,3116907,0xe0ac45,9265090,4161488][t];e.add(Y(.24,.24,9),s,r,.5+a/2,i,1,a,1).add(n4(9),0xf3e2b8,r,.72+a,i,.32,.5,.32).add(Y(.255,.255,9),0xffd56b,r,.75,i,1,.12,1).add(Y(.255,.255,9),0xffd56b,r,.3+a,i,1,.12,1),o>=6&&e.add(X(0),0xffe08a,r,1+a,i,.08,.08,.08,0,0,0,4)}return e.build()},e.x,e.y,n.heightAt(e.x,e.y),0,r)}else this.drop(`wonder`);t.trees.forEach((t,r)=>{if(this.falling.has(r))return;let i=t.gone?0:fe(n,t).lit,a=t.gone?0:t.grow+i*10;a!==this.treeState[r]&&(this.treeState[r]=a,this.placeTree(e,r,0))});let s=new ms().makeScale(0,0,0);t.bushes.forEach((e,t)=>{let r=n.heightAt(e.x,e.y);this.bushes.setMatrixAt(t,this.m.compose(this.v.set(K(e.x),r,q(e.y)),this.q.setFromAxisAngle(v6,t),this.s.setScalar(1.15)));for(let n=0;n<5;n++)this.berries.setMatrixAt(t*5+n,n<e.berries?this.m.compose(this.v.set(K(e.x)+Math.cos(n*1.9+t)*.33,r+.3+n%3*.09,q(e.y)+Math.sin(n*1.9+t)*.3+.05),this.q,this.s.setScalar(1)):s)}),this.bushes.instanceMatrix.needsUpdate=this.berries.instanceMatrix.needsUpdate=!0}placeTree(e,t,n){let r=e.s.trees[t],i=this.treeSlot[t],a=this.trees[i.set],o=e.chem.heightAt(r.x,r.y),s=!r.gone||n>0?r.size*1.25*(n>0?1:r.grow)*(n>.99?0:1):0;this.q.setFromEuler(new ws(n*1.5*Math.cos(t),t*1.7,n*1.5*Math.sin(t))),a.setMatrixAt(i.k,this.m.compose(this.v.set(K(r.x),o-.05,q(r.y)),this.q,this.s.setScalar(s))),a.instanceMatrix.needsUpdate=!0,this.stumps.setMatrixAt(t,this.m.compose(this.v.set(K(r.x),o-.03,q(r.y)),this.q.identity(),this.s.setScalar(r.gone&&n===0?r.size:0))),this.stumps.instanceMatrix.needsUpdate=!0}update(e,t,n){this.time+=t;for(let[t,n]of this.falling){let r=Math.min(1,(this.time-n)/.8);this.placeTree(e,t,Math.max(.001,r*r)),r>=1&&(this.falling.delete(t),this.treeState[t]=-1)}for(let e of this.stands.values()){let t=Math.min(1,(this.time-e.born)/.55);if(t<1){let n=1+Math.sin(t*Math.PI*2.2)*(1-t)*.35;e.mesh.scale.set(i4(t)*(2-n),i4(t)*n,i4(t)*(2-n))}else e.mesh.scale.setScalar(1)}let r=e.s.boulders;for(r.forEach((t,r)=>{let i=t.x+t.vx*.05*(n-1),a=t.y+t.vy*.05*(n-1),o=Math.max(0,t.z+t.vz*.05*(n-1)),s=Math.hypot(t.vx,t.vy)>1||t.held?this.time*(t.held?.6:6):t.id;this.rocks.setMatrixAt(r,this.m.compose(this.v.set(K(i),e.chem.heightAt(i,a)+o*_2+t.r*_2*.55,q(a)),this.q.setFromEuler(new ws(s*.7,t.id*2+s*.3,t.id)),this.s.setScalar(t.r*_2*1.05)))}),this.rocks.count=r.length,this.rocks.instanceMatrix.needsUpdate=!0;this.clouds.length<e.clouds.length;){let e=new Ed(this.cloudGeo,E2(new rm({color:9345197,transparent:!0,opacity:.86,flatShading:!1})));e.castShadow=!0,this.clouds.push(e),this.group.add(e)}this.clouds.forEach((t,n)=>{let r=e.clouds[n];if(t.visible=!!r,!r)return;let i=Math.min(1,(7-r.t)*1.8,r.t*1.4);t.position.set(K(r.x),7.6+Math.sin(this.time)*.1,q(r.y)),t.scale.setScalar(Math.max(.01,i)*1.5)})}},v6=new H(0,1,0),y6=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,b6=`varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float first;
void main() {
  vec3 a = texture2D(tex, vUv).rgb * 4.0;
  a += texture2D(tex, vUv + px * vec2(-1.0, -1.0)).rgb + texture2D(tex, vUv + px * vec2(1.0, -1.0)).rgb + texture2D(tex, vUv + px * vec2(-1.0, 1.0)).rgb + texture2D(tex, vUv + px).rgb;
  a /= 8.0;
  gl_FragColor = vec4(min(a, vec3(24.0)), 1.0);
}`,x6=`varying vec2 vUv; uniform sampler2D tex;
void main() { vec3 c = texture2D(tex, vUv).rgb; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(1.0, 2.2, l), 1.0); }`,S6=`varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float gain;
void main() {
  vec3 a = texture2D(tex, vUv + px * vec2(-1.0, 0.0)).rgb + texture2D(tex, vUv + px * vec2(1.0, 0.0)).rgb + texture2D(tex, vUv + px * vec2(0.0, 1.0)).rgb + texture2D(tex, vUv + px * vec2(0.0, -1.0)).rgb;
  a = a * 2.0 + texture2D(tex, vUv + px * vec2(-0.5, 0.5)).rgb + texture2D(tex, vUv + px * vec2(0.5, 0.5)).rgb + texture2D(tex, vUv + px * vec2(0.5, -0.5)).rgb + texture2D(tex, vUv + px * vec2(-0.5, -0.5)).rgb;
  gl_FragColor = vec4(a / 12.0 * gain, 1.0);
}`,C6=`varying vec2 vUv; uniform sampler2D tex; uniform sampler2D glow; uniform sampler2D soft; uniform float lens; uniform float uFlash; uniform vec3 tint; uniform float night;
vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main() {
  vec3 c = texture2D(tex, vUv).rgb;
  float edge = smoothstep(0.24, 0.62, abs(vUv.y - 0.47)) * lens;
  c = mix(c, texture2D(soft, vUv).rgb, edge);
  c += texture2D(glow, vUv).rgb * (0.36 + 0.3 * night);
  c += uFlash * vec3(0.75, 0.85, 1.0);
  c *= tint;
  vec2 v = vUv - 0.5; c *= 1.0 - dot(v, v) * (0.35 + 0.35 * night);
  c = aces(c * (0.72 + 0.2 * night));
  float l = dot(c, vec3(0.3, 0.59, 0.11));
  c = mix(vec3(l), c, 1.14);
  c = pow(max(c, 0.0), vec3(1.0 / 2.2));
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  gl_FragColor = vec4(c, 1.0);
}`,w6=class{main;chain=[];half;pick;cam=new ph(-1,1,1,-1,0,1);quad=new Ed(new gp(2,2));scene=new Ec;down;up;pickM;final;bloom=!0;r;constructor(e,t){this.r=e;let n=(e=0)=>new ds(4,4,{type:cr,samples:e,depthBuffer:e>=0&&e!==-1});this.main=n(t),this.half=n(),this.pick=n();for(let e=0;e<5;e++)this.chain.push(n());let r=(e,t,n=0)=>new em({vertexShader:y6,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,blending:n});this.down=r(b6,{tex:{value:null},px:{value:new V},first:{value:0}}),this.pickM=r(x6,{tex:{value:null}}),this.up=r(S6,{tex:{value:null},px:{value:new V},gain:{value:1}},2),this.final=r(C6,{tex:{value:null},glow:{value:null},soft:{value:null},lens:{value:.85},uFlash:{value:0},tint:{value:new H(1,1,1)},night:{value:0}}),this.quad.frustumCulled=!1,this.scene.add(this.quad)}size(e,t){this.main.setSize(e,t);let n=Math.max(2,e>>1),r=Math.max(2,t>>1);this.half.setSize(n,r),this.pick.setSize(n,r);for(let e of this.chain)n=Math.max(2,n>>1),r=Math.max(2,r>>1),e.setSize(n,r)}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}shrink(e,t){this.down.uniforms.tex.value=e.texture,this.down.uniforms.px.value.set(1/e.width,1/e.height),this.pass(this.down,t)}render(e,t){let n=this.r;n.setRenderTarget(this.main),n.clear(),n.render(e,t);let r=n.autoClear;this.shrink(this.main,this.half),n.autoClear=!1,this.pickM.uniforms.tex.value=this.half.texture,this.pass(this.pickM,this.pick);let i=this.pick,a=this.bloom?this.chain.length:2;for(let e=0;e<a;e++)this.shrink(i,this.chain[e]),i=this.chain[e];for(let e=a-2;e>=-1;e--){let t=e<0?this.pick:this.chain[e];this.up.uniforms.tex.value=i.texture,this.up.uniforms.px.value.set(1/i.width,1/i.height),this.up.uniforms.gain.value=.85,this.pass(this.up,t),i=t}this.shrink(this.half,this.chain[0]);let o=this.final.uniforms;o.tex.value=this.main.texture,o.glow.value=this.pick.texture,o.soft.value=this.chain[0].texture,this.pass(this.final,null),n.autoClear=r}},T6=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),E6=[.62,.84,.95],eb=[.035,.05,.15],tb=[.95,.5,.42],nb=class{scene=new Ec;cam=new fh(33,1,.5,260);r;post;ground;cells;loads;folk;places;fx;hand;world=new _c;sun=new hh(0xffffff,3);hemi=new eh(0xffffff,8939076,1);marker;beacon;dart;rig={x:0,z:.6,dist:27,yaw:0};want={x:0,z:.6,dist:27,yaw:0};trauma=0;shakeLevel=1;flashLevel=1;quality=2;time=0;falls=[];fireworks=0;showT=0;beaconAt=null;game;constructor(e){this.r=new m2({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1}),this.r.toneMapping=0,this.r.outputColorSpace=ga,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=1,this.r.info.autoReset=!1,this.post=new w6(this.r,4),this.scene.fog=new Tc(0x9fd0e8,60,150),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.sun,this.sun.target,this.hemi,this.world),this.hand=new u6,this.scene.add(this.hand.group);let t=(e,t,n)=>{let r=new _p(e,1,48);r.rotateX(-Math.PI/2);let i=new Ed(r,new cd({color:t,transparent:!0,opacity:n,depthWrite:!1,depthTest:!1}));return i.renderOrder=3,i};this.marker=t(.86,0xfff2cf,.75),this.beacon=t(.88,0xffd35c,.9);let n=new Cu;n.setAttribute(`position`,new lu([-.18,0,0,.18,0,0,.18,0,.7,-.18,0,0,.18,0,.7,-.18,0,.7,-.45,0,.66,.45,0,.66,0,0,1.15],3)),this.dart=new Ed(n,new cd({color:0xeafcff,transparent:!0,opacity:.85,side:2,depthTest:!1,depthWrite:!1})),this.dart.renderOrder=3,this.dart.visible=!1,this.scene.add(this.marker,this.beacon,this.dart)}setGame(e){this.game=e,this.world.clear(),this.ground=new y3(e.chem),this.cells=new p4(6500),this.loads=new p4(420),this.folk=new u3,this.places=new _6(e),this.fx=new w3,this.world.add(this.ground.group,this.cells.group,this.loads.group,this.folk.group,this.places.group,this.fx.group),this.hand.dressFor(e.s.era),this.tick([]),this.setQuality(this.quality)}setQuality(e){this.quality=e;let t=e>=2?2048:1024;this.sun.shadow.mapSize.x!==t&&(this.sun.shadow.mapSize.set(t,t),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.sun.castShadow=e>0,this.post.bloom=e>0,this.fx&&(this.fx.budget=[.35,.65,1][e],this.ground.detail=e>0),this.resize()}resize(){let e=window.innerWidth,t=window.innerHeight,n=Math.min(window.devicePixelRatio||1,[.8,1.1,1.6][this.quality]);this.r.setPixelRatio(n),this.r.setSize(e,t,!1),this.post.size(Math.round(e*n),Math.round(t*n)),this.cam.aspect=e/t,this.cam.fov=e<t?44:33,this.cam.updateProjectionMatrix()}pick(e,t){let n=new H(e/window.innerWidth*2-1,-(t/window.innerHeight)*2+1,.5).unproject(this.cam),r=this.cam.position,i=n.sub(r).normalize(),a=this.game.chem,o=i.y<-.01?Math.max(0,(r.y-7)/-i.y):0,s=o;for(let e=0;e<260;e++){let e=r.x+i.x*o,t=r.y+i.y*o,n=r.z+i.z*o;if(t<=Math.max(0,a.heightAt(y2(e),b2(n)))){let e=s,t=o;for(let n=0;n<8;n++){let n=(e+t)/2;r.y+i.y*n<=Math.max(0,a.heightAt(y2(r.x+i.x*n),b2(r.z+i.z*n)))?t=n:e=n}o=t;break}if(s=o,(o+=.18+Math.max(0,t-7)*.5)>240)break}let c=a4(y2(r.x+i.x*o),3,252),l=a4(b2(r.z+i.z*o),3,252);return{x:c,y:l,h:Math.max(0,a.heightAt(c,l))}}screen(e,t,n){let r=rb.set(K(e),Math.max(0,this.game.chem.heightAt(e,t))+n,q(t)).project(this.cam);return{x:(r.x*.5+.5)*window.innerWidth,y:(-r.y*.5+.5)*window.innerHeight,on:r.z<1&&Math.abs(r.x)<1.1&&Math.abs(r.y)<1.1}}shake(e){this.trauma=Math.min(1,this.trauma+e)}look(e,t,n){this.want.x=K(e),this.want.z=q(t),n&&(this.want.dist=n)}shower(t,n,r,i,a){let s=this.hand.at;for(let c=0;c<Math.min(5,i);c++)if(t===e.WATER||t===e.OIL||t===e.ACID||t===e.LAVA||t===e.FIRE){let n=ib.setHex(t===e.FIRE?0xffb040:o[t].color),r=t===e.LAVA||t===e.FIRE;for(let e=0;e<(r?1:3);e++)this.fx.add({x:s.x+Z(.18),y:s.y-.25,z:s.z+Z(.18),vx:Z(a*_2*1.4),vy:-2.5-Math.random()*2,vz:Z(a*_2*1.4),fall:9,drag:.1,life:.42,s0:r?.1:.075,s1:.05,r:n.r*(r?3:1.5)+.1,g:n.g*(r?2.4:1.5)+.12,b:n.b*(r?1.6:1.5)+.15,add:r?1:.35,kind:b3.SPARK})}else this.falls.length<160&&this.falls.push({mat:t,x:s.x+Z(.2),y:s.y-.2+Z(.15),z:s.z+Z(.2),vy:-1.5-Math.random()*1.5,to:this.game.chem.heightAt(n,r),rot:Math.random()*6})}tick(e){let t=this.game;this.play(e);let n=this.ground.extra;n.length=0;let r=1-t.light;if(t.s.kiln.busy>0&&(n.push({x:A.kiln.x,y:A.kiln.y+5,r:9,g:4,b:1}),Math.random()<.35&&this.fx.puff(K(A.kiln.x),2.75,q(A.kiln.y)-.12,5656665,.34,2,.45,1.2)),r>.2)for(let e of t.s.houses)e.tier>=0&&n.push({x:e.x+(128-e.x)*.12,y:e.y+(128-e.y)*.12,r:1.5*r,g:.8*r,b:.28*r});t.s.wonder.ready&&n.push({x:A.wonder.x,y:A.wonder.y,r:5,g:3.5,b:1.2}),t.s.avatar&&n.push({x:t.s.avatar.x,y:t.s.avatar.y,r:3+r*3,g:2.2+r*2,b:1+r});let i=t.s.possessed>=0?t.person(t.s.possessed):void 0;if(i){n.push({x:i.x,y:i.y,r:3,g:2.4,b:1});let e=Math.max(0,t.chem.heightAt(i.x,i.y));this.fx.add({x:K(i.x)+Z(.18),y:e+.95+Z(.1),z:q(i.y)+Z(.18),vy:.9,life:.9,s0:.15,s1:.02,r:3,g:2.3,b:.9,add:1,kind:b3.STAR,drag:0}),this.fx.add({x:K(i.x),y:e+.35,z:q(i.y),life:.12,s0:.75,s1:.75,r:.9,g:.65,b:.2,a:.5,add:1,drag:0})}this.ground.tick(),h4(this.cells,t),this.fx.tick(t.chem),this.places.tick(t);for(let e of t.clouds)if(e.t<6.6)for(let t=0;t<14;t++){let t=Math.random()*6.28,n=15*_2*Math.sqrt(Math.random());this.fx.add({x:K(e.x)+Math.cos(t)*n,y:6.6+Z(.5),z:q(e.y)+Math.sin(t)*n,vy:-13,vx:C2.uWind.value.x,drag:0,life:.42,s0:.24,s1:.24,r:.6,g:.78,b:1,a:.5,add:.4,kind:b3.STREAK})}if(t.blessing)for(let e=0;e<3;e++){let e=Math.random()*6.28,n=15*_2*Math.sqrt(Math.random()),r=t.chem.heightAt(t.blessing.x,t.blessing.y);this.fx.add({x:K(t.blessing.x)+Math.cos(e)*n,y:r+.1,z:q(t.blessing.y)+Math.sin(e)*n,vy:1.1,life:1.5,s0:.13,s1:.03,r:2.6,g:2.2,b:1,add:1,kind:b3.STAR,drag:0})}for(let e of t.s.people)e.act===`sleep`&&!e.indoors&&Math.random()<.012&&this.fx.add({x:K(e.x),y:t.chem.heightAt(e.x,e.y)+.4,z:q(e.y),vy:.35,vx:.15,life:1.6,s0:.05,s1:.13,r:.8,g:.9,b:1.2,a:.7,add:.8,kind:b3.ORB,drag:0});this.fireworks>0&&this.finale()}finale(){if(this.fireworks-=.05,this.showT-=.05,this.showT>0)return;let e=34-this.fireworks>24;this.showT=e?.16:.45+Math.random()*.4;let t=[3538826,0xffd21f,0xc77bff,0xff5a3c,5880063,0xfff4d6][Math.floor(Math.random()*6)],n=A.wonder,r=K(n.x)+Z(e?9:5),i=q(n.y)+Z(e?7:4),a=9+Math.random()*5;this.fx.burst(r,a,i,t,e?1.15:.85),this.onBurst?.(e),Math.random()<.5&&this.fx.burst(r,a,i,0xffffff,.4);for(let e=0;e<5;e++)this.ground.extra.push({x:y2(r),y:b2(i),r:4,g:4,b:4});this.fx.sparks(K(n.x),6,q(n.y),t,14,7,.06,.9)}onBurst=null;play(e){let t=this.game,n=this.fx,r=(e,n)=>Math.max(0,t.chem.heightAt(e,n));for(let t of e)if(t.k===`boom`)n.boom(K(t.x),r(t.x,t.y),q(t.y),t.r),this.shake(a4(t.r/16,.15,.75));else if(t.k===`strike`)n.bolt(K(t.x),r(t.x,t.y),q(t.y)),this.shake(.4);else if(t.k===`orb`){let e={x:K(t.x),y:r(t.x,t.y)+.9,z:q(t.y)};n.add({...e,vy:1.6,vx:Z(.5),vz:Z(.5),life:1.7,s0:.13,s1:.07,r:2.6,g:1.9,b:.7,add:1,kind:b3.ORB,home:()=>this.hand.at})}else if(t.k===`timber`)this.places.fell(t.id);else if(t.k===`work`){let e={chop:0xc99a62,hammer:0xffe0a0,pick:0x9ccb58,craft:0xffa24a,smash:0xb5b0c0,hit:0xff6a4a}[t.what];n.sparks(K(t.x),r(t.x,t.y)+(t.what===`craft`?.5:.35),q(t.y)+(t.what===`craft`?.9:0),e,t.what===`pick`?3:5,1.6,.04,.4)}else if(t.k===`found`){n.ring(K(t.x),r(t.x,t.y)+.2,q(t.y),0xffe38a,3.2,.9);for(let e=0;e<26;e++)n.add({x:K(t.x)+Z(.9),y:r(t.x,t.y)+.4,z:q(t.y)+Z(.9),vy:1+Math.random()*2,life:1.4+Math.random(),s0:.16,s1:.02,r:3,g:2.3,b:.8,add:1,kind:b3.STAR,home:e%2?()=>this.hand.at:null})}else if(t.k===`thud`){n.ring(K(t.x),r(t.x,t.y)+.06,q(t.y),0xe8dcc0,t.s*.035+.4,.4,.5);for(let e=0;e<Math.min(14,t.s/5);e++)n.puff(K(t.x)+Z(.4),r(t.x,t.y)+.1,q(t.y)+Z(.4),0xc9b48f,.3,.7,.45,.3);t.s>45&&this.shake(.25)}else if(t.k===`crack`)n.sparks(K(t.x),r(t.x,t.y)+.4,q(t.y),0xcfc9d8,24,4.5,.07,.8),this.shake(.15);else if(t.k===`splash`){n.ring(K(t.x),.08,q(t.y),0xe8fbff,1.8,.8);for(let e=0;e<16;e++)n.add({x:K(t.x),y:.1,z:q(t.y),vx:Z(1.4),vz:Z(1.4),vy:2+Math.random()*2.5,fall:8,life:.7,s0:.09,s1:.04,r:.8,g:.95,b:1,add:.3,kind:b3.SPARK})}else if(t.k===`death`)for(let e=0;e<12;e++)n.add({x:K(t.x)+Z(.15),y:r(t.x,t.y)+.3,z:q(t.y)+Z(.15),vy:.7+Math.random()*.5,life:2.4,s0:.12,s1:.2,r:.7,g:.85,b:1.2,a:.5,add:.9,drag:0});else if(t.k===`birth`||t.k===`strangers`)n.ring(K(t.x),r(t.x,t.y)+.1,q(t.y),0xffc0d8,1.6,.8),n.sparks(K(t.x),r(t.x,t.y)+.6,q(t.y),0xffb0d0,14,2,.06,.9);else if(t.k===`built`){for(let e=0;e<16;e++)n.puff(K(t.x)+Math.cos(e*.4)*1.1,r(t.x,t.y)+.1,q(t.y)+Math.sin(e*.4)*1.1,0xe6d6b4,.4,.8,.5,.3);n.sparks(K(t.x),r(t.x,t.y)+1.4,q(t.y),0xffe08a,18,2.6,.06,.9)}else if(t.k===`wrecked`){for(let e=0;e<20;e++)n.puff(K(t.x)+Z(.9),r(t.x,t.y)+Math.random(),q(t.y)+Z(.9),7035468,.6,1.4,.6,.5);this.shake(.3)}else if(t.k===`wolfdown`)for(let e=0;e<10;e++)n.puff(K(t.x)+Z(.3),r(t.x,t.y)+.3,q(t.y)+Z(.3),6119792,.35,.9,.6,.8);else if(t.k===`gate`){this.shake(1);for(let e=0;e<40;e++)n.puff(K(A.gate.x)+Z(1.6),r(A.gate.x,A.gate.y)+Math.random()*2,q(A.gate.y)+Z(1.6),0xa29aa8,.9,2.2,.6,.6)}else if(t.k===`era`){this.hand.dressFor(t.era);let e=A.totem;n.ring(K(e.x),r(e.x,e.y)+.2,q(e.y),0xffe9a8,9,1.4),n.ring(K(e.x),r(e.x,e.y)+.25,q(e.y),0xffffff,6,1),n.flash=.35;for(let t=0;t<90;t++){let i=t*2.4;n.add({x:K(e.x)+Math.cos(i)*.4,y:r(e.x,e.y)+.5,z:q(e.y)+Math.sin(i)*.4,vx:Math.cos(i)*3,vz:Math.sin(i)*3,vy:3+Math.random()*4,life:1.6+Math.random(),s0:.2,s1:.03,r:3,g:2.3,b:.9,add:1,kind:b3.STAR,drag:1})}this.shake(.35)}else if(t.k===`cast`){let e={rain:0xbfe0ff,bless:0xffe08a,wind:0xeafcff,raise:0xc9a870,sink:9071176,frost:0xbfeaff,star:0xffb35a,avatar:0xffe6a0}[t.id]??0xffffff;if(n.ring(K(t.x),r(t.x,t.y)+.12,q(t.y),e,t.id===`avatar`?5:3,.6),this.hand.press=1,t.id===`wind`)for(let e=0;e<46;e++){let e=Z(2.4),i=-2-Math.random()*2;n.add({x:K(t.x)+t.dx*i-t.dy*e,y:r(t.x,t.y)+.2+Math.random()*1.1,z:q(t.y)+t.dy*i+t.dx*e,vx:t.dx*(8+Math.random()*5),vz:t.dy*(8+Math.random()*5),life:.55+Math.random()*.4,s0:.1,s1:.32,r:1,g:1,b:1,a:.22,drag:1.1})}if(t.id===`frost`)for(let e=0;e<50;e++)n.add({x:K(t.x)+Z(2.6),y:r(t.x,t.y)+Math.random()*1.6,z:q(t.y)+Z(2.6),vy:-.4,life:1.2+Math.random(),s0:.09,s1:.03,r:1.4,g:1.9,b:2.4,add:.8,kind:b3.STAR});if(t.id===`raise`||t.id===`sink`){this.shake(.3);for(let e=0;e<18;e++)n.puff(K(t.x)+Z(1.7),r(t.x,t.y)+.1,q(t.y)+Z(1.7),0xb59a72,.5,1,.45,.4)}if(t.id===`avatar`&&(this.shake(.5),n.flash=.25,n.sparks(K(t.x),r(t.x,t.y)+.6,q(t.y),e,60,6,.08,1.2)),t.id===`star`){this.shake(.6);for(let e=0;e<30;e++)n.add({x:K(t.x)+e*.28,y:r(t.x,t.y)+e*.5,z:q(t.y)-e*.2,life:.35+e*.02,s0:.6-e*.012,s1:.1,r:3,g:1.8,b:.7,add:1})}}else t.k===`finale`&&(this.fireworks=34,this.showT=1.2,this.look(A.wonder.x-9,A.wonder.y+8,33))}update(e,t){let n=this.game,r=n.s;this.time+=e,C2.uTime.value=this.time,C2.uWind.value.x+=(n.chem.windX-C2.uWind.value.x)*Math.min(1,e*1.5),C2.uWind.value.y+=(n.chem.windY-C2.uWind.value.y)*Math.min(1,e*1.5);let i=n.light,a=n.phase,o=Math.max(0,1-Math.abs(a-.63)/.11)+Math.max(0,1-Math.abs((a+.5)%1-.5)/.07)*.8;C2.uNight.value=1-i;let s=T6(T6(eb,E6,i),tb,Math.min(1,o)*.6),c=this.scene.fog;c.color.setRGB(s[0]*.62,s[1]*.7,s[2]*.8),this.scene.background=c.color;let l=a/.68*Math.PI,u=a<.68,d=u?Math.cos(l)*.85:.45,f=u?.55+Math.sin(l)*.55:.9,p=T6(T6([.4,.55,1.05],[1,.95,.84],i),[1.25,.62,.36],Math.min(1,o)*.75);this.sun.color.setRGB(p[0],p[1],p[2]),this.sun.intensity=.75+2.5*i+o*.5,this.hemi.color.setRGB(s[0]*.7+.22,s[1]*.7+.24,s[2]*.7+.3),this.hemi.groundColor.setRGB(.42,.32,.3),this.hemi.intensity=.5+1*i+o*.15,this.post.final.uniforms.tint.value.set(1+o*.06,1,1+(1-i)*.08),this.post.final.uniforms.night.value=1-i,this.want.x=a4(this.want.x,-27,27),this.want.z=a4(this.want.z,-27,27),this.want.dist=a4(this.want.dist,7.5,58);let m=1-Math.exp(-e*11);this.rig.x+=(this.want.x-this.rig.x)*m,this.rig.z+=(this.want.z-this.rig.z)*m,this.rig.dist+=(this.want.dist-this.rig.dist)*m,this.rig.yaw+=(this.want.yaw-this.rig.yaw)*m;let h=a4((this.rig.dist-7)/45,0,1),g=.72+h*.34,_=this.rig.dist,v=this.rig.yaw,y=Math.max(.6,n.chem.heightAt(y2(this.rig.x),b2(this.rig.z)));this.trauma=Math.max(0,this.trauma-e*1.3);let b=this.trauma**2*this.shakeLevel,x=this.time*21,S=e=>Math.sin(x*1.1+e*7)*.6+Math.sin(x*2.3+e*13)*.4;this.cam.position.set(this.rig.x+Math.sin(v)*Math.cos(g)*_,y+Math.sin(g)*_,this.rig.z+Math.cos(v)*Math.cos(g)*_),this.cam.lookAt(this.rig.x,y,this.rig.z),this.cam.rotateX(S(1)*b*.03),this.cam.rotateY(S(2)*b*.03),this.cam.rotateZ(S(3)*b*.04),this.cam.updateMatrixWorld(),c.near=_+26,c.far=_+120;let C=a4(_*.62,9,30),w=this.sun.shadow.camera,T=C*2/this.sun.shadow.mapSize.x*4;w.right!==C&&(w.left=-C,w.right=C,w.top=C,w.bottom=-C,w.near=1,w.far=90,w.updateProjectionMatrix());let E=Math.round(this.rig.x/T)*T,D=Math.round((this.rig.z-h*3)/T)*T;this.sun.target.position.set(E,1,D),this.sun.target.updateMatrixWorld(),this.sun.position.set(E+d*34,1+f*40,D+16),this.post.final.uniforms.lens.value=this.quality>0?.85-h*.25:0,this.loads.begin(),this.falls=this.falls.filter(t=>(t.vy-=14*e,t.y+=t.vy*e,t.rot+=e*9,t.y<t.to+.05?(Math.random()<.3&&this.fx.puff(t.x,t.to+.05,t.z,0xd8c6a2,.16,.4,.4,.2),!1):(this.loads.push(t.mat,t.x,t.y,t.z,t.rot,0,.85),!0)));let O=n.scoop;if(O)for(let e=0;e<Math.min(9,1+O.n/7);e++)this.loads.push(O.mat,this.hand.at.x+Math.cos(e*2.4)*.09*Math.sqrt(e),this.hand.at.y-.24-e%3*.05,this.hand.at.z+Math.sin(e*2.4)*.09*Math.sqrt(e),e*1.3,0,.9);this.folk.update(n,t,this.time,e,this.loads,r.possessed),this.loads.end(),this.places.update(n,e,t),this.hand.update(e,v,Math.max(0,n.chem.heightAt(y2(this.hand.target.x),b2(this.hand.target.z))),this.time),C2.uHand.value.set(this.hand.at.x,this.hand.at.y-.4,this.hand.at.z,this.hand.group.visible?.22+(1-i)*.5:0),this.fx.update(e),this.post.final.uniforms.uFlash.value=this.fx.flash*this.flashLevel;let k=this.beaconAt;if(this.beacon.visible=!!k,k){let e=1+Math.sin(this.time*3.5)*.06;this.beacon.position.set(K(k.x),Math.max(0,n.chem.heightAt(k.x,k.y))+.16,q(k.y)),this.beacon.scale.setScalar(k.r*_2*e)}}aim(e,t,n,r,i){this.marker.visible=i,this.marker.position.set(K(e),Math.max(0,this.game.chem.heightAt(e,t))+.1,q(t)),this.marker.scale.setScalar(Math.max(.2,n*_2)),this.marker.material.color.setHex(r)}arrow(e){let t=e?Math.hypot(e.dx,e.dy):0;this.dart.visible=t>1.5,!e||t<=1.5||(this.dart.position.set(K(e.x),Math.max(0,this.game.chem.heightAt(e.x,e.y))+.22,q(e.y)),this.dart.rotation.set(0,Math.atan2(e.dx,e.dy),0),this.dart.scale.set(1,1,Math.min(18,t)*_2*.5+.8))}render(){this.r.info.reset(),this.post.render(this.scene,this.cam)}},rb=new H,ib=new W,ab=`handmade-world-save`,ob=document.getElementById(`view`),Q=new nb(ob),sb=new un;{let t=Q.r,n=Object.values(e).filter(t=>t&&o[t]&&o[t].kind!==`liquid`&&t!==e.FIRE&&t!==e.TREE&&t!==e.FOOD&&t!==e.DRINK),r=new Ec,i=new p4(588,!1),a=.75,s=.95;r.add(i.group,new eh(0xffffff,0xb59a86,1.9));let c=new hh(0xfff0dc,2.6);c.position.set(-2,4,2.5),r.add(c),i.begin(),n.forEach((e,t)=>{let n=(t%7-3)*s,r=(Math.floor(t/7)-3)*(s/Math.sin(a))+34;[[-.17,0,.03],[.17,0,.05],[0,0,.22],[.02,0,-.18],[-.08,.17,.02],[.1,.16,.07],[.01,.31,.04]].forEach((t,a)=>i.push(e,n+t[0],t[1],r+t[2],a*1.7+.4,0,1.12,.5))}),i.end();let l=new ph(-7*s/2,7*s/2,7*s/2,-7*s/2,.1,60);l.position.set(0,.13+Math.sin(a)*30,34+Math.cos(a)*30),l.lookAt(0,.13,34);let u=new ds(616,616,{samples:4}),d=new Uint8Array(1517824),f=t.getClearAlpha(),p=t.getClearColor(new W);t.setRenderTarget(u),t.setClearColor(0,0),t.clear(),t.render(r,l),t.readRenderTargetPixels(u,0,0,616,616,d),t.setRenderTarget(null),t.setClearColor(p,f),u.dispose();let m=document.createElement(`canvas`);m.width=m.height=88;let h=m.getContext(`2d`,{willReadFrequently:!0}),g=h.createImageData(88,88),_=Uint8Array.from({length:256},(e,t)=>Math.round(255*(t/255)**(1/2.2)));n.forEach((e,t)=>{let n=t%7*88,r=Math.floor(t/7)*88;for(let e=0;e<88;e++)for(let t=0;t<88;t++){let i=((615-(r+e))*616+n+t)*4,a=(e*88+t)*4,o=d[i+3];for(let e=0;e<3;e++)g.data[a+e]=_[o?Math.min(255,Math.round(d[i+e]*255/o)):0];g.data[a+3]=o}h.putImageData(g,0,0),S4.set(e,m.toDataURL())})}var $=new yt(4),cb=new _n,lb=1,ub=1,db=!1,fb=`hand`,pb=`hand`,mb={x:128,y:130,h:0},hb=!1,gb=null,_b=!1,vb={x:0,y:0},yb={x:0,y:0},bb=0,xb=0,Sb=[],Cb=e=>{$.s.tips.includes(`did-${e}`)||$.s.tips.push(`did-${e}`)},wb=e=>N.some(t=>t.id===e),Tb=e=>P.some(t=>t.id===e);function Eb(){try{return localStorage.setItem(ab,tn($)),!0}catch{return!1}}function e8(e){$=e,cb=new _n,gb=null,_b=hb=!1,Q.setGame($),$.s.wonder.lit&&!$.s.won&&($.s.wonder.lit=0),t8(`hand`),Q.look(A.hearth.x,A.hearth.y+4,27),Q.beaconAt=null}function t8(e){e!==fb&&(wb(fb)||fb===`hand`)&&(pb=fb),fb=e,o8.setTool(e)}function n8(e){lb&&(ub=lb),lb=e,o8.speed(e)}function r8(e){$.events.push({k:`refuse`,why:e}),o8.cant(fb)}function i8(e){sb.start();let t=!!$.s.avatar||$.s.possessed>=0;(e===`possess`||e===`avatar`)&&t?$.leave():(e!==`hand`&&$.scoop&&a8(),e===fb&&e!==`hand`?(t8(`hand`),sb.click()):(sb.click(`pick`),t8(e)))}function a8(){for(let e=0;e<80&&$.scoop;e++)$.pourScoop(mb.x,mb.y,R);$.scoop=null}var o8=new r3({pick:i8,click:e=>sb.click(e),advance:()=>{$.advance()&&Eb()},speed:e=>{sb.click(),n8(e)},leave:()=>$.leave(),smash:c8,hasten:e=>{$.hasten(e)?sb.click(`pick`):o8.cant(e)},steer:(e,t)=>{s8={x:e,y:t}},look:(e,t)=>Q.look(e,t),changed:l8,exportSave:()=>tn($),restart:()=>{try{localStorage.removeItem(ab)}catch{}e8(new yt(Date.now()%1e5+1)),Eb(),Q.look(128,130,24)},importSave:e=>{try{return e8(nn(e)),Eb(),null}catch{return`That file is not a Handmade World save.`}},begin:e=>{sb.start(),e&&(e8(new yt(Date.now()%1e5+1)),Eb()),db=!0,Q.look(A.hearth.x+4,A.hearth.y+7,25),$.s.time<20&&o8.banner(te[$.s.era].name,te[$.s.era].opening)}}),s8={x:0,y:0};function c8(){$.stomp()&&Q.shake(.3)}function l8(){Q.shakeLevel=on.shake,Q.flashLevel=on.flash,sb.levels(),on.quality!==`auto`&&on.quality!==Q.quality&&Q.setQuality(on.quality)}var u8=new w4(ob,{any:()=>sb.start(),move:(e,t)=>{mb=Q.pick(e,t),hb&&(yb={x:mb.x-vb.x,y:mb.y-vb.y},Sb.push({x:mb.x,y:mb.y,t:performance.now()}),Sb.length>12&&Sb.shift())},down:(e,t)=>{if(db){if(mb=Q.pick(e,t),hb=!0,vb={x:mb.x,y:mb.y},yb={x:0,y:0},Sb.length=0,Q.hand.press=.6,fb===`hand`){let e=$.scoop?null:$.pickAt(mb.x,mb.y,o8.touch?4.5:3.2);e&&$.grab(e)?(gb=e,Cb(`grab`),sb.grab(),e.kind!==`boulder`&&sb.yelp(e.kind)):$.scoop?_b=!1:(_b=$.gather(mb.x,mb.y,R))&&(Cb(`scoop`),sb.grab())}else if(fb===`possess`){let e=$.pickAt(mb.x,mb.y,6);if(e?.kind===`person`){if($.possess(e.id)){Cb(`body`),sb.click(`pick`),t8(`hand`);let t=$.person(e.id);Q.look(t.x,t.y,15)}else o8.cant(fb)}else r8(`Point at one of your people.`);hb=!1}else fb===`avatar`?($.embody(mb.x,mb.y)?(Cb(`body`),t8(`hand`),Q.look($.s.avatar.x,$.s.avatar.y,21)):o8.cant(fb),hb=!1):Tb(fb)&&fb!==`wind`?(d8(1,0),hb=!1):wb(fb)&&(($.s.charge[fb]??0)<1?r8(`Empty. Give it a moment.`):($.tap(),f8()))}},up:()=>{if(hb){if(hb=!1,gb){let e=performance.now(),t=Sb.find(t=>e-t.t<110),n=Sb.at(-1),r=0,i=0;if(t&&n&&n.t>t.t){let a=(e-t.t)/1e3;r=(n.x-t.x)/Math.max(.03,a),i=(n.y-t.y)/Math.max(.03,a)}$.letGo(gb,r,i),sb.letGo(Math.hypot(r,i)>14),gb=null}else if(fb===`wind`){let e=Math.hypot(yb.x,yb.y);e>2?d8(yb.x/e,yb.y/e):r8(`Drag, then let go, to aim the wind.`)}_b=!1}},cancel:()=>{gb&&=($.letGo(gb,0,0),null),_b=hb=!1},pan:(e,t)=>{let n=Q.rig.dist*.00125*(900/Math.max(420,innerHeight)),r=Math.cos(Q.rig.yaw),i=Math.sin(Q.rig.yaw);Q.want.x-=(e*r+t*i)*n,Q.want.z-=(-e*i+t*r)*n*1.2},zoom:(e,t,n)=>{let r=Q.pick(t,n),i=Q.want.dist;Q.want.dist=Math.max(7.5,Math.min(58,i*e));let a=1-Q.want.dist/i;a>0&&(Q.want.x+=(K(r.x)-Q.want.x)*a,Q.want.z+=(q(r.y)-Q.want.z)*a)},turn:e=>{Q.want.yaw-=e},back:()=>{$.scoop&&a8(),fb!==`hand`&&(t8(`hand`),sb.click())},key:e=>{if(e===`escape`)o8.busy&&db?o8.open(null):$.s.avatar||$.s.possessed>=0?$.leave():t8(`hand`);else if(!(!db||o8.busy&&!`rt`.includes(e))){if(e===` `)$.s.avatar?c8():n8(lb?0:ub);else if(e===`f`)n8(lb===3?1:3);else if(e===`h`)i8(`hand`);else if(e===`p`)i8(`possess`);else if(e===`o`)i8(`avatar`);else if(e===`r`)o8.open(o8.busy?null:`book`);else if(e===`t`)o8.open(o8.busy?null:`stores`);else{let t=o8.byKey(e);t&&i8(t)}}}});function d8(e,t){let n=fb;$.cast(n,n===`wind`?vb.x:mb.x,n===`wind`?vb.y:mb.y,e,t)?(bb=.45,Cb(n),t8(wb(pb)||pb===`hand`?pb:`hand`)):o8.cant(n)}function f8(){if(hb){if(gb)$.thing(gb)&&$.carry(gb,mb.x,mb.y,9)||(gb=null);else if(fb===`hand`){if(_b)$.gather(mb.x,mb.y,R);else if($.scoop){let e=$.scoop.mat,t=$.pourScoop(mb.x,mb.y,R);t&&(Q.shower(e,mb.x,mb.y,t,2.2),sb.pour(e))}}else if(wb(fb)){let e=N.find(e=>e.id===fb),t=$.pour(fb,mb.x,mb.y,R);t&&(Q.shower(e.mat,mb.x,mb.y,t,e.spread),sb.pour(e.mat))}}}function p8(){return bb>0?`fist`:gb?`hold`:fb===`hand`?$.scoop?hb&&!_b?`pour`:`hold`:hb?`grab`:`open`:wb(fb)?hb?`pour`:`pinch`:fb===`wind`?`blow`:`point`}Q.onBurst=e=>sb.firework(e);var m8=performance.now(),h8=0,g8=0,_8=0,v8=0,y8=0,b8=``,x8=0,S8=!1,C8=!1,w8=[];function T8(e){requestAnimationFrame(T8);let t=(e-m8)/1e3;m8=e,E8||ex(e,t)}var E8=!1;function ex(e,t){let n=Math.min(.1,t),r=u8.axis(),i=Q.rig.yaw,a=!!$.s.avatar||$.s.possessed>=0,o=r.x||s8.x,s=r.y||s8.y,c=Math.cos(i),l=Math.sin(i),u=o*c+s*l,d=-o*l+s*c;if(a){$.steer.x=u,$.steer.y=d;let e=$.s.avatar??$.person($.s.possessed);e&&(Q.want.x=K(e.x),Q.want.z=q(e.y))}else if(db){let e=Q.rig.dist*.85*n;Q.want.x+=u*e,Q.want.z+=d*e}db?(u8.keys.has(`q`)&&(Q.want.yaw-=n*1.6),u8.keys.has(`e`)&&(Q.want.yaw+=n*1.6)):(Q.want.yaw=Math.sin(e*6e-5)*.5,Q.want.x=.5,Q.want.z=.5,Q.want.dist=23),u8.over&&(hb||a||!db||u||d||Math.abs(Q.want.x-Q.rig.x)>.01||Math.abs(Q.want.dist-Q.rig.dist)>.01)&&(mb=Q.pick(u8.x,u8.y));let f=db?lb:0;h8+=n*f;let p=0;for(;h8>=.05&&p<10;){h8-=R,p++,db&&f8(),$.step();for(let e of $.events)w8.push(e);$.events.length=0}if(p===10&&(h8=0),!f){for(let e of $.events)w8.push(e);$.events.length=0}let m=p>0&&!S8&&n<.03;if(S8=m,m&&(C8=!0),!m&&(p||w8.length||C8)){if(C8=!1,Q.tick(w8),db)for(let e of w8)o8.event($,e),sb.event(e),e.k===`gift`&&fb===`hand`&&(pb=`hand`);w8.some(e=>e.k===`finale`)&&(t8(`hand`),$.leave(),o8.show(!0),setTimeout(()=>o8.show(!1),36e3)),w8.length=0}bb-=n;let h=Q.hand;h.pose=p8(),h.group.visible=db&&(u8.over||!o8.touch)&&!(o8.touch&&!hb&&!gb),h.target.set(K(mb.x),0,q(mb.y)),h.height=gb?2.25:0,gb&&!f&&$.carry(gb,mb.x,mb.y,9);let g=N.find(e=>e.id===fb),_={rain:15,bless:15,lightning:4,raise:9,sink:9,frost:11,star:9,possess:5,avatar:4,wind:6},v=fb===`possess`||fb===`hand`&&!$.scoop?$.pickAt(mb.x,mb.y,fb===`possess`?6:3.2):null,y=v&&!gb?$.thing(v):null;if(Q.aim(y?y.x:mb.x,y?y.y:mb.y,y?v.kind===`boulder`?4:2.6:g?g.spread+.8:_[fb]??2,y?0xffd76a:g&&($.s.charge[fb]??0)<1?0xff7d6b:0xfff2cf,db&&h.group.visible&&!gb),Q.arrow(hb&&fb===`wind`?{x:vb.x,y:vb.y,dx:yb.x,dy:yb.y}:null),Q.update(n,f?h8/R:1),Q.render(),sb.ear.x=Q.rig.x*4+128,sb.ear.y=Q.rig.z*4+128,sb.ear.dist=Q.rig.dist,sb.frame($,n,db&&f>0),o8.frame($,n),db){let e=[];if(Q.rig.dist<42){for(let t of $.s.people)if(t.think&&!t.indoors&&!t.held&&e.length<14){let n=Q.screen(t.px,t.py,1.15);n.on&&e.push({x:n.x,y:n.y,k:t.think,key:t.id})}}o8.signs(e),(x8+=n)>.08&&(x8=0,o8.label(u8.over&&!hb&&!o8.busy&&!o8.touch?o8.describe($,mb.x,mb.y):``,u8.x,u8.y))}if((g8+=n)>.2&&(g8=0,o8.slow($)),db&&(_8+=n)>.5){let e=cb.look($,_8*+!!f);_8=0,o8.tip(e),Q.beaconAt=e?.at&&on.tips?e.at:null}if(db&&(xb+=n)>20&&!document.hidden){xb=0;let e=$.s.time.toFixed(1);if(e!==b8){b8=e;let t=window.requestIdleCallback;t?t(()=>Eb()):Eb()}}on.quality===`auto`&&!E8&&e>6e3&&t<.25&&(v8++,(y8+=t)>3&&(y8/v8>1/52&&Q.quality>0&&Q.setQuality(Q.quality-1),y8=v8=0))}addEventListener(`resize`,()=>Q.resize()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&db&&Eb(),sb.quiet(document.hidden)}),addEventListener(`pagehide`,()=>{db&&Eb()});var tx=null;try{tx=localStorage.getItem(ab)}catch{}var nx=!1;if(tx)try{e8(nn(tx)),nx=!0}catch{console.warn(`The saved world could not be read, so a new one was started.`)}var rx=new URLSearchParams(location.search);if(!nx){let e=new yt(4),t=Number(rx.get(`skip`)??0);if(t){let n=new St(e);for(let r=0;r<t*20;r++)n.step(),e.step(),e.events.length=0}e8(e)}l8(),n8(1),Q.resize(),o8.frame($,0),o8.slow($),o8.title(!0,nx?`${te[$.s.era].name}, day ${$.day}`:null),requestAnimationFrame(T8),Object.assign(window,{hw:{get g(){return $},view:Q,ui:o8,sound:sb,M:e,use:e8,Bot:St,Game:yt,loadGame:nn,saveGame:tn,setSpeed:n8,store:Eb,push:function(e,t=30){E8=!0;for(let n=0;n<Math.round(e*t);n++)ex(performance.now(),1/t)}}});