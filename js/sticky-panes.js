"use strict";function _callSpread(a,e,l){return a.apply(e,l);}function _inheritsLoose(t,o){t.prototype=Object.create(o.prototype),t.prototype.constructor=t,_setPrototypeOf(t,o);}function _setPrototypeOf(t,e){return _setPrototypeOf=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t;},_setPrototypeOf(t,e);}var


















PSSubscription=function(){


function PSSubscription(observable,listener){this.observable=void 0;this.listener=void 0;
this.observable=observable;
this.listener=listener;
}var _proto=PSSubscription.prototype;_proto.
unsubscribe=function unsubscribe(){
var index=this.observable.subscriptions.indexOf(this);
if(index>=0)this.observable.subscriptions.splice(index,1);
};return PSSubscription;}();var



PSModel=function(){function PSModel(){this.
subscriptions=[];}var _proto2=PSModel.prototype;_proto2.
subscribe=function subscribe(listener){
var subscription=new PSSubscription(this,listener);
this.subscriptions.push(subscription);
return subscription;
};_proto2.
subscribeAndRun=function subscribeAndRun(listener){
var subscription=this.subscribe(listener);
subscription.listener();
return subscription;
};_proto2.
update=function update(){for(var _i2=0,_this$subscriptions2=
this.subscriptions;_i2<_this$subscriptions2.length;_i2++){var subscription=_this$subscriptions2[_i2];
subscription.listener();
}
};return PSModel;}();var




StickyPaneRouter=function(_PSModel2){function StickyPaneRouter(){var _this;for(var _len=arguments.length,args=new Array(_len),_key=0;_key<_len;_key++){args[_key]=arguments[_key];}_this=_PSModel2.call.apply(_PSModel2,[this].concat(args))||this;_this.
main=document.getElementById('main');_this.
width=_this.main.clientWidth;_this.

leftLoc=null;_this.
rightLoc=null;_this.
openedPanes=[];_this.
listScroll=0;_this.
pendingScroll=null;_this.
hashRoutes=false;_this.










































































































applyScroll=function(){
_this.openedPanes=[];
if(_this.pendingScroll===null)return;
window.scrollTo(0,_this.pendingScroll);
_this.pendingScroll=null;
};return _this;}_inheritsLoose(StickyPaneRouter,_PSModel2);var _proto3=StickyPaneRouter.prototype;_proto3.canSplit=function canSplit(){var _this$splitMinWidths=this.splitMinWidths(),left=_this$splitMinWidths[0],right=_this$splitMinWidths[1];return this.width>=left+this.gap+right;};_proto3.isSplit=function isSplit(){return this.leftLoc!==null&&this.rightLoc!==null&&this.canSplit();};_proto3.showingLeft=function showingLeft(){return this.leftLoc!==null&&(this.rightLoc===null||this.canSplit());};_proto3.showingRight=function showingRight(){return this.rightLoc!==null;};_proto3.setLocations=function setLocations(left,right,openPane){this.openedPanes=[left!==null&&left!==this.leftLoc&&(openPane||this.leftLoc===null),right!==null&&right!==this.rightLoc&&(openPane||this.rightLoc===null)];this.leftLoc=left;this.rightLoc=right;};_proto3.start=function start(){var _this2=this;this.restore();this.openedPanes=[];var resize=function(){var width=_this2.main.clientWidth;if(width===_this2.width)return;_this2.width=width;_this2.update();};if(window.ResizeObserver){new ResizeObserver(resize).observe(this.main);}else{window.addEventListener('resize',resize);}window.addEventListener('popstate',function(){return _this2.restore();});this.main.addEventListener('click',function(e){if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var link=e.target.closest('a[href]');if(!link||link.target||link.hasAttribute('download')||link.origin!==location.origin)return;if(link.hash&&!_this2.hashRoutes)return;var options=link.hasAttribute('data-close-viewer')?{keepViewer:false}:undefined;if(_this2.go(new URL(link.href),'push',options))e.preventDefault();});};_proto3.restore=function restore(){var url=new URL(location.href);if(!this.hashRoutes)url.hash='';var route=this.route(url);var state=history.state;if(!route){this.setLocations(null,null,false);}else if(Array.isArray(state)){this.setLocations(state[0],state[1],true);}else{var _ref,_route$left,_route$right;this.setLocations((_ref=(_route$left=route.left)!=null?_route$left:state==null?void 0:state.leftLoc)!=null?_ref:null,(_route$right=route.right)!=null?_route$right:null,true);}this.pendingScroll=null;this.update();};_proto3.go=function go(url){var _options$openPane;var mode=arguments.length>1&&arguments[1]!==undefined?arguments[1]:'push';var options=arguments.length>2&&arguments[2]!==undefined?arguments[2]:{};var route=this.route(url);if(!route)return false;var oldLeft=this.leftLoc;var oldRight=this.rightLoc;var openPane=(_options$openPane=options.openPane)!=null?_options$openPane:mode==='push';if(route.right!==undefined){if(oldRight===null)this.listScroll=window.scrollY;this.setLocations(oldLeft,route.right,openPane);}else{var _options$keepViewer;var keepViewer=oldRight!==null&&((_options$keepViewer=options.keepViewer)!=null?_options$keepViewer:this.canSplit());this.setLocations(route.left,keepViewer?oldRight:null,openPane);if(keepViewer){mode='replace';url=new URL(location.href);}}var panes=[this.leftLoc,this.rightLoc];if(mode==='replace'){history.replaceState(panes,'',url);}else if(url.href!==location.href){history.pushState(panes,'',url);}this.pendingScroll=null;if(oldRight!==this.rightLoc){if(this.rightLoc===null){this.pendingScroll=oldLeft===this.leftLoc?this.listScroll:0;}else if(mode==='push'&&!this.showingLeft()){this.pendingScroll=0;}}this.update();return true;};return StickyPaneRouter;}(PSModel);var


StickyPanes=function(_preact$Component){function StickyPanes(){var _this3;for(var _len2=arguments.length,args=new Array(_len2),_key2=0;_key2<_len2;_key2++){args[_key2]=arguments[_key2];}_this3=_preact$Component.call.apply(_preact$Component,[this].concat(args))||this;_this3.


listening=false;_this3.

offsets=[];_this3.
observer=void 0;_this3.

update=function(){return _this3.positionPanes(_this3.base.getBoundingClientRect().top);};return _this3;}_inheritsLoose(StickyPanes,_preact$Component);var _proto4=StickyPanes.prototype;_proto4.
positionPanes=function positionPanes(top){var _this4=this;
var container=this.base;
var paneHeights=Array.from(container.children,function(pane){return pane.getBoundingClientRect().height;});
var height=_callSpread(Math.max,Math,[0].concat(paneHeights.map(function(h,i){var _this4$offsets$i;return((_this4$offsets$i=_this4.offsets[i])!=null?_this4$offsets$i:0)+h;})));
var bottom=0;
for(var i=0;i<paneHeights.length;i++){var _this$offsets$i;
var pane=container.children[i];
var paneHeight=paneHeights[i];

var inset=Math.min(0,Math.max(window.innerHeight-paneHeight,top+((_this$offsets$i=this.offsets[i])!=null?_this$offsets$i:0)));
pane.style.top=inset+"px";

this.offsets[i]=Math.max(0,Math.min(inset-top,height-paneHeight));
bottom=Math.max(bottom,this.offsets[i]+paneHeight);
}
container.style.minHeight=bottom+"px";
};_proto4.

start=function start(){
this.listening=true;
window.addEventListener('scroll',this.update,{passive:true});
window.addEventListener('resize',this.update);
if(window.ResizeObserver){
this.observer=new ResizeObserver(this.update);for(var _i4=0,_children2=
this.base.children;_i4<_children2.length;_i4++){var pane=_children2[_i4];this.observer.observe(pane);}
}
};_proto4.
stop=function stop(){var _this$observer;
this.listening=false;
window.removeEventListener('scroll',this.update);
window.removeEventListener('resize',this.update);
(_this$observer=this.observer)==null||_this$observer.disconnect();
this.offsets=[];
this.base.style.minHeight='';for(var _i6=0,_children4=
this.base.children;_i6<_children4.length;_i6++){var pane=_children4[_i6];pane.style.top='';}
};_proto4.
componentDidMount=function componentDidMount(){
if(!this.props.router||this.props.router.isSplit()){
this.start();
this.update();
}
};_proto4.
getSnapshotBeforeUpdate=function getSnapshotBeforeUpdate(){var _this5=this;
var router=this.props.router;
if(!(router!=null&&router.isSplit())||!router.openedPanes.includes(true))return null;
var container=this.base;
var _container$getBoundin=container.getBoundingClientRect(),top=_container$getBoundin.top;
if(top>=0)return null;
return router.openedPanes.map(function(isNew,i){
if(isNew)return{top:0};
var pane=_this5.listening?container.children[i]:container;
var anchor=_this5.listening?null:container.querySelector('a:hover, a:focus');

return{top:pane.getBoundingClientRect().top,anchor:anchor,anchorTop:anchor==null?void 0:anchor.getBoundingClientRect().top};
});
};_proto4.
componentDidUpdate=function componentDidUpdate(
prev,state,snapshot)
{
if(this.props.router&&!this.props.router.isSplit()){
if(this.listening)this.stop();
return;
}
var starting=!this.listening;
if(starting)this.start();
if(snapshot){
var container=this.base;
var tops=snapshot.map(function(_ref2,i){var top=_ref2.top,anchor=_ref2.anchor,anchorTop=_ref2.anchorTop;
if(!anchor||!container.children[i].contains(anchor))return top;
var offset=anchor.getBoundingClientRect().top-container.children[i].getBoundingClientRect().top;
return anchorTop-offset;
});

var top=Math.min.apply(Math,tops);
var scrollY=window.scrollY+container.getBoundingClientRect().top-top;
this.offsets=tops.map(function(paneTop){return paneTop-top;});
this.positionPanes(top);
window.scrollTo({top:scrollY,behavior:'instant'});
}else if(starting){
this.update();
}
};_proto4.
componentWillUnmount=function componentWillUnmount(){
if(this.listening)this.stop();
};_proto4.
render=function render(){
var _this$props=this.props,router=_this$props.router,children=_this$props.children;
if(!router)return preact.h("div",{"class":this.props["class"]},children);
if(router.leftLoc===null&&router.rightLoc===null){
return preact.h("section",{"class":"section"},
preact.h("h1",null,"Not Found"),
preact.h("p",null,"We don't recognize this URL.")
);
}
var className=this.props["class"]?this.props["class"]+' sticky-panes':'sticky-panes';
if(!router.isSplit())return preact.h("div",{"class":className},children);
var _router$splitMinWidth=router.splitMinWidths(),left=_router$splitMinWidth[0],right=_router$splitMinWidth[1];
var style={
'--left-split-min':left+"px",
'--right-split-min':right+"px",
gap:router.gap
};
return preact.h("div",{"class":className+' split',style:style},children);
};return StickyPanes;}(preact.Component);
//# sourceMappingURL=sticky-panes.js.map