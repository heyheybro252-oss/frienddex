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
//# sourceMappingURL=utils.js.map