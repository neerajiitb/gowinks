import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { uniqueListings, featuredSequence, listingTile } from "../public/listing-tiles.js";
import { ncrDates } from "../server/ncr-dates.mjs";
import { couplesProducts } from "../server/couples-products.mjs";

test("public lists collapse repeated IDs and equivalent listings while keeping distinct variants or venues",()=>{
  const product={id:"a",name:"Silk robe",category:"clothes",image:"robe",available:0};
  const live={...product,id:"b",name:"Silk  ROBE",available:1};
  const variant={...live,id:"c",size:"M"};
  assert.deepEqual(uniqueListings([product,product,live,variant]),[live,variant]);
  const date={id:"x",name:"Dinner for two",kind:"spot",city:"Delhi",location:"Garden"};
  const second={...date,id:"y",location:"Rooftop"};
  assert.deepEqual(uniqueListings([date,{...date,id:"copy"},second]),[date,second]);
  const other={id:"d",image:"candle"};
  assert.deepEqual(featuredSequence([product,live,other]),[product,other,live]);
});

test("each curated date and product has a playable local film and a usable poster",()=>{
  for(const item of [...couplesProducts,...ncrDates]) {
    for(const file of [item.image,item.video]) assert.ok(file && existsSync(new URL("../public"+file,import.meta.url)),item.id);
  }
  const item=couplesProducts[0], args={item,href:"#/product/"+item.id,label:"Chocolates",esc:String};
  const tile=listingTile({...args,video:item.video});
  assert.ok(tile.includes('data-tile-film=') && tile.includes('playsinline') && tile.includes('Photo preview'));
  assert.ok(tile.includes(args.href));
  assert.ok(!listingTile(args).includes("<video"));
});
