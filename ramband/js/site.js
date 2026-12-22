/* RamBand site: data and small interactions. Plain script, no build step. */
{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = n => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(window.ICONS||{})[n]||''}</svg>`;
const brand = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${(window.BRANDS||{})[n]||''}"/></svg>`;
const fillIcons = root => root.querySelectorAll('i[data-i]').forEach(el => { el.outerHTML = icon(el.dataset.i); });
const store = { get(k){ try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k,v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

/* ---------- data ---------- */
const PRIDE = [
  ['P','Professional','Conduct yourself with maturity, integrity and pride. Be the kind of person others trust and want on their team.','img/gameday/drum-major.jpg','50% 25%'],
  ['R','Respectful','Show it, earn it, expect it. Eyes up, ears open, attitude in check. Everyone matters here.','img/gameday/flag-smile.jpg','70% 30%'],
  ['I','Inspiring','Be the energy you want to see. Someone is always watching, so let your actions lift the people around you.','img/rose/highfive.jpg','50% 40%'],
  ['D','Dedicated','Rehearse like you perform, perform like it matters. Every rep, every run-through, every time.','img/flag-night.jpg','50% 30%'],
  ['E','Excellent','Excellence is in the details: how we rehearse, communicate, move and make music.','img/indy/trumpets.jpg','50% 50%']
];

/* [era, year, title, text, style, photo, caption] style: big | found | cent100 */
const H = 'img/history/';
const TL = [
  ['early','1889','Where the band program began','The "Normal Band" is organized on November 22, 1889, mainly to provide march music for a student military company. It is the seed of the West Chester band program.','big'],
  ['early','1914','Parading for the Rams','The band and student body parade for a May 2 baseball game against Millersville.','',H+'1914-parade.jpg','Millersville and West Chester baseball parade, May 1914'],
  ['early','1925','Football Saturdays','Professor Ed Zimmer\'s band lends atmosphere to the football games.'],
  ['early','1930','The marching band is born','As West Chester becomes a State Teachers College, S. Powell Middleton shapes the first true marching band: new military-style uniforms, more than 50 members and a traditional look on the field. This is our founding year, and the start of the countdown to our 2030 centennial.','found',H+'1930-band.jpg','The West Chester marching band, 1930'],
  ['early','1930s','Taking the field','The band takes the field in its new uniforms, and a "Girl\'s Trumpet Corps" becomes a fixture for several years.','',H+'1930-marching.jpg','The band marching, 1930'],
  ['early','1947','Bowl season','Under Paul Carson and Dr. Alexander Antonowich the band grows to 65 and follows the football team to the Burley Bowl in Johnson City, Tennessee, then the 1948 Cigar Bowl in Tampa.'],
  ['early','1951','A national reputation','Strong football teams and a proud band. The 1949 win over Delaware, "undefeated, untied and unscored upon," is still remembered as a matter of honor.','',H+'1951-band.jpg','The band in formation, 1951'],
  ['growth','1968','Dr. James Wells arrives','Wells (Class of \'54) is hired as director, and the band plays the Tangerine Bowl in Orlando. Under Wells the band embraces new trends and grows past 200 members.','big',H+'wells.jpg','Dr. James R. Wells'],
  ['growth','1969','A new look','Plumed shakos and bold new uniforms for a growing band.','',H+'1969-band-3.jpg','The 1969 Golden Rams Marching Band'],
  ['growth','1970','Shea Stadium and the Band Front Conference','The band performs at the AFL Championship Game at Shea Stadium. A color guard is added, and Wells founds the Marching Band and Band Front Conference, still held at WCU each summer.','',H+'1969-band.jpg','In formation, late 1960s'],
  ['growth','1972','Curvilinear drill','Curved drill design, spinning rifles and roll-step marching put West Chester out front as an innovator.','',H+'1972-band.jpg','Field show, 1972'],
  ['growth','1974','Everyone welcome, on film','Women join the band for the first time, and Wells produces the Interland Marching Band Film Series, teaching films that featured the Golden Rams.','',H+'1974-interland.jpg','The Interland Marching Band Film Series'],
  ['growth','1980s','INCOMPARABLE','A front ensemble, asymmetrical drill and the name the band still carries today: INCOMPARABLE. NFL appearances include Monday Night Football at Veterans Stadium.','big',H+'1980s-vet.jpg','The band at Veterans Stadium, Philadelphia'],
  ['growth','1986','Macy\'s debut','The INCOMPARABLE Golden Rams march in the Macy\'s Thanksgiving Day Parade in New York City for the first time.','',H+'1986-drumline.jpg','The 1986 drumline'],
  ['growth','1992','Dr. John Villella','Villella (Class of \'76) takes the podium. The band grows past 300, with NFL games, the Philadelphia Thanksgiving Day Parade and Phillies World Series appearances.'],
  ['growth','1996','College Marching Band Festival','Villella founds the College Marching Band Festival, which grows from eight to more than twenty bands.'],
  ['modern','2007','Dr. Andrew Yozviak','Yozviak (Class of \'91) becomes marching band director and brings original, boundary-pushing show design.'],
  ['modern','2009','Grand Nationals','First featured exhibition at the Bands of America Grand National Championships in Indianapolis.'],
  ['modern','2012','Ritual Fire','Exhibition at the Bands of America Pittsburgh Regional, returning in 2016. The show is selected for presentation at the 2013 CBDNA National Conference in Greensboro, North Carolina.','',H+'2012-ritual-fire.jpg','Ritual Fire, 2012'],
  ['modern','2013','Sudler finalist','The band is named a Sudler Trophy finalist, performs at the USBands National Championships at MetLife Stadium and marches in the Philadelphia Thanksgiving Day Parade.'],
  ['modern','2014','Atlanta and MetLife','A featured exhibition at the Bands of America Atlanta Regional in the Georgia Dome, and a performance at the USBands National Championships at MetLife Stadium.','',H+'2014-yoz-atlanta.jpg','Dr. Yozviak with the band in the Georgia Dome, 2014'],
  ['modern','2015','Back to Macy\'s','The band returns to the Macy\'s Thanksgiving Day Parade, and its finale is featured in TV ads for the 2016 parade. The field show, Water, also plays USBands Nationals at MetLife Stadium and is presented at the 2016 CBDNA Eastern Division Conference.','',H+'macys-album.jpg','INCOMPARABLE at Macy\'s Herald Square'],
  ['modern','2016','Heinz Field and Paint It Black','The band performs at the Pittsburgh Steelers home opener in September and returns to the Bands of America Pittsburgh Regional. The field show, Paint It Black, is presented at the 2017 CBDNA National Conference in Kansas City.','','img/gameday/steelers.jpg','Halftime at a Pittsburgh Steelers game, 2016'],
  ['modern','2017','Miss America','The featured marching band in the Miss America Show Us Your Shoes Parade on the Atlantic City Boardwalk in September, and a Sudler Trophy finalist for the second time.','','img/history/2017-miss-america.jpg','The Show Us Your Shoes Parade on the Atlantic City Boardwalk, 2017'],
  ['modern','2018','Dr. Adam Gumble, and Indy again','Gumble (Class of \'05) is named Director of Athletic Bands, and the band performs a featured exhibition at Grand Nationals in October.','','img/indy/2018-drumline.jpg','The battery at Grand Nationals, 2018'],
  ['modern','2019','The Sudler Trophy','The John Philip Sousa Foundation awards the band the Sudler Trophy, the highest national honor for a college marching band. WCU is the first NCAA Division II school to receive it, on what we call Sudler Day, September 21, 2019. In November the band marches in the 100th Philadelphia Thanksgiving Day Parade.','big','img/history/2019-sudler.jpg','The Sudler Trophy presentation on our home field, 2019','sudler-2019'],
  ['modern','2020','Eagles playoffs','The band performs at halftime of the Philadelphia Eagles NFC playoff game in January.'],
  ['modern','2021','Eagles home opener','The band performs at the Philadelphia Eagles\' home opener at Lincoln Financial Field.','','img/history/2021-eagles-opener.jpg','The RamBand on the field at the Eagles home opener, 2021, 2021'],
  ['modern','2022','MetLife Stadium','The RamBand takes the field at MetLife Stadium, home of the Giants and Jets.','','img/metlife-2022.jpg','The RamBand at MetLife Stadium, 2022'],
  ['modern','2024','The Rose Parade','The 135th Rose Parade on January 1, 2024, the first band from Pennsylvania\'s State System to march in Pasadena.','big','img/rose/rose-bowl.jpg','The RamBand in front of the Rose Bowl, 2024'],
  ['modern','2024','Sugar Rush','Our 2024 field show takes the RamBand to the USBands Open Class National Championships at MetLife Stadium.','','img/sugar/cmbf-hornline.jpg','Sugar Rush at the 2024 College Marching Band Festival (Chris Maher, Corpsreps Photography)'],
  ['modern','2025','CBDNA Athletic Bands Symposium','A juried performance of Sugar Rush at the College Band Directors National Association Athletic Bands Symposium in Tempe, Arizona.','','img/sugar/guitar.jpg','The Sugar Rush guitar soloist'],
  ['modern','2026','Threads That Bind U.S.','About 350 members bring a 250th-anniversary show to Grand Nationals for a third featured exhibition, with clinics at high schools across Pennsylvania on the way.','big','img/hero-boa.jpg','Grand Nationals, Lucas Oil Stadium, 2026'],
  ['modern','2030','100 years of RamBand','Our centennial. A century of marching, from our first field shows to Pasadena. Alumni of every era, start planning your trip home!','cent100']
];
const ERAS = [['all','All eras'],['early','1889 to the 1960s'],['growth','The Wells and Villella years'],['modern','2000s to the centennial']];

const VIDS = [
  ['bZoXIctFxGQ','Road to the Roses','The film about our journey to Pasadena','hero.jpg'],
  ['Y7HIHnsZi7s','2024 Rose Parade','Our performance on Colorado Boulevard','rose/wide.jpg'],
  ['fxonZnYKPqo','Behind the scenes','Getting ready for the 2024 Rose Parade','rose/shako.jpg'],
  ['9Es4eqnGWkA','Road to the Roses teaser','The trailer','sousa.jpg'],
  ['2MyQySxKSbY','2019 Sudler Trophy','Highlight video','truss.jpg'],
  ['7zP0pmAik1k','Named best in the country','News feature on the Sudler Trophy','sax.jpg'],
  ['HoN4d2pgco4','2015 season','The year we returned to Macy\'s','tuba.jpg'],
  ['iOSPuEPLk68','24th Collegiate Marching Band Festival','Festival performance','maypole.jpg'],
  ['zV7XxqtOwfw','1998 throwback','The RamBand in 1998','flags-practice.jpg']
];

const LEGACY = [
  ['1925','Prof. Ed Zimmer'],['1930s','S. Powell Middleton'],['1940s','Paul Carson and Dr. Alexander Antonowich'],['1966','Richard Boerlin'],
  ['1968','Dr. James Wells','img/history/wells.jpg'],['1992','Dr. John Villella','img/history/villella.jpg'],['2007','Dr. Andrew Yozviak','img/history/yozviak.jpg'],['2018 to today','Dr. Adam Gumble','img/rose/adam.jpg']
];

const TODO1 = ['Complete the 2027 Membership Form (opens March 4)','Audition by Saturday, May 15','Review the handbook','Like and follow our social media'];
const TODO2 = ['Review all handbook contents and important links','Download GroupSpot, UDBapp Pro and Google Drive','Musicians: download Beam and G2 Performance','Download materials from the RamBand Shared Google Drive','Memorize Pregame Opener, ABC Rams fight song and all pregame music','Review 2027 field show music when it is posted','Size your uniform in G2 Performance (by Mon, Aug 2)','Order Dinkles if you need them (by Mon, Aug 2)','Register friends and family for the Family Band','Like and follow our social media'];

const ORIENT = [['8:30 AM','Student leaders report, Swope Lobby'],['9:00 AM','Registration with section leaders'],['10:00 AM','Foundations and fundamentals'],['12:00 PM','Lunch (please pack)'],['1:00 PM','Music rehearsal and auditions, Swope'],['3:00 PM','Music rehearsal and auditions, MWAT'],['4:00 PM','Dismissal']];

const DAYS = [
  {d:'Fri',n:'8/13',t:'Leadership, guard and percussion move-in',goals:['Establish positive relationships','Introduce our core values (PRIDE)','Introduce goal setting and reflective practice','Introduce levels of performance (I, II, III)'],
   s:[['9 AM to 12 PM','Move-in (USH-managed); 10 AM to 12 PM WCU-managed'],['12 to 2 PM','RamBand check-in at Swope: meal card, uniform shirt and cap, lanyard and name tag'],['2 to 8:30 PM','Sectionals and training by caption directors']]},
  {d:'Sat',n:'8/14',t:'Winds move-in and team meeting',goals:['Establish positive relationships','Introduce PRIDE','Introduce goal setting and reflective practice'],
   s:[['9 AM to 12 PM','Move-in; 11 AM leadership meeting in WARE'],['1 to 2:30 PM','Winds check-in at Swope, then the cookout at Matlack garage'],['2:30 PM','Opening session in MWAT, all members'],['3 to 8:30 PM','Music sectionals: foundations, Pregame Opener, ABC Rams, field show part 1']]},
  {d:'Sun',n:'8/15',t:'Hometown Day',theme:'Rep gear from your hometown',goals:['Cultivate relationships','Introduce fundamentals of individual performance','Introduce music ensemble and drill-learning procedures (pregame)'],
   s:[['Morning','Breakfast at Swope or on your own'],['9 AM to 12 PM','Visual sectionals at Matlack Lot: stretch, FULL style intro, stationary commands, 8-to-5 skills'],['1:30 to 4:30 PM','Music sectionals in MWAT: pregame tunes, field show parts 1 and 2'],['6 to 8:30 PM','Visual sectionals: review and refine FULL style']]},
  {d:'Mon',n:'8/16',t:'Sports Day',theme:'Wear your favorite team\'s jersey',goals:['Introduce drill cleaning (pregame)','Introduce field show assembly (part 1)','Vets post-rehearsal meeting'],s:'block'},
  {d:'Tue',n:'8/17',t:'USA Day',theme:'Red, white and blue',goals:['Review drill cleaning (part 1)','Refine music ensemble procedures (part 2)','Refresh pregame'],s:'block'},
  {d:'Wed',n:'8/18',t:'White Lie Day',theme:'A white tee with an appropriate white lie',goals:['Refine drill cleaning (part 1)','Refine field show assembly (part 2)','Clean out all classrooms after afternoon sectionals for Thursday\'s faculty retreat'],s:'block'},
  {d:'Thu',n:'8/19',t:'Sigma and WCU Pride Day',theme:'Rep your letters or your WCU gear',goals:['Refine drill cleaning (part 2)','Refine music ensemble procedures (part 3)','Return meal cards during the morning block'],s:'block'},
  {d:'Fri',n:'8/20',t:'Ram Rally Under the Lights',theme:'Section Color Wars',goals:['Introduce full ensemble rehearsal procedures','Put it all together at the stadium: pregame and portions of our 2027 field show'],
   s:[['All day','Full ensemble rehearsal; be ready to hurry up and wait as we work through first-time logistics'],['Evening','Ram Rally Under the Lights at the stadium']]},
  {d:'Sat',n:'8/21',t:'Friends and Family Preview',theme:'INCOMPARABLE shirts and hats',goals:['Introduce performance day procedures','Engage and inspire a live audience'],
   s:[['Morning','Continental breakfast at Swope'],['9 AM to 12 PM','Rehearsal at Farrell Stadium'],['1 PM','Friends and Family demonstration at Farrell Stadium']]}
];
const BLOCK = [['9 AM to 12 PM','Visual: foundations, drill learning, music warm-up, add music to drill'],['12:30 PM','Lunch at Commons'],['1:30 to 4:30 PM','Music sectionals and subs in MWAT'],['4:30 to 6 PM','Dinner at Commons'],['6 to 8:30 PM','Winds and percussion ensemble at Matlack']];

const ABS = [['Woodwinds and brass','hmorrison@wcupa.edu'],['Color guard','wcucgstaff@gmail.com and hmorrison@wcupa.edu'],['Drumline','darren.hazlett@gmail.com and hmorrison@wcupa.edu'],['Front ensemble','srode672106@gmail.com and hmorrison@wcupa.edu']];

const LINKS = [
  ['folder-open','RamBand Shared Drive','Music, drill, dot charts and forms','https://drive.google.com/drive/folders/1Iz6GOKCn2pyqT-f_LOFk6iFdl91x3jL4?usp=sharing'],
  ['clipboard-check','Absence Request Form','Submit before any absence','https://forms.gle/zCEQYiz1d74DfDSn9'],
  ['footprints','Dinkles order form','$45, orders through Mon, Aug 2','https://docs.google.com/forms/d/e/1FAIpQLSdLIh-swqC65Bd0D8eZkoSjBYKFRY3sk8es__RwoD1KC_TkAg/viewform?usp=publish-editor'],
  ['play','Uniform sizing video','Watch before you size in G2','https://youtu.be/s2hwdE5BKOw'],
  ['calendar-plus','Band Google Calendar','Sync every rehearsal and performance','https://calendar.google.com/calendar/u/0?cid=Z29sZGVucmFtc21hcmNoaW5nYmFuZEBnbWFpbC5jb20'],
  ['scroll-text','Marching Band Constitution','Our governing document','https://docs.google.com/document/d/12ZrGwaTIpFPf2MvSyox1OWL8h4CnKnL77NRNRLAlmik/edit?usp=sharing'],
  ['award','2027 Student Leadership','Coming soon','https://docs.google.com/document/d/1z4uvAQhC-NXUTg7ztMs6BrAQyAOk49O6-KDlMnWyECA/edit?usp=sharing'],
  ['shield-check','WCU Anti-Hazing','Review before check-in','https://www.wcupa.edu/_services/STU/studentLeadershipInvolvement/hazingPrevention.aspx']
];

/* type: dead (deadline), camp, perf (performance), off */
const EV = [
  ['2027-03-04','2027 Membership Form Opens','Join the RamFam for 2027','dead'],
  ['2027-03-20','WCU Accepted Student Day','Come meet the band','evt'],
  ['2027-04-17','WCU Accepted Student Day','Come meet the band','evt'],
  ['2027-05-15','Auditions Due','Winds, battery and front ensemble','dead'],
  ['2027-06-06','Orientation Camp','Leadership and new members, 9 to 5','camp'],
  ['2027-06-27','Orientation Camp','Leadership and new members, 9 to 5','camp'],
  ['2027-08-02','Uniform Sizing and Dinkles Orders Due','Size in the G2 Performance app; Dinkles order form','dead'],
  ['2027-08-13','Training Camp Begins','Leadership, guard and percussion move in','camp'],
  ['2027-08-14','Winds Move In','Training camp runs through Fri, Aug 20','camp'],
  ['2027-08-21','Friends and Family Preview','Farrell Stadium, 1 PM','perf'],
  ['2027-08-23','Classes Begin','Fall semester','evt'],
  ['2027-09-04','Off','Labor Day weekend','off'],
  ['2027-09-11','Exhibition','Site TBD','perf'],
  ['2027-09-18','Football vs. Edinboro','Farrell Stadium','perf'],
  ['2027-09-25','Exhibition','Site TBD','perf'],
  ['2027-10-02','Football vs. East Stroudsburg','Farrell Stadium (Homecoming TBD)','perf'],
  ['2027-10-03','Collegiate Marching Band Festival','Presented by Vivace Productions','perf','vivace'],
  ['2027-10-09','Off','Fall break','off'],
  ['2027-10-16','Exhibition','Site TBD','perf'],
  ['2027-10-23','Football vs. Kutztown','Farrell Stadium','perf'],
  ['2027-10-30','Football vs. Bloomsburg','Farrell Stadium','perf'],
  ['2027-11-06','Exhibition','Site TBD','perf'],
  ['2027-11-13','Football vs. Gannon','Farrell Stadium (or PSAC Championship, TBD)','perf'],
  ['','West Chester Holiday Parade','Date TBD','perf']
];
const TYPES = [['all','All'],['perf','Performances'],['camp','Rehearsals'],['evt','Events'],['dead','Deadlines']];
const TYPE_LABEL = {perf:'Performance',camp:'Rehearsal',evt:'Event',dead:'Deadline',off:'Off'};

const STAFF = [
  ['Color Guard Director','Todd Marcocci'],['Color Guard Coordinator','Amy Buddock'],['Color Guard Instructors','Lexi Ashton, Chris Cromwell, Shannon Merrill, Amanda Markey, Dr. John Taylor, Makenzie Wrightstone, Kevin McKeeman'],
  ['Battery Director','Darren Hazlett'],['Battery Coordinator','Nick Buddock'],['Battery Instructors','Cody Gross, Justin Welker'],
  ['Front Ensemble Director','Sean Rode'],['Front Ensemble Instructors','Laura Sachaczenski, Grace Tyson'],['Wind Instructors','Brian Cox, Jonathan Virtue'],
  ['Graduate Assistants','Ryan Miller, Ben Novak'],['Guard Design and Choreography','Todd Marcocci'],['Wind Arrangements','Dr. Andrew Yozviak'],
  ['Battery Arrangements','Darren Hazlett'],['Front Ensemble Arrangements','Jarod Sullivan'],['Drill Design','Ian Flint']
];

const MOMENTS = [
  ['trophy','2019 Sudler Trophy','The first NCAA Division II band to win the highest national honor for a college marching band.','sudler-2019'],
  ['flag','2024 Rose Parade','The 135th Rose Parade in Pasadena, seen by an audience of millions.'],
  ['star','Macy\'s Thanksgiving Day Parade','New York City in 1986 and again in 2015.'],
  ['award','Grand Nationals','Featured exhibitions in Indianapolis in 2009, 2018 and 2026.'],
  ['bus','NFL and MLB','Shea Stadium in 1970, the Phillies in the World Series, and the Eagles\' home opener in 2021.'],
  ['music','Bowl games','The Burley Bowl, Cigar Bowl and Tangerine Bowl with Golden Rams football.']
];

const SOC = [
  ['instagram','Instagram @wcuramband','https://instagram.com/wcuramband'],
  ['facebook','Facebook @WCURamBand','https://www.facebook.com/WCURamBand/'],
  ['tiktok','TikTok @wcu_ramband','https://www.tiktok.com/@wcu_ramband'],
  ['youtube','YouTube: Wells School of Music','https://www.youtube.com/@wellsschoolofmusic'],
  ['vimeo','Wells School of Music live stream','https://vimeo.com/wsom'],
  ['linktree','Linktree','https://linktr.ee/wcuparamband']
];

/* ---------- render ---------- */
const prideHTML = PRIDE.map(([l,h,p,img,pos]) => `<div class="ph" style="background-image:linear-gradient(180deg,rgba(42,24,48,.55) 0%,rgba(42,24,48,.92) 62%),url('${img}');background-position:center,${pos}"><div class="L">${l}</div><h4>${h}</h4><p>${esc(p)}</p></div>`).join('');
$('#prideHome').innerHTML = prideHTML; $('#prideMembers').innerHTML = prideHTML;

/* timeline */
let era = 'all';
const drawTL = () => {
  $('#eraBtns').innerHTML = ERAS.map(([k,l]) => `<button class="chip" data-era="${k}" aria-pressed="${k===era}">${l}</button>`).join('');
  $('#timeline').innerHTML = TL.map((t,i) => [t,i]).filter(([t]) => era==='all' || t[0]===era).map(([[,y,h,p,cl,img,cap,bdg],i]) => `<li class="${cl||''}"><span class="yr">${y}</span><div><h4>${esc(h)}</h4><p>${esc(p)}</p>${bdg ? `<span class="tl-badge"><img class="lt" src="img/logo-${bdg}.png" alt="2019 Sudler Trophy recipient"><img class="dk" src="img/logo-${bdg}-gold.png" alt=""></span>` : ''}</div>${img ? `<button class="th" data-ph="${esc(img)}" data-cap="${esc(cap||'')}" aria-label="View photo: ${esc(cap||h)}"><img src="${esc(img)}" alt="${esc(cap||'')}" loading="lazy"></button>` : ''}</li>`).join('');
};
$('#eraBtns').addEventListener('click', e => { const b = e.target.closest('[data-era]'); if (b) { era = b.dataset.era; drawTL(); } });
drawTL();

$('#vids').innerHTML = VIDS.map(([id,t,s,img]) => `<a class="vid" href="https://www.youtube.com/watch?v=${id}"><img src="img/${img}" alt="" loading="lazy"><span class="play">${icon('play')}</span><div><b>${esc(t)}</b><span>${esc(s)}</span></div></a>`).join('');
$('#legacy').innerHTML = LEGACY.map(([y,n,img]) => `<div class="person${img?' has-ph':''}">${img ? `<button class="av" data-ph="${esc(img)}" data-cap="${esc(n)}" aria-label="View photo: ${esc(n)}"><img src="${esc(img)}" alt="${esc(n)}" loading="lazy"></button>` : ''}<div><small>${esc(y)}</small><b>${esc(n)}</b></div></div>`).join('');

/* to-dos */
const todoState = store.get('rb-todo') || {};
const drawTodo = (list, el, bar, key) => {
  el.innerHTML = list.map((t,i) => `<li><label><input type="checkbox" id="${key}${i}" ${todoState[key+i]?'checked':''}><span>${esc(t)}</span></label></li>`).join('');
  const upd = () => { const n = list.filter((_,i) => todoState[key+i]).length; $(bar).style.width = (n/list.length*100)+'%'; };
  el.addEventListener('change', e => { todoState[e.target.id] = e.target.checked; store.set('rb-todo', todoState); upd(); });
  upd();
};
drawTodo(TODO1, $('#todo1'), '#p1', 'a'); drawTodo(TODO2, $('#todo2'), '#p2', 'b');

$('#orient').innerHTML = ORIENT.map(([t,e]) => `<tr><td>${t}</td><td>${esc(e)}</td></tr>`).join('');

/* camp days */
let day = 0;
const drawDays = () => {
  $('#days').innerHTML = DAYS.map((d,i) => `<button data-d="${i}" aria-pressed="${i===day}">${d.d}<small>${d.n}</small></button>`).join('');
  const d = DAYS[day], rows = d.s === 'block' ? BLOCK : d.s;
  $('#dayview').innerHTML = `${d.theme ? `<span class="theme">${icon('sparkles')}${esc(d.theme)}</span>` : ''}<h3>${esc(d.d)} ${esc(d.n)} · ${esc(d.t)}</h3>
    <div class="split" style="align-items:start;margin-top:14px"><table class="sched">${rows.map(([t,e]) => `<tr><td>${esc(t)}</td><td>${esc(e)}</td></tr>`).join('')}</table>
    <div><h4 style="margin-bottom:8px">Goals</h4><ul>${d.goals.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div></div>`;
};
$('#days').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { day = +b.dataset.d; drawDays(); } });
drawDays();

$('#absenceTo').innerHTML = ABS.map(([s,e]) => `<tr><td>${esc(s)}</td><td>${esc(e)}</td></tr>`).join('');
$('#mlinks').innerHTML = LINKS.map(([i,t,s,u]) => `<a href="${u}">${icon(i)}<span><b>${esc(t)}</b><small>${esc(s)}</small></span>${icon('external-link')}</a>`).join('');

/* calendar */
const parse = s => { if (!s) return null; const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); };
const today = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], WD = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
let filt = 'all';
const drawCal = () => {
  $('#calFilters').innerHTML = TYPES.map(([k,l]) => `<button class="chip" data-t="${k}" aria-pressed="${k===filt}">${l}</button>`).join('');
  const t0 = today(); let lastM = '';
  $('#cal').innerHTML = EV.filter(e => filt==='all' || e[3]===filt).map(([ds,h,s,ty,lg]) => {
    const d = parse(ds); const mk = d ? MON[d.getMonth()]+' '+d.getFullYear() : 'Date to be announced';
    const head = mk !== lastM ? `<div class="mhead">${mk}</div>` : ''; lastM = mk;
    return head + `<div class="ev ${d && d < t0 ? 'past' : ''}"><div class="dt"><small>${d ? WD[d.getDay()] : ''}</small><b>${d ? d.getDate() : 'TBD'}</b><small>${d ? MON[d.getMonth()] : ''}</small></div><div><h4>${esc(h)}</h4><p>${esc(s)}</p>${lg ? `<span class="ev-logo"><img class="lt" src="img/logo-${lg}.png" alt="Vivace Productions"><img class="dk" src="img/logo-${lg}-white.png" alt=""></span>` : ''}</div><span class="tag ${ty}">${TYPE_LABEL[ty]}</span></div>`;
  }).join('');
};
$('#calFilters').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) { filt = b.dataset.t; drawCal(); } });
drawCal();

const nextUp = () => {
  const t0 = today(); const n = EV.find(e => e[0] && parse(e[0]) >= t0 && e[3] !== 'off');
  if (!n) return '';
  const d = parse(n[0]); const days = Math.round((d - t0) / 864e5);
  const cd = days === 0 ? 'Today!' : days === 1 ? 'Tomorrow' : `In ${days} days`;
  return `<div class="next"><div class="d"><span>${MON[d.getMonth()]}</span><b>${d.getDate()}</b></div><div><p class="kicker" style="color:var(--gold);margin:0">Next up</p><h3>${esc(n[1])}</h3><p>${WD[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()} · ${esc(n[2])}</p></div><div class="cd">${cd}</div></div>`;
};
$('#nextHome').innerHTML = nextUp(); $('#nextCal').innerHTML = nextUp();

$('#staff').innerHTML = STAFF.map(([r,n]) => `<div class="person"><small>${esc(r)}</small><b>${esc(n)}</b></div>`).join('');
$('#alumMoments').innerHTML = MOMENTS.map(([i,h,p,bdg]) => `<div class="card">${bdg ? `<span class="tl-badge" style="margin:0 0 10px"><img class="lt" src="img/logo-${bdg}.png" alt=""><img class="dk" src="img/logo-${bdg}-gold.png" alt=""></span>` : ''}<h3>${icon(i)}${esc(h)}</h3><p>${esc(p)}</p></div>`).join('');
document.querySelectorAll('[data-b]').forEach(el => { el.innerHTML = brand(el.dataset.b); });
$('#soc').innerHTML = SOC.map(([b,l,u]) => `<a href="${u}" aria-label="${esc(l)}" title="${esc(l)}">${brand(b)}</a>`).join('') + `<a href="mailto:goldenramsmarchingband@gmail.com" aria-label="Email the Band Office" title="Email the Band Office">${icon('mail')}</a>`;

/* centennial */
const cent = () => {
  const t0 = today(), c = new Date(2030,0,1); const days = Math.max(0, Math.round((c - t0) / 864e5));
  const pics = [['1930-band.jpg','The marching band, 1930'],['1969-band-3.jpg','The Golden Rams, 1969'],['1986-drumline.jpg','Drumline, 1986']];
  return `<div class="centgrid"><div><p class="kicker" style="color:var(--gold)">1930 to 2030</p><div class="big100">100</div><div class="yrs">1930 <i></i> 2030</div>
  <h2>Celebrating 100 years of RamBand</h2><p class="lede" style="color:#e3d6ea">Our band program began with the Normal Band in 1889, and our marching band took the field in 1930. In 2030 we celebrate a century of INCOMPARABLE, and every Ram, past and present, is part of the story.</p>
  <div class="count"><div><b>1930</b><span>Marching band founded</span></div><div><b>2030</b><span>Centennial year</span></div><div><b>${days.toLocaleString()}</b><span>Days to go</span></div></div></div>
  <div class="strip">${pics.map(([f,c]) => `<button data-ph="img/history/${f}" data-cap="${esc(c)}" aria-label="View photo: ${esc(c)}"><img src="img/history/${f}" alt="${esc(c)}" loading="lazy"></button>`).join('')}</div></div>`;
};
$('#centHome').innerHTML = cent(); $('#centAbout').innerHTML = cent();

/* lightbox for archival photos */
const GALS = {
  _order: ['indy','rose','sugar','gameday','history'],
  rose: { tab:'Rose Parade', title:'The road to Pasadena', lede:'The 135th Rose Parade on January 1, 2024, was one of the biggest days in our history. Tap any photo to see it larger.', dir:'img/rose/', items:[
    ['rose-bowl','b','The full RamBand in front of the Rose Bowl'],
    ['wide','w','Marching down the parade route past the Norton Simon Museum'],
    ['sunset','t','Lining up on parade morning'],
    ['float','','Our float on the parade route'],
    ['seal','','The WCU seal, made entirely of flowers'],
    ['adam','w','Dr. Gumble leading the band down the route'],
    ['shako','t','Adding roses and mums to our shakos'],
    ['highfive','t','A high five for a young fan along the route'],
    ['members','','Flowers in hand on parade day'],
    ['love','','Our color guard beside the LOVE float'],
    ['panorama','w','A final run-through before the parade'],
    ['trumpet','','Trumpets on the parade route'],
    ['adam-point','','Dr. Gumble on the parade route'],
    ['crowd','t','The crowd along the route'],
    ['directors','','Celebrating with our float after the parade'],
    ['award','w','Receiving a commemorative Rose Parade drumhead']]},
  sugar: { tab:'Sugar Rush', title:'Sugar Rush', lede:'Our 2024 field show, from the College Marching Band Festival at home to the USBands Open Class National Championships at MetLife Stadium, and a juried performance at the 2025 CBDNA Athletic Bands Symposium. Tap any photo to see it larger.', dir:'img/sugar/', items:[
    ['cmbf-hornline','b','The hornline at the 2024 College Marching Band Festival (Chris Maher, Corpsreps Photography)'],
    ['guitar','w','The guitar soloist beside the sundae'],
    ['cupcake','w','A sugar-dusted finale on top of the cupcake'],
    ['lollipop','t','Color guard with giant lollipops'],
    ['duo','w','A color guard duet in front of the hornline'],
    ['drumline','w','The battery takes the field at MetLife Stadium'],
    ['rifle-jump','t','Color guard rifle work (Chris Maher, Corpsreps Photography)'],
    ['neon','','Color guard in neon'],
    ['hornline','w','The hornline in full sound'],
    ['trumpets','w','The trumpet line under the lights'],
    ['marimba','','Front ensemble under the lights'],
    ['flag','','Color guard flag work at MetLife Stadium'],
    ['dm-usbands','','Our drum major at the 2024 USBands Open Class National Championships'],
    ['dm-metlife','','Ram horns up at MetLife Stadium']]},
  gameday: { tab:'Game Day', title:'Game day', lede:'Saturdays in West Chester, plus NFL Sundays with the Steelers and the Eagles. Tap any photo to see it larger.', dir:'img/gameday/', items:[
    ['stands','b','The RamBand in the stands on game day'],
    ['roar','','Ram claws up'],
    ['drum-major','t','Our drum major on the podium'],
    ['flag-pose','w','Color guard with a WCU flag'],
    ['soloist','t','A color guard soloist in sequins'],
    ['flag-smile','','Color guard in the game-day jersey'],
    ['mannequin','t','One of the sequined mannequins from the show'],
    ['sabre','w','Sabre work in the sequined costume'],
    ['snare','t','The snare line on the home field'],
    ['lift','w','A color guard lift during the show'],
    ['steelers','b','Halftime at a Pittsburgh Steelers game, 2016'],
    ['../sugar/backflip','','Celebrating on the home field'],
    ['../sugar/guard-five','','Color guard before kickoff'],
    ['../sugar/guard-fun','','Color guard friends on the track'],
    ['eagles-playoff-drum-majors','w','Our drum majors at an Eagles playoff game'],
    ['eagles-playoff-trumpets','w','Trumpets on the field at an Eagles playoff game']]},
  indy: { tab:'Grand Nationals', title:'Greetings from Indianapolis, 2026', lede:'Threads That Bind U.S., our 2026 featured exhibition at the Bands of America Grand National Championships in Lucas Oil Stadium. Tap any photo to see it larger.', dir:'img/indy/', items:[
    ['postcard','b','Greetings from Indianapolis'],
    ['exhibition','w','Our featured exhibition at Lucas Oil Stadium'],
    ['trumpets','w','Trumpets on the field at Lucas Oil Stadium'],
    ['anthem','b','The anthem set, seen from the upper deck, 2026']]},
  history: { tab:'Historic', title:'Through the years', lede:'From the Normal Band to the Sudler Trophy, nearly a century of RamBand photos. Tap any photo to see it larger.', dir:'img/history/', items:[
    ['1914-parade','w','Parading for a baseball game against Millersville, 1914'],
    ['1930-band','w','The marching band, 1930'],
    ['1930-marching','w','Taking the field in new uniforms, 1930s'],
    ['1951-band','w','The band in 1951'],
    ['wells','t','Dr. James Wells, director from 1968'],
    ['1969-band-3','','Plumed shakos and bold new uniforms, 1969'],
    ['1969-band','','The Golden Rams Marching Band, 1969'],
    ['1969-band-2','w','On the field, 1969'],
    ['1972-band','w','Curvilinear drill, 1972'],
    ['1974-interland','t','The Interland Marching Band Film Series, 1974'],
    ['1980s-vet','w','On the field at Veterans Stadium, 1980s'],
    ['1986-drumline','w','The drumline the year of our Macy\'s debut, 1986'],
    ['villella','','Dr. John Villella, director from 1992'],
    ['yozviak','','Dr. Andrew Yozviak with the band'],
    ['2012-ritual-fire','w','Ritual Fire, 2012'],
    ['2014-yoz-atlanta','w','Bands of America Atlanta Regional, 2014'],
    ['2014-metlife','','MetLife Stadium, 2014'],
    ['macys-album','','INCOMPARABLE at Macy\'s, 2015'],
    ['2017-miss-america','t','The Show Us Your Shoes Parade in Atlantic City, 2017'],
    ['../indy/2018-aerial','w','Our 2018 show from the upper deck at Lucas Oil Stadium'],
    ['../indy/2018-drumline','w','The battery at Grand Nationals, 2018'],
    ['../indy/2018-guard-trees','b','Color guard on the tree set pieces at Grand Nationals, 2018'],
    ['2019-sudler','b','The Sudler Trophy presentation on our home field, 2019']]}
};
let gal = 'indy';
function drawGal(){
  const g = GALS[gal];
  $('#galTabs').innerHTML = GALS._order.map(k => [k,GALS[k]]).map(([k,v]) => `<button class="chip" data-gal="${k}" aria-pressed="${k===gal}">${esc(v.tab)}</button>`).join('');
  $('#galTitle').textContent = g.title; $('#galLede').textContent = g.lede;
  $('#rose').innerHTML = g.items.map(([f,c,cap]) => `<button class="${c}" data-ph="${g.dir}${f}.jpg" data-cap="${esc(cap)}" aria-label="View photo: ${esc(cap)}"><img src="${g.dir}${f}.jpg" alt="${esc(cap)}" loading="lazy"></button>`).join('');
}
drawGal();
$('#galTabs').addEventListener('click', e => { const b = e.target.closest('[data-gal]'); if (b) { gal = b.dataset.gal; drawGal(); } });

const lb = $('#lb');
document.addEventListener('click', e => { const b = e.target.closest('[data-ph]'); if (!b) return; $('#lbimg').src = b.dataset.ph; $('#lbimg').alt = b.dataset.cap; $('#lbcap').textContent = b.dataset.cap; lb.showModal(); });
$('#lbx').addEventListener('click', () => lb.close());
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });

/* routing */
const VIEWS = ['home','about','join','members','alumni','calendar','contact'];
const SUB = {'m-org':'members','m-found':'members','m-abilities':'members','m-resp':'members','m-avail':'members','m-flex':'members','m-sust':'members','m-ready':'members','m-camp':'members','m-way':'members','m-attend':'members','m-uniform':'members','m-syllabus':'members','m-links':'members','m-support':'members'};
const route = () => {
  const h = location.hash.slice(1); const v = VIEWS.includes(h) ? h : (SUB[h] || 'home');
  document.querySelectorAll('.view').forEach(s => s.hidden = s.dataset.view !== v);
  document.querySelectorAll('.nav a').forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#'+v ? 'page' : 'false'));
  $('#nav').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded','false');
  if (SUB[h]) { const t = document.getElementById(h); if (t) requestAnimationFrame(() => t.scrollIntoView()); } else window.scrollTo(0,0);
};
addEventListener('hashchange', route);
$('#menuBtn').addEventListener('click', () => { const o = $('#nav').classList.toggle('open'); $('#menuBtn').setAttribute('aria-expanded', o); });
/* RAMS floating bar on the Member Handbook */
(() => {
  const bar = $('#rams'), anchor = $('#m-abilities'), view = $('#v-members');
  const upd = () => {
    if (view.hidden) { bar.hidden = true; return; }
    bar.hidden = anchor.getBoundingClientRect().bottom > 0;
    const ids = ['m-resp','m-avail','m-flex','m-sust']; let cur = '';
    ids.forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * 0.4) cur = id; });
    bar.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
  };
  addEventListener('scroll', upd, {passive:true}); addEventListener('hashchange', () => setTimeout(upd, 50));
  $('#ramsTop').addEventListener('click', () => scrollTo({top:0, behavior:'smooth'}));
  upd();
})();
fillIcons(document);
route();
}

