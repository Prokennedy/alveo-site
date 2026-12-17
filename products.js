/* ALVEO catalog. This is the only file you edit to add, remove or reorder pieces.

   TWO LISTS
   products  the Drop 01 pieces (home page and Drop 01 page)
   future    pieces held for a later drop (Future drops page, where visitors vote on them)
   To move a piece between drops, cut its block from one list and paste it in the other.

   TO ADD A PIECE
   1. Drop its photos in the img/ folder (JPG, about 1200 px wide, portrait 4:5 looks best).
   2. Copy one block below, change the text, and list the photo file names in imgs.
      The first photo is the card image. The last photo shows on hover.
   3. Save, commit, push. The site updates itself in about a minute.

   FIELDS
   slug    short id used in the page link and in the feedback export. Lowercase with dashes, unique.
   name    display name
   cat     small label under the name
   group   ear | neck | wrist | ring | apparel   (drives the filter buttons)
   metal   gold | steel | mixed                  (drives the color dot and the tone filter)
   cord    true for cord pieces (adds a charcoal dot)
   finish  finish line on the piece page
   mech    "How it holds" line on the piece page
   fit     "Fit" line on the piece page. Leave out for "One size".
   sizes   optional, for example ['S','M','L']. Leave out for one-size pieces.
   tag     optional badge on the photo
   imgs    photo list. Either 'file.jpg' or {file:'file.jpg', cap:'Worn'}.
           A piece with no photos yet still shows, with a stone placeholder.
   desc    one short paragraph
   seo     search phrase for the page title, for example 'Clasp-free lariat necklace'.
           The title becomes: The Counterweight Lariat: Clasp-free lariat necklace in stainless steel | ALVEO
*/
(typeof window !== 'undefined' ? window : globalThis).ALVEO = {

  products: [
    { slug:'ripple-conch-cuff', name:'The Ripple Conch Cuff', seo:'No-piercing conch ear cuff', cat:'Ear cuff, no piercing', group:'ear', metal:'gold',
      finish:'Satin Steel or Satin Gold PVD', mech:'Slides over the upper ear and rests in the conch. No piercing, no bending.',
      imgs:[{file:'01-ripple-conch-cuff-hero.jpg',cap:'Studio'},{file:'01-ripple-conch-cuff-macro.jpg',cap:'Macro'},{file:'01-ripple-conch-cuff-model-female.jpg',cap:'Worn'}],
      desc:'Bold sculptural presence with zero commitment. Modeled after a river stone worn smooth by current, The Ripple Conch Cuff slides over the upper ear and rests in the mid-ear cartilage, no piercing and no bending required. Finished in our signature satin-brushed sheen.' },

    { slug:'double-crest-ear-cuff', name:'The Double-Crest Ear Cuff', seo:'Two-tone no-piercing ear cuff', cat:'Ear cuff, no piercing', group:'ear', metal:'mixed',
      finish:'Two-tone: one satin steel ridge, one gold PVD ridge', mech:'One piece with two fused ridges. Slides on, no moving parts.',
      imgs:[{file:'alv-002-double-crest-ear-cuff-macro-2.jpg',cap:'Studio'},{file:'alv-002-double-crest-ear-cuff-macro-4.jpg',cap:'Macro'},{file:'alv-002-double-crest-ear-cuff-model.jpg',cap:'Worn'}],
      desc:'A curated ear stack in a single sculptural piece. Two fused river-stone ridges, one raw satin steel and one gold, hug the curve of the ear through a calibrated entry gap with zero moving parts and no piercing needed.' },

    { slug:'wave-ear-climber', name:'The Wave Ear Climber', seo:'Ear climber earring', cat:'Earrings, pierced', group:'ear', metal:'steel',
      finish:'Satin Steel or Satin Gold PVD', mech:'Threads through one lobe piercing and anchors on a concealed rear pin.',
      imgs:[{file:'alv-003-wave-ear-climber-hero.jpg',cap:'Studio'},{file:'alv-003-wave-ear-climber-macro.jpg',cap:'Macro'},{file:'alv-003-wave-ear-climber-model.jpg',cap:'Worn'}],
      desc:'Refined ear architecture from a single standard lobe piercing. Sculpted as a sleek, undulating S-curve of satin-brushed steel that swells softly at the center and tapers to water-worn tips, it threads through the lobe and anchors cleanly via a concealed rear tension pin.' },

    { slug:'yin-yang-pebble-studs', name:'The Yin-Yang Pebble Studs', seo:'Mismatched gold and silver-tone stud earrings', cat:'Earrings, pierced', group:'ear', metal:'mixed',
      finish:'Mismatched pair: one Satin Steel, one Satin Gold PVD', mech:'Steel posts with friction backs.',
      imgs:[{file:'alv-013-yin-yang-pebble-studs-hero.jpg',cap:'Studio'},{file:'alv-013-yin-yang-pebble-studs-macro.jpg',cap:'Macro'},{file:'alv-013-yin-yang-pebble-studs-model.jpg',cap:'Worn'}],
      desc:'Built-in mixed metals, zero guesswork. Sold intentionally as an asymmetrical pair, one raw satin-brushed steel and one muted gold PVD, these chunky river-stone domes bridge gold and silver stacks, double up cleanly on one ear, or split easily with a partner.' },

    { slug:'yin-yang-huggies', name:'The Yin-Yang Huggies', seo:'Mismatched gold and silver-tone huggie earrings', cat:'Earrings, pierced', group:'ear', metal:'mixed',
      finish:'Mismatched pair: one satin gold PVD, one satin steel', mech:'Chunky domes that hug the lobe. Closure is being finalized.',
      imgs:[{file:'09-yin-yang-huggies-preview.jpg',cap:'Preview'},{file:'set-ear-apparel.jpg',cap:'Early group shot'}],
      desc:'Built-in mixed metals, zero guesswork. Sold intentionally as an asymmetrical pair, one warm satin gold and one cool satin steel, these chunky, bulbous river-stone domes sit close to the lobe. Wear them mismatched, doubled on one ear, or split the pair.' },

    { slug:'counterweight-lariat', name:'The Counterweight Lariat', seo:'Clasp-free lariat necklace', cat:'Necklace', group:'neck', metal:'gold',
      finish:'All gold PVD, or satin steel chain with gold stones', mech:'Thread the bean through the ring and gravity holds it. No clasp.',
      fit:'One size, 22 in / 56 cm',
      imgs:[{file:'alv-005-counterweight-lariat-hero.jpg',cap:'Studio'},{file:'alv-005-counterweight-lariat-macro.jpg',cap:'Macro'},{file:'alv-005-counterweight-lariat-model.jpg',cap:'Worn'}],
      desc:'Motion, balance and no visible clasp. A fluid snake chain anchors into an irregular river-stone ring, while the other end finishes in a curved sculpted bean. Thread the bean through the ring and let gravity hold your drape, high at the collarbone or low over knitwear.' },

    { slug:'asymmetric-swell-choker', name:'The Asymmetric Swell Choker', seo:'Sculptural choker necklace', cat:'Necklace', group:'neck', metal:'steel',
      finish:'Satin-brushed steel', mech:'Herringbone ribbon with a sliding pebble adjuster at the back.',
      fit:'One size, adjustable',
      imgs:[{file:'04-asymmetric-swell-choker-hero.jpg',cap:'Studio'},{file:'04-asymmetric-swell-choker-macro.jpg',cap:'Macro'},{file:'04-asymmetric-swell-choker-model-female.jpg',cap:'Worn'}],
      desc:'Our sculptural reimagining of the classic herringbone chain. A flat, liquid-drape satin-brushed ribbon flows seamlessly into an elongated, off-center river-stone swell, free of jump rings, seams, or interruptions. Around the back, a sliding pebble replaces dangling extender chains.' },

    { slug:'split-stone-wrist-cuff', name:'The Split-Stone Wrist Cuff', seo:'Open cuff bracelet', cat:'Bracelet', group:'wrist', metal:'gold',
      finish:'Satin Steel, Satin Gold PVD or two-tone', mech:'Rigid open oval. Slips over the narrow side of the wrist. No clasp, no hinge.',
      fit:'Sizing to be confirmed',
      imgs:[{file:'alv-007-split-stone-wrist-cuff-hero.jpg',cap:'Studio'},{file:'alv-007-split-stone-wrist-cuff-macro.jpg',cap:'Macro'},{file:'alv-007-split-stone-wrist-cuff-model.jpg',cap:'Worn'}],
      desc:'Heavy, gallery-grade presence on the wrist. Cast as a rigid oval in 316L steel, this open cuff tapers underneath and swells into two asymmetrical river-stone bulbs separated by a crisp diagonal slit. It slips over the narrow side of the wrist with no clasp or hinge.' },

    { slug:'pebble-bolo-cord', name:'The Pebble Bolo Cord', seo:'Adjustable cord bracelet', cat:'Bracelet', group:'wrist', metal:'gold', cord:true,
      finish:'Matte charcoal cord with a gold PVD steel pebble', mech:'Two cords glide through the pebble. Pull the end beads to cinch.',
      fit:'One size, adjustable',
      imgs:[{file:'alv-008-pebble-bolo-cord-hero.jpg',cap:'Studio'},{file:'alv-008-pebble-bolo-cord-macro.jpg',cap:'Macro'},{file:'alv-008-pebble-bolo-cord-model.jpg',cap:'Worn'}],
      desc:'Tactile contrast built for daily movement. Two strands of matte charcoal cord glide through a curved, silicone-lined gold steel pebble. Pull the end beads to cinch or loosen it to fit your wrist.' },

    { slug:'tide-slide-chain-bracelet', name:'The Tide-Slide Chain Bracelet', seo:'Adjustable slider chain bracelet', cat:'Bracelet', group:'wrist', metal:'mixed',
      finish:'Two-tone: steel chain with a gold PVD pebble and droplets', mech:'Two chain strands glide through the pebble slider. Zero clasps.',
      fit:'One size, adjustable',
      imgs:[{file:'alv-012-tide-slide-chain-bracelet-hero.jpg',cap:'Studio'},{file:'alv-012-tide-slide-chain-bracelet-macro.jpg',cap:'Macro'},{file:'alv-012-tide-slide-chain-bracelet-model.jpg',cap:'Worn'}],
      desc:'An everyday all-metal chain bracelet with zero clasps or dangling extenders. Two parallel strands of satin-brushed steel box chain glide smoothly through a curved gold river-stone pebble lined with a hidden silicone core, cinching effortlessly to any wrist and finishing in two weighted droplet beads.' },

    { slug:'bypass-pebble-ring', name:'The Bypass Pebble Ring', seo:'Open bypass ring', cat:'Ring', group:'ring', metal:'steel', sizes:['S (US 6)','M (US 7.5)','L (US 9)'],
      finish:'Satin Steel, Satin Gold PVD or two-tone', mech:'Rigid open-gap ring in three sizes.',
      imgs:[{file:'06-bypass-pebble-ring-hero.jpg',cap:'Studio'},{file:'06-bypass-pebble-ring-macro.jpg',cap:'Macro'},{file:'06-bypass-pebble-ring-model-female.jpg',cap:'Worn'}],
      desc:'Two substantial, water-worn stones curve past each other across the finger, separated by a diagonal channel of negative space. Cast in rigid 316L stainless steel in three sizes, S, M and L.' },

    { slug:'basin-signet-ring', name:'The Basin Signet Ring', seo:'Sculptural signet ring', cat:'Ring', group:'ring', metal:'mixed', sizes:['S (US 6)','M (US 7.5)','L (US 9)'],
      finish:'Two-tone: steel body with a gold PVD well', mech:'Rigid ring with a beveled open channel at the back for knuckle clearance.',
      imgs:[{file:'alv-011-basin-signet-ring-hero.jpg',cap:'Studio'},{file:'alv-011-basin-signet-ring-macro.jpg',cap:'Macro'},{file:'alv-011-basin-signet-ring-model.jpg',cap:'Worn'}],
      desc:'A sculptural take on the classic signet, softened into a palm-worn river stone. Cast in rigid 316L stainless steel with a shallow gold concave well sheltered from daily wear, it features a subtle beveled open channel at the back of the band for effortless knuckle clearance across three streamlined sizes.' }
  ],

  /* Held for a later drop. These show on the Future drops page with voting. */
  future: [
    { slug:'twin-tide-ear-jacket', name:'The Twin-Tide Ear Jacket', seo:'Ear jacket earrings', cat:'Earrings, pierced', group:'ear', metal:'mixed', tag:'In design',
      finish:'Two-tone: steel stud with a gold PVD lower arc', mech:'Stud post with a hidden three-position rear stem.',
      imgs:[{file:'alv-004-twin-tide-ear-jacket-macro-3.jpg',cap:'Studio'},{file:'alv-004-twin-tide-ear-jacket-model.jpg',cap:'Worn'},{file:'alv-004-twin-tide-ear-jacket-model-2.jpg',cap:'Worn'}],
      desc:'Two organic forms, one fluid profile. A smooth satin-steel pebble stud sits at the front of the lobe while a larger gold crescent cradles below on a hidden three-position rear stem, so you set the drop that suits your ear.' },

    { slug:'molten-drop-pendant', name:'The Molten Drop Pendant', seo:'Sculptural pendant necklace', cat:'Necklace', group:'neck', metal:'mixed',
      finish:'Two-tone: steel body with a recessed gold PVD well', mech:'The chain glides through a hidden tunnel behind the stone. No jump rings.',
      fit:'One size, 20 in / 51 cm',
      imgs:[{file:'alv-006-molten-drop-pendant-macro-2.jpg',cap:'Studio'},{file:'alv-006-molten-drop-pendant-macro.jpg',cap:'Macro'},{file:'alv-006-molten-drop-pendant-model.jpg',cap:'Worn'}],
      desc:'A palm-smoothed steel pendant with a recessed gold hollow that catches soft light while staying sheltered from daily wear. A hidden rear tunnel lets the chain glide behind the stone with no jump rings.' },

    { slug:'sculpted-pin-brooch', name:'The Sculpted Pin Brooch', seo:'Sculptural lapel pin brooch', cat:'Apparel', group:'apparel', metal:'mixed',
      finish:'Two-tone: steel stone with a gold well', mech:'Flush locking bar pin on the back.',
      imgs:[{file:'alv-010-sculpted-pin-brooch-hero.jpg',cap:'Studio'},{file:'alv-010-sculpted-pin-brooch-macro.jpg',cap:'Back'},{file:'alv-010-sculpted-pin-brooch-model.jpg',cap:'Worn'}],
      desc:'Tailoring hardware reimagined as a tactile art object. Shaped like a palm-smoothed river stone with a recessed gold thumbprint well, it fastens to blazers, coats, scarves or knits with a flush locking bar pin.' },

    { slug:'split-stone-collar', name:'The Split-Stone Collar', seo:'Statement collar necklace', cat:'Necklace', group:'neck', metal:'steel', tag:'Statement piece',
      finish:'Satin-brushed steel', mech:'Open collar with a negative-space front. Fastening still being worked out.',
      imgs:[{file:'02-split-stone-collar-hero.jpg',cap:'Studio'},{file:'02-split-stone-collar-macro.jpg',cap:'Macro'},{file:'02-split-stone-collar-model-female.jpg',cap:'Worn'}],
      desc:'A gallery object designed to rest on the collarbone. An open collar that swells into two chunky, asymmetrical river-stone bulbs at the front, separated by a sharp sliver of negative space. The big sibling of the Split-Stone Wrist Cuff.' },

    { slug:'magnetic-stone-cord', name:'The Magnetic Stone Cord', seo:'Magnetic cord bracelet', cat:'Bracelet', group:'wrist', metal:'gold', cord:true,
      finish:'Matte charcoal cord with a gold PVD steel stone', mech:'A concealed magnetic clasp inside the stone.',
      imgs:[{file:'07-magnetic-stone-cord-preview.jpg',cap:'Preview'}],
      desc:'Matte charcoal cord flows into a single curved, satin-brushed river stone with magnets hidden inside a hairline seam, so it closes one-handed with a click.' },

    { slug:'magnetic-stone-brooch', name:'The Magnetic Stone Brooch', seo:'Magnetic brooch', cat:'Apparel', group:'apparel', metal:'gold',
      finish:'Satin-brushed steel, gold PVD', mech:'A concealed magnetic backplate. No pin.',
      imgs:[{file:'10-magnetic-stone-brooch-preview.jpg',cap:'Preview'}],
      desc:'Tailoring hardware as a tactile object. Shaped like a palm-smoothed river stone with a thumbprint concavity, it holds to blazers, lapels, heavy knits or caps with a concealed magnetic backplate. No pins and no snags.' }
  ],

  /* Photos used outside the product cards. Swap the file names to change them. */
  feature: {
    heroMain:  {file:'alv-005-counterweight-lariat-model.jpg', alt:'The Counterweight Lariat worn low over a knit top'},
    heroSmall: {file:'alv-011-basin-signet-ring-macro.jpg', alt:'The Basin Signet Ring', slug:'basin-signet-ring'},
    homeA:     {file:'alv-007-split-stone-wrist-cuff-model.jpg', alt:'The Split-Stone Wrist Cuff worn with a knit'},
    homeB:     {file:'alv-002-double-crest-ear-cuff-model.jpg', alt:'The Double-Crest Ear Cuff worn on the ear'},
    storyA:    {file:'alv-012-tide-slide-chain-bracelet-model.jpg', alt:'The Tide-Slide Chain Bracelet worn with linen'},
    storyB:    {file:'alv-013-yin-yang-pebble-studs-macro.jpg', alt:''},
    storyC:    {file:'alv-011-basin-signet-ring-model.jpg', alt:'The Basin Signet Ring worn'},
    storyD:    {file:'alv-008-pebble-bolo-cord-macro.jpg', alt:''},
    futureTile:{file:'alv-006-molten-drop-pendant-macro.jpg', alt:'The Molten Drop Pendant'},
    ideasTile: {file:'alv-003-wave-ear-climber-macro.jpg', alt:'The Wave Ear Climber'}
  },

  /* Site-wide words and links. Leave a social link empty to hide it.
     madeIn stays empty until the supply chain is confirmed (FTC "Made in USA" standard). */
  site: {
    ribbon: 'Drop 01 is in prototyping. Join the waitlist and tell us what to make next.',
    madeIn: '',
    instagram: '',
    tiktok: '',
    email: ''
  }
};
