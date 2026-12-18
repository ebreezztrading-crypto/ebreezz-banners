/* EBREEZZ interactive homepage banners
   Banner 1 "colour"  : pick a colour, the bed, towel and third piece are re-dyed together
   Banner 2 "day"     : drag the sun from dawn to night, the room and products change
   Install: set IMG to the folder that holds the images, then load this file on the store. */
(() => {
  const CFG = Object.assign({
    img: 'img/',            // folder URL of the images, with a trailing slash
    live: true,             // refresh prices and stock from Salla when available
    auto: true,             // place the banners on the store homepage by itself
    gift: true              // true = show the gift block to every customer, false = only at ?banners=preview
  }, window.EBZ_CONFIG || {});

  /* ---------- content ---------- */
  const P = { // product id: names, fallback price, from = price varies by size
    94499067:   { ar: 'طقم شرشف بغاط كوين، 3 قطع', en: 'Queen fitted sheet set, 3 pieces', price: 45 },
    1734863900: { ar: 'طقم شرشف مسطح كوين/كنج، 3 قطع', en: 'Queen/King flat sheet set, 3 pieces', price: 45 },
    390576140:  { ar: 'منشفة جسم فاخرة', en: 'Premium body towel', price: 48 },
    672819149:  { ar: 'منشفة جسم قطنية', en: 'Cotton body towel', price: 36 },
    1068216210: { ar: 'روب قطني بغطاء رأس', en: 'Hooded cotton bathrobe', price: 126, from: 1 },
    2028258468: { ar: 'كيسا مخدة كوين', en: 'Queen pillowcases, pair', price: 25 },
    1876429030: { ar: 'دعاسة حمام فاخرة', en: 'Luxury bath mat', price: 51 },
    1569102532: { ar: 'طقم مناشف أبيض، 4 قطع', en: 'White towel set, 4 pieces', price: 124 },
    2006399214: { ar: 'طقم سجاد مطبخ، قطعتان', en: 'Kitchen mat set, 2 pieces', price: 68 },
    105313253:  { ar: 'سجادة مطبخ وممر 45×120', en: 'Kitchen runner 45×120', price: 47 },
    1529715449: { ar: 'سجادة الحروف والأرقام', en: 'Letters and numbers rug', price: 111 },
    1793142311: { ar: 'سجادة الغابة والطرق', en: 'Jungle road rug', price: 111 },
    693055345:  { ar: 'روب حمام وافل', en: 'Waffle bathrobe', price: 92, from: 1 },
    579349603:  { ar: 'طقم روب فيلور مع شبشب ومنشفة', en: 'Velour robe set with slippers and towel', price: 205, from: 1 },
    544210673:  { ar: 'طقم مناشف جاكار فيلور، 3 قطع', en: 'Jacquard velour towel set, 3 pieces', price: 61 },
    756215195:  { ar: 'طقم مناشف رياضية، قطعتان', en: 'Gym towel set, 2 pieces', price: 40 },
    1367696299: { ar: 'دعّاسة مدخل 60×90 سم', en: 'Entrance mat, 60×90 cm', price: 64 }
  };
  const COLOURS = [
    { k: 'green',  ar: 'أخضر',  en: 'Green',  cloth: '#c0d9a6', bg: '#dcebcc', ink: '#17371f', third: 1876429030, img: 'third-green', towel: 672819149 },
    { k: 'blue',   ar: 'أزرق',  en: 'Blue',   cloth: '#93bce8', bg: '#cde1f6', ink: '#0d2c4d', third: 1068216210, img: 'robe-blue' },
    { k: 'salmon', ar: 'سلموني', en: 'Salmon', cloth: '#f6b3a5', bg: '#fbddd4', ink: '#571f14', third: 1068216210, img: 'robe-salmon' },
    { k: 'beige',  ar: 'بيج',   en: 'Beige',  cloth: '#efdcbf', bg: '#f6ebd8', ink: '#43311a', third: 1068216210, img: 'robe-beige' },
    { k: 'grey',   ar: 'رمادي',  en: 'Grey',   cloth: '#c4c5c4', bg: '#dfe1e1', ink: '#22282a', third: 1068216210, img: 'robe-grey' },
    { k: 'white',  ar: 'أبيض',  en: 'White',  cloth: '#fbfbf9', bg: '#e6ebe9', ink: '#1c2a27', third: 2028258468, img: 'third-white' }
  ];
  const DAY = [
    { k: 'fajr', at: 5.5,  ar: 'فجر', en: 'Dawn', sky: ['#8fabd9', '#fbd6bd'], ink: '#15264a', paper: '#fff', items: [390576140, 1569102532], cat: 1067667942,
      t: { ar: ['ابدأ صباحك بنعومة', 'قطن ثقيل 650 جرام، ناعم وعالي الامتصاص.', 'كل المناشف'], en: ['Start the morning soft', 'Heavy 650 GSM cotton, soft and highly absorbent.', 'All towels'] } },
    { k: 'duha', at: 9,    ar: 'ضحى', en: 'Morning', sky: ['#9fd3f3', '#f1f9f8'], ink: '#0d3044', paper: '#fff', items: [2006399214, 105313253], cat: 1015577055,
      t: { ar: ['قهوة الصباح بخطوة ثابتة', 'دعاسات مطبخ مانعة للانزلاق وسهلة التنظيف.', 'كل سجاد المطبخ'], en: ['Morning coffee, steady feet', 'Non-slip kitchen mats that wipe clean.', 'All kitchen mats'] } },
    { k: 'asr', at: 16.5,  ar: 'عصر', en: 'Afternoon', sky: ['#f7d384', '#fdf1cf'], ink: '#422d07', paper: '#fff', items: [1529715449, 1793142311], cat: 281426909,
      t: { ar: ['العصر للعب والتعلّم', 'سجاد ألعاب مانع للانزلاق، 81×152 سم.', 'كل سجاد الأطفال'], en: ['Afternoons are for play', 'Non-slip playroom rugs, 81×152 cm.', 'All playroom rugs'] } },
    { k: 'masa', at: 20,   ar: 'مساء', en: 'Evening', sky: ['#2c2855', '#7b4568'], ink: '#fff', paper: '#2c2855', items: [1068216210, 693055345], cat: 880763279,
      t: { ar: ['دلّل نفسك بعد يوم طويل', 'روب قطن تيري 350 جرام بغطاء رأس وجيبين.', 'كل الأرواب'], en: ['Unwind after a long day', '350 GSM terry cotton, hooded, with two pockets.', 'All bathrobes'] } },
    { k: 'layl', at: 23,   ar: 'ليل', en: 'Night', sky: ['#07132c', '#14325c'], ink: '#fff', paper: '#0b1c3c', items: [94499067, 1734863900], cat: 1997818829,
      t: { ar: ['اختم يومك بسرير هادئ', 'شراشف بغاط ومسطحة ناعمة بستة ألوان.', 'كل الشراشف'], en: ['End the day in a calm bed', 'Soft fitted and flat sheets in six colours.', 'All bed sheets'] } }
  ];
  const GIFTS = [
    { k: 'pamper', id: 579349603,  img: 'gift-couple', fit: 'contain',   ar: ['دلال كامل', 'روب فيلور مع شبشب ومنشفة مطابقة.'], en: ['Full pamper', 'Velour robe with matching slippers and towel.'] },
    { k: 'home',   id: 1367696299, img: 'gift-mat',      ar: ['للبيت الجديد', 'دعّاسة مدخل مانعة للانزلاق تحبس الغبار والأوساخ عند الباب، بثلاثة ألوان.'], en: ['New home', 'A non-slip entrance mat that keeps dust and dirt at the door, in three colours.'] },
    { k: 'chic',   id: 544210673,  img: 'gift-jacquard', ar: ['لمحبّي الأناقة', 'ثلاث مناشف فيلور جاكار 500 جرام.'], en: ['Something elegant', 'Three 500 GSM jacquard velour towels.'] },
    { k: 'gym',    id: 756215195,  img: 'gift-gym',      ar: ['للرياضي', 'منشفتا رياضة قطن 420 جرام، للوجه والجسم.'], en: ['For the gym-goer', 'Two 420 GSM cotton gym towels, face and body.'] }
  ];
  const TXT = {
    ar: { h1: 'اختر لونك، والباقي علينا', p1: 'غرفة نومك وحمّامك بلون واحد. اضغط أي لون وشاهد القطع تتبدّل.', colours: 'الألوان', sum: 'القطع الثلاث', cta1: 'تسوّق المفارش', cur: 'ر.س', from: 'من', am: 'ص', pm: 'م',
      h2: 'يومك مع إبريز', hint: 'اسحب الشمس أو اضغط الوقت', slider: 'وقت اليوم',
      g0: 'موسم الهدايا', g1: 'هدية يستخدمونها كل يوم', g2: 'اختر لمن الهدية، ونرشّح لك طقماً جاهزاً من إبريز.', gw: 'لمن الهدية؟', gb: 'تسوّق هذه الهدية', ga: 'كل أطقم الهدايا' },
    en: { h1: 'Pick your colour. We match the rest.', p1: 'Bed and bath in one shade. Tap a colour and watch every piece change.', colours: 'Colours', sum: 'All three pieces', cta1: 'Shop bedding', cur: 'SAR', from: 'from', am: 'am', pm: 'pm',
      h2: 'Your day with EBREEZZ', hint: 'Drag the sun or tap a time', slider: 'Time of day',
      g0: 'Gifting season', g1: 'A gift they will use every day', g2: 'Pick who it is for and we suggest a ready EBREEZZ set.', gw: 'Who is it for?', gb: 'Shop this gift', ga: 'All gift sets' }
  };

  /* ---------- styles ---------- */
  const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Almarai:wght@400;700;800&display=swap');
.ebz,.ebz *{box-sizing:border-box;min-width:0}
.ebz{container-type:inline-size;position:relative;width:100%;font-family:Almarai,Tahoma,Arial,sans-serif;line-height:1.5;-webkit-font-smoothing:antialiased;text-align:start}
.ebz h2,.ebz h3,.ebz p,.ebz fieldset,.ebz legend{margin:0;padding:0;border:0}
.ebz a{color:inherit;text-decoration:none}
.ebz img{display:block;width:100%;height:100%;object-fit:cover;max-width:none}
.ebz :focus-visible,.ebz input:focus-visible+span{outline:3px solid currentColor;outline-offset:3px}
.ebz-tag{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px;padding:8px 18px;background:#fff;color:#1d2a26!important;border-radius:3px;font-size:15px;line-height:1.35;position:relative;box-shadow:0 6px 18px -8px rgba(0,0,0,.45);transition:transform .2s}
.ebz-tag::before,.ebz-tag::after{content:"";position:absolute;top:5px;bottom:5px;width:0;border-inline-start:2px dashed #00654e;opacity:.45}
.ebz-tag::before{inset-inline-start:6px}.ebz-tag::after{inset-inline-end:6px}
.ebz-tag:hover{transform:translateY(-3px)}
.ebz-tag b{font-weight:800;white-space:nowrap}.ebz-tag b small{font-size:13px;font-weight:400}
.ebz-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:10px 26px;border-radius:999px;background:var(--ink);color:var(--paper)!important;font-weight:700;font-size:16px;transition:transform .2s}
.ebz-btn:hover{transform:translateY(-2px)}

/* banner 1 */
.ebz-dye .in{position:relative;overflow:hidden;isolation:isolate;color:var(--ink);transition:color .5s}
.ebz-dye .scene,.ebz-dye .over{display:grid;grid-template-columns:40fr 37fr 23fr;grid-template-rows:1fr 1fr;height:clamp(570px,43cqw,680px)}
.ebz-dye .scene{position:absolute;inset:0;background:var(--bg)}
.ebz-dye .ph{overflow:hidden}
.ebz-dye .bed{grid-column:2;grid-row:1/3}.ebz-dye .two{grid-column:3;grid-row:1}.ebz-dye .tri{grid-column:3;grid-row:2}
.ebz-dye .over{position:relative;z-index:5}
.ebz-dye .over>.ph{display:flex;align-items:flex-end;padding:14px;overflow:visible}
.ebz-dye .over>.ph .ebz-tag{width:100%}
.ebz-dye .over>.bed .ebz-tag{width:auto;min-width:min(100%,300px)}
.ebz-dye .copy{grid-column:1;grid-row:1/3;display:flex;flex-direction:column;justify-content:center;gap:clamp(14px,1.6cqw,24px);padding:24px clamp(20px,4cqw,72px)}
.ebz-dye h2{font-size:clamp(30px,3.5cqw,52px);font-weight:800;line-height:1.3;text-wrap:balance;color:inherit}
.ebz-dye p{font-size:clamp(16px,1.2cqw,18px);margin-top:12px;max-width:40ch}
.ebz-dye .pile{display:flex;flex-direction:column;gap:3px;width:min(100%,360px)}
.ebz-dye label{display:block;cursor:pointer;position:relative;margin:0}
.ebz-dye input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}
.ebz-dye .cloth{display:flex;align-items:center;min-height:44px;padding:0 20px;font-size:15px;font-weight:700;color:#1d2a26;background-color:var(--c);
 background-image:linear-gradient(rgba(255,255,255,.35),rgba(255,255,255,0) 22%),linear-gradient(transparent 31%,rgba(0,0,0,.16) 32%,rgba(0,0,0,.02) 37%,transparent 46%,transparent 64%,rgba(0,0,0,.16) 65%,rgba(0,0,0,.02) 70%,transparent 80%,rgba(0,0,0,.1));
 border-start-start-radius:16px;border-end-start-radius:16px;border-start-end-radius:4px;border-end-end-radius:4px;box-shadow:0 3px 5px -3px rgba(0,0,0,.45);transition:transform .45s cubic-bezier(.2,.9,.25,1.15),box-shadow .3s}
.ebz-dye .cloth i{font-style:normal;background:var(--c);padding:1px 10px;border-radius:3px;margin-inline-start:-4px}
.ebz-dye .cloth svg{width:26px;height:26px;padding:4px;border-radius:50%;background:#00654e;margin-inline-start:auto;transform:scale(0);transition:transform .3s .1s}
.ebz-dye input:checked+.cloth svg{transform:none}
.ebz-dye label:nth-child(2n) .cloth{margin-inline-end:10px}.ebz-dye label:nth-child(3n) .cloth{margin-inline-start:7px}
.ebz-dye label:hover .cloth{transform:translateX(calc(var(--dir)*10px))}
.ebz-dye input:checked+.cloth{transform:translateX(calc(var(--dir)*34px));box-shadow:0 12px 16px -8px rgba(0,0,0,.5);z-index:2;position:relative}
.ebz-dye .hint .cloth{animation:ebzpeek 1.1s ease}
@keyframes ebzpeek{30%,60%{transform:translateX(calc(var(--dir)*26px))}}
.ebz-dye .buy{display:flex;flex-wrap:wrap;align-items:center;gap:12px 22px}
.ebz-dye .sum b{font-size:22px;font-weight:800;margin-inline-start:6px}
@container (max-width:860px){
 .ebz-dye .scene,.ebz-dye .over{grid-template-columns:62fr 38fr;grid-template-rows:auto clamp(150px,28cqw,220px) clamp(150px,28cqw,220px);height:auto}
 .ebz-dye .scene{height:100%;grid-template-rows:1fr clamp(150px,28cqw,220px) clamp(150px,28cqw,220px)}
 .ebz-dye .copy{grid-column:1/3;grid-row:1;padding:28px 20px 24px}
 .ebz-dye .bed{grid-column:1;grid-row:2/4}.ebz-dye .two{grid-column:2;grid-row:2}.ebz-dye .tri{grid-column:2;grid-row:3}
 .ebz-dye .pile{flex-direction:row;width:100%;gap:6px}
 .ebz-dye label{flex:1}
 .ebz-dye label:nth-child(n) .cloth{margin:0}
 .ebz-dye .cloth{min-height:58px;padding:0;justify-content:center;font-size:13px;border-radius:12px 12px 4px 4px}
 .ebz-dye .cloth i{padding:1px 3px;margin:0}
 .ebz-dye .cloth{position:relative}.ebz-dye .cloth svg{position:absolute;top:-11px;left:calc(50% - 12px);width:24px;height:24px}
 .ebz-dye label:hover .cloth{transform:none}
 .ebz-dye input:checked+.cloth{transform:translateY(10px)}
 @keyframes ebzpeek{30%,60%{transform:translateY(9px)}}
 .ebz-dye .over>.ph{padding:8px}
 .ebz-dye .bed img{object-position:50% 30%}
 .ebz-tag{font-size:14px}
}
@container (max-width:520px){
 /* phone: the whole banner fits between the store's top bar and its bottom menu (height set by the script as --fit) */
 .ebz-dye .in{height:var(--fit,150cqw)}
 .ebz-dye .over{height:100%;grid-template-columns:62fr 38fr;grid-template-rows:auto minmax(0,1fr) minmax(0,1fr)}
 .ebz-dye .scene{grid-template-columns:62fr 38fr;grid-template-rows:var(--copy,200px) minmax(0,1fr) minmax(0,1fr)}
 .ebz-dye .bed{grid-column:1;grid-row:2/4}.ebz-dye .two{grid-column:2;grid-row:2}.ebz-dye .tri{grid-column:2;grid-row:3}
 .ebz-dye .copy{padding:16px 16px 14px;gap:12px}
 .ebz-dye h2{font-size:min(24px,6.4cqw)}
 .ebz-dye .copy p{display:none}
 .ebz-dye .cloth{min-height:48px;font-size:min(13px,3.35cqw)}
 .ebz-dye .over>.ph{padding:6px}
 .ebz-dye .over>.bed .ebz-tag{min-width:0}
 .ebz-dye .over>.ph .ebz-tag{flex-direction:column;align-items:flex-start;gap:0;min-height:0;padding:5px 14px;font-size:13px;line-height:1.3}
 .ebz-dye .buy{justify-content:space-between;gap:10px}
 .ebz-dye .ebz-btn{padding-inline:20px;min-height:44px}
}

/* banner 2 */
.ebz-day{color:var(--ink)}
.ebz-day .in{position:relative;overflow:hidden;background:linear-gradient(var(--s1),var(--s2));display:grid;grid-template-columns:1fr minmax(0,clamp(400px,43cqw,610px)) 1fr;align-items:center;gap:clamp(12px,2cqw,36px);padding:clamp(18px,2cqw,30px) clamp(20px,4cqw,72px) 0}
.ebz-day .stars{opacity:var(--night)}
.ebz-day .say,.ebz-day .buy{position:relative;padding-block:24px 40px}
.ebz-day h2{font-size:18px;font-weight:700;color:inherit;line-height:1.4}
.ebz-day .clock{font-size:clamp(48px,5.6cqw,84px);font-weight:800;line-height:1.1;font-variant-numeric:tabular-nums;margin-top:10px;display:flex;align-items:baseline;gap:10px}
.ebz-day .clock small{font-size:.36em;font-weight:700}
.ebz-day h3{font-size:clamp(24px,2.4cqw,36px);font-weight:800;line-height:1.25;margin-top:10px;color:inherit;text-wrap:balance}
.ebz-day .say p{font-size:17px;margin-top:8px;max-width:34ch}
.ebz-day .buy{display:flex;flex-direction:column;gap:12px;align-items:stretch}
.ebz-day .buy .ebz-btn{align-self:flex-start;margin-top:6px}
.ebz-day .dial{position:relative;width:100%;aspect-ratio:600/670;direction:ltr}
.ebz-day .arch{position:absolute;left:16.667%;width:66.667%;top:20.9%;bottom:0;border-radius:999px 999px 0 0;overflow:hidden;background:#0002;box-shadow:0 0 0 6px #ffffff55}
.ebz-day .arch img{position:absolute;inset:0;transition:none}
.ebz-day svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.ebz-day .st{position:absolute;transform:translate(-50%,-50%);min-width:48px;min-height:44px;padding:0 6px;background:none;border:0;color:inherit;font:700 15px/1 Almarai,Tahoma,sans-serif;cursor:pointer;opacity:.82;transition:opacity .2s,font-size .2s}
.ebz-day .st[aria-pressed=true]{opacity:1;font-weight:800;font-size:18px}
.ebz-day .sun{position:absolute;width:62px;height:62px;margin:-31px 0 0 -31px;padding:0;border:0;border-radius:50%;background:none;cursor:grab;touch-action:none;z-index:4;color:inherit}
.ebz-day .sun:active{cursor:grabbing}
.ebz-day .sun span{position:absolute;inset:7px;border-radius:50%;background:var(--orb);box-shadow:0 0 0 calc(7px*(1 - var(--moon))) color-mix(in srgb,var(--orb) 35%,transparent),0 0 44px 10px color-mix(in srgb,var(--orb) 60%,transparent);overflow:hidden}
.ebz-day .sun span::after{content:"";position:absolute;width:100%;height:100%;top:-14%;left:calc(130% - var(--moon)*100%);border-radius:50%;background:var(--s1)}
.ebz-day .sun.hint{animation:ebzpulse 1.4s ease 2}
@keyframes ebzpulse{50%{transform:scale(1.22)}}
.ebz-day .tip{text-align:center;position:absolute;left:0;right:0;bottom:14px;z-index:3;pointer-events:none;transition:opacity .4s}
.ebz-day .tip span{display:inline-block;background:#fff;color:#1d2a26;font-size:14px;font-weight:700;padding:7px 16px;border-radius:99px}
.ebz-day.used .tip{opacity:0}
@container (max-width:980px){
 .ebz-day .in{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);grid-template-areas:"dial say" "dial buy";column-gap:24px;align-items:start;grid-template-rows:1fr auto}
 .ebz-day .dial{grid-area:dial;align-self:end}.ebz-day .say{grid-area:say;padding-bottom:0;align-self:end}.ebz-day .buy{grid-area:buy;padding-top:8px}
}
@container (max-width:640px){
 .ebz-day .in{display:flex;flex-direction:column;align-items:stretch;gap:0;padding:20px 16px 28px}
 .ebz-day .say{display:contents}
 .ebz-day h2{text-align:center;order:0}
 .ebz-day .dial{order:1;max-width:420px;margin:4px auto 0}
 .ebz-day .clock{order:2;font-size:44px;margin-top:16px;position:relative}
 .ebz-day h3{order:3;margin-top:2px;position:relative}.ebz-day .say p{order:4;position:relative}
 .ebz-day .buy{order:5;padding:16px 0 0}
 .ebz-day .st{font-size:14px}.ebz-day .st[aria-pressed=true]{font-size:16px}
 .ebz-day .sun{width:54px;height:54px;margin:-27px 0 0 -27px}
}
/* banner 3 */
.ebz-gift .in{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:clamp(20px,4cqw,64px);align-items:center;padding:clamp(24px,3.5cqw,56px) clamp(20px,4cqw,72px);background:#f4efe6;color:#1e4a35;--ink:#1e4a35;--paper:#fff}
.ebz-gift .eyebrow{display:inline-block;font-size:14px;font-weight:700;background:#fff;padding:4px 12px;border-radius:99px}
.ebz-gift h2{font-size:clamp(28px,3.2cqw,46px);font-weight:800;line-height:1.25;margin-top:12px;text-wrap:balance;color:inherit}
.ebz-gift .lead{font-size:17px;margin-top:10px;max-width:40ch}
.ebz-gift fieldset{margin-top:22px}
.ebz-gift legend{font-size:15px;font-weight:700;margin-bottom:10px}
.ebz-gift .picks{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.ebz-gift label{position:relative;display:block;cursor:pointer;margin:0}
.ebz-gift input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}
.ebz-gift .box{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:96px;padding:12px 6px;border-radius:12px;background:#fff;font-size:15px;font-weight:700;line-height:1.3;text-align:center;box-shadow:0 4px 14px -8px rgba(0,0,0,.35);transition:transform .2s,background .25s,color .25s}
.ebz-gift .box svg{width:34px;height:34px;overflow:visible}
.ebz-gift .box .lid{transition:transform .35s cubic-bezier(.2,.9,.25,1.3);transform-origin:50% 100%}
.ebz-gift label:hover .box{transform:translateY(-3px)}
.ebz-gift input:checked+.box{background:#1e4a35;color:#fff}
.ebz-gift input:checked+.box .lid{transform:translateY(-5px) rotate(-12deg)}
.ebz-gift .note{font-size:16px;margin-top:16px;min-height:1.5em}
.ebz-gift .buy{display:flex;flex-wrap:wrap;align-items:center;gap:12px 22px;margin-top:16px}
.ebz-gift .more{font-weight:700;text-decoration:underline!important;text-underline-offset:4px}
.ebz-gift .card{position:relative;display:flex;flex-direction:column;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 18px 40px -22px rgba(0,0,0,.55);isolation:isolate}
.ebz-gift .ph{position:relative;aspect-ratio:1/1;overflow:hidden;background:#ece9e4}
.ebz-gift .ph img{position:absolute;inset:0;object-position:50% 40%}
.ebz-gift .ph .bgimg{display:none;filter:blur(22px) saturate(.9);transform:scale(1.25);opacity:.85}
.ebz-gift .whole .bgimg{display:block}.ebz-gift .whole .main{object-fit:contain;object-position:50% 50%}
.ebz-gift .tagslot{padding:10px;min-height:68px}
.ebz-gift .tagslot .ebz-tag{box-shadow:none;background:#f7f4ef}
.ebz-gift .rb{position:absolute;inset:0;z-index:2;pointer-events:none}
.ebz-gift .rb::before,.ebz-gift .rb::after{content:"";position:absolute;background:linear-gradient(90deg,#0a4d3a,#1f7d60 45%,#0a4d3a);box-shadow:0 0 0 1px rgba(255,255,255,.25) inset;transition:transform .4s cubic-bezier(.6,0,.3,1)}
.ebz-gift .rb::before{top:0;bottom:0;left:calc(50% - 16px);width:32px;transform:scaleY(0);transform-origin:50% 0}
.ebz-gift .rb::after{left:0;right:0;top:calc(50% - 16px);height:32px;background:linear-gradient(#0a4d3a,#1f7d60 45%,#0a4d3a);transform:scaleX(0);transform-origin:0 50%}
.ebz-gift .rb svg{position:absolute;left:50%;top:50%;width:120px;height:72px;margin:-44px 0 0 -60px;transform:scale(0);transition:transform .35s .15s cubic-bezier(.2,.9,.25,1.3)}
.ebz-gift .wrapped .rb::before{transform:scaleY(1)}.ebz-gift .wrapped .rb::after{transform:scaleX(1)}.ebz-gift .wrapped .rb svg{transform:scale(1)}
.ebz-gift .wrapped .ebz-tag{opacity:0}
.ebz-gift .card .ebz-tag{transition:opacity .3s,transform .2s}
@container (max-width:760px){
 .ebz-gift .in{grid-template-columns:1fr;gap:18px;padding:26px 16px 28px}
 .ebz-gift .picks{grid-template-columns:repeat(2,minmax(0,1fr))}
 .ebz-gift .box{flex-direction:row;min-height:58px;font-size:14px;gap:8px}
 .ebz-gift .box svg{width:26px;height:26px;flex:none}
 .ebz-gift .card{order:2}.ebz-gift .ph{aspect-ratio:1/1}
 .ebz-gift .copy{display:contents}
 .ebz-gift .head{order:0}.ebz-gift fieldset{order:1;margin-top:0}.ebz-gift .note{order:3;margin-top:0}.ebz-gift .buy{order:4;margin-top:0;justify-content:space-between}
}
@media (prefers-reduced-motion:reduce){.ebz *,.ebz *::before,.ebz *::after{animation:none!important;transition:none!important}}`;

  /* ---------- helpers ---------- */
  const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const lang = () => { const m = location.pathname.match(/^\/(ar|en)(\/|$)/i), h = document.documentElement;   /* the address decides first: a browser's translate tool can change the page's lang tag */
    return m ? m[1].toLowerCase() : (h.dir === 'rtl' || !(h.lang || 'ar').startsWith('en')) ? 'ar' : 'en'; };
  const track = (event, data) => (window.dataLayer = window.dataLayer || []).push({ event, ...data });
  const src = n => CFG.img + n + '.webp';
  const link = (L, kind, id) => `https://ebreezz.com/${L}/-/${kind}${id}`;
  const tag = (id, L, where) => { const p = P[id], t = TXT[L];
    return `<a class="ebz-tag" href="${link(L, 'p', id)}" data-ebz="${where}" data-id="${id}"><span>${p[L]}</span><b>${p.from ? `<small>${t.from}</small> ` : ''}${p.price} <small>${t.cur}</small></b></a>`; };
  const onSeen = (el, fn) => { const io = new IntersectionObserver(e => { if (e[0].isIntersecting) { io.disconnect(); fn(); } }, { threshold: .4 }); io.observe(el); };
  const clicks = root => root.addEventListener('click', e => { const a = e.target.closest('[data-ebz]'); if (a) track('ebz_click', { banner: a.dataset.ebz, item: a.dataset.id || a.dataset.cat }); });
  function styles() { if (!document.getElementById('ebz-css')) { const s = document.createElement('style'); s.id = 'ebz-css'; s.textContent = CSS; document.head.append(s); } }

  /* ---------- banner 1: colour ---------- */
  function colour(root, L = lang()) {
    styles(); const t = TXT[L]; let cur = COLOURS[0], used = false, run = 0;
    root.className = 'ebz ebz-dye'; root.lang = L; root.dir = L === 'ar' ? 'rtl' : 'ltr';
    root.style.setProperty('--dir', L === 'ar' ? -1 : 1);
    const alt = c => [94499067, c.towel || 390576140, c.third].map(i => P[i][L]).map(n => `${n} (${c[L]})`);
    const scene = c => { const s = document.createElement('div'), a = alt(c); s.className = 'scene'; s.style.setProperty('--bg', c.bg);
      s.innerHTML = [['bed', 'bed-' + c.k], ['two', 'towel-' + c.k], ['tri', c.img]].map(([k, f], i) => `<div class="ph ${k}"><img src="${src(f)}" alt="${a[i]}" decoding="async"></div>`).join(''); return s; };
    root.innerHTML = `<div class="in"><div class="over">
      <div class="copy"><div><h2>${t.h1}</h2><p>${t.p1}</p></div>
        <div class="pile" role="radiogroup" aria-label="${t.colours}">${COLOURS.map((c, i) => `<label style="--c:${c.cloth}"><input type="radio" name="ebz-c" value="${i}"${i ? '' : ' checked'}><span class="cloth"><i>${c[L]}</i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span></label>`).join('')}</div>
        <div class="buy"><a class="ebz-btn" href="${link(L, 'c', 1988895766)}" data-ebz="colour" data-cat="1988895766">${t.cta1}</a><span class="sum" aria-live="polite"></span></div></div>
      <div class="ph bed"></div><div class="ph two"></div><div class="ph tri"></div></div></div>`;
    const box = root.querySelector('.in'), over = root.querySelector('.over'), pile = root.querySelector('.pile');
    const paint = () => {
      const ids = [94499067, cur.towel || 390576140, cur.third];
      ['bed', 'two', 'tri'].forEach((k, i) => over.querySelector('.' + k).innerHTML = P[ids[i]].off ? '' : tag(ids[i], L, 'colour'));
      over.querySelector('.sum').innerHTML = ids.some(i => P[i].off) ? '' : `${t.sum}${ids.some(i => P[i].from) ? ' ' + t.from : ''}<b>${ids.reduce((s, i) => s + P[i].price, 0)}</b> ${t.cur}`;
      box.style.setProperty('--ink', cur.ink); box.style.setProperty('--paper', '#fff');
    };
    box.prepend(scene(cur)); paint();
    const copyEl = root.querySelector('.copy'); new ResizeObserver(() => box.style.setProperty('--copy', copyEl.offsetHeight + 'px')).observe(copyEl);
    const warm = () => { if (!navigator.connection?.saveData) COLOURS.forEach(c => ['bed-' + c.k, 'towel-' + c.k, c.img].forEach(f => { new Image().src = src(f); })); };
    async function pick(i, at) {
      const c = COLOURS[i]; if (c === cur) return; cur = c; const me = ++run; used = true;
      const s = scene(c); await Promise.race([Promise.all([...s.querySelectorAll('img')].map(m => m.decode().catch(() => 0))), new Promise(r => setTimeout(r, 1500))]);
      if (me !== run) return;
      const old = [...box.querySelectorAll('.scene')], r = box.getBoundingClientRect(), x = at.x - r.left, y = at.y - r.top, R = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
      over.before(s); paint(); track('ebz_colour', { colour: c.k });
      if (!calm()) await s.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] }, { duration: 950, easing: 'cubic-bezier(.45,.05,.2,1)' }).finished;
      old.forEach(o => o.remove());
    }
    pile.addEventListener('change', e => { const b = e.target.parentElement.getBoundingClientRect(); pick(+e.target.value, { x: b.left + b.width / 2, y: b.top + b.height / 2 }); });
    root.addEventListener('pointerenter', warm, { once: true });
    onSeen(root, () => { setTimeout(warm, 1500); setTimeout(() => { if (!used) pile.children[1].classList.add('hint'); }, 1800); });
    clicks(root); return { refresh: paint, pick: i => { pile.querySelectorAll('input')[i].click(); } };
  }

  /* ---------- banner 2: day ---------- */
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, f) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * f))})`; };
  const STARS = Array.from({ length: 90 }, (_, i) => { const a = Math.sin(i * 91.7) * 4375.5, b = Math.sin(i * 47.3 + 2) * 2718.3, u = a - Math.floor(a), v = b - Math.floor(b); return `<circle cx="${(u * 1440).toFixed()}" cy="${(v * v * 520).toFixed()}" r="${(.7 + (i % 5) * .32).toFixed(2)}" fill="#fff" opacity="${(.35 + (i % 4) * .2).toFixed(2)}"/>`; }).join('');
  function day(root, L = lang()) {
    styles(); const t = TXT[L], flip = L === 'ar', N = DAY.length - 1; let pos = 0, near = -1, raf = 0;
    root.className = 'ebz ebz-day'; root.lang = L; root.dir = flip ? 'rtl' : 'ltr';
    const angle = p => Math.PI * (flip ? (8 + 164 * p / N) : (172 - 164 * p / N)) / 180;          // dawn sits on the reading side
    const spot = (p, r) => [(300 + r * Math.cos(angle(p))) / 6, (340 - r * Math.sin(angle(p))) / 6.7];
    root.innerHTML = `<div class="in"><svg class="stars" viewBox="0 0 1440 680" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${STARS}</svg>
      <div class="say"><h2>${t.h2}</h2><div class="clock" aria-hidden="true"><span></span><small></small></div><h3></h3><p></p></div>
      <div class="dial"><svg viewBox="0 0 600 670" aria-hidden="true"><path d="M62 340A238 238 0 0 1 538 340" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="1 10" stroke-linecap="round" opacity=".75"/></svg>
        <div class="arch">${DAY.map((d, i) => `<img src="${src('day-' + d.k)}" alt="${d.t[L][0]}" loading="lazy" decoding="async">`).join('')}</div>
        ${DAY.map((d, i) => { const [x, y] = spot(i, i % N ? 316 : 268); return `<button type="button" class="st" data-i="${i}" style="left:${x}%;top:${y + (i % N ? 0 : 10)}%">${d[L]}</button>`; }).join('')}
        <button type="button" class="sun" role="slider" aria-label="${t.slider}" aria-valuemin="0" aria-valuemax="${N}"><span></span></button>
        <div class="tip"><span>${t.hint}</span></div></div>
      <div class="buy"></div></div>`;
    const $ = s => root.querySelector(s), imgs = [...root.querySelectorAll('.arch img')], sts = [...root.querySelectorAll('.st')], sun = $('.sun'), dial = $('.dial');
    const cards = () => { const d = DAY[near]; $('.buy').innerHTML = d.items.filter(i => !P[i].off).map(i => tag(i, L, 'day')).join('') + `<a class="ebz-btn" href="${link(L, 'c', d.cat)}" data-ebz="day" data-cat="${d.cat}">${d.t[L][2]}</a>`; };
    function draw(p) {
      pos = Math.max(0, Math.min(N, p)); const i = Math.min(N - 1, Math.floor(pos)), f = pos - i, a = DAY[i], b = DAY[i + 1], n = Math.round(pos);
      const set = (k, v) => root.style.setProperty(k, v);
      set('--s1', mix(a.sky[0], b.sky[0], f)); set('--s2', mix(a.sky[1], b.sky[1], f));
      set('--night', Math.max(0, Math.min(1, pos - 2.6)).toFixed(3)); set('--moon', Math.max(0, pos - 3).toFixed(3)); set('--orb', pos < 2 ? '#ffc93c' : mix('#ffc93c', '#fff6dc', Math.min(1, pos - 2)));
      imgs.forEach((m, k) => { m.style.opacity = k === i ? 1 : k === i + 1 ? f : 0; m.style.zIndex = k; });
      const [x, y] = spot(pos, 238); sun.style.left = x + '%'; sun.style.top = y + '%';
      const h = a.at + (b.at - a.at) * f, m = Math.round(h * 12) * 5, H = Math.floor(m / 60); $('.clock span').textContent = `${(H % 12) || 12}:${String(m % 60).padStart(2, '0')}`; $('.clock small').textContent = H < 12 ? t.am : t.pm;
      if (n !== near) { near = n; const d = DAY[n]; set('--ink', d.ink); set('--paper', d.paper); $('h3').textContent = d.t[L][0]; $('.say p').textContent = d.t[L][1]; cards();
        sts.forEach((s, k) => s.setAttribute('aria-pressed', k === n)); sun.setAttribute('aria-valuenow', n); sun.setAttribute('aria-valuetext', d[L]); }
    }
    function go(to, ms = 900) { cancelAnimationFrame(raf); if (calm() || document.hidden) return draw(to); const from = pos, t0 = performance.now(), dur = Math.max(260, ms * Math.min(1.6, Math.abs(to - from) || .3));
      const step = now => { const k = Math.min(1, (now - t0) / dur), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; draw(from + (to - from) * e); if (k < 1) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); }
    const use = () => { root.classList.add('used'); sun.classList.remove('hint'); };
    const settle = () => { const n = Math.round(pos); go(n, 600); track('ebz_day', { moment: DAY[n].k }); };
    sts.forEach(s => s.addEventListener('click', () => { use(); go(+s.dataset.i); track('ebz_day', { moment: DAY[+s.dataset.i].k }); }));
    sun.addEventListener('pointerdown', e => { e.preventDefault(); sun.focus({ preventScroll: true }); cancelAnimationFrame(raf); use(); try { sun.setPointerCapture(e.pointerId); } catch {}
      const r = dial.getBoundingClientRect(), move = v => { const x = (v.clientX - r.left) / r.width * 600 - 300, y = 340 - (v.clientY - r.top) / r.height * 670; let g = Math.atan2(Math.max(y, 0), x) * 180 / Math.PI; draw((flip ? g - 8 : 172 - g) / 164 * N); };
      const up = () => { sun.removeEventListener('pointermove', move); settle(); };
      sun.addEventListener('pointermove', move); sun.addEventListener('pointerup', up, { once: true }); sun.addEventListener('pointercancel', up, { once: true }); });
    sun.addEventListener('keydown', e => { const d = { ArrowLeft: flip ? 1 : -1, ArrowRight: flip ? -1 : 1, ArrowUp: 1, ArrowDown: -1 }[e.key]; const to = e.key === 'Home' ? 0 : e.key === 'End' ? N : d ? Math.max(0, Math.min(N, Math.round(pos) + d)) : null; if (to === null) return; e.preventDefault(); use(); go(to); });
    const now = new Date(), hr = now.getHours() + now.getMinutes() / 60, start = hr < 4 || hr >= 22 ? 4 : hr < 8 ? 0 : hr < 14 ? 1 : hr < 18 ? 2 : 3;   // opens on the visitor's own time of day
    draw(0); if (CFG.start != null) draw(CFG.start); else onSeen(root, () => { go(start, 700); setTimeout(() => { if (!root.classList.contains('used')) sun.classList.add('hint'); }, 3200); });
    clicks(root); return { refresh: () => cards(), go, draw };
  }

  /* ---------- banner 3: gift ---------- */
  const BOX = '<svg viewBox="0 0 34 34" aria-hidden="true"><rect x="5" y="15" width="24" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M17 15v16" stroke="currentColor" stroke-width="2.2"/><g class="lid"><rect x="3" y="9" width="28" height="6" rx="1.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M17 9c-2-5-8-6-8-2s6 2 8 2c2 0 8 2 8-2s-6-3-8 2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></g></svg>';
  const BOW = '<svg viewBox="0 0 120 72" aria-hidden="true"><path d="M60 36C44 10 10 4 10 26s34 16 50 10M60 36c16-26 50-32 50-10S76 46 60 36" fill="#1f7d60" stroke="#0a4d3a" stroke-width="3"/><path d="M60 36l-16 32M60 36l16 32" stroke="#0a4d3a" stroke-width="12" stroke-linecap="round"/><circle cx="60" cy="36" r="9" fill="#0a4d3a"/></svg>';
  function gift(root, L = lang()) {
    styles(); const t = TXT[L]; let cur = 0, run = 0, used = false;
    root.className = 'ebz ebz-gift'; root.lang = L; root.dir = L === 'ar' ? 'rtl' : 'ltr';
    root.innerHTML = `<div class="in"><div class="copy"><div class="head"><span class="eyebrow">${t.g0}</span><h2>${t.g1}</h2><p class="lead">${t.g2}</p></div>
      <fieldset><legend>${t.gw}</legend><div class="picks" role="radiogroup" aria-label="${t.gw}">${GIFTS.map((g, i) => `<label><input type="radio" name="ebz-g" value="${i}"${i ? '' : ' checked'}><span class="box">${BOX}<span>${g[L][0]}</span></span></label>`).join('')}</div></fieldset>
      <p class="note" aria-live="polite"></p>
      <div class="buy"><a class="ebz-btn" data-ebz="gift"></a><a class="more" href="${link(L, 'c', 571461258)}" data-ebz="gift" data-cat="571461258">${t.ga}</a></div></div>
      <div class="card wrapped"><div class="ph"><img class="bgimg" alt="" aria-hidden="true" decoding="async"><img class="main" alt="" decoding="async"><div class="rb">${BOW}</div></div><div class="tagslot"></div></div></div>`;
    const card = root.querySelector('.card'), img = card.querySelector('img.main'), bgimg = card.querySelector('img.bgimg'), slot = card.querySelector('.tagslot'), btn = root.querySelector('.ebz-btn'), note = root.querySelector('.note');
    const paint = () => { const g = GIFTS[cur], p = P[g.id];
      img.src = src(g.img); img.alt = p[L]; if (g.fit === 'contain') bgimg.src = src(g.img); else bgimg.removeAttribute('src'); card.classList.toggle('whole', g.fit === 'contain'); note.textContent = g[L][1];
      slot.innerHTML = p.off ? '' : tag(g.id, L, 'gift'); btn.href = link(L, 'p', g.id); btn.dataset.id = g.id; btn.textContent = t.gb; };
    paint();
    const wait = ms => new Promise(r => setTimeout(r, ms));
    async function pick(i) { if (i === cur && !card.classList.contains('wrapped')) return; cur = i; const me = ++run; used = true; track('ebz_gift', { gift: GIFTS[i].k });
      if (calm()) { paint(); card.classList.remove('wrapped'); return; }
      card.classList.add('wrapped'); const next = new Image(); next.src = src(GIFTS[i].img);
      await Promise.all([wait(450), next.decode().catch(() => 0)]); if (me !== run) return; paint();
      await wait(250); if (me !== run) return; card.classList.remove('wrapped'); }
    root.querySelector('.picks').addEventListener('change', e => pick(+e.target.value));
    onSeen(root, () => { GIFTS.forEach(g => { new Image().src = src(g.img); }); setTimeout(() => { if (!used) { card.classList.remove('wrapped'); used = true; } }, 900); });
    clicks(root); return { refresh: paint, pick };
  }

  /* ---------- live prices from Salla ---------- */
  async function live(views) {
    try { const r = await window.salla.product.fetch({ source: 'selected', source_value: Object.keys(P).map(Number) });
      r.data.forEach(d => { const p = P[d.id]; if (p) { p.price = +d.starting_price || (d.is_on_sale && +d.sale_price) || +d.price || p.price; /* an ended sale must not show its old price */ p.from = d.starting_price ? 1 : 0; p.off = !d.is_available; } }); views.forEach(v => v.refresh()); } catch {}
  }

  /* ---------- placement on the store homepage ---------- */
  function place() {
    const hero = [...document.querySelectorAll('.advanced-slider')].find(h => h.getClientRects().length) || document.querySelector('.advanced-slider'), /* one slider per language: use the one on screen */ best = document.querySelector('.fixed-products'), views = [];
    if (!document.body.classList.contains('index') || document.querySelector('.ebz')) return;
    /* the loader already put a placeholder at the top of the page: fill it. Without one, swap in front of the old slider as before */
    const ph = document.getElementById('ebz-ph');
    if (hero || ph) { const a = ph || document.createElement('section'); if (!ph) hero.before(a); else { ph.removeAttribute('id'); ph.style.minHeight = ''; ph.style.background = ''; } views.push(colour(a)); if (hero) hero.style.display = 'none';
      /* the store header floats over the top of the page: push the banner down by as much as it covers */
      const clear = () => { if (scrollY > 2) return; a.style.marginTop = ''; const r = a.getBoundingClientRect(); let over = 0;
        [.25, .5, .75].forEach(f => { let el = document.elementFromPoint(r.left + r.width * f, Math.max(0, r.top) + 1);
          while (el && el !== document.body && !a.contains(el)) { if (/fixed|sticky|absolute/.test(getComputedStyle(el).position)) { over = Math.max(over, el.getBoundingClientRect().bottom - r.top); } el = el.parentElement; } });
        if (over > 1) a.style.marginTop = Math.ceil(over) + 'px'; fit(); };
      /* on a phone, size the banner to the screen left between the top bar and any bottom menu bar */
      let fitW = 0; const fit = () => { const box = a.querySelector('.in'); if (!box) return;
        if (a.clientWidth > 520) { box.style.removeProperty('--fit'); return; }
        let bot = 0, el = document.elementFromPoint(innerWidth / 2, innerHeight - 2);
        while (el && el !== document.body && !a.contains(el)) { if (getComputedStyle(el).position === 'fixed') bot = Math.max(bot, innerHeight - el.getBoundingClientRect().top); el = el.parentElement; }
        const top = a.getBoundingClientRect().top + scrollY;
        box.style.setProperty('--fit', Math.round(Math.min(760, Math.max(500, innerHeight - top - bot))) + 'px'); fitW = innerWidth; };
      requestAnimationFrame(clear); addEventListener('load', () => setTimeout(clear, 300)); let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { if (innerWidth !== fitW) { clear(); fit(); } }, 150); }); }
    if (best) { const b = document.createElement('section'); b.style.marginBlock = '32px'; best.after(b); views.push(day(b)); }
    /* banner 3 replaces the countdown offer block (found by its seconds/minutes labels) */
    const giftOn = CFG.gift || location.search.indexOf('banners=preview') >= 0;   /* gift block: preview link only until approved */
    if (best && giftOn) { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n, offer = null;
      while ((n = w.nextNode())) { if (/^\s*(ثانية|Seconds?)\s*$/i.test(n.nodeValue) && !n.parentElement.closest('.ebz')) { let el = n.parentElement;
          while (el.parentElement && !el.parentElement.contains(best)) el = el.parentElement; if (el.parentElement && !el.contains(best)) { offer = el; break; } } }
      if (offer) { const c = document.createElement('section'); c.style.marginBlock = '32px'; offer.before(c); views.push(gift(c)); offer.style.display = 'none'; } }
    if (CFG.live && window.salla) (window.salla.onReady ? window.salla.onReady(() => live(views)) : live(views));
  }
  window.EBZ = { colour, day, gift, live };
  if (CFG.auto) document.readyState === 'loading' ? addEventListener('DOMContentLoaded', place) : place();
})();
