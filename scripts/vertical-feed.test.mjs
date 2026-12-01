import test from "node:test";
import assert from "node:assert/strict";
import { feedMarkup, mountFeeds } from "../public/vertical-feed.js";

test("phone feeds load in order on scroll, support manual loading, and release obsolete filters", t => {
  const buttons=new Map(), observers=[];
  const viewport=new EventTarget();
  viewport.matches=true;
  class Observer {
    constructor(callback) {this.callback=callback;observers.push(this);}
    observe(button){this.button=button;}
    disconnect(){this.closed=true;}
    intersect(){this.callback([{target:this.button,isIntersecting:true}]);}
  }
  const globals={window:{matchMedia:()=>viewport,IntersectionObserver:Observer},document:{querySelector: selector=>buttons.get(selector.match(/"(\d+)"/)[1])},IntersectionObserver:Observer};
  for(const [name,value] of Object.entries(globals)){
    const previous=Object.getOwnPropertyDescriptor(globalThis,name);
    Object.defineProperty(globalThis,name,{value,configurable:true});
    t.after(()=>{if(previous)Object.defineProperty(globalThis,name,previous);else delete globalThis[name];});
  }
  const items=Array.from({length:20},(_,i)=>i+1);
  const card=value=>`<article>${value}</article>`;
  const start=()=>{
    let count=0;
    const markup=feedMarkup(items,card,()=>count++);
    const id=markup.match(/data-feed="(\d+)"/)[1];
    const loaded=markup.slice(0,markup.indexOf("<button"));
    const button={isConnected:true,cards:loaded,insertAdjacentHTML(where,html){assert.equal(where,"beforebegin");this.cards+=html;},remove(){this.isConnected=false;buttons.delete(id);}};
    buttons.set(id,button);mountFeeds();
    return {button,observer:observers.at(-1),count:()=>count};
  };
  const first=start();
  assert.equal(first.button.cards,items.slice(0,6).map(card).join(""));
  first.observer.intersect();
  assert.equal(first.button.cards,items.slice(0,12).map(card).join(""));
  first.button.onclick();
  first.observer.intersect();
  assert.equal(first.button.cards,items.map(card).join(""));
  assert.equal(first.count(),3);
  assert.ok(first.observer.closed);
  first.observer.intersect();assert.equal(first.count(),3);
  const old=start();
  old.button.remove();mountFeeds();old.observer.intersect();
  assert.ok(old.observer.closed);assert.equal(old.count(),0);
  const next=start();
  viewport.matches=false;viewport.dispatchEvent(new Event("change"));
  assert.equal(next.button.cards,items.map(card).join(""));
  assert.ok(next.observer.closed);
  assert.equal(feedMarkup(items,card),items.map(card).join(""));
});
