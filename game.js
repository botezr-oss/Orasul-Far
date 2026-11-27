function $(i){return document.getElementById(i)}
var CH={
matei:{n:"Matei",r:"marinarul",d:"Puternic. Mută obiecte grele și rotește robinete ruginite.",col:0x2f5d9a,skin:0xe0b48f,pants:0x28303c},
ana:{n:"Ana",r:"mecanica",d:"Pricepută. Rotește robinete, repară mecanisme, pornește generatoare.",col:0xd9782b,skin:0xf0c8a0,pants:0x3b3040},
dan:{n:"Dan",r:"cățărătorul",d:"Agil. Urcă oriunde, fără scară.",col:0x3f9a5a,skin:0xc99a73,pants:0x3a3a2e}};
var VEH={foot:{n:"Pe jos",e:"🚶",sp:4,p:0},barca:{n:"Barcă",e:"🚤",sp:5,p:0},duba:{n:"Dubiță",e:"🚐",sp:12,p:0},moto:{n:"Motocicletă",e:"🏍️",sp:15,p:0},bici:{n:"Bicicletă",e:"🚲",sp:7,p:150},scuter:{n:"Scuter",e:"🛵",sp:11,p:300},masina:{n:"Mașină sport",e:"🏎️",sp:20,p:800}};
var OUT={base:{n:"Echipament de bază",c:null,p:0},rosu:{n:"Geacă roșie",c:0xb23a3a,p:80},negru:{n:"Geacă neagră",c:0x2a2a30,p:120},gri:{n:"Costum gri",c:0x7d8794,p:200}};
var ITEMS={cheie:"Cheie de alamă",scara:"Scară de lemn",ulei:"Bidon cu ulei",lentila_c:"Lentilă crăpată",lentila:"Lentila reparată",canistra:"Canistră cu motorină",sig:"Siguranță nouă",cablu:"Cablu de antenă",baterie:"Baterie"};
var ART={moneda:{n:"Monedă romană veche",v:40},ceas:{n:"Ceas de buzunar",v:70},busola:{n:"Busolă de alamă",v:55},sticla:{n:"Sticlă cu mesaj",v:30},statueta:{n:"Statuetă de bronz",v:90},harta:{n:"Hartă veche",v:60},medalion:{n:"Medalion de argint",v:110}};
var LOOT={"0.hol":[{t:"box",c:8}],"0.gradina":[{t:"box",c:6,a:"sticla"}],"0.pivnita":[{t:"chest",c:25,a:"medalion"},{t:"box",c:10,a:"moneda"}],"0.pod":[{t:"chest",c:20,a:"harta"},{t:"box",c:12}],"0.turn":[{t:"box",c:15,a:"busola"}],
"1.hangar":[{t:"box",c:10,a:"moneda"}],"1.tablou":[{t:"chest",c:22,a:"ceas"}],"1.gen":[{t:"box",c:12}],
"2.start":[{t:"box",c:9,a:"sticla"}],"2.base":[{t:"chest",c:30,a:"statueta"},{t:"box",c:8}],"2.antena":[{t:"box",c:14,a:"busola"}]};
function LT(){return LOOT[st.m+"."+st.scene]||[]}
function lootId(i){return st.m+"."+st.scene+"."+i}
function artU(){var u=[];st.art.forEach(function(a){if(u.indexOf(a)<0)u.push(a)});return u}
function cnt(a){return st.art.filter(function(x){return x===a}).length}
function artL(){var u=artU();return u.length?u.map(function(a){return '<li>'+ART[a].n+(cnt(a)>1?' ×'+cnt(a):'')+'</li>'}).join(""):'<li>Niciunul încă</li>'}
function h(x){return st.inv.indexOf(x)>-1}
function w(){var a=[].slice.call(arguments);return function(){return a.indexOf(st.who)>-1}}
var back=function(id,t){return {t:t||"Înapoi",go:id}};
var MS=[
{n:"Farul de la Capul Vântului",lead:"matei",veh:"barca",pay:100,s0:"start",
Q:[["ulei","Găsește uleiul pentru lampă"],["lentila","Repară lentila farului"],["fin","Aprinde farul"]],
S:{
start:{t:"Sosirea",v:"tower",p:["Barca vă lasă pe stâncă și se pierde în ceață. Farul e stins de câteva săptămâni. Pe ușă e prins un bilet: „Fără lumină, vaporul nu mai găsește portul. Aveți o singură noapte.”","Sunteți trei: Matei, Ana și Dan. Alegeți cine acționează."],c:[{t:"Intrați în hol",go:"hol"}]},
hol:{t:"Holul casei",v:"door",p:["Un hol îngust, cu podele scârțâitoare. O scară spiralată duce spre turn. În stânga e ușa pivniței, deasupra e o trapă spre pod, iar prin spate se vede grădina."],x:{dan:"Dan măsoară trapa din ochi. Pare la îndemâna lui."},
c:[{t:"Ieși în grădină",go:"gradina"},
{t:"Coboară în pivniță",go:"pivnita",ok:function(){return h("cheie")},lock:"Pivnița e încuiată. Ai nevoie de o cheie."},
{t:"Urcă în pod",go:"pod",k:function(){return st.who==="dan"&&!h("scara")?"climb":"walk"},ok:function(){return h("scara")||st.who==="dan"},lock:"Trapa e prea sus. Ai nevoie de o scară sau de cineva agil."},
{t:"Urcă în turn",go:"turn"}]},
gradina:{t:"Grădina",v:"stone",vh:"cheie",p:["Vântul face să zornăie un clopoțel rupt. Lângă gard e o piatră mare, cu pământul dat la o parte. În fund se vede o magazie."],
c:[{t:"Ridică piatra",k:"lift",give:"cheie",hide:"cheie",ok:w("matei"),lock:"Piatra e prea grea pentru {n}. Matei ar putea s-o miște.",note:"Matei ridică piatra. Dedesubt e o cheie de alamă."},
{t:"Intră în magazie",k:"take",give:"scara",hide:"scara",note:"{n} găsește în magazie o scară de lemn, încă solidă."},back("hol","Înapoi în hol")]},
pivnita:{t:"Pivnița",v:"barrel",p:["Miroase a sare și a fier vechi. În colț e un butoi cu robinet. Pe perete scrie cu cretă: „Uleiul, nu apa.”"],
c:[{t:"Deschide robinetul butoiului",k:"turn",give:"ulei",hide:"ulei",ok:w("matei","ana"),lock:"Robinetul e ruginit și {n} nu îl poate roti. Matei sau Ana ar reuși.",note:"{n} rotește robinetul cu un scrâșnet și umple un bidon cu ulei curat."},back("hol","Înapoi în hol")]},
pod:{t:"Podul",v:"chest",vo:["lentila_c","lentila"],p:["Sub acoperiș e praf și lumină cenușie. Printre lăzi vechi stă un cufăr cu încuietoarea deja forțată."],
c:[{t:"Deschide cufărul",k:"open",give:"lentila_c",show:function(){return !h("lentila_c")&&!h("lentila")},note:"{n} scoate din flanel lentila farului. E crăpată, dar piesa centrală e întreagă."},
{t:"Repară lentila",k:"repair",give:"lentila",take:"lentila_c",show:function(){return h("lentila_c")},ok:w("ana"),lock:"Doar Ana se pricepe la așa ceva.",note:"Ana lipește crăpătura cu rășină și șlefuiește sticla. Lentila e din nou bună."},back("hol","Înapoi în hol")]},
turn:{t:"Turnul",v:"lamp",p:["Sus, lampa farului stă goală, cu mecanismul rece. Marea se aude de jos, tot mai agitată."],x:{dan:"Dan vede de aici luminile unui vapor care caută portul."},
c:[{t:"Aprinde farul",k:"light",go:"final",ok:function(){return h("ulei")&&h("lentila")},lock:"Nu poți aprinde farul. Îți lipsesc uleiul și lentila reparată."},back("hol","Coboară în hol")]},
final:{t:"Lumina",v:"tower",p:["Uleiul curge în lampă, lentila se așază la locul ei, iar mecanismul pornește. O rază lungă taie ceața și se rotește peste apă.","Departe răsună o sirenă. Vaporul a găsit portul."],c:[]}}},
{n:"Generatorul clinicii",lead:"ana",veh:"duba",pay:150,s0:"start",
Q:[["canistra","Umple canistra cu motorină"],["sig","Găsește o siguranță nouă"],["fin","Repornește generatorul"]],
S:{
start:{t:"Curtea clinicii",v:"door",p:["Dubița oprește în fața clinicii din port. Furtuna a întrerupt curentul și aparatele sunt moarte. Generatorul e în hangarul din spate."],c:[{t:"Intră în hangar",go:"hangar"}]},
hangar:{t:"Hangarul",v:"barrel",p:["Un hangar rece, cu butoaie de motorină. Robinetul e strâns de rugină."],
c:[{t:"Umple canistra",k:"turn",give:"canistra",hide:"canistra",ok:w("matei","ana"),lock:"Robinetul e prea strâns pentru {n}. Matei sau Ana ar reuși.",note:"{n} umple canistra cu motorină."},{t:"Mergi la tablouri",go:"tablou"},{t:"Mergi la generator",go:"gen"}]},
tablou:{t:"Camera tablourilor",v:"chest",vo:["sig"],p:["Pe un raft, între cabluri, stă o cutie metalică de piese."],
c:[{t:"Deschide cutia",k:"open",give:"sig",hide:"sig",note:"{n} găsește o siguranță nouă în cutie."},back("hangar")]},
gen:{t:"Generatorul",v:"lamp",p:["Generatorul stă cu capacul deschis. Are nevoie de combustibil și de o siguranță nouă."],
c:[{t:"Repornește generatorul",k:"light",go:"final",ok:function(){return h("canistra")&&h("sig")&&st.who==="ana"},lock:"Doar Ana îl poate porni, și îi trebuie canistra plină și siguranța."},back("hangar")]},
final:{t:"Curent",v:"door",p:["Generatorul pornește cu un zumzet adânc. Clinica se luminează, aparatele pornesc pe rând, iar în sala de așteptare se aud aplauze."],c:[]}}},
{n:"Antena de pe deal",lead:"dan",veh:"moto",pay:200,s0:"start",
Q:[["cablu","Eliberează cablul de sub bolovan"],["baterie","Ia bateria din dulap"],["fin","Repornește semnalul"]],
S:{
start:{t:"Poteca",v:"stone",vh:"cablu",p:["Motocicleta urcă pe poteca de pe deal. Antena radio a rămas fără semnal, iar un bolovan blochează poteca peste cablul principal."],
c:[{t:"Ridică bolovanul",k:"lift",give:"cablu",hide:"cablu",ok:w("matei"),lock:"Bolovanul e prea greu pentru {n}. Matei l-ar muta.",note:"Matei ridică bolovanul. Cablul de dedesubt e întreg."},{t:"Mergi la baza antenei",go:"base",ok:function(){return h("cablu")},lock:"Poteca e blocată de bolovan."}]},
base:{t:"Baza antenei",v:"chest",vo:["baterie"],p:["La baza antenei e un dulap metalic cu echipamente."],
c:[{t:"Deschide dulapul",k:"open",give:"baterie",hide:"baterie",note:"{n} scoate o baterie încărcată."},{t:"Mergi la antenă",go:"antena"}]},
antena:{t:"Antena",v:"tower",p:["Antena se ridică în noapte. Echipamentul de pe vârf trebuie legat cu cablul și alimentat cu bateria."],
c:[{t:"Urcă pe antenă",k:"climb",go:"final",ok:function(){return st.who==="dan"&&h("cablu")&&h("baterie")},lock:"Doar Dan se cațără sus, și are nevoie de cablu și baterie."},back("base")]},
final:{t:"Semnal",v:"tower",p:["Dan leagă cablul și bateria, iar lumina de pe vârf se aprinde. Semnalul pleacă peste oraș și rețeaua se trezește."],c:[]}}}
];
function fresh(){return {mode:"menu",m:0,scene:"",inv:[],who:"matei",coins:0,done:[0,0,0],veh:["foot"],cur:"foot",out:{matei:"base",ana:"base",dan:"base"},ownO:["base"],narr:true,lang:"en",gender:"female",voice:"",skip:!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches),pos:{x:0,z:2,a:0},shop:null,art:[],ph:[],looted:[]}}
function load(){try{var v=localStorage.getItem("farul4");return v?Object.assign(fresh(),JSON.parse(v)):null}catch(e){return null}}
function save(){try{localStorage.setItem("farul4",JSON.stringify(st))}catch(e){}}
var st=load()||fresh();st.lang=st.lang||"en";st.gender=st.gender||"female";st.shop=null;
function SCN(){return MS[st.m].S[st.scene]}
function nm(s){return s.replace(/\{n\}/g,CH[st.who].n)}
function oc(k){return OUT[st.out[k]].c||CH[k].col}

/* narator */
var lastSpoken="",lastSpokenSource="",heard=false,voices=[];
var NARR={
"Sosirea":"Arrival","Holul casei":"The House Hall","Grădina":"The Garden","Pivnița":"The Cellar","Podul":"The Attic","Turnul":"The Tower","Lumina":"The Light","Curtea clinicii":"Clinic Yard","Hangarul":"The Hangar","Camera tablourilor":"Electrical Room","Generatorul":"The Generator","Curent":"Power Restored","Poteca":"The Trail","Baza antenei":"Antenna Base","Antena":"The Antenna","Semnal":"Signal",
"Barca vă lasă pe stâncă și se pierde în ceață. Farul e stins de câteva săptămâni. Pe ușă e prins un bilet: „Fără lumină, vaporul nu mai găsește portul. Aveți o singură noapte.":"The boat leaves you on the rocks and disappears into the fog. The lighthouse has been dark for several weeks. A note is pinned to the door: “Without the light, the ship cannot find the harbor. You have one night.”",
"Sunteți trei: Matei, Ana și Dan. Alegeți cine acționează.":"There are three of you: Matei, Ana, and Dan. Choose who takes action.",
"Un hol îngust, cu podele scârțâitoare. O scară spiralată duce spre turn. În stânga e ușa pivniței, deasupra e o trapă spre pod, iar prin spate se vede grădina.":"A narrow hallway with creaking floorboards. A spiral staircase leads to the tower. On the left is the cellar door, above it is a hatch to the attic, and the garden is visible through the back.",
"Vântul face să zornăie un clopoțel rupt. Lângă gard e o piatră mare, cu pământul dat la o parte. În fund se vede o magazie.":"The wind rattles a broken bell. A large stone lies beside the fence, with the soil disturbed around it. A shed can be seen in the distance.",
"Miroase a sare și a fier vechi. În colț e un butoi cu robinet. Pe perete scrie cu cretă: „Uleiul, nu apa.”":"It smells of salt and old iron. A barrel with a tap stands in the corner. On the wall, someone has written in chalk: “Oil, not water.”",
"Sub acoperiș e praf și lumină cenușie. Printre lăzi vechi stă un cufăr cu încuietoarea deja forțată.":"Dust hangs beneath the roof in the gray light. Among the old crates sits a chest with its lock already forced open.",
"Sus, lampa farului stă goală, cu mecanismul rece. Marea se aude de jos, tot mai agitată.":"Up above, the lighthouse lamp is empty, its mechanism cold. The sea sounds increasingly rough below.",
"Uleiul curge în lampă, lentila se așază la locul ei, iar mecanismul pornește. O rază lungă taie ceața și se rotește peste apă.":"Oil flows into the lamp, the lens slides into place, and the mechanism starts. A long beam cuts through the fog and sweeps across the water.",
"Departe răsună o sirenă. Vaporul a găsit portul.":"A siren sounds in the distance. The ship has found the harbor.",
"Dubița oprește în fața clinicii din port. Furtuna a întrerupt curentul și aparatele sunt moarte. Generatorul e în hangarul din spate.":"The van stops in front of the harbor clinic. The storm has cut the power, and the equipment is dead. The generator is in the hangar behind the clinic.",
"Un hangar rece, cu butoaie de motorină. Robinetul e strâns de rugină.":"A cold hangar with diesel barrels. The tap is tight with rust.",
"Pe un raft, între cabluri, stă o cutie metalică de piese.":"A metal parts box sits on a shelf among the cables.",
"Generatorul stă cu capacul deschis. Are nevoie de combustibil și de o siguranță nouă.":"The generator sits with its cover open. It needs fuel and a new fuse.",
"Generatorul pornește cu un zumzet adânc. Clinica se luminează, aparatele pornesc pe rând, iar în sala de așteptare se aud aplauze.":"The generator starts with a deep hum. The clinic lights up, the equipment comes back online one by one, and applause rises from the waiting room.",
"Motocicleta urcă pe poteca de pe deal. Antena radio a rămas fără semnal, iar un bolovan blochează poteca peste cablul principal.":"The motorcycle climbs the hill trail. The radio antenna has lost its signal, and a boulder blocks the trail over the main cable.",
"La baza antenei e un dulap metalic cu echipamente.":"At the base of the antenna stands a metal equipment cabinet.",
"Antena se ridică în noapte. Echipamentul de pe vârf trebuie legat cu cablul și alimentat cu bateria.":"The antenna rises into the night. The equipment at the top must be connected to the cable and powered by the battery.",
"Dan leagă cablul și bateria, iar lumina de pe vârf se aprinde. Semnalul pleacă peste oraș și rețeaua se trezește.":"Dan connects the cable and battery, and the light at the top comes on. The signal spreads across the city and the network wakes up.",
"Matei ridică piatra. Dedesubt e o cheie de alamă.":"Matei lifts the stone. Underneath is a brass key.",
"{n} găsește în magazie o scară de lemn, încă solidă.":"{n} finds a wooden ladder in the shed, still sturdy.",
"{n} rotește robinetul cu un scrâșnet și umple un bidon cu ulei curat.":"{n} turns the tap with a harsh squeak and fills a canister with clean oil.",
"{n} scoate din flanel lentila farului. E crăpată, dar piesa centrală e întreagă.":"{n} takes the lighthouse lens out of the cloth. It is cracked, but the central piece is intact.",
"Ana lipește crăpătura cu rășină și șlefuiește sticla. Lentila e din nou bună.":"Ana seals the crack with resin and polishes the glass. The lens is good again.",
"{n} umple canistra cu motorină.":"{n} fills the canister with diesel.",
"{n} găsește o siguranță nouă în cutie.":"{n} finds a new fuse in the box.",
"Matei ridică bolovanul. Cablul de dedesubt e întreg.":"Matei lifts the boulder. The cable underneath is intact.",
"{n} scoate o baterie încărcată.":"{n} takes out a charged battery."
};
var TEXT={
"Farul și Orașul":"The Lighthouse and the City","Narator":"Narrator","Gen voce":"Voice gender","Ascultă din nou":"Play again","Femeie":"Female","Bărbat":"Male","Voce":"Voice","Alege o misiune":"Choose a mission","Mergi în oraș":"Go to the city","se deblochează după prima misiune":"unlocks after the first mission","terminată ✓":"completed ✓","Șterge progresul":"Delete progress","Sigur? Apasă din nou":"Are you sure? Press again","Scene automate: oprite":"Auto scenes: off","Scene automate: pornite":"Auto scenes: on","Narator pornit":"Narrator on","Narator oprit":"Narrator off","Ascultă din nou":"Play again","Limbă":"Language","Română":"Romanian","Gen voce":"Voice gender","Femeie":"Female","Bărbat":"Male","Voce":"Voice","Voce implicită / Default voice":"Default voice","Misiuni":"Missions","Inventar":"Inventory","Artefacte":"Artifacts","Nimic încă":"Nothing yet","Niciunul încă":"None yet","Ieși":"Exit","Oraș":"City",
"Ridică piatra":"Lift the stone","Ridică bolovanul":"Lift the boulder","Intră în magazie":"Enter the shed","Intră în hangar":"Enter the hangar","Coboară în pivniță":"Go down to the cellar","Urcă în pod":"Go up to the attic","Urcă în turn":"Go up to the tower","Ieși în grădină":"Go out to the garden","Deschide robinetul butoiului":"Open the barrel tap","Deschide cufărul":"Open the chest","Repară lentila":"Repair the lens","Aprinde farul":"Light the lighthouse","Umple canistra":"Fill the fuel can","Deschide cutia":"Open the box","Repornește generatorul":"Restart the generator","Urcă pe antenă":"Climb the antenna","Deschide dulapul":"Open the cabinet","Mergi la tablouri":"Go to the electrical room","Mergi la generator":"Go to the generator","Mergi la baza antenei":"Go to the antenna base","Mergi la antenă":"Go to the antenna","Caută în cutia de carton":"Search the cardboard box","Deschide cufărul din colț":"Open the chest in the corner","Pleacă cu":"Leave with","Back":"Back",
"Matei":"Matei","Ana":"Ana","Dan":"Dan","marinarul":"sailor","mecanica":"mechanic","cățărătorul":"climber","Puternic. Mută obiecte grele și rotește robinete ruginite.":"Strong. Moves heavy objects and turns rusty taps.","Pricepută. Rotește robinete, repară mecanisme, pornește generatoare.":"Skilled. Turns taps, repairs mechanisms, and starts generators.","Agil. Urcă oriunde, fără scară.":"Agile. Climbs anywhere without a ladder.",
"Cheie de alamă":"Brass key","Scară de lemn":"Wooden ladder","Bidon cu ulei":"Oil can","Lentilă crăpată":"Cracked lens","Lentila reparată":"Repaired lens","Canistră cu motorină":"Diesel fuel can","Siguranță nouă":"New fuse","Cablu de antenă":"Antenna cable","Baterie":"Battery","Monedă romană veche":"Old Roman coin","Ceas de buzunar":"Pocket watch","Busolă de alamă":"Brass compass","Sticlă cu mesaj":"Bottle with a message","Statuetă de bronz":"Bronze statuette","Hartă veche":"Old map","Medalion de argint":"Silver medallion","Geacă roșie":"Red jacket","Geacă neagră":"Black jacket","Costum gri":"Gray suit","Echipament de bază":"Basic equipment",
"Pe jos":"On foot","Barcă":"Boat","Dubiță":"Van","Motocicletă":"Motorcycle","Bicicletă":"Bicycle","Scuter":"Scooter","Mașină sport":"Sports car","Farul de la Capul Vântului":"Wind Cape Lighthouse","Generatorul clinicii":"Clinic Generator","Antena de pe deal":"Hilltop Antenna",
"Găsește uleiul pentru lampă":"Find oil for the lamp","Repară lentila farului":"Repair the lighthouse lens","Aprinde farul":"Light the lighthouse","Umple canistra cu motorină":"Fill the fuel can with diesel","Găsește o siguranță nouă":"Find a new fuse","Repornește generatorul":"Restart the generator","Eliberează cablul de sub bolovan":"Free the cable from under the boulder","Ia bateria din dulap":"Take the battery from the cabinet","Repornește semnalul":"Restore the signal",
"Folosești:":"Using:","Mergi cu W A S D sau cu săgețile, ori cu butoanele de pe ecran.":"Move with W A S D or the arrow keys, or use the on-screen controls.","Trage cu mouse-ul sau cu degetul ca să te uiți în jur.":"Drag with the mouse or your finger to look around.","Lângă o clădire sau un vânzător apare un buton.":"A button appears near a building or a vendor.","Telefon: fotografiază artefacte":"Phone: photograph artifacts","artefacte":"artifacts","la tine":"with you","Telefonul tău":"Your phone","Apartamentul tău":"Your apartment","Garajul tău":"Your garage","Magazin de haine":"Clothing store","Magazin de vehicule":"Vehicle store","Amanet":"Pawn shop","Vânzător stradal":"Street vendor","Alege personajul și hainele lui.":"Choose the character and their clothes.","poartă":"wearing","cumpărat ✓":"purchased ✓","monede":"coins","Prețuri fixe. Un artefact valorează cât scrie.":"Fixed prices. An artifact is worth the listed amount.","Prețul se negociază pe loc și poate ieși mai bun sau mai prost decât la amanet.":"The price is negotiated on the spot and may be better or worse than at the pawn shop.","Nu ai niciun artefact. Caută prin cutii și cufere în timpul misiunilor.":"You have no artifacts. Search boxes and chests during missions.","Vinde":"Sell","ofertă între":"offer between","fotografiat ✓":"photographed ✓","Poză făcută:":"Photo taken:","vândut pentru":"sold for","Ai găsit":"You found","și un artefact:":"and an artifact:","Misiune terminată. Ai primit":"Mission complete. You received","și vehiculul:":"and the vehicle:","Acum acționează":"Now acting",
"Pivnița e încuiată. Ai nevoie de o cheie.":"The cellar is locked. You need a key.","Trapa e prea sus. Ai nevoie de o scară sau de cineva agil.":"The hatch is too high. You need a ladder or someone agile.","Piatra e prea grea pentru {n}. Matei ar putea s-o miște.":"The stone is too heavy for {n}. Matei could move it.","Robinetul e ruginit și {n} nu îl poate roti. Matei sau Ana ar reuși.":"The tap is rusty and {n} cannot turn it. Matei or Ana could do it.","Doar Ana se pricepe la așa ceva.":"Only Ana knows how to do that.","Doar Dan se cațără sus, și are nevoie de cablu și baterie.":"Only Dan can climb up there, and he needs the cable and battery.","Robinetul e prea strâns pentru {n}. Matei sau Ana ar reuși.":"The tap is too tight for {n}. Matei or Ana could do it.","Bolovanul e prea greu pentru {n}. Matei l-ar muta.":"The boulder is too heavy for {n}. Matei could move it.","Poteca e blocată de bolovan.":"The trail is blocked by the boulder.","Nu poți aprinde farul. Îți lipsesc uleiul și lentila reparată.":"You cannot light the lighthouse. You are missing the oil and the repaired lens."
};
Object.assign(TEXT,NARR);
function tr(t){var n=nm(t);if(st.lang!=="en")return n;return TEXT[n]||TEXT[t]||n}
function pick(){var lang=st.lang==="en"?"^en":"^ro";var l=voices.filter(function(v){return new RegExp(lang,"i").test(v.lang)});if(!l.length)l=voices;for(var i=0;i<l.length;i++)if(l[i].name===st.voice)return l[i];var gender=st.gender||"female";var g=l.filter(function(v){return gender==="male"?/male|man|daniel|alex|mark|tom|david|george|james|fred/i.test(v.name):/female|woman|samantha|victoria|karen|moira|ava|allison|susan|zira/i.test(v.name)});return g[0]||l[0]||null}
function speak(t){lastSpokenSource=t;var text=tr(t);lastSpoken=text;if(!st.narr||!heard||!window.speechSynthesis)return;try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(text),v=pick();if(v){u.voice=v;u.lang=v.lang}else u.lang=st.lang==="en"?"en-US":"ro-RO";u.pitch=st.gender==="male"?.88:1.08;u.rate=.92;speechSynthesis.speak(u)}catch(e){}}
function fillVoices(){if(!window.speechSynthesis)return;voices=speechSynthesis.getVoices();var sel=$("vsel"),l=voices.filter(function(v){return st.lang==="en"?/^en/i.test(v.lang):/^ro/i.test(v.lang)});if(!l.length)l=voices;sel.innerHTML="";var cur=pick();l.forEach(function(v){var o=document.createElement("option");o.value=v.name;o.textContent=v.name+" ("+v.lang+")";if(cur&&cur.name===v.name)o.selected=true;sel.appendChild(o)});if(!l.length){var o=document.createElement("option");o.textContent="Voce implicită / Default voice";sel.appendChild(o)}}

/* 3D comun */
var gl=false,R,SC,CAM,CAM2,CS,PG,PL,CG,HG,DASH,SPK,PROPS={},cutS=null,busy=false,last=0,FP=false,BL=[],K={},bt=0,NEAR=null,NOTE="";
var LTX=0;
var D={lootc:2,lootb:1.6,walk:1.6,lift:2.4,take:1.8,turn:2.4,open:2,repair:2.8,climb:2.4,light:2.8,fail:1.1,arrive:3.2,leave:3.2};
function MAT(c,rough,metal){return new THREE.MeshStandardMaterial({color:c,roughness:rough==null?.72:rough,metalness:metal||0})}
function M(g,c,x,y,z,mat){var m=new THREE.Mesh(g,mat||MAT(c));m.position.set(x||0,y||0,z||0);m.castShadow=m.receiveShadow=true;return m}
function B(a,b,c){return new THREE.BoxGeometry(a,b,c)}
function SPH(r){return new THREE.SphereGeometry(r,24,18)}
function CYL(a,b,c){return new THREE.CylinderGeometry(a,b,c,24)}
function CAPS(r,len){var p=[];for(var i=0;i<=8;i++){var a=-Math.PI/2+i*Math.PI/16;p.push(new THREE.Vector2(r*Math.cos(a),-len/2+r*Math.sin(a)))}p.push(new THREE.Vector2(r,len/2));for(var j=0;j<=8;j++){var b=j*Math.PI/16;p.push(new THREE.Vector2(r*Math.cos(b),len/2+r*Math.sin(b)))}return new THREE.LatheGeometry(p,20)}
function texture(kind){var q=document.createElement('canvas');q.width=q.height=256;var x=q.getContext('2d');x.fillStyle=kind==='stone'?'#77736b':kind==='wood'?'#5b3b24':kind==='plaster'?'#d8d3c7':kind==='road'?'#34383a':'#6d7b67';x.fillRect(0,0,256,256);for(var i=0;i<900;i++){var v=Math.random()*255,alpha=.04+Math.random()*.08;x.fillStyle='rgba('+v+','+v+','+v+','+alpha+')';x.fillRect(Math.random()*256,Math.random()*256,1+Math.random()*4,1+Math.random()*4)}var t=new THREE.CanvasTexture(q);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,3);return t}
var TEX={stone:texture('stone'),wood:texture('wood'),plaster:texture('plaster'),road:texture('road')};
function sz(){var s=$("stage"),W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;R.setSize(W,H,false);CAM.aspect=CAM2.aspect=W/H;CAM.updateProjectionMatrix();CAM2.updateProjectionMatrix()}
function init3d(){try{
if(!window.THREE)throw 0;
R=new THREE.WebGLRenderer({canvas:$('cv'),antialias:true,alpha:true});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.outputEncoding=THREE.sRGBEncoding;
SC=new THREE.Scene();SC.background=new THREE.Color(0x8ea7b4);SC.fog=new THREE.FogExp2(0x879aa3,.018);
CAM=new THREE.PerspectiveCamera(40,1,.1,120);SC.add(CAM);CAM2=new THREE.PerspectiveCamera(70,1,.1,180);
SC.add(new THREE.HemisphereLight(0xbfd9e6,0x3e4038,.9));var d=new THREE.DirectionalLight(0xffead0,1.15);d.position.set(-6,12,8);d.castShadow=true;d.shadow.mapSize.set(2048,2048);var sc=d.shadow.camera;sc.left=-18;sc.right=18;sc.top=14;sc.bottom=-8;SC.add(d);var rim=new THREE.DirectionalLight(0x8eb9d4,.35);rim.position.set(8,5,-10);SC.add(rim);
HG=new THREE.Group();CAM.add(HG);[-.28,.28].forEach(function(x){var a=new THREE.Group();a.position.set(x,-.32,-.7);a.add(M(B(.13,.12,.55),0x2f5d9a,0,0,.1));a.add(M(SPH(.08),0xf0c8a0,0,0,-.2));HG.add(a)});SPK=M(SPH(.07),0xffd54a,0,-.1,-.95);SPK.visible=false;HG.add(SPK);
DASH=new THREE.Group();DASH.add(M(B(1.8,.4,.5),0x22262b,0,-.75,-1));DASH.add(M(new THREE.TorusGeometry(.22,.03,10,24),0x111,0,-.5,-.8));CAM.add(DASH);initCity();gl=true;sz();window.addEventListener('resize',sz);requestAnimationFrame(loop)
}catch(e){gl=false;$('stage').style.display='none'}}

/* personaj */
function Cy(a,b,c,col,x,y,z){return M(new THREE.CylinderGeometry(a,b,c,20),col,x,y,z)}
function mkChar(k){
var o={},c=CH[k],g=new THREE.Group(),w=k==='matei'?1.2:k==='ana'?.9:1,skin=MAT(c.skin,.58,0),cloth=MAT(c.col,.68,0),pants=MAT(c.pants,.82,0),dark=MAT(0x202126,.9,0),hairMat=MAT(k==='ana'?0x38281b:k==='dan'?0x654528:0x241b16,.8,0);
// body: realistic proportions, neck, shoulders, torso and pelvis
g.add(M(CAPS(.31*w,.72),c.col,0,1.48,0,cloth));
g.add(M(B(.42*w,.25,.28),c.pants,0,1.02,0,pants));
g.add(Cy(.105,.105,.16,c.skin,0,2.0,0,skin));
// head and face
o.head=new THREE.Group();o.head.position.y=2.22;var hd=M(new THREE.SphereGeometry(.285,28,20),c.skin,0,0,0,skin);hd.scale.set(.88,1.08,.94);o.head.add(hd);
var ear1=M(SPH(.055),c.skin,-.27,0,.0,skin),ear2=M(SPH(.055),c.skin,.27,0,.0,skin);o.head.add(ear1,ear2);
var eyeMat=MAT(0x161616,.35,0);o.head.add(M(SPH(.035),0x151515,-.09,.04,.25,eyeMat),M(SPH(.035),0x151515,.09,.04,.25,eyeMat));
var hair=M(new THREE.SphereGeometry(.30,24,16),k==='ana'?0x38281b:k==='dan'?0x654528:0x241b16,0,.08,-.035,hairMat);hair.scale.set(.98,.72,1.0);o.head.add(hair);
if(k==='ana'){o.head.add(Cy(.06,.04,.34,0x38281b,0,-.22,-.28,hairMat));}
if(k==='dan'){o.head.add(M(new THREE.CylinderGeometry(.30,.30,.11,24),0x1f6a3a,0,.26,.01,MAT(0x1f6a3a,.7,0)));}
g.add(o.head);
function arm(x){var p=new THREE.Group();p.position.set(x,1.84,0);p.rotation.z=x<0?.03:-.03;p.add(M(CAPS(.095,.36),c.col,0,-.23,0,cloth));var f=new THREE.Group();f.position.y=-.48;f.rotation.x=-.18;f.add(M(CAPS(.07,.32),c.skin,0,-.18,0,skin));f.add(M(SPH(.075),c.skin,0,-.42,0,skin));p.add(f);g.add(p);return p}
function leg(x){var p=new THREE.Group();p.position.set(x,1,0);p.add(M(CAPS(.12,.42),c.pants,0,-.22,0,pants));p.add(M(CAPS(.105,.42),c.pants,0,-.72,0,pants));p.add(M(B(.22,.11,.38),0x1b1b1d,0,-.96,.07,dark));g.add(p);return p}
o.aL=arm(-.44*w);o.aR=arm(.44*w);leg(-.17);leg(.17);o.phone=addPhone(g,k,.43*w,1.38,-.22);o.g=g;return o}

/* scena de poveste */
function missionIconTexture(kind){var c=document.createElement("canvas");c.width=128;c.height=128;var x=c.getContext("2d");x.fillStyle="#101820";x.fillRect(0,0,128,128);x.fillStyle=kind==="matei"?"#d9b44a":kind==="ana"?"#d9782b":"#4fa3d1";x.beginPath();x.arc(64,64,46,0,Math.PI*2);x.fill();x.fillStyle="#fff";x.font="bold 54px Arial";x.textAlign="center";x.textBaseline="middle";x.fillText({matei:"⚓",ana:"⚙",dan:"⌁"}[kind],64,64);return new THREE.CanvasTexture(c)}
function addPhone(g,kind,x,y,z){var ph=new THREE.Group();ph.position.set(x,y,z);ph.rotation.set(-.15,0,0);ph.add(M(B(.17,.32,.035),0x171b20,0,0,0,MAT(0x171b20,.35,.55)));var tex=missionIconTexture(kind);var screen=new THREE.Mesh(B(.125,.22,.012),new THREE.MeshBasicMaterial({map:tex}));screen.position.z=.024;ph.add(screen);g.add(ph);return ph}
function addNPCs(target){target=target||PG;var count=2+Math.floor(Math.random()*3),names=["Mara","Victor","Elena","Noah","Iris","Theo","Mina","Alex"],roles=[["local guide","fisher","sailor"],["nurse","technician","driver"],["radio operator","hiker","technician"]][st.m]||["local guide","fisher"];for(var i=0;i<count;i++){var npc=new THREE.Group(),col=[0x7b4f3a,0x356b78,0x8a6f2e,0x6d3d5c,0x4e7045][Math.floor(Math.random()*5)],skin=[0xd6a47f,0xe3b48e,0xc58c6d,0xf0c7a5][Math.floor(Math.random()*4)];npc.add(M(CAPS(.27,.68),col,0,1.42,0,MAT(col,.72,0)));npc.add(M(B(.38,.22,.27),0x30343a,0,1.0,0,MAT(0x30343a,.82,0)));npc.add(M(SPH(.255),skin,0,2.1,0,MAT(skin,.6,0)));npc.add(M(new THREE.SphereGeometry(.27,20,14),0x2a211c,0,2.17,-.03,MAT(0x2a211c,.8,0))).scale.set(.98,.65,1);npc.position.set(-5.8+Math.random()*11,0,-1.2+Math.random()*3.8);npc.rotation.y=Math.random()*Math.PI*2;npc.userData.name=names[Math.floor(Math.random()*names.length)];npc.userData.role=roles[Math.floor(Math.random()*roles.length)];target.add(npc)}}
function lamp(x,y,r,lit){var glow=MAT(0xffe7a0,.15,0);glow.emissive=new THREE.Color(0xffb84a);glow.emissiveIntensity=lit?2.2:.15;var m=M(SPH(r),0xfff0b0,x,y,-.2,glow);PROPS.lamp=m;PG.add(m);PL=new THREE.PointLight(0xffb24a,lit?3.5:0,18);PL.position.set(x,y,1.2);PL.castShadow=true;PG.add(PL);var halo=M(new THREE.SphereGeometry(r*1.8,20,16),0xffb24a,x,y,-.2,new THREE.MeshBasicMaterial({color:0xffb24a,transparent:true,opacity:lit?.08:0,depthWrite:false}));PG.add(halo)}
function windowProp(x,y,z,w,h,target){target=target||PG;var f=M(B(w,h,.08),0x20272b,x,y,z);var g=M(B(w*.82,h*.72,.1),0x86a9b8,x,y,z-.05,new THREE.MeshStandardMaterial({color:0x86a9b8,roughness:.2,metalness:.05}));target.add(f,g);for(var i=-1;i<=1;i+=2)target.add(M(B(.035,h*.72,.12),0x3a4247,x+i*w*.22,y,z-.08));target.add(M(B(w,.035,.12),0x3a4247,x,y,z-.08))}
function addSceneArchitecture(s){
var room=(st.m===0&&['hol','pivnita','pod','turn'].indexOf(st.scene)>-1)||(st.m===1&&['hangar','tablou','gen'].indexOf(st.scene)>-1);
if(room){
var industrial=st.m===1,wall=industrial?0x77766f:0xc9c0ad,floor=industrial?0x55534d:0x594a3a;
PG.add(M(B(18,.3,13),floor,0,-.18,-.2,new THREE.MeshStandardMaterial({color:floor,roughness:.95,map:industrial?TEX.stone:TEX.wood})));
PG.add(M(B(18,6,.35),wall,0,2.8,-6.55,new THREE.MeshStandardMaterial({color:wall,roughness:.96,map:industrial?TEX.stone:TEX.plaster})));
PG.add(M(B(.35,6,13),wall,-8.85,2.8,-.2,new THREE.MeshStandardMaterial({color:wall,roughness:.96,map:industrial?TEX.stone:TEX.plaster})));
PG.add(M(B(.35,6,13),wall,8.85,2.8,-.2,new THREE.MeshStandardMaterial({color:wall,roughness:.96,map:industrial?TEX.stone:TEX.plaster})));
PG.add(M(B(18,.18,.3),industrial?0x383936:0x49392c,0,.12,-6.32));
for(var bx=-7;bx<=7;bx+=3.5){PG.add(M(B(.16,.18,12.4),industrial?0x4c4942:0x684d34,bx,5.55,-.15,MAT(industrial?0x4c4942:0x684d34,.92,0)))}
if(st.scene==='hol'||st.scene==='turn'){
windowProp(-4.9,3.55,-6.32,1.2,1.55);
for(var wx=-6;wx<=6;wx+=4){var sconce=M(B(.22,.3,.2),0x413b32,wx,2.5,-6.25);PG.add(sconce);var bulb=M(SPH(.11),0xffd98a,wx,2.48,-6.08,new THREE.MeshBasicMaterial({color:0xffd98a}));PG.add(bulb);var glow=new THREE.PointLight(0xffc777,.38,7);glow.position.set(wx,2.5,-5.7);PG.add(glow)}
}else if(st.scene==='pod'){
for(var rx=-7;rx<=7;rx+=2.2){var rafter=M(B(.2,2.8,.22),0x503824,rx,4.35,-5.9,MAT(0x503824,.94,0));rafter.rotation.z=rx*.045;PG.add(rafter)}
windowProp(-5.3,3.6,-6.28,.8,.55);
}else if(industrial){
for(var py=1;py<=4;py+=1.5)PG.add(M(B(17,.045,.045),0x514f48,0,py,-6.28,MAT(0x514f48,.7,.25)));
for(var px=-7;px<=7;px+=2.5){PG.add(M(CYL(.07,.07,4.8),0x8b8170,px,2.8,-6.2,MAT(0x8b8170,.65,.35)))}
}else{
for(var by=-6;by<=6;by+=2){PG.add(M(B(.06,5.5,.06),0x88745e,by,2.9,-6.27,MAT(0x88745e,.9,0)))}
}
return true;
}
return false;
}
function build(){
if(PG)SC.remove(PG);PG=new THREE.Group();SC.add(PG);PROPS={};PL=null;var s=SCN(),v=s.v,px=2.5,lit=st.scene==='final',hid=s.vh&&h(s.vh);
var indoors=addSceneArchitecture(s);
// coastal environment
if(!indoors){
PG.add(M(B(90,.3,20),0x667052,-12,-.18,5,new THREE.MeshStandardMaterial({color:0x667052,roughness:1,map:TEX.plaster})));
var sea=new THREE.Mesh(new THREE.PlaneGeometry(90,24,48,18),new THREE.MeshStandardMaterial({color:0x285765,roughness:.28,metalness:.12,transparent:true,opacity:.94}));sea.rotation.x=-Math.PI/2;sea.position.set(-12,-.12,-10);PG.add(sea);
for(var wi=0;wi<28;wi++){var wx=-40+Math.random()*56,wz=-8-Math.random()*12;var wave=M(new THREE.TorusGeometry(.35+Math.random()*.55,.012,5,20),0x9bb7b5,wx,-.04,wz,new THREE.MeshBasicMaterial({color:0x9bb7b5,transparent:true,opacity:.3}));wave.rotation.x=Math.PI/2;PG.add(wave)}
for(var i=-35;i<35;i+=4){PG.add(M(B(.06,.8,.06),0xaaa89e,i,.38,-2.4))}
// Distant, layered cliffs give the coast a clearer horizon.
PG.add(M(CYL(5,7,1.8),0x6f6c65,-6,.7,-3.4,new THREE.MeshStandardMaterial({color:0x6f6c65,roughness:1,map:TEX.stone})));PG.add(M(CYL(4,6,1.4),0x77746c,10,.55,-3.8,new THREE.MeshStandardMaterial({color:0x77746c,roughness:1,map:TEX.stone})));
}
if(v==='tower'){
 var base=M(CYL(.95,1.2,4.8),0xe2ddd2,3,2.35,-.5,new THREE.MeshStandardMaterial({color:0xe2ddd2,roughness:.85,map:TEX.plaster}));PG.add(base);PG.add(M(CYL(1.08,1.08,.48),0xb13d38,3,1.55,-.5));PG.add(M(CYL(.98,.98,.18),0x33373b,3,4.78,-.5));windowProp(3,3.15,-1.0,.52,.48);windowProp(3,2.25,-1.0,.52,.48);PG.add(M(new THREE.TorusGeometry(1.0,.035,12,32),0x45494b,3,4.68,-.5));lamp(3,4.78,.48,lit);
}else if(v==='door'){PG.add(M(B(1.7,2.9,.3),0x563b28,px,1.45,-.8,new THREE.MeshStandardMaterial({color:0x563b28,roughness:.9,map:TEX.wood})));PG.add(M(B(.08,2.7,.05),0x2c221b,px-0.78,1.45,-.97));PG.add(M(SPH(.075),0xd0a54b,px+.55,1.35,-1.0));windowProp(px,2.35,-1.0,.38,.55);PG.add(M(CYL(.65,.65,.12),0x45494b,px,2.95,-.8));
}else if(v==='stone'){if(!hid){PROPS.stone=M(new THREE.DodecahedronGeometry(.78,1),0x888780,px,.75,0,new THREE.MeshStandardMaterial({color:0x888780,roughness:1,map:TEX.stone}));PG.add(PROPS.stone)}for(var r=0;r<9;r++)PG.add(M(SPH(.08+Math.random()*.1),0x5f665f,px-1.4+Math.random()*2.8,.08,Math.random()*1.5-1));
}else if(v==='barrel'){PG.add(M(CYL(.62,.68,1.35),0x624126,px,.68,0,new THREE.MeshStandardMaterial({color:0x624126,roughness:.9,map:TEX.wood})));for(var rr=0;rr<3;rr++){var ring=new THREE.Mesh(new THREE.TorusGeometry(.65,.035,10,28),MAT(0x292726,.6,.55));ring.position.set(px,.28+rr*.38,0);ring.rotation.x=Math.PI/2;PG.add(ring)}PROPS.valve=M(new THREE.TorusGeometry(.18,.05,12,20),0xc9a03a,px,.9,.62,MAT(0xc9a03a,.35,.8));PG.add(PROPS.valve);PG.add(M(B(.06,.45,.06),0x8d6a34,px,.9,.62));
}else if(v==='chest'){PG.add(M(B(1.4,.65,.95),0x65401f,px,.34,0,new THREE.MeshStandardMaterial({color:0x65401f,roughness:.92,map:TEX.wood})));var lid=new THREE.Group();lid.position.set(px,.67,-.47);lid.add(M(B(1.4,.2,.95),0x75491f,0,.09,.47,new THREE.MeshStandardMaterial({color:0x75491f,roughness:.9,map:TEX.wood})));lid.rotation.x=(s.vo&&s.vo.some(function(x){return h(x)}))?-1.3:0;PROPS.lid=lid;PG.add(lid);PG.add(M(B(.08,.42,.06),0xc59b43,px,.47,-.98,MAT(0xc59b43,.3,.7)));
}else if(v==='lamp'){PG.add(M(CYL(.55,.72,1.35),0x51565a,px,.68,-.2,MAT(0x51565a,.5,.55)));PG.add(M(CYL(.68,.5,.1),0x2d3033,px,1.38,-.2));lamp(px,1.92,.52,lit)}
// recurring old exit door + clutter
var ex=new THREE.Group();ex.position.set(5.4,0,-.8);ex.add(M(B(1.25,2.55,.18),0x563b28,.6,1.28,0,new THREE.MeshStandardMaterial({color:0x563b28,roughness:.9,map:TEX.wood})));ex.add(M(B(.06,2.3,.06),0x29211b,.08,1.28,-.11));PG.add(ex);PROPS.exit=ex;
LT().forEach(function(l,i){if(st.looted.indexOf(lootId(i))>-1)return;var x=1.7+i*1.5;if(l.t==='chest'){PG.add(M(B(.95,.5,.65),0x5b381b,x,.25,1.4,new THREE.MeshStandardMaterial({color:0x5b381b,roughness:.9,map:TEX.wood})));PG.add(M(B(.97,.08,.68),0xc9a03a,x,.35,1.4,MAT(0xc9a03a,.3,.7)))}else{PG.add(M(B(.72,.5,.62),0xb58d57,x,.25,1.4,new THREE.MeshStandardMaterial({color:0xb58d57,roughness:.9,map:TEX.wood})));PG.add(M(B(.12,.52,.64),0xd4c39d,x,.25,1.4,MAT(0xd4c39d,.8,0)))}});
CG=mkChar(st.who);CG.g.position.set(.9,0,0);CG.g.rotation.y=1;PG.add(CG.g);HG.children[0].children[0].material.color.setHex(oc(st.who));HG.children[1].children[0].material.color.setHex(oc(st.who));HG.children[0].children[1].material.color.setHex(CH[st.who].skin);HG.children[1].children[1].material.color.setHex(CH[st.who].skin);FP=false;CAM.fov=40;CAM.updateProjectionMatrix();CAM.position.set(0,2.4,9.5);CAM.lookAt(.5,1.1,0);HG.visible=false;DASH.visible=false}

/* scene first-person */
function fp(k,p){
var P=PROPS,e=Math.min(p/.6,1),s=Math.sin(Math.PI*p),ride=k==="arrive"||k==="leave",L=HG.children[0],Rr=HG.children[1],x=.9+.4*Math.min(p*3,1),y=1.65,z=.5,lx=2.5,ly=1.1,lz=0,sx=.9;
if(!FP){CAM.fov=62;CAM.updateProjectionMatrix();FP=true}
CG.g.visible=false;HG.visible=!ride;DASH.visible=ride;SPK.visible=false;
L.position.set(-.28,-.32,-.7);Rr.position.set(.28,-.32,-.7);L.rotation.set(0,0,0);Rr.rotation.set(0,0,0);
if(k==="walk"){x=sx+(5.9-sx)*p;lx=6.2;ly=1.3;lz=-.8;y+=Math.sin(p*38)*.05;L.position.y=Rr.position.y=-.32+Math.sin(p*38)*.03;if(P.exit)P.exit.rotation.y=-1.5*Math.max(0,Math.min((p-.45)/.4,1))}
else if(ride){x=k==="arrive"?sx+(-20-sx)*Math.pow(1-p,2):sx+26*p*p;y=1.3;z=.6;lx=x+10;ly=1.1;lz=-.2}
else if(k==="lootc"||k==="lootb"){x=LTX-1.2;y=1.5;z=.9;lx=LTX;ly=.3;lz=1.4;if(k==="lootc"){L.position.z=Rr.position.z=-.7-.4*Math.min(p/.5,1);L.position.y=Rr.position.y=-.4}else{Rr.position.z=-.7-.4*s;Rr.position.y=-.25-.2*s}}
else if(k==="lift"){L.position.y=Rr.position.y=-.32+.55*e;L.position.z=Rr.position.z=-.85;if(P.stone)P.stone.position.set(2.5+(x+.5-2.5)*e,.7+1.9*e,0)}
else if(k==="take"){Rr.position.z=-.7-.45*s;Rr.position.y=-.2*s-.32+.3*s}
else if(k==="turn"){L.position.y=Rr.position.y=-.15;L.rotation.z=Rr.rotation.z=p*14;if(P.valve)P.valve.rotation.z=-p*14}
else if(k==="open"){L.position.z=Rr.position.z=-.7-.4*Math.min(p/.5,1);L.position.y=Rr.position.y=-.22;if(P.lid)P.lid.rotation.x=-1.3*Math.min(p/.5,1)}
else if(k==="repair"){L.position.y=Rr.position.y=-.2+Math.sin(p*40)*.04;SPK.visible=Math.sin(p*60)>0}
else if(k==="climb"){y=1.65+2.4*p;L.position.y=-.2+Math.sin(p*20)*.25;Rr.position.y=-.2-Math.sin(p*20)*.25}
else if(k==="light"){ly=1.9;L.position.y=Rr.position.y=-.32+.7*Math.min(p/.3,1);if(P.lamp){P.lamp.material.emissiveIntensity=p;if(PL)PL.intensity=2*p}}
else if(k==="fail"){x=sx;L.position.x+=Math.sin(p*22)*.1;Rr.position.x+=Math.sin(p*22)*.1}
CAM.position.set(x,y,z);CAM.lookAt(lx,ly,lz)}
function cut(k,done){if(!gl||st.skip||busy){done();return}busy=true;cutS={kind:k,t:0,dur:D[k],done:done};$("skipb").style.display="block"}
function endCut(){var c=cutS;cutS=null;busy=false;$("skipb").style.display="none";c.done()}

/* oraș */
function initCity(){
CS=new THREE.Scene();CS.background=new THREE.Color(0x9aaeb8);CS.fog=new THREE.FogExp2(0x9aaeb8,.012);CS.add(new THREE.HemisphereLight(0xc8e0e8,0x4c4d46,.95));var d=new THREE.DirectionalLight(0xffe6ca,.9);d.position.set(-25,45,20);d.castShadow=true;d.shadow.mapSize.set(1024,1024);CS.add(d);
CS.add(M(B(260,.2,260),0x647a62,0,-.1,0,new THREE.MeshStandardMaterial({color:0x647a62,roughness:1,map:TEX.plaster})));CS.add(M(B(260,.05,9),0x34383a,0,.03,0,new THREE.MeshStandardMaterial({color:0x34383a,roughness:.96,map:TEX.road})));CS.add(M(B(9,.05,260),0x34383a,0,.04,0,new THREE.MeshStandardMaterial({color:0x34383a,roughness:.96,map:TEX.road})));for(var i=-120;i<=120;i+=6){CS.add(M(B(2,.06,.3),0xe7ddae,i,.08,0));CS.add(M(B(.3,.06,2),0xe7ddae,0,.09,i))}
var key=[{id:'apt',n:'Apartamentul tău',x:-16,z:-12,w:10,d:8,h:9,c:0x9b9e9d,roof:1},{id:'gar',n:'Garajul tău',x:16,z:-12,w:12,d:8,h:5,c:0x777b7f,roof:1},{id:'cl',n:'Magazin de haine',x:-16,z:12,w:10,d:8,h:6,c:0xb47a88,roof:1},{id:'veh',n:'Magazin de vehicule',x:16,z:12,w:12,d:8,h:6,c:0xb98956,roof:1},{id:'pawn',n:'Amanet',x:-30,z:-12,w:10,d:8,h:6,c:0x8b7b91,roof:1},{id:'str',n:'Vânzător stradal',x:-6,z:7,w:3,d:2,h:2.5,c:0x3f8065,stall:1,p:'Vinde pe stradă'}];
key.forEach(function(b){add(b);if(b.stall){CS.add(M(B(3.8,.15,2.8),0xd4b96a,b.x,b.h+.1,b.z));CS.add(M(B(.08,2,.08),0x473d31,b.x-1.5,b.h+.9,b.z));CS.add(M(B(.08,2,.08),0x473d31,b.x+1.5,b.h+.9,b.z));return}var sd=b.z<0?1:-1;CS.add(M(B(1.8,2.6,.2),0x4a3425,b.x,1.3,b.z+sd*(b.d/2+.05),new THREE.MeshStandardMaterial({color:0x4a3425,roughness:.8,map:TEX.wood})));CS.add(M(B(b.w*.6,.9,.2),0xf0e5d0,b.x,b.h-1.2,b.z+sd*(b.d/2+.05)));windowProp(b.x-2,b.h-1.8,b.z+sd*(b.d/2+.12),1.1,1.2,CS);windowProp(b.x+2,b.h-1.8,b.z+sd*(b.d/2+.12),1.1,1.2,CS);CS.add(M(new THREE.ConeGeometry(b.w*.6,.9,4),0x4a4c4d,b.x,b.h+.45,b.z,new THREE.MeshStandardMaterial({color:0x4a4c4d,roughness:.9}))) });
var sd=7;function rnd(){sd=(sd*16807)%2147483647;return sd/2147483647}var cols=[0x8d9190,0xa49a8c,0x777f86,0xb0a391,0x788578];for(var i=0;i<60;i++){var x=(rnd()-.5)*200,z=(rnd()-.5)*200;if(Math.abs(x)<9||Math.abs(z)<9||(Math.abs(x)<42&&Math.abs(z)<22))continue;add({x:x,z:z,w:6+rnd()*8,d:6+rnd()*8,h:4+rnd()*14,c:cols[i%5],roof:1});}
// street lights and trees
for(var t=-90;t<=90;t+=18){CS.add(M(CYL(.05,.05,3.2),0x343638,t,1.6,5,MAT(0x343638,.5,.6)));CS.add(M(SPH(.16),0xffd58b,t,3.25,5,new THREE.MeshBasicMaterial({color:0xffd58b})));CS.add(M(CYL(.08,.11,1.4),0x5b4938,t,0.7,-8));CS.add(M(SPH(.65),0x4f714d,t,1.55,-8,MAT(0x4f714d,1,0)))}
addNPCs(CS) }

function add(b){var mat=new THREE.MeshStandardMaterial({color:b.c,roughness:.86,map:TEX.plaster});CS.add(M(B(b.w,b.h,b.d),b.c,b.x,b.h/2,b.z,mat));if(b.roof){CS.add(M(new THREE.ConeGeometry(Math.max(b.w,b.d)*.72,.9,4),0x4c4d4f,b.x,b.h+.45,b.z,MAT(0x4c4d4f,.9,0)))}BL.push(b)}
function hit(x,z){for(var i=0;i<BL.length;i++){var b=BL[i];if(Math.abs(x-b.x)<b.w/2+.7&&Math.abs(z-b.z)<b.d/2+.7)return true}return false}
function updateCity(dt){
var P=st.pos,sp=VEH[st.cur].sp,f=0,moved=false;
if(!st.shop){P.a+=((K.a||K.arrowleft?1:0)-(K.d||K.arrowright?1:0))*1.8*dt;f=(K.w||K.arrowup?1:0)-(K.s||K.arrowdown?1:0);
var dx=-Math.sin(P.a)*f*sp*dt,dz=-Math.cos(P.a)*f*sp*dt;if(!hit(P.x+dx,P.z))P.x+=dx;if(!hit(P.x,P.z+dz))P.z+=dz;P.x=Math.max(-110,Math.min(110,P.x));P.z=Math.max(-110,Math.min(110,P.z));moved=!!f}
if(moved)bt+=dt;var foot=st.cur==="foot";
CAM2.position.set(P.x,(foot?1.7:1.35)+(foot&&moved?Math.sin(bt*9)*.05:0),P.z);CAM2.rotation.set(0,P.a,0);
var n=null;if(!st.shop)BL.forEach(function(b){if(!b.id)return;var ex=Math.max(Math.abs(P.x-b.x)-b.w/2,0),ez=Math.max(Math.abs(P.z-b.z)-b.d/2,0);if(Math.hypot(ex,ez)<3.5)n=b});
if(n!==NEAR){NEAR=n;var pr=$("prompt");pr.style.display=n?"block":"none";if(n)pr.textContent=n.p||("Intră: "+n.n)}
R.render(CS,CAM2)}
function loop(ts){requestAnimationFrame(loop);var t=ts/1000,dt=Math.min(t-last,.1);last=t;
if(st.mode==="city"){updateCity(dt);return}
if(st.mode==="story"&&CG){if(cutS){cutS.t+=dt;var p=Math.min(cutS.t/cutS.dur,1);fp(cutS.kind,p);R.render(SC,CAM);if(p>=1)endCut();return}
CG.g.position.y=Math.sin(t*1.7)*.012;CG.g.rotation.y=1+Math.sin(t*.8)*.015;CG.aL.rotation.x=Math.sin(t*1.8)*.025;CG.aR.rotation.x=-Math.sin(t*1.8)*.025;CG.head.rotation.y=Math.sin(t*.65)*.025;R.render(SC,CAM)}}

/* interfață */
function lst(a){return '<div class="list">'+a.join("")+'</div>'}
function bt_(a,v,t,x){return '<button data-a="'+a+'" data-v="'+v+'"'+(x||"")+'>'+t+'</button>'}
function chars(){return '<div class="chars">'+Object.keys(CH).map(function(k){var ic={matei:"⚓",ana:"⚙",dan:"📡"}[k];return '<button data-a="who" data-v="'+k+'" aria-pressed="'+(k===st.who)+'"><span class="missionIcon">'+ic+'</span><b>'+tr(CH[k].n)+'</b>'+tr(CH[k].r)+'</button>'}).join("")+'</div>'}
function ui(note){
var m=st.mode,U=$("ui");NOTE=note||"";
$("stage").setAttribute("data-mode",m);$("coins").textContent="🪙 "+st.coins;$("gameTitle").textContent=tr("Farul și Orașul");$("langBtn").textContent=st.lang==="en"?"EN ▾":"RO ▾";$("narratorTitle").textContent=tr("Narator");$("again").textContent=tr("Ascultă din nou");$("genderLabel").textContent=tr("Gen voce");$("gsel").options[0].text=tr("Femeie");$("gsel").options[1].text=tr("Bărbat");$("voiceLabel").textContent=tr("Voce");
$("sk").textContent=st.skip?tr("Scene automate: oprite"):tr("Scene automate: pornite");
$("tog").textContent=st.narr?"🔊 "+tr("Narator pornit"):"🔇 "+tr("Narator oprit");
$("gsel").value=st.gender||"female";
if(gl)sz();
if(m==="menu"){U.innerHTML='<h2>'+tr("Alege o misiune")+'</h2>'+lst(MS.map(function(x,i){return bt_("m",i,'<b>'+tr(x.n)+'</b><br>'+tr(CH[x.lead].n)+' · '+VEH[x.veh].e+' '+tr(VEH[x.veh].n)+' · +'+x.pay+' '+tr("monede")+(st.done[i]?' · '+tr("terminată ✓"):''))}))+lst([bt_("city","",'🏙️ '+tr("Mergi în oraș")+(st.done[0]?'':' ('+tr("se deblochează după prima misiune")+')'),st.done[0]?"":" disabled"),'<button data-a="reset" class="sm">'+(RS?tr("Sigur? Apasă din nou"):tr("Șterge progresul"))+'</button>']);return}
if(m==="story"){storyH();return}
cityH()}
var RS=false;
function storyH(){
if(gl)build();
var mi=MS[st.m],sc=SCN(),fin=st.scene==="final",paras=sc.p.slice();
if(sc.x&&sc.x[st.who])paras.push(sc.x[st.who]);
var ch=sc.c.map(function(c,i){if(c.hide&&h(c.hide))return"";if(c.show&&!c.show())return"";var ok=!c.ok||c.ok();return '<button data-a="ch" data-v="'+i+'"'+(ok?'':' class="locked"')+'>'+(ok?"":"🔒 ")+tr(c.t)+'</button>'}).join("");
ch+=LT().map(function(l,i){if(st.looted.indexOf(lootId(i))>-1)return"";return '<button data-a="loot" data-v="'+i+'">'+tr(l.t==="chest"?"Deschide cufărul din colț":"Caută în cutia de carton")+'</button>'}).join("");
if(fin){var v=VEH[mi.veh];paras.push(st.lang==="en"?"Mission complete. You received "+mi.pay+" coins and the vehicle: "+v.e+" "+tr(v.n)+".":"Misiune terminată. Ai primit "+mi.pay+" monede și vehiculul: "+v.e+" "+v.n+".");ch='<button data-a="leave">'+tr("Pleacă cu")+' '+v.e+' '+tr(v.n)+'</button>'}
var q=mi.Q.map(function(x){var d=x[0]==="fin"?fin:h(x[0]);return '<li class="'+(d?"done":"")+'">'+(d?"✓ ":"○ ")+tr(x[1])+'</li>'}).join("");
var inv=st.inv.length?st.inv.map(function(k){return '<li>'+tr(ITEMS[k])+'</li>'}).join(""):'<li>'+tr("Nimic încă")+'</li>';
$("ui").innerHTML=chars()+'<p style="font-size:15px;color:var(--mute)">'+tr(CH[st.who].n)+', '+tr(CH[st.who].r)+'. '+tr(CH[st.who].d)+'</p><h2>'+tr(sc.t)+'</h2>'+paras.map(function(x){return'<p>'+tr(x)+'</p>'}).join("")+(NOTE?'<p class="note">'+tr(NOTE)+'</p>':'')+'<div class="list">'+ch+'</div><div class="meta"><div>'+tr("Misiuni")+'<ul>'+q+'</ul></div><div>'+tr("Inventar")+'<ul>'+inv+'</ul></div><div>'+tr("Artefacte")+'<ul>'+artL()+'</ul></div></div>';
speak((st.lang==="en"?(NOTE?tr(NOTE):tr(sc.t))+". "+paras.map(function(x){return tr(x)}).join(" "):(NOTE?NOTE:sc.t)+". "+paras.join(" ")))}
function cityH(){
var U=$("ui"),s=st.shop;
if(!s){U.innerHTML='<h2>'+tr("Oraș")+'</h2><p>'+tr("Folosești:")+' '+VEH[st.cur].e+' '+tr(VEH[st.cur].n)+' ('+VEH[st.cur].sp+' m/s). '+tr("Mergi cu W A S D sau cu săgețile, ori cu butoanele de pe ecran.")+' '+tr("Trage cu mouse-ul sau cu degetul ca să te uiți în jur.")+' '+tr("Lângă o clădire sau un vânzător apare un buton.")+'</p>'+lst([bt_("phone","",'📱 '+tr("Telefon: fotografiază artefacte")+' ('+st.art.length+' '+tr("artefacte")+' '+tr("la tine")+')')]);return}
var x='<h2>'+tr({apt:"Apartamentul tău",gar:"Garajul tău",cl:"Magazin de haine",veh:"Magazin de vehicule",pawn:"Amanet",str:"Vânzător stradal",tel:"Telefonul tău"}[s])+'</h2><p>🪙 '+st.coins+' '+tr("monede")+'</p>';
if(s==="apt"){x+='<p>'+tr("Alege personajul și hainele lui.")+'</p>'+chars()+lst(st.ownO.map(function(k){return bt_("wear",k,(st.out[st.who]===k?"✓ ":"")+tr(OUT[k].n)+" ("+tr("poartă")+" "+tr(CH[st.who].n)+")")}))}
else if(s==="gar"){x+=lst(st.veh.map(function(k){return bt_("use",k,(st.cur===k?"✓ ":"")+VEH[k].e+" "+tr(VEH[k].n)+" · "+VEH[k].sp+" m/s")}))}
else if(s==="cl"){x+=lst(Object.keys(OUT).filter(function(k){return k!=="base"}).map(function(k){var o=st.ownO.indexOf(k)>-1;return bt_("buyO",k,tr(OUT[k].n)+" · "+(o?tr("cumpărat ✓"):OUT[k].p+" "+tr("monede")),o||st.coins<OUT[k].p?" disabled":"")}))}
else if(s==="pawn"||s==="str"||s==="tel"){x+=sellH(s)}
else{x+=lst(Object.keys(VEH).filter(function(k){return VEH[k].p>0}).map(function(k){var o=st.veh.indexOf(k)>-1;return bt_("buyV",k,VEH[k].e+" "+tr(VEH[k].n)+" · "+VEH[k].sp+" m/s · "+(o?tr("cumpărat ✓"):VEH[k].p+" "+tr("monede")),o||st.coins<VEH[k].p?" disabled":"")}))}
U.innerHTML=x+(NOTE?'<p class="note">'+tr(NOTE)+'</p>':'')+'<div class="list"><button data-a="close">'+tr("Ieși")+'</button></div>'}
function sellH(s){var u=artU();
if(!u.length)return '<p>'+tr("Nu ai niciun artefact. Caută prin cutii și cufere în timpul misiunilor.")+'</p>';
if(s==="pawn")return '<p>'+tr("Prețuri fixe. Un artefact valorează cât scrie.")+'</p>'+lst(u.map(function(a){return bt_("sell",a+"|pawn",tr("Vinde")+" "+tr(ART[a].n)+" · "+ART[a].v+" "+tr("monede")+(cnt(a)>1?" (×"+cnt(a)+")":""))}));
if(s==="str")return '<p>'+tr("Prețul se negociază pe loc și poate ieși mai bun sau mai prost decât la amanet.")+'</p>'+lst(u.map(function(a){return bt_("sell",a+"|str",tr("Vinde")+" "+tr(ART[a].n)+" · "+tr("ofertă între")+" "+Math.round(ART[a].v*.6)+" și "+Math.round(ART[a].v*1.4)+" "+tr("monede"))}));
return '<p>'+tr("Fotografiază artefactele. O poză nouă îți aduce 10 monede de la urmăritori, iar artefactul rămâne al tău.")+'</p>'+lst(u.map(function(a){var d=st.ph.indexOf(a)>-1;return bt_("photo",a,"📷 "+tr(ART[a].n)+(d?" · "+tr("fotografiat ✓"):" · +10 "+tr("monede")),d?" disabled":"")}))}

var ACT={
m:function(i){i=+i;var m=MS[i];st.m=i;st.inv=[];st.who=m.lead;st.scene=m.s0;st.mode="story";save();ui();cut("arrive",function(){if(gl)build()})},
city:function(){if(!st.done[0])return;st.mode="city";st.shop=null;RS=false;save();ui()},
reset:function(){if(!RS){RS=true;ui();return}var n=st.narr,v=st.voice,s=st.skip;st=fresh();st.narr=n;st.voice=v;st.skip=s;RS=false;save();ui()},
who:function(k){st.who=k;save();ui(st.mode==="story"?"Acum acționează "+CH[k].n+".":"")},
ch:function(i){var c=SCN().c[+i],ok=!c.ok||c.ok(),k=!ok?"fail":(typeof c.k==="function"?c.k():(c.k||"walk"));
cut(k,function(){if(!ok){ui(tr(c.lock));return}
if(c.give||c.take){if(c.take)st.inv=st.inv.filter(function(x){return x!==c.take});if(c.give)st.inv.push(c.give);save();ui(tr(c.note));return}
st.scene=c.go;if(c.go==="final"){var m=MS[st.m];if(!st.done[st.m]){st.done[st.m]=1;st.coins+=m.pay;if(st.veh.indexOf(m.veh)<0)st.veh.push(m.veh);st.cur=m.veh}}save();ui()})},
leave:function(){cut("leave",function(){st.mode="menu";save();ui()})},
close:function(){st.shop=null;save();ui()},
use:function(k){st.cur=k;save();ui()},
wear:function(k){st.out[st.who]=k;save();ui()},
buyO:function(k){if(st.coins>=OUT[k].p&&st.ownO.indexOf(k)<0){st.coins-=OUT[k].p;st.ownO.push(k);st.out[st.who]=k;save();ui()}},
buyV:function(k){if(st.coins>=VEH[k].p&&st.veh.indexOf(k)<0){st.coins-=VEH[k].p;st.veh.push(k);st.cur=k;save();ui()}},
loot:function(i){i=+i;var l=LT()[i];if(!l||st.looted.indexOf(lootId(i))>-1)return;LTX=1.7+i*1.5;
cut(l.t==="chest"?"lootc":"lootb",function(){st.looted.push(lootId(i));st.coins+=l.c;var n=tr("Ai găsit")+" "+l.c+" "+tr("monede");if(l.a){st.art.push(l.a);n+=" "+tr("și un artefact:")+" "+tr(ART[l.a].n)}save();ui(n+".")})},
phone:function(){st.shop="tel";K={};ui()},
sell:function(v){var p=v.split("|"),a=p[0],i=st.art.indexOf(a);if(i<0)return;var pr=p[1]==="pawn"?ART[a].v:Math.round(ART[a].v*(.6+Math.random()*.8));st.art.splice(i,1);st.coins+=pr;save();ui(tr(ART[a].n)+" "+tr("vândut pentru")+" "+pr+" "+tr("monede")+".")},
photo:function(a){if(st.ph.indexOf(a)>-1||st.art.indexOf(a)<0)return;st.ph.push(a);st.coins+=10;save();ui(tr("Poză făcută:")+" "+tr(ART[a].n)+". +10 "+tr("monede")+".")}};
$("ui").addEventListener("click",function(e){var b=e.target.closest("button");if(!b||busy||b.disabled)return;heard=true;var f=ACT[b.dataset.a];if(f)f(b.dataset.v)});
$("mn").addEventListener("click",function(){if(cutS){cutS=null;busy=false;$("skipb").style.display="none"}st.mode="menu";st.shop=null;RS=false;save();ui()});
$("sk").addEventListener("click",function(){if(cutS)endCut();st.skip=!st.skip;save();ui()});
$("skipb").addEventListener("click",function(){if(cutS)endCut()});
$("tog").addEventListener("click",function(){heard=true;st.narr=!st.narr;save();if(!st.narr&&window.speechSynthesis)speechSynthesis.cancel();ui(NOTE)});
$("again").addEventListener("click",function(){heard=true;var w0=st.narr;st.narr=true;speak(lastSpoken);st.narr=w0});
$("langBtn").addEventListener("click",function(e){e.stopPropagation();var m=$("langMenu"),open=!m.hidden;m.hidden=open;$("langBtn").setAttribute("aria-expanded",String(!open))});[].forEach.call($("langMenu").querySelectorAll("button[data-lang]"),function(b){b.addEventListener("click",function(){heard=true;st.lang=b.dataset.lang;st.voice="";$("langMenu").hidden=true;$("langBtn").setAttribute("aria-expanded","false");save();fillVoices();ui(NOTE)})});document.addEventListener("click",function(e){if(!e.target.closest(".langWrap")){$("langMenu").hidden=true;$("langBtn").setAttribute("aria-expanded","false")}});
$("gsel").addEventListener("change",function(e){heard=true;st.gender=e.target.value;st.voice="";save();fillVoices();speak(lastSpokenSource)});
$("vsel").addEventListener("change",function(e){heard=true;st.voice=e.target.value;save();speak(lastSpokenSource)});
$("prompt").addEventListener("click",function(){if(NEAR){st.shop=NEAR.id;K={};NEAR=null;$("prompt").style.display="none";save();ui()}});
addEventListener("keydown",function(e){if(st.mode==="city"&&!st.shop){K[e.key.toLowerCase()]=true;if(e.key.indexOf("Arrow")===0)e.preventDefault()}});
addEventListener("keyup",function(e){K[e.key.toLowerCase()]=false});
[].forEach.call($("pad").children,function(b){var k=b.dataset.k;b.addEventListener("pointerdown",function(e){e.preventDefault();K[k]=true});["pointerup","pointerleave","pointercancel"].forEach(function(ev){b.addEventListener(ev,function(){K[k]=false})})});
var DX=null;$("cv").addEventListener("pointerdown",function(e){DX=e.clientX});addEventListener("pointerup",function(){DX=null});
$("cv").addEventListener("pointermove",function(e){if(DX!==null&&st.mode==="city"&&!st.shop){st.pos.a-=(e.clientX-DX)*.006;DX=e.clientX}});
if(window.speechSynthesis){fillVoices();speechSynthesis.onvoiceschanged=fillVoices}
init3d();
if(st.mode==="story"&&(!gl||!MS[st.m].S[st.scene]))st.mode="menu";
if(st.mode==="city"&&!st.done[0])st.mode="menu";
ui();
