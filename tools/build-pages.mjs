// Bouwt de dienstpagina's (vastgoedvideo.html, dronefotografie.html, 360-graden-tour.html,
// nen-2580-meetrapport.html) uit één sjabloon, zodat opmaak, structured data en links overal gelijk blijven.
// Daarnaast de nieuwe pagina's (boeken.html, woningfotografie-amsterdam.html) uit PAGES2. Geen prijzen op de site.
// Gebruik: node tools/build-pages.mjs   (daarna de .html-bestanden committen; Vercel zet ze online)
// Tekst aanpassen: hieronder in PAGES of PAGES2. Een voorbeeld toevoegen (video, tour, plattegrond): vul `example` in.
import { writeFileSync, readFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://freekwennekers.com';
const NAME = 'Freek Wennekers Vastgoedfotografie';
const TEL = '+31628186551', TEL_TXT = '+31 6 28 18 65 51', MAIL = 'freekwennekers@gmail.com';
const KVK = '88955672', LINKEDIN = 'https://www.linkedin.com/in/freekwennekers';
const MODIFIED = '2026-12-23';
const AREAS = [['City', 'Haarlem'], ['City', 'Heemstede'], ['City', 'Bloemendaal'], ['City', 'Zandvoort'],
  ['AdministrativeArea', 'Velsen'], ['AdministrativeArea', 'Haarlemmermeer'], ['City', 'Amsterdam'],
  ['City', 'Amstelveen'], ['City', 'Abcoude']];

// alle diensten, voor de lijst "Andere diensten" (Fotografie verwijst naar de homepage)
const SERVICES = [
  { href: '/', name: 'Vastgoedfotografie', text: 'Interieur, exterieur en details, klaar voor Funda.' },
  { href: '/vastgoedvideo', name: 'Vastgoedvideo', text: 'Een rustige rondgang door de woning, liggend en staand.' },
  { href: '/dronefotografie', name: 'Dronefotografie', text: 'Foto’s en video vanuit de lucht: tuin, ligging en omgeving.' },
  { href: '/360-graden-tour', name: '360°-tour', text: 'Kopers lopen zelf door de woning.' },
  { href: '/nen-2580-meetrapport', name: 'NEN 2580 inmeten', text: 'Meetrapport met 2D- en 3D-plattegronden.' },
];

const FLOW = [
  'Boek de opname via het formulier. Ik plan de afspraak direct met de verkoper.',
  'In één afspraak maak ik alles wat je kiest: foto’s, video, dronebeelden, 360°-tour en meetrapport.',
  'Ik bewerk al het materiaal zelf, zodat alles dezelfde stijl heeft.',
  'Binnen 3 werkdagen staat alles klaar.',
];

const PAGES = [
  {
    slug: 'vastgoedvideo', crumb: 'Vastgoedvideo', service: 'Vastgoedvideo', serviceType: 'Vastgoedvideo en woningvideo',
    title: 'Vastgoedvideo en woningvideo’s in Haarlem · Freek Wennekers',
    description: 'Woningvideo’s voor makelaars in Haarlem, Amsterdam en omstreken: een rustige rondgang, liggend en staand. In dezelfde afspraak als de foto’s.',
    h1: 'Vastgoedvideo voor makelaars in Haarlem en omstreken.',
    lead: 'Een rustige rondgang door de woning, liggend voor je website en de woningpresentatie, staand voor social media. Ik film in dezelfde afspraak als de foto’s, dus de woning hoeft maar één keer klaar te staan.',
    hero: ['egelantiersstraat-05', 'Woonkamer met trap en vide in een grachtenpand aan de Egelantiersstraat in Amsterdam'],
    get: ['Een liggende video voor je website en de online woningpresentatie.',
      'Een staande versie voor Instagram, Facebook en andere social media.',
      'Als je wilt dronebeelden van de woning, de tuin en de omgeving.',
      'Alles binnen 3 werkdagen, samen met de foto’s.'],
    qa: [['Waarom een video naast foto’s?', 'Een video laat zien hoe de ruimtes in elkaar overlopen en hoe het licht door de woning valt. Op losse foto’s is dat lastiger te zien. Een video telt ook mee voor een complete presentatie: zie <a class="ul" href="/hoger-op-funda">hoger op Funda</a>.'],
      ['Kan de video in dezelfde afspraak als de foto’s?', 'Ja. Foto’s, video, dronebeelden, een 360°-tour en het meetrapport maak ik in één afspraak. De woning hoeft dus maar één keer opgeruimd en <a class="ul" href="/woning-klaarmaken-voor-fotos">klaargezet</a> te worden. Zo werk ik <a class="ul" href="/voor-makelaars">voor makelaars</a>.'],
      ['Kan de video op Funda?', 'Ja, vanaf pakket Zilver kan de makelaar een video toevoegen. Volgens <a class="ul" href="https://www.funda.nl/voormakelaars/artikel-makelaar/het-belang-van-een-volledige-presentatie/" target="_blank" rel="noopener">Funda</a> worden woningvideo’s daar gemiddeld voor 78% uitgekeken. Zoekers gebruiken ze om de sfeer te ervaren en te bepalen of ze willen bezichtigen.'],
      ['Waarom ook een staande versie?', 'Op een telefoon vult staand beeld het hele scherm. Daarom krijg je naast de liggende video ook een staande versie.']],
    thumbs: [['egelantiersstraat-03', 'Egelantiersstraat, Amsterdam', 'Woonkamer met vide in een grachtenpand aan de Egelantiersstraat'],
      ['larikslaan-02', 'Larikslaan 33, Amsterdam', 'Slaapkamer met uitzicht op het water aan de Larikslaan'],
      ['valeriusterras-10', 'Valeriusterras, Amsterdam', 'Woonkamer in een nieuwbouwappartement aan het Valeriusterras']],
    example: null, // bijvoorbeeld { kind: 'video', src: 'https://player.vimeo.com/video/…', title: '…' }
  },
  {
    slug: 'dronefotografie', crumb: 'Dronefotografie', service: 'Dronefotografie en dronevideo', serviceType: 'Dronefotografie en dronevideo van woningen',
    title: 'Dronefotografie voor woningen in Haarlem · Freek Wennekers',
    description: 'Dronefoto’s en dronevideo van woningen in Haarlem, Amsterdam en omstreken: de tuin, de ligging en de omgeving vanuit de lucht. In één afspraak met de foto’s.',
    h1: 'Dronefotografie en dronevideo voor woningen in Haarlem en omstreken.',
    lead: 'Vanuit de lucht laat je zien wat je vanaf de straat niet ziet: de tuin, de ligging en het groen of water eromheen. Ik maak de dronebeelden in dezelfde afspraak als de foto’s.',
    hero: ['tjalk-01', 'Vrijstaande villa aan de Tjalk in Amstelveen, van bovenaf gefotografeerd'],
    get: ['Dronefoto’s van de woning, de tuin en de omgeving.',
      'Dronebeelden in de woningvideo, liggend en staand.',
      'Alles binnen 3 werkdagen, samen met de andere foto’s.'],
    qa: [['Wanneer hebben dronebeelden meerwaarde?', 'Bij vrijstaande woningen en villa’s, zoals deze in <a class="ul" href="/vastgoedfotograaf-amstelveen">Amstelveen</a>, bij woningen aan het water of met een grote tuin, en overal waar de ligging een verkoopargument is.'],
      ['Mag je overal met een drone vliegen?', 'Nee. Rond Schiphol gelden strenge regels voor drones, en die verschillen per plek, ook in <a class="ul" href="/vastgoedfotograaf-haarlem">Haarlem</a> en <a class="ul" href="/woningfotografie-amsterdam">Amsterdam</a>. Per adres bekijk ik vooraf wat er mogelijk is.'],
      ['Wat is er sinds 26 november 2026 veranderd rond Schiphol?', 'Het luchtruim rond de luchthaven is verdeeld in zones. In sommige zones mag een drone vliegen zonder toestemming vooraf van de luchtverkeersleiding. Dichter bij de luchthaven en de start- en landingsroutes blijven de voorwaarden strenger. Bron: <a class="ul" href="https://www.lvnl.nl/diensten/drone-aanvragen-in-ctrs-per-26-november-2026" target="_blank" rel="noopener">LVNL</a>.'],
      ['Mag een makelaar een drone gebruiken?', 'Ja, als de vlucht aan de regels voldoet. Wie een drone met camera heeft, moet zich bij de <a class="ul" href="https://www.rdw.nl/drone/exploitantnummer-aanvragen" target="_blank" rel="noopener">RDW</a> registreren als exploitant, en rond vliegvelden gelden aparte zones.'],
      ['Kan het samen met foto’s en video?', 'Ja. Dronebeelden maak ik in dezelfde afspraak als de foto’s en de <a class="ul" href="/vastgoedvideo">woningvideo</a>, en ze kunnen ook in die video.']],
    thumbs: [['tjalk-47', 'Tjalk, Amstelveen', 'Tuin van een villa aan de Tjalk, van bovenaf gefotografeerd'],
      ['larikslaan-03', 'Larikslaan 33, Amsterdam', 'Achtergevel en tuin van een moderne villa aan de Larikslaan'],
      ['deschulp-03', 'De Schulp 9, Amstelveen', 'Moderne villa aan De Schulp, vanaf de straat']],
    example: null,
  },
  {
    slug: '360-graden-tour', crumb: '360°-tour', service: '360°-tour', serviceType: '360°-fotografie en virtuele tour van woningen',
    title: '360°-tour voor woningen in Haarlem · Freek Wennekers',
    description: 'Een 360°-tour van de woning voor makelaars in Haarlem, Amsterdam en omstreken: kopers lopen zelf door de woning. In één afspraak met de foto’s.',
    h1: '360°-tour en virtuele rondleiding voor woningen in Haarlem en omstreken.',
    lead: 'Met een 360°-tour lopen kopers zelf door de woning, wanneer het hun uitkomt. Ik maak de tour in dezelfde afspraak als de foto’s en lever hem binnen 3 werkdagen op.',
    hero: ['peppinghof-01', 'Woonkeuken met daklichten aan de Peppinghof in Abcoude'],
    get: ['360°-foto’s van de ruimtes, gekoppeld tot een virtuele tour.',
      'Een tour die je online bij de woning plaatst.',
      'Binnen 3 werkdagen klaar, samen met de foto’s.'],
    qa: [['Wat is het verschil tussen een 360°-foto en een virtuele tour?', 'Een 360°-foto toont één ruimte in alle richtingen. In een virtuele tour zijn die foto’s aan elkaar gekoppeld, zodat je van ruimte naar ruimte loopt.'],
      ['Voor welke woningen is een tour handig?', 'Voor kopers die van verder weg komen of eerst online rondkijken, voor <a class="ul" href="/nieuwbouw">nieuwbouw</a>, en voor woningen waarin de indeling het verhaal vertelt.'],
      ['Kan een 360°-tour op Funda?', 'Ja, vanaf pakket Zilver. Voor een complete presentatie vraagt Funda vier 360°-foto’s of een 3D-tour. Wat er nog meer meetelt, lees je bij <a class="ul" href="/hoger-op-funda">hoger op Funda</a>.'],
      ['Levert een tour betere bezichtigingen op?', 'Volgens <a class="ul" href="https://www.funda.nl/voormakelaars/artikel-makelaar/het-belang-van-een-volledige-presentatie/" target="_blank" rel="noopener">Funda</a> wel: zoekers zien vooraf beter of de woning bij ze past, en daardoor neemt de kwaliteit van de aanvragen toe.'],
      ['Waarom gebruiken expats een 360°-tour?', 'Kopers die nog in het buitenland wonen of niet snel kunnen langskomen, lopen met een tour toch door de woning, voordat ze een bezichtiging plannen.'],
      ['Kan het samen met een plattegrond?', 'Ja. Het <a class="ul" href="/nen-2580-meetrapport">NEN 2580-meetrapport</a> met 2D- en 3D-plattegronden maak ik in dezelfde afspraak.']],
    thumbs: [['egelantiersstraat-13', 'Egelantiersstraat, Amsterdam', 'Open keuken en eethoek in een grachtenpand aan de Egelantiersstraat'],
      ['valeriusterras-01', 'Valeriusterras, Amsterdam', 'Woonkamer met trap in een nieuwbouwappartement aan het Valeriusterras'],
      ['peppinghof-03', 'Peppinghof 24, Abcoude', 'Woonkamer met tuindeuren aan de Peppinghof']],
    example: null,
  },
  {
    slug: 'nen-2580-meetrapport', crumb: 'NEN 2580 inmeten', service: 'NEN 2580 inmeten', serviceType: 'NEN 2580-meetrapport en plattegronden',
    title: 'NEN 2580 inmeten in Haarlem · Meetrapport | Freek Wennekers',
    description: 'Woning laten inmeten volgens NEN 2580 in Haarlem, Amsterdam en omstreken: meetrapport met 2D- en 3D-plattegronden, in één afspraak met de foto’s.',
    h1: 'NEN 2580 inmeten: meetrapport en plattegronden in Haarlem en omstreken.',
    lead: 'Ik meet de woning in volgens NEN 2580 en lever een meetrapport met 2D- en 3D-plattegronden. Dat gebeurt in dezelfde afspraak als de foto’s, en binnen 3 werkdagen heb je alles.',
    hero: ['valeriusterras-07', 'Open woonkeuken in een nieuwbouwappartement aan het Valeriusterras in Amsterdam'],
    get: ['Een meetrapport met de gebruiksoppervlakte van de woning.',
      '2D-plattegronden van de woning.',
      '3D-plattegronden die de indeling in één oogopslag laten zien.',
      'Alles binnen 3 werkdagen, samen met de foto’s.'],
    qa: [['Wat is NEN 2580?', 'NEN 2580 is de Nederlandse norm voor het meten van oppervlakten en inhouden van gebouwen. Hij legt vast wat wel en niet meetelt als gebruiksoppervlakte.'],
      ['Wat is het verschil met de meetinstructie van makelaars?', 'De branchebrede meetinstructie is gebaseerd op NEN 2580 en wijkt op twee punten af. Ze splitst de oppervlakte binnen in wonen en overige inpandige ruimte, en rekent dragende binnenwanden mee. De versie van juli 2019 staat bij de <a class="ul" href="https://www.nvm.nl/wonen/verkopen/meetinstructie/" target="_blank" rel="noopener">NVM</a>.'],
      ['Wat telt mee als gebruiksoppervlakte wonen?', 'Volgens de meetinstructie onder meer de woonkamer, slaapkamers, keuken, badkamer, toilet, gang en vaste kasten. Vloer waar het lager is dan 1,50 meter telt niet mee, behalve onder een trap. Een vide of trapgat van 4 m² of groter telt ook niet mee.'],
      ['Tellen een zolder, kelder of garage mee?', 'Een kelder of aangebouwde garage die alleen als berging geschikt is, valt onder overige inpandige ruimte en niet onder wonen. Dat geldt ook voor een zolder zonder vaste trap of met minder dan 0,5 m² raam. Een losstaande schuur is externe bergruimte.'],
      ['Telt een balkon of dakterras mee?', 'Niet als woonoppervlakte. Een balkon, dakterras, veranda of carport is gebouwgebonden buitenruimte en wordt apart gemeten.'],
      ['Waarom staat er in de BAG een andere oppervlakte?', 'De BAG telt wonen en overige inpandige ruimte bij elkaar op. In een advertentie staan die zoveel mogelijk apart. Daardoor kan de BAG hoger uitkomen dan de woonoppervlakte op Funda.'],
      ['Krijg ik ook plattegronden?', 'Ja, in 2D en 3D, als losse bestanden. Ze komen uit dezelfde meting als het meetrapport. Meer lees je bij <a class="ul" href="/plattegrond-laten-maken">plattegrond laten maken</a>.'],
      ['Is een NEN 2580-meetrapport verplicht?', 'De manier van meten ligt vast voor makelaars die bij de NVM zijn aangesloten: zij volgen verplicht de branchebrede meetinstructie. Met een meetrapport laat je zien hoe er is gemeten en wat de uitkomst is.'],
      ['Waarom een woning laten inmeten?', 'Met een meetrapport vermeld je de gebruiksoppervlakte eenduidig, bijvoorbeeld op Funda. Zo weten kopers precies hoeveel vierkante meter ze krijgen.'],
      ['Waarom is de meetinstructie belangrijk voor makelaars?', 'NVM-makelaars vermelden de gebruiksoppervlakte volgens de meetinstructie. In 2018 oordeelde de Hoge Raad dat kopers daarop mogen vertrouwen; een makelaar die anders meet, kan aansprakelijk zijn voor de schade.']],
    thumbs: [['egelantiersstraat-16', 'Egelantiersstraat, Amsterdam', 'Keuken met kookeiland in een grachtenpand aan de Egelantiersstraat'],
      ['larikslaan-04', 'Larikslaan 33, Amsterdam', 'Keuken met kookeiland in een moderne villa aan de Larikslaan'],
      ['deschulp-01', 'De Schulp 9, Amstelveen', 'Keuken met raam over de volle breedte aan De Schulp']],
    example: null, // bijvoorbeeld { kind: 'image', file: 'img/voorbeeld-plattegrond-1200.webp', alt: '…' }
  },
];

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = s => s.replace(/<[^>]+>/g, '');
const srcset = f => `img/${f}-640.webp 640w, img/${f}-1200.webp 1200w, img/${f}-1800.webp 1800w`;

const CSS = `
@font-face{font-family:"Switzer";src:url(fonts/switzer-400.woff2) format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Switzer";src:url(fonts/switzer-500.woff2) format("woff2");font-weight:500;font-display:swap}
:root{--bg:#F7F6F2;--bg-2:#ECE9E3;--ink:#131312;--ink-2:#55514B;--ink-3:#736E67;--line:#DEDAD2;--sans:"Switzer","Helvetica Neue",Helvetica,Arial,sans-serif;--max:1280px;--pad:clamp(18px,3vw,40px);--gap:clamp(14px,1.8vw,26px);--out:cubic-bezier(.16,1,.3,1);--soft:cubic-bezier(.4,0,.2,1);color-scheme:light}
*,*::before,*::after{box-sizing:border-box}
html{background:var(--bg);-webkit-text-size-adjust:100%;text-size-adjust:100%;scroll-behavior:smooth;scroll-padding-top:72px}
body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.55 var(--sans);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
@media (min-width:1024px){body{font-size:17px}}
img{display:block;max-width:100%;height:auto}
a{color:inherit;text-decoration:none}
h1,h2,h3,p,ol,ul,figure{margin:0}
ol,ul{padding:0;list-style:none}
::selection{background:var(--ink);color:var(--bg)}
:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
.nw{white-space:nowrap}
.wrap{width:100%;max-width:var(--max);margin-inline:auto;padding-inline:var(--pad)}
.skip{position:absolute;left:var(--pad);top:-64px;z-index:200;background:var(--ink);color:var(--bg);padding:12px 16px;font-size:14px}
.skip:focus{top:12px}
.sig{display:block;height:30px;aspect-ratio:1004/186;background:currentColor;-webkit-mask:url(logo.png) left center/contain no-repeat;mask:url(logo.png) left center/contain no-repeat}
.ul{background:linear-gradient(currentColor,currentColor) 0 100%/100% 1px no-repeat;padding-bottom:2px;transition:background-size .55s var(--out)}
.ul:hover{background-size:0 1px;background-position:100% 100%}
.btn{display:inline-flex;align-items:center;height:46px;padding:0 20px;background:var(--ink);color:var(--bg);font-size:15px;font-weight:500;white-space:nowrap;transition:background .3s var(--soft)}
.btn:hover{background:#35332f}
nav a{background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;padding-bottom:2px;transition:background-size .5s var(--out)}
nav a:hover{background-size:100% 1px}
.bar{position:sticky;top:0;z-index:60;background:rgba(247,246,242,.92);background:color-mix(in srgb,var(--bg) 88%,transparent);-webkit-backdrop-filter:saturate(1.3) blur(14px);backdrop-filter:saturate(1.3) blur(14px);box-shadow:0 1px 0 var(--line)}
.bar .wrap{display:flex;align-items:center;justify-content:space-between;gap:24px;height:56px}
.bar .sig{height:24px}
.bar nav{display:flex;align-items:center;gap:24px;font-size:14px}
.bar nav .nb{margin:-7px 0;padding:7px 13px;background:var(--ink);color:var(--bg);transition:background .3s var(--soft)}
.bar nav .nb:hover,.bar nav .nb[aria-current=page]{background:#35332f}
.c-intro .btn{justify-self:start;margin-top:8px}
@media (max-width:560px){.bar nav{gap:18px}nav .opt{display:none}.bar .sig{height:22px}}
.hero{padding-top:clamp(40px,6vw,88px);padding-bottom:clamp(40px,5vw,64px)}
.crumbs ol{display:flex;flex-wrap:wrap;gap:8px;font-size:14px;color:var(--ink-3)}
.crumbs li+li::before{content:"/";margin-right:8px;color:var(--line)}
.crumbs a{color:var(--ink)}
.display{font-size:clamp(32px,4.2vw,62px);font-weight:500;line-height:1.02;letter-spacing:-.04em;text-wrap:balance}
.hero h1{max-width:17em;margin-top:clamp(28px,4vw,56px)}
.lead{max-width:46ch;margin-top:clamp(18px,2vw,26px);color:var(--ink-2);font-size:clamp(17px,1.35vw,20px);line-height:1.5;text-wrap:pretty}
.cta{display:flex;flex-wrap:wrap;align-items:center;gap:10px 22px;margin-top:clamp(24px,3vw,36px);font-size:15px;font-weight:500}
.hero-img{margin-top:clamp(40px,5vw,72px)}
.hero-img img{width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:6px;background:var(--bg-2)}
@media (min-width:900px){.hero-img img{aspect-ratio:21/9}}
.sec{padding-top:clamp(56px,7vw,104px)}
.split{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:var(--gap);row-gap:18px;align-items:start;padding-top:16px;border-top:1px solid var(--ink)}
.split>.label{grid-column:1/span 3;font-size:14px;font-weight:500;line-height:1.2}
.split>:not(.label){grid-column:4/-1}
@media (max-width:860px){.split>.label,.split>:not(.label){grid-column:1/-1}.split{row-gap:28px}}
.list{display:grid;gap:12px;max-width:60ch}
.list li{position:relative;padding-left:22px;font-size:clamp(17px,1.35vw,20px);line-height:1.45;letter-spacing:-.01em}
.list li::before{content:"";position:absolute;left:0;top:.62em;width:8px;height:1px;background:var(--ink)}
.flow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--gap)}
.flow li{display:grid;gap:10px;align-content:start;padding-top:14px;border-top:1px solid var(--line)}
.flow b{font-size:13px;font-weight:500;color:var(--ink-3);font-variant-numeric:tabular-nums}
.flow p{font-size:15px;line-height:1.5;color:var(--ink-2);text-wrap:pretty}
@media (max-width:1000px){.flow{grid-template-columns:1fr 1fr;row-gap:28px}}
@media (max-width:520px){.flow{grid-template-columns:1fr}}
.qa{display:grid;gap:28px;max-width:62ch}
.qa h3{font-size:clamp(18px,1.4vw,21px);font-weight:500;letter-spacing:-.015em;line-height:1.3}
.qa p{margin-top:8px;color:var(--ink-2);text-wrap:pretty}
.example video,.example iframe,.example img{width:100%;aspect-ratio:16/9;border:0;border-radius:6px;background:var(--bg-2)}
.thumbs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--gap)}
.thumbs a{display:grid;gap:10px}
.thumbs img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:6px;background:var(--bg-2);transition:transform 1.8s var(--out)}
.thumbs a:hover img{transform:scale(1.02)}
.thumbs span{font-size:14px;color:var(--ink-3)}
.thumbs-more{margin-top:20px;font-size:15px;font-weight:500}
@media (max-width:640px){.thumbs{grid-template-columns:1fr 1fr}.thumbs a:nth-child(3){display:none}}
.svcs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px var(--gap)}
.svcs a{font-size:clamp(17px,1.35vw,20px);font-weight:500;letter-spacing:-.015em}
.svcs p{margin-top:4px;font-size:15px;color:var(--ink-3)}
@media (max-width:560px){.svcs{grid-template-columns:1fr}}
.cbox{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:36px clamp(32px,5vw,72px);padding:clamp(28px,4vw,56px);border-radius:16px;background:#fff}
.c-intro{flex:1 1 300px;max-width:30rem;display:grid;gap:14px}
.c-intro .display{font-size:clamp(28px,3vw,44px);letter-spacing:-.035em;line-height:1.06}
.note{color:var(--ink-2);max-width:40ch;text-wrap:pretty}
.c-ways{flex:0 1 auto;min-width:0;display:grid;gap:28px}
.way{display:grid;gap:4px}
.way .k{font-size:13px;color:var(--ink-3)}
.way a{justify-self:start;font-size:clamp(19px,1.7vw,24px);font-weight:500;letter-spacing:-.02em;overflow-wrap:anywhere}
.foot{margin-top:clamp(88px,10vw,150px)}
.foot .wrap>div{display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px;padding:24px 0 calc(28px + env(safe-area-inset-bottom));border-top:1px solid var(--ink);font-size:13px;color:var(--ink-3)}
.foot .sig{height:24px;margin-right:auto;color:var(--ink)}
.foot a{color:var(--ink);font-weight:500}
`.trim().replace(/\n/g, '\n');

function page(p) {
  const url = `${SITE}/${p.slug}`, B = `${SITE}/#bedrijf`;
  const heroUrl = `${SITE}/img/${p.hero[0]}-1800.webp`, ogUrl = `${SITE}/og/${p.slug}.jpg`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: p.title, description: p.description, inLanguage: 'nl-NL',
      isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${url}#dienst` }, breadcrumb: { '@id': `${url}#kruimelpad` },
      primaryImageOfPage: heroUrl, dateModified: MODIFIED },
    { '@type': 'BreadcrumbList', '@id': `${url}#kruimelpad`, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: p.crumb, item: url }] },
    { '@type': 'Service', '@id': `${url}#dienst`, name: p.service, serviceType: p.serviceType, description: p.description, url,
      image: heroUrl, provider: { '@id': B }, areaServed: AREAS.map(([t, n]) => ({ '@type': t, name: n })) },
    { '@type': 'LocalBusiness', '@id': B, name: NAME, url: `${SITE}/`, telephone: TEL, email: MAIL,
      address: { '@type': 'PostalAddress', addressLocality: 'Haarlem', addressRegion: 'Noord-Holland', addressCountry: 'NL' } },
    { '@type': 'FAQPage', '@id': `${url}#vragen`, url, inLanguage: 'nl-NL', mainEntity: p.qa.map(([q, a]) => ({
      '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) },
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: NAME, inLanguage: 'nl-NL' },
  ] };
  const ldJson = JSON.stringify(ld).replace(/</g, '\\u003c');
  const example = !p.example ? '' : `
    <section class="sec wrap" aria-labelledby="h-voorbeeld">
      <div class="split">
      <h2 class="label" id="h-voorbeeld">Voorbeeld</h2>
      <div class="example">${p.example.kind === 'video'
        ? `<iframe src="${esc(p.example.src)}" title="${esc(p.example.title)}" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`
        : `<img src="${esc(p.example.file)}" alt="${esc(p.example.alt)}" loading="lazy" decoding="async">`}</div>
      </div>
    </section>
`;
  const others = SERVICES.filter(s => s.href !== `/${p.slug}`);
  return `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<meta name="color-scheme" content="only light">
<meta name="theme-color" content="#F7F6F2">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="icon" href="favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="nl_NL">
<meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:image" content="${ogUrl}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.description)}">
<meta name="twitter:image" content="${ogUrl}">
<link rel="preload" href="fonts/switzer-500.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/switzer-400.woff2" as="font" type="font/woff2" crossorigin>
<script type="application/ld+json">${ldJson}</script>
<style>
/* dienstpagina: zelfde letters, kleuren en raster als de homepage; gemaakt door tools/build-pages.mjs */
${CSS}
</style>
</head>
<body>
<a class="skip" href="#inhoud">Naar de inhoud</a>

<header class="bar" id="top">
  <div class="wrap">
    <a href="/" aria-label="${NAME}, naar de homepage"><i class="sig" aria-hidden="true"></i></a>
    <nav aria-label="Hoofdmenu"><a href="/#diensten">Diensten</a><a href="/#werk">Werk</a><a class="opt" href="/#over">Over</a><a class="opt" href="#contact">Contact</a><a class="nb" href="/boeken">Boeken</a></nav>
  </div>
</header>

<main id="inhoud">
  <section class="hero wrap" aria-labelledby="h-pagina">
    <nav class="crumbs" aria-label="Kruimelpad"><ol><li><a class="ul" href="/">Home</a></li><li aria-current="page">${p.crumb}</li></ol></nav>
    <h1 class="display" id="h-pagina">${p.h1}</h1>
    <p class="lead">${p.lead}</p>
    <div class="cta"><a class="btn" href="/boeken">Boek een opname</a><a class="ul" href="tel:${TEL}">${TEL_TXT}</a></div>
    <figure class="hero-img"><img src="img/${p.hero[0]}-1200.webp" srcset="${srcset(p.hero[0])}" sizes="(min-width: 1280px) 1200px, 100vw" alt="${esc(p.hero[1])}" fetchpriority="high" decoding="async"></figure>
  </section>

  <section class="sec wrap" aria-labelledby="h-krijgt">
    <div class="split">
    <h2 class="label" id="h-krijgt">Wat je krijgt</h2>
    <ul class="list">
${p.get.map(t => `      <li>${t}</li>`).join('\n')}
    </ul>
    </div>
  </section>

  <section class="sec wrap" aria-labelledby="h-werkwijze">
    <div class="split">
    <h2 class="label" id="h-werkwijze">Zo werkt het</h2>
    <ol class="flow">
${FLOW.map((t, i) => `      <li><b>${String(i + 1).padStart(2, '0')}</b><p>${t}</p></li>`).join('\n')}
    </ol>
    </div>
  </section>

  <section class="sec wrap" aria-labelledby="h-weten">
    <div class="split">
    <h2 class="label" id="h-weten">Goed om te weten</h2>
    <div class="qa">
${p.qa.map(([q, a]) => `      <div><h3>${q}</h3><p>${a}</p></div>`).join('\n')}
    </div>
    </div>
  </section>
${example}
  <section class="sec wrap" aria-labelledby="h-portfolio">
    <div class="split">
    <h2 class="label" id="h-portfolio">Uit het portfolio</h2>
    <div>
      <div class="thumbs">
${p.thumbs.map(([f, cap, alt]) => `        <a href="/portfolio#${f.split('-')[0]}"><img src="img/${f}-640.webp" srcset="img/${f}-640.webp 640w, img/${f}-1200.webp 1200w" sizes="(min-width: 1280px) 290px, (min-width: 861px) 23vw, (min-width: 641px) 31vw, 46vw" alt="${esc(alt)}" loading="lazy" decoding="async"><span>${cap}</span></a>`).join('\n')}
      </div>
      <p class="thumbs-more"><a class="ul" href="/#werk">Bekijk alle woningen in het portfolio</a></p>
    </div>
    </div>
  </section>

  <section class="sec wrap" aria-labelledby="h-diensten">
    <div class="split">
    <h2 class="label" id="h-diensten">Andere diensten</h2>
    <ul class="svcs">
${others.map(s => `      <li><a class="ul" href="${s.href}">${s.name}</a><p>${s.text}</p></li>`).join('\n')}
    </ul>
    </div>
  </section>

  <section class="sec wrap" id="contact" aria-labelledby="h-contact" data-nosnippet>
    <div class="split">
    <h2 class="label" id="h-contact">Contact</h2>
    <div class="cbox">
      <div class="c-intro"><p class="display">Opname boeken?</p><p class="note">Vul het formulier in, dan plan ik de afspraak direct met de verkoper. Bellen of mailen kan ook als je nog aan het oriënteren bent.</p><a class="btn" href="/boeken">Boek een opname</a></div>
      <div class="c-ways">
        <div class="way"><span class="k">E-mail</span><a class="ul" href="mailto:${MAIL}">${MAIL}</a></div>
        <div class="way"><span class="k">Telefoon</span><a class="ul" href="tel:${TEL}">${TEL_TXT}</a></div>
      </div>
    </div>
    </div>
  </section>
</main>

<footer class="foot">
  <div class="wrap" data-nosnippet><div>
    <i class="sig" aria-hidden="true"></i>
    <span>© 2026 ${NAME}</span>
    <span>Haarlem · KvK ${KVK}</span>
    <a class="ul" href="${LINKEDIN}" rel="me noopener" target="_blank">LinkedIn</a>
    <a class="ul" href="llms.txt">llms.txt</a>
    <a class="ul" href="#top">Naar boven</a>
  </div></div>
</footer>
</body>
</html>
`;
}

// ===== Nieuwe pagina's (boeken, lokale pagina's): zelfde stijl, meer bouwstenen =====
// Teksten in PAGES2. Links schrijf je als [tekst](/pad): bestaat de pagina nog niet, dan blijft alleen de tekst staan.
// Op de site staan bewust geen prijzen.
const TEL_NL = '06 28 18 65 51';

const PACKAGES = [
  { id: 'meting', name: 'Basis', text: 'Foto’s en inmeten volgens NEN 2580, met meetrapport en 2D- en 3D-plattegrond.', short: 'Foto’s en inmeten volgens NEN 2580' },
  { id: 'alles', name: 'Compleet', text: 'Alles uit Basis, plus video (liggend en staand) en een 360°-tour.', short: 'Basis plus video en een 360°-tour' },
  { id: 'fotos', name: 'Alleen foto’s', text: 'Interieur- en exterieurfoto’s, zelf nabewerkt en klaar voor Funda. Voor als je al een inmeter of plattegrond hebt.', short: 'Foto’s, zonder inmeten' },
];
// Portfoliopagina: alle foto's per woning, in rijen. [nummer, bijschrift, alt]
const PORTFOLIO = [
  { k: 'schotersingel', name: 'Schotersingel 67E', place: 'Haarlem',
    text: 'Woning in een herenhuis uit 1906, aan de singel. De ronde erker haalt het groen en het water naar binnen. Meer over mijn werk als [vastgoedfotograaf in Haarlem](/vastgoedfotograaf-haarlem).',
    rows: [[[7, 'Woonkamer met ronde erker']], [[11, 'Uitzicht op groen en water'], [61, 'Voorgevel uit 1906']]] },
  { k: 'tjalk', name: 'Tjalk', place: 'Amstelveen',
    text: 'Vrijstaande villa met tuin. Buiten bij schemering en vanuit de lucht, binnen bij daglicht. De luchtfoto’s zijn gemaakt met een drone: zie [dronefotografie](/dronefotografie).',
    rows: [[[45, 'Villa en tuin bij schemering']], [[43, 'Voorgevel bij schemering'], [1, 'Villa vanuit de lucht']], [[5, 'Eethoek met hoog plafond'], [6, 'Keuken aan de tuin'], [25, 'Slaapkamer']], [[15, 'Terras en tuin'], [47, 'Tuin vanuit de lucht']]] },
  { k: 'valeriusterras', name: 'Valeriusterras', place: 'Amsterdam',
    text: 'Appartementen in het nieuwbouwproject The One Floors, met veel hout en lichte kleuren. Lees ook hoe ik [nieuwbouw en modelwoningen](/nieuwbouw) fotografeer.',
    rows: [[[7, 'Woonkeuken met kookeiland']], [[1, 'Woonkamer met houten trap'], [10, 'Woonkamer met visgraatvloer']], [[17, 'Keuken met bar'], [18, 'Uitzicht op het dakterras']], [[11, 'Slaapkamer met openslaande deuren'], [12, 'Vrijstaand bad'], [19, 'Voordeuren']]] },
  { k: 'larikslaan', name: 'Larikslaan 33', place: 'Amsterdam',
    text: 'Moderne villa aan het water. De buitenfoto’s zijn gemaakt bij schemering, met het licht binnen aan.',
    rows: [[[1, 'Voorgevel bij schemering']], [[2, 'Slaapkamer met uitzicht op het water'], [3, 'Achtergevel en tuin']], [[4, 'Keuken met kookeiland'], [5, 'Trap en gang'], [6, 'Zicht op het trappenhuis']]] },
  { k: 'egelantiersstraat', name: 'Egelantiersstraat', place: 'Jordaan, Amsterdam',
    text: 'Pand in de Jordaan met een vide, een stalen trap en een binnenplaats. Meer over [woningfotografie in Amsterdam](/woningfotografie-amsterdam).',
    rows: [[[3, 'Woonkamer met vide en stalen trap']], [[1, 'Zithoek onder de hoge ramen'], [5, 'Woonkamer met hangende haard']], [[13, 'Open keuken en eethoek'], [16, 'Keuken met kookeiland'], [17, 'Kookeiland met barkrukken']], [[29, 'Zitkamer aan de binnenplaats'], [33, 'Binnenplaats'], [43, 'Slaapkamer']]] },
  { k: 'peppinghof', name: 'Peppinghof 24', place: 'Abcoude',
    text: 'Woning met een open keuken onder een dakraam en deuren naar de tuin.',
    rows: [[[1, 'Woonkeuken met dakraam']], [[2, 'Keuken met lang kookeiland'], [3, 'Woonkamer met tuindeuren']]] },
  { k: 'deschulp', name: 'De Schulp 9', place: 'Amstelveen',
    text: 'Moderne villa met een binnenzwembad. Meer over mijn werk als [vastgoedfotograaf in Amstelveen](/vastgoedfotograaf-amstelveen).',
    rows: [[[3, 'Villa vanaf de straat']], [[1, 'Keuken met raam over de volle breedte'], [2, 'Binnenzwembad']]] },
];
const pnr = (k, n) => `${k}-${String(n).padStart(2, '0')}`;
// maat uit de webp zelf (VP8, VP8L of VP8X)
const maat = f => { const b = readFileSync(join(ROOT, 'img', `${f}-1200.webp`)), t = b.toString('latin1', 12, 16);
  if (t === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  if (t === 'VP8L') { const v = b.readUInt32LE(21); return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]; }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]; };
const breedtes = f => [640, 1200, 1800].filter(w => existsSync(join(ROOT, 'img', `${f}-${w}.webp`)));
const galRij = (w, rij) => {
  const fs = rij.map(([n, cap]) => { const f = pnr(w.k, n), [b, h] = maat(f); return { f, cap, b, h, r: b / h }; });
  const som = fs.reduce((t, x) => t + x.r, 0);
  return `      <div class="gr">${fs.map(x => { const d = x.r / som; return `<figure style="flex:${x.r.toFixed(3)} 1 0"><img src="img/${x.f}-1200.webp" srcset="${breedtes(x.f).map(q => `img/${x.f}-${q}.webp ${q}w`).join(', ')}" sizes="(min-width: 1280px) ${Math.round(890 * d)}px, (min-width: 861px) ${Math.round(72 * d)}vw, (min-width: 641px) ${Math.round(94 * d)}vw, 92vw" width="${x.b}" height="${x.h}" alt="${esc(`${x.cap}, ${w.name} in ${w.place}`)}" loading="lazy" decoding="async"><figcaption>${x.cap}</figcaption></figure>`; }).join('')}</div>`;
};
const GOOGLE = 'https://www.google.com/maps?cid=1004552734545615995';
// zelfde reviews als op de homepage; niets toevoegen zonder bevestiging van Freek
const REVIEWS = [
  ['We hebben de samenwerking met deze fotograaf altijd als ontzettend prettig ervaren. Zijn stijl en bewerkingen zijn prachtig, en ook de planning en communicatie verlopen altijd heel fijn en soepel. Hij denkt goed mee, komt afspraken na en zorgt voor een ontspannen sfeer. Absoluut een aanrader!', 'Steven van der Weijden', 'Beëdigd makelaar o.g., Ramón Mossel Makelaardij'],
  ['Goede ervaringen met Freek, vriendelijk, kundig en denkt goed mee.', 'Judith Lezer', 'Ramón Mossel Makelaardij · via Google'],
  ['Perfecte totaaloplossing. Vakkundig op beeld gezet.', 'Nemo Kanne', 'Via Google'],
];
const EXTRAS = [
  { name: '360°-tour', text: 'Interactieve rondleiding door de woning, geschikt voor Funda. Zit al in Compleet.', not: 'alles' },
  { name: 'Dronefoto’s', text: 'Luchtfoto’s van woning, tuin en omgeving.' },
  { name: 'Dronevideo', text: 'Luchtbeelden van woning en omgeving, los of verwerkt in de woningvideo.' },
  { name: 'Detailfoto’s', text: 'Zoals glas-in-lood, paneeldeuren, deurbeslag, rozetten, architraven en een erker.' },
  { name: 'Sleutelservice', text: 'Ik haal de sleutel op en breng hem terug.' },
];

// werkgebied-pagina's en diensten, voor de linklijsten onderaan
const PLACES = [['/vastgoedfotograaf-haarlem', 'Haarlem'], ['/vastgoedfotograaf-heemstede-bloemendaal', 'Heemstede en Bloemendaal'],
  ['/woningfotografie-amsterdam', 'Amsterdam'], ['/vastgoedfotograaf-amstelveen', 'Amstelveen'], ['/vastgoedfotograaf-haarlemmermeer', 'Haarlemmermeer']];
const SERVICES2 = [...SERVICES,
  { href: '/plattegrond-laten-maken', name: 'Plattegrond laten maken', text: '2D en 3D, als losse bestanden voor Funda.' },
  { href: '/nieuwbouw', name: 'Nieuwbouw', text: 'Modelwoningen en opleveringen, per fase.' },
  { href: '/voor-makelaars', name: 'Voor makelaars', text: 'Vaste fotograaf, vaste stijl, één factuur.' }];

const PAGES2 = [
  {
    slug: 'vastgoedfotograaf-haarlem', crumb: 'Vastgoedfotograaf Haarlem',
    title: 'Vastgoedfotograaf Haarlem · Woningfotografie | Freek Wennekers',
    description: 'Vastgoedfotograaf in Haarlem: foto’s, video, 360°-tour en NEN 2580-meetrapport met plattegrond in één afspraak. Voor makelaars, binnen 3 werkdagen klaar.',
    h1: 'Vastgoedfotograaf in Haarlem, van herenhuis tot stadsappartement.',
    lead: 'Haarlem is mijn thuisbasis. Als vastgoedfotograaf en woningfotograaf werk ik in de hele stad. Foto’s, video, een 360°-tour en het NEN 2580-meetrapport maak ik in één afspraak, en binnen 3 werkdagen na de opname heb je alles.',
    facts: ['Ruim 2.400 woningen gefotografeerd', 'Eén vaste fotograaf en stijl', 'Echte foto’s, kloppende maten'],
    hero: ['schotersingel-07', 'Woonkamer met erker in een herenhuis aan de Schotersingel in Haarlem'],
    place: { type: 'City', name: 'Haarlem' },
    service: 'Vastgoedfotografie in Haarlem', serviceType: 'Woningfotografie, vastgoedvideo, 360°-tour en NEN 2580-meetrapport',
    sections: [
      { kind: 'projects', id: 'woningen', label: 'Een woning in Haarlem', items: [
        ['schotersingel-61', 'Voorgevel van een herenhuis uit 1906 aan de Schotersingel in Haarlem', 'Schotersingel 67E', 'Haarlem', 'Woning in een herenhuis uit 1906, aan de singel.'],
        ['schotersingel-11', 'Erker met uitzicht op het water aan de Schotersingel in Haarlem', 'Schotersingel 67E', 'Haarlem', 'De erker, met uitzicht op het groen en het water.'],
        ['schotersingel-07', 'Woonkamer met erker in een herenhuis aan de Schotersingel in Haarlem', 'Schotersingel 67E', 'Haarlem', 'De woonkamer, met het licht uit de erker.']] },
      { kind: 'text', id: 'haarlem', label: 'In Haarlem', paras: [
        'In Haarlem staan veel oudere woningen: herenhuizen, bovenwoningen en jaren-dertigwoningen, vaak met een erker, glas-in-lood of paneeldeuren. Ik laat de ruimte en het licht zien, en de details die een woning haar karakter geven.',
        'Licht, kleur en lijnen bewerk ik. Aan de woning zelf verander ik niets: echte foto’s, kloppende maten.',
        'In dezelfde afspraak meet ik de woning in volgens NEN 2580. Je krijgt het [meetrapport](/nen-2580-meetrapport) met een [2D- en 3D-plattegrond](/plattegrond-laten-maken).'] },
      { kind: 'list', id: 'krijgt', label: 'Wat je krijgt', items: [
        'Foto’s van interieur, exterieur en details, klaar voor Funda.',
        '[Video](/vastgoedvideo), liggend en staand.',
        'Een [360°-tour](/360-graden-tour), waarin kopers zelf door de woning lopen.',
        'Een [NEN 2580-meetrapport](/nen-2580-meetrapport) met 2D- en 3D-plattegrond.',
        'Alles binnen 3 werkdagen na de opname, in één downloadlink.'] },
      { kind: 'reviews', id: 'ervaringen', label: 'Ervaringen' },
      { kind: 'packs', id: 'pakketten', label: 'Pakketten' },
      { kind: 'faq', id: 'weten', label: 'Goed om te weten', qa: [
        ['Werk je alleen in Haarlem?', 'Nee. Vanuit Haarlem werk ik ook in Heemstede, Bloemendaal, Zandvoort, Velsen, Haarlemmermeer, [Amsterdam](/woningfotografie-amsterdam) en [Amstelveen](/vastgoedfotograaf-amstelveen).'],
        ['Voor wie werk je?', 'Voor [makelaars](/voor-makelaars), [ontwikkelaars](/nieuwbouw) en particuliere verkopers. De afspraak plan ik direct met de verkoper.'],
        ['Kan er in Haarlem een drone vliegen?', 'Dat verschilt per adres. Ik bekijk vooraf welke regels er gelden en wat er mogelijk is. Meer over de regels staat bij [dronefotografie](/dronefotografie).'],
        ['Wat kost een vastgoedfotograaf in Haarlem?', 'Dat hangt af van het pakket en van wat je erbij wilt, zoals dronebeelden of een 360°-tour. Stuur het adres en wat je nodig hebt, dan krijg je een vrijblijvende offerte op maat.'],
        ['Hoe maak ik mijn woning klaar voor de foto’s?', 'Ruim op, maak de ramen schoon en laat het licht binnen. In de [checklist voor verkopers](/woning-klaarmaken-voor-fotos) staat per ruimte wat je kunt doen.'],
        ['Hoe snel heb ik alles?', 'Binnen 3 werkdagen na de opname, ook het meetrapport.']] },
      { kind: 'places', id: 'buurt', label: 'Ook in de buurt' },
      { kind: 'services', id: 'diensten', label: 'Diensten' },
    ],
  },
  {
    slug: 'real-estate-photographer', crumb: 'Real estate photographer', lang: 'en',
    title: 'Real Estate Photographer Haarlem & Amsterdam | Freek Wennekers',
    description: 'Property photography in Haarlem, Amsterdam and Amstelveen: photos, video, 360° tour, measurement report and floor plans in one visit. Done in 3 working days.',
    h1: 'Real estate photographer in Haarlem and Amsterdam.',
    lead: 'Photos, video, a 360° tour and a NEN 2580 measurement report with floor plans, all made in one visit. You receive everything within 3 working days after the shoot.',
    facts: ['More than 2,400 homes photographed', 'One photographer, one style', 'Real photos, accurate measurements'],
    hero: ['egelantiersstraat-03', 'Living room with double-height ceiling and steel staircase on Egelantiersstraat, Amsterdam'],
    service: 'Real estate photography', serviceType: 'Property photography, video, 360° tour and NEN 2580 measurement report',
    sections: [
      { kind: 'flow', id: 'how', label: 'How it works', items: [
        'You email or call me with the address and what you need.',
        'I plan the visit directly with the seller.',
        'In one visit I take the photos and measure the home. Video and a 360° tour are made at the same time.',
        'Within 3 working days you receive one download link with everything.'] },
      { kind: 'list', id: 'packages', label: 'Packages', items: [
        'Basic: photos and a measurement report, with 2D and 3D floor plans.',
        'Complete: everything in Basic, plus video (landscape and portrait) and a 360° tour.',
        'Photos only: interior and exterior photos, edited and ready for Funda.',
        'Extras: drone photos, drone video, detail shots and a key service.'] },
      { kind: 'projects', id: 'work', label: 'Recent work', items: [
        ['schotersingel-07', 'Living room with bay window on Schotersingel, Haarlem', 'Schotersingel', 'Haarlem', 'Home in a townhouse from 1906, with a curved bay window.'],
        ['larikslaan-01', 'Modern villa on Larikslaan, Amsterdam, at dusk', 'Larikslaan', 'Amsterdam', 'Modern villa on the water, photographed at dusk.'],
        ['tjalk-15', 'Garden and terrace of a detached villa on Tjalk, Amstelveen', 'Tjalk', 'Amstelveen', 'Detached villa with a large garden.']] },
      { kind: 'text', id: 'dutch', label: 'Selling in the Netherlands', paras: [
        'Most homes in the Netherlands are listed on Funda. According to [Funda](https://www.funda.nl/voormakelaars/artikel-makelaar/het-belang-van-een-volledige-presentatie/), 75% of consumers do not want to view a home if the floor plan is missing. That is why my packages combine photos with floor plans.',
        'The floor area is measured according to NEN 2580, the Dutch standard for measuring buildings. Buyers know exactly how many square metres they get, and your estate agent can use the report for the listing.',
        'I edit light, colour and straight lines. I do not change the home itself.'] },
      { kind: 'faq', id: 'faq', label: 'Good to know', qa: [
        ['How much does a real estate photographer cost?', 'That depends on the package and the extras you choose. Send me the address and what you need, and you receive a quote without obligation.'],
        ['Do I have to be at home during the shoot?', 'No. With the key service I collect the key and bring it back.'],
        ['What is a NEN 2580 measurement report?', 'NEN 2580 is the Dutch standard for measuring floor areas. The report shows the usable floor area of the home and how it was measured.'],
        ['Can you use a drone?', 'That depends on the address. There are strict rules around Schiphol Airport, so I check in advance what is possible.'],
        ['How do I prepare my home?', 'Tidy up, clean the windows, open the curtains and put away personal items such as family photos and mail. Check that all the lights work, and move cars and bins out of sight.'],
        ['Where do you work?', 'In Haarlem, Heemstede, Bloemendaal, Zandvoort, Velsen, Haarlemmermeer, Amsterdam, Amstelveen and Abcoude.']] },
    ],
  },
  {
    slug: 'portfolio', crumb: 'Portfolio',
    title: 'Portfolio vastgoedfotografie · 7 woningen | Freek Wennekers',
    description: 'Voorbeelden van vastgoedfotografie: veertig foto’s van zeven woningen in Haarlem, Amsterdam, Amstelveen en Abcoude, van herenhuis tot nieuwbouw en villa.',
    h1: 'Portfolio: zeven woningen, van herenhuis tot villa.',
    lead: 'Veertig foto’s van woningen in Haarlem, Amsterdam, Amstelveen en Abcoude: interieur, exterieur, schemering en luchtfoto’s. Ik fotografeer en bewerk elke woning zelf.',
    facts: ['Ruim 2.400 woningen gefotografeerd', 'Eén vaste fotograaf en stijl', 'Echte foto’s, kloppende maten'],
    gallery: true,
    sections: [
      { kind: 'gallery', id: 'woningen' },
      { kind: 'services', id: 'diensten', label: 'Diensten' },
    ],
  },
  {
    slug: 'woningfotografie-amsterdam', crumb: 'Woningfotografie Amsterdam',
    title: 'Vastgoedfotograaf Amsterdam · Woningfotografie | Freek Wennekers',
    description: 'Vastgoedfotograaf in Amsterdam: foto’s, video, 360°-tour en NEN 2580-meetrapport in één afspraak. Van Jordaanpand tot villa, binnen 3 werkdagen klaar.',
    h1: 'Woningfotografie in Amsterdam, van Jordaanpand tot villa aan het water.',
    lead: 'Als vastgoedfotograaf werk ik vanuit Haarlem in heel Amsterdam. Foto’s, video, een 360°-tour en het NEN 2580-meetrapport maak ik in één afspraak, en binnen 3 werkdagen na de opname heb je alles.',
    facts: ['Ruim 2.400 woningen gefotografeerd', 'Eén vaste fotograaf en stijl', 'Echte foto’s, kloppende maten'],
    hero: ['egelantiersstraat-01', 'Woonkamer met stalen trap en hoge ramen in een pand aan de Egelantiersstraat in Amsterdam'],
    place: { type: 'City', name: 'Amsterdam' },
    service: 'Woningfotografie in Amsterdam', serviceType: 'Woningfotografie, vastgoedvideo, 360°-tour en NEN 2580-meetrapport',
    sections: [
      { kind: 'projects', id: 'woningen', label: 'Woningen in Amsterdam', items: [
        ['egelantiersstraat-33', 'Binnenplaats met loungebank en bakstenen muur bij een pand aan de Egelantiersstraat in Amsterdam', 'Egelantiersstraat', 'Jordaan, Amsterdam', 'Pand met vide, stalen trap en een binnenplaats.'],
        ['valeriusterras-18', 'Woonkamer met glazen pui naar het terras aan het Valeriusterras in Amsterdam', 'Valeriusterras', 'Amsterdam', 'Nieuwbouwappartement met open keuken en een groot terras.'],
        ['larikslaan-02', 'Slaapkamer met glazen wand en uitzicht op het water aan de Larikslaan in Amsterdam', 'Larikslaan 33', 'Amsterdam', 'Moderne villa aan het water, met veel glas en een open trap.']] },
      { kind: 'text', id: 'amsterdam', label: 'In Amsterdam', paras: [
        'Als woningfotograaf in Amsterdam werk ik in smalle panden met steile trappen, bovenwoningen, nieuwbouwappartementen en villa’s aan de rand van de stad. Ik houd de lijnen recht en laat zien hoe het licht binnenvalt, zodat kopers bij de bezichtiging herkennen wat ze online zagen.',
        'Licht, kleur en lijnen bewerk ik. Aan de woning zelf verander ik niets: echte foto’s, kloppende maten.',
        'In dezelfde afspraak meet ik de woning in volgens NEN 2580. Je krijgt het [meetrapport](/nen-2580-meetrapport) met 2D- en 3D-plattegronden, zodat de vierkante meters in de advertentie kloppen, ook bij appartementen.'] },
      { kind: 'packs', id: 'pakketten', label: 'Pakketten' },
      { kind: 'list', id: 'krijgt', label: 'Wat je krijgt', items: [
        'Foto’s van interieur, exterieur en details, klaar voor Funda.',
        '[Video](/vastgoedvideo), liggend en staand.',
        'Een [360°-tour](/360-graden-tour), handig voor kopers van buiten de stad en expats.',
        'Een [NEN 2580-meetrapport](/nen-2580-meetrapport) met 2D- en 3D-plattegrond.',
        'Alles binnen 3 werkdagen na de opname, in één downloadlink.'] },
      { kind: 'faq', id: 'weten', label: 'Goed om te weten', qa: [
        ['Kom je voor een opname naar Amsterdam?', 'Ja. Vanuit Haarlem werk ik in heel Amsterdam, en ook in [Amstelveen](/vastgoedfotograaf-amstelveen) en Abcoude.'],
        ['Wat kost een vastgoedfotograaf in Amsterdam?', 'Dat hangt af van het pakket en van wat je erbij wilt, zoals dronebeelden of een 360°-tour. Stuur het adres en wat je nodig hebt, dan krijg je een vrijblijvende offerte op maat.'],
        ['Werk je ook voor particuliere verkopers?', 'Ja. Ik werk voor makelaars, ontwikkelaars en particuliere verkopers. Verkoop je de woning zelf, dan boek je de opname gewoon [online](/boeken). Hoe je de woning klaarzet, staat in de [checklist](/woning-klaarmaken-voor-fotos).'],
        ['Tellen een dakterras, balkon of berging mee als woonoppervlakte?', 'Nee. Volgens de [meetinstructie](https://www.nvm.nl/wonen/verkopen/meetinstructie/) zijn een dakterras en een balkon gebouwgebonden buitenruimte. Een losse berging buiten de woning is externe bergruimte. Ze worden apart gemeten. Meer staat bij [NEN 2580 inmeten](/nen-2580-meetrapport).'],
        ['Hoe snel heb ik de foto’s en het meetrapport?', 'Binnen 3 werkdagen na de opname. Alles komt tegelijk, in één downloadlink.'],
        ['Plan je de afspraak zelf met de verkoper?', 'Ja. Geef het adres en het telefoonnummer van de verkoper door, dan plan ik de afspraak zelf.'],
        ['Kan er in Amsterdam een drone vliegen?', 'Op veel plekken in Amsterdam gelden strenge regels voor drones. Per adres bekijk ik vooraf wat er mogelijk is. Lees ook wat er in november 2026 is veranderd bij [dronefotografie](/dronefotografie).']] },
      { kind: 'places', id: 'buurt', label: 'Ook in de buurt' },
      { kind: 'services', id: 'diensten', label: 'Diensten' },
    ],
  },
  {
    slug: 'voor-makelaars', crumb: 'Voor makelaars',
    title: 'Fotograaf voor makelaars · Haarlem en Amsterdam | Freek Wennekers',
    description: 'Vaste fotograaf voor makelaars in Haarlem, Amsterdam en omstreken: foto’s, video, 360°-tour en NEN 2580-meetrapport in één afspraak, binnen 3 werkdagen.',
    h1: 'Fotograaf voor makelaars: één afspraak, alles binnen 3 werkdagen.',
    lead: 'Foto’s, video liggend en staand, een 360°-tour en het NEN 2580-meetrapport met 2D- en 3D-plattegrond maak ik in één afspraak. Ik plan direct met de verkoper, en binnen 3 werkdagen na de opname staat alles klaar, ook het meetrapport.',
    facts: ['Ruim 2.400 woningen gefotografeerd', 'Eén vaste fotograaf en stijl', 'Echte foto’s, kloppende maten'],
    hero: ['larikslaan-01', 'Moderne villa aan de Larikslaan in Amsterdam bij schemering'],
    service: 'Vastgoedfotografie voor makelaars', serviceType: 'Woningfotografie, vastgoedvideo, 360°-tour en NEN 2580-meetrapport voor makelaars',
    sections: [
      { kind: 'flow', id: 'werkwijze', label: 'Zo werkt het', items: [
        'Je [boekt de opname](/boeken) online of belt. Adres en pakket zijn genoeg.',
        'Ik plan de afspraak direct met de verkoper. Jij hoeft niets te regelen.',
        'In één afspraak maak ik foto’s, video, de 360°-tour en het meetrapport.',
        'Binnen 3 werkdagen na de opname staat alles in één downloadlink.'] },
      { kind: 'list', id: 'krijgt', label: 'Wat je krijgt', intro: 'Bij Compleet krijg je, in één downloadlink met vaste mapnamen:', items: [
        '25 tot 40 foto’s, klaar voor Funda.',
        'Video, liggend voor je website en staand voor social media.',
        'Een link naar de 360°-tour.',
        'Het NEN 2580-meetrapport als pdf.',
        '2D- en 3D-plattegronden als losse bestanden.'] },
      { kind: 'projects', id: 'portfolio', label: 'Uit het portfolio', items: [
        ['schotersingel-07', 'Woonkamer met ronde erker in een herenhuis aan de Schotersingel in Haarlem', 'Schotersingel 67E', 'Haarlem', 'Woning in een herenhuis uit 1906, met een ronde erker.'],
        ['egelantiersstraat-16', 'Keuken met kookeiland in een pand aan de Egelantiersstraat in Amsterdam', 'Egelantiersstraat', 'Jordaan, Amsterdam', 'Pand met vide, stalen trap en een binnenplaats.'],
        ['tjalk-15', 'Achtergevel en tuin van een vrijstaande villa aan de Tjalk in Amstelveen', 'Tjalk', 'Amstelveen', 'Vrijstaande villa met grote tuin en tuindeuren.']] },
      { kind: 'text', id: 'stijl', label: 'Vaste fotograaf, vaste stijl', paras: [
        'Als vaste woningfotograaf van je kantoor fotografeer en bewerk ik elke woning zelf. Zo ziet al je aanbod er hetzelfde uit, van het appartement tot de villa, en weet je wat je krijgt.',
        'Heb je meerdere woningen per maand, dan plan ik graag een vaste fotodag met je kantoor. Je krijgt één factuur per maand.'] },
      { kind: 'text', id: 'echt', label: 'Echte foto’s, kloppende maten', paras: [
        'Licht, kleur en lijnen bewerk ik. Aan de woning zelf verander ik niets. Virtual staging doe ik alleen op verzoek, apart en duidelijk als bewerkt aangegeven.',
        'De woning meet ik in volgens NEN 2580, dus de vierkante meters in je advertentie kloppen. Waarom dat voor makelaars telt, lees je bij [NEN 2580 inmeten](/nen-2580-meetrapport).'] },
      { kind: 'reviews', id: 'ervaringen', label: 'Ervaringen' },
      { kind: 'packs', id: 'pakketten', label: 'Pakketten' },
      { kind: 'faq', id: 'weten', label: 'Goed om te weten', qa: [
        ['Hoe snel lever je op?', 'Binnen 3 werkdagen na de opname, ook het meetrapport. Alles komt tegelijk, in één downloadlink met vaste mapnamen.'],
        ['Moet ik zelf bij de opname zijn?', 'Nee. Ik plan de afspraak direct met de verkoper. Met de sleutelservice haal ik de sleutel op en breng ik hem terug.'],
        ['Hoe bereidt de verkoper zich voor?', 'Stuur de checklist [woning klaarmaken voor de foto’s](/woning-klaarmaken-voor-fotos) door. Daarop staat per ruimte wat er klaar moet zijn.'],
        ['Wat kost een fotograaf voor makelaars?', 'Dat hangt af van het pakket en van wat je erbij wilt, zoals dronebeelden of een 360°-tour. Stuur het adres en wat je nodig hebt, dan krijg je een vrijblijvende offerte op maat.'],
        ['In welke plaatsen werk je?', 'In [Haarlem](/vastgoedfotograaf-haarlem), Heemstede, Bloemendaal, Zandvoort, Velsen, Haarlemmermeer, [Amsterdam](/woningfotografie-amsterdam), [Amstelveen](/vastgoedfotograaf-amstelveen) en Abcoude.'],
        ['Kan de plattegrond los op Funda?', 'Ja. Je krijgt de 2D- en 3D-plattegronden als losse bestanden, zodat ze niet tussen de foto’s staan. Bij [hoger op Funda](/hoger-op-funda) lees je waarom dat telt.']] },
      { kind: 'services', id: 'diensten', label: 'Diensten' },
      { kind: 'places', id: 'werkgebied', label: 'Werkgebied' },
    ],
  },
  {
    slug: 'hoger-op-funda', crumb: 'Hoger op Funda',
    title: 'Hoger op Funda: complete woningpresentatie | Freek Wennekers',
    description: 'Hoe Funda sinds 16 september 2026 woningen sorteert, wat compleet betekent en hoe je met foto’s, video, 360°-tour en plattegrond alles uit je pakket haalt.',
    h1: 'Hoger op Funda: zo zet je een woning compleet online.',
    lead: 'Sinds 16 september 2026 kijkt Funda bij de volgorde in de resultaten naar het pakket en naar hoe compleet de woningpresentatie is. Met alles uit één afspraak haal je het meeste uit de eerste dagen.',
    hero: ['tjalk-05', 'Lichte woon- en eetkamer met hoge ramen naar de tuin in een villa aan de Tjalk in Amstelveen'],
    service: 'Complete woningpresentatie voor Funda', serviceType: 'Foto’s, video, 360°-tour en plattegrond voor Funda',
    sections: [
      { kind: 'flow', id: 'volgorde', label: 'De volgorde op Funda', items: [
        'Eerst woningen die in de afgelopen 48 uur met een pakket online zijn gekomen.',
        'Daarna beschikbare woningen, vóór woningen die onder bod staan.',
        'Binnen die groepen telt het pakket: Goud boven Zilver, Zilver boven Brons.',
        'Daarbinnen telt hoe compleet de woningpresentatie is.'],
        after: 'Bron: [Funda voor Makelaars](https://www.funda.nl/voormakelaars/artikel-makelaar/hoe-komt-mijn-object-zo-hoog-mogelijk-in-de-resultatenlijst/), juni en september 2026.' },
      { kind: 'list', id: 'compleet', label: 'Wat Funda compleet noemt', items: [
        'Minstens 10 foto’s.',
        'Vier 360°-foto’s of een 3D-tour.',
        'Een video.',
        'Een losse plattegrond, niet tussen de foto’s.',
        'Ingevulde kenmerken.'],
        after: 'Met het pakket Compleet lever ik de foto’s, de video, de 360°-tour en de losse plattegrond, uit één afspraak. De kenmerken vul je zelf in.' },
      { kind: 'text', id: 'eerste', label: 'De eerste 48 uur', paras: [
        'In de eerste 48 uur met een pakket staat een woning bovenaan, en die kans krijg je maar één keer. Zet de woning daarom pas online als alles binnen is: foto’s, video, tour, plattegrond en kenmerken.',
        'Omdat ik alles binnen 3 werkdagen na de opname aanlever, ook het meetrapport, hoef je niet te kiezen tussen snel en compleet.'] },
      { kind: 'text', id: 'pakket', label: 'Welk Funda-pakket?', paras: [
        'Bij Brons draait het om foto’s en een plattegrond. Zilver en Goud voegen video, 360°-foto’s en een 3D-tour toe.',
        'Basis levert alles voor Brons. Compleet levert ook de video en de 360°-tour, zodat je alles uit Zilver en Goud haalt.'] },
      { kind: 'packs', id: 'pakketten', label: 'Pakketten' },
      { kind: 'faq', id: 'weten', label: 'Goed om te weten', qa: [
        ['Hoe bepaalt Funda de volgorde?', 'Eerst komen woningen die in de afgelopen 48 uur met een pakket online kwamen, en beschikbare woningen vóór woningen onder bod. Daarna tellen het pakket (Goud, Zilver, Brons) en hoe compleet de presentatie is.'],
        ['Staat een woning met Goud altijd bovenaan?', 'Nee. Een woning met Brons die net online staat, kan boven een woning met Goud staan die ouder is dan 48 uur. Na die 48 uur gaat Goud weer voor.'],
        ['Welke kenmerken worden vaak vergeten?', 'Volgens [Funda](https://www.funda.nl/voormakelaars/artikel-makelaar/denk-aan-deze-kenmerken-bij-het-aanmelden-van-een-object/) het energielabel, het type dak, de isolatie, het warm water, de parkeerfaciliteiten en het aantal badkamers. Vul ook de ligging van de tuin in.'],
        ['Wanneer zet ik een woning het best online?', 'Als alles binnen is. De eerste 48 uur bovenaan krijg je maar één keer.'],
        ['Wat is een losse plattegrond?', 'Een plattegrond die apart op Funda staat, niet als foto tussen de andere foto’s. Daarom lever ik de plattegronden als losse bestanden.'],
        ['Ben je verbonden aan Funda?', 'Nee. Ik ben een zelfstandige vastgoedfotograaf. De informatie op deze pagina komt van Funda voor Makelaars.']] },
      { kind: 'services', id: 'diensten', label: 'Diensten' },
    ],
  },
  {
    slug: 'plattegrond-laten-maken', crumb: 'Plattegrond laten maken',
    title: 'Plattegrond laten maken in 2D en 3D · Freek Wennekers',
    description: 'Plattegrond van je woning laten maken in 2D en 3D, ingemeten volgens NEN 2580. Losse bestanden voor Funda, in één afspraak met de foto’s, binnen 3 werkdagen.',
    h1: 'Plattegrond laten maken: 2D en 3D, ingemeten volgens NEN 2580.',
    lead: 'Ik meet de woning in en maak er 2D- en 3D-plattegronden van. Je krijgt ze als losse bestanden, klaar voor Funda, binnen 3 werkdagen na de opname.',
    facts: ['Ruim 2.400 woningen gefotografeerd', 'Echte foto’s, kloppende maten'],
    hero: ['valeriusterras-01', 'Woonkamer met trap in een nieuwbouwappartement aan het Valeriusterras in Amsterdam'],
    service: 'Plattegrond laten maken', serviceType: '2D- en 3D-plattegronden met NEN 2580-meting',
    sections: [
      { kind: 'list', id: 'krijgt', label: 'Wat je krijgt', items: [
        '2D-plattegronden van de woning.',
        '3D-plattegronden die de indeling in één oogopslag laten zien.',
        'De plattegronden als losse bestanden, apart van de foto’s.',
        'Het NEN 2580-meetrapport met de gebruiksoppervlakte.',
        'Alles binnen 3 werkdagen na de opname, samen met de foto’s.'] },
      { kind: 'text', id: 'verschil', label: '2D of 3D?', paras: [
        'Een 2D-plattegrond is de tekening van bovenaf: muren, deuren, ramen en de indeling. Kopers zien meteen hoe de ruimtes zich tot elkaar verhouden.',
        'Een 3D-plattegrond laat dezelfde indeling zien in perspectief. Zo begrijpen ook kopers die geen tekeningen lezen hoe de woning in elkaar zit. Je krijgt ze allebei.'] },
      { kind: 'text', id: 'meting', label: 'Ingemeten, niet geschat', paras: [
        'Ik meet de woning ter plekke in volgens NEN 2580. De plattegrond en het meetrapport komen uit dezelfde meting, dus de vierkante meters op de tekening en in de advertentie zijn gelijk.',
        'Meer over de meting lees je bij [NEN 2580 inmeten](/nen-2580-meetrapport).'] },
      { kind: 'text', id: 'funda', label: 'Los op Funda', paras: [
        'Funda telt een plattegrond pas mee voor een complete presentatie als hij los staat, niet als foto tussen de andere foto’s. Daarom lever ik de plattegronden als aparte bestanden. Zie ook [hoger op Funda](/hoger-op-funda).'] },
      { kind: 'packs', id: 'pakketten', label: 'Pakketten' },
      { kind: 'faq', id: 'weten', label: 'Goed om te weten', qa: [
        ['Bij welk pakket hoort een plattegrond?', 'Bij Basis en bij Compleet. Bij Alleen foto’s zit geen plattegrond.'],
        ['Wanneer heb ik de plattegrond?', 'Binnen 3 werkdagen na de opname, samen met de foto’s en het meetrapport.'],
        ['Wat is het verschil tussen een plattegrond en een meetrapport?', 'De plattegrond laat de indeling zien. Het meetrapport legt de gebruiksoppervlakte vast volgens NEN 2580. Je krijgt ze uit één meting.'],
        ['Hoe belangrijk is een plattegrond op Funda?', 'Heel belangrijk: volgens [Funda](https://www.funda.nl/voormakelaars/artikel-makelaar/plattegrond-toevoegen-als-foto-of-als-los-element-wat-is-beter/) wil 75% van de consumenten een woning niet bezichtigen als de plattegrond ontbreekt.'],
        ['Hoe komt de plattegrond op Funda?', 'De makelaar uploadt hem als los onderdeel bij de woning. Funda raadt aan om hem ook tussen de foto’s te zetten, met elke verdieping na de foto’s van die verdieping.'],
        ['Waarom de plattegrond los aanleveren?', 'Funda telt een losse plattegrond mee voor een complete presentatie. Tussen de foto’s telt hij niet als plattegrond.']] },
      { kind: 'services', id: 'diensten', label: 'Diensten' },
      { kind: 'places', id: 'werkgebied', label: 'Werkgebied' },
    ],
  },
  {
    slug: 'nieuwbouw', crumb: 'Nieuwbouw',
    title: 'Nieuwbouwfotografie voor modelwoningen · Freek Wennekers',
    description: 'Foto’s, video en 360°-tours van nieuwbouw: modelwoningen voor de verkoop, de oplevering en elke bouwfase. Voor makelaars en ontwikkelaars, Haarlem en Amsterdam.',
    h1: 'Nieuwbouwfotografie: modelwoningen, opleveringen en elke fase.',
    lead: 'Voor nieuwbouw fotografeer ik de modelwoning voor de verkoop, leg ik de oplevering vast en kom ik per fase terug. Steeds in dezelfde stijl, zodat het hele project één verhaal vertelt.',
    facts: ['Ruim 2.400 woningen gefotografeerd', 'Eén vaste fotograaf en stijl'],
    hero: ['valeriusterras-18', 'Nieuwbouwappartement met glazen pui en terras aan het Valeriusterras in Amsterdam'],
    service: 'Nieuwbouwfotografie', serviceType: 'Fotografie, video en 360°-tours van nieuwbouwprojecten',
    sections: [
      { kind: 'list', id: 'maak', label: 'Wat ik maak', items: [
        'Foto’s, video en een 360°-tour van de modelwoning, voor de verkoop.',
        'Foto’s bij de oplevering, voor het opleveringsrapport.',
        'Vastlegging per bouwfase, in dezelfde stijl.',
        'Alles binnen 3 werkdagen na elke opname.'] },
      { kind: 'text', id: 'verkoop', label: 'Voor de verkoop', paras: [
        'Een modelwoning verkoopt de rest van het project. Met video en een 360°-tour lopen kopers er online doorheen, ook als ze niet naar de bouwplaats kunnen komen.',
        'Ik fotografeer en bewerk alles zelf. Zo blijven licht, kleur en kadrering gelijk, van de eerste modelwoning tot de laatste oplevering: in de brochure, op Funda en op de projectsite.'] },
      { kind: 'text', id: 'fase', label: 'Per fase', paras: [
        'Per fase leg ik vast hoe het project groeit, van de eerste opgeleverde woningen tot de afgewerkte omgeving. Zo heb je voor de verkoop en de communicatie met kopers steeds beelden die bij elkaar passen.'] },
      { kind: 'projects', id: 'portfolio', label: 'Nieuwbouw in het portfolio', items: [
        ['valeriusterras-07', 'Open woonkeuken in een nieuwbouwappartement aan het Valeriusterras in Amsterdam', 'Woonkeuken', 'Valeriusterras, Amsterdam', 'Open keuken met kookeiland en eettafel.'],
        ['valeriusterras-01', 'Woonkamer met houten trap in een nieuwbouwappartement aan het Valeriusterras in Amsterdam', 'Woonkamer', 'Valeriusterras, Amsterdam', 'Houten trap en visgraatvloer.'],
        ['valeriusterras-11', 'Slaapkamer met openslaande deuren naar het balkon aan het Valeriusterras in Amsterdam', 'Slaapkamer', 'Valeriusterras, Amsterdam', 'Openslaande deuren naar het balkon.']] },
      { kind: 'faq', id: 'weten', label: 'Goed om te weten', qa: [
        ['Fotografeer je ook een modelwoning?', 'Ja. Foto’s, video en een 360°-tour van de modelwoning maak ik in één afspraak.'],
        ['Kun je per fase terugkomen?', 'Ja. Ik leg het project per fase vast, in dezelfde stijl.'],
        ['Kunnen kopers de modelwoning online bekijken?', 'Ja. Met een [360°-tour](/360-graden-tour) lopen kopers zelf door de modelwoning, wanneer het hun uitkomt.'],
        ['Hoe snel lever je op?', 'Binnen 3 werkdagen na elke opname.']] },
      { kind: 'services', id: 'diensten', label: 'Diensten' },
      { kind: 'places', id: 'werkgebied', label: 'Werkgebied' },
    ],
  },
  {
    slug: 'vastgoedfotograaf-amstelveen', crumb: 'Vastgoedfotograaf Amstelveen',
    title: 'Vastgoedfotograaf Amstelveen · Woningfotografie | Freek Wennekers',
    description: 'Vastgoedfotograaf in Amstelveen: foto’s, video, 360°-tour en NEN 2580-meetrapport in één afspraak. Voor makelaars, binnen 3 werkdagen na de opname klaar.',
    h1: 'Vastgoedfotograaf in Amstelveen, met oog voor licht, tuin en ligging.',
    lead: 'Vanuit Haarlem fotografeer ik woningen in heel Amstelveen. Foto’s, video, een 360°-tour en het NEN 2580-meetrapport maak ik in één afspraak, en binnen 3 werkdagen na de opname heb je alles.',
    facts: ['Ruim 2.400 woningen gefotografeerd', 'Eén vaste fotograaf en stijl', 'Echte foto’s, kloppende maten'],
    hero: ['tjalk-45', 'Vrijstaande villa aan de Tjalk in Amstelveen bij schemering'],
    place: { type: 'City', name: 'Amstelveen' },
    service: 'Vastgoedfotografie in Amstelveen', serviceType: 'Woningfotografie, vastgoedvideo, 360°-tour en NEN 2580-meetrapport',
    sections: [
      { kind: 'projects', id: 'woningen', label: 'Woningen in Amstelveen', items: [
        ['tjalk-15', 'Achtergevel en tuin van een vrijstaande villa aan de Tjalk in Amstelveen', 'Tjalk', 'Amstelveen', 'Vrijstaande villa met grote tuin en tuindeuren.'],
        ['deschulp-02', 'Binnenzwembad in een moderne villa aan De Schulp in Amstelveen', 'De Schulp 9', 'Amstelveen', 'Moderne villa met binnenzwembad.'],
        ['tjalk-06', 'Keuken met kookeiland en tuindeuren in een villa aan de Tjalk in Amstelveen', 'Tjalk', 'Amstelveen', 'Keuken met kookeiland en zicht op de tuin.']] },
      { kind: 'text', id: 'amstelveen', label: 'In Amstelveen', paras: [
        'In Amstelveen staan veel woningen met een tuin of aan het groen. Ik laat zien hoe binnen en buiten in elkaar overlopen, en hoe het licht door de woning valt.',
        'Licht, kleur en lijnen bewerk ik. Aan de woning zelf verander ik niets: echte foto’s, kloppende maten.',
        'In dezelfde afspraak meet ik de woning in volgens NEN 2580. Je krijgt het [meetrapport](/nen-2580-meetrapport) met 2D- en 3D-plattegronden.'] },
      { kind: 'list', id: 'krijgt', label: 'Wat je krijgt', items: [
        'Foto’s van interieur, exterieur en details, klaar voor Funda.',
        '[Video](/vastgoedvideo), liggend en staand.',
        'Een [360°-tour](/360-graden-tour), handig voor kopers van verder weg en expats.',
        'Een [NEN 2580-meetrapport](/nen-2580-meetrapport) met 2D- en 3D-plattegrond.',
        'Alles binnen 3 werkdagen na de opname, in één downloadlink.'] },
      { kind: 'packs', id: 'pakketten', label: 'Pakketten' },
      { kind: 'faq', id: 'weten', label: 'Goed om te weten', qa: [
        ['Kom je voor een opname naar Amstelveen?', 'Ja. Vanuit Haarlem werk ik in heel Amstelveen, en ook in [Amsterdam](/woningfotografie-amsterdam) en Abcoude.'],
        ['Wat kost een vastgoedfotograaf in Amstelveen?', 'Dat hangt af van het pakket en van wat je erbij wilt, zoals dronebeelden of een 360°-tour. Stuur het adres en wat je nodig hebt, dan krijg je een vrijblijvende offerte op maat.'],
        ['Werk je ook voor particuliere verkopers?', 'Ja. Ik werk voor makelaars, ontwikkelaars en particuliere verkopers. Verkoop je de woning zelf, dan boek je de opname gewoon [online](/boeken). Hoe je de woning klaarzet, staat in de [checklist](/woning-klaarmaken-voor-fotos).'],
        ['Kan er in Amstelveen een drone vliegen?', 'Amstelveen ligt dicht bij Schiphol. Daar gelden strenge regels voor drones, dus per adres bekijk ik vooraf wat er mogelijk is. Meer over de regels staat bij [dronefotografie](/dronefotografie).'],
        ['Hoe snel heb ik alles?', 'Binnen 3 werkdagen na de opname, ook het meetrapport.']] },
      { kind: 'places', id: 'buurt', label: 'Ook in de buurt' },
      { kind: 'services', id: 'diensten', label: 'Diensten' },
    ],
  },
  {
    slug: 'woning-klaarmaken-voor-fotos', crumb: 'Woning klaarmaken',
    title: 'Woning klaarmaken voor de foto’s: checklist | Freek Wennekers',
    description: 'Checklist voor verkopers: zo maak je je huis klaar voor de fotograaf. Per ruimte, voor buiten, en waar je op let bij video, 360°-tour en inmeten.',
    h1: 'Je woning klaarmaken voor de foto’s: de checklist.',
    lead: 'Komt de fotograaf langs voor de verkoop van je huis? Met deze lijst staat alles klaar. Je hoeft niet te verbouwen: opruimen, schoonmaken en licht binnenlaten doen het meeste.',
    hero: ['schotersingel-07', 'Opgeruimde woonkamer met ronde erker aan de Schotersingel in Haarlem'],
    sections: [
      { kind: 'list', id: 'overal', label: 'In elke ruimte', items: [
        'Ruim op wat je niet elke dag nodig hebt. Hoe minder er staat, hoe groter de ruimte lijkt.',
        'Haal weg wat je liever niet online ziet: familiefoto’s, post, agenda’s en medicijnen.',
        'Maak de ramen schoon en doe gordijnen en jaloezieën open.',
        'Controleer of alle lampen werken.',
        'Berg snoeren, wasrekken, prullenbakken en speelgoed op.'] },
      { kind: 'list', id: 'ruimtes', label: 'Per ruimte', items: [
        'Woonkamer: kussens recht, tafel leeg, hooguit een plant of een paar boeken.',
        'Keuken: aanrecht leeg, vaatwasser dicht, theedoeken en magneten weg.',
        'Badkamer: douchespullen en tandenborstels uit het zicht, schone handdoeken, wc-bril dicht.',
        'Slaapkamer: bed strak opgemaakt, nachtkastjes leeg, niets onder het bed dat je ziet.',
        'Hal: jassen en schoenen weg.'] },
      { kind: 'list', id: 'buiten', label: 'Buiten', items: [
        'Zet auto’s, fietsen en containers uit het zicht, ook voor de deur.',
        'Maai het gras en veeg het terras en het pad.',
        'Zet tuinmeubels netjes neer en berg tuinslang en gereedschap op.'] },
      { kind: 'text', id: 'meer', label: 'Bij video, 360°-tour en inmeten', paras: [
        'Bij een [360°-tour](/360-graden-tour) is de hele ruimte te zien, dus ook de hoek achter de deur. Verplaats spullen daarom niet van de ene kamer naar de andere, maar zet ze in een kast, de berging of de auto.',
        'Wordt de woning ook [ingemeten](/nen-2580-meetrapport)? Zorg dan dat elke ruimte bereikbaar is, ook de zolder, de kelder en de berging, en leg de sleutels klaar.'] },
      { kind: 'faq', id: 'weten', label: 'Goed om te weten', qa: [
        ['Moet mijn huis leeg zijn voor de foto’s?', 'Nee. Een bewoond huis mag er bewoond uitzien. Het gaat erom dat de ruimte opvalt, en niet de spullen.'],
        ['Wat doe ik met huisdieren?', 'Laat ze tijdens de opname bij voorkeur ergens anders. Berg ook manden en voerbakken op.'],
        ['Worden rommel of gebreken weggewerkt?', 'Nee. Licht, kleur en lijnen bewerk ik, maar aan de woning zelf verander ik niets. Wat er staat, komt op de foto.'],
        ['Wanneer zijn de foto’s klaar?', 'Binnen 3 werkdagen na de opname. Ze gaan met de rest van het materiaal in één downloadlink naar wie de opname heeft geboekt.']] },
      { kind: 'services', id: 'diensten', label: 'Diensten' },
    ],
  },
  {
    slug: 'boeken', crumb: 'Boeken', noindex: true,
    title: 'Opname boeken · Freek Wennekers Vastgoedfotografie',
    description: 'Boek een opname: foto’s, video, 360°-tour en NEN 2580-meetrapport in één afspraak. Kies je pakket, ik plan de afspraak met de verkoper.',
    h1: 'Opname boeken.',
    lead: 'Vul de woning in en kies je pakket. Ik plan de afspraak direct met de verkoper, en binnen 3 werkdagen na de opname heb je alles, ook het meetrapport.',
    sections: [
      { kind: 'form', id: 'formulier', label: 'Boekingsformulier' },
      { kind: 'flow', id: 'verder', label: 'Zo gaat het verder', items: [
        'Je aanvraag komt direct bij mij binnen.',
        'Ik neem contact op met de verkoper en plan de afspraak.',
        'Op de afgesproken dag maak ik alles in één afspraak.',
        'Binnen 3 werkdagen na de opname staat alles in één downloadlink, ook het meetrapport.'] },
    ],
  },
];

const ROUTES = new Set(['/', ...PAGES.map(p => `/${p.slug}`), ...PAGES2.map(p => `/${p.slug}`)]);
const route = h => h.split(/[?#]/)[0] || '/';
const md = s => s.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, (_, t, h) => ROUTES.has(route(h)) ? `<a class="ul" href="${h}">${t}</a>` : t)
  .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, (_, t, h) => `<a class="ul" href="${h}" rel="noopener" target="_blank">${t}</a>`);
const plain = s => strip(md(s)).replace(/\s+/g, ' ').trim();

const CSS2 = `
.vh{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.bar nav a[aria-current=page]{background-size:100% 1px}
@media (max-width:400px){.bar .wrap{gap:14px}.bar nav{gap:14px}.bar .sig{height:20px}}
.facts{display:flex;flex-wrap:wrap;gap:8px 22px;margin-top:clamp(20px,2.4vw,28px);font-size:14px;color:var(--ink-3)}
.facts li{display:flex;align-items:center;gap:9px}
.facts li::before{content:"";width:5px;height:5px;border-radius:50%;background:var(--ink)}
.sec.tight{padding-top:0}
.prose{display:grid;gap:18px;max-width:60ch}
.prose p{font-size:clamp(17px,1.35vw,20px);line-height:1.5;letter-spacing:-.01em;text-wrap:pretty}
.projs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--gap)}
.projs a{display:grid;gap:8px}
.projs .im{margin-bottom:6px;overflow:hidden;border-radius:6px;background:var(--bg-2)}
.projs img{width:100%;aspect-ratio:4/3;object-fit:cover;transition:transform 1.8s var(--out)}
.projs a:hover img{transform:scale(1.02)}
.projs h3{font-size:18px;font-weight:500;letter-spacing:-.015em;line-height:1.25}
.projs .pl{margin-top:-6px;font-size:14px;color:var(--ink-3)}
.projs p:last-child{font-size:15px;color:var(--ink-2);text-wrap:pretty}
@media (max-width:640px){.projs{grid-template-columns:1fr;row-gap:30px}}
.packs{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:var(--gap)}
.packs li{display:flex;flex-direction:column;gap:12px;padding:clamp(22px,2.2vw,28px);border-radius:14px;background:#fff}
.packs h3{font-size:clamp(20px,1.7vw,24px);font-weight:500;letter-spacing:-.025em;line-height:1.15}
.packs p{font-size:15px;color:var(--ink-2);text-wrap:pretty}
.packs a{margin-top:auto;padding-top:8px;font-size:15px;font-weight:500;justify-self:start;align-self:flex-start}
@media print{.bar,.foot,.cta,.hero-img,#contact,.skip,section[aria-labelledby="h-diensten"]{display:none!important}.sec{padding-top:14px!important;padding-bottom:14px!important}body{background:#fff}}
.label small{display:block;margin-top:4px;font-size:inherit;font-weight:400;color:var(--ink-3)}
.gal{display:grid;gap:var(--gap);scroll-margin-top:100px}.gal .intro{margin-bottom:6px}
.gr{display:flex;align-items:flex-start;gap:var(--gap)}.gr figure{min-width:0;margin:0}
.gr img{display:block;width:100%;height:auto;border-radius:6px;background:var(--bg-2)}
.gr figcaption{margin-top:8px;font-size:14px;line-height:1.35;color:var(--ink-3);text-wrap:pretty}
@media (max-width:640px){.gr{flex-direction:column}.gr figure{flex:none!important;width:100%}}
.rvs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:36px var(--gap)}
.rvs figure,.rvs blockquote{margin:0}.rvs figure{display:grid;align-content:start;gap:14px}.rvs figure:first-child{grid-column:1/-1}
.rvs blockquote p{font-size:clamp(17px,1.35vw,20px);line-height:1.45;letter-spacing:-.01em;text-wrap:pretty}
.rvs figure:first-child blockquote p{max-width:46ch;font-size:clamp(20px,2vw,28px);line-height:1.3;letter-spacing:-.02em}
.rvs figcaption{display:grid;gap:3px;padding-top:12px;border-top:1px solid var(--line);font-size:14px;color:var(--ink-3)}.rvs figcaption b{font-weight:500;color:var(--ink)}
.rvs .after{grid-column:1/-1;margin-top:0;font-size:15px}
@media (max-width:640px){.rvs{grid-template-columns:1fr}}
.intro,.after{max-width:62ch;color:var(--ink-2);text-wrap:pretty}
.intro{margin-bottom:20px}
.after{margin-top:24px}
.places{display:flex;flex-wrap:wrap;gap:10px}
.places a,.places span{display:inline-block;padding:8px 15px;border:1px solid var(--line);border-radius:99px;font-size:15px;color:var(--ink-2)}
.places a{border-color:var(--ink);color:var(--ink);font-weight:500;transition:background .3s var(--soft),color .3s var(--soft)}
.places a:hover{background:var(--ink);color:var(--bg)}
.book{max-width:760px}
.book fieldset{min-width:0;margin:0 0 clamp(34px,3.6vw,50px);padding:0;border:0}
.book legend{float:left;width:100%;margin:0 0 22px;padding:16px 0 0;border-top:1px solid var(--ink);font-size:14px;font-weight:500}
.book legend+*{clear:both}
.fg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px var(--gap)}
.fg .full{grid-column:1/-1}
.f{display:grid;gap:7px;align-content:start}
.f label{font-size:14px;font-weight:500}
.f label i,.sub i{font-style:normal;font-weight:400;color:var(--ink-3)}
.h{font-size:13.5px;line-height:1.45;color:var(--ink-3);text-wrap:pretty}
.book input:not([type=radio]):not([type=checkbox]),.book textarea{width:100%;min-width:0;padding:12px 14px;border:1px solid var(--line);border-radius:8px;background:#fff;color:var(--ink);font:inherit;font-size:16px;line-height:1.4;transition:border-color .2s var(--soft),box-shadow .2s var(--soft)}
.book input:focus,.book textarea:focus{outline:none;border-color:var(--ink);box-shadow:0 0 0 1px var(--ink)}
.book textarea{min-height:112px;resize:vertical}
.book input[type=date]{min-height:48px}
.unit{position:relative}
.unit span{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:var(--ink-3);pointer-events:none}
.book .unit input{padding-right:46px}
.opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
@media (min-width:641px){.opts.drie{grid-template-columns:repeat(3,minmax(0,1fr))}}
.oc{position:relative;display:grid;gap:4px;align-content:start;padding:15px 16px 16px 44px;border:1px solid var(--line);border-radius:10px;background:#fff;cursor:pointer;transition:border-color .2s var(--soft),box-shadow .2s var(--soft)}
.oc input{position:absolute;left:16px;top:18px;width:18px;height:18px;margin:0;accent-color:var(--ink)}
.oc:has(input:checked){border-color:var(--ink);box-shadow:0 0 0 1px var(--ink)}
.oc b{font-size:17px;font-weight:500;letter-spacing:-.01em}
.oc span{font-size:13.5px;line-height:1.4;color:var(--ink-3)}
.sub{margin:28px 0 8px;font-size:14px;font-weight:500}
.chk{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:start;gap:4px 12px;padding:13px 0;border-top:1px solid var(--line);cursor:pointer}
.checks .chk:last-child{border-bottom:1px solid var(--line)}
.chk input{width:18px;height:18px;margin:2px 0 0;accent-color:var(--ink)}
.chk small{display:block;font-size:13.5px;color:var(--ink-3)}
.send{display:grid;gap:14px;justify-items:start}
.send .btn{border:0;font:inherit;font-size:15px;font-weight:500;cursor:pointer}
.send .ok{font-size:14px;font-weight:500}
.send .ok:empty{display:none}
.ac{position:relative}
.ac ul{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:30;max-height:300px;margin:0;padding:6px;overflow:auto;list-style:none;border:1px solid var(--line);border-radius:10px;background:#fff;box-shadow:0 14px 34px rgba(19,19,18,.12)}
.ac li{display:flex;justify-content:space-between;align-items:baseline;gap:14px;padding:10px 12px;border-radius:6px;font-size:15px;cursor:pointer}
.ac li small{flex:none;font-size:13px;color:var(--ink-3)}
.ac li[aria-selected=true],.ac li:hover{background:var(--bg)}
.lnk{padding:0;border:0;background:none;color:var(--ink);font:inherit;text-decoration:underline;text-underline-offset:2px;cursor:pointer}
.lab{font-size:14px;font-weight:500}.lab i{font-style:normal;font-weight:400;color:var(--ink-3)}
.zon{display:grid;gap:12px;padding:18px 18px 16px;border:1px solid var(--line);border-radius:10px;background:#fff}
.z-kop{display:flex;align-items:center;justify-content:center;gap:18px}
.z-st{flex:none;width:44px;height:44px;border:1px solid var(--line);border-radius:50%;background:none;color:var(--ink);font:inherit;font-size:22px;line-height:1;cursor:pointer}
.z-tijd{min-width:6.2ch;text-align:center;font-size:clamp(32px,4vw,42px);font-weight:500;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.leeg .z-tijd{font-size:clamp(20px,2.4vw,24px);letter-spacing:-.01em;color:var(--ink-3)}
#f-zon svg{display:block;width:100%;height:auto;touch-action:pan-y;cursor:grab;overflow:visible;outline:none;user-select:none;-webkit-user-select:none}
#f-zon svg:focus-visible{outline:2px solid var(--ink);outline-offset:4px;border-radius:6px}
.z-hor{stroke:var(--ink);stroke-width:1}.z-baan{fill:none;stroke:var(--line);stroke-width:2;stroke-dasharray:4 5}.z-dag{fill:none;stroke:var(--ink);stroke-width:2}.z-lijn{stroke:var(--line)}
.z-zon{fill:#F2C46B;stroke:var(--ink);stroke-width:1.5;transition:cx .12s var(--soft),cy .12s var(--soft)}.leeg .z-zon{fill:#fff;stroke:var(--ink-3);stroke-dasharray:3 3}.leeg .z-lijn{opacity:0}
#f-zon text{font-family:var(--sans);font-size:13px;fill:var(--ink-3)}#f-zon .z-op,#f-zon .z-onder{fill:var(--ink-2)}
.z-n{fill:#55514B;fill-opacity:.2}.onder .z-zon{fill:var(--bg);stroke:var(--ink-3)}
.z-info{margin:0;text-align:center}
.z-snel{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:6px}
.z-snel button{height:42px;padding:0 4px;border:1px solid var(--line);border-radius:8px;background:none;color:var(--ink);font:inherit;font-size:14px;cursor:pointer;font-variant-numeric:tabular-nums}
.z-snel button[data-leeg]{grid-column:span 1;font-size:12.5px;line-height:1.15}
.z-snel button.laag{border-color:var(--bg-2);color:var(--ink-3)}
.z-snel button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:var(--bg)}
@media (max-width:640px){#f-zon text{font-size:24px}#f-zon .z-u{display:none}.z-snel{grid-template-columns:repeat(4,minmax(0,1fr))}.z-snel button[data-leeg]{grid-column:1/-1}}
.env-o{position:fixed;inset:0;z-index:100;display:grid;place-items:center;padding:24px;overflow:hidden;background:var(--bg);opacity:0;transition:opacity .35s var(--soft)}
.env-o.in{opacity:1}
.env-s,.env-m{grid-area:1/1}
.env-s{position:relative;width:min(300px,72vw);aspect-ratio:3/2;margin-top:26vh;transition:transform .8s cubic-bezier(.5,0,.75,0),opacity .5s .3s}
.env-b,.env-p,.env-f{position:absolute;inset:0;border-radius:6px}
.env-b{z-index:1;background:#D9D1C1}
.env-p{z-index:3;background:#E9E3D7;clip-path:polygon(0 0,50% 56%,100% 0,100% 100%,0 100%);box-shadow:0 1px 0 var(--line) inset}
.env-f{z-index:0;background:#D2C9B6;clip-path:polygon(0 0,100% 0,50% 60%);transform-origin:50% 0;transform:perspective(800px) rotateX(180deg);transition:transform .5s var(--soft)}
.env-l{position:absolute;z-index:2;left:7%;right:7%;bottom:110%;height:150%;transition:transform .6s var(--out);filter:drop-shadow(0 6px 14px rgba(19,19,18,.08))}
.env-t,.env-u{position:absolute;left:0;right:0;height:50%;display:flex;flex-direction:column;gap:7px;padding:16px 18px;background:#fff}
.env-t{top:0;z-index:1;border-radius:4px 4px 0 0;transform-origin:50% 100%;transition:transform .55s var(--soft)}
.env-u{bottom:0;justify-content:flex-end;padding-bottom:18px;border-radius:0 0 4px 4px;border-top:1px dashed var(--line)}
.env-t b{font-size:14px;font-weight:500}.env-t span{overflow:hidden;font-size:12px;color:var(--ink-3);white-space:nowrap;text-overflow:ellipsis}
.env-l i{display:block;height:6px;border-radius:3px;background:var(--bg-2)}.env-l i:nth-of-type(2n){width:72%}.env-l i:nth-of-type(3n){width:86%}
.env-t>*{transition:opacity .2s}.vouw .env-t>*{opacity:0}
.vouw .env-t{transform:perspective(700px) rotateX(-180deg);background:#FAF9F6}
.erin .env-l{transform:translateY(68%)}
.dicht .env-f{z-index:4;transform:perspective(800px) rotateX(0)}
.weg .env-s{transform:translate(34vw,-70vh) rotate(-12deg) scale(.45);opacity:0}
.env-m{display:grid;justify-items:center;gap:18px;max-width:40ch;text-align:center;opacity:0;transform:translateY(14px);pointer-events:none;transition:opacity .6s var(--soft),transform .8s var(--out)}
.env-m .display{font-size:clamp(44px,7vw,84px);letter-spacing:-.045em;line-height:.95}
.env-m p:not(.display){font-size:clamp(16px,1.3vw,18px);line-height:1.5;color:var(--ink-2);text-wrap:pretty}
.env-k{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:14px 24px;margin-top:6px}
.env-k button{border:0;background:none;color:var(--ink);font:inherit;font-size:15px;font-weight:500;cursor:pointer}
.klaar .env-m{opacity:1;transform:none;pointer-events:auto}
@media (max-width:640px){.fg,.opts{grid-template-columns:1fr}.send .btn{width:100%;justify-content:center}}
`.trim();

// boekingsformulier: pakket uit de link overnemen en (voorlopig) versturen via het mailprogramma
const AC_JS = ['boeken-ac.js', 'boeken-tijd.js', 'boeken-envelop.js'].map(b => readFileSync(join(ROOT, 'tools', b), 'utf8').replace(/^\/\/.*\n/gm, '').trim()).join('\n');
// Web3Forms-sleutel (openbaar, hoort in de pagina); leeg = versturen via het mailprogramma
const W3F_KEY = '448348a1-56f0-4a05-a776-e97cb17d18af';
const FORM_JS = `(function(){var f=document.getElementById('boek');if(!f)return;
function q(s){return f.querySelector(s)}
var pq=(location.search.match(/[?&]pakket=([a-z]+)/)||[])[1];if(pq){var r0=q('input[data-id='+pq+']');if(r0)r0.checked=true}
var opm=q('#f-opm'),opmL=f.querySelector('label[for=f-opm] i');function ov(){var r=q('input[name=Pakket]:checked'),o=!!r&&r.value==='Overig';[].forEach.call(f.querySelectorAll('input[data-not]'),function(c){var x=!!r&&r.getAttribute('data-id')===c.getAttribute('data-not');c.disabled=x;if(x)c.checked=false;c.closest('label').style.opacity=x?.45:''});opm.required=o;if(opmL)opmL.textContent=o?'(wat wil je laten maken?)':'(optioneel)'}
[].forEach.call(f.querySelectorAll('input[name=Pakket]'),function(r){r.addEventListener('change',ov)});ov();
var dag=q('#f-dag'),t=new Date();t.setDate(t.getDate()+1);dag.min=t.toISOString().slice(0,10);
var m2=q('#f-m2'),hint=document.getElementById('f-m2-h'),own=false,timer,seq=0;m2.addEventListener('input',function(){own=!!m2.value.trim()});
function say(s){hint.textContent=s}
function zoek(){var a=q('#f-adres').value.trim(),pl=q('#f-plaats').value.trim();if(!/\\d/.test(a)||pl.length<2)return;var n=++seq;say('Woonoppervlakte opzoeken…');
fetch('https://api.pdok.nl/bzk/locatieserver/search/v3_1/free?fq=type:adres&rows=1&fl=weergavenaam,adresseerbaarobject_id,centroide_ll&q='+encodeURIComponent(a+' '+pl)).then(function(r){return r.json()}).then(function(j){
var d=j.response&&j.response.docs&&j.response.docs[0];if(!d||!d.centroide_ll)throw 0;var c=d.centroide_ll.match(/[-\\d.]+/g),x=+c[0],y=+c[1],id=String(d.adresseerbaarobject_id).replace(/^0+/,'');
return fetch('https://api.pdok.nl/kadaster/bag/ogc/v2/collections/verblijfsobject/items?f=json&limit=100&bbox='+[x-0.0004,y-0.0003,x+0.0004,y+0.0003].join(',')).then(function(r){return r.json()}).then(function(g){
var fs=(g.features||[]).filter(function(f){return String(f.properties.identificatie||f.id||'').replace(/^0+/,'')===id});var o=fs[0]&&+fs[0].properties.oppervlakte;if(!o)throw 0;
if(n!==seq)return;if(!own)m2.value=o;say('Gevonden in het Kadaster: '+o+' m² voor '+d.weergavenaam+'. Klopt het niet? Pas het gerust aan.')})}).catch(function(){if(n===seq)say('Ik kon de woonoppervlakte niet vinden. Weet je hem, vul hem dan in; anders zoek ik hem zelf op.')})}
['#f-adres','#f-plaats'].forEach(function(s){q(s).addEventListener('input',function(){clearTimeout(timer);timer=setTimeout(zoek,700)})});
f.addEventListener('submit',function(e){e.preventDefault();function v(id){var el=q('#'+id);return el?el.value.trim():''}
var r=q('input[name=Pakket]:checked'),xs=[].map.call(f.querySelectorAll('input[name=Extra]:checked'),function(c){return c.value}),d=v('f-dag');
if(d){d=new Date(d+'T12:00').toLocaleDateString('nl-NL',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}
var body=['Adres: '+v('f-adres'),'Plaats: '+v('f-plaats'),'Woonoppervlakte: '+(v('f-m2')?v('f-m2')+' m²':'onbekend'),'Woning: '+((q('input[name=Bewoning]:checked')||{}).value||'niet opgegeven'),'Pakket: '+(r?r.value:''),'Extra’s: '+(xs.join(', ')||'geen'),'Voorkeursdag: '+(d||'geen voorkeur'),'Voorkeurstijd: '+(v('f-tijd')||'geen voorkeur'),'Verkoper: '+[v('f-vnaam'),v('f-vtel')].filter(Boolean).join(', '),'Makelaarskantoor: '+(v('f-kantoor')||'particulier'),'Naam: '+v('f-naam'),'E-mail: '+v('f-mail'),'Telefoon: '+v('f-tel'),'','Opmerkingen:',v('f-opm')];
var onderwerp='Opname '+v('f-adres')+', '+v('f-plaats'),msg=document.getElementById('f-msg'),knop=q('button[type=submit]');
function viaMail(){location.href='mailto:${MAIL}?subject='+encodeURIComponent(onderwerp)+'&body='+encodeURIComponent(body.join('\\r\\n'));
msg.textContent='Je mailprogramma opent nu met je aanvraag. Verstuur die mail, dan neem ik contact op met de verkoper.'}
if(!'${W3F_KEY}'||!window.fetch)return viaMail();
if(q('#f-bot').checked)return;
knop.disabled=true;msg.textContent='Versturen…';
fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:'${W3F_KEY}',subject:onderwerp,from_name:v('f-naam')+(v('f-kantoor')?' ('+v('f-kantoor')+')':''),replyto:v('f-mail'),email:v('f-mail'),message:body.join('\\n')})})
.then(function(r){return r.json()}).then(function(j){if(!j.success)throw 0;msg.textContent='Dank je, je aanvraag is binnen. Ik neem contact op met de verkoper om de opname te plannen en stuur je een bevestiging.';knop.disabled=false;if(window.fwVerzonden)fwVerzonden({adres:v('f-adres')+', '+v('f-plaats'),wanneer:[v('f-dag')&&new Date(v('f-dag')+'T12:00').toLocaleDateString('nl-NL',{weekday:'short',day:'numeric',month:'long'}),v('f-tijd')].filter(Boolean).join(' om ')||'Datum in overleg',naam:v('f-naam')})})
.catch(function(){knop.disabled=false;viaMail()})})})();`;

function section(id, label, inner, cls = 'sec wrap') {
  return `
  <section class="${cls}"${['packages', 'work'].includes(id) ? ` id="${id}"` : ''} aria-labelledby="h-${id}">
    <div class="split">
    <h2 class="label" id="h-${id}">${label}</h2>
${inner}
    </div>
  </section>
`;
}

function renderSection(s, p) {
  switch (s.kind) {
    case 'list': return section(s.id, s.label, `    <div>${s.intro ? `
      <p class="intro">${md(s.intro)}</p>` : ''}
      <ul class="list">
${s.items.map(t => `        <li>${md(t)}</li>`).join('\n')}
      </ul>${s.after ? `
      <p class="after">${md(s.after)}</p>` : ''}
    </div>`);
    case 'text': return section(s.id, s.label, `    <div class="prose">
${s.paras.map(t => `      <p>${md(t)}</p>`).join('\n')}
    </div>`);
    case 'faq': return section(s.id, s.label, `    <div class="qa">
${s.qa.map(([q, a]) => `      <div><h3>${q}</h3><p>${md(a)}</p></div>`).join('\n')}
    </div>`);
    case 'projects': return section(s.id, s.label, `    <ul class="projs">
${s.items.map(([f, alt, name, where, t]) => `      <li><a href="/portfolio#${f.split('-')[0]}"><div class="im"><img src="img/${f}-640.webp" srcset="img/${f}-640.webp 640w, img/${f}-1200.webp 1200w" sizes="(min-width: 1280px) 290px, (min-width: 861px) 23vw, (min-width: 641px) 31vw, 100vw" alt="${esc(alt)}" loading="lazy" decoding="async"></div><h3>${name}</h3><p class="pl">${where}</p><p>${t}</p></a></li>`).join('\n')}
    </ul>`);
    case 'packs': return section(s.id, s.label, `    <ul class="packs">
${PACKAGES.map(k => `      <li><h3>${k.name}</h3><p>${k.text}</p><a class="ul" href="/boeken?pakket=${k.id}">Boek ${k.name}</a></li>`).join('\n')}
    </ul>`);
    case 'gallery': return PORTFOLIO.map(w => section(w.k, `${w.name}<small>${w.place}</small>`, `    <div class="gal" id="${w.k}">
      <p class="intro">${md(w.text)}</p>
${w.rows.map(r => galRij(w, r)).join('\n')}
    </div>`)).join('');
    case 'reviews': return section(s.id, s.label, `    <div class="rvs">
${REVIEWS.map(([t, n, w]) => `      <figure><blockquote><p>“${t}”</p></blockquote><figcaption><b>${n}</b><span>${w}</span></figcaption></figure>`).join('\n')}
      <p class="after">Gemiddeld 5,0 op <a class="ul" href="${GOOGLE}" target="_blank" rel="noopener">Google</a>.</p>
    </div>`);
    case 'services': return section(s.id, s.label, `    <ul class="svcs">
${SERVICES2.filter(x => x.href !== `/${p.slug}` && ROUTES.has(x.href)).map(x => `      <li><a class="ul" href="${x.href}">${x.name}</a><p>${x.text}</p></li>`).join('\n')}
    </ul>`);
    case 'places': return section(s.id, s.label, `    <ul class="places">
${PLACES.filter(([h]) => h !== `/${p.slug}`).map(([h, n]) => `      <li>${ROUTES.has(h) ? `<a href="${h}">${n}</a>` : `<span>${n}</span>`}</li>`).join('\n')}
    </ul>`);
    case 'flow': return section(s.id, s.label, `    <div>
      <ol class="flow">
${s.items.map((t, i) => `        <li><b>${String(i + 1).padStart(2, '0')}</b><p>${md(t)}</p></li>`).join('\n')}
      </ol>${s.after ? `
      <p class="after">${md(s.after)}</p>` : ''}
    </div>`);
    case 'form': return `
  <section class="sec tight wrap" aria-labelledby="h-${s.id}">
    <h2 class="vh" id="h-${s.id}">${s.label}</h2>
    <form class="book" id="boek" action="mailto:${MAIL}" method="post" enctype="text/plain">
      <fieldset><legend>De woning</legend><div class="fg">
        <div class="f full"><label for="f-adres">Adres</label><input id="f-adres" name="Adres" required autocomplete="off" placeholder="Straat en huisnummer, of postcode en huisnummer"></div>
        <div class="f"><label for="f-plaats">Plaats</label><input id="f-plaats" name="Plaats" required autocomplete="off"></div>
        <div class="f"><label for="f-m2">Woonoppervlakte</label><div class="unit"><input id="f-m2" name="Woonoppervlakte" inputmode="numeric" autocomplete="off" placeholder="Zoek ik voor je op"><span>m²</span></div></div>
          <p class="h full" id="f-m2-h" aria-live="polite">Vul adres en plaats in, dan zoek ik de woonoppervlakte op in het Kadaster.</p>
        <div class="f full"><span class="lab" id="f-won-l">Leeg, bewoond of gestyled</span>
          <div class="opts drie" role="radiogroup" aria-labelledby="f-won-l">
            <label class="oc"><input type="radio" name="Bewoning" value="Leeg" required><b>Leeg</b><span>Er staan geen meubels</span></label>
            <label class="oc"><input type="radio" name="Bewoning" value="Bewoond" required><b>Bewoond</b><span>Er wordt nog gewoond</span></label>
            <label class="oc"><input type="radio" name="Bewoning" value="Gestyled" required><b>Gestyled</b><span>Ingericht voor de verkoop</span></label>
          </div>
        </div>
      </div></fieldset>
      <fieldset><legend>Pakket</legend><div>
        <div class="opts">
${PACKAGES.map(k => `          <label class="oc"><input type="radio" name="Pakket" value="${k.name}" data-id="${k.id}" required><b>${k.name}</b><span>${k.short}</span></label>`).join('\n')}
          <label class="oc"><input type="radio" name="Pakket" value="Overig" data-id="overig" required><b>Overig</b><span>Iets anders? Beschrijf het bij opmerkingen</span></label>
        </div>
        <p class="sub">Extra’s <i>(optioneel)</i></p>
        <div class="checks">
${EXTRAS.map(x => `          <label class="chk"><input type="checkbox" name="Extra" value="${esc(x.name)}"${x.not ? ` data-not="${x.not}"` : ''}><span>${x.name}<small>${x.text}</small></span></label>`).join('\n')}
        </div>
        <p class="h" style="margin-top:12px">Dronebeelden hangen altijd af van het weer en de luchtruimregels. Bij slecht weer verzetten we de afspraak in overleg.</p>
      </div></fieldset>
      <fieldset><legend>Afspraak</legend><div class="fg">
        <div class="f full"><label for="f-dag">Voorkeursdag <i>(optioneel)</i></label><input id="f-dag" name="Voorkeursdag" type="date"></div>
        <div class="f full"><span class="lab" id="f-tijd-l">Voorkeurstijd <i>(optioneel)</i></span>
          <div class="zon leeg" id="f-zon">
            <div class="z-kop"><button type="button" class="z-st" data-s="-15" aria-label="Kwartier eerder">−</button><output class="z-tijd" for="f-tijd" aria-live="polite">Geen voorkeur</output><button type="button" class="z-st" data-s="15" aria-label="Kwartier later">+</button></div>
            <svg viewBox="0 24 600 168" role="slider" tabindex="0" aria-labelledby="f-tijd-l" aria-valuemin="480" aria-valuemax="1080">
              <defs><linearGradient id="z-g1"><stop offset="0" stop-color="#55514B" stop-opacity=".2"/><stop offset="1" stop-color="#55514B" stop-opacity="0"/></linearGradient><linearGradient id="z-g2"><stop offset="0" stop-color="#55514B" stop-opacity="0"/><stop offset="1" stop-color="#55514B" stop-opacity=".2"/></linearGradient><linearGradient id="z-gv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".25" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="z-c"><rect x="24" y="24" width="552" height="126" fill="url(#z-gv)"/></mask></defs>
              <g mask="url(#z-c)" aria-hidden="true"><rect class="z-n z-n1" y="24" height="126"/><rect class="z-s1" y="24" height="126" fill="url(#z-g1)"/><rect class="z-s2" y="24" height="126" fill="url(#z-g2)"/><rect class="z-n z-n2" y="24" height="126"/></g>
              <path class="z-baan" d=""/><path class="z-dag" d=""/><line class="z-hor" x1="24" y1="150" x2="576" y2="150"/>
${[8, 10, 12, 14, 16, 18].map(u => `              <text class="z-u${u % 4 ? ' z-u2' : ''}" x="${24 + (u - 8) * 55.2}" y="168" text-anchor="middle">${u}:00</text>`).join('\n')}
              <line class="z-lijn" x1="300" y1="40" x2="300" y2="150"/><circle class="z-zon" cx="300" cy="40" r="13"/>
              <text class="z-op" x="24" y="188" text-anchor="middle"></text><text class="z-onder" x="576" y="188" text-anchor="middle"></text>
            </svg>
            <p class="h z-info">Sleep de zon of tik een tijd aan.</p>
            <div class="z-snel">${[9, 10, 11, 12, 13, 14, 15, 16].map(u => `<button type="button" data-t="${u * 60}" aria-pressed="false">${u}:00</button>`).join('')}<button type="button" data-leeg>Geen voorkeur</button></div>
            <input type="hidden" id="f-tijd" name="Voorkeurstijd">
          </div>
        </div>
        <div class="f"><label for="f-vnaam">Naam verkoper</label><input id="f-vnaam" name="Naam verkoper" autocomplete="off"></div>
        <div class="f"><label for="f-vtel">Telefoon verkoper</label><input id="f-vtel" name="Telefoon verkoper" type="tel" autocomplete="off"></div>
        <p class="h full">Ik plan de afspraak direct met de verkoper.</p>
      </div></fieldset>
      <fieldset><legend>Jouw gegevens</legend><div class="fg">
        <div class="f full"><label for="f-kantoor">Makelaarskantoor</label><input id="f-kantoor" name="Makelaarskantoor" autocomplete="off" spellcheck="false" placeholder="Begin te typen, bijvoorbeeld Overs…"><span class="h">Leeg laten als je de woning zelf verkoopt of verhuurt.</span></div>
        <div class="f"><label for="f-naam">Je naam</label><input id="f-naam" name="Naam" required autocomplete="name"></div>
        <div class="f"><label for="f-tel">Telefoon</label><input id="f-tel" name="Telefoon" type="tel" autocomplete="tel"></div>
        <div class="f full"><label for="f-mail">E-mail</label><input id="f-mail" name="E-mail" type="email" required autocomplete="email"></div>
        <div class="f full"><label for="f-opm">Opmerkingen <i>(optioneel)</i></label><textarea id="f-opm" name="Opmerkingen" rows="4" placeholder="Bijvoorbeeld over de sleutel, parkeren of de woning zelf"></textarea></div>
      </div></fieldset>
      <div class="send">
        <input type="checkbox" id="f-bot" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none">
        <button class="btn" type="submit">Opname aanvragen</button>
        <p class="ok" id="f-msg" role="status"></p>
        <p class="h">Ik gebruik je gegevens en die van de verkoper alleen om de opname te plannen. Je eigen naam en kantoor onthoudt dit apparaat voor een volgende boeking. <button class="lnk" type="button" id="f-vergeet" hidden>Vergeet mijn gegevens</button></p>
      </div>
    </form>
  </section>
`;
    default: throw new Error(`onbekend sectietype ${s.kind}`);
  }
}

function page2(p) {
  const url = `${SITE}/${p.slug}`, B = `${SITE}/#bedrijf`;
  const heroUrl = p.hero ? `${SITE}/img/${p.hero[0]}-1800.webp` : null;
  const en = p.lang === 'en', t = (nl, eng) => en ? eng : nl;
  const boek = en ? `mailto:${MAIL}?subject=Photo%20shoot` : '/boeken', boekT = t('Boek een opname', 'Email me about a shoot');
  const ogUrl = p.hero || p.gallery ? `${SITE}/og/${p.slug}.jpg` : `${SITE}/og.jpg`;
  const faq = p.sections.filter(s => s.kind === 'faq').flatMap(s => s.qa);
  const graph = [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: p.title, description: p.description, inLanguage: t('nl-NL', 'en'),
      isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': p.service ? `${url}#dienst` : B }, breadcrumb: { '@id': `${url}#kruimelpad` },
      ...(heroUrl ? { primaryImageOfPage: heroUrl } : {}), dateModified: MODIFIED },
    { '@type': 'BreadcrumbList', '@id': `${url}#kruimelpad`, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: p.crumb, item: url }] },
  ];
  if (p.service) {
    graph.push({ '@type': 'Service', '@id': `${url}#dienst`, name: p.service, serviceType: p.serviceType, description: p.description, url,
      ...(heroUrl ? { image: heroUrl } : {}), provider: { '@id': B }, areaServed: p.place ? { '@type': p.place.type, name: p.place.name } : AREAS.map(([t, n]) => ({ '@type': t, name: n })),
      ...(en ? {} : { hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Pakketten', itemListElement: PACKAGES.map(k => ({
        '@type': 'Offer', itemOffered: { '@type': 'Service', name: k.name, description: k.text }, url: `${SITE}/boeken?pakket=${k.id}` })) } }) });
  }
  if (p.gallery) {
    graph.push({ '@type': 'ImageGallery', '@id': `${url}#galerij`, url, name: 'Portfolio vastgoedfotografie', inLanguage: 'nl-NL', creator: { '@id': B },
      image: PORTFOLIO.flatMap(w => w.rows.flat().map(([n, cap]) => { const f = pnr(w.k, n); return { '@type': 'ImageObject',
        contentUrl: `${SITE}/img/${f}-${Math.max(...breedtes(f))}.webp`, name: `${cap}, ${w.name} in ${w.place}`, creditText: 'Freek Wennekers', copyrightNotice: '© Freek Wennekers',
        creator: { '@type': 'Person', name: 'Freek Wennekers' }, contentLocation: { '@type': 'Place', name: `${w.name}, ${w.place}` } }; })) });
  }
  if (faq.length) {
    graph.push({ '@type': 'FAQPage', '@id': `${url}#vragen`, url, inLanguage: t('nl-NL', 'en'), mainEntity: faq.map(([q, a]) => ({
      '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) });
  }
  graph.push(
    { '@type': 'LocalBusiness', '@id': B, name: NAME, url: `${SITE}/`, telephone: TEL, email: MAIL,
      address: { '@type': 'PostalAddress', addressLocality: 'Haarlem', addressRegion: 'Noord-Holland', addressCountry: 'NL' } },
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: NAME, inLanguage: 'nl-NL' });
  const ldJson = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  const navLink = (h, t, cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="${h}"${h === `/${p.slug}` ? ' aria-current="page"' : ''}>${t}</a>`;
  const isForm = p.sections.some(s => s.kind === 'form');
  return `<!doctype html>
<html lang="${t('nl', 'en')}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<meta name="robots" content="${p.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
<link rel="canonical" href="${url}">
<meta name="color-scheme" content="only light">
<meta name="theme-color" content="#F7F6F2">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="icon" href="favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${t('nl_NL', 'en_GB')}">
<meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:image" content="${ogUrl}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.description)}">
<meta name="twitter:image" content="${ogUrl}">
<link rel="preload" href="fonts/switzer-500.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/switzer-400.woff2" as="font" type="font/woff2" crossorigin>
<script type="application/ld+json">${ldJson}</script>
<style>
/* pagina gemaakt door tools/build-pages.mjs: zelfde letters, kleuren en raster als de homepage */
${CSS}
${CSS2}
</style>
</head>
<body>
<a class="skip" href="#inhoud">${t('Naar de inhoud', 'Skip to content')}</a>

<header class="bar" id="top">
  <div class="wrap">
    <a href="/" aria-label="${NAME}, ${t('naar de homepage', 'to the homepage')}"><i class="sig" aria-hidden="true"></i></a>
    <nav aria-label="${t('Hoofdmenu', 'Main menu')}">${en ? `<a href="#packages">Packages</a><a href="#work">Work</a><a class="opt" href="/" hreflang="nl" lang="nl">Nederlands</a><a class="nb" href="#contact">Contact</a>` : navLink('/#diensten', 'Diensten') + navLink('/#werk', 'Werk') + navLink('/#over', 'Over', 'opt') + navLink('/boeken', 'Boeken', 'nb')}</nav>
  </div>
</header>

<main id="inhoud">
  <section class="hero wrap" aria-labelledby="h-pagina">
    <nav class="crumbs" aria-label="${t('Kruimelpad', 'Breadcrumb')}"><ol><li><a class="ul" href="/">Home</a></li><li aria-current="page">${p.crumb}</li></ol></nav>
    <h1 class="display" id="h-pagina">${p.h1}</h1>
    <p class="lead">${p.lead}</p>
    ${isForm ? `<p class="cta">Liever bellen? <a class="ul" href="tel:${TEL}">${TEL_NL}</a></p>` : `<div class="cta"><a class="btn" href="${boek}">${boekT}</a><a class="ul" href="tel:${TEL}">${t(`Bel ${TEL_NL}`, 'Call +31 6 28 18 65 51')}</a></div>`}${p.facts ? `
    <ul class="facts">${p.facts.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}${p.hero ? `
    <figure class="hero-img"><img src="img/${p.hero[0]}-1200.webp" srcset="${srcset(p.hero[0])}" sizes="(min-width: 1280px) 1200px, 100vw" alt="${esc(p.hero[1])}" fetchpriority="high" decoding="async"></figure>` : ''}
  </section>
${p.sections.map(s => renderSection(s, p)).join('')}${isForm ? '' : `
  <section class="sec wrap" id="contact" aria-labelledby="h-contact" data-nosnippet>
    <div class="split">
    <h2 class="label" id="h-contact">${t('Boeken', 'Contact')}</h2>
    <div class="cbox">
      <div class="c-intro"><p class="display">${t('Opname boeken?', 'Book a shoot?')}</p><p class="note">${t('Vul het formulier in, dan plan ik de afspraak direct met de verkoper. Binnen 3 werkdagen na de opname heb je alles, ook het meetrapport.', 'Send me the address and what you need. You receive everything within 3 working days after the shoot, including the measurement report.')}</p><a class="btn" href="${boek}">${boekT}</a></div>
      <div class="c-ways">
        <div class="way"><span class="k">${t('Telefoon', 'Phone')}</span><a class="ul" href="tel:${TEL}">${t(TEL_NL, '+31 6 28 18 65 51')}</a></div>
        <div class="way"><span class="k">${t('E-mail', 'Email')}</span><a class="ul" href="mailto:${MAIL}">${MAIL}</a></div>
      </div>
    </div>
    </div>
  </section>
`}</main>

<footer class="foot">
  <div class="wrap" data-nosnippet><div>
    <i class="sig" aria-hidden="true"></i>
    <span>© 2026 ${NAME}</span>
    <span>Haarlem · KvK ${KVK}</span>
    <a class="ul" href="${LINKEDIN}" rel="me noopener" target="_blank">LinkedIn</a>
    ${en ? '<a class="ul" href="/" hreflang="nl" lang="nl">Nederlands</a>' : '<a class="ul" href="/real-estate-photographer" hreflang="en" lang="en">English</a>'}
    <a class="ul" href="llms.txt">llms.txt</a>
    <a class="ul" href="#top">${t('Naar boven', 'Back to top')}</a>
  </div></div>
</footer>${isForm ? `
<script>${FORM_JS}
${AC_JS}</script>` : ''}
</body>
</html>
`;
}

const check = p => {
  for (const [k, max] of [['title', 65], ['description', 160]]) {
    if (strip(p[k]).length > max) throw new Error(`${p.slug}: ${k} is ${strip(p[k]).length} tekens (max ${max})`);
  }
};
// kantorenlijst voor het boekformulier
const kantoren = readFileSync(join(ROOT, 'tools/makelaars.txt'), 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'))
  .map(l => { const [n, pl, team, tel] = l.split('|').map(x => x.trim()); return { n, p: pl || '', ...(team ? { t: team.split(';').map(x => x.trim()).filter(Boolean) } : {}), ...(tel ? { tel } : {}) }; }).sort((a, b) => a.n.localeCompare(b.n, 'nl'));
mkdirSync(join(ROOT, 'data'), { recursive: true });
writeFileSync(join(ROOT, 'data/makelaars.json'), JSON.stringify(kantoren) + '\n');
console.log('ok', `data/makelaars.json (${kantoren.length} kantoren)`);

for (const p of PAGES) {
  check(p);
  writeFileSync(join(ROOT, `${p.slug}.html`), page(p));
  console.log('ok', `${p.slug}.html`);
}
for (const p of PAGES2) {
  check(p);
  writeFileSync(join(ROOT, `${p.slug}.html`), page2(p));
  console.log('ok', `${p.slug}.html`);
}
export { PAGES, PAGES2, SERVICES, PACKAGES, EXTRAS };
