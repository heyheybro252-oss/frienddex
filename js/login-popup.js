"use strict";var










PSLoginPopup=function(){

































function PSLoginPopup(options,popup,popupRequestId,challstr){var _this=this;this.options=void 0;this.popup=void 0;this.popupRequestId=void 0;this.challstr=void 0;this.channel=void 0;this.timer=void 0;this.













fromPopup=function(event){var _event$data;
if(event.origin!==PSLoginPopup.origin||event.source!==_this.popup)return;
if(event.data==='ps-login-ready'){var _this$options$serveri;
_this.popup.postMessage({
popupRequestId:_this.popupRequestId,challstr:_this.challstr,serverid:(_this$options$serveri=_this.options.serverid)==null?void 0:_this$options$serveri.split(':')[0]
},PSLoginPopup.origin);
}else if(((_event$data=event.data)==null?void 0:_event$data.type)==='ps-login-complete'&&event.data.popupRequestId===_this.popupRequestId){
_this.receive(event.data);
}
};this.options=options;this.popup=popup;this.popupRequestId=popupRequestId;this.challstr=challstr;this.channel=new BroadcastChannel('ps-login-'+popupRequestId);this.channel.onmessage=function(event){_this.channel.postMessage('received');_this.receive(event.data);};window.addEventListener('message',this.fromPopup);this.timer=window.setTimeout(function(){return _this.stop();},10*60*1000);}PSLoginPopup.needed=function needed(){return location.hostname.endsWith('.psim.us')&&location.origin!=='https://smogtours.psim.us';};PSLoginPopup.open=function open(options){var _this$active,_window$crypto;(_this$active=this.active)==null||_this$active.stop();if(!window.BroadcastChannel||!((_window$crypto=window.crypto)!=null&&_window$crypto.getRandomValues)){alert('This browser cannot receive a popup login. Please try another browser.');return;}var popupRequestId=Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');var challstr=options.getChallenge();var query=new URLSearchParams({origin:location.origin,popup:popupRequestId});if(options.name)query.set('name',options.name);var popup=window.open(this.origin+'/login?'+query.toString(),'_blank','popup,width=460,height=620');if(!popup){alert('Please allow popups to log in.');return;}this.active=new PSLoginPopup(options,popup,popupRequestId,challstr);};var _proto=PSLoginPopup.prototype;_proto.

receive=function receive(result){var _result$registered;
var assertion=result==null?void 0:result.assertion;

var username=this.options.name||(result==null?void 0:result.name);
if(typeof username!=='string'||!username||/[|,;\r\n]/.test(username))return;
if(!this.options.name&&typeof(result==null?void 0:result.registered)!=='boolean')return;
if(typeof assertion!=='string'||!assertion||/[\r\n]/.test(assertion))return;
this.stop();
if(this.options.getChallenge()!==this.challstr){
alert('The game reconnected during login. Please log in again.');
return;
}
this.options.success(assertion,username,(_result$registered=result==null?void 0:result.registered)!=null?_result$registered:true);
};_proto.

stop=function stop(){
clearTimeout(this.timer);
window.removeEventListener('message',this.fromPopup);
this.channel.close();
if(PSLoginPopup.active===this)PSLoginPopup.active=undefined;
};return PSLoginPopup;}();PSLoginPopup.origin='https://pokemonshowdown.com';PSLoginPopup.active=void 0;
//# sourceMappingURL=login-popup.js.map