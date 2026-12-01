/* ALVEO catalog. This is the only file you edit to add, remove or reorder pieces.

   TO ADD A PIECE
   1. Drop its photos in the img/ folder (JPG, about 1200 px wide, portrait 4:5 looks best).
   2. Copy one block below, change the text, and list the photo file names in imgs.
      The first photo is the card image. The last photo shows on hover.
   3. Save, commit, push. The site updates itself in about a minute.

   FIELDS
   slug    short id used in the page link, lowercase with dashes, must be unique
   name    display name
   cat     small label under the name
   group   ear | neck | wrist | apparel   (drives the filter buttons)
   metal   gold | steel | mixed           (drives the color dot and the tone filter)
   finish  finish line on the piece page
   mech    "How it holds" line on the piece page
   sizes   optional, for example ['S/M','M/L']. Leave out for one-size pieces.
   tag     optional badge on the photo. Defaults to "Coming soon".
   imgs    photo list. Either 'file.jpg' or {file:'file.jpg', cap:'Worn'}.
           A piece with no photos yet still shows, with a stone placeholder.
   desc    one short paragraph
*/
window.ALVEO = {

  products: [
    { slug:'ripple-conch-cuff', name:'The Ripple Conch Cuff', cat:'Ear cuff, no piercing', group:'ear', metal:'gold',
      finish:'Satin-brushed steel, gold PVD', mech:'Ergonomic tension-fit sculpted bean',
      imgs:[{file:'01-ripple-conch-cuff-hero.jpg',cap:'Studio'},{file:'01-ripple-conch-cuff-macro.jpg',cap:'Macro'},{file:'01-ripple-conch-cuff-model-female.jpg',cap:'Worn'}],
      desc:'Bold sculptural presence with zero commitment. Modeled after a river stone worn smooth by current, The Ripple Conch Cuff hugs the mid-ear cartilage using calibrated tension, staying secure from morning coffee to late-night flights without a single piercing.' },

    { slug:'split-stone-collar', name:'The Split-Stone Collar', cat:'Necklace', group:'neck', metal:'steel', tag:'Statement piece',
      finish:'Satin-brushed steel', mech:'Semi-rigid open torque with negative-space front',
      imgs:[{file:'02-split-stone-collar-hero.jpg',cap:'Studio'},{file:'02-split-stone-collar-macro.jpg',cap:'Macro'},{file:'02-split-stone-collar-model-female.jpg',cap:'Worn'}],
      desc:'A gallery object designed to rest on the collarbone. The Split-Stone Collar eliminates clasps altogether, using a semi-rigid open torque that flexes gently over the neck and swells into two chunky, asymmetrical river-stone bulbs at the front, separated by a sharp sliver of negative space.' },

    { slug:'counterweight-lariat', name:'The Counterweight Lariat', cat:'Necklace', group:'neck', metal:'gold',
      finish:'Satin-brushed steel, gold PVD', mech:'Gravity-held hollow pebble ring and curved bean bar',
      imgs:[{file:'03-counterweight-lariat-hero.jpg',cap:'Studio'},{file:'03-counterweight-lariat-macro.jpg',cap:'Macro'},{file:'set-neck.jpg',cap:'With the Collar'}],
      desc:'Motion, balance, and zero visible hardware. A fluid 4mm snake chain ends in two seamless terminals: an irregular hollow ring and a curved river-stone bean. Thread the bean through the loop and let gravity hold it, cinched as a choker or draped low as a Y-necklace.' },

    { slug:'asymmetric-swell-choker', name:'The Asymmetric Swell Choker', cat:'Necklace', group:'neck', metal:'steel',
      finish:'Satin-brushed steel', mech:'Herringbone ribbon with rear sliding pebble adjuster',
      imgs:[{file:'04-asymmetric-swell-choker-hero.jpg',cap:'Studio'},{file:'04-asymmetric-swell-choker-macro.jpg',cap:'Macro'},{file:'04-asymmetric-swell-choker-model-female.jpg',cap:'Worn'}],
      desc:'Our sculptural take on the herringbone chain. A flat, liquid-drape 6mm satin ribbon flows into an elongated, off-center river-stone swell with no jump rings or seams. At the back, a sliding pebble replaces the extender chain.' },

    { slug:'split-stone-wrist-cuff', name:'The Split-Stone Wrist Cuff', cat:'Bracelet', group:'wrist', metal:'gold', sizes:['S/M','M/L'],
      finish:'Satin-brushed steel, gold PVD', mech:'Open cuff with asymmetrical pebble terminals',
      imgs:[{file:'05-split-stone-wrist-cuff-hero.jpg',cap:'Studio'},{file:'05-split-stone-wrist-cuff-macro.jpg',cap:'Macro'},{file:'05-split-stone-wrist-cuff-model-female.jpg',cap:'Worn'}],
      desc:'The wrist counterpart to the Split-Stone Collar. Tapered around the underside of the wrist for all-day comfort, this open cuff swells into two water-worn droplet terminals separated by a clean diagonal gap.' },

    { slug:'bypass-pebble-ring', name:'The Bypass Pebble Ring', cat:'Ring', group:'wrist', metal:'steel', sizes:['US 5 to 7','US 8 to 10'],
      finish:'Satin-brushed steel', mech:'Open-gap bypass across a three-size range',
      imgs:[{file:'06-bypass-pebble-ring-hero.jpg',cap:'Studio'},{file:'06-bypass-pebble-ring-macro.jpg',cap:'Macro'},{file:'06-bypass-pebble-ring-model-female.jpg',cap:'Worn'}],
      desc:'Adjustable rings should not look like flimsy wire bands. Two thick, water-smoothed stones curve past each other across the finger, framed by a diagonal slit of negative space, so it moves from index to ring finger or between hands.' },

    { slug:'magnetic-stone-cord', name:'The Magnetic Stone Cord', cat:'Bracelet', group:'wrist', metal:'gold', cord:true, sizes:['16 cm','18 cm','20 cm'],
      finish:'Matte charcoal cord, satin steel clasp in gold PVD', mech:'Waterproof cord with concealed magnetic clasp',
      imgs:[{file:'07-magnetic-stone-cord-preview.jpg',cap:'Preview'},{file:'set-wrist-hand.jpg',cap:'Wrist and hand set'}],
      desc:'Tactile contrast built for daily movement. Matte charcoal waterproof cord flows into a single curved, satin-brushed river stone hiding magnets inside a hairline seam. It snaps shut one-handed and shrugs off water, sweat, and salt air.' },

    { slug:'wave-ear-climber', name:'The Wave Ear Climber', cat:'Earrings, pierced pair', group:'ear', metal:'steel',
      finish:'Satin-brushed steel', mech:'Single-piercing S-curve with concealed post',
      imgs:[{file:'08-wave-ear-climber-preview.jpg',cap:'Preview'},{file:'set-ear-apparel.jpg',cap:'Ear and apparel set'}],
      desc:'High-impact ear architecture from a single lobe piercing. A thick, undulating S-curve of satin-brushed steel threads through the lobe and sweeps up the contour of the ear. The post hides behind the curve, giving the look of several piercings in one motion.' },

    { slug:'yin-yang-huggies', name:'The Yin-Yang Huggies', cat:'Earrings, pierced', group:'ear', metal:'mixed',
      finish:'One gold PVD, one satin steel', mech:'Mismatched chunky domes with recessed clicker hinges',
      imgs:[{file:'09-yin-yang-huggies-preview.jpg',cap:'Preview'},{file:'set-ear-apparel.jpg',cap:'Ear and apparel set'}],
      desc:'Built-in mixed tones. Sold as an asymmetrical pair, one warm gold and one cool steel, these chunky river-stone domes close with flush, recessed clickers that disappear into the silhouette. Wear them mismatched, doubled on one ear, or split the pair.' },

    { slug:'magnetic-stone-brooch', name:'The Magnetic Stone Brooch', cat:'Apparel', group:'apparel', metal:'gold',
      finish:'Satin-brushed steel, gold PVD', mech:'Concave river stone with pin-free magnet backing',
      imgs:[{file:'10-magnetic-stone-brooch-preview.jpg',cap:'Preview'},{file:'set-ear-apparel.jpg',cap:'Ear and apparel set'}],
      desc:'Tailoring hardware as a tactile object. Shaped like a palm-smoothed river stone with a thumbprint concavity, it holds to wool blazers, trench lapels, heavy knits, or canvas caps with a concealed magnetic backplate. No pins and no snags.' }
  ],

  /* Photos used outside the product cards. Swap the file names to change them. */
  feature: {
    heroMain:  {file:'02-split-stone-collar-model-female.jpg', alt:'The Split-Stone Collar worn on the collarbone'},
    heroSmall: {file:'06-bypass-pebble-ring-macro.jpg', alt:'The Bypass Pebble Ring', slug:'bypass-pebble-ring'},
    homeA:     {file:'05-split-stone-wrist-cuff-model-female.jpg', alt:'The Split-Stone Wrist Cuff worn with linen'},
    homeB:     {file:'01-ripple-conch-cuff-model-female.jpg', alt:'The Ripple Conch Cuff worn on the ear'},
    storyA:    {file:'04-asymmetric-swell-choker-model-female.jpg', alt:'The Asymmetric Swell Choker worn with a knit'},
    storyB:    {file:'04-asymmetric-swell-choker-macro.jpg', alt:''},
    storyC:    {file:'06-bypass-pebble-ring-model-female.jpg', alt:'The Bypass Pebble Ring worn'},
    storyD:    {file:'03-counterweight-lariat-macro.jpg', alt:''}
  },

  /* The three wide "wear it as a set" tiles. Remove a line to hide a tile. */
  sets: [
    {group:'ear',   label:'Ear and apparel', file:'set-ear-apparel.jpg'},
    {group:'neck',  label:'Neck',            file:'set-neck.jpg'},
    {group:'wrist', label:'Wrist and hand',  file:'set-wrist-hand.jpg'}
  ],

  /* Site-wide words and links. Leave a social link empty to hide it. */
  site: {
    ribbon: 'The first drop is in the works. Join the waitlist for first access.',
    madeIn: 'Made in the U.S.',
    instagram: '',
    tiktok: '',
    email: ''
  }
};
