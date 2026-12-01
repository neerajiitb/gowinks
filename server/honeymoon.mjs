export const honeymoonDates = [
  ["suite-evening","A private honeymoon suite","Stay","An unhurried evening for two. Ask the concierge for a private suite, late check-in and a quiet breakfast."],
  ["bath-ritual","A private soaking-tub retreat","Wellness","Plan a warm soak and a slow evening together. Your planner will check private tub facilities directly with the venue."],
  ["dinner-for-two","A candlelit honeymoon supper","Dinner","Choose your favourite flavours and let the team look for an intimate table, a special dessert and time to linger."],
  ["spa-for-two","A couple’s spa afternoon","Wellness","Ask for a treatment room for two and choose the setting and pace together. Your planner confirms the treatment and venue terms."],
].map(([id,name,vibe,detail])=>({
  id:"honeymoon-"+id, kind:"spot", afterDark:true, name, vibe, detail, city:"Delhi NCR",
  image:"/images/ncr/"+({Stay:"stay",Wellness:"wellness",Dinner:"dinner"}[vibe])+".webp",
  active:true, preview:false, price:0, stock:0, photos:[], revision:0,
  spec:"A honeymoon planning idea. Venue, rates and availability are confirmed separately.", location:"Delhi NCR", duration:"For two",
}));
