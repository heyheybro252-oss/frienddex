"use strict";function _inheritsLoose(t,o){t.prototype=Object.create(o.prototype),t.prototype.constructor=t,_setPrototypeOf(t,o);}function _setPrototypeOf(t,e){return _setPrototypeOf=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t;},_setPrototypeOf(t,e);}/**
 * Client main
 *
 * Dependencies: client-core
 *
 * Sets up the main client models: Prefs, Teams, User, and PS.
 *
 * @author Guangcong Luo <guancongluo@gmail.com>
 * @license AGPLv3
 */
















var VERTICAL_HEADER_WIDTH=240;
var NARROW_MODE_HEADER_WIDTH=280;


























































var PSPrefsDefaults={};var








PSPrefs=function(_PSStreamModel){













































































































function PSPrefs(){var _this;
_this=_PSStreamModel.call(this)||this;_this.theme='light';_this.noanim=null;_this.battlespeed=null;_this.nogif=null;_this.bwgfx=null;_this.nopastgens=null;_this.formattextboxes=null;_this.inchatpm=null;_this.noselfhighlight=null;_this.temporarynotifications=null;_this.leavePopupRoom=null;_this.refreshprompt=null;_this.chatformatting={hidegreentext:false,hideme:false,hidespoiler:false,hidelinks:false,hideinterstice:true};_this.nounlink=null;_this.ignorenicks=null;_this.ignorespects=null;_this.ignoreopp=null;_this.autotimer=null;_this.autohardcore=null;_this.spectatefromstart=null;_this.battlelayout=null;_this.rightpanelbattles=null;_this.disallowspectators=null;_this.starredformats=null;_this.openformats=null;_this.teameditorspacious=null;_this.teameditorzoomoutforms=null;_this.teameditorzoomoutsearch=null;_this.showjoins=null;_this.showdebug=null;_this.showbattles=true;_this.autojoin=null;_this.ignore=null;_this.tournaments=null;_this.onepanel=false;_this.timestamps={};_this.mute=false;_this.effectvolume=50;_this.musicvolume=50;_this.notifvolume=50;_this.uploadprivacy=true;_this.afd=undefined;_this.highlights=null;_this.logtimes=null;_this.newsid=0;_this.avatar=null;_this.serversettings={};_this.storageEngine='';_this.storage={};_this.origin="https://"+Config.routes.client;

for(var key in _this){
var value=_this[key];
if(['storage','subscriptions','origin','storageEngine','updates'].includes(key))continue;
if(typeof value==='function')continue;
PSPrefsDefaults[key]=value;
}


try{
if(window.localStorage){
_this.storageEngine='localStorage';
_this.load(JSON.parse(localStorage.getItem('showdown_prefs'))||{},true);
}
}catch(_unused){}return _this;
}_inheritsLoose(PSPrefs,_PSStreamModel);var _proto=PSPrefs.prototype;_proto.



set=function set(key,value){
var splitNoAnim=this.noanim&&(key==='battlespeed'||key==='nogif');
if(splitNoAnim){
delete this.storage.noanim;
this.noanim=null;
this.storage.battlespeed=this.battlespeed='off';
this.storage.nogif=this.nogif=true;
}
if(value===null){
delete this.storage[key];
this[key]=PSPrefsDefaults[key];
}else{
this.storage[key]=value;
this[key]=value;
}
this.update(key);
this.save();
};_proto.
getBattleSpeed=function getBattleSpeed(){
return this.noanim?'off':this.battlespeed;
};_proto.

load=function load(newPrefs,noSave){
this.fixPrefs(newPrefs);
Object.assign(this,PSPrefsDefaults);
this.storage=newPrefs;
for(var key in PSPrefsDefaults){
if(key in newPrefs)this[key]=newPrefs[key];
}

this.setAFD();
this.setShowDebug();

this.update(null);
if(!noSave)this.save();
};_proto.
save=function save(){
switch(this.storageEngine){
case'localStorage':
localStorage.setItem('showdown_prefs',JSON.stringify(this.storage));
}
};_proto.
fixPrefs=function fixPrefs(newPrefs){
var oldShowjoins=newPrefs['showjoins'];
if(oldShowjoins!==undefined&&typeof oldShowjoins!=='object'){
var showjoins={};
var serverShowjoins={global:oldShowjoins?1:0};
var showroomjoins=newPrefs['showroomjoins'];
for(var _roomid in showroomjoins){
serverShowjoins[_roomid]=showroomjoins[_roomid]?1:0;
}
delete newPrefs['showroomjoins'];
showjoins[Config.server.id]=serverShowjoins;
newPrefs['showjoins']=showjoins;
}


delete newPrefs['blockPMs'];
delete newPrefs['blockChallenges'];
delete newPrefs['language'];

var colorSchemeQuerySupported=(window.matchMedia==null?void 0:window.matchMedia('(prefers-color-scheme: dark)').media)!=='not all';
if(newPrefs['theme']==='system'&&!colorSchemeQuerySupported){
newPrefs['theme']='light';
}
if(newPrefs['dark']!==undefined){
if(newPrefs['dark']){
newPrefs['theme']='dark';
}
delete newPrefs['dark'];
}
};_proto.

setAFD=function setAFD(mode){
if(mode===undefined){var _Config$server;
if((_Config$server=Config.server)!=null&&_Config$server.afd){
mode=true;
}else if(this.afd!==undefined){
mode=this.afd;
}else{


}
}

Dex.afdMode=mode;
if(mode===true)Dex.loadTextData('en-afd');
};_proto.
setShowDebug=function setShowDebug(){var mode=arguments.length>0&&arguments[0]!==undefined?arguments[0]:this.showdebug;
var css=mode?".debug {display: block;}":".debug {display: none;}";
var style=document.querySelector('style[id=debugstyle]');
if(style){
style.innerHTML=css;
}else{var _document$querySelect;
style=document.createElement('style');
style.id="debugstyle";
style.innerHTML=css;
(_document$querySelect=document.querySelector('head'))==null||_document$querySelect.append(style);
}
};_proto.
doAutojoin=function doAutojoin(){var _PS$connection;
var rooms=PS.setupAutojoinRooms();

var cmd="/autojoin "+rooms;


if((_PS$connection=PS.connection)!=null&&_PS$connection.queue.includes(cmd))return;
PS.send(cmd);

for(var _roomid2 in PS.rooms){
var room=PS.rooms[_roomid2];
if(room.type==='battle'&&room.connectMode==='normal'){


room.connect();
}
}
};return PSPrefs;}(PSStreamModel);













































if(!window.BattleFormats)window.BattleFormats={};var




PSTeams=function(_PSStreamModel2){








function PSTeams(){var _this2;
_this2=_PSStreamModel2.call(this)||this;_this2.usesLocalLadder=false;_this2.list=[];_this2.byKey=Object.create(null);_this2.byUrlKey=Object.create(null);_this2.nextKey=1;_this2.deletedTeams=[];_this2.uploading=null;_this2.
















asciiLetters={
æ:'ae',đ:'d',ð:'d',ħ:'h',ı:'i',ł:'l',ø:'o',œ:'oe',ß:'ss',þ:'th'
};try{_this2.unpackAll(localStorage.getItem('showdown_teams'));}catch(_unused2){}return _this2;}_inheritsLoose(PSTeams,_PSStreamModel2);var _proto2=PSTeams.prototype;_proto2.teambuilderFormat=function teambuilderFormat(format){var ruleSepIndex=format.indexOf('@@@');if(ruleSepIndex>=0)format=format.slice(0,ruleSepIndex);var formatid=toID(format);if(!window.BattleFormats)return formatid;var formatEntry=BattleFormats[formatid];return(formatEntry==null?void 0:formatEntry.teambuilderFormat)||formatid;};_proto2.create=function create(data){return Object.assign({},data,{key:"t"+this.nextKey++,urlKey:'',iconCache:null});};_proto2.




getBaseUrlKey=function getBaseUrlKey(name){var _name$normalize,_this3=this;
name=(_name$normalize=name.normalize==null?void 0:name.normalize('NFKC'))!=null?_name$normalize:name;

name=name.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\u0080-\uFFFF]/g,function(char){var _char$normalize$charA,_char$codePointAt;
var base=(_char$normalize$charA=char.normalize==null?void 0:char.normalize('NFD').charAt(0))!=null?_char$normalize$charA:char;
if(/^[a-z]$/i.test(base))return base;
var ascii=_this3.asciiLetters[base.toLowerCase()];
if(ascii)return ascii;

var code=(_char$codePointAt=char.codePointAt==null?void 0:char.codePointAt(0))!=null?_char$codePointAt:char.charCodeAt(0);
return('0'+(code%(36*36)).toString(36)).slice(-2);
});
return name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-/,'').slice(0,40).replace(/-$/,'')||'0';
};_proto2.
getUrlKey=function getUrlKey(name,currentKey){
var baseKey=this.getBaseUrlKey(name);

if((currentKey==null?void 0:currentKey.split('--')[0])===baseKey)return currentKey;
var key=baseKey;
var i=1;
while(key in this.byUrlKey){
i++;

key=baseKey+"--"+i;
}
return key;
};_proto2.
getNameConflict=function getNameConflict(team){
if(!team.name)return;

var baseKey=this.getBaseUrlKey(team.name);
var prefix=baseKey+'--';
return this.list.find(function(other){return other!==team&&other.name&&(
other.urlKey===baseKey||other.urlKey.startsWith(prefix));}
);
};_proto2.
updateUrlKey=function updateUrlKey(team){
if(this.byKey[team.key]!==team)return false;
var urlKey=this.getUrlKey(team.name,team.urlKey);
if(urlKey===team.urlKey)return false;
delete this.byUrlKey[team.urlKey];
team.urlKey=urlKey;
this.byUrlKey[urlKey]=team;
return true;
};_proto2.
clear=function clear(){
this.list=[];
this.byKey=Object.create(null);
this.byUrlKey=Object.create(null);
};_proto2.
unpackAll=function unpackAll(buffer){var mode=arguments.length>1&&arguments[1]!==undefined?arguments[1]:'replace';
if(mode==='replace')this.clear();
if(!buffer)return;

if(buffer.startsWith('[')&&!buffer.trim().includes('\n')){
this.unpackOldBuffer(buffer);
return;
}

var oldTeams=this.list;
this.list=[];for(var _i2=0,_buffer$split2=
buffer.split('\n');_i2<_buffer$split2.length;_i2++){var line=_buffer$split2[_i2];
var _team=this.unpackLine(line);
if(_team)this.push(_team);
}
if(oldTeams.length)this.list=this.list.concat(oldTeams);
this.update('team');
};_proto2.
push=function push(team){
this.spliceIn(this.list.length,[team]);
};_proto2.
unshift=function unshift(team){
this.spliceIn(0,[team]);
};_proto2.
spliceIn=function spliceIn(index,teams){var _this$list;for(var _i4=0;_i4<
teams.length;_i4++){var _team2=teams[_i4];
if(this.byKey[_team2.key]===_team2)continue;
if(!_team2.urlKey||this.byUrlKey[_team2.urlKey])_team2.urlKey=this.getUrlKey(_team2.name);
this.byKey[_team2.key]=_team2;
this.byUrlKey[_team2.urlKey]=_team2;
}
(_this$list=this.list).splice.apply(_this$list,[index,0].concat(teams));
};_proto2["delete"]=
function _delete(team){
var teamIndex=this.list.indexOf(team);
if(teamIndex<0)return false;
this.deletedTeams.push([team,teamIndex]);
this.list.splice(teamIndex,1);
delete this.byKey[team.key];
delete this.byUrlKey[team.urlKey];
};_proto2.
undelete=function undelete(){
if(!this.deletedTeams.length)return;
var _ref=this.deletedTeams.pop(),team=_ref[0],teamIndex=_ref[1];
this.spliceIn(teamIndex,[team]);
};_proto2.
unpackOldBuffer=function unpackOldBuffer(buffer){
var upgradeUrl="https://"+Config.routes.client+"/recoverteams.html";
PS.alert(TL(["Your team storage format is too old for PS. You'll need to upgrade it at ",""],upgradeUrl));
};_proto2.
packAll=function packAll(teams){
return teams.map(function(team){return(
(team.teamid?team.teamid+"[":'')+(
team.format||team.isBox?""+(team.format||'')+(team.isBox?'-box':'')+"]":"")+(
team.folder?team.folder+"/":"")+
team.name+"|"+team.packedTeam);}
).join('\n');
};_proto2.
save=function save(){
try{
localStorage.setItem('showdown_teams',this.packAll(this.list));
}catch(_unused3){}
this.update('team');
};_proto2.
unpackLine=function unpackLine(line){
var pipeIndex=line.indexOf('|');
if(pipeIndex<0)return null;
var bracketIndex=line.indexOf(']');
if(bracketIndex>pipeIndex)bracketIndex=-1;
var leftBracketIndex=line.indexOf('[');
if(leftBracketIndex<0)leftBracketIndex=0;
var isBox=line.slice(0,bracketIndex).endsWith('-box');
var slashIndex=line.lastIndexOf('/',pipeIndex);
if(slashIndex<0)slashIndex=bracketIndex;
var format=bracketIndex>0?line.slice(
leftBracketIndex?leftBracketIndex+1:0,isBox?bracketIndex-4:bracketIndex
):'gen9';
if(!format.startsWith('gen'))format='gen6'+format;
var name=line.slice(slashIndex+1,pipeIndex);
var teamid=leftBracketIndex>0?Number(line.slice(0,leftBracketIndex)):undefined;
return this.create({
name:name,
format:format,
folder:line.slice(bracketIndex+1,slashIndex>0?slashIndex:bracketIndex+1),
packedTeam:line.slice(pipeIndex+1),
isBox:isBox,
teamid:teamid
});
};_proto2.
loadRemoteTeams=function loadRemoteTeams(){var _this4=this;
PSLoginServer.query('getteams').then(function(data){
if(!data)return;
if(data.actionerror){
return PS.alert(TL(["Error loading uploaded teams: ",""],data.actionerror));
}
var teams={};for(var _i6=0,_data$teams2=
data.teams;_i6<_data$teams2.length;_i6++){var _team3=_data$teams2[_i6];
teams[_team3.teamid]=_team3;
}for(var _i8=0,_this4$list2=


_this4.list;_i8<_this4$list2.length;_i8++){var localTeam=_this4$list2[_i8];
if(localTeam.teamid){
var _team4=teams[localTeam.teamid];
if(!_team4){
continue;
}
localTeam.uploaded={
teamid:_team4.teamid,
notLoaded:_this4.isUnloadedTeam(localTeam.packedTeam),
"private":_team4["private"]
};
delete teams[localTeam.teamid];
}
}for(var _i0=0,_Object$values2=


Object.values(teams);_i0<_Object$values2.length;_i0++){var _team5=_Object$values2[_i0];
var matched=false;for(var _i10=0,_this4$list4=
_this4.list;_i10<_this4$list4.length;_i10++){var _localTeam=_this4$list4[_i10];
if(_localTeam.teamid)continue;

var compare=_this4.compareTeams(_team5,_localTeam);
if(compare==='rename'){
if(!_localTeam.name.endsWith(' (local version)'))_localTeam.name+=' (local version)';
}else if(compare){


matched=true;
_localTeam.teamid=_team5.teamid;
_localTeam.uploaded={
teamid:_team5.teamid,
notLoaded:_this4.isUnloadedTeam(_localTeam.packedTeam),
"private":_team5["private"]
};
break;
}
}
if(!matched){
var newTeam=_this4.create({
name:_team5.name,
format:_team5.format,
folder:'',
packedTeam:_this4.unloadedPackedTeam(_team5.team),
isBox:false,
teamid:_team5.teamid,
uploaded:{
teamid:_team5.teamid,
notLoaded:true,
"private":_team5["private"]
}
});
_this4.push(newTeam);
}
}
});
};_proto2.
unloadedPackedTeam=function unloadedPackedTeam(uploadedTeam){

return uploadedTeam.split(',').map(function(species){return species+"|||||||||||";}).join(']');
};_proto2.
isUnloadedTeam=function isUnloadedTeam(packedTeam){

return packedTeam.split(']').every(function(set){return /^[^|]*\|{3}(?:NoAbility)?\|{8}$/.test(set);});
};_proto2.



loadTeam=function loadTeam(team,ifNeeded){var _this5=this;
if(!(team!=null&&team.uploaded))return ifNeeded?undefined:Promise.resolve(true);
if(team.uploadedPackedTeam){
if(team.uploaded.notLoaded===true){
team.packedTeam=team.uploadedPackedTeam;
team.iconCache=null;
team.uploaded.notLoaded=false;
this.save();
return Promise.resolve(true);
}
return ifNeeded?undefined:Promise.resolve(true);
}
if(team.uploaded.notLoaded&&team.uploaded.notLoaded!==true)return team.uploaded.notLoaded;

var notLoaded=team.uploaded.notLoaded;
return team.uploaded.notLoaded=PSLoginServer.query('getteam',{
teamid:team.uploaded.teamid
}).then(function(data){
if(!team.uploaded)return false;
if(!(data!=null&&data.team)){
team.uploaded.notLoaded=notLoaded;
var actionError=(data==null?void 0:data.actionerror)||TL(["Error unknown. Try again later."]);
PS.alert(TL(["Failed to load team: ",""],actionError));
return false;
}
team.uploaded.notLoaded=false;
team.uploadedPackedTeam=data.team;
if(notLoaded){
team.packedTeam=data.team;
team.iconCache=null;
_this5.save();
}
return true;
});
};_proto2.
compareTeams=function compareTeams(serverTeam,localTeam){






var sanitize=function(name){return(name||"").replace(/\s+\(server version\)/g,'').trim();};
var nameMatches=sanitize(serverTeam.name)===sanitize(localTeam.name);
if(!(nameMatches&&serverTeam.format===localTeam.format)){
return false;
}


var mons=serverTeam.team.split(',').map(toID).sort().join(',');
var otherMons=Teams.unpackSpeciesOnly(localTeam.packedTeam).map(toID).sort().join(',');
if(mons!==otherMons)return'rename';
return true;
};return PSTeams;}(PSStreamModel);var







PSUser=function(_PSStreamModel3){function PSUser(){var _this6;for(var _len=arguments.length,args=new Array(_len),_key=0;_key<_len;_key++){args[_key]=arguments[_key];}_this6=_PSStreamModel3.call.apply(_PSStreamModel3,[this].concat(args))||this;_this6.
name="";_this6.
group='';_this6.
userid="";_this6.
named=false;_this6.
away=false;_this6.
registered=null;_this6.
avatar="lucas";_this6.
challstr='';_this6.
loggingIn=null;_this6.
initializing=true;_this6.
gapiLoaded=false;_this6.
usesTestclientPopup=Config.testclient&&location.origin==='http://localhost:8080';_this6.
unsupportedTestclientLogin=Config.testclient&&!_this6.usesTestclientPopup&&
location.origin!=='https://'+Config.routes.client;_this6.
nameRegExp=null;return _this6;}_inheritsLoose(PSUser,_PSStreamModel3);var _proto3=PSUser.prototype;_proto3.
setPersistentName=function setPersistentName(name){
if(location.host!==Config.routes.client)return;


document.cookie='showdown_username=; Max-Age=0; Path=/';
var value=encodeURIComponent(name||'');
var maxAge=name?365*24*60*60:0;
document.cookie="showdown_username="+value+"; Max-Age="+maxAge+"; Path=/; Domain="+Config.routes.root;
};_proto3.
setName=function setName(fullName,named,avatar){var _this$registered;
var loggingIn=!this.named&&named;
var _BattleTextParser$par=BattleTextParser.parseNameParts(fullName),name=_BattleTextParser$par.name,group=_BattleTextParser$par.group;
var userid=toID(name);
if(named&&((_this$registered=this.registered)==null?void 0:_this$registered.userid)===userid&&this.userid===userid&&this.name!==name){
this.registered.name=name;
void PSLoginServer.query('changeusername',{username:name});
}


if(named)this.setPersistentName(name);else
if(this.named&&this.challstr)this.setPersistentName(null);
this.name=name;
this.group=group;
this.userid=userid;
this.named=named;
this.avatar=avatar;
this.away=fullName.endsWith('@!');
this.update(null);
if(loggingIn){
for(var _roomid3 in PS.rooms){
var room=PS.rooms[_roomid3];
if(room.connected==='pending-login')room.connect();
}
}
this.updateRegExp();
};_proto3.
validateName=function validateName(name){
if(/[,|;]/.test(name)){
this.updateLogin({error:TL(["Usernames can't contain a comma (,), vertical bar (|), or semicolon (;)."])});
return null;
}
var replaceList={
'A':'ＡⱯȺ','B':'ＢƂƁɃ','C':'ＣꜾȻ','D':'ＤĐƋƊƉꝹ','E':'ＥƐƎ','F':'ＦƑꝻ','G':'ＧꞠꝽꝾ','H':'ＨĦⱧⱵꞍ','I':'ＩƗ','J':'ＪɈ','K':'ＫꞢ','L':'ＬꝆꞀ','M':'ＭⱮƜ','N':'ＮȠƝꞐꞤ','O':'ＯǪǬØǾƆƟꝊꝌ','P':'ＰƤⱣꝐꝒꝔ','Q':'ＱꝖꝘɊ','R':'ＲɌⱤꝚꞦꞂ','S':'ＳẞꞨꞄ','T':'ＴŦƬƮȾꞆ','U':'ＵɄ','V':'ＶƲꝞɅ','W':'ＷⱲ','X':'Ｘ','Y':'ＹɎỾ','Z':'ＺƵȤⱿⱫꝢ','a':'ａąⱥɐ','b':'ｂƀƃɓ','c':'ｃȼꜿↄ','d':'ｄđƌɖɗꝺ','e':'ｅɇɛǝ','f':'ｆḟƒꝼ','g':'ｇɠꞡᵹꝿ','h':'ｈħⱨⱶɥ','i':'ｉɨı','j':'ｊɉ','k':'ｋƙⱪꝁꝃꝅꞣ','l':'ｌſłƚɫⱡꝉꞁꝇ','m':'ｍɱɯ','n':'ｎƞɲŉꞑꞥ','o':'ｏǫǭøǿɔꝋꝍɵ','p':'ｐƥᵽꝑꝓꝕ','q':'ｑɋꝗꝙ','r':'ｒɍɽꝛꞧꞃ','s':'ｓꞩꞅẛ','t':'ｔŧƭʈⱦꞇ','u':'ｕưừứữửựųṷṵʉ','v':'ｖʋꝟʌ','w':'ｗⱳ','x':'ｘ','y':'ｙɏỿ','z':'ｚƶȥɀⱬꝣ','AA':'Ꜳ','AE':'ÆǼǢ','AO':'Ꜵ','AU':'Ꜷ','AV':'ꜸꜺ','AY':'Ꜽ','DZ':'ǱǄ','Dz':'ǲǅ','LJ':'Ǉ','Lj':'ǈ','NJ':'Ǌ','Nj':'ǋ','OI':'Ƣ','OO':'Ꝏ','OU':'Ȣ','TZ':'Ꜩ','VY':'Ꝡ','aa':'ꜳ','ae':'æǽǣ','ao':'ꜵ','au':'ꜷ','av':'ꜹꜻ','ay':'ꜽ','dz':'ǳǆ','hv':'ƕ','lj':'ǉ','nj':'ǌ','oi':'ƣ','ou':'ȣ','oo':'ꝏ','ss':'ß','tz':'ꜩ','vy':'ꝡ'
};
var normalizeList={
'A':'ÀÁÂẦẤẪẨÃĀĂẰẮẴẲȦǠÄǞẢÅǺǍȀȂẠẬẶḀĄ','B':'ḂḄḆ','C':'ĆĈĊČÇḈƇ','D':'ḊĎḌḐḒḎ','E':'ÈÉÊỀẾỄỂẼĒḔḖĔĖËẺĚȄȆẸỆȨḜĘḘḚ','F':'Ḟ','G':'ǴĜḠĞĠǦĢǤƓ','H':'ĤḢḦȞḤḨḪ','I':'ÌÍÎĨĪĬİÏḮỈǏȈȊỊĮḬ','J':'Ĵ','K':'ḰǨḲĶḴƘⱩꝀꝂꝄ','L':'ĿĹĽḶḸĻḼḺŁȽⱢⱠꝈ','M':'ḾṀṂ','N':'ǸŃÑṄŇṆŅṊṈ','O':'ÒÓÔỒỐỖỔÕṌȬṎŌṐṒŎȮȰÖȪỎŐǑȌȎƠỜỚỠỞỢỌỘ','P':'ṔṖ','Q':'','R':'ŔṘŘȐȒṚṜŖṞ','S':'ŚṤŜṠŠṦṢṨȘŞⱾ','T':'ṪŤṬȚŢṰṮ','U':'ÙÚÛŨṸŪṺŬÜǛǗǕǙỦŮŰǓȔȖƯỪỨỮỬỰỤṲŲṶṴ','V':'ṼṾ','W':'ẀẂŴẆẄẈ','X':'ẊẌ','Y':'ỲÝŶỸȲẎŸỶỴƳ','Z':'ŹẐŻŽẒẔ','a':'ẚàáâầấẫẩãāăằắẵẳȧǡäǟảåǻǎȁȃạậặḁ','b':'ḃḅḇ','c':'ćĉċčçḉƈ','d':'ḋďḍḑḓḏ','e':'èéêềếễểẽēḕḗĕėëẻěȅȇẹệȩḝęḙḛ','f':'','g':'ǵĝḡğġǧģǥ','h':'ĥḣḧȟḥḩḫẖ','i':'ìíîĩīĭïḯỉǐȉȋịįḭ','j':'ĵǰ','k':'ḱǩḳķḵ','l':'ŀĺľḷḹļḽḻ','m':'ḿṁṃ','n':'ǹńñṅňṇņṋṉ','o':'òóôồốỗổõṍȭṏōṑṓŏȯȱöȫỏőǒȍȏơờớỡởợọộ','p':'ṕṗ','q':'','r':'ŕṙřȑȓṛṝŗṟ','s':'śṥŝṡšṧṣṩșşȿ','t':'ṫẗťṭțţṱṯ','u':'ùúûũṹūṻŭüǜǘǖǚủůűǔȕȗụṳ','v':'ṽṿ','w':'ẁẃŵẇẅẘẉ','x':'ẋẍ','y':'ỳýŷỹȳẏÿỷẙỵƴ','z':'źẑżžẓẕ'
};
var replaceRegexes=[];
for(var i in replaceList){
replaceRegexes.push([new RegExp('['+replaceList[i]+']','g'),i]);
}
var normalizeRegexes=[];
for(var _i11 in normalizeList){
normalizeRegexes.push([new RegExp('['+normalizeList[_i11]+']','g'),_i11]);
}for(var _i13=0;_i13<

replaceRegexes.length;_i13++){var _ref2=replaceRegexes[_i13];var regex=_ref2[0];var replacement=_ref2[1];
name=name.replace(regex,replacement);
}for(var _i15=0;_i15<
normalizeRegexes.length;_i15++){var _ref3=normalizeRegexes[_i15];var _regex=_ref3[0];var _replacement=_ref3[1];
name=name.replace(_regex,_replacement);
}
return name.trim();
};_proto3.
openLoginPopup=function openLoginPopup(requestedName){var _this7=this;
var name=requestedName?this.validateName(requestedName):undefined;
if(name===null)return;
if(!this.challstr){
PS.alert(TL(["Error logging in."]));
return;
}
PSLoginPopup.open({
name:name,
serverid:PS.server.id,
getChallenge:function(){return _this7.challstr;},
success:function(assertion,username,registered){
_this7.registered=registered?{name:username,userid:toID(username)}:null;
_this7.handleAssertion(username,assertion);
}
});
};_proto3.
changeName=function changeName(requestedName){
var name=this.validateName(requestedName);
if(name===null)return;
var userid=toID(name);
if(!userid){
this.updateLogin({name:name,error:"Usernames must contain at least one letter."});
return;
}

if(userid===this.userid){
PS.send("/trn "+name);
this.update({success:true});
return;
}
this.login(name);
};_proto3.
login=function login(name,passwordOrToken){var _this8=this;
if(this.unsupportedTestclientLogin){
this.updateLogin({});
return;
}
this.loggingIn=name;
this.update(null);
PSLoginServer.query('login',Object.assign({name:name,challstr:this.challstr},passwordOrToken)).then(function(result){var _result$curuser;
_this8.loggingIn=null;
if(result!=null&&(_result$curuser=result.curuser)!=null&&_result$curuser.loggedin){
_this8.registered={name:result.curuser.username,userid:result.curuser.userid};
if(result.actionerror){
_this8.updateLogin({error:result.actionerror});
return;
}
}
switch(result==null?void 0:result.status){
case'password-required':
_this8.updateLogin({name:name,needsPassword:true});
return;
case'google-required':
_this8.updateLogin({name:name,needsGoogle:true});
return;
case'guest':case'signed-in':
if(result.status==='guest')_this8.registered=null;
_this8.handleAssertion(name,result.assertion);
_this8.updateRegExp();
return;
}
var error=(result==null?void 0:result.actionerror)||TL(["Error logging in."]);
if(passwordOrToken&&'idToken'in passwordOrToken){
try{
gapi.auth2.getAuthInstance().signOut();
}catch(_unused4){}
_this8.updateLogin({name:name,error:error,needsGoogle:true});
}else if(passwordOrToken){
_this8.updateLogin({name:name,error:error,needsPassword:true});
}else{
_this8.updateLogin({error:error});
}
});
};_proto3.
updateLogin=function updateLogin(update){
this.update(update);
if(!PS.rooms['login']){
PS.join('login',{args:update});
}
};_proto3.
handleAssertion=function handleAssertion(name,assertion){
if(!assertion){
PS.alert(TL(["Error logging in."]));
return;
}
this.loggingIn=null;
if(assertion.slice(0,14).toLowerCase()==='<!doctype html'){

var endIndex=assertion.indexOf('>');
if(endIndex>0)assertion=assertion.slice(endIndex+1);
}
if(assertion.startsWith('\r'))assertion=assertion.slice(1);
if(assertion.startsWith('\n'))assertion=assertion.slice(1);
if(assertion.includes('<')){
PS.alert(TL(["Something is interfering with our connection to the login server. Most likely, your internet provider needs you to re-log-in, or your internet provider is blocking Pok\xE9mon Showdown."]));
return;
}
if(assertion===';'){
this.updateLogin({name:name,needsPassword:true});
}else if(assertion===';;@gmail'){
this.updateLogin({name:name,needsGoogle:true});
}else if(assertion.startsWith(';;')){
this.updateLogin({error:assertion.slice(2)});
}else if(assertion.includes('\n')||!assertion){
PS.alert(TL(["Something is interfering with our connection to the login server."]));
}else{
PS.send("/trn "+name+",0,"+assertion);
this.update({success:true});
}
};_proto3.
logOut=function logOut(){var _PS$connection2;
this.setPersistentName(null);
PSLoginServer.query(
'logout',{userid:this.userid}
);
PS.send("/logout");
(_PS$connection2=PS.connection)==null||_PS$connection2.disconnect();

PS.alert(TL(["You have been logged out and disconnected.\n\nIf you wanted to change your name while staying connected, use the 'Change Name' button or the '/nick' command."]));
this.name="";
this.group='';
this.userid="";
this.named=false;
this.registered=null;
this.update(null);
};_proto3.

updateRegExp=function updateRegExp(){
if(!this.named){
this.nameRegExp=null;
}else{
var escaped=this.name.replace(/[^A-Za-z0-9]+$/,'');


for(var i=escaped.length-1;i>0;i--){
if(/[^ -~]/.test(escaped[i])){
escaped=escaped.slice(0,i)+','+escaped.slice(i+1);
}
}
escaped=escaped.replace(/[[\]/{}()*+?.\\^$|-]/g,"\\$&");
escaped=escaped.replace(/,/g,"[^A-Za-z0-9]?");
this.nameRegExp=new RegExp('(?:\\b|(?!\\w))'+escaped+'(?:\\b|\\B(?!\\w))','i');
}
};return PSUser;}(PSStreamModel);var












PSServer=function(){function PSServer(){this.
id=Config.defaultserver.id;this.
host=Config.defaultserver.host;this.
port=Config.defaultserver.port;this.
httpport=Config.defaultserver.httpport;this.
altport=Config.defaultserver.altport;this.
registered=Config.defaultserver.registered;this.
prefix='/showdown';this.
protocol=Config.defaultserver.httpport?'https':'http';this.
groups={
'#':{
name:"Room Owner (#)",
type:'leadership',
order:101
},
'~':{
name:"Administrator (~)",
type:'leadership',
order:102
},
'&':{
name:"Administrator (&)",
type:'leadership',
order:103
},
"\u2605":{
name:"Host (\u2605)",
type:'staff',
order:104
},
'@':{
name:"Moderator (@)",
type:'staff',
order:105
},
'%':{
name:"Driver (%)",
type:'staff',
order:106
},

'*':{
name:"Bot (*)",
order:109
},
"\u2606":{
name:"Player (\u2606)",
order:110
},
'+':{
name:"Voice (+)",
order:200
},
' ':{
order:201
},
'!':{
name:"Muted (!)",
type:'punishment',
order:301
},
'✖':{
name:"Namelocked (\u2716)",
type:'punishment',
order:302
},
"\u203D":{
name:"Locked (\u203D)",
type:'punishment',
order:303
}
};this.
defaultGroup={
order:108
};this.
defaultGroupSymbol=' ';}var _proto4=PSServer.prototype;_proto4.
getGroup=function getGroup(symbol){
return this.groups[(symbol||this.defaultGroupSymbol).charAt(0)]||this.defaultGroup;
};_proto4.
parseGroups=function parseGroups(groupsList){
var data;
try{
data=JSON.parse(groupsList);
}catch(_unused5){
return;
}
if(!data)return;

var groups={};
this.defaultGroup={order:10006.5};
this.defaultGroupSymbol=' ';
for(var i=0;i<data.length;i++){
var entry=data[i];
if(!entry)continue;

var symbol=entry.symbol||' ';
var groupName=entry.name;
var groupType=entry.type||'user';

if(groupType==='normal')this.defaultGroup={order:i+0.5};
if(!groupName)this.defaultGroupSymbol=symbol;

groups[symbol]={
name:groupName?groupName+" ("+symbol+")":undefined,
type:groupType,
order:i+1
};
}
this.groups=groups;
};return PSServer;}();


































































function makeLoadTracker(){
var resolver;
var tracker=new Promise(function(resolve){
resolver=resolve;
});
tracker.loaded=function(){
resolver();
};
return tracker;
}var





PSRoom=function(_PSStreamModel4){





















































function PSRoom(options){var _this9;
_this9=_PSStreamModel4.call(this)||this;_this9.panelKey=PSRoom.nextPanelKey++;_this9.id=void 0;_this9.title="";_this9.type='';_this9.isPlaceholder=false;_this9.classType='';_this9.location='left';_this9.closable=true;_this9.connected=false;_this9.connectMode=null;_this9.onParentKeyDown=null;_this9.width=0;_this9.height=0;_this9.parentElem=null;_this9.parentRoomid=null;_this9.rightPopup=false;_this9.notifications=[];_this9.isSubtleNotifying=false;_this9.minimized=false;_this9.caughtError=void 0;_this9.noURL=void 0;_this9.args=void 0;_this9.

























































































































































































globalClientCommands=_this9.parseClientCommands({
'language':function(target){var _Dex$text$findLanguag2;
if(!target)return true;
if(['auto','automatic'].includes(toID(target))){
PS.prefs.set('serversettings',Object.assign({},PS.prefs.serversettings,{language:undefined}));
}else{var _Dex$text$findLanguag;
var language=(_Dex$text$findLanguag=Dex.text.findLanguage(target))==null?void 0:_Dex$text$findLanguag.legacyId;

if(!language)return true;
PS.prefs.set('serversettings',Object.assign({},PS.prefs.serversettings,{language:language}));
}
void Dex.loadTextData().then(function(){return PS.updateTranslatedText();});
return"/language "+(((_Dex$text$findLanguag2=Dex.text.findLanguage(Dex.text.getLanguage()))==null?void 0:_Dex$text$findLanguag2.legacyId)||'english');
},
'j,join':function(target,cmd,elem){
target=PS.router.extractRoomID(target)||target;
var roomid=/[^a-z0-9-]/.test(target)?toID(target):target;
PS.join(roomid,{parentElem:elem});
},
'chatzarel':function(){
PS.join('teambuilder');
var room=PS.rooms['teambuilder'];
room.openGreeting();
},
'part,leave,close':function(target,cmd,elem){
var roomid=(/[^a-z0-9-]/.test(target)?toID(target):target)||this.id;
var room=PS.rooms[roomid];

if(room!=null&&room.interruptClose(!!target,elem))return;

PS.leave(roomid);
},
'closeand':function(target){


this.send(target);
PS.leave(this.id);
},
'receivepopup':function(target){
PS.alert(target);
},
'inopener,inparent':function(target){

var room=this.getParent();
if(room&&PS.isPopup(room))room=room.getParent();

room.send(target);
},
'maximize':function(target){
var roomid=/[^a-z0-9-]/.test(target)?toID(target):target;
var targetRoom=roomid?PS.rooms[roomid]:this;
if(!targetRoom)return this.errorReply("Room '"+roomid+"' not found.");
if(PS.isPanel(targetRoom)){
this.errorReply("'"+roomid+"' is already maximized.");
}else if(!PS.isPopup(targetRoom)){
PS.moveRoom(targetRoom,'left',false,0);
PS.update();
}else{
this.errorReply("'"+roomid+"' is a popup and can't be maximized.");
}
},
'logout':function(){
PS.user.logOut();
},
'reconnect,connect':function(){var _this0=this;
if(!PS.isOffline){

if(this.connected){
if(this.connected!==true)return this.errorReply("You are already connecting.");
return this.errorReply("You are already connected.");
}
if(this.connectMode===null){
return this.errorReply("This room is not designed to connect to a server room");
}
this.connect();
return;
}


var uptime=Date.now()-PS.startTime;
if(uptime>24*60*60*1000){
PS.confirm(TL(["It's been over a day since you first connected. Please refresh."]),{
okButton:TL(["[Refresh]"])
}).then(function(confirmed){
if(confirmed)_this0.send("/refresh");
});
return;
}
PSConnection.connect();
},
'refresh':function(){
document.location.reload();
},
'workoffline':function(){var _PS$connection3;
if(PS.isOffline){
return this.errorReply("You are already offline.");
}
(_PS$connection3=PS.connection)==null||_PS$connection3.disconnect();
},
'cancelsearch':function(){
if(PS.mainmenu.cancelSearch()){
this.add("||Search cancelled.",true);
}else{
this.errorReply("You're not currently searching.");
}
},
'disallowspectators':function(target){
PS.prefs.set('disallowspectators',target!=='off');
},
'star':function(target){
var id=toID(target);
if(!window.BattleFormats[id]&&!/^gen[1-9]$/.test(id)){
this.errorReply("Format "+id+" does not exist");
return;
}
var starred=PS.prefs.starredformats||{};
starred[id]=true;
PS.prefs.set('starredformats',starred);
this.add("||Added format "+id+" to favourites");
this.update(null);
},
'unstar':function(target){
var id=toID(target);
if(!window.BattleFormats[id]&&!/^gen[1-9]$/.test(id)){
this.errorReply("Format "+id+" does not exist");
return;
}
var starred=PS.prefs.starredformats||{};
if(!starred[id]){
this.errorReply(id+" is not in your favourites!");
return;
}
delete starred[id];
PS.prefs.set('starredformats',starred);
this.add("||Removed format "+id+" from favourites");
this.update(null);
},
'nick':function(target,cmd,element){
if(PS.user.usesTestclientPopup){
PS.user.openLoginPopup(target||undefined);
return;
}
var noNameChange=PS.user.userid===toID(target);
if(!noNameChange)PS.join('login',{parentElem:element});
if(target){
PS.user.changeName(target);
}
},
'avatar':function(target){var _window$BattleAvatarN;
var parts=target.split(',');
target=parts[0].toLowerCase().replace(/[^a-z0-9-]+/g,'');
var avatar=((_window$BattleAvatarN=window.BattleAvatarNumbers)==null?void 0:_window$BattleAvatarN[target])||target;
PS.user.avatar=avatar;
PS.prefs.set('avatar',avatar||null);
if(this.type!=='chat'&&this.type!=='battle'){
PS.send("/avatar "+avatar);
}else{
this.sendDirect("/avatar "+avatar);
}
if(PS.user.userid)PS.send("/cmd userdetails "+PS.user.userid);
},
'open,user':function(target,cmd,elem){
var roomid=toID(target)?"user-"+toID(target):"users";
PS.join(roomid,{
args:{username:target},parentElem:elem
});
},
'ignore':function(target){
target||(target=this.pmTarget||'');
var ignore=PS.prefs.ignore||{};
if(!target){
this.handleSend('/help ignore');
return;
}
if(toID(target)===PS.user.userid){
this.add("||You are not able to ignore yourself.");
}else if(ignore[toID(target)]){
this.add("||User '"+target+"' is already on your ignore list. "+"(Moderator messages will not be ignored.)"
);
}else{
ignore[toID(target)]=1;
this.add("||User '"+target+"' ignored. (Moderator messages will not be ignored.)");
PS.prefs.set("ignore",ignore);
}
},
'unignore':function(target){
target||(target=this.pmTarget||'');
var ignore=PS.prefs.ignore||{};
if(!target){
this.handleSend('/help unignore');
return;
}
if(!ignore[toID(target)]){
this.add("||User '"+target+"' isn't on your ignore list.");
}else{
ignore[toID(target)]=0;
this.add("||User '"+target+"' no longer ignored.");
PS.prefs.set("ignore",ignore);
}
},
'clearignore':function(target){
if(toID(target)!=='confirm'){
this.add("||Are you sure you want to clear your ignore list?");
this.add('|html|If you\'re sure, use <code>/clearignore confirm</code>');
return false;
}
var ignoreList=PS.prefs.ignore||{};
if(!Object.keys(ignoreList).length)return this.add("You have no ignored users.");
PS.prefs.set('ignore',null);
this.add("||Your ignore list was cleared.");
},
'ignorelist':function(target){
var ignoreList=Object.keys(PS.prefs.ignore||{});
if(ignoreList.length===0){
this.add('||You are currently not ignoring anyone.');
}else{
var ignoring=[];
for(var key in PS.prefs.ignore){
if(PS.prefs.ignore[key]===1)ignoring.push(key);
}
if(!ignoring.length)return this.add('||You are currently not ignoring anyone.');
this.add("||You are currently ignoring: "+ignoring.join(', '));
}
},
'showjoins':function(target){
var showjoins=PS.prefs.showjoins||{};
var serverShowjoins=showjoins[PS.server.id]||{};
if(target){
var room=toID(target);
if(serverShowjoins['global']){
delete serverShowjoins[room];
}else{
serverShowjoins[room]=1;
}
this.add("||Join/leave messages in room "+room+": ALWAYS ON");
}else{
serverShowjoins={global:1};
this.add("||Join/leave messages: ALWAYS ON");
}
showjoins[PS.server.id]=serverShowjoins;
PS.prefs.set("showjoins",showjoins);
},
'hidejoins':function(target){
var showjoins=PS.prefs.showjoins||{};
var serverShowjoins=showjoins[PS.server.id]||{};
if(target){
var room=toID(target);
if(!serverShowjoins['global']){
delete serverShowjoins[room];
}else{
serverShowjoins[room]=0;
}
this.add("||Join/leave messages on room "+room+": OFF");
}else{
serverShowjoins={global:0};
this.add("||Join/leave messages: OFF");
}
showjoins[PS.server.id]=serverShowjoins;
PS.prefs.set('showjoins',showjoins);
},
'showdebug':function(){
PS.prefs.set('showdebug',true);
this.add('||Debug battle messages: ON');
PS.prefs.setShowDebug(true);
},
'hidedebug':function(){
PS.prefs.set('showdebug',false);
this.add('||Debug battle messages: OFF');
PS.prefs.setShowDebug(false);
},
'showbattles':function(){
PS.prefs.set('showbattles',true);
this.add('||Battle Messages: ON');
},
'hidebattles':function(){
PS.prefs.set('showbattles',false);
this.add('||Battle Messages: HIDDEN');
},
'afd':function(target){
if(!target)return this.send('/help afd');
var mode=toID(target);
if(mode==='sprites'){
PS.prefs.set('afd','sprites');
PS.prefs.setAFD('sprites');
this.add('||April Fools\' Day mode set to SPRITES.');
}else if(mode==='off'){
PS.prefs.set('afd',null);
PS.prefs.setAFD();
this.add('||April Fools\' Day mode set to OFF temporarily.');
this.add('||Trying to turn it off permanently? Use /afd never');
}else if(mode==='default'){
PS.prefs.setAFD();
PS.prefs.set('afd',null);
this.add('||April Fools\' Day mode set to DEFAULT (Currently '+(Dex.afdMode?'FULL':'OFF')+').');
}else if(mode==='full'){
PS.prefs.set('afd',true);
PS.prefs.setAFD(true);
this.add('||April Fools\' Day mode set to FULL.');
}else if(target==='never'){var _Config$server2;
PS.prefs.set('afd',false);
PS.prefs.setAFD(false);
this.add('||April Fools\' Day mode set to NEVER.');
if((_Config$server2=Config.server)!=null&&_Config$server2.afd){
this.add('||You\'re using the AFD URL, which will still override this setting and enable AFD mode on refresh.');
}
}else{
if(target)this.add('||AFD option "'+target+'" not recognized');
var curMode=PS.prefs.afd;
if(curMode===true)curMode='FULL';
if(curMode===false)curMode='NEVER';
if(curMode)curMode=curMode.toUpperCase();
if(!curMode)curMode='DEFAULT (currently '+(Dex.afdMode?'FULL':'OFF')+')';
this.add('||AFD is currently set to '+curMode);
this.send('/help afd');
}
void Dex.loadTextData().then(function(){return PS.updateTranslatedText();});
},
'cleardms,clearpms':function(){
if(!PS.clearDMs())return this.add('||You do not have any DM windows open.');
this.add("||All DM windows cleared and closed.");
},
'unpackhidden':function(){
if(PS.prefs.nounlink){
this.add('||(Already visible.)');
}
PS.prefs.set('nounlink',true);
this.add('||Locked/banned users\' chat messages: VISIBLE');
},
'packhidden':function(){
if(!PS.prefs.nounlink){
this.add('||(Already hidden.)');
}
PS.prefs.set('nounlink',false);
this.add('||Locked/banned users\' chat messages: HIDDEN');
},
'hl,highlight':function(target){
var highlights=PS.prefs.highlights||{};
if(target.includes(' ')){
var targets=target.split(' ');
var subCmd=targets[0];
targets=targets.slice(1).join(' ').match(/([^,]+?({\d*,\d*})?)+/g);

for(var i=0,len=targets.length;i<len;i++){
targets[i]=targets[i].replace(/\n/g,'').trim();
}
switch(subCmd){
case'add':case'roomadd':{
var key=subCmd==='roomadd'?PS.server.id+'#'+this.id:'global';
var highlightList=highlights[key]||[];
for(var _i16=0,_len2=targets.length;_i16<_len2;_i16++){
if(!targets[_i16])continue;
if(/[\\^$*+?()|{}[\]]/.test(targets[_i16])){

try{
new RegExp(targets[_i16]);
}catch(e){
return this.errorReply(
e.message.startsWith('Invalid regular expression: ')?
e.message:
'Invalid regular expression: /'+targets[_i16]+'/: '+e.message
);
}
}
if(highlightList.includes(targets[_i16])){
return this.errorReply(targets[_i16]+" is already on your highlights list.");
}
}
highlights[key]=highlightList.concat(targets);
this.add("||Now highlighting on "+(key==='global'?"(everywhere): ":"(in "+key+"): ")+" "+highlights[key].join(', '));

ChatRoom.updateHighlightRegExp(highlights);
break;
}
case'delete':case'roomdelete':{
var _key2=subCmd==='roomdelete'?PS.server.id+'#'+this.id:'global';
var _highlightList=highlights[_key2]||[];
var newHls=[];
for(var _i17=0,_len3=_highlightList.length;_i17<_len3;_i17++){
if(!targets.includes(_highlightList[_i17])){
newHls.push(_highlightList[_i17]);
}
}
highlights[_key2]=newHls;
this.add("||Now highlighting on "+(_key2==='global'?"(everywhere): ":"(in "+_key2+"): ")+" "+highlights[_key2].join(', '));

ChatRoom.updateHighlightRegExp(highlights);
break;
}
default:

this.errorReply('Invalid /highlight command.');
this.handleSend('/help highlight');
return;
}
PS.prefs.set('highlights',highlights);
}else{
if(['clear','roomclear','clearall'].includes(target)){
var _key3=target==='roomclear'?PS.server.id+'#'+this.id:target==='clearall'?'':'global';
if(_key3){
highlights[_key3]=[];
this.add("||All highlights ("+(_key3==='global'?"everywhere":"in "+_key3)+") cleared.");
ChatRoom.updateHighlightRegExp(highlights);
}else{
PS.prefs.set('highlights',null);
this.add("||All highlights (in all rooms and globally) cleared.");
ChatRoom.updateHighlightRegExp({});
}
}else if(['show','list','roomshow','roomlist'].includes(target)){

var _key4=target.startsWith('room')?PS.server.id+'#'+this.id:'global';
if(highlights[_key4]&&highlights[_key4].length>0){
this.add("||Current highlight list "+(_key4==='global'?"(everywhere): ":"(in "+_key4+"): ")+highlights[_key4].join(", "));
}else{
this.add("||Your highlight list"+(_key4==='global'?'':' in '+_key4)+" is empty.");
}
}else{

this.errorReply('Invalid /highlight command.');
this.handleSend('/help highlight');
}
}
},
'senddirect':function(target){
this.sendDirect(target);
},
'h,help':function(target){
switch(toID(target)){
case'chal':
case'chall':
case'challenge':
this.add('||/challenge - Open a prompt to challenge a user to a battle.');
this.add('||/challenge [user] - Challenge the user [user] to a battle.');
this.add('||/challenge [user], [format] - Challenge the user [user] to a battle in the specified [format].');
this.add('||/challenge [user], [format] @@@ [rules] - Challenge the user [user] to a battle with custom rules.');
this.add('||[rules] can be a comma-separated list of: [added rule], ![removed rule], -[banned thing], *[restricted thing], +[unbanned/unrestricted thing]');
this.add('||If used in the DMs of a user, no [user] parameter can be used and it will challenge that user.');
this.add('||/battlerules - Detailed information on what can go in [rules].');
return;
case'accept':
this.add('||/accept - Accept a challenge if only one is pending.');
this.add('||/accept [user] - Accept a challenge from the specified user.');
return;
case'reject':
this.add('||/reject - Reject a challenge if only one is pending.');
this.add('||/reject [user] - Reject a challenge from the specified user.');
return;
case'user':
case'open':
this.add('||/user [user] - Open a popup containing the user [user]\'s avatar, name, rank, and chatroom list.');
return;
case'news':
this.add('||/news - Opens a popup containing the news.');
return;
case'ignore':
case'unignore':
this.add('||/ignore [user] - Ignore all messages from the user [user].');
this.add('||/unignore [user] - Remove the user [user] from your ignore list.');
this.add('||/ignorelist - List all the users that you currently ignore.');
this.add('||/clearignore - Remove all users on your ignore list.');
this.add('||Note that staff messages cannot be ignored.');
return;
case'nick':
this.add('||/nick [new username] - Change your username.');
return;
case'clear':
this.add('||/clear - Clear the room\'s chat log.');
return;
case'showdebug':
case'hidedebug':
this.add('||/showdebug - Receive debug messages from battle events.');
this.add('||/hidedebug - Ignore debug messages from battle events.');
return;
case'showjoins':
case'hidejoins':
this.add('||/showjoins [room] - Receive users\' join/leave messages.');
this.add('||/hidejoins [room] - Ignore users\' join/leave messages.');
this.add('||If no [room] is provided, changes the global setting.');
return;
case'showbattles':
case'hidebattles':
this.add('||/showbattles - Receive links to new battles in Lobby.');
this.add('||/hidebattles - Ignore links to new battles in Lobby.');
return;
case'ffto':
case'fastforwardto':
this.add('||/ffto [turn] - Skip to turn [turn] in the current battle.');
this.add('||/ffto +[turn] - Skip forward [turn] turns.');
this.add('||/ffto -[turn] - Skip backward [turn] turns.');
this.add('||/ffto 0 - Skip to the start of the battle.');
this.add('||/ffto end - Skip to the end of the battle.');
return;
case'unpackhidden':
case'packhidden':
this.add('||/unpackhidden - Suppress hiding locked or banned users\' chat messages after the fact.');
this.add('||/packhidden - Hide locked or banned users\' chat messages after the fact.');
this.add('||Hidden messages from a user can be restored by clicking the button underneath their lock/ban reason.');
return;
case'timestamps':
this.add('||Set your timestamps preference:');
this.add('||/timestamps [all|lobby|pms], [minutes|seconds|off]');
this.add('||all - Change all timestamps preferences, lobby - Change only lobby chat preferences, pms - Change only PM preferences.');
this.add('||off - Set timestamps off, minutes - Show timestamps of the form [hh:mm], seconds - Show timestamps of the form [hh:mm:ss].');
return;
case'highlight':
case'hl':
this.add('||Set up highlights:');
this.add('||/highlight add [word 1], [word 2], [...] - Add the provided list of words to your highlight list.');
this.add('||/highlight roomadd [word 1], [word 2], [...] - Add the provided list of words to the highlight list of whichever room you used the command in.');
this.add('||/highlight list - List all words that currently highlight you.');
this.add('||/highlight roomlist - List all words that currently highlight you in whichever room you used the command in.');
this.add('||/highlight delete [word 1], [word 2], [...] - Delete the provided list of words from your entire highlight list.');
this.add('||/highlight roomdelete [word 1], [word 2], [...] - Delete the provided list of words from the highlight list of whichever room you used the command in.');
this.add('||/highlight clear - Clear your global highlight list.');
this.add('||/highlight roomclear - Clear the highlight list of whichever room you used the command in.');
this.add('||/highlight clearall - Clear your entire highlight list (all rooms and globally).');
return;
case'rank':
case'ranking':
case'rating':
case'ladder':
this.add('||/rank [user] - Shows all ladder ranks for the given [user].');
this.add('||/rank [user], [format] - Shows the rank of [user] in the given [format].');
this.add('||If no user is given, it defaults to the user of the command.');
return;
case'afd':
this.add('||/afd full - Enable all April Fools\' Day jokes.');
this.add('||/afd sprites - Enable April Fools\' Day sprites.');
this.add('||/afd default - Set April Fools\' Day to default (full on April 1st, off otherwise).');
this.add('||/afd off - Disable April Fools\' Day jokes until the next refresh, and set /afd default.');
this.add('||/afd never - Disable April Fools\' Day jokes permanently.');
return;
default:
return true;
}
},
'autojoin,cmd,crq,query':function(){
this.errorReply("This is a PS system command; do not use it.");
}
});_this9.
clientCommands=null;_this9.
currentElement=null;_this9.id=options.id;_this9.title=options.title||_this9.title||_this9.id;if(options.type)_this9.type=options.type;if(options.location)_this9.location=options.location;if(options.parentElem)_this9.parentElem=options.parentElem;if(options.parentRoomid)_this9.parentRoomid=options.parentRoomid;if(_this9.location!=='popup'&&_this9.location!=='modal-popup')_this9.parentElem=null;if(options.rightPopup)_this9.rightPopup=true;if(options.connected)_this9.connected=options.connected;if(options.connectMode!==undefined)_this9.connectMode=options.connectMode;if(options.backlog)_this9.backlog=options.backlog;_this9.noURL=options.noURL||false;_this9.args=options.args||null;return _this9;}_inheritsLoose(PSRoom,_PSStreamModel4);var _proto5=PSRoom.prototype;_proto5.getTitle=function getTitle(){var _PS$roomTypes$this$ty,_PS$roomTypes$this$ty2;return(_PS$roomTypes$this$ty=(_PS$roomTypes$this$ty2=PS.roomTypes[this.type])==null||_PS$roomTypes$this$ty2.getTitle==null?void 0:_PS$roomTypes$this$ty2.getTitle(this))!=null?_PS$roomTypes$this$ty:this.title;};_proto5.getParent=function getParent(){if(this.parentRoomid)return PS.rooms[this.parentRoomid]||null;return null;};_proto5.notify=function notify(options){var _this1=this;var desktopNotification=null;var roomIsFocused=(document.hasFocus==null?void 0:document.hasFocus())&&PS.isVisiblePanel(this);if(roomIsFocused&&!options.noAutoDismiss)return;if(!roomIsFocused){PS.playNotificationSound();try{desktopNotification=new Notification(options.title,{body:options.body});if(desktopNotification){desktopNotification.onclick=function(){window.focus();PS.focusRoom(_this1.id);};if(PS.prefs.temporarynotifications){setTimeout(function(){desktopNotification==null||desktopNotification.close();},5000);}}}catch(_unused6){}}if(options.noAutoDismiss&&!options.id){throw new Error("Must specify id for manual dismissing");}if(options.id){this.notifications=this.notifications.filter(function(notification){return notification.id!==options.id;});}this.notifications.push({title:options.title,body:options.body,id:options.id||'',noAutoDismiss:options.noAutoDismiss||false,notification:desktopNotification});PS.update();};_proto5.subtleNotify=function subtleNotify(){var _PS$prefs$logtimes,_room$lastMessage;if(PS.isVisiblePanel(this))return;var room=PS.rooms[this.id];var lastSeenTimestamp=((_PS$prefs$logtimes=PS.prefs.logtimes)==null||(_PS$prefs$logtimes=_PS$prefs$logtimes[PS.server.id])==null?void 0:_PS$prefs$logtimes[this.id])||0;var lastMessageTime=+(((_room$lastMessage=room.lastMessage)==null?void 0:_room$lastMessage[1])||0);this.isSubtleNotifying=!(lastMessageTime+room.timeOffset<=lastSeenTimestamp);PS.update();};_proto5.dismissNotificationAt=function dismissNotificationAt(i){try{var _this$notifications$i;(_this$notifications$i=this.notifications[i].notification)==null||_this$notifications$i.close();}catch(_unused7){}this.notifications.splice(i,1);};_proto5.dismissNotification=function dismissNotification(id){var index=this.notifications.findIndex(function(n){return n.id===id;});if(index!==-1){this.dismissNotificationAt(index);}PS.update();};_proto5.autoDismissNotifications=function autoDismissNotifications(){var room=PS.rooms[this.id];if(room.lastViewedTime){var lastMessageDates=PS.prefs.logtimes||{};if(!lastMessageDates[PS.server.id])lastMessageDates[PS.server.id]={};lastMessageDates[PS.server.id][room.id]=room.lastViewedTime||0;PS.prefs.set('logtimes',lastMessageDates);}for(var i=this.notifications.length-1;i>=0;i--){if(!this.notifications[i].noAutoDismiss){this.dismissNotificationAt(i);}}this.isSubtleNotifying=false;};_proto5.dismissAllNotifications=function dismissAllNotifications(){for(var i=this.notifications.length-1;i>=0;i--){this.dismissNotificationAt(i);}this.isSubtleNotifying=false;};_proto5.interruptClose=function interruptClose(explicit,elem){return false;};_proto5.canConnect=function canConnect(){if(this.connectMode!=='pending-init'&&this.connectMode!=='normal')return false;if(this.connected==='pending-login')return PS.user.named;return!this.connected;};_proto5.connect=function connect(){if(!this.canConnect())return;PS.send("/join "+this.id);this.connected='pending';};_proto5.handleReconnect=function handleReconnect(msg){};_proto5.receiveBatch=function receiveBatch(batch){for(var _i19=0;_i19<batch.length;_i19++){var args=batch[_i19];this.receiveLine(args);if(!this.handleLine(args))this.update(args);}this.update(null);};_proto5.receiveLine=function receiveLine(args){};_proto5.handleLine=function handleLine(args){switch(args[0]){case'title':{this.title=args[1];PS.update();return true;}case'notify':{var title=args[1],body=args[2],toHighlight=args[3];if(toHighlight&&!ChatRoom.getHighlight(toHighlight,this.id))return true;this.notify({title:title,body:body});return true;}case'tempnotify':{var id=args[1],_title=args[2],_body=args[3],_toHighlight=args[4];if(_toHighlight&&!ChatRoom.getHighlight(_toHighlight,this.id))return true;this.notify({title:_title,body:_body,id:id});return true;}case'tempnotifyoff':{var _id=args[1];this.dismissNotification(_id);return true;}}return false;};_proto5.add=function add(line,ifChat){if(this.type!=='chat'&&this.type!=='battle'){if(!ifChat){var _PS$rooms;PS.mainmenu.handlePM(PS.user.userid,PS.user.userid);(_PS$rooms=PS.rooms['dm-'])==null||_PS$rooms.receiveBatch([BattleTextParser.parseLine(line)]);}}else{this.receiveBatch([BattleTextParser.parseLine(line)]);}};_proto5.errorReply=function errorReply(message){var element=arguments.length>1&&arguments[1]!==undefined?arguments[1]:this.currentElement;if((element==null?void 0:element.tagName)==='BUTTON'||(element==null?void 0:element.tagName)==='SELECT'){PS.alert(message,{parentElem:element});}else{this.add("|error|"+message);}};_proto5.parseClientCommands=function parseClientCommands(commands){var parsedCommands={};for(var cmd in commands){var names=cmd.split(',').map(function(name){return name.trim();});for(var _i21=0;_i21<names.length;_i21++){var name=names[_i21];if(name.includes(' '))throw new Error("Client command names cannot contain spaces: "+name);parsedCommands[name]=commands[cmd];}}return parsedCommands;};_proto5.




handleSend=function handleSend(line){var _this$clientCommands;var element=arguments.length>1&&arguments[1]!==undefined?arguments[1]:this.currentElement;
if(!line.startsWith('/')||line.startsWith('//'))return line;
var spaceIndex=line.indexOf(' ');
var cmd=spaceIndex>=0?line.slice(1,spaceIndex):line.slice(1);
var target=spaceIndex>=0?line.slice(spaceIndex+1).trim():'';

var cmdHandler=this.globalClientCommands[cmd]||((_this$clientCommands=this.clientCommands)==null?void 0:_this$clientCommands[cmd]);
if(!cmdHandler)return line;

var previousElement=this.currentElement;
this.currentElement=element;
var cmdResult=cmdHandler.call(this,target,cmd,element);
this.currentElement=previousElement;
if(cmdResult===true)return line;
return cmdResult||null;
};_proto5.
send=function send(msg,element){
if(!msg)return;
msg=this.handleSend(msg,element);
if(!msg)return;
this.sendDirect(msg);
};_proto5.
sendDirect=function sendDirect(msg){
if(this.connectMode==='deleted'){
return this.errorReply("This room has been deleted (you can't chat in it anymore)");
}
if(this.connectMode==='not-found'){
return this.errorReply("This room doesn't exist");
}
PS.send(msg,this.id);
};_proto5.
destroy=function destroy(){
if(this.connected&&this.connected!=='pending-login'){
this.sendDirect("/noreply /leave "+this.id);
}
this.connected=false;
this.dismissAllNotifications();
};return PSRoom;}(PSStreamModel);PSRoom.nextPanelKey=1;var


PlaceholderRoom=function(_PSRoom2){

function PlaceholderRoom(options){var _this10;
_this10=_PSRoom2.call(this,options)||this;_this10.classType='placeholder';
_this10.isPlaceholder=true;
_this10.connectMode=options.connectMode;return _this10;
}_inheritsLoose(PlaceholderRoom,_PSRoom2);var _proto6=PlaceholderRoom.prototype;_proto6.
handleLine=function handleLine(args){
if(_PSRoom2.prototype.handleLine.call(this,args))return true;
(this.backlog||(this.backlog=[])).push(args);
return true;
};return PlaceholderRoom;}(PSRoom);


























var PS=new(function(_PSModel){





































































































































































































































function _class(){var _document$querySelect2,_document$getElementB;var _this11;
_this11=_PSModel.call(this)||this;_this11.down=false;_this11.ignoreNotified=false;_this11.prefs=new PSPrefs();_this11.teams=new PSTeams();_this11.user=new PSUser();_this11.server=new PSServer();_this11.connection=null;_this11.isOffline=false;_this11.startTime=Date.now();_this11.router=null;_this11.rooms={};_this11.detachedRooms={};_this11.roomTypes={};_this11.routes=Object.assign(Object.create(null),{"teambuilder":"*","news":"*mini-window","":"*","rooms":"*right","user-*":"*popup","viewuser-*":"*popup","volume":"*popup","options":"*modal-popup","*":"*right","battle-*":"*","battles":"*right","teamdropdown":"*modal-popup","formatdropdown":"*modal-popup","team-*":"*","ladder":"*","ladder-*":"*","view-*":"*","login":"*modal-popup","help-*":"*right","tourpopout":"*modal-popup","groupchat-*":"*right","users":"*popup","useroptions-*":"*popup","userlist":"*modal-popup","avatars":"*modal-popup","changepassword":"*modal-popup","register":"*modal-popup","forfeitbattle":"*modal-popup","replaceplayer":"*modal-popup","changebackground":"*modal-popup","confirmleaveroom":"*modal-popup","chatformatting":"*modal-popup","popup-*":"*modal-popup","roomtablist":"*modal-popup","battleoptions":"*modal-popup","battletimer":"*modal-popup","rules-*":"*modal-popup","resources":"*","game-*":"*","teamstorage-*":"*modal-popup","viewteam-*":"*"});_this11.leftRoomList=[];_this11.rightRoomList=[];_this11.miniRoomList=[];_this11.popups=[];_this11.pendingFocus=null;_this11.room=null;_this11.baseRoom=null;_this11.leftPanel=null;_this11.rightPanel=null;_this11.verticalTabs=false;_this11.leftPanelWidth=0;_this11.mainmenu=null;_this11.layoutViewportWidth=0;_this11.dragging=null;_this11.lastMessageTime='';_this11.arrowKeysUsed=false;_this11.newsHTML=((_document$querySelect2=document.querySelector('#room-news .readable-bg'))==null?void 0:_document$querySelect2.innerHTML)||'';_this11.newsId=((_document$getElementB=document.getElementById('room-news'))==null?void 0:_document$getElementB.getAttribute('data-newsid'))||null;_this11.libsLoaded=makeLoadTracker();

_this11.mainmenu=_this11.addRoom({
id:'',
title:"Home"
});

_this11.addRoom({
id:'rooms',
title:"Rooms",
autofocus:false
});
_this11.rightPanel=_this11.rooms['rooms'];

if(_this11.newsHTML){
_this11.addRoom({
id:'news',
title:"News",
autofocus:false
});
}


_this11.setupAutojoinRooms();


if(window.webkitNotification){var _window;
(_window=window).Notification||(_window.Notification=window.webkitNotification);
}

_this11.updateLayout();
window.addEventListener('resize',function(){

if(_this11.updateLayout())_PSModel.prototype.update.call(_this11);
});return _this11;
}_inheritsLoose(_class,_PSModel);var _proto7=_class.prototype;_proto7.getPanel=function getPanel(){var _this$baseRoom;return((_this$baseRoom=this.baseRoom)==null?void 0:_this$baseRoom.location)==='mini-window'?this.mainmenu:this.baseRoom;};_proto7.roomLayoutBreakpointPassed=function roomLayoutBreakpointPassed(room,newWidth,newHeight){var oldWidth=room.width;var oldHeight=room.height;if(oldWidth<550!==newWidth<550||oldWidth<620!==newWidth<620||oldWidth<=780!==newWidth<=780){return true;}if(room.type==='battle'){if(oldWidth<500!==newWidth<500){return true;}var oldLayoutState=this.chooseBattleLayout(oldWidth,oldHeight,this.prefs.battlelayout);var newLayoutState=this.chooseBattleLayout(newWidth,newHeight,this.prefs.battlelayout);if(oldLayoutState.layout!==newLayoutState.layout||oldLayoutState.battleHeight!==newLayoutState.battleHeight||oldLayoutState.battleWidth!==newLayoutState.battleWidth||oldLayoutState.overlayControls!==newLayoutState.overlayControls){return true;}}return false;};_proto7.chooseBattleLayout=function chooseBattleLayout(width,height,preference){var scale=Math.min(1,width/640,height/360);var uncappedBattleHeight=Math.round(360*scale);var layout=width>780?'side-by-side':height<uncappedBattleHeight+150?'scrolling':'top-and-bottom';var preferredLayout=preference==null?void 0:preference.replace(/-overlay$/,'');if(preferredLayout){layout=preferredLayout;}if(layout==='side-by-side'&&width>=500){scale=Math.min(scale,Math.max(0,width-180)/640);}else if(layout==='top-and-bottom'){scale=Math.min(scale,Math.max(0,height-180)/360);}var battleHeight=Math.round(360*scale);var battleWidth=Math.round(640*scale);var overlayControls=height<battleHeight+180;if(preferredLayout){overlayControls=!!(preference!=null&&preference.endsWith('-overlay'));}return{layout:layout,battleHeight:battleHeight,battleWidth:battleWidth,overlayControls:overlayControls};};_proto7.



















getWidthFor=function getWidthFor(room){
switch(room.type){
case'mainmenu':
return{
minWidth:340,
width:628,
maxWidth:628,
isMainMenu:true
};
case'chat':
case'rooms':
case'battles':
return{
minWidth:320,
width:570,
maxWidth:640
};
case'team':
case'teambuilder':
return{
minWidth:660,
width:660,
maxWidth:660
};
case'battle-zarel':case'battle':{
var sideBySide=!this.prefs.battlelayout||
this.prefs.battlelayout==='side-by-side'||this.prefs.battlelayout==='side-by-side-overlay';
return{
minWidth:320,
width:sideBySide?956:640,
maxWidth:sideBySide?1180:640
};
}
}
return{
minWidth:640,
width:640,
maxWidth:640
};
};_proto7.

updateLayout=function updateLayout(){var _log;
var panel=this.getPanel();




var viewportWidth=document.documentElement.clientWidth;
var viewportHeight=document.documentElement.clientHeight;
var layout=this.prefs.onepanel;
var verticalTabs=layout==='vertical'||layout==='vertical-two-panel'||
!layout&&(viewportWidth<700||viewportHeight<430);
var availableWidth=viewportWidth-(verticalTabs&&viewportWidth>700?VERTICAL_HEADER_WIDTH:0);
var roomHeight=viewportHeight-(verticalTabs?30:56);
var allowTwoPanels=layout==='vertical-two-panel'||!layout&&!verticalTabs;
var leftPanelWidth=allowTwoPanels?this.calculateLeftPanelWidth(availableWidth):0;
var needsUpdate=this.verticalTabs!==verticalTabs||this.leftPanelWidth!==leftPanelWidth;
this.verticalTabs=verticalTabs;
this.leftPanelWidth=leftPanelWidth;

if(leftPanelWidth){
var leftRoomWidth=leftPanelWidth+1;
var rightPanelWidth=availableWidth-leftPanelWidth;
needsUpdate||(needsUpdate=this.roomLayoutBreakpointPassed(this.leftPanel,leftRoomWidth,roomHeight));
needsUpdate||(needsUpdate=this.roomLayoutBreakpointPassed(this.rightPanel,rightPanelWidth,roomHeight));
this.leftPanel.width=leftRoomWidth;
this.leftPanel.height=roomHeight;
this.rightPanel.width=rightPanelWidth;
this.rightPanel.height=roomHeight;
}else{
var roomWidth=availableWidth+1;
needsUpdate||(needsUpdate=this.roomLayoutBreakpointPassed(panel,roomWidth,roomHeight));
panel.width=roomWidth;
panel.height=roomHeight;
}

this.layoutViewportWidth=viewportWidth;
(_log=panel.log)==null||_log.updateScroll();
if(this.leftPanelWidth){var _log2,_log3;
(_log2=this.leftPanel.log)==null||_log2.updateScroll();
(_log3=this.rightPanel.log)==null||_log3.updateScroll();
}
return needsUpdate;
};_proto7.
getRoom=function getRoom(elem,skipClickable){
var curElem=elem;

if((curElem==null?void 0:curElem.name)==='closeRoom'&&curElem.value){
return PS.rooms[curElem.value]||null;
}
while(curElem){var _curElem$classList,_curElem$classList2;
if(curElem.id.startsWith('room-')){
return PS.rooms[curElem.id.slice(5)]||null;
}
if(curElem.getAttribute('data-roomid')){
return PS.rooms[curElem.getAttribute('data-roomid')]||null;
}
if(skipClickable&&(
curElem.tagName==='A'||curElem.tagName==='BUTTON'||curElem.tagName==='INPUT'||
curElem.tagName==='SELECT'||curElem.tagName==='TEXTAREA'||curElem.tagName==='LABEL'||(_curElem$classList=
curElem.classList)!=null&&_curElem$classList.contains('textbox')||(_curElem$classList2=curElem.classList)!=null&&_curElem$classList2.contains('username')))
{
return null;
}
curElem=curElem.parentElement;
}
return null;
};_proto7.
dragOnto=function dragOnto(fromRoom,toLocation,toIndex){
if(!fromRoom)return;

if(fromRoom.id===''||fromRoom.id==='rooms')return;

var onHome=toLocation==='left'&&toIndex===0;

PS.moveRoom(fromRoom,toLocation,onHome,toIndex);
PS.update();
};_proto7.
update=function update(){
this.updateLayout();
_PSModel.prototype.update.call(this);
};_proto7.
updateTranslatedText=function updateTranslatedText(){
this.resetBattles();
this.update();
};_proto7.
resetBattles=function resetBattles(){for(var _i23=0,_Object$values4=
Object.values(this.rooms);_i23<_Object$values4.length;_i23++){var room=_Object$values4[_i23];
var battle=room==null?void 0:room.battle;
battle==null||battle.resetToCurrentTurn();
}
};_proto7.
receive=function receive(msg){
msg=msg.endsWith('\n')?msg.slice(0,-1):msg;
var roomid='';
if(msg.startsWith('>')){
var nlIndex=msg.indexOf('\n');
roomid=msg.slice(1,nlIndex);
msg=msg.slice(nlIndex+1);
}
var roomid2=roomid||'lobby';
var room=PS.rooms[roomid];
console.log("\u2705 "+(roomid?'['+roomid+'] ':'')+'%c'+msg,"color: #007700");
var isInit=false;
var batch=[];for(var _i25=0,_msg$split2=
msg.split('\n');_i25<_msg$split2.length;_i25++){var line=_msg$split2[_i25];
var args=BattleTextParser.parseLine(line);
switch(args[0]){
case'init':{
isInit=true;
room=PS.rooms[roomid2];
var type=args[1];
if(!room){
room=this.addRoom({
id:roomid2,
type:type,
connected:'init',
autofocus:roomid!=='staff'&&roomid!=='upperstaff',


autoclosePopups:false
});
if(room&&type==='battle'){
room.rejoining=msg.includes('\n|start\n');
}
}else{
room.type=type;
room.connected='init';
this.updateRoomTypes();
room=this.rooms[roomid2];
}
if(room){
if(room.connectMode==='normal'&&room.handleReconnect(msg)){
room.connected=true;
return;
}
room.connectMode='normal';
room.connected=true;
}
this.updateAutojoin();
this.update();
continue;
}case'deinit':{
room=PS.rooms[roomid2];
if(room){
room.connected=false;
if(room.connectMode!=='deleted')this.removeRoom(room);
this.updateAutojoin();
this.update();
}
continue;
}case'noinit':{
room=PS.rooms[roomid2];
if(!room&&roomid2.startsWith('battle-')&&args[1]==='nonexistent'){

room=this.addRoom({
id:roomid2,
type:'battle',
connectMode:'not-found'
});
room.rejoining=false;
batch.push(args);
}else if(room){
room.connected=false;
if(args[1]==='namerequired'){
room.connected='pending-login';
if(!PS.user.initializing){
batch.push(['error',args[2]]);
}
}else if(args[1]==='nonexistent'||args[1]==='joinfailed'){


if(room.connectMode==='normal'||room.connectMode==='pending-init'){
room.connectMode=room.connectMode==='normal'?'deleted':'not-found';
batch.push(args);
}
}else if(args[1]==='rename'){
room.connected=true;
room.connectMode='normal';
room.title=args[3]||room.title;
this.renameRoom(room,args[2]);
}
}
this.update();
continue;
}case'nametaken':{
PS.join('login',{args:{error:"Someone is already using the name "+args[1]+"."}});
break;
}case'chat':case'c':{
if(args[1]==='~'&&(args[2]+' ').startsWith('/warn ')){
PS.join("rules-warn",{
args:{
type:'warn',
message:args[2].slice(6).trim()||undefined
},
parentElem:null
});
continue;
}
}

}
batch.push(args);
}
if(room&&isInit)batch.push(['initdone']);
room==null||room.receiveBatch(batch);
};_proto7.
send=function send(msg,roomid){
var bracketRoomid=roomid?"["+roomid+"] ":'';
console.log("\u25B6\uFE0F "+bracketRoomid+"%c"+msg,"color: #776677");
if(!this.connection){
PS.alert(TL(["You are not connected and cannot send ","."],msg));
return;
}
this.connection.send((roomid||'')+"|"+msg);
};_proto7.
isVisible=function isVisible(room){
if(PS.isPanel(room)){
return!this.leftPanelWidth?room===this.getPanel():room===this.leftPanel||room===this.rightPanel;
}
if(room.location==='mini-window'){
return!this.leftPanelWidth?this.mainmenu===this.getPanel():this.mainmenu===this.leftPanel;
}

return true;
};_proto7.
isVisiblePanel=function isVisiblePanel(room){
if(!this.leftPanelWidth){

return room===this.getPanel()||room===this.room;
}else{

return room===this.rightPanel||room===this.leftPanel||room===this.room;
}
};_proto7.



calculateLeftPanelWidth=function calculateLeftPanelWidth(available){var rightPanel=arguments.length>1&&arguments[1]!==undefined?arguments[1]:this.rightPanel;


if(!this.leftPanel||!rightPanel){
return 0;
}




var left=this.getWidthFor(this.leftPanel);
var right=this.getWidthFor(rightPanel);

var excess=available-(left.width+right.width);
if(excess>=0){

var leftStretch=left.maxWidth-left.width;
if(!leftStretch)return left.width;
var rightStretch=right.maxWidth-right.width;
if(leftStretch+rightStretch>=excess)return left.maxWidth;

return left.width+Math.floor(excess*leftStretch/(leftStretch+rightStretch));
}

if(left.isMainMenu){
if(available>=left.minWidth+right.width){
return left.minWidth;
}
return 0;
}

if(available>=left.width+right.minWidth){
return left.width;
}
return 0;
};_proto7.
createRoom=function createRoom(options){var _this12=this,_options$noURL;
if((options.id==='battle-zarel'||options.id==='battle-zarel-chess')&&!this.roomTypes['battle-zarel']){
options.type='battle-zarel';
if(this.roomTypes.battle){
this.loadZarelBattle();
}else{

document.addEventListener('DOMContentLoaded',function(){return _this12.loadZarelBattle();},{once:true});
}
}
options.location||(options.location=this.getRouteLocation(options.id));
options.location=this.normalizeRoomLocation(options.location);
options.type||(options.type=this.getRoute(options.id)||'');
var RoomType=this.roomTypes[options.type];
(_options$noURL=options.noURL)!=null?_options$noURL:options.noURL=RoomType==null?void 0:RoomType.noURL;
if(RoomType!=null&&RoomType.title)options.title=RoomType.title;
var Model=RoomType?RoomType.Model||PSRoom:PlaceholderRoom;
var room=new Model(options);
room.location=this.normalizeRoomLocation(room.location);
return room;
};_proto7.
loadZarelBattle=function loadZarelBattle(){var _this13=this;
if(document.getElementById('panel-battle-zarel'))return;
var script=document.createElement('script');
script.id='panel-battle-zarel';
script.src=Config.testclient?'js/panel-battle-zarel.js':'/js/panel-battle-zarel.js';
script.onerror=function(){
script.remove();
var pending=Object.values(_this13.rooms).filter(function(room){return(room==null?void 0:room.isPlaceholder)&&room.type==='battle-zarel';});for(var _i27=0;_i27<
pending.length;_i27++){var room=pending[_i27];_this13.leave(room.id);}
if(pending.length)_this13.alert("Couldn't load the battle with Zarel. Try joining again.");
};
document.head.appendChild(script);
};_proto7.


normalizeRoomLocation=function normalizeRoomLocation(location){
if(!location)return location;
switch(location){
case'left':case'right':case'popup':case'mini-window':case'modal-popup':
return location;
default:
return'modal-popup';
}
};_proto7.
getRouteInfo=function getRouteInfo(roomid){
if(this.routes[roomid])return this.routes[roomid];
var hyphenIndex=roomid.indexOf('-');
if(hyphenIndex<0)return this.routes['*']||null;
roomid=roomid.slice(0,hyphenIndex)+'-*';
if(this.routes[roomid])return this.routes[roomid];
return null;
};_proto7.
getRouteLocation=function getRouteLocation(roomid){

if(roomid.startsWith('dm-')){
if(document.documentElement.clientWidth<=818){
return'left';
}
return'mini-window';
}
var routeInfo=this.getRouteInfo(roomid);
if(!routeInfo)return'left';
if(routeInfo.startsWith('*')){
return this.normalizeRoomLocation(routeInfo.slice(1));
}
return this.normalizeRoomLocation(PS.roomTypes[routeInfo].location)||'left';
};_proto7.
getRoute=function getRoute(roomid){
var routeInfo=this.getRouteInfo(roomid);
return routeInfo!=null&&routeInfo.startsWith('*')?null:routeInfo||null;
};_proto7.
addRoomType=function addRoomType(){for(var _len4=arguments.length,types=new Array(_len4),_key5=0;_key5<_len4;_key5++){types[_key5]=arguments[_key5];}for(var _i29=0;_i29<
types.length;_i29++){var RoomType=types[_i29];
this.roomTypes[RoomType.id]=RoomType;for(var _i31=0,_RoomType$routes2=
RoomType.routes;_i31<_RoomType$routes2.length;_i31++){var route=_RoomType$routes2[_i31];
this.routes[route]=RoomType.id;
}
}
this.updateRoomTypes();
};_proto7.
updateRoomTypes=function updateRoomTypes(){
var updated=false;
for(var _roomid4 in this.rooms){var _this$pendingFocus;
var room=this.rooms[_roomid4];
var typeIsGuessed=room.type===this.routes['*']&&!_roomid4.includes('-');
if(!room.isPlaceholder&&!typeIsGuessed)continue;

var type=!typeIsGuessed&&room.type||this.getRoute(_roomid4)||room.type||'';
if(!room.isPlaceholder&&type===room.type)continue;

var RoomType=type&&this.roomTypes[type];
if(!RoomType)continue;

var options=room;
if(RoomType.title)options.title=RoomType.title;
options.type=type;

if(options.connectMode==='pending-init')options.connectMode=undefined;
var Model=RoomType.Model||PSRoom;
var newRoom=new Model(options);
this.rooms[_roomid4]=newRoom;
if(this.leftPanel===room)this.leftPanel=newRoom;
if(this.rightPanel===room)this.rightPanel=newRoom;
if(this.baseRoom===room)this.baseRoom=newRoom;
if(_roomid4==='')this.mainmenu=newRoom;
if(((_this$pendingFocus=this.pendingFocus)==null?void 0:_this$pendingFocus.room)===room)this.pendingFocus.room=newRoom;
if(this.room===room){
this.room=newRoom;
this.queueFocus(newRoom,{preventScroll:true});
}

newRoom.backlog=null;
newRoom.receiveBatch(room.backlog||[]);
updated=true;
}
if(updated)this.update();
};_proto7.
queueFocus=function queueFocus(room){var options=arguments.length>1&&arguments[1]!==undefined?arguments[1]:{};
this.pendingFocus={room:room,options:options};
};_proto7.
focusRoom=function focusRoom(roomid){
var room=this.rooms[roomid];
if(!room)return false;
if(room.location==='mini-window')room.minimized=false;
if(this.room===room){
this.queueFocus(room);
this.update();
return true;
}
this.closePopupsAbove(room,true);
if(PS.isPanel(room)){
if(room.location==='right'){
this.rightPanel=room;
}else{
this.leftPanel=room;
}
this.baseRoom=this.room=room;
}else{
if(room.location==='mini-window'){
this.leftPanel=PS.mainmenu;
this.baseRoom=room;
}
this.room=room;
}
this.room.autoDismissNotifications();
this.queueFocus(room);
this.update();
return true;
};_proto7.
horizontalNav=function horizontalNav(){var room=arguments.length>0&&arguments[0]!==undefined?arguments[0]:this.room;
if(this.verticalTabs){
return{rooms:[],index:-1};
}
var rooms=this.leftRoomList.concat(this.rightRoomList);
var miniRoom=this.miniRoomList[0]!=='news'?this.miniRoomList[0]:null;
if(miniRoom)rooms.splice(1,0,miniRoom);
var roomid=room.location==='mini-window'?miniRoom||'':room.id;

var index=rooms.indexOf(roomid);

return{rooms:rooms,index:index};
};_proto7.
verticalNav=function verticalNav(){var room=arguments.length>0&&arguments[0]!==undefined?arguments[0]:this.room;
if(this.verticalTabs){
return this.fullNav(room);
}
if(room.location!=='mini-window'){
return{rooms:[],index:-1};
}
var rooms=this.miniRoomList;
var index=rooms.indexOf(room.id);

return{rooms:rooms,index:index};
};_proto7.
fullNav=function fullNav(){var room=arguments.length>0&&arguments[0]!==undefined?arguments[0]:this.room;
var rooms=[''].concat(this.miniRoomList.slice(),this.leftRoomList.slice(1).slice(),this.rightRoomList);
var index=rooms.indexOf(room.id);
return{rooms:rooms,index:index};
};_proto7.
focusLeftRoom=function focusLeftRoom(){
var _this$horizontalNav=this.horizontalNav(),rooms=_this$horizontalNav.rooms,index=_this$horizontalNav.index;
if(index===-1)return;

if(index===0){
return this.focusRoom(rooms[rooms.length-1]);
}
return this.focusRoom(rooms[index-1]);
};_proto7.
focusRightRoom=function focusRightRoom(){
var _this$horizontalNav2=this.horizontalNav(),rooms=_this$horizontalNav2.rooms,index=_this$horizontalNav2.index;
if(index===-1)return;

if(index===rooms.length-1){
return this.focusRoom(rooms[0]);
}
return this.focusRoom(rooms[index+1]);
};_proto7.
focusUpRoom=function focusUpRoom(){
var _this$verticalNav=this.verticalNav(),rooms=_this$verticalNav.rooms,index=_this$verticalNav.index;
if(index===-1)return;

if(index===0){
return this.focusRoom(rooms[rooms.length-1]);
}
return this.focusRoom(rooms[index-1]);
};_proto7.
focusDownRoom=function focusDownRoom(){
var _this$verticalNav2=this.verticalNav(),rooms=_this$verticalNav2.rooms,index=_this$verticalNav2.index;
if(index===-1)return;

if(index===rooms.length-1){
return this.focusRoom(rooms[0]);
}
return this.focusRoom(rooms[index+1]);
};_proto7.
focusUnreadRoom=function focusUnreadRoom(direction){
var _this$fullNav=this.fullNav(),rooms=_this$fullNav.rooms,index=_this$fullNav.index;
if(index===-1)return;

var unreadRooms=rooms.filter(function(room,i){var _PS$rooms$room,_PS$rooms$room2;return(
(((_PS$rooms$room=PS.rooms[room])==null?void 0:_PS$rooms$room.isSubtleNotifying)||((_PS$rooms$room2=PS.rooms[room])==null?void 0:_PS$rooms$room2.notifications.length))&&(
direction==='left'?i<index:i>index));}
);

if(!unreadRooms.length)return;

var target=direction==='left'?unreadRooms[unreadRooms.length-1]:unreadRooms[0];

return this.focusRoom(target);
};_proto7.
alert=function alert(message){var opts=arguments.length>1&&arguments[1]!==undefined?arguments[1]:{};
this.join("popup-"+this.popups.length,{
args:Object.assign({message:message},opts,{parentElem:null}),
parentElem:opts.parentElem
});
};_proto7.
confirm=function confirm(message)


{var _opts$cancelButton,_this14=this;var opts=arguments.length>1&&arguments[1]!==undefined?arguments[1]:{};
(_opts$cancelButton=opts.cancelButton)!=null?_opts$cancelButton:opts.cancelButton=TL(["[Cancel]"]);
return new Promise(function(resolve){
_this14.join("popup-"+_this14.popups.length,{
args:Object.assign({message:message,okValue:true,cancelValue:false,callback:resolve},opts,{parentElem:null}),
parentElem:opts.parentElem
});
});
};_proto7.
prompt=function prompt(message)


{var _opts$cancelButton2,_this15=this;var opts=arguments.length>1&&arguments[1]!==undefined?arguments[1]:{};
(_opts$cancelButton2=opts.cancelButton)!=null?_opts$cancelButton2:opts.cancelButton=TL(["[Cancel]"]);
return new Promise(function(resolve){
_this15.join("popup-"+_this15.popups.length,{
args:Object.assign({
message:message,value:opts.defaultValue||'',
okValue:true,cancelValue:null,callback:resolve},opts,{parentElem:null}),

parentElem:opts.parentElem
});
});
};_proto7.
isIgnored=function isIgnored(name,room){var _this$prefs$ignore;
if(!((_this$prefs$ignore=this.prefs.ignore)!=null&&_this$prefs$ignore[toID(name)]))return false;

if(!" +^\u2605\u2606".includes(name.charAt(0)))return false;
if(!room||room.pmTarget)return true;

var roomGroup=this.server.getGroup(room.users[this.user.userid]);
return roomGroup.order>this.server.getGroup('%').order;
};_proto7.
showIgnoreNotice=function showIgnoreNotice(name){var room=arguments.length>1&&arguments[1]!==undefined?arguments[1]:this.getPanel();
if(this.ignoreNotified)return;
this.ignoreNotified=true;

room.add("||A message from "+name+" was ignored. (to unignore use /unignore)");
};_proto7.
getPMRoom=function getPMRoom(userid){
var myUserid=PS.user.userid;
var roomid="dm-"+[userid,myUserid].sort().join('-');
if(this.rooms[roomid])return this.rooms[roomid];
this.join(roomid);
return this.rooms[roomid];
};_proto7.








addRoom=function addRoom(options){var _options$autofocus,_options$autoclosePop,_options$parentRoomid,_this$getRoom;
(_options$autofocus=options.autofocus)!=null?_options$autofocus:options.autofocus=true;
(_options$autoclosePop=options.autoclosePopups)!=null?_options$autoclosePop:options.autoclosePopups=options.autofocus;

if(options.id.startsWith('challenge-')){
this.requestNotifications();
options.id="dm-"+options.id.slice(10);
options.args=Object.assign({challengeMenuOpen:true},options.args);
}
if(options.id.startsWith('dm-')){
this.requestNotifications();
if(options.id.length>=5&&options.id.endsWith('--')){
options.id=options.id.slice(0,-2);
options.args={initialSlash:true};
}
}
if(options.id.startsWith('battle-')&&PS.prefs.rightpanelbattles)options.location='right';
if(options.id.startsWith('help-')){
options.location='right';
options.type='chat';
}
(_options$parentRoomid=options.parentRoomid)!=null?_options$parentRoomid:options.parentRoomid=(_this$getRoom=this.getRoom(options.parentElem))==null?void 0:_this$getRoom.id;
var parentRoom=options.parentRoomid?this.rooms[options.parentRoomid]:null;
var preexistingRoom=this.rooms[options.id];
if(preexistingRoom&&this.isPopup(preexistingRoom)){
var sameOpener=preexistingRoom.parentElem===options.parentElem;
this.closePopupsAbove(parentRoom,true);
if(sameOpener)return;
preexistingRoom=this.rooms[options.id];
}
if(preexistingRoom){var _options$args;
if((_options$args=options.args)!=null&&_options$args.format){
preexistingRoom.args=options.args;
if(preexistingRoom.challengeMenuOpen){
options.args.format="!!"+options.args.format;
}
}
if(options.autofocus){var _options$args2;
if((_options$args2=options.args)!=null&&_options$args2.challengeMenuOpen){
preexistingRoom.openChallenge();
}
this.focusRoom(preexistingRoom.id);
}
return preexistingRoom;
}
if(options.autoclosePopups){var _options$parentElem;
var parentPopup=parentRoom;
if(((_options$parentElem=options.parentElem)==null?void 0:_options$parentElem.name)==='closeRoom'){





parentPopup=PS.rooms['roomtablist']||parentPopup;
}
this.closePopupsAbove(parentPopup,true);
}
var detachedRoom=this.detachedRooms[options.id];
if(detachedRoom){
delete this.detachedRooms[options.id];
this.rooms[detachedRoom.id]=detachedRoom;
detachedRoom.args=Object.assign({},detachedRoom.args,options.args);
if(detachedRoom.id.startsWith('dm-')){var _options$args3,_options$args4;
var detachedDM=detachedRoom;
if((_options$args3=options.args)!=null&&_options$args3.pmTarget)detachedDM.updateTarget(options.args.pmTarget);
if((_options$args4=options.args)!=null&&_options$args4.challengeMenuOpen)detachedDM.openChallenge();
}
if(options.autofocus)detachedRoom.minimized=false;

var _location=options.location||this.getRouteLocation(detachedRoom.id);
detachedRoom.location=null;
this.moveRoom(detachedRoom,_location,!options.autofocus);
if(options.backlog)detachedRoom.receiveBatch(options.backlog);
return detachedRoom;
}
var room=this.createRoom(options);
this.rooms[room.id]=room;
if(options.autofocus&&this.isPopup(room)&&parentRoom&&!this.isPopup(parentRoom)){
this.baseRoom=parentRoom;
}
var location=room.location;
room.location=null;
this.moveRoom(room,location,!options.autofocus);
if(options.backlog){
room.backlog=null;
room.receiveBatch(options.backlog);
}
return room;
};_proto7.
hideRightRoom=function hideRightRoom(){
if(PS.rightPanel){
if(PS.baseRoom===PS.rightPanel)PS.baseRoom=PS.leftPanel;
if(PS.room===PS.rightPanel)PS.room=PS.leftPanel;
PS.rightPanel=null;
PS.update();
PS.focusRoom(PS.leftPanel.id);
}
};_proto7.
renameRoom=function renameRoom(room,id){

if(this.rooms[id])this.removeRoom(this.rooms[id]);

var oldid=room.id;
room.id=id;
this.rooms[id]=room;
delete this.rooms[oldid];

var popupIndex=this.popups.indexOf(oldid);
if(popupIndex>=0)this.popups[popupIndex]=id;
var leftRoomIndex=this.leftRoomList.indexOf(oldid);
if(leftRoomIndex>=0)this.leftRoomList[leftRoomIndex]=id;
var rightRoomIndex=this.rightRoomList.indexOf(oldid);
if(rightRoomIndex>=0)this.rightRoomList[rightRoomIndex]=id;
var miniRoomIndex=this.miniRoomList.indexOf(oldid);
if(miniRoomIndex>=0)this.miniRoomList[miniRoomIndex]=id;

this.update();
};_proto7.
isPopup=function isPopup(room){
if(!room)return false;
return room.location==='popup'||room.location==='modal-popup';
};_proto7.

isPanel=function isPanel(room){
if(!room)return false;
return room.location==='left'||room.location==='right';
};_proto7.
moveRoom=function moveRoom(room,location,background,index){
location=this.normalizeRoomLocation(location);
if(room.location===location&&index===undefined){
if(background===true){
if(room===this.leftPanel){
this.leftPanel=this.mainmenu;
this.baseRoom=this.mainmenu;
}else if(room===this.rightPanel){
this.rightPanel=this.rooms['rooms']||null;
this.baseRoom=this.rightPanel||this.leftPanel;
}
}else if(background===false){
this.focusRoom(room.id);
}
return;
}
if(this.isPopup(room)&&(location==='popup'||location==='modal-popup')){
room.location=location;
return;
}

background!=null?background:background=!this.isVisible(room);

if(room.location==='mini-window'){
var miniRoomIndex=this.miniRoomList.indexOf(room.id);
if(miniRoomIndex>=0){
this.miniRoomList.splice(miniRoomIndex,1);
}
if(this.baseRoom===room)this.baseRoom=this.mainmenu;
if(this.room===room)this.room=this.baseRoom;
}else if(room.location==='popup'||room.location==='modal-popup'){
var popupIndex=this.popups.indexOf(room.id);
if(popupIndex>=0){
this.popups.splice(popupIndex,1);
}
if(this.room===room)this.room=this.baseRoom;
}else if(room.location==='left'){
var leftRoomIndex=this.leftRoomList.indexOf(room.id);
if(leftRoomIndex>=0){
this.leftRoomList.splice(leftRoomIndex,1);
}
if(this.room===room)this.room=this.mainmenu;
if(this.baseRoom===room)this.baseRoom=this.mainmenu;
if(this.leftPanel===room)this.leftPanel=this.mainmenu;
}else if(room.location==='right'){
var rightRoomIndex=this.rightRoomList.indexOf(room.id);
if(rightRoomIndex>=0){
this.rightRoomList.splice(rightRoomIndex,1);
}
if(this.room===room)this.room=this.rooms['rooms']||this.leftPanel;
if(this.baseRoom===room)this.baseRoom=this.rooms['rooms']||this.leftPanel;
if(this.rightPanel===room)this.rightPanel=this.rooms['rooms']||null;
}

room.location=location;
switch(location){
case'left':
this.leftRoomList.splice(Math.max(index!=null?index:Infinity,1),0,room.id);
break;
case'right':
this.rightRoomList.splice(Math.min(index!=null?index:-1,this.rightRoomList.length-1),0,room.id);
break;
case'mini-window':
this.miniRoomList.splice(index!=null?index:0,0,room.id);
break;
case'popup':
case'modal-popup':

this.popups.push(room.id);
this.room=room;
break;
default:
throw new Error("Invalid room location: "+location);
}
if(!background){
if(location==='left')this.leftPanel=this.baseRoom=room;
if(location==='right')this.rightPanel=this.baseRoom=room;
if(location==='mini-window'){
this.leftPanel=this.mainmenu;
this.baseRoom=room;
}
this.room=room;
this.queueFocus(room);
}
};_proto7.
detachRoom=function detachRoom(room){var _this$pendingFocus2;
var wasFocused=this.room===room;
if(((_this$pendingFocus2=this.pendingFocus)==null?void 0:_this$pendingFocus2.room)===room)this.pendingFocus=null;
delete PS.rooms[room.id];

var leftRoomIndex=PS.leftRoomList.indexOf(room.id);
if(leftRoomIndex>=0){
PS.leftRoomList.splice(leftRoomIndex,1);
}
if(PS.leftPanel===room){
PS.leftPanel=this.mainmenu;
if(PS.baseRoom===room)PS.baseRoom=this.mainmenu;
if(PS.room===room)PS.room=this.mainmenu;
}

var rightRoomIndex=PS.rightRoomList.indexOf(room.id);
if(rightRoomIndex>=0){
PS.rightRoomList.splice(rightRoomIndex,1);
}
if(PS.rightPanel===room){
var newRightRoomid=PS.rightRoomList[rightRoomIndex]||PS.rightRoomList[rightRoomIndex-1];
PS.rightPanel=newRightRoomid?PS.rooms[newRightRoomid]:null;
if(PS.baseRoom===room)PS.baseRoom=PS.rightPanel||PS.leftPanel;
if(PS.room===room)PS.room=PS.baseRoom;
}

if(room.location==='mini-window'){
var miniRoomIndex=PS.miniRoomList.indexOf(room.id);
if(miniRoomIndex>=0){
PS.miniRoomList.splice(miniRoomIndex,1);
}
if(PS.baseRoom===room){
PS.baseRoom=PS.rooms[PS.miniRoomList[miniRoomIndex]]||PS.rooms[PS.miniRoomList[miniRoomIndex-1]]||PS.mainmenu;
}
if(PS.room===room)PS.room=PS.baseRoom;
}

if(this.popups.length&&room.id===this.popups[this.popups.length-1]){
this.popups.pop();
if(wasFocused){


if(this.popups.length){

PS.room=PS.rooms[this.popups[this.popups.length-1]];
}else{
PS.room=PS.baseRoom;
}
}
}

if(wasFocused){
this.queueFocus(this.room,{preventScroll:true});
}
};_proto7.
removeRoom=function removeRoom(room){
this.detachRoom(room);
room.destroy();
};_proto7.

closePopup=function closePopup(skipUpdate){
if(!this.popups.length)return;
this.leave(this.popups[this.popups.length-1]);
if(!skipUpdate)this.update();
};_proto7.
closeAllPopups=function closeAllPopups(skipUpdate){
this.closePopupsAbove(null,skipUpdate);
};_proto7.
closePopupsAbove=function closePopupsAbove(room,skipUpdate){
if(!this.popups.length)return;



for(var i=this.popups.length-1;i>=0;i--){
if(this.popups[i]===(room==null?void 0:room.id))break;
this.removeRoom(PS.rooms[this.popups[i]]);
}
if(!skipUpdate)this.update();
};_proto7.

join=function join(roomid,options){
if(roomid==='login'&&PS.user.usesTestclientPopup&&!(options!=null&&options.args)){
PS.user.openLoginPopup();
return;
}

if(PS.rooms[roomid]&&!PS.isPopup(PS.rooms[roomid])){
this.focusRoom(roomid);
return;
}
this.addRoom(Object.assign({id:roomid},options));
this.update();
};_proto7.
leave=function leave(roomid){
if(!roomid||roomid==='rooms')return;
var room=PS.rooms[roomid];
if(room){
if(room.id.startsWith('dm-')){
room.dismissAllNotifications();
this.detachedRooms[room.id]=room;
this.detachRoom(room);
}else{
this.removeRoom(room);
}
if(room.type==='chat')this.updateAutojoin();
this.update();
}
};_proto7.
clearDMs=function clearDMs(){
var cleared=false;
for(var _roomid5 in this.rooms){
if(!_roomid5.startsWith('dm-'))continue;
this.removeRoom(this.rooms[_roomid5]);
cleared=true;
}
for(var _roomid6 in this.detachedRooms){
if(!_roomid6.startsWith('dm-'))continue;
this.detachedRooms[_roomid6].destroy();
delete this.detachedRooms[_roomid6];
cleared=true;
}
if(cleared)this.update();
return cleared;
};_proto7.






setupAutojoinRooms=function setupAutojoinRooms(){
var autojoin=this.prefs.autojoin;
if(!autojoin)return'';
if(typeof autojoin==='string')autojoin={showdown:autojoin};
var rooms=autojoin[this.server.id]||'';for(var _i33=0,_rooms$split2=
rooms.split(',');_i33<_rooms$split2.length;_i33++){var title=_rooms$split2[_i33];
if(!title)continue;
var id=/[^a-z0-9-]/.test(title)?toID(title):title;
var room=this.rooms[id];
if(room){
if(room.canConnect())room.connected='pending';
}else{
this.addRoom({id:id,title:title,connected:'pending',connectMode:'pending-init',autofocus:false});
}
}
return rooms;
};_proto7.
updateAutojoin=function updateAutojoin(){
if(!PS.server.registered)return;
var autojoins=[];
var autojoinCount=0;
var rooms=[].concat(this.miniRoomList.slice(),this.leftRoomList.slice(),this.rightRoomList);for(var _i35=0;_i35<
rooms.length;_i35++){var _roomid7=rooms[_i35];
var room=PS.rooms[_roomid7];
if(!room)return;
if(room.type!=='chat'||room.pmTarget)continue;
autojoins.push(room.id.includes('-')?room.id:room.title||room.id);
if(room.id==='staff'||room.id==='upperstaff'||PS.server.id!=='showdown'&&room.id==='lobby')continue;
autojoinCount++;
if(autojoinCount>=15)break;
}

var thisAutojoin=autojoins.join(',')||null;
var autojoin=this.prefs.autojoin||null;
if(this.server.id==='showdown'&&typeof autojoin!=='object'){

if(autojoin===thisAutojoin)return;

this.prefs.set('autojoin',thisAutojoin||null);
}else{

autojoin=typeof autojoin==='string'?{showdown:autojoin}:autojoin||{};
if(autojoin[this.server.id]===thisAutojoin)return;

autojoin[this.server.id]=thisAutojoin||'';
this.prefs.set('autojoin',autojoin);
}
};_proto7.
requestNotifications=function requestNotifications(){
try{var _window$webkitNotific;
if((_window$webkitNotific=window.webkitNotifications)!=null&&_window$webkitNotific.requestPermission){





window.webkitNotifications.requestPermission();
}else if(window.Notification){
Notification.requestPermission==null||Notification.requestPermission(function(permission){});
}
}catch(_unused8){}
};_proto7.
playNotificationSound=function playNotificationSound(){
if(window.BattleSound&&!this.prefs.mute){
window.BattleSound.playSound('audio/notification.wav',this.prefs.notifvolume);
}
};return _class;}(PSModel))(
);
//# sourceMappingURL=client-main.js.map