"use strict";function _inheritsLoose(t,o){t.prototype=Object.create(o.prototype),t.prototype.constructor=t,_setPrototypeOf(t,o);}function _wrapNativeSuper(t){var r="function"==typeof Map?new Map():void 0;return _wrapNativeSuper=function(t){if(null===t||!_isNativeFunction(t))return t;if("function"!=typeof t)throw new TypeError("Super expression must either be null or a function");if(void 0!==r){if(r.has(t))return r.get(t);r.set(t,Wrapper);}function Wrapper(){return _construct(t,arguments,_getPrototypeOf(this).constructor);}return Wrapper.prototype=Object.create(t.prototype,{constructor:{value:Wrapper,enumerable:!1,writable:!0,configurable:!0}}),_setPrototypeOf(Wrapper,t);},_wrapNativeSuper(t);}function _construct(t,e,r){if(_isNativeReflectConstruct())return Reflect.construct.apply(null,arguments);var o=[null];o.push.apply(o,e);var p=new(t.bind.apply(t,o))();return r&&_setPrototypeOf(p,r.prototype),p;}function _isNativeReflectConstruct(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}));}catch(t){}return(_isNativeReflectConstruct=function(){return!!t;})();}function _isNativeFunction(t){try{return-1!==Function.toString.call(t).indexOf("[native code]");}catch(n){return"function"==typeof t;}}function _setPrototypeOf(t,e){return _setPrototypeOf=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t;},_setPrototypeOf(t,e);}function _getPrototypeOf(t){return _getPrototypeOf=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t);},_getPrototypeOf(t);}/**
 * Utils
 *
 * Generic functions that we haven't found a better place for yet.
 *
 * @author Guangcong Luo <guangcongluo@gmail.com>
 * @license MIT
 */






function toID(text){
if(text!=null&&text.id){
text=text.id;
}else if(text!=null&&text.userid){
text=text.userid;
}
if(typeof text!=='string'&&typeof text!=='number')return'';
return(""+text).toLowerCase().replace(/[^a-z0-9]+/g,'');
}

function toUserid(text){
return toID(text);
}


var PSUtils=new(function(){function _class(){}var _proto=_class.prototype;_proto.










splitFirst=function splitFirst(str,delimiter){var limit=arguments.length>2&&arguments[2]!==undefined?arguments[2]:1;
var splitStr=[];
while(splitStr.length<limit){
var delimiterIndex=str.indexOf(delimiter);
if(delimiterIndex>=0){
splitStr.push(str.slice(0,delimiterIndex));
str=str.slice(delimiterIndex+delimiter.length);
}else{
splitStr.push(str);
str='';
}
}
splitStr.push(str);
return splitStr;
};_proto.












compare=function compare(a,b){
if(typeof a==='number'){
return a-b;
}
if(typeof a==='string'){
return a.localeCompare(b);
}
if(typeof a==='boolean'){
return(a?1:2)-(b?1:2);
}
if(Array.isArray(a)){
for(var i=0;i<a.length;i++){
var comparison=PSUtils.compare(a[i],b[i]);
if(comparison)return comparison;
}
return 0;
}
if(a.reverse){
return PSUtils.compare(b.reverse,a.reverse);
}
throw new Error("Passed value "+a+" is not comparable");
};_proto.












sortBy=function sortBy(array,callback){
if(!callback)return array.sort(PSUtils.compare);
return array.sort(function(a,b){return PSUtils.compare(callback(a),callback(b));});
};_proto.
normalizeError=function normalizeError(err){
var stack=err.stack||'';
var messagePrefix=err.name+": "+err.message;



if(stack&&!stack.startsWith(messagePrefix)){
return messagePrefix+"\n"+stack;
}
return stack||messagePrefix;
};return _class;}())(
);





function toRoomid(roomid){
return roomid.replace(/[^a-zA-Z0-9-]+/g,'').toLowerCase();
}

function toName(name){
if(typeof name!=='string'&&typeof name!=='number')return'';
name=(""+name).replace(/[|\s[\],\u202e]+/g,' ').trim();
if(name.length>18)name=name.substr(0,18).trim();


name=name.replace(
/[\u0300-\u036f\u0483-\u0489\u0610-\u0615\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06ED\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]{3,}/g,
''
);
name=name.replace(/[\u239b-\u23b9]/g,'');

return name;
}var














HttpError=function(_Error){


function HttpError(message,statusCode,body){var _this;
_this=_Error.call(this,message)||this;_this.statusCode=void 0;_this.body=void 0;
_this.name='HttpError';
_this.statusCode=statusCode;
_this.body=body;
try{
Error.captureStackTrace(_this,HttpError);
}catch(_unused){}return _this;
}_inheritsLoose(HttpError,_Error);return HttpError;}(_wrapNativeSuper(Error));var

NetRequest=function(){

function NetRequest(uri){this.uri=void 0;
this.uri=uri;
}var _proto2=NetRequest.prototype;_proto2.









get=function get(){var _this2=this;var opts=arguments.length>0&&arguments[0]!==undefined?arguments[0]:{};
return new Promise(function(resolve,reject){
var xhr=new XMLHttpRequest();
var uri=_this2.uri;
var query=opts.query&&Net.encodeQuery(opts.query);
if(query)uri+=(uri.includes('?')?'&':'?')+query;
xhr.open(opts.method||'GET',uri);
xhr.onreadystatechange=function(){
var DONE=4;
if(xhr.readyState===DONE){
if(xhr.status>=200&&xhr.status<300){
resolve(xhr.responseText||'');
return;
}
var err=new HttpError(xhr.statusText||"Connection error",xhr.status,xhr.responseText);
reject(err);
}
};
if(opts.jsonBody!==undefined){
xhr.setRequestHeader("Content-Type","application/json");
xhr.send(JSON.stringify(opts.jsonBody));
}else if(opts.body){
xhr.setRequestHeader("Content-Type","application/x-www-form-urlencoded");
xhr.send(Net.encodeQuery(opts.body));
}else{
xhr.send();
}
});
};_proto2.












post=function post(){var opts=arguments.length>0&&arguments[0]!==undefined?arguments[0]:{};var body=arguments.length>1?arguments[1]:undefined;
if(!body)body=opts.body;
return this.get(Object.assign({},
opts,{
method:'POST',
body:body})
);
};return NetRequest;}();


function Net(uri){
if(uri.startsWith('/')&&!uri.startsWith('//')&&Net.defaultRoute)uri=Net.defaultRoute+uri;
if(uri.startsWith('//')&&document.location.protocol==='file:')uri='https:'+uri;
return new NetRequest(uri);
}

Net.defaultRoute='';

Net.encodeQuery=function(data){
if(typeof data==='string')return data;
var urlencodedData='';
for(var _key in data){
var value=data[_key];
if(value===undefined)continue;
if(urlencodedData)urlencodedData+='&';
if(value===true)value='on';
if(value===false||value===null)value='';
urlencodedData+=encodeURIComponent(_key)+'='+encodeURIComponent(value);
}
return urlencodedData;
};

Net.decodeQuery=function(query){
var out={};
var questionIndex=query.indexOf('?');
if(questionIndex>=0)query=query.slice(questionIndex+1);
query=query.replace(/\+/g,' ');for(var _i2=0,_query$split2=
query.split('&');_i2<_query$split2.length;_i2++){var queryPart=_query$split2[_i2];
if(!queryPart)continue;
var _PSUtils$splitFirst=PSUtils.splitFirst(queryPart,'='),_key2=_PSUtils$splitFirst[0],value=_PSUtils$splitFirst[1];
out[decodeURIComponent(_key2)]=decodeURIComponent(value);
}
return out;
};

Net.formData=function(form){

var elements=form.querySelectorAll('input[name], select[name], textarea[name]');
var out={};for(var _i4=0;_i4<
elements.length;_i4++){var element=elements[_i4];
if(element.type==='checkbox'){
out[element.name]=element.getAttribute('value')?
element.checked?element.value:'':

!!element.checked;

}else if(element.type!=='radio'||element.checked){
out[element.name]=element.value;
}
}
return out;
};
"use strict";/**
 * Pokemon Showdown Dex Data
 *
 * A collection of data and definitions for src/battle-dex.ts.
 *
 * Larger data has their own files in data/, so this is just for small
 * miscellaneous data that doesn't need its own file.
 *
 * Licensing note: PS's client has complicated licensing:
 * - The client as a whole is AGPLv3
 * - The battle replay/animation engine (battle-*.ts) by itself is MIT
 *
 * @author Guangcong Luo <guangcongluo@gmail.com>
 * @license MIT
 */var




























BattleFormat=





























function BattleFormat(name,data){this.id=void 0;this.name=void 0;this.effectType='Format';this.gen=void 0;this.mod=void 0;this.team=null;this.section='';this.column=0;this.searchShow=undefined;this.challengeShow=undefined;this.tournamentShow=undefined;this.bestOfDefault=undefined;this.teraPreviewDefault=undefined;this.itemClauseDefault=undefined;this.rated=false;this.teambuilderLevel=undefined;this.partner=undefined;this.teambuilderFormat=undefined;this.battleFormat=undefined;this.isTeambuilderFormat=false;this.isLetsGo=void 0;this.isNatDex=void 0;this.isBDSP=void 0;this.isChampions=void 0;this.allowMultipleMegas=void 0;this.formeLegality='normal';this.abilityLegality='normal';this.defaultLevel=100;
this.id=toID(name);
this.name=name;
var id=this.id;
this.gen=!id?Dex.gen:id.startsWith('gen')?parseInt(id.charAt(3))||Dex.gen:6;
this.isLetsGo=id.includes('letsgo');
this.isNatDex=id.includes('nationaldex')||id.includes('natdex');
this.isBDSP=id.includes('bdsp');
this.isChampions=id.includes('champions');
this.allowMultipleMegas=id.includes('mega');
this.mod="gen"+this.gen;
if(this.gen===7&&this.isLetsGo)this.mod='gen7letsgo';
if(this.gen===8&&this.isBDSP)this.mod='gen8bdsp';
if(this.gen===9&&this.isChampions)this.mod='champions';
if(id.includes('almostanyability')||id.includes('aaa'))this.abilityLegality='hackmons';
if(id.includes('hackmons')||id.includes('bh')){
this.formeLegality='hackmons';
this.abilityLegality='hackmons';
}else if(id.includes('metronome')||id.includes('customgame')){
this.formeLegality='custom';
this.abilityLegality='hackmons';
}
if(
id.includes('vgc')||id.includes('bss')||id.includes('ultrasinnohclassic')||
id.includes('battlespot')||id.includes('battlestadium')||id.includes('battlefestival')||
this.isLetsGo||this.isChampions&&!this.isNatDex)
this.defaultLevel=50;
if(id.includes('lc'))this.defaultLevel=5;
if(data)Object.assign(this,data);
};











var BattleNatureData={
Adamant:{
plus:'atk',
minus:'spa'
},
Bashful:{},
Bold:{
plus:'def',
minus:'atk'
},
Brave:{
plus:'atk',
minus:'spe'
},
Calm:{
plus:'spd',
minus:'atk'
},
Careful:{
plus:'spd',
minus:'spa'
},
Docile:{},
Gentle:{
plus:'spd',
minus:'def'
},
Hardy:{},
Hasty:{
plus:'spe',
minus:'def'
},
Impish:{
plus:'def',
minus:'spa'
},
Jolly:{
plus:'spe',
minus:'spa'
},
Lax:{
plus:'def',
minus:'spd'
},
Lonely:{
plus:'atk',
minus:'def'
},
Mild:{
plus:'spa',
minus:'def'
},
Modest:{
plus:'spa',
minus:'atk'
},
Naive:{
plus:'spe',
minus:'spd'
},
Naughty:{
plus:'atk',
minus:'spd'
},
Quiet:{
plus:'spa',
minus:'spe'
},
Quirky:{},
Rash:{
plus:'spa',
minus:'spd'
},
Relaxed:{
plus:'def',
minus:'spe'
},
Sassy:{
plus:'spd',
minus:'spe'
},
Serious:{},
Timid:{
plus:'spe',
minus:'atk'
}
};

var BattleNatures={};
for(var natureName in BattleNatureData){
var name=natureName;
var data=BattleNatureData[name];
BattleNatures[name]=Object.assign({},
data,{
id:name.toLowerCase(),
name:name,
gen:3,
effectType:'Nature',
exists:true});

}

var BattleStatIDs={
H:'hp',
HP:'hp',
hp:'hp',
A:'atk',
Atk:'atk',
atk:'atk',
B:'def',
Def:'def',
def:'def',
C:'spa',
SpA:'spa',
SAtk:'spa',
SpAtk:'spa',
spa:'spa',
CD:'spa',
spc:'spa',
Spc:'spa',
D:'spd',
SpD:'spd',
SDef:'spd',
SpDef:'spd',
spd:'spd',
S:'spe',
Spe:'spe',
Spd:'spe',
spe:'spe'
};

var BattleStatNames={
hp:'HP',
atk:'Atk',
def:'Def',
spa:'SpA',
spd:'SpD',
spe:'Spe'
};




var BattleBaseSpeciesChart=[
"unown","burmy","shellos","gastrodon","deerling","sawsbuck","vivillon","flabebe","floette","florges","furfrou","minior","alcremie","tatsugiri","pokestarufo","pokestarbrycenman","pokestarmt","pokestarmt2","pokestartransport","pokestargiant","pokestarhumanoid","pokestarmonster","pokestarf00","pokestarf002","pokestarspirit","pokestarblackdoor","pokestarwhitedoor","pokestarblackbelt"];



var BattlePokemonIconIndexes={

egg:1032+1,
pikachubelle:1032+2,
pikachulibre:1032+3,
pikachuphd:1032+4,
pikachupopstar:1032+5,
pikachurockstar:1032+6,
pikachucosplay:1032+7,
unownexclamation:1032+8,
unownquestion:1032+9,
unownb:1032+10,
unownc:1032+11,
unownd:1032+12,
unowne:1032+13,
unownf:1032+14,
unowng:1032+15,
unownh:1032+16,
unowni:1032+17,
unownj:1032+18,
unownk:1032+19,
unownl:1032+20,
unownm:1032+21,
unownn:1032+22,
unowno:1032+23,
unownp:1032+24,
unownq:1032+25,
unownr:1032+26,
unowns:1032+27,
unownt:1032+28,
unownu:1032+29,
unownv:1032+30,
unownw:1032+31,
unownx:1032+32,
unowny:1032+33,
unownz:1032+34,
castformrainy:1032+35,
castformsnowy:1032+36,
castformsunny:1032+37,
deoxysattack:1032+38,
deoxysdefense:1032+39,
deoxysspeed:1032+40,
burmysandy:1032+41,
burmytrash:1032+42,
wormadamsandy:1032+43,
wormadamtrash:1032+44,
cherrimsunshine:1032+45,
shelloseast:1032+46,
gastrodoneast:1032+47,
rotomfan:1032+48,
rotomfrost:1032+49,
rotomheat:1032+50,
rotommow:1032+51,
rotomwash:1032+52,
giratinaorigin:1032+53,
shayminsky:1032+54,
unfezantf:1032+55,
basculinbluestriped:1032+56,
darmanitanzen:1032+57,
deerlingautumn:1032+58,
deerlingsummer:1032+59,
deerlingwinter:1032+60,
sawsbuckautumn:1032+61,
sawsbucksummer:1032+62,
sawsbuckwinter:1032+63,
frillishf:1032+64,
jellicentf:1032+65,
tornadustherian:1032+66,
thundurustherian:1032+67,
landorustherian:1032+68,
kyuremblack:1032+69,
kyuremwhite:1032+70,
keldeoresolute:1032+71,
meloettapirouette:1032+72,
vivillonarchipelago:1032+73,
vivilloncontinental:1032+74,
vivillonelegant:1032+75,
vivillonfancy:1032+76,
vivillongarden:1032+77,
vivillonhighplains:1032+78,
vivillonicysnow:1032+79,
vivillonjungle:1032+80,
vivillonmarine:1032+81,
vivillonmodern:1032+82,
vivillonmonsoon:1032+83,
vivillonocean:1032+84,
vivillonpokeball:1032+85,
vivillonpolar:1032+86,
vivillonriver:1032+87,
vivillonsandstorm:1032+88,
vivillonsavanna:1032+89,
vivillonsun:1032+90,
vivillontundra:1032+91,
pyroarf:1032+92,
flabebeblue:1032+93,
flabebeorange:1032+94,
flabebewhite:1032+95,
flabebeyellow:1032+96,
floetteblue:1032+97,
floetteeternal:1032+98,
floetteorange:1032+99,
floettewhite:1032+100,
floetteyellow:1032+101,
florgesblue:1032+102,
florgesorange:1032+103,
florgeswhite:1032+104,
florgesyellow:1032+105,
furfroudandy:1032+106,
furfroudebutante:1032+107,
furfroudiamond:1032+108,
furfrouheart:1032+109,
furfroukabuki:1032+110,
furfroulareine:1032+111,
furfroumatron:1032+112,
furfroupharaoh:1032+113,
furfroustar:1032+114,
meowsticf:1032+115,
aegislashblade:1032+116,
xerneasneutral:1032+117,
hoopaunbound:1032+118,
rattataalola:1032+119,
raticatealola:1032+120,
raichualola:1032+121,
sandshrewalola:1032+122,
sandslashalola:1032+123,
vulpixalola:1032+124,
ninetalesalola:1032+125,
diglettalola:1032+126,
dugtrioalola:1032+127,
meowthalola:1032+128,
persianalola:1032+129,
geodudealola:1032+130,
graveleralola:1032+131,
golemalola:1032+132,
grimeralola:1032+133,
mukalola:1032+134,
exeggutoralola:1032+135,
marowakalola:1032+136,
greninjaash:1032+137,
zygarde10:1032+138,
zygardecomplete:1032+139,
oricoriopompom:1032+140,
oricoriopau:1032+141,
oricoriosensu:1032+142,
lycanrocmidnight:1032+143,
wishiwashischool:1032+144,
miniormeteor:1032+145,
miniororange:1032+146,
minioryellow:1032+147,
miniorgreen:1032+148,
miniorblue:1032+149,
miniorindigo:1032+150,
miniorviolet:1032+151,
magearnaoriginal:1032+152,
pikachuoriginal:1032+153,
pikachuhoenn:1032+154,
pikachusinnoh:1032+155,
pikachuunova:1032+156,
pikachukalos:1032+157,
pikachualola:1032+158,
pikachupartner:1032+159,
lycanrocdusk:1032+160,
necrozmaduskmane:1032+161,
necrozmadawnwings:1032+162,
necrozmaultra:1032+163,
pikachustarter:1032+164,
eeveestarter:1032+165,
meowthgalar:1032+166,
ponytagalar:1032+167,
rapidashgalar:1032+168,
farfetchdgalar:1032+169,
weezinggalar:1032+170,
mrmimegalar:1032+171,
corsolagalar:1032+172,
zigzagoongalar:1032+173,
linoonegalar:1032+174,
darumakagalar:1032+175,
darmanitangalar:1032+176,
darmanitangalarzen:1032+177,
yamaskgalar:1032+178,
stunfiskgalar:1032+179,
cramorantgulping:1032+180,
cramorantgorging:1032+181,
toxtricitylowkey:1032+182,
alcremierubycream:1032+183,
alcremiematchacream:1032+184,
alcremiemintcream:1032+185,
alcremielemoncream:1032+186,
alcremiesaltedcream:1032+187,
alcremierubyswirl:1032+188,
alcremiecaramelswirl:1032+189,
alcremierainbowswirl:1032+190,
eiscuenoice:1032+191,
indeedeef:1032+192,
morpekohangry:1032+193,
zaciancrowned:1032+194,
zamazentacrowned:1032+195,
slowpokegalar:1032+196,
slowbrogalar:1032+197,
zarudedada:1032+198,
pikachuworld:1032+199,
articunogalar:1032+200,
zapdosgalar:1032+201,
moltresgalar:1032+202,
slowkinggalar:1032+203,
calyrexice:1032+204,
calyrexshadow:1032+205,
growlithehisui:1032+206,
arcaninehisui:1032+207,
voltorbhisui:1032+208,
electrodehisui:1032+209,
typhlosionhisui:1032+210,
qwilfishhisui:1032+211,
sneaselhisui:1032+212,
samurotthisui:1032+213,
lilliganthisui:1032+214,
zoruahisui:1032+215,
zoroarkhisui:1032+216,
braviaryhisui:1032+217,
sliggoohisui:1032+218,
goodrahisui:1032+219,
avalugghisui:1032+220,
decidueyehisui:1032+221,
basculegionf:1032+222,
enamorustherian:1032+223,
taurospaldeacombat:1032+224,
taurospaldeablaze:1032+225,
taurospaldeaaqua:1032+226,
wooperpaldea:1032+227,
oinkolognef:1032+228,
palafinhero:1032+229,
mausholdfour:1032+230,
tatsugiridroopy:1032+231,
tatsugiristretchy:1032+232,
squawkabillyblue:1032+233,
squawkabillyyellow:1032+234,
squawkabillywhite:1032+235,
gimmighoulroaming:1032+236,
dialgaorigin:1032+237,
palkiaorigin:1032+238,
basculinwhitestriped:1032+239,
ursalunabloodmoon:1032+240,
ogerponwellspring:1032+241,
ogerponhearthflame:1032+242,
ogerponcornerstone:1032+243,
terapagosterastal:1032+244,
terapagosstellar:1032+245,

arceusbug:1032+246,
arceusdark:1032+247,
arceusdragon:1032+248,
arceuselectric:1032+249,
arceusfairy:1032+250,
arceusfighting:1032+251,
arceusfire:1032+252,
arceusflying:1032+253,
arceusghost:1032+254,
arceusgrass:1032+255,
arceusground:1032+256,
arceusice:1032+257,
arceuspoison:1032+258,
arceuspsychic:1032+259,
arceusrock:1032+260,
arceussteel:1032+261,
arceuswater:1032+262,

genesectdouse:1032+263,
genesectshock:1032+264,
genesectburn:1032+265,
genesectchill:1032+266,

silvallybug:1032+267,
silvallydark:1032+268,
silvallydragon:1032+269,
silvallyelectric:1032+270,
silvallyfairy:1032+271,
silvallyfighting:1032+272,
silvallyfire:1032+273,
silvallyflying:1032+274,
silvallyghost:1032+275,
silvallygrass:1032+276,
silvallyground:1032+277,
silvallyice:1032+278,
silvallypoison:1032+279,
silvallypsychic:1032+280,
silvallyrock:1032+281,
silvallysteel:1032+282,
silvallywater:1032+283,


greninjabond:658,
gumshoostotem:735,
raticatealolatotem:1032+120,
marowakalolatotem:1032+136,
araquanidtotem:752,
lurantistotem:754,
salazzletotem:758,
vikavolttotem:738,
togedemarutotem:777,
mimikyutotem:778,
mimikyubustedtotem:778,
ribombeetotem:743,
kommoototem:784,
sinisteaantique:854,
polteageistantique:855,
poltchageistartisan:1012,
sinistchamasterpiece:1013,
ogerpontealtera:1017,
ogerponwellspringtera:1032+241,
ogerponhearthflametera:1032+242,
ogerponcornerstonetera:1032+243,
toxtricitylowkeygmax:1320+69,


venusaurmega:1320+0,
charizardmegax:1320+1,
charizardmegay:1320+2,
blastoisemega:1320+3,
beedrillmega:1320+4,
pidgeotmega:1320+5,
alakazammega:1320+6,
slowbromega:1320+7,
gengarmega:1320+8,
kangaskhanmega:1320+9,
pinsirmega:1320+10,
gyaradosmega:1320+11,
aerodactylmega:1320+12,
mewtwomegax:1320+13,
mewtwomegay:1320+14,
ampharosmega:1320+15,
steelixmega:1320+16,
scizormega:1320+17,
heracrossmega:1320+18,
houndoommega:1320+19,
tyranitarmega:1320+20,
sceptilemega:1320+21,
blazikenmega:1320+22,
swampertmega:1320+23,
gardevoirmega:1320+24,
sableyemega:1320+25,
mawilemega:1320+26,
aggronmega:1320+27,
medichammega:1320+28,
manectricmega:1320+29,
sharpedomega:1320+30,
cameruptmega:1320+31,
altariamega:1320+32,
banettemega:1320+33,
absolmega:1320+34,
glaliemega:1320+35,
salamencemega:1320+36,
metagrossmega:1320+37,
latiasmega:1320+38,
latiosmega:1320+39,
kyogreprimal:1320+40,
groudonprimal:1320+41,
rayquazamega:1320+42,
lopunnymega:1320+43,
garchompmega:1320+44,
lucariomega:1320+45,
abomasnowmega:1320+46,
gallademega:1320+47,
audinomega:1320+48,
dianciemega:1320+49,
charizardgmax:1320+50,
butterfreegmax:1320+51,
pikachugmax:1320+52,
meowthgmax:1320+53,
machampgmax:1320+54,
gengargmax:1320+55,
kinglergmax:1320+56,
laprasgmax:1320+57,
eeveegmax:1320+58,
snorlaxgmax:1320+59,
garbodorgmax:1320+60,
melmetalgmax:1320+61,
corviknightgmax:1320+62,
orbeetlegmax:1320+63,
drednawgmax:1320+64,
coalossalgmax:1320+65,
flapplegmax:1320+66,
appletungmax:1320+67,
sandacondagmax:1320+68,
toxtricitygmax:1320+69,
centiskorchgmax:1320+70,
hatterenegmax:1320+71,
grimmsnarlgmax:1320+72,
alcremiegmax:1320+73,
copperajahgmax:1320+74,
duraludongmax:1320+75,
eternatuseternamax:1320+76,
venusaurgmax:1320+77,
blastoisegmax:1320+78,
rillaboomgmax:1320+79,
cinderacegmax:1320+80,
inteleongmax:1320+81,
urshifugmax:1320+82,
urshifurapidstrikegmax:1320+83,
clefablemega:1320+84,
victreebelmega:1320+85,
starmiemega:1320+86,
dragonitemega:1320+87,
meganiummega:1320+88,
feraligatrmega:1320+89,
skarmorymega:1320+90,
froslassmega:1320+91,
emboarmega:1320+92,
excadrillmega:1320+93,
scolipedemega:1320+94,
scraftymega:1320+95,
eelektrossmega:1320+96,
chandeluremega:1320+97,
chesnaughtmega:1320+98,
delphoxmega:1320+99,
greninjamega:1320+100,
pyroarmega:1320+101,
floettemega:1320+102,
malamarmega:1320+103,
barbaraclemega:1320+104,
dragalgemega:1320+105,
hawluchamega:1320+106,
zygardemega:1320+107,
drampamega:1320+108,
falinksmega:1320+109,
raichumegax:1320+110,
raichumegay:1320+111,
chimechomega:1320+112,
absolmegaz:1320+113,
staraptormega:1320+114,
garchompmegaz:1320+115,
lucariomegaz:1320+116,
heatranmega:1320+117,
darkraimega:1320+118,
golurkmega:1320+119,
meowsticmmega:1320+120,
meowsticfmega:1320+120,
crabominablemega:1320+121,
golisopodmega:1320+122,
magearnamega:1320+123,
magearnaoriginalmega:1320+124,
zeraoramega:1320+125,
scovillainmega:1320+126,
glimmoramega:1320+127,
tatsugiricurlymega:1320+128,
tatsugiridroopymega:1320+129,
tatsugiristretchymega:1320+130,
baxcaliburmega:1320+131,


syclant:1560+0,
revenankh:1560+1,
pyroak:1560+2,
fidgit:1560+3,
stratagem:1560+4,
arghonaut:1560+5,
kitsunoh:1560+6,
cyclohm:1560+7,
colossoil:1560+8,
krilowatt:1560+9,
voodoom:1560+10,
tomohawk:1560+11,
necturna:1560+12,
mollux:1560+13,
aurumoth:1560+14,
malaconda:1560+15,
cawmodore:1560+16,
volkraken:1560+17,
plasmanta:1560+18,
naviathan:1560+19,
crucibelle:1560+20,
crucibellemega:1560+21,
kerfluffle:1560+22,
pajantom:1560+23,
jumbao:1560+24,
caribolt:1560+25,
smokomodo:1560+26,
snaelstrom:1560+27,
equilibra:1560+28,
astrolotl:1560+29,
miasmaw:1560+30,
chromera:1560+31,
venomicon:1560+32,
venomiconepilogue:1560+33,
saharaja:1560+34,
hemogoblin:1560+35,
syclar:1560+36,
embirch:1560+37,
flarelm:1560+38,
breezi:1560+39,
scratchet:1560+40,
necturine:1560+41,
cupra:1560+42,
argalis:1560+43,
brattler:1560+44,
cawdet:1560+45,
volkritter:1560+46,
snugglow:1560+47,
floatoy:1560+48,
caimanoe:1560+49,
pluffle:1560+50,
rebble:1560+51,
tactite:1560+52,
privatyke:1560+53,
nohface:1560+54,
monohm:1560+55,
duohm:1560+56,
protowatt:1560+57,
voodoll:1560+58,
mumbao:1560+59,
fawnifer:1560+60,
electrelk:1560+61,
smogecko:1560+62,
smoguana:1560+63,
swirlpool:1560+64,
coribalis:1560+65,
justyke:1560+66,
solotl:1560+67,
miasmite:1560+68,
dorsoil:1560+69,
saharascal:1560+70,
ababo:1560+71,
scattervein:1560+72,
cresceidon:1560+73,
chuggalong:1560+74,
shox:1560+75,
chuggon:1560+76,
draggalong:1560+77,
ramnarok:1560+78,
ramnarokradiant:1560+79,
flox:1560+80,
obliteryx:1560+81,
scraptor:1560+82,
mysteria:1560+83
};

var BattlePokemonIconIndexesLeft={
pikachubelle:1452+0,
pikachupopstar:1452+1,
clefairy:1452+2,
clefable:1452+3,
jigglypuff:1452+4,
wigglytuff:1452+5,
dugtrioalola:1452+6,
poliwhirl:1452+7,
poliwrath:1452+8,
mukalola:1452+9,
kingler:1452+10,
croconaw:1452+11,
cleffa:1452+12,
igglybuff:1452+13,
politoed:1452+14,
unownb:1452+15,
unownc:1452+16,
unownd:1452+17,
unowne:1452+18,
unownf:1452+19,
unowng:1452+20,
unownh:1452+21,
unownj:1452+22,
unownk:1452+23,
unownl:1452+24,
unownm:1452+25,
unownn:1452+26,
unownp:1452+27,
unownq:1452+28,
unownquestion:1452+29,
unownr:1452+30,
unowns:1452+31,
unownt:1452+32,
unownv:1452+33,
unownz:1452+34,
sneasel:1452+35,
teddiursa:1452+36,
roselia:1452+37,
zangoose:1452+38,
seviper:1452+39,
castformsnowy:1452+40,
absolmega:1452+41,
absol:1452+42,
regirock:1452+43,
torterra:1452+44,
budew:1452+45,
roserade:1452+46,
magmortar:1452+47,
togekiss:1452+48,
rotomwash:1452+49,
shayminsky:1452+50,
emboar:1452+51,
pansear:1452+52,
simisear:1452+53,
drilbur:1452+54,
excadrill:1452+55,
sawk:1452+56,
lilligant:1452+57,
garbodor:1452+58,
solosis:1452+59,
vanilluxe:1452+60,
amoonguss:1452+61,
klink:1452+62,
klang:1452+63,
klinklang:1452+64,
litwick:1452+65,
golett:1452+66,
golurk:1452+67,
kyuremblack:1452+68,
kyuremwhite:1452+69,
kyurem:1452+70,
keldeoresolute:1452+71,
meloetta:1452+72,
greninja:1452+73,
greninjabond:1452+73,
greninjaash:1452+74,
furfroudebutante:1452+75,
barbaracle:1452+76,
clauncher:1452+77,
clawitzer:1452+78,
sylveon:1452+79,
klefki:1452+80,
zygarde:1452+81,
zygarde10:1452+82,
zygardecomplete:1452+83,
dartrix:1452+84,
steenee:1452+85,
tsareena:1452+86,
comfey:1452+87,
miniormeteor:1452+88,
minior:1452+89,
miniororange:1452+90,
minioryellow:1452+91,
miniorgreen:1452+92,
miniorblue:1452+93,
miniorviolet:1452+94,
miniorindigo:1452+95,
dhelmise:1452+96,
necrozma:1452+97,
marshadow:1452+98,
pikachuoriginal:1452+99,
pikachupartner:1452+100,
necrozmaduskmane:1452+101,
necrozmadawnwings:1452+102,
necrozmaultra:1452+103,
stakataka:1452+104,
blacephalon:1452+105
};


var BattleAvatarNumbers={
1:'lucas',
2:'dawn',
3:'youngster-gen4dp',
4:'lass-gen4dp',
5:'camper',
6:'picnicker',
7:'bugcatcher-gen4dp',
8:'aromalady',
9:'twins-gen4dp',
10:'hiker-gen4',
11:'battlegirl-gen4',
12:'fisherman-gen4',
13:'cyclist-gen4',
14:'cyclistf-gen4',
15:'blackbelt-gen4dp',
16:'artist-gen4',
17:'pokemonbreeder-gen4',
18:'pokemonbreederf-gen4',
19:'cowgirl',
20:'jogger',
21:'pokefan-gen4',
22:'pokefanf-gen4',
23:'pokekid',
24:'youngcouple-gen4dp',
25:'acetrainer-gen4dp',
26:'acetrainerf-gen4dp',
27:'waitress-gen4',
28:'veteran-gen4',
29:'ninjaboy',
30:'dragontamer',
31:'birdkeeper-gen4dp',
32:'doubleteam',
33:'richboy-gen4',
34:'lady-gen4',
35:'gentleman-gen4dp',
36:'madame-gen4dp',
37:'beauty-gen4dp',
38:'collector',
39:'policeman-gen4',
40:'pokemonranger-gen4',
41:'pokemonrangerf-gen4',
42:'scientist-gen4dp',
43:'swimmer-gen4dp',
44:'swimmerf-gen4dp',
45:'tuber',
46:'tuberf',
47:'sailor',
48:'sisandbro',
49:'ruinmaniac',
50:'psychic-gen4',
51:'psychicf-gen4',
52:'gambler',
53:'guitarist-gen4',
54:'acetrainersnow',
55:'acetrainersnowf',
56:'skier',
57:'skierf-gen4dp',
58:'roughneck-gen4',
59:'clown',
60:'worker-gen4',
61:'schoolkid-gen4dp',
62:'schoolkidf-gen4',
63:'roark',
64:'barry',
65:'byron',
66:'aaron',
67:'bertha',
68:'flint',
69:'lucian',
70:'cynthia-gen4',
71:'bellepa',
72:'rancher',
73:'mars',
74:'galacticgrunt',
75:'gardenia',
76:'crasherwake',
77:'maylene',
78:'fantina',
79:'candice',
80:'volkner',
81:'parasollady-gen4',
82:'waiter-gen4dp',
83:'interviewers',
84:'cameraman',
85:'reporter',
86:'idol',
87:'cyrus',
88:'jupiter',
89:'saturn',
90:'galacticgruntf',
91:'argenta',
92:'palmer',
93:'thorton',
94:'buck',
95:'darach-caitlin',
96:'marley',
97:'mira',
98:'cheryl',
99:'riley',
100:'dahlia',
101:'ethan',
102:'lyra',
103:'twins-gen4',
104:'lass-gen4',
105:'acetrainer-gen4',
106:'acetrainerf-gen4',
107:'juggler',
108:'sage',
109:'li',
110:'gentleman-gen4',
111:'teacher',
112:'beauty',
113:'birdkeeper',
114:'swimmer-gen4',
115:'swimmerf-gen4',
116:'kimonogirl',
117:'scientist-gen4',
118:'acetrainercouple',
119:'youngcouple',
120:'supernerd',
121:'medium',
122:'schoolkid-gen4',
123:'blackbelt-gen4',
124:'pokemaniac',
125:'firebreather',
126:'burglar',
127:'biker-gen4',
128:'skierf',
129:'boarder',
130:'rocketgrunt',
131:'rocketgruntf',
132:'archer',
133:'ariana',
134:'proton',
135:'petrel',
136:'eusine',
137:'lucas-gen4pt',
138:'dawn-gen4pt',
139:'madame-gen4',
140:'waiter-gen4',
141:'falkner',
142:'bugsy',
143:'whitney',
144:'morty',
145:'chuck',
146:'jasmine',
147:'pryce',
148:'clair',
149:'will',
150:'koga',
151:'bruno',
152:'karen',
153:'lance',
154:'brock',
155:'misty',
156:'ltsurge',
157:'erika',
158:'janine',
159:'sabrina',
160:'blaine',
161:'blue',
162:'red',
163:'red',
164:'silver',
165:'giovanni',
166:'unknownf',
167:'unknown',
168:'unknown',
169:'hilbert',
170:'hilda',
171:'youngster',
172:'lass',
173:'schoolkid',
174:'schoolkidf',
175:'smasher',
176:'linebacker',
177:'waiter',
178:'waitress',
179:'chili',
180:'cilan',
181:'cress',
182:'nurseryaide',
183:'preschoolerf',
184:'preschooler',
185:'twins',
186:'pokemonbreeder',
187:'pokemonbreederf',
188:'lenora',
189:'burgh',
190:'elesa',
191:'clay',
192:'skyla',
193:'pokemonranger',
194:'pokemonrangerf',
195:'worker',
196:'backpacker',
197:'backpackerf',
198:'fisherman',
199:'musician',
200:'dancer',
201:'harlequin',
202:'artist',
203:'baker',
204:'psychic',
205:'psychicf',
206:'cheren',
207:'bianca',
208:'plasmagrunt-gen5bw',
209:'n',
210:'richboy',
211:'lady',
212:'pilot',
213:'workerice',
214:'hoopster',
215:'scientistf',
216:'clerkf',
217:'acetrainerf',
218:'acetrainer',
219:'blackbelt',
220:'scientist',
221:'striker',
222:'brycen',
223:'iris',
224:'drayden',
225:'roughneck',
226:'janitor',
227:'pokefan',
228:'pokefanf',
229:'doctor',
230:'nurse',
231:'hooligans',
232:'battlegirl',
233:'parasollady',
234:'clerk',
235:'clerk-boss',
236:'backers',
237:'backersf',
238:'veteran',
239:'veteranf',
240:'biker',
241:'infielder',
242:'hiker',
243:'madame',
244:'gentleman',
245:'plasmagruntf-gen5bw',
246:'shauntal',
247:'marshal',
248:'grimsley',
249:'caitlin',
250:'ghetsis-gen5bw',
251:'depotagent',
252:'swimmer',
253:'swimmerf',
254:'policeman',
255:'maid',
256:'ingo',
257:'alder',
258:'cyclist',
259:'cyclistf',
260:'cynthia',
261:'emmet',
262:'hilbert-wonderlauncher',
263:'hilda-wonderlauncher',
264:'hugh',
265:'rosa',
266:'nate',
267:'colress',
268:'beauty-gen5bw2',
269:'ghetsis',
270:'plasmagrunt',
271:'plasmagruntf',
272:'iris-gen5bw2',
273:'brycenman',
274:'shadowtriad',
275:'rood',
276:'zinzolin',
277:'cheren-gen5bw2',
278:'marlon',
279:'roxie',
280:'roxanne',
281:'brawly',
282:'wattson',
283:'flannery',
284:'norman',
285:'winona',
286:'tate',
287:'liza',
288:'juan',
289:'guitarist',
290:'steven',
291:'wallace',
292:'bellelba',
293:'benga',
294:'ash',
'#bw2elesa':'elesa-gen5bw2',
'#teamrocket':'teamrocket',
'#yellow':'yellow',
'#zinnia':'zinnia',
'#clemont':'clemont',
'#wally':'wally',
breeder:'pokemonbreeder',
breederf:'pokemonbreederf',
'hilbert-dueldisk':'hilbert-wonderlauncher',
'hilda-dueldisk':'hilda-wonderlauncher',
'nate-dueldisk':'nate-wonderlauncher',
'rosa-dueldisk':'rosa-wonderlauncher',

1001:'#1001',
1002:'#1002',
1003:'#1003',
1005:'#1005',
1010:'#1010'
};var

























PureEffect=





function PureEffect(id,name){this.effectType='PureEffect';this.id=void 0;this.name=void 0;this.gen=void 0;this.exists=void 0;
this.id=id;
this.name=name;
this.gen=0;
this.exists=false;
};var


Item=

























function Item(id,name,data){this.effectType='Item';this.id=void 0;this.name=void 0;this.gen=void 0;this.exists=void 0;this.num=void 0;this.spritenum=void 0;this.desc=void 0;this.shortDesc=void 0;this.megaStone=void 0;this.zMove=void 0;this.zMoveType=void 0;this.zMoveFrom=void 0;this.zMoveUser=void 0;this.onPlate=void 0;this.onMemory=void 0;this.onDrive=void 0;this.fling=void 0;this.naturalGift=void 0;this.isPokeball=void 0;this.itemUser=void 0;
if(!data||typeof data!=='object')data={};
if(data.name)name=data.name;
this.name=Dex.sanitizeName(name);
this.id=id;
this.gen=data.gen||0;
this.exists='exists'in data?!!data.exists:true;

this.num=data.num||0;
this.spritenum=data.spritenum||0;
this.desc=data.desc||data.shortDesc||'';
this.shortDesc=data.shortDesc||this.desc;

this.megaStone=data.megaStone||null;
this.zMove=data.zMove||null;
this.zMoveType=data.zMoveType||'';
this.zMoveFrom=data.zMoveFrom||'';
this.zMoveUser=data.zMoveUser||null;
this.onPlate=data.onPlate||'';
this.onMemory=data.onMemory||'';
this.onDrive=data.onDrive||'';
this.fling=data.fling||null;
this.naturalGift=data.naturalGift||null;
this.isPokeball=!!data.isPokeball;
this.itemUser=data.itemUser;

if(!this.gen){
if(this.num>=577){
this.gen=6;
}else if(this.num>=537){
this.gen=5;
}else if(this.num>=377){
this.gen=4;
}else{
this.gen=3;
}
}
};var


























































Move=









































function Move(id,name,data){var _this$maxMove;this.effectType='Move';this.id=void 0;this.name=void 0;this.gen=void 0;this.exists=void 0;this.basePower=void 0;this.accuracy=void 0;this.pp=void 0;this.type=void 0;this.category=void 0;this.priority=void 0;this.target=void 0;this.pressureTarget=void 0;this.flags=void 0;this.critRatio=void 0;this.damage=void 0;this.desc=void 0;this.shortDesc=void 0;this.isNonstandard=void 0;this.isZ=void 0;this.zMove=void 0;this.isMax=void 0;this.maxMove=void 0;this.ohko=void 0;this.recoil=void 0;this.heal=void 0;this.multihit=void 0;this.hasCrashDamage=void 0;this.basePowerCallback=void 0;this.noPPBoosts=void 0;this.status=void 0;this.secondaries=void 0;this.num=void 0;
if(!data||typeof data!=='object')data={};
if(data.name)name=data.name;
this.name=Dex.sanitizeName(name);
this.id=id;
this.gen=data.gen||0;
this.exists='exists'in data?!!data.exists:true;

this.basePower=data.basePower||0;
this.accuracy=data.accuracy||0;
this.pp=data.pp||1;
this.type=data.type||'???';
this.category=data.category||'Physical';
this.priority=data.priority||0;
this.target=data.target||'normal';
this.pressureTarget=data.pressureTarget||this.target;
this.flags=data.flags||{};
this.critRatio=data.critRatio===0?0:data.critRatio||1;
this.damage=data.damage;


this.desc=data.desc;
this.shortDesc=data.shortDesc;
this.isNonstandard=data.isNonstandard||null;
this.isZ=data.isZ||'';
this.zMove=data.zMove||{};
this.ohko=data.ohko||null;
this.recoil=data.recoil||null;
this.heal=data.heal||null;
this.multihit=data.multihit||null;
this.hasCrashDamage=data.hasCrashDamage||false;
this.basePowerCallback=!!data.basePowerCallback;
this.noPPBoosts=data.noPPBoosts||false;
this.status=data.status||'';
this.secondaries=data.secondaries||(data.secondary?[data.secondary]:null);

this.isMax=data.isMax||false;
this.maxMove=data.maxMove||{basePower:0};
if(this.category!=='Status'&&!((_this$maxMove=this.maxMove)!=null&&_this$maxMove.basePower)){
if(this.isZ||this.isMax){
this.maxMove={basePower:1};
}else if(!this.basePower){
this.maxMove={basePower:100};
}else if(['Fighting','Poison'].includes(this.type)){
if(this.basePower>=150){
this.maxMove={basePower:100};
}else if(this.basePower>=110){
this.maxMove={basePower:95};
}else if(this.basePower>=75){
this.maxMove={basePower:90};
}else if(this.basePower>=65){
this.maxMove={basePower:85};
}else if(this.basePower>=55){
this.maxMove={basePower:80};
}else if(this.basePower>=45){
this.maxMove={basePower:75};
}else{
this.maxMove={basePower:70};
}
}else{
if(this.basePower>=150){
this.maxMove={basePower:150};
}else if(this.basePower>=110){
this.maxMove={basePower:140};
}else if(this.basePower>=75){
this.maxMove={basePower:130};
}else if(this.basePower>=65){
this.maxMove={basePower:120};
}else if(this.basePower>=55){
this.maxMove={basePower:110};
}else if(this.basePower>=45){
this.maxMove={basePower:100};
}else{
this.maxMove={basePower:90};
}
}
}

if(this.category!=='Status'&&!this.isZ&&!this.isMax){
var basePower=this.basePower;
this.zMove={};
if(Array.isArray(this.multihit))basePower*=3;
if(!basePower){
this.zMove.basePower=100;
}else if(basePower>=140){
this.zMove.basePower=200;
}else if(basePower>=130){
this.zMove.basePower=195;
}else if(basePower>=120){
this.zMove.basePower=190;
}else if(basePower>=110){
this.zMove.basePower=185;
}else if(basePower>=100){
this.zMove.basePower=180;
}else if(basePower>=90){
this.zMove.basePower=175;
}else if(basePower>=80){
this.zMove.basePower=160;
}else if(basePower>=70){
this.zMove.basePower=140;
}else if(basePower>=60){
this.zMove.basePower=120;
}else{
this.zMove.basePower=100;
}
if(data.zMove)this.zMove.basePower=data.zMove.basePower;
}

this.num=data.num||0;
if(!this.gen){
if(this.num>=743){
this.gen=8;
}else if(this.num>=622){
this.gen=7;
}else if(this.num>=560){
this.gen=6;
}else if(this.num>=468){
this.gen=5;
}else if(this.num>=355){
this.gen=4;
}else if(this.num>=252){
this.gen=3;
}else if(this.num>=166){
this.gen=2;
}else if(this.num>=1){
this.gen=1;
}
}
};var





















Ability=















function Ability(id,name,data){this.effectType='Ability';this.id=void 0;this.name=void 0;this.gen=void 0;this.exists=void 0;this.num=void 0;this.shortDesc=void 0;this.desc=void 0;this.rating=void 0;this.flags=void 0;this.isNonstandard=void 0;
if(!data||typeof data!=='object')data={};
if(data.name)name=data.name;
this.name=Dex.sanitizeName(name);
this.id=id;
this.gen=data.gen||0;
this.exists='exists'in data?!!data.exists:true;
this.num=data.num||0;
this.shortDesc=data.shortDesc||data.desc||'';
this.desc=data.desc||data.shortDesc||'';
this.rating=data.rating||1;
this.flags=data.flags||{};
this.isNonstandard=data.isNonstandard||null;
if(!this.gen){
if(this.num>=234){
this.gen=8;
}else if(this.num>=192){
this.gen=7;
}else if(this.num>=165){
this.gen=6;
}else if(this.num>=124){
this.gen=5;
}else if(this.num>=77){
this.gen=4;
}else if(this.num>=1){
this.gen=3;
}
}
};var


Species=


























































function Species(id,name,data){this.effectType='Species';this.id=void 0;this.name=void 0;this.gen=void 0;this.exists=void 0;this.baseSpecies=void 0;this.forme=void 0;this.formeid=void 0;this.spriteid=void 0;this.baseForme=void 0;this.num=void 0;this.types=void 0;this.abilities=void 0;this.baseStats=void 0;this.bst=void 0;this.weightkg=void 0;this.heightm=void 0;this.gender=void 0;this.color=void 0;this.genderRatio=void 0;this.eggGroups=void 0;this.tags=void 0;this.otherFormes=void 0;this.cosmeticFormes=void 0;this.evos=void 0;this.prevo=void 0;this.evoType=void 0;this.evoLevel=void 0;this.evoMove=void 0;this.evoItem=void 0;this.evoCondition=void 0;this.nfe=void 0;this.requiredItems=void 0;this.tier=void 0;this.isTotem=void 0;this.isMega=void 0;this.isPrimal=void 0;this.canGigantamax=void 0;this.cannotDynamax=void 0;this.requiredTeraType=void 0;this.battleOnly=void 0;this.isNonstandard=void 0;this.unreleasedHidden=void 0;this.changesFrom=void 0;
if(!data||typeof data!=='object')data={};
if(data.name)name=data.name;
this.name=Dex.sanitizeName(name);
this.id=id;
this.gen=data.gen||0;
this.exists='exists'in data?!!data.exists:true;
this.baseSpecies=data.baseSpecies||name;
this.forme=data.forme||'';
var baseId=toID(this.baseSpecies);
this.formeid=baseId===this.id?'':'-'+toID(this.forme);
this.spriteid=baseId+this.formeid;
if(this.spriteid.endsWith('totem'))this.spriteid=this.spriteid.slice(0,-5);
if(this.spriteid==='greninja-bond')this.spriteid='greninja';
if(this.spriteid==='rockruff-dusk')this.spriteid='rockruff';
if(this.spriteid.endsWith('-'))this.spriteid=this.spriteid.slice(0,-1);
this.baseForme=data.baseForme||'';

this.num=data.num||0;
this.types=data.types||['???'];
this.abilities=data.abilities||{0:"No Ability"};
this.baseStats=data.baseStats||{hp:0,atk:0,def:0,spa:0,spd:0,spe:0};
this.bst=this.baseStats.hp+this.baseStats.atk+this.baseStats.def+
this.baseStats.spa+this.baseStats.spd+this.baseStats.spe;
this.weightkg=data.weightkg||0;

this.heightm=data.heightm||0;
this.gender=data.gender||'';
this.color=data.color||'';
this.genderRatio=data.genderRatio||null;
this.eggGroups=data.eggGroups||[];
this.tags=data.tags||[];

this.otherFormes=data.otherFormes||null;
this.cosmeticFormes=data.cosmeticFormes||null;
this.evos=data.evos||null;
this.prevo=data.prevo||'';
this.evoType=data.evoType||'';
this.evoLevel=data.evoLevel||0;
this.evoMove=data.evoMove||'';
this.evoItem=data.evoItem||'';
this.evoCondition=data.evoCondition||'';
this.nfe=data.nfe||false;
this.requiredItems=data.requiredItems||(data.requiredItem?[data.requiredItem]:[]);
this.tier=data.tier||'';

this.isTotem=false;
this.isMega=!!(this.forme&&this.formeid.includes('mega'));
this.isPrimal=!!(this.forme&&this.formeid==='-primal');
this.canGigantamax=!!data.canGigantamax;
this.cannotDynamax=!!data.cannotDynamax;
this.requiredTeraType=data.requiredTeraType||'';
this.battleOnly=data.battleOnly||(this.isMega?this.baseSpecies:undefined);
this.isNonstandard=data.isNonstandard||null;
this.unreleasedHidden=data.unreleasedHidden||false;
this.changesFrom=data.changesFrom||(
this.battleOnly!==this.baseSpecies?this.battleOnly:this.baseSpecies);
if(!this.gen){
if(this.num>=906||this.formeid.startsWith('-paldea')){
this.gen=9;
}else if(this.num>=810||this.formeid.startsWith('-galar')||this.formeid.startsWith('-hisui')){
this.gen=8;
}else if(this.num>=722||this.formeid==='-alola'||this.formeid==='-starter'){
this.gen=7;
}else if(this.isMega||this.isPrimal){
this.gen=6;
this.battleOnly=this.baseSpecies;
}else if(this.formeid==='-totem'||this.formeid==='-alolatotem'){
this.gen=7;
this.isTotem=true;
}else if(this.num>=650){
this.gen=6;
}else if(this.num>=494){
this.gen=5;
}else if(this.num>=387){
this.gen=4;
}else if(this.num>=252){
this.gen=3;
}else if(this.num>=152){
this.gen=2;
}else if(this.num>=1){
this.gen=1;
}
}
};











if(typeof require==='function'){

global.BattleBaseSpeciesChart=BattleBaseSpeciesChart;
global.BattleNatures=BattleNatures;
global.PureEffect=PureEffect;
global.Species=Species;
global.Ability=Ability;
global.Item=Item;
global.Move=Move;
global.BattleFormat=BattleFormat;
}
"use strict";var _process$versions;/**
 * Pokemon Showdown Dex
 *
 * Roughly equivalent to sim/dex.js in a Pokemon Showdown server, but
 * designed for use in browsers rather than in Node.
 *
 * This is a generic utility library for Pokemon Showdown code: any
 * code shared between the replay viewer and the client usually ends up
 * here.
 *
 * Licensing note: PS's client has complicated licensing:
 * - The client as a whole is AGPLv3
 * - The battle replay/animation engine (battle-*.ts) by itself is MIT
 *
 * Compiled into battledata.js which includes all dependencies
 *
 * @author Guangcong Luo <guangcongluo@gmail.com>
 * @license MIT
 */

















































if(typeof window==='undefined'){

global.window=global;
}else{

window.exports=window;
}

window.nodewebkit=!!(typeof process!=='undefined'&&(_process$versions=process.versions)!=null&&_process$versions['node-webkit']);

var TEXT_LANGUAGES=[
{code:"en",legacyId:"english",name:"English",fullName:"English"},
{code:"de",legacyId:"german",name:"Deutsch",fullName:"Deutsch (German)"},
{code:"es",legacyId:"spanish",name:"Español",fullName:"Español (Spanish)"},
{code:"fr",legacyId:"french",name:"Français",fullName:"Français (French)"},
{code:"it",legacyId:"italian",name:"Italiano",fullName:"Italiano (Italian)"},
{code:"nl",legacyId:"dutch",name:"Nederlands",fullName:"Nederlands (Dutch)"},
{code:"pt",legacyId:"portuguese",name:"Português",fullName:"Português (Portuguese)"},
{code:"tr",legacyId:"turkish",name:"Türkçe",fullName:"Türkçe (Turkish)"},
{code:"hi",legacyId:"hindi",name:"हिंदी",fullName:"हिंदी (Hindi)"},
{code:"ja",legacyId:"japanese",name:"日本語",fullName:"日本語 (Japanese)"},
{code:"zh-cn",legacyId:"simplifiedchinese",name:"简体中文",fullName:"简体中文 (Simplified Chinese)"},
{code:"zh-tw",legacyId:"traditionalchinese",name:"繁體中文",fullName:"繁體中文 (Traditional Chinese)"},
{code:"ko",legacyId:"korean",name:"한국어",fullName:"한국어 (Korean)"}];


var TEXT_LANGUAGE_TABLE={};for(var _i2=0;_i2<
TEXT_LANGUAGES.length;_i2++){var _lang=TEXT_LANGUAGES[_i2];
TEXT_LANGUAGE_TABLE[toID(_lang.code)]=_lang;
TEXT_LANGUAGE_TABLE[_lang.code]=_lang;
TEXT_LANGUAGE_TABLE[_lang.legacyId]=_lang;
TEXT_LANGUAGE_TABLE[_lang.name]=_lang;
TEXT_LANGUAGE_TABLE[_lang.name.toLowerCase()]=_lang;
}
TEXT_LANGUAGE_TABLE['en-afd']={
code:"en-afd",legacyId:"english",name:"English (AFD)",fullName:"English (AFD)"
};



var TEXT_TABLES={
Item:'Items',
Ability:'Abilities',
Move:'Moves'
};



















function translate(strings){for(var _len=arguments.length,values=new Array(_len>1?_len-1:0),_key=1;_key<_len;_key++){values[_key-1]=arguments[_key];}
if(typeof strings!=='string'&&'effectType'in strings){
return typeof BattleText==='undefined'?strings.name:Dex.text.get(strings).name;
}

var source;
var context='';
if(typeof strings==='string'){
source=strings;
if(values.length)context=values[0];
values=[];
}else{
source=strings[0];
for(var i=1;i<strings.length;i++){
source+="{"+(i-1)+"}"+strings[i];
}
}

var translated=TL.inLanguage(source,Dex.text.getLanguage(),context);
return translated.replace(/\{(\d+)\}/g,function(placeholder,indexText){
var index=Number(indexText);
return index>=0&&index<values.length?String(values[index]):placeholder;
});
}

var initialText=typeof BattleText==='undefined'?undefined:BattleText.en;

function tagField(tags,field){
var table={};
for(var _id in tags){
var value=tags[_id][field];
if(value)table[_id]=value;
}
return table;
}

var TL=Object.assign(translate,{
inLanguage:function(source,language){var _BattleUIText$languag,_ref;var context=arguments.length>2&&arguments[2]!==undefined?arguments[2]:'';
var translation=typeof BattleUIText==='undefined'?undefined:(_BattleUIText$languag=BattleUIText[language])==null?void 0:_BattleUIText$languag[source];
var fallback=source.startsWith('[')&&source.endsWith(']')?source.slice(1,-1):source;
return(_ref=typeof translation==='string'?translation:translation==null?void 0:translation[context])!=null?_ref:fallback;
},

label:function(label,value){
var labelText=TL(["",": "],label);
return value===undefined?labelText:labelText+String(value);
},
orList:function(items){
if(items.length<=1)return items.join();
if(items.length===2){
return TL([""," or ",""],items[0],items[1]);
}
var list=items[0];for(var _i4=0,_items$slice2=
items.slice(1,-1);_i4<_items$slice2.length;_i4++){var item=_items$slice2[_i4];list+=TL([", ",""],item);}
var last=items[items.length-1];
return list+TL([", or ",""],last);
},
andList:function(items){
if(items.length<=1)return items.join();
if(items.length===2){
return TL([""," and ",""],items[0],items[1]);
}
var list=items[0];for(var _i6=0,_items$slice4=
items.slice(1,-1);_i6<_items$slice4.length;_i6++){var item=_items$slice4[_i6];list+=TL([", ",""],item);}
var last=items[items.length-1];
return list+TL([", and ",""],last);
},

cappedUserList:function(items,cap){
if(items.length>cap+1){
var list=items[0];for(var _i8=0,_items$slice6=
items.slice(1,cap);_i8<_items$slice6.length;_i8++){var item=_items$slice6[_i8];list+=TL([", ",""],item);}
var others=items.length-cap;
return list+TL([", and "," others"],others);
}
return TL.andList(items);
},
type:(initialText==null?void 0:initialText.TypeNames)||{},
nature:(initialText==null?void 0:initialText.NatureNames)||{},
gender:(initialText==null?void 0:initialText.GenderNames)||{},
egggroup:(initialText==null?void 0:initialText.EggGroupNames)||{},
tag:tagField(initialText==null?void 0:initialText.Tags,'name'),
tagHint:tagField(initialText==null?void 0:initialText.Tags,'hint'),
color:(initialText==null?void 0:initialText.ColorNames)||{},
status:(initialText==null?void 0:initialText.StatusNames)||{},
target:(initialText==null?void 0:initialText.TargetNames)||{},
stat:(initialText==null?void 0:initialText.StatNames)||{},
statShort:(initialText==null?void 0:initialText.StatShortNames)||{},
statMedium:(initialText==null?void 0:initialText.StatMediumNames)||{}
});

function updateTranslatedNames(lang){
if(lang!==Dex.text.getLanguage())return;
if(typeof BattleText==='undefined')return;
var english=BattleText.en;
var text=BattleText[lang]||english;
if(!text)return;
TL.type=text.TypeNames||(english==null?void 0:english.TypeNames)||{};
TL.nature=text.NatureNames||(english==null?void 0:english.NatureNames)||{};
TL.gender=text.GenderNames||(english==null?void 0:english.GenderNames)||{};
TL.egggroup=text.EggGroupNames||(english==null?void 0:english.EggGroupNames)||{};
TL.tag=tagField(text.Tags||(english==null?void 0:english.Tags),'name');
TL.tagHint=tagField(text.Tags||(english==null?void 0:english.Tags),'hint');
TL.color=text.ColorNames||(english==null?void 0:english.ColorNames)||{};
TL.status=text.StatusNames||(english==null?void 0:english.StatusNames)||{};
TL.target=text.TargetNames||(english==null?void 0:english.TargetNames)||{};
TL.stat=text.StatNames||(english==null?void 0:english.StatNames)||{};
TL.statShort=text.StatShortNames||(english==null?void 0:english.StatShortNames)||{};
TL.statMedium=text.StatMediumNames||(english==null?void 0:english.StatMediumNames)||{};
}

function assignTextFields(target,source){for(var _i0=0,_Object$entries2=
Object.entries(source);_i0<_Object$entries2.length;_i0++){var _ref2=_Object$entries2[_i0];var key=_ref2[0];var value=_ref2[1];
if(value!==null)target[key]=value;
}
}






function getOtherName(table,name,lang){var _BattleText$lang,_BattleText$en;
return((_BattleText$lang=BattleText[lang])==null||(_BattleText$lang=_BattleText$lang[table])==null?void 0:_BattleText$lang[name])||((_BattleText$en=BattleText.en)==null||(_BattleText$en=_BattleText$en[table])==null?void 0:_BattleText$en[name])||name;
}




function getTextEntry(effect,modid,gen,lang){var _BattleText$en3,_BattleText$lang3;
if(effect.effectType==='Species'){var _BattleText$lang2,_BattleText$en2;
var _entry=((_BattleText$lang2=BattleText[lang])==null||(_BattleText$lang2=_BattleText$lang2.Pokedex)==null?void 0:_BattleText$lang2[effect.id])||((_BattleText$en2=BattleText.en)==null||(_BattleText$en2=_BattleText$en2.Pokedex)==null?void 0:_BattleText$en2[effect.id]);
return{
name:(_entry==null?void 0:_entry.name)||effect.name,
baseSpecies:(_entry==null?void 0:_entry.baseSpecies)||effect.baseSpecies,
forme:(_entry==null?void 0:_entry.forme)||null
};
}
if(effect.effectType==='Type'){
return{name:getOtherName('TypeNames',effect.name,lang)};
}
if(effect.effectType==='Nature'){
return{name:getOtherName('NatureNames',effect.name,lang)};
}
var tableName=TEXT_TABLES[effect.effectType];
var english=((_BattleText$en3=BattleText.en)==null||(_BattleText$en3=_BattleText$en3[tableName])==null?void 0:_BattleText$en3[effect.id])||{};
var localized=((_BattleText$lang3=BattleText[lang])==null||(_BattleText$lang3=_BattleText$lang3[tableName])==null?void 0:_BattleText$lang3[effect.id])||{};
var entry={};
assignTextFields(entry,english);
assignTextFields(entry,localized);
for(var i=1;i<Dex.gen;i++){
var genName="gen"+i;
var englishGen=english[genName];
var localizedGen=localized[genName];
if(typeof englishGen==='object'||typeof localizedGen==='object'){
var genEntry={};
if(englishGen&&typeof englishGen==='object')assignTextFields(genEntry,englishGen);
if(localizedGen&&typeof localizedGen==='object')assignTextFields(genEntry,localizedGen);
entry[genName]=genEntry;
}
}
for(var _i1=Dex.gen-1;_i1>=gen;_i1--){
var _genName="gen"+_i1;
var _englishGen=english[_genName];
var _localizedGen=localized[_genName];
if(_englishGen&&typeof _englishGen==='object')assignTextFields(entry,_englishGen);
if(_localizedGen&&typeof _localizedGen==='object')assignTextFields(entry,_localizedGen);
}
if(!/^gen\d+$/.test(modid)){
var englishMod=english[modid];
var localizedMod=localized[modid];
if(englishMod&&typeof englishMod==='object')assignTextFields(entry,englishMod);
if(localizedMod&&typeof localizedMod==='object')assignTextFields(entry,localizedMod);
}
if(typeof entry.name!=='string')entry.name=effect.name;
if(typeof entry.desc!=='string')entry.desc=typeof entry.shortDesc==='string'?entry.shortDesc:'';
if(typeof entry.shortDesc!=='string')entry.shortDesc=entry.desc;
return entry;
}
























var Dex=new(function(){function _class(){var _this=this;this.
Ability=Ability;this.
Item=Item;this.
Move=Move;this.
Species=Species;this.

gen=9;this.
modid='gen9';this.
cache=null;this.

REGULAR=0;this.
WEAK=1;this.
RESIST=2;this.
IMMUNE=3;this.

statNames=['hp','atk','def','spa','spd','spe'];this.
statNamesExceptHP=['atk','def','spa','spd','spe'];this.

pokeballs=null;this.

resourcePrefix=function(_window$document){
var prefix='';
if(((_window$document=window.document)==null||(_window$document=_window$document.location)==null?void 0:_window$document.protocol)!=='http:')prefix='https:';
return prefix+"//"+(window.Config?Config.routes.client:'play.pokemonshowdown.com')+"/";
}();this.

fxPrefix=function(_window$document2){
var protocol=((_window$document2=window.document)==null||(_window$document2=_window$document2.location)==null?void 0:_window$document2.protocol)!=='http:'?'https:':'';
return protocol+"//"+(window.Config?Config.routes.client:'play.pokemonshowdown.com')+"/fx/";
}();this.

loadedSpriteData={xy:1,bw:0};this.
loadedTextData={en:1};this.
moddedDexes={};this.







afdMode=void 0;this.














formats={
cache:Object.create(null),
get:function(name){var _this$cache,_window$BattleFormats;
var id=toID(name);
(_this$cache=this.cache)[id]||(_this$cache[id]=new BattleFormat(name,(_window$BattleFormats=window.BattleFormats)==null?void 0:_window$BattleFormats[id]));
return this.cache[id];
},
load:function(data){

for(var _id2 in this.cache){
Object.assign(this.cache[_id2],new BattleFormat(this.cache[_id2].name,data[_id2]));
}
var formats={};
for(var _id3 in data){var _this$cache2;
var format=(_this$cache2=this.cache)[_id3]||(_this$cache2[_id3]=new BattleFormat(data[_id3].name,data[_id3]));
formats[_id3]=format;
}
return formats;
}
};this.



















































text={
getLanguage:function(text){var _Dex$prefs,_TEXT_LANGUAGE_TABLE$;
var lang=Dex.prefs('language')||((_Dex$prefs=Dex.prefs('serversettings'))==null?void 0:_Dex$prefs.language);
if(lang)lang=(_TEXT_LANGUAGE_TABLE$=TEXT_LANGUAGE_TABLE[lang])==null?void 0:_TEXT_LANGUAGE_TABLE$.code;


lang||(lang=window.PS?this.getBrowserLanguage():'en');
if(Dex.afdMode===true&&lang==='en')return'en-afd';
return lang;
},
getBrowserLanguage:function(){var _navigator$languages;
if(typeof navigator==='undefined')return'en';
var languages=(_navigator$languages=navigator.languages)!=null&&_navigator$languages.length?navigator.languages:[navigator.language];for(var _i11=0;_i11<
languages.length;_i11++){var language=languages[_i11];
language=language.toLowerCase().replace(/_/g,'-');
if(language==='zh'||language.startsWith('zh-')){
return /(?:^|-)(?:hant|tw|hk|mo)(?:-|$)/.test(language)?'zh-tw':'zh-cn';
}
var baseLanguage=language.split('-')[0];
if(baseLanguage in TEXT_LANGUAGE_TABLE)return baseLanguage;
}
return'en';
},
languages:function(){
return TEXT_LANGUAGES;
},
findLanguage:function(lang){
return TEXT_LANGUAGE_TABLE[lang.toLowerCase()]||TEXT_LANGUAGE_TABLE[toID(lang)]||null;
},
get:function(effect){var lang=arguments.length>1&&arguments[1]!==undefined?arguments[1]:Dex.text.getLanguage();
return getTextEntry(effect,'gen9',9,lang);
}
};this.























moves={
get:function(nameOrMove){
if(nameOrMove&&typeof nameOrMove!=='string'){

return nameOrMove;
}
var name=nameOrMove||'';
var id=toID(nameOrMove);
if(window.BattleAliases&&id in BattleAliases){
name=BattleAliases[id];
id=toID(name);
}
if(!window.BattleMovedex)window.BattleMovedex={};
var data=window.BattleMovedex[id];
if(data&&typeof data.exists==='boolean')return data;

if(!data&&id.substr(0,11)==='hiddenpower'&&id.length>11){
var _ref3=/([a-z]*)([0-9]*)/.exec(id),hpWithType=_ref3[1],hpPower=_ref3[2];
data=Object.assign({},
window.BattleMovedex[hpWithType]||{},{
basePower:Number(hpPower)||60});

}
if(!data&&id.substr(0,6)==='return'&&id.length>6){
data=Object.assign({},
window.BattleMovedex['return']||{},{
basePower:Number(id.slice(6))});

}
if(!data&&id.substr(0,11)==='frustration'&&id.length>11){
data=Object.assign({},
window.BattleMovedex['frustration']||{},{
basePower:Number(id.slice(11))});

}

if(!data)data={exists:false};
var move=new Move(id,name,data);
window.BattleMovedex[id]=move;
return move;
}
};this.
















items={
get:function(nameOrItem){
if(nameOrItem&&typeof nameOrItem!=='string'){

return nameOrItem;
}
var name=nameOrItem||'';
var id=toID(nameOrItem);
if(window.BattleAliases&&id in BattleAliases){
name=BattleAliases[id];
id=toID(name);
}
if(!window.BattleItems)window.BattleItems={};
var data=window.BattleItems[id];
if(data&&typeof data.exists==='boolean')return data;
if(!data)data={exists:false};
var item=new Item(id,name,data);
window.BattleItems[id]=item;
return item;
}
};this.

abilities={
get:function(nameOrAbility){
if(nameOrAbility&&typeof nameOrAbility!=='string'){

return nameOrAbility;
}
var name=nameOrAbility||'';
var id=toID(nameOrAbility);
if(window.BattleAliases&&id in BattleAliases){
name=BattleAliases[id];
id=toID(name);
}
if(!window.BattleAbilities)window.BattleAbilities={};
var data=window.BattleAbilities[id];
if(data&&typeof data.exists==='boolean')return data;
if(!data)data={exists:false};
var ability=new Ability(id,name,data);
window.BattleAbilities[id]=ability;
return ability;
}
};this.

species={
get:function(nameOrSpecies){
if(nameOrSpecies&&typeof nameOrSpecies!=='string'){

return nameOrSpecies;
}
var name=nameOrSpecies||'';
var id=toID(nameOrSpecies);
var formid=id;
if(!window.BattlePokedexAltForms)window.BattlePokedexAltForms={};
if(formid in window.BattlePokedexAltForms)return window.BattlePokedexAltForms[formid];
if(window.BattleAliases&&id in BattleAliases){
name=BattleAliases[id];
id=toID(name);
}else if(window.BattlePokedex&&!(id in BattlePokedex)&&window.BattleBaseSpeciesChart){for(var _i13=0,_BattleBaseSpeciesCha2=
BattleBaseSpeciesChart;_i13<_BattleBaseSpeciesCha2.length;_i13++){var baseSpeciesId=_BattleBaseSpeciesCha2[_i13];
if(formid.startsWith(baseSpeciesId)){
id=baseSpeciesId;
break;
}
}
}
if(!window.BattlePokedex)window.BattlePokedex={};
var data=window.BattlePokedex[id];

var species;
if(data&&typeof data.exists==='boolean'){
species=data;
}else{var _evos;
if(data!=null&&data.isCosmeticForme){
data=Object.assign({},
_this.species.get(data.baseSpecies),
data,{
baseForme:"",
otherFormes:null,
cosmeticFormes:null});

}
if(!data)data={exists:false};
if(!data.tier&&id.endsWith('totem')){
data.tier=_this.species.get(id.slice(0,-5)).tier;
}
if(!data.tier&&data.baseSpecies&&toID(data.baseSpecies)!==id){
data.tier=_this.species.get(data.baseSpecies).tier;
}
data.nfe=data.id==='dipplin'||!!((_evos=data.evos)!=null&&_evos.some(function(evo){
var evoSpecies=_this.species.get(evo);
return!evoSpecies.isNonstandard||evoSpecies.isNonstandard===data.isNonstandard||

evoSpecies.isNonstandard==="Unobtainable";
}));
species=new Species(id,name,data);
window.BattlePokedex[id]=species;
}

if(species.cosmeticFormes){for(var _i15=0,_species$cosmeticForm2=
species.cosmeticFormes;_i15<_species$cosmeticForm2.length;_i15++){var forme=_species$cosmeticForm2[_i15];
if(toID(forme)===formid){
species=new Species(formid,name,Object.assign({},
species,{
name:forme,
forme:forme.slice(species.name.length+1),
baseForme:"",
baseSpecies:species.name,
otherFormes:null})
);
window.BattlePokedexAltForms[formid]=species;
break;
}
}
}

return species;
}
};this.

types={
allCache:null,
namesCache:null,
get:function(type){
if(!type||typeof type==='string'){var _window$BattleTypeCha;
var _id4=toID(type);
var name=_id4.substr(0,1).toUpperCase()+_id4.substr(1);
type=((_window$BattleTypeCha=window.BattleTypeChart)==null?void 0:_window$BattleTypeCha[_id4])||{};
if(type.damageTaken)type.exists=true;
if(!type.id)type.id=_id4;
if(!type.name)type.name=name;
if(!type.effectType){
type.effectType='Type';
}
}
return type;
},
all:function(){
if(_this.types.allCache)return _this.types.allCache;
var types=[];
for(var _id5 in window.BattleTypeChart||{}){
types.push(Dex.types.get(_id5));
}
if(types.length)_this.types.allCache=types;
return types;
},
names:function(){
if(_this.types.namesCache)return _this.types.namesCache;
var names=_this.types.all().map(function(type){return type.name;});
names.splice(names.indexOf('Stellar'),1);
if(names.length)_this.types.namesCache=names;
return names;
},
isName:function(name){var _window$BattleTypeCha2;
var id=toID(name);
if(name!==id.substr(0,1).toUpperCase()+id.substr(1))return false;
return(_window$BattleTypeCha2=window.BattleTypeChart)==null?void 0:_window$BattleTypeCha2.hasOwnProperty(id);
}
};}var _proto=_class.prototype;_proto.mod=function mod(modid){if(modid==='gen9')return this;if(!window.BattleTeambuilderTable)return this;if(modid in this.moddedDexes){return this.moddedDexes[modid];}this.moddedDexes[modid]=new ModdedDex(modid);return this.moddedDexes[modid];};_proto.forGen=function forGen(gen){if(!gen)return this;return this.mod("gen"+gen);};_proto.formatGen=function formatGen(format){return this.formats.get(format).gen;};_proto.forFormat=function forFormat(format){return this.mod(this.formats.get(format).mod);};_proto.resolveAvatar=function resolveAvatar(avatar){if(window.BattleAvatarNumbers&&avatar in BattleAvatarNumbers){avatar=BattleAvatarNumbers[avatar];}if(avatar.startsWith('#')){return Dex.resourcePrefix+'sprites/trainers-custom/'+toID(avatar.substr(1))+'.png';}if(avatar.includes('.')){var _window$Config;if(!((_window$Config=window.Config)!=null&&_window$Config.server)){return Dex.resourcePrefix+'sprites/trainers/unknown.png';}var protocol=Config.server.port===443?'https':'http';var server=protocol+"://"+Config.server.host+":"+Config.server.port;return server+"/avatars/"+encodeURIComponent(avatar).replace(/%3F/g,'?');}return Dex.resourcePrefix+'sprites/trainers/'+Dex.sanitizeName(avatar||'unknown')+'.png';};_proto.sanitizeName=function sanitizeName(name){if(!name)return'';return(''+name).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').slice(0,50);};_proto.prefs=function prefs(prop){var _window$Storage,_window$PS;return(_window$Storage=window.Storage)!=null&&_window$Storage.prefs?window.Storage.prefs(prop):(_window$PS=window.PS)==null||(_window$PS=_window$PS.prefs)==null?void 0:_window$PS[prop];};_proto.getShortName=function getShortName(name){var shortName=name.replace(/[^A-Za-z0-9]+$/,'');if(shortName.includes('(')){shortName+=name.slice(shortName.length).replace(/[^()]+/g,'').replace(/\(\)/g,'');}return shortName;};_proto.getEffect=function getEffect(name){name=(name||'').trim();if(name.substr(0,5)==='item:'){return Dex.items.get(name.substr(5).trim());}else if(name.substr(0,8)==='ability:'){return Dex.abilities.get(name.substr(8).trim());}else if(name.substr(0,5)==='move:'){return Dex.moves.get(name.substr(5).trim());}var id=toID(name);return new PureEffect(id,name);};_proto.getChampionsStat=function getChampionsStat(stat,baseStat,points){var level=arguments.length>3&&arguments[3]!==undefined?arguments[3]:50;if(stat==='hp'&&baseStat===1)return 1;if(level!==50){var value=Math.floor((2*baseStat+31+Math.max(2*points-1,0))*level/100);return value+(stat==='hp'?level+10:5);}return baseStat+points+(stat==='hp'?75:20);};_proto.getGen3Category=function getGen3Category(type){return['Fire','Water','Grass','Electric','Ice','Psychic','Dark','Dragon'].includes(type)?'Special':'Physical';};_proto.

hasAbility=function hasAbility(species,ability){
for(var i in species.abilities){
if(ability===species.abilities[i])return true;
}
return false;
};_proto.

loadSpriteData=function loadSpriteData(gen){
if(this.loadedSpriteData[gen])return;
this.loadedSpriteData[gen]=1;

var path=$('script[src*="pokedex-mini.js"]').attr('src')||'';
var qs='?'+(path.split('?')[1]||'');
path=(/.+?(?=data\/pokedex-mini\.js)/.exec(path)||[])[0]||'';

var el=document.createElement('script');
el.src=path+'data/pokedex-mini-bw.js'+qs;
document.getElementsByTagName('body')[0].appendChild(el);
};_proto.
loadTextData=function loadTextData(){var _this2=this;var lang=arguments.length>0&&arguments[0]!==undefined?arguments[0]:this.text.getLanguage();
var text=typeof BattleText==='undefined'?undefined:BattleText;
updateTranslatedNames(lang);
if(text!=null&&text[lang]){
return Promise.resolve();
}

if(this.loadedTextData[lang]===1)delete this.loadedTextData[lang];
if(typeof document==='undefined')return Promise.resolve();
var existing=this.loadedTextData[lang];
if(existing)return existing===1?Promise.resolve():existing;

var loadScript=function(src){return new Promise(function(resolve,reject){
var el=document.createElement('script');
el.src=src;
el.onload=function(){return resolve();};
el.onerror=function(){return reject(new Error("Failed to load text data from "+src));};
document.getElementsByTagName('body')[0].appendChild(el);
});};
var cachebuster=Config.translationCachebuster?"?"+Config.translationCachebuster:'';
var textURL=Config.testclient?"data/text/"+lang+".js":this.resourcePrefix+"data/text/"+lang+".js";
var loading=loadScript(textURL+cachebuster);
if(Config.testclient){
loading=loading["catch"](function(){return(
loadScript("https://play.pokemonshowdown.com/data/text/"+lang+".js"+cachebuster));}
);
}
loading=loading.then(function(){return updateTranslatedNames(lang);})["catch"](function(){
delete _this2.loadedTextData[lang];
updateTranslatedNames(lang);
});
this.loadedTextData[lang]=loading;
return loading;
};_proto.
getSpriteData=function getSpriteData(pokemon,isFront)







{var options=arguments.length>2&&arguments[2]!==undefined?arguments[2]:{gen:6};
var mechanicsGen=options.gen||6;
var isDynamax=!!options.dynamax;
if(pokemon instanceof Pokemon){
if(pokemon.volatiles.transform){
options.shiny=pokemon.volatiles.transform[2];
options.gender=pokemon.volatiles.transform[3];
}else{
options.shiny=pokemon.shiny;
options.gender=pokemon.gender;
}
var isGigantamax=false;
if(pokemon.volatiles.dynamax){
if(pokemon.volatiles.dynamax[1]){
isGigantamax=true;
}else if(options.dynamax!==false){
isDynamax=true;
}
}
pokemon=pokemon.getSpeciesForme()+(isGigantamax?'-Gmax':'');
}
var species=Dex.species.get(pokemon);

if(species.name.endsWith('-Gmax'))isDynamax=false;
var spriteData={
gen:mechanicsGen,
w:96,
h:96,
y:0,
url:Dex.resourcePrefix+'sprites/',
pixelated:true,
isFrontSprite:false,
cryurl:'',
shiny:options.shiny
};
var name=species.spriteid;
var dir;
var facing;
if(isFront){
spriteData.isFrontSprite=true;
dir='';
facing='front';
}else{
dir='-back';
facing='back';
}












var graphicsGen=mechanicsGen;
if(Dex.prefs('nopastgens'))graphicsGen=6;
if(Dex.prefs('bwgfx')&&graphicsGen>=6)graphicsGen=5;
spriteData.gen=Math.max(graphicsGen,Math.min(species.gen,5));
var baseDir=['','gen1','gen2','gen3','gen4','gen5','','','',''][spriteData.gen];

var miscData=null;
var speciesid=species.id;
if(species.isTotem)speciesid=toID(name);
if(window.BattlePokemonSprites)miscData=BattlePokemonSprites[speciesid];
if(!miscData&&window.BattlePokemonSpritesBW)miscData=BattlePokemonSpritesBW[speciesid];
if(!miscData)miscData={};

if(miscData.num!==0&&miscData.num>-5000){
var baseSpeciesid=toID(species.baseSpecies);
spriteData.cryurl='audio/cries/'+baseSpeciesid;
var formeid=species.formeid;
var specialFormeCries=[
'-bloodmoon','-crowned','-eternal','-eternamax','-four','-hangry','-hero','-lowkey','-noice','-primal','-rapidstrike','-roaming','-school','-sky','-starter','-super','-therian','-unbound'];

var specialBaseSpeciesCries=[
'calyrex','kyurem','cramorant','indeedee','lycanroc','necrozma','oinkologne','oricorio','slowpoke','tatsugiri','zygarde'];

if(species.isMega||
formeid&&(specialFormeCries.includes(formeid)||specialBaseSpeciesCries.includes(baseSpeciesid))){
if(species.isMega&&(baseSpeciesid==='meowstic'||baseSpeciesid==='tatsugiri')){
spriteData.cryurl+='-mega';
}else{
spriteData.cryurl+=formeid;
}
}
spriteData.cryurl+='.mp3';
}

if(options.shiny&&mechanicsGen>1)dir+='-shiny';


if(Dex.afdMode||options.afd){

dir='afd'+dir;
spriteData.url+=dir+'/'+name+'.png';


if(isDynamax&&!options.noScale){
spriteData.w*=0.25;
spriteData.h*=0.25;
spriteData.y+=-22;
}else if(species.isTotem&&!options.noScale){
spriteData.w*=0.5;
spriteData.h*=0.5;
spriteData.y+=-11;
}
return spriteData;
}


if(options.mod){
spriteData.cryurl="sprites/"+options.mod+"/audio/"+toID(species.baseSpecies);
spriteData.cryurl+='.mp3';
}

var animatedSprite=false;
if(!Dex.prefs('noanim')&&!Dex.prefs('nogif')&&spriteData.gen>=5){
var animationArray=[];
if(baseDir===''&&window.BattlePokemonSprites){
animationArray.push([BattlePokemonSprites[speciesid],'']);
}
if(window.BattlePokemonSpritesBW){
animationArray.push([BattlePokemonSpritesBW[speciesid],'gen5']);
}for(var _i17=0;_i17<
animationArray.length;_i17++){var _ref4=animationArray[_i17];var animationData=_ref4[0];var animDir=_ref4[1];
if(!animationData)continue;
if(animationData[facing+'f']&&options.gender==='F')facing+='f';
if(!animationData[facing])continue;
if(facing.endsWith('f'))name+='-f';
if(spriteData.gen>=6)spriteData.pixelated=false;
dir=animDir+'ani'+dir;
spriteData.w=animationData[facing].w;
spriteData.h=animationData[facing].h;
spriteData.url+=dir+'/'+name+'.gif';
animatedSprite=true;
break;
}
}
if(!animatedSprite){


dir=(baseDir||'gen5')+dir;



if(spriteData.gen>=4&&miscData['frontf']&&options.gender==='F'){
name+='-f';
}

spriteData.url+=dir+'/'+name+'.png';
}

if(!options.noScale){
if(graphicsGen>4){

}else if(spriteData.isFrontSprite){
spriteData.w*=2;
spriteData.h*=2;
spriteData.y+=-16;
}else{

spriteData.w*=2/1.5;
spriteData.h*=2/1.5;
spriteData.y+=-11;
}
if(spriteData.gen<=2)spriteData.y+=2;
}
if(isDynamax&&!options.noScale){
spriteData.w*=2;
spriteData.h*=2;
spriteData.y+=-22;
}else if(species.isTotem&&!options.noScale){
spriteData.w*=1.5;
spriteData.h*=1.5;
spriteData.y+=-11;
}

return spriteData;
};_proto.

getPokemonIconNum=function getPokemonIconNum(id,isFemale,facingLeft){var _window$BattlePokemon,_window$BattlePokedex,_window$BattlePokemon2;
var num=0;
if((_window$BattlePokemon=window.BattlePokemonSprites)!=null&&(_window$BattlePokemon=_window$BattlePokemon[id])!=null&&_window$BattlePokemon.num){
num=BattlePokemonSprites[id].num;
}else if((_window$BattlePokedex=window.BattlePokedex)!=null&&(_window$BattlePokedex=_window$BattlePokedex[id])!=null&&_window$BattlePokedex.num){
num=BattlePokedex[id].num;
}
if(num<0)num=0;
if(num>1025)num=0;

if((_window$BattlePokemon2=window.BattlePokemonIconIndexes)!=null&&_window$BattlePokemon2[id]){
num=BattlePokemonIconIndexes[id];
}

if(isFemale){
if(['unfezant','frillish','jellicent','meowstic','pyroar'].includes(id)){
num=BattlePokemonIconIndexes[id+'f'];
}
}
if(facingLeft){
if(BattlePokemonIconIndexesLeft[id]){
num=BattlePokemonIconIndexesLeft[id];
}
}
return num;
};_proto.

getPokemonIcon=function getPokemonIcon(pokemon,facingLeft){var _pokemon$volatiles;
if(pokemon==='pokeball'){
return"background:transparent url("+Dex.resourcePrefix+"sprites/pokemonicons-pokeball-sheet.png) no-repeat scroll -0px 4px";
}else if(pokemon==='pokeball-statused'){
return"background:transparent url("+Dex.resourcePrefix+"sprites/pokemonicons-pokeball-sheet.png) no-repeat scroll -40px 4px";
}else if(pokemon==='pokeball-fainted'){
return"background:transparent url("+Dex.resourcePrefix+"sprites/pokemonicons-pokeball-sheet.png) no-repeat scroll -80px 4px;opacity:.4;filter:contrast(0)";
}else if(pokemon==='pokeball-none'){
return"background:transparent url("+Dex.resourcePrefix+"sprites/pokemonicons-pokeball-sheet.png) no-repeat scroll -80px 4px";
}

var id=toID(pokemon);
if(!pokemon||typeof pokemon==='string')pokemon=null;

if(pokemon!=null&&pokemon.speciesForme)id=toID(pokemon.speciesForme);

if(pokemon!=null&&pokemon.species)id=toID(pokemon.species);

if(pokemon!=null&&(_pokemon$volatiles=pokemon.volatiles)!=null&&_pokemon$volatiles.formechange&&!pokemon.volatiles.transform){

id=toID(pokemon.volatiles.formechange[1]);
}
var num=this.getPokemonIconNum(id,(pokemon==null?void 0:pokemon.gender)==='F',facingLeft);

var top=Math.floor(num/12)*30;
var left=num%12*40;
var fainted=pokemon!=null&&pokemon.fainted?";opacity:.3;filter:grayscale(100%) brightness(.5)":"";

return"background:transparent url("+Dex.resourcePrefix+"sprites/pokemonicons-sheet.png?v23) no-repeat scroll -"+left+"px -"+top+"px"+fainted;
};_proto.

getTeambuilderSpriteData=function getTeambuilderSpriteData(pokemon){var dex=arguments.length>1&&arguments[1]!==undefined?arguments[1]:Dex;
var gen=dex.gen;
var id=toID(pokemon.species||pokemon);
var species=Dex.species.get(id);
var spriteid;
if(typeof pokemon==='string'){
spriteid=species.spriteid||id;
}else{
spriteid=pokemon.spriteid;
if(pokemon.species&&!spriteid){
spriteid=species.spriteid||id;
}
}
if(species.exists===false)return{spriteDir:'sprites/gen5',spriteid:'0',x:10,y:5,pixelated:true};
if(Dex.afdMode){
return{
spriteid:spriteid,
spriteDir:'sprites/afd',
shiny:!!pokemon.shiny,
x:10,
y:5
};
}
var spriteData={
spriteid:spriteid,
spriteDir:'sprites/dex',
x:-2,
y:-3
};
if(pokemon.shiny)spriteData.shiny=true;
if(dex.modid==='gen7letsgo')gen=8;
if(Dex.prefs('nopastgens'))gen=9;
if(Dex.prefs('bwgfx')&&gen>5)gen=5;

var homeExists=(!species.isNonstandard||!['CAP','Custom'].includes(species.isNonstandard)||
species.id==="xerneasneutral")&&![
"floetteeternal","pichuspikyeared","pikachubelle","pikachucosplay","pikachulibre","pikachuphd","pikachupopstar","pikachurockstar"].
includes(species.id)&&!(species.isMega&&species.gen===9);
if(gen>=8&&homeExists){
spriteData.spriteDir='sprites/home-centered';
spriteData.x=8;
spriteData.y=10;
spriteData.h=96;
return spriteData;
}
var xydexExists=!species.isNonstandard||species.isNonstandard==='Past'||species.isNonstandard==='CAP'||[
"pikachustarter","eeveestarter","meltan","melmetal","pokestarufo","pokestarufo2","pokestarbrycenman","pokestarmt","pokestarmt2","pokestargiant","pokestarhumanoid","pokestarmonster","pokestarf00","pokestarf002","pokestarspirit"].
includes(species.id);
if(species.gen>=8&&species.isNonstandard!=='CAP')xydexExists=false;
if(gen>=6&&xydexExists){
if(species.gen>=7){
spriteData.x=-6;
spriteData.y=-7;
}else if(id.substr(0,6)==='arceus'){
spriteData.x=-2;
spriteData.y=7;
}else if(id==='garchomp'){
spriteData.x=-2;
spriteData.y=2;
}else if(id==='garchompmega'){
spriteData.x=-2;
spriteData.y=0;
}
return spriteData;
}
spriteData.spriteDir='sprites/gen5';
if(gen<=1&&species.gen<=1)spriteData.spriteDir='sprites/gen1';else
if(gen<=2&&species.gen<=2)spriteData.spriteDir='sprites/gen2';else
if(gen<=3&&species.gen<=3)spriteData.spriteDir='sprites/gen3';else
if(gen<=4&&species.gen<=4)spriteData.spriteDir='sprites/gen4';
spriteData.pixelated=true;
spriteData.x=10;
spriteData.y=5;
return spriteData;
};_proto.

getTeambuilderSprite=function getTeambuilderSprite(pokemon,dex){var xOffset=arguments.length>2&&arguments[2]!==undefined?arguments[2]:0;var yOffset=arguments.length>3&&arguments[3]!==undefined?arguments[3]:0;
if(!pokemon)return'';
var data=this.getTeambuilderSpriteData(pokemon,dex);
var shiny=data.shiny?'-shiny':'';
var resize=data.h?"background-size:"+data.h+"px":'';
return"background-image:url("+Dex.resourcePrefix+data.spriteDir+shiny+"/"+data.spriteid+".png);background-position:"+(data.x+xOffset)+"px "+(data.y+yOffset)+"px;background-repeat:no-repeat;"+resize;
};_proto.

getItemIcon=function getItemIcon(item){
var num=0;
if(typeof item==='string'&&window.BattleItems)item=window.BattleItems[toID(item)];
if(item!=null&&item.spritenum)num=item.spritenum;

var top=Math.floor(num/16)*24;
var left=num%16*24;
return"background:transparent url("+Dex.resourcePrefix+"sprites/itemicons-sheet.png?v1) no-repeat scroll -"+left+"px -"+top+"px";
};_proto.

getTypeIcon=function getTypeIcon(type,b){
type=this.types.get(type).name;
if(!type)type='???';
var sanitizedType=type.replace(/\?/g,'%3f');
var alt=BattleLog.escapeHTML(TL.type[type]||type);
return"<img src=\""+Dex.resourcePrefix+"sprites/types/"+sanitizedType+".png\" alt=\""+alt+"\" height=\"14\" width=\"32\" class=\"pixelated"+(b?' b':'')+"\" />";
};_proto.

getCategoryIcon=function getCategoryIcon(category){
var categoryID=toID(category);
var sanitizedCategory='';
switch(categoryID){
case'physical':
case'special':
case'status':
sanitizedCategory=categoryID.charAt(0).toUpperCase()+categoryID.slice(1);
break;
default:
sanitizedCategory='undefined';
break;
}
var alt=BattleLog.escapeHTML(TL.tag[categoryID]||sanitizedCategory);
return"<img src=\""+Dex.resourcePrefix+"sprites/categories/"+sanitizedCategory+".png\" alt=\""+alt+"\" height=\"14\" width=\"32\" class=\"pixelated\" />";
};_proto.

getPokeballs=function getPokeballs(){var _window;
if(this.pokeballs)return this.pokeballs;
this.pokeballs=[];
(_window=window).BattleItems||(_window.BattleItems={});for(var _i19=0,_Object$values2=
Object.values(BattleItems);_i19<_Object$values2.length;_i19++){var data=_Object$values2[_i19];
if(!data.isPokeball)continue;
this.pokeballs.push(data.name);
}
return this.pokeballs;
};return _class;}())(
);var

ModdedDex=function(){










function ModdedDex(modid){var _this3=this;this.gen=void 0;this.modid=void 0;this.cache={Moves:{},Items:{},Abilities:{},Species:{},Types:{}};this.pokeballs=null;this.






text={
getLanguage:function(){return Dex.text.getLanguage();},
getBrowserLanguage:function(){return Dex.text.getBrowserLanguage();},
languages:function(){return Dex.text.languages();},
findLanguage:function(lang){return Dex.text.findLanguage(lang);},
get:function(effect){var lang=arguments.length>1&&arguments[1]!==undefined?arguments[1]:Dex.text.getLanguage();
return getTextEntry(effect,_this3.modid,_this3.gen,lang);
}
};this.
moves={
get:function(name){
var id=toID(name);
if(window.BattleAliases&&id in BattleAliases){
name=BattleAliases[id];
id=toID(name);
}
if(_this3.cache.Moves.hasOwnProperty(id))return _this3.cache.Moves[id];

var data=Object.assign({},Dex.moves.get(name));

for(var i=Dex.gen-1;i>=_this3.gen;i--){
var table=window.BattleTeambuilderTable["gen"+i];
if(id in table.overrideMoveData){
Object.assign(data,table.overrideMoveData[id]);
}
}
if(_this3.modid!=="gen"+_this3.gen){
var _table=window.BattleTeambuilderTable[_this3.modid];
if(id in _table.overrideMoveData){
Object.assign(data,_table.overrideMoveData[id]);
}
}
if(_this3.gen<=3&&data.category!=='Status'){
data.category=Dex.getGen3Category(data.type);
}

var move=new Move(id,name,data);
_this3.cache.Moves[id]=move;
return move;
}
};this.

items={
get:function(name){
var id=toID(name);
if(window.BattleAliases&&id in BattleAliases){
name=BattleAliases[id];
id=toID(name);
}
if(_this3.cache.Items.hasOwnProperty(id))return _this3.cache.Items[id];

var data=Object.assign({},Dex.items.get(name));

for(var i=Dex.gen-1;i>=_this3.gen;i--){
var table=window.BattleTeambuilderTable["gen"+i];
if(id in table.overrideItemData){
Object.assign(data,table.overrideItemData[id]);
}
}
if(_this3.modid!=="gen"+_this3.gen){
var _table2=window.BattleTeambuilderTable[_this3.modid];
if(id in _table2.overrideItemData){
Object.assign(data,_table2.overrideItemData[id]);
}
}

var item=new Item(id,name,data);
_this3.cache.Items[id]=item;
return item;
}
};this.

abilities={
get:function(name){
var id=toID(name);
if(window.BattleAliases&&id in BattleAliases){
name=BattleAliases[id];
id=toID(name);
}
if(_this3.cache.Abilities.hasOwnProperty(id))return _this3.cache.Abilities[id];

var data=Object.assign({},Dex.abilities.get(name));

for(var i=Dex.gen-1;i>=_this3.gen;i--){
var table=window.BattleTeambuilderTable["gen"+i];
if(id in table.overrideAbilityData){
Object.assign(data,table.overrideAbilityData[id]);
}
}
if(_this3.modid!=="gen"+_this3.gen){
var _table3=window.BattleTeambuilderTable[_this3.modid];
if(id in _table3.overrideAbilityData){
Object.assign(data,_table3.overrideAbilityData[id]);
}
}

var ability=new Ability(id,name,data);
_this3.cache.Abilities[id]=ability;
return ability;
}
};this.

species={
get:function(name){var _data$evos;
var id=toID(name);
var originalId=id;
if(window.BattleAliases&&id in BattleAliases){
name=BattleAliases[id];
id=toID(name);
}
var baseSpecies=Dex.species.get(originalId||name);
id=baseSpecies.id;
if(_this3.cache.Species.hasOwnProperty(id))return _this3.cache.Species[id];

var data=Object.assign({},baseSpecies);

for(var i=Dex.gen-1;i>=_this3.gen;i--){
var _table4=window.BattleTeambuilderTable["gen"+i];
if(id in _table4.overrideSpeciesData){
Object.assign(data,_table4.overrideSpeciesData[id]);
}
}
if(_this3.modid!=="gen"+_this3.gen){
var _table5=window.BattleTeambuilderTable[_this3.modid];
if(id in _table5.overrideSpeciesData){
Object.assign(data,_table5.overrideSpeciesData[id]);
}
}
if(_this3.gen<3||_this3.modid==='gen7letsgo'){
data.abilities={0:"No Ability"};
}

var table=window.BattleTeambuilderTable[_this3.modid];
if(id in table.overrideTier)data.tier=table.overrideTier[id];
if(!data.tier&&id.endsWith('totem')){
data.tier=_this3.species.get(id.slice(0,-5)).tier;
}
if(!data.tier&&data.baseSpecies&&toID(data.baseSpecies)!==id){
data.tier=_this3.species.get(data.baseSpecies).tier;
}
if(data.gen>_this3.gen)data.tier='Illegal';
data.nfe=data.id==='dipplin'||!!((_data$evos=data.evos)!=null&&_data$evos.some(function(evo){
var evoSpecies=_this3.species.get(evo);
return!evoSpecies.isNonstandard||evoSpecies.isNonstandard===data.isNonstandard||

evoSpecies.isNonstandard==="Unobtainable";
}));

var species=new Species(id,name,data);
_this3.cache.Species[id]=species;
return species;
}
};this.

types={
namesCache:null,
names:function(){
if(_this3.types.namesCache)return _this3.types.namesCache;
var names=Dex.types.names();
if(!names.length)return[];
var curNames=[].concat(names);

if(_this3.gen<6)curNames.splice(curNames.indexOf('Fairy'),1);
if(_this3.gen<2)curNames.splice(curNames.indexOf('Dark'),1);
if(_this3.gen<2)curNames.splice(curNames.indexOf('Steel'),1);
_this3.types.namesCache=curNames;
return curNames;
},
get:function(name){
var id=toID(name);
name=id.substr(0,1).toUpperCase()+id.substr(1);

if(_this3.cache.Types.hasOwnProperty(id))return _this3.cache.Types[id];

var data=Object.assign({},Dex.types.get(name));

for(var i=7;i>=_this3.gen;i--){
var table=window.BattleTeambuilderTable["gen"+i];
if(id in table.removeType){
data.exists=false;

break;
}
if(id in table.overrideTypeChart){
data=Object.assign({},data,table.overrideTypeChart[id]);
}
}

_this3.cache.Types[id]=data;
return data;
}
};this.modid=modid;var gen=parseInt(modid.charAt(3),10);if(this.modid==='champions')gen=9;if(modid!=='champions'&&!modid.startsWith('gen')||!gen)throw new Error("Unsupported modid");this.gen=gen;}var _proto2=ModdedDex.prototype;_proto2.

getPokeballs=function getPokeballs(){var _window2;
if(this.pokeballs)return this.pokeballs;
this.pokeballs=[];
(_window2=window).BattleItems||(_window2.BattleItems={});for(var _i21=0,_Object$values4=
Object.values(BattleItems);_i21<_Object$values4.length;_i21++){var data=_Object$values4[_i21];
if(data.gen&&data.gen>this.gen)continue;
if(!data.isPokeball)continue;
this.pokeballs.push(data.name);
}
return this.pokeballs;
};return ModdedDex;}();


if(typeof require==='function'){

global.Dex=Dex;
global.TL=TL;
global.toID=toID;
}

//# sourceMappingURL=battle-dex.js.map