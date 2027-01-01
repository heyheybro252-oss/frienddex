"use strict";function _callSpread(a,e,l){return a.apply(e,l);}function _inheritsLoose(t,o){t.prototype=Object.create(o.prototype),t.prototype.constructor=t,_setPrototypeOf(t,o);}function _setPrototypeOf(t,e){return _setPrototypeOf=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t;},_setPrototypeOf(t,e);}/**
 * Rock-Paper-Scissors and Chess battles against Fake Zarel.
 *
 * @license AGPLv3
 */







var zarelBattleMoves={
Rock:{
beats:'Scissors',verb:'crushes',type:'Silicate',color:'Rock',
handColor:'#8c7968',animation:'Rock Throw'
},
Paper:{
beats:'Rock',verb:'covers',type:'Organic',color:'Grass',
handColor:'#788665',animation:'Razor Leaf'
},
Scissors:{
beats:'Paper',verb:'cuts',type:'Metallic',color:'Steel',
handColor:'#858b98',animation:'X-Scissor'
}
};

var chessMoves=["Queen's Gambit","Sicilian Defense","En Passant","Bongcloud Attack"];

var chessBlackoutMessage='You blacked out...';




var rpsDialogue={
hello:{
message:[
"Pokémon Showdown's mascot is Meloetta!",
"The Aria forme is about using its voice, and represents our chatrooms.",
"The Pirouette forme is Fighting-type, and represents KICKING YOUR ASS!"],

replies:[
{message:"This is a game of chance.",next:'chance'}]

},
chance:{
message:[
"Funny story, actually.",
"Rock Paper Scissors is actually a real game with strategic depth. They have tournaments!",
"Sure, if you play randomly, you'll have average results.",
"But average results won't win a tournament. So tournament players don't play randomly.",
"And tournament winners tend to be people who are actually really good at taking advantage of that.",
"Isn't that cool?"],

replies:[
{message:"...You're playing randomly, though.",next:'randomly'}]

},
randomly:{
message:[
"Oh, yeah. You're right. THIS is a game of chance.",
"And I'm using the same RNG that makes your Stone Edges miss!"],

replies:[]
}
};

var chessDialogue=


{
hello:{
message:[
"Ah, yes, the game of kings."],

replies:[
{message:"I'm pretty sure this isn't how you play chess.",next:'how'}]

},
how:{
message:[
"Feeling scared? You should be, I just rolled a natural 20.",
"Go fish."],

replies:[]
},
queensgambit:{
message:[
"You know, meta is to decline the Queen's Gambit.",
"But where's the fun in playing meta?"],

replies:[]
},
siciliandefense:{
message:[
"You fell victim to one of the classic blunders..."],

replies:[
{message:"Inconceivable!",next:'blunder'}]

},
blunder:{
message:[],
replies:[]
},
enpassant:{
message:[
"???"],

replies:[
{message:"Google En Passant.",next:'holyhell'}]

},
holyhell:{
message:[
"Holy hell."],

replies:[]
},
bongcloudattack:{
message:[
"Oh hey, I know someone who's an expert in Bongcloud play."],

replies:[]
},
magnus:{
message:[
"Hold on, a friend just stopped by.",
"Magnus! Nice to see you! Yeah, we're just playing a friendly chess game.",
"You know, it'd be funny if you suggested a follow-up move here..."],

replies:[
{message:"?!?!?!! What just happened here?",next:'what'}]

},
what:{
message:[
"Honestly, I don't know either."],

replies:[]
}
};var

ZarelBattleRoom=function(_BattleRoom){








function ZarelBattleRoom(options){var _this;
_this=_BattleRoom.call(this,Object.assign({},options,{connectMode:null}))||this;_this.moves=Object.keys(zarelBattleMoves);_this.isChess=_this.id==='battle-zarel-chess';_this.dialogueTree=_this.isChess?chessDialogue:rpsDialogue;_this.dialogue=_this.dialogueTree.hello;_this.result='';_this.hands=null;_this.chessMovesPlayed=[];
if(_this.isChess)_this.title='[Chess] Battle with Zarel';return _this;
}_inheritsLoose(ZarelBattleRoom,_BattleRoom);var _proto=ZarelBattleRoom.prototype;_proto.
startMatch=function startMatch(){
var switches;
if(this.isChess){
switches=[
'|switch|p1a: Pawn|Pawniard|100/100','|switch|p1b: Pawn|Pawniard|100/100',
'|switch|p2a: Pawn|Pawniard, shiny|100/100','|switch|p2b: Pawn|Pawniard, shiny|100/100'];

}else{
var playerHasAria=Math.random()<0.5;
switches=["|switch|p1a: Meloetta|"+(
playerHasAria?'Meloetta':'Meloetta-Pirouette')+"|100/100","|switch|p2a: Meloetta|"+(
playerHasAria?'Meloetta-Pirouette':'Meloetta')+"|100/100"];

}
this.result='';
this.hands=null;
this.chessMovesPlayed=[];
this.dialogue=this.dialogueTree.hello;
this.battle.isReplay=false;
this.battle.setQueue([
'|gen|9',this.isChess?'|gametype|doubles':'|gametype|singles',
this.isChess?'|tier|Chess':'|tier|Rock Paper Scissors',"|player|p1|"+(
PS.user.name||'You')+"|"+PS.user.avatar,'|player|p2|Zarel|scientist-gen4dp',"|teamsize|p1|"+(
this.isChess?2:1),"|teamsize|p2|"+(this.isChess?2:1),'|start'].concat(switches.slice(),[
'|turn|1'],
this.dialogue.message.map(function(message){return"|c|~Zarel|"+message;}))
);
this.battle.seekTurn(Infinity);
this.update(null);
};_proto.
chooseReply=function chooseReply(reply){
if(!this.dialogue.replies.includes(reply))return;
this.dialogue=this.dialogueTree[reply.next];
this.receiveBatch([
['c',PS.user.named?PS.user.name:' You',reply.message]].concat(
this.dialogue.message.map(function(message){return['c','~Zarel',message];}))
);
};_proto.
queueDialogue=function queueDialogue(id){
this.dialogue=this.dialogueTree[id];for(var _i2=0,_this$dialogue$messag2=

this.dialogue.message;_i2<_this$dialogue$messag2.length;_i2++){var message=_this$dialogue$messag2[_i2];this.battle.add("|c|~Zarel|"+message);}
};_proto.
isZarelTurn=function isZarelTurn(){
return this.chessMovesPlayed.length===this.battle.turn||this.chessMovesPlayed.length===2;
};_proto.
canChooseChessMove=function canChooseChessMove(move){
var battle=this.battle;
if(!battle.atQueueEnd||battle.ended||this.isZarelTurn())return false;
if(move==='En Passant'&&battle.turn===1)return false;
return!this.chessMovesPlayed.includes(move);
};_proto.
gambitCapture=function gambitCapture(pawn){
return[
['-anim','p2b: Pawn','Tackle',pawn],
['-damage',pawn,'0 fnt'],['faint',pawn]];

};_proto.
chooseChessMove=function chooseChessMove(move){
if(!this.canChooseChessMove(move))return;
var _this$battle=this.battle,p1=_this$battle.p1,p2=_this$battle.p2,turn=_this$battle.turn;
var pawn=p1.active.find(function(piece){return(piece==null?void 0:piece.name)==='Pawn';}).getIdent();
this.chessMovesPlayed.push(move);
var round=[['message',"You used **"+move+"**."]];
if(move==="Queen's Gambit"){
round.push(['-anim',pawn,'Attract','p2b: Pawn']);
if(turn===2)_callSpread(round.push,round,this.gambitCapture(pawn));
}else if(move==='En Passant'){
round.push(
['-anim',pawn,'Tackle',p2.active[0].getIdent()],
['-damage','p2b: Pawn','0 fnt'],['faint','p2b: Pawn']
);
}else{
var king=move==='Bongcloud Attack';
var species=king?'Kingambit':'Pawniard';
var replacement=king?pawn.replace('Pawn','King'):pawn;
if(!p1.pokemon.some(function(p){return!p.fainted&&!p.isActive()&&p.speciesForme===species;})){
round.push(['teamsize','p1',String(p1.totalPokemon+1)]);
}
round.push(['switch',replacement,species,'100/100']);
}
this.receiveBatch(round);
this.queueDialogue(toID(move));
};_proto.
openingResponse=function openingResponse(){
switch(this.chessMovesPlayed[0]){
case"Queen's Gambit":
return[
['message',"Zarel used **Queen's Gambit Accepted**."]].concat(
this.gambitCapture('p1a: Pawn'));

case'Sicilian Defense':
return[
['message','Zarel used **Sicilian Defense: Dragon Variation**.'],
['teamsize','p2','3'],['switch','p2a: Bishop','Rayquaza, shiny','100/100']];

case'Bongcloud Attack':
return[
['message','Zarel used **Double Bongcloud**.'],
['teamsize','p2','3'],['switch','p2a: King','Kingambit, shiny','100/100']];

}
return[];
};_proto.
startZarelTurn=function startZarelTurn(){
var battle=this.battle;
if(!battle.atQueueEnd||battle.ended||!this.isZarelTurn())return;
if(battle.turn===1){
this.receiveBatch([].concat(this.openingResponse(),[['turn','2']]));
return;
}
this.queueDialogue('magnus');
this.receiveBatch([
['message','Zarel asked Magnus Carlsen for help!','[major]'],
['message',chessBlackoutMessage],
['callback','blackout']].concat(
battle.p1.pokemon.filter(function(p){return p.isActive();}).map(function(p){return['faint',p.getIdent(),'[silent]'];}),[
['turn','42'],
['message','You regained consciousness!'],
['win','Zarel']])
);
};_proto.
setFinalBoard=function setFinalBoard(){
var _this$battle2=this.battle,p1=_this$battle2.p1,p2=_this$battle2.p2;
var king=p1.pokemon.find(function(pokemon){return pokemon.speciesForme==='Kingambit';});
if(!king){
p1.totalPokemon++;
king=p1.addPokemon('King','p1: King','Kingambit');
}for(var _i4=0,_p1$pokemon2=
p1.pokemon;_i4<_p1$pokemon2.length;_i4++){var piece=_p1$pokemon2[_i4];
if(piece.fainted)continue;
piece.healthParse('0/100 fnt');
p1.faintCounter++;
}
p1.replace(king,0);
this.battle.scene.updateSidebar(p1);for(var _i6=0,_p2$pokemon2=

p2.pokemon;_i6<_p2$pokemon2.length;_i6++){var _piece=_p2$pokemon2[_i6];
if(_piece.fainted)continue;
var bishop=p2.addPokemon('Bishop','p2: Bishop','Bisharp, shiny',p2.pokemon.indexOf(_piece));
if(_piece.isActive())p2.replace(bishop,_piece.slot);
}
};_proto.
chooseMove=function chooseMove(hand){
var battle=this.battle;
if(!battle.atQueueEnd||battle.ended)return;

var roll=Math.random();
var other=roll<0.34?'Rock':roll<0.67?'Paper':'Scissors';
this.hands={p1:hand,p2:other};
var round=[
['callback','rps'],
['message',"You used **"+hand+"**!\nZarel used **"+other+"**!"]];

var next=['turn',String(battle.turn+1)];
if(hand===other){
this.result="It's a tie!";
round.push(['-message',this.result]);
}else{
var wins=zarelBattleMoves[hand].beats===other;
var winHand=wins?hand:other;
var loseHand=wins?other:hand;
var attacker=(wins?battle.p1:battle.p2).active[0];
var target=(wins?battle.p2:battle.p1).active[0];
var hp=target.hp-target.maxhp/2;
this.result=winHand+" "+zarelBattleMoves[winHand].verb+" "+loseHand.toLowerCase()+". "+((
wins?'You win':'Zarel wins')+"!");
round.push(['-message',this.result]);
round.push(['-anim',attacker.getIdent(),zarelBattleMoves[winHand].animation,target.getIdent()]);
round.push(['-damage',target.getIdent(),hp?hp+"/"+target.maxhp:'0 fnt','[silent]']);
if(!hp){
round.push(['faint',target.getIdent()]);
next=['win',(wins?battle.p1:battle.p2).name];
}
}
round.push(next);
this.receiveBatch(round);
};_proto.
sendDirect=function sendDirect(message){
if(message.startsWith('/')&&!message.startsWith('//')){
this.receiveBatch([['error','This command is unavailable in a local battle.']]);
}else{
this.receiveBatch([['c',PS.user.name||'You',message]]);
}
};return ZarelBattleRoom;}(BattleRoom);var


ZarelBattlePanel=function(_BattlePanel){function ZarelBattlePanel(){var _this2;for(var _len=arguments.length,args=new Array(_len),_key=0;_key<_len;_key++){args[_key]=arguments[_key];}_this2=_BattlePanel.call.apply(_BattlePanel,[this].concat(args))||this;_this2.





$cover=null;_this2.
$hands=null;return _this2;}_inheritsLoose(ZarelBattlePanel,_BattlePanel);var _proto2=ZarelBattlePanel.prototype;_proto2.

componentDidMount=function componentDidMount(){var _this3=this;
_BattlePanel.prototype.componentDidMount.call(this);
var room=this.props.room;
if(room.isChess){
room.battle.subscribe(function(state){
if(state==='callback')_this3.blackout();
if(state==='ended')room.setFinalBoard();
if(room.battle.ended&&(state==='ended'||state==='atqueueend')){var _king$sprite;
var king=room.battle.p1.active[0];
king==null||(_king$sprite=king.sprite)==null||_king$sprite.$el.css('transform','rotate(90deg)');
}
if(state==='ended'&&_this3.$cover&&room.battle.scene.animating){
room.battle.scene.waitFor(_this3.$cover.fadeOut(500));
}
if(state==='atqueueend'||state==='paused'||state==='error')_this3.clearBlackout();
_this3.forceUpdate();
});
}else{
room.battle.subscribe(function(state){
if(state==='callback')_this3.revealHands();
if(state==='turn'||state==='ended')_this3.clearHands(true);
if(state==='atqueueend'||state==='paused'||state==='error')_this3.clearHands();
_this3.forceUpdate();
});
}
if(!room.battle.stepQueue.length)room.startMatch();
};_proto2.
componentWillUnmount=function componentWillUnmount(){
this.clearBlackout();
this.clearHands();
_BattlePanel.prototype.componentWillUnmount.call(this);
};_proto2.
revealHands=function revealHands(){
var _this$props$room=this.props.room,battle=_this$props$room.battle,hands=_this$props$room.hands;
var scene=battle.scene;
battle.resetTurnsSinceMoved();
if(!hands||!scene.animating||PS.prefs.getBattleSpeed()==='off')return;
battle.waitForAnimations=false;
scene.wait(650/scene.acceleration);
this.$hands=$('<div></div>').insertBefore(scene.$fx);
var position=function(z,scale){
var pos=scene.pos({z:z,y:10,scale:scale},{w:60,h:60});
return Object.assign({},pos,{fontSize:pos.width*0.58});
};for(var _i8=0,_ref2=
['p1','p2'];_i8<_ref2.length;_i8++){var id=_ref2[_i8];
var side=battle[id];
var hand=hands[id];
var $hand=$("<i class=\"fa fa-hand-"+toID(hand)+"-o\" aria-hidden=\"true\"></i>").css(Object.assign({
position:'absolute',display:'flex',alignItems:'center',justifyContent:'center',
background:zarelBattleMoves[hand].handColor,color:'white',borderRadius:'50%',
boxSizing:'border-box',border:'2px solid white',boxShadow:'0 2px 5px #0005'},
position(side.behind(-20),0.4),{opacity:0})
);
if(!side.isFar)$hand.addClass('fa-flip-horizontal');
this.$hands.append($hand);
$hand.animate(position(side.behind(-56),1),180/scene.acceleration);
}
};_proto2.
clearHands=function clearHands(){var fade=arguments.length>0&&arguments[0]!==undefined?arguments[0]:false;
var $hands=this.$hands;
if(!$hands)return;
this.$hands=null;
if(fade){
$hands.fadeOut(150/this.props.room.battle.scene.acceleration,function(){return $hands.remove();});
}else{
$hands.remove();
}
};_proto2.
blackout=function blackout(){
var scene=this.props.room.battle.scene;
if(!scene.animating||PS.prefs.getBattleSpeed()==='off')return;
this.$cover=$('<div class="chess-blackout" aria-hidden="true"></div>').css({
position:'fixed',inset:0,zIndex:10000,background:'black',color:'white',
display:'flex',alignItems:'center',justifyContent:'center',fontSize:'16pt'
}).text(chessBlackoutMessage).appendTo(document.body).hide();
scene.waitFor(this.$cover.delay(1400).fadeIn(500));
};_proto2.
clearBlackout=function clearBlackout(){var _this$$cover;
(_this$$cover=this.$cover)==null||_this$$cover.stop(true).remove();
this.$cover=null;
};_proto2.
renderChatEntry=function renderChatEntry(left){var _room$battle;
var room=this.props.room;
var replies=room.dialogue.replies;
if(!replies.length||room.isChess&&!((_room$battle=room.battle)!=null&&_room$battle.atQueueEnd))return preact.h(preact.Fragment,null);
return preact.h("div",{"class":"chat-log-add",style:{left:left},role:"group","aria-label":"Reply to Zarel"},
replies.map(function(reply){return preact.h("button",{key:reply.message,"class":"button",onClick:function(){return room.chooseReply(reply);}},
reply.message
);})
);
};_proto2.
renderControls=function renderControls(){
var room=this.props.room;
if(!room.battle)return null;
return room.isChess?this.renderChessControls():this.renderRPSControls();
};_proto2.
renderChessControls=function renderChessControls(){
var room=this.props.room;
var battle=room.battle;
var ready=battle.atQueueEnd;
return preact.h("div",{"class":"inline-controls"},
battle.ended?
preact.h("div",{"class":"whatdo"},"Zarel wins!"):
room.isZarelTurn()?preact.h(preact.Fragment,null,
preact.h("div",{"class":"whatdo"},"Zarel's turn."),
preact.h("p",null,
preact.h("button",{"class":"button",disabled:!ready,onClick:function(){return room.startZarelTurn();}},"Zarel's turn")
)
):preact.h(preact.Fragment,null,
preact.h("div",{"class":"whatdo"},"Your turn."),
preact.h("div",{"class":"movecontrols"},
preact.h("div",{"class":"movemenu"},
chessMoves.map(function(move){return preact.h("button",{
key:move,"class":"movebutton",disabled:!room.canChooseChessMove(move),
onClick:function(){return room.chooseChessMove(move);}},
move);})
)
)
)
);
};_proto2.
renderRPSControls=function renderRPSControls(){
var room=this.props.room;
var battle=room.battle;
var ready=battle.atQueueEnd;
return preact.h("div",{"class":"inline-controls"},
preact.h("div",{"class":"whatdo"},
ready?room.result||'Rock, paper, scissors...':'Rock, paper, scissors, shoot!'
),
battle.ended?
preact.h("p",null,
preact.h("button",{"class":"button",disabled:!ready,onClick:function(){return room.startMatch();}},"Rematch")
):

preact.h("div",{"class":"movecontrols"},
preact.h("div",{"class":"movemenu"},
room.moves.map(function(move){return preact.h("button",{
key:move,"class":"movebutton type-"+zarelBattleMoves[move].color,disabled:!ready,
onClick:function(){return room.chooseMove(move);}},

move,preact.h("br",null),
preact.h("small",{"class":"type"},zarelBattleMoves[move].type)," ",
preact.h("small",{"class":"pp"},"1/1")
);})
)
)

);
};return ZarelBattlePanel;}(BattlePanel);ZarelBattlePanel.id='battle-zarel';ZarelBattlePanel.routes=['battle-zarel','battle-zarel-chess'];ZarelBattlePanel.Model=ZarelBattleRoom;ZarelBattlePanel.title='[RPS] Battle with Zarel';


PS.addRoomType(ZarelBattlePanel);
//# sourceMappingURL=panel-battle-zarel.js.map