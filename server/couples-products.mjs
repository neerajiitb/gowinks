// Merchandising concepts. Staff can edit each SKU and set verified inventory before sale.
function family(category, photo, tag, spec, entries) {
  return entries.map(([id, name, price, detail]) => ({
    id: "duo-" + id, name, category, price, detail, tag,
    image: "/images/couples/" + photo + ".webp",
    video: "/images/previews/" + photo + ".mp4",
    spec: spec + " · Illustrative collection photograph.",
    active: true, stock: 0,
  }));
}

const food = "Check the pack for ingredients, allergens, weight and storage instructions";
const flame = "Use a heat-safe surface, keep clear of loose fabrics and extinguish before leaving the room";
const external = "External body use only. Check the ingredient label and patch test before use";
const apparel = "Check the garment’s size chart, composition and care label when choosing your fit";

export const couplesProducts = [
  ...family("chocolates", "chocolate-bars", "Chocolate bars", food, [
    ["sea-salt-snap", "Sea Salt Snap Bar", 395, "Dark chocolate with a scatter of salt. Break off a square for each of you and let the sweet and salty finish linger."],
    ["orange-peel-bar", "Orange Peel Dark Bar", 495, "A dark bar dotted with candied orange peel. The little citrus bites make a good contrast to a shared espresso after dinner."],
    ["coffee-crunch-bar", "Filter Coffee Crunch Bar", 485, "A milk chocolate bar with a coffee crunch, made for the person who always orders dessert with their filter coffee."],
    ["sesame-bar", "Sesame Praline Bar", 525, "Thin pockets of sesame praline break up the chocolate with a toasted crunch. Share it piece by piece over an afternoon chai."],
    ["pistachio-slab", "Pistachio Milk Chocolate Slab", 650, "A shareable milk chocolate slab scattered with pistachio pieces. Chill it briefly for a clean snap or serve at room temperature."],
  ]),
  ...family("chocolates", "truffles", "Truffle boxes", food, [
    ["espresso-truffles", "Espresso Truffle Box", 795, "A box of coffee-centred chocolate truffles for a slow end to dinner. Put two on the saucer and leave the rest for tomorrow."],
    ["raspberry-truffles", "Raspberry Ganache Truffles", 895, "Bright raspberry with a dark chocolate shell. A small gift for someone who prefers a tangy centre to a traditional caramel."],
    ["caramel-truffles", "Salted Caramel Truffles", 795, "Chocolate shells with a soft caramel centre and a salt finish. Divide the box between two dessert plates for an easy date-night treat."],
    ["chai-truffles", "Masala Chai Truffle Box", 825, "A chocolate truffle edit built around the warming spices of masala chai. Pair it with plain tea so the spice notes come through."],
    ["hazelnut-truffles", "Hazelnut Praline Truffles", 895, "Nutty praline centres tucked into chocolate shells. The small presentation box works as a sweet extra alongside an anniversary note."],
  ]),
  ...family("chocolates", "chocolate-bark", "Sharing bark", food, [
    ["cranberry-bark", "Cranberry & Almond Bark", 550, "Irregular pieces of dark chocolate studded with tart cranberry and almond. Tip them into a dish for a shared film-night snack."],
    ["peanut-bark", "Peanut Brittle Bark", 475, "Pieces of peanut brittle run through this chocolate bark. Its salty crunch makes a playful alternative to a bowl of popcorn."],
    ["coconut-bark", "Toasted Coconut Bark", 495, "Flakes of toasted coconut give each shard a gentle crunch. Break a large piece into two and serve with sliced tropical fruit."],
    ["sesame-bark", "Black Sesame Chocolate Bark", 545, "A thin chocolate sheet finished with black sesame, broken into snackable pieces. Bring it along in a picnic tin for after lunch."],
    ["ginger-bark", "Candied Ginger Bark", 575, "Dark chocolate bark with small pieces of candied ginger for a warm finish. One or two shards pair nicely with strong black tea."],
  ]),
  ...family("chocolates", "drinking-chocolate", "Drinking chocolate", food, [
    ["classic-cocoa", "Sunday Drinking Chocolate", 590, "Chocolate flakes to stir into warm milk for a shared Sunday breakfast. Adjust the milk to make anything from a light cocoa to a rich little cup."],
    ["cinnamon-cocoa", "Cinnamon Cocoa for Two", 620, "A cinnamon-spiced drinking chocolate for two favourite mugs. Whisk it slowly into warm milk and add an extra dusting of cinnamon to finish."],
    ["orange-cocoa", "Orange Drinking Chocolate", 650, "A chocolate drink blend with orange notes for a brighter finish. Serve it in smaller cups after a late dinner."],
    ["mocha-cocoa", "Mocha Drinking Chocolate", 675, "Coffee and chocolate in one warm cup. A small coffeehouse ritual to make together at home, with milk added to taste."],
    ["cardamom-cocoa", "Cardamom Cocoa Blend", 640, "A drinking chocolate with cardamom notes. Pour the finished drink into two tumblers and share it with a little something crisp."],
  ]),
  ...family("candles", "jar-candles", "Jar candles", flame, [
    ["fig-jar", "Fig Leaf Jar Candle", 950, "Green fig notes set a soft backdrop for a long table conversation. The simple jar suits a bookshelf or a small dining nook."],
    ["cedar-jar", "Cedar & Cardamom Candle", 1090, "A woody candle with a warm spice accent for a quiet evening indoors. Place it away from the table when you want the food to take centre stage."],
    ["neroli-jar", "Neroli Window Candle", 990, "A bright citrus-floral jar candle for reading side by side. Its small footprint works on a clear, heat-safe side table."],
    ["rain-jar", "First Rain Candle", 1050, "An earthy, rain-inspired scent for the start of a cosy evening. Bring out a board game and give the candle its own space on the table."],
    ["vanilla-jar", "Vanilla Bean Listening Candle", 990, "Warm vanilla notes for evenings spent trading favourite albums. The single vessel makes an easy addition to a listening corner."],
  ]),
  ...family("candles", "votives", "Votive sets", flame, [
    ["jasmine-votives", "Jasmine Votive Pair", 790, "Two small jasmine-scented candles to place on either side of a table setting. Their glass holders keep the look simple for a dinner at home."],
    ["citrus-votives", "Citrus Grove Votives", 760, "A pair of citrus-scented votives for an early evening catch-up. Light one at a time when you prefer a lighter presence in the room."],
    ["amber-votives", "Amber Hour Votives", 850, "Warm amber notes in two small vessels. Space them along an uncluttered mantel for an anniversary dinner at home."],
    ["herb-votives", "Herb Garden Votive Pair", 820, "An herbal scent edit in small glass holders. Set them beside an open window on a still evening, clear of curtains and draughts."],
    ["plain-votives", "Dinner Glass Votives", 690, "A pair of unscented votives for meals where the aromas belong to the food. Their low profile leaves room to see each other across the table."],
  ]),
  ...family("candles", "tapers", "Dinner tapers", flame + ". Use snug, upright taper holders", [
    ["peony-tapers", "Peony Dinner Tapers", 650, "Rose-toned dinner candles for two place settings. Stand them in matching holders with a plain linen runner for a simple anniversary table."],
    ["bone-tapers", "Parchment Table Tapers", 620, "A warm ivory pair that suits bright flowers or a colourful dinner service. The slender silhouette keeps a small table feeling open."],
    ["mulberry-tapers", "Mulberry Supper Tapers", 690, "Deep berry tapers that pick up the tones of a dark tablecloth. Add them to a pared-back setting for an evening dessert course."],
    ["twist-tapers", "Twist Dinner Candle Pair", 750, "Two sculptural twist tapers bring texture to a simple dinner arrangement. Use a stable holder beneath each candle."],
    ["two-tone-tapers", "Blush & Cream Taper Pair", 680, "A mismatched pair of blush and cream dinner candles. Place one at each end of a narrow table or keep the second for another evening."],
  ]),
  ...family("candles", "wax-melts", "Wax melts", "For a compatible wax warmer. Follow the warmer instructions and keep out of reach of children and pets", [
    ["pear-melts", "Pear Blossom Wax Melts", 490, "Small scented wax pieces with soft pear and blossom notes. Warm one while you work on a puzzle or settle in with a book."],
    ["rose-melts", "Rosewood Wax Melts", 525, "A rose and wood scent to warm during a slow date at home. Start with a single piece in a compatible warmer."],
    ["coffee-melts", "Coffeehouse Wax Melts", 510, "Coffee-inspired wax melts for those who love a cosy café atmosphere. Set out the warmer while you plan your next weekend together."],
    ["citrus-melts", "Sweet Lime Wax Melts", 475, "A bright citrus fragrance in small wax pieces. Use one in the morning while you put together a leisurely breakfast."],
    ["linen-melts", "Clean Linen Wax Melts", 495, "A light, linen-inspired scent for the end of a busy day. The small pieces let you use a little at a time."],
  ]),
  ...family("gifts", "date-cards", "Date cards", "Printed prompt deck · Choose or skip any prompt together", [
    ["firsts-cards", "Our Firsts Conversation Deck", 650, "Take turns drawing a question about a first memory, from a favourite childhood meal to the first song you shared. Pick just a few cards over dinner."],
    ["walk-cards", "Neighbourhood Walk Cards", 595, "A deck of things to look for on a walk together: find a favourite doorway, choose a snack stop, or invent a story about a shop sign."],
    ["date-menu-cards", "Draw a Date Night", 725, "Mix-and-match prompt cards for a meal, a shared activity and an after-dinner idea. Draw a combination when neither of you wants to plan."],
    ["music-cards", "Two-Person Mixtape Deck", 650, "Each prompt asks for a song connected to a place, person or memory. Queue up your answers and build a playlist as you go."],
    ["kindness-cards", "Little Favour Cards", 575, "A set of small acts to offer each other, from making a cup of tea to taking over the evening playlist. Choose the ones that feel right for you."],
  ]),
  ...family("gifts", "journal", "Shared journals", "Paper keepsake · Store away from moisture", [
    ["travel-journal", "Ticket Stub Travel Journal", 950, "A shared notebook for saving ticket stubs, hand-drawn maps and notes from trips. Give each journey a spread and let both people tell the story."],
    ["recipe-journal", "Our Table Recipe Journal", 890, "Write down the meals you come back to, who cooked what and the changes that made a dish yours. Leave room for the recipes that went sideways, too."],
    ["one-line-journal", "One Line Each Journal", 790, "A place for a sentence from each of you at the end of the day. A little ritual for collecting the ordinary details that are easy to forget."],
    ["film-journal", "Two Critics Film Journal", 825, "Record two verdicts on every film you watch together. Add a favourite line, a snack pairing and the film you plan to put on next."],
    ["photo-journal", "Small Moments Photo Journal", 990, "A photo-friendly journal for everyday snapshots rather than big occasions. Write the date and a line about what was happening outside the frame."],
  ]),
  ...family("gifts", "cups", "Drinkware for two", "Paired drinkware · Follow the supplied care guidance", [
    ["espresso-duo", "Espresso Cup Duet", 1150, "Two petite cups for the final sip after dinner. Set them out with a chocolate square or a biscuit when company has gone home."],
    ["chai-pair", "Chai Break Cups", 990, "A pair of handle cups for a morning chai ritual. Keep one on each side of the breakfast table as a standing invitation to sit down."],
    ["cocoa-pair", "Deep Cocoa Mugs", 1390, "Roomy mugs for drinking chocolate, marshmallows and the occasional second helping. A practical gift to pair with a cocoa blend."],
    ["coffee-saucers", "Coffee & Saucer Set for Two", 1590, "Two cups with saucers for an at-home coffee date. There is space on the saucer for a small sweet beside each drink."],
    ["tea-tasting", "Tea Tasting Cup Pair", 1090, "Small tasting cups for comparing two brews side by side. Switch cups halfway through and see if your favourite changes."],
  ]),
  ...family("gifts", "picnic-basket", "Picnic sets", "Picnic collection · Check the listed contents and care details when available", [
    ["park-lunch", "Park Lunch Basket", 2290, "A handled basket for taking a simple lunch to the park. Pack your own sandwiches and fruit, pick a patch of shade and make a proper afternoon of it."],
    ["sunset-picnic", "Sunset Picnic Setting", 1790, "A portable table setting with a picnic cloth and napkins for two. Fold it into your basket for a sunset meal on the grass."],
    ["balcony-picnic", "Balcony Picnic Pair", 1490, "A compact setup of two picnic plates and napkins for a balcony meal. Useful when your favourite quiet spot is just outside your door."],
    ["pastry-basket", "Breakfast Pastry Basket", 1690, "A smaller carry basket for a bakery run and two cups of coffee. Line it with the cloth before adding your own pastries."],
    ["picnic-napkins", "Checked Picnic Napkin Set", 650, "A pair of checked cloth napkins for packed lunches and impromptu picnics. Fold them around your own cutlery to keep the basket tidy."],
  ]),
  ...family("rituals", "body-oil", "Body oils", external, [
    ["almond-oil", "Almond Evening Body Oil", 790, "An almond-based body oil for an unhurried after-shower routine. Keep the bottle beside a clean towel and use a small amount at a time."],
    ["citrus-oil", "Mandarin Body Oil", 850, "A citrus-scented body oil for a bright finish to an evening shower. The compact bottle makes a thoughtful addition to a weekend-away kit."],
    ["unscented-oil", "Bare Body Oil", 875, "A fragrance-free body oil concept for people who prefer a simple body-care routine. It can sit alongside a favourite perfume without adding another scent."],
    ["rose-oil", "Rose Petal Body Oil", 950, "A floral body oil for a slow at-home spa evening. Pair it with a washcloth and fresh towels as a little care package."],
    ["cedar-oil", "Cedar Dusk Body Oil", 925, "Woody notes give this body oil a warm scent. Use a few drops as part of an external body-care routine after a bath."],
  ]),
  ...family("rituals", "bath-salts", "Bath soaks", "For external bath use. Follow pack directions, check ingredients and use care on wet surfaces", [
    ["pink-soak", "Pink Salt Bath Soak", 650, "A crystalline bath soak for setting aside a little quiet time. Scoop the directed amount into warm water and let it dissolve before stepping in."],
    ["lavender-soak", "Lavender Evening Soak", 690, "A lavender-scented soak for the end of a long day. Tuck the jar into a gift basket with a soft towel or a handwritten note."],
    ["citrus-soak", "Citrus Peel Bath Soak", 695, "A citrus-scented salt blend for a weekend bath. Its bright fragrance pairs well with an early start and a favourite morning playlist."],
    ["floral-soak", "Garden Rose Bath Salts", 725, "Rose-scented bath salts for a warm soak before dinner at home. Follow with a fresh towel and a little time away from your phone."],
    ["travel-soaks", "Weekender Soak Sachets", 495, "Portion-sized bath soak sachets for a trip with a tub. Pack them in your wash bag so the whole jar can stay on the shelf."],
  ]),
  ...family("rituals", "soap-bars", "Cleansing bars", external, [
    ["cocoa-soap", "Cocoa Body Bar", 395, "A cocoa-scented cleansing bar for the shower. Set it on a draining soap dish and let the bar dry between uses."],
    ["rose-soap", "Rose Wash Bar Pair", 550, "Two rose-scented bars for a shared bathroom or separate overnight bags. Keep one wrapped until the first is finished."],
    ["lime-soap", "Lime Morning Bar", 375, "A citrus-scented wash bar with a straightforward, bright aroma. Keep it on the basin for the start of the day."],
    ["oat-soap", "Oat Milk Wash Bar", 425, "An oat-inspired cleansing bar with a soft, creamy scent. A simple extra alongside a robe or towel as a care gift."],
    ["soap-trio", "Guest Bath Bar Trio", 625, "Three small soap bars for a weekend guest bathroom or travel case. Unwrap one at a time and store the others in a dry place."],
  ]),
  ...family("rituals", "roll-ons", "Personal fragrance", external + ". Avoid eyes and broken skin", [
    ["neroli-roll", "Neroli Pocket Fragrance", 790, "A small roll-on with bright orange-blossom notes. Slip it into a pouch for a touch of fragrance before an evening out."],
    ["amber-roll", "Amber Pocket Fragrance", 850, "A compact personal fragrance with a warm amber character. The roll-on format is convenient for a small weekend bag."],
    ["vetiver-roll", "Vetiver Pocket Fragrance", 850, "A woody, green roll-on scent with vetiver notes. Give it to the person who tends to choose earthier fragrances."],
    ["jasmine-roll", "Jasmine Pocket Fragrance", 825, "A floral roll-on reminiscent of jasmine after dusk. A small keepsake to pair with a note about a favourite evening together."],
    ["layering-duo", "Citrus & Wood Roll-On Duo", 1390, "Two contrasting pocket fragrances, one citrus and one woody. Pick a favourite each or trade scents for an evening."],
  ]),
  ...family("clothes", "pyjamas", "Sleepwear", apparel, [
    ["piped-pyjamas", "Piped Lounge Pyjamas", 1890, "A button-front pyjama shirt with matching trousers and contrast piping. An easy sleepwear set for a weekend at home."],
    ["short-pyjamas", "Summer Pyjama Shorts Set", 1590, "A short-sleeve lounge shirt paired with relaxed shorts. Pack it for a warm-weather getaway when you want sleepwear that folds small."],
    ["drawstring-pants", "Sunday Drawstring Trousers", 1290, "Relaxed pyjama trousers with a drawstring waist. Wear them with a favourite tee for a slow breakfast or a late film."],
    ["sleep-shirt", "Longline Sleep Shirt", 1490, "A roomy button-through sleep shirt with a longer cut. A single piece to slip into after a shower on a night away."],
    ["pyjama-couple", "Coordinated Pyjama Duo", 3490, "Two coordinating sleepwear sets, with each wearer choosing their own fit. A matching moment for a holiday photo or a quiet morning in."],
  ]),
  ...family("clothes", "lounge-tees", "Lounge tees", apparel, [
    ["stripe-tee", "Soft Stripe Lounge Tee", 850, "An easy striped tee for long train journeys or lazy mornings. Pair it with drawstring trousers or weekend denim."],
    ["boxy-tee", "Boxy Breakfast Tee", 890, "A relaxed, shorter boxy tee with room through the body. It works as a get-up-and-make-coffee layer at home."],
    ["long-sleeve-tee", "After Hours Long-Sleeve Tee", 1050, "A long-sleeve lounge tee for cool rooms and evening walks. The plain neckline makes it easy to layer under a shirt."],
    ["pocket-tee", "Keepsake Pocket Tee", 895, "A straightforward lounge T-shirt with a small chest pocket. Tuck a folded date-night note inside before giving it as a gift."],
    ["matching-tees", "Weekend Tee Duo", 1590, "Two coordinating lounge tees for a trip or a shared home uniform. Each person can choose their own size."],
  ]),
  ...family("clothes", "robes", "Wrap robes", apparel, [
    ["waffle-robe", "Waffle Weekend Robe", 2190, "A textured wrap robe with a tie belt, for easing from the bathroom to the breakfast table. Fold it over a chair for a guest."],
    ["short-robe", "Short Wrap Robe", 1790, "A shorter belted robe for warm mornings or getting ready for dinner. It packs into a weekend case without taking up much space."],
    ["shawl-robe", "Shawl Collar Robe", 2590, "A shawl-collar wrap with a generous front overlap. A cosy layer for the time between an evening shower and bed."],
    ["kimono-robe", "Open Sleeve Lounge Wrap", 1990, "A straight-cut lounge wrap with open sleeves and a tie belt. Wear it over pyjamas for an unhurried start to the day."],
    ["robe-duet", "Two Robes Weekend Set", 3990, "A coordinating pair of belted robes for a shared bathroom or a honeymoon suitcase. Choose the fit for each wearer separately."],
  ]),
  ...family("clothes", "ribbed-socks", "Lounge socks", apparel, [
    ["ribbed-socks", "Café Rib Lounge Socks", 395, "A simple ribbed pair for reading on the sofa or padding around the house. Fold them into a mug for a small winter gift."],
    ["ankle-socks", "Bedside Ankle Socks", 325, "Low-cut lounge socks that slip easily into an overnight bag. A useful little extra for chilly hotel floors."],
    ["crew-socks", "Cloud Crew Socks", 425, "Crew-length socks with a softly textured leg. Wear them with pyjamas on a film night or under loose weekend trousers."],
    ["stripe-socks", "Colourband Lounge Socks", 395, "Lounge socks with a contrast band at the cuff. Mix a pair with a matching tee for a light-hearted coordinated gift."],
    ["sock-duo", "Sock Drawer Duo", 690, "Two complementary pairs of ribbed socks so you can each pick a colour. A small shared keepsake for a first trip together."],
  ]),
];

export const honeymoonExtras = [
  ["honeymoon-conversations", "After Hours Conversation Cards", "gifts", "date-cards", 895, "A private prompt deck about affection, comfort and boundaries. Choose a question together or set any card aside."],
  ["honeymoon-journal", "Our Honeymoon Journal", "gifts", "journal", 1090, "A shared keepsake for honeymoon notes, personal hopes and favourite memories. Each partner chooses what to add and what stays private."],
  ["honeymoon-robe", "Suite Robe Duet", "clothes", "robes", 4290, "Two belted lounge robes for quiet mornings in your suite. Choose the sizes individually for a comfortable fit on your first trip as newlyweds."],
  ["honeymoon-oil", "Honeymoon Massage Oil", "rituals", "body-oil", 1190, "A body massage oil for a consensual shared wellness routine. For external body use only. Check the ingredients and patch test before use."],
  ["honeymoon-soak", "Suite Soak Bath Duo", "rituals", "bath-salts", 950, "Two portions of bath salts for evenings during a honeymoon stay. Check the ingredients and follow the pack directions before adding to warm water."],
  ["honeymoon-votives", "Suite Candlelight Pair", "candles", "votives", 890, "A small votive set for a dinner at home after the trip. Use a heat-safe surface, keep the flames in sight and observe venue rules."],
].map(([id, name, category, photo, price, detail]) => ({
  id, name, category, price, detail, tag: "Honeymoon edit",
  image: "/images/couples/" + photo + ".webp",
  spec: "Adults 18+ · Illustrative collection photograph.",
  active: true, afterDark: true, stock: 0,
}));
