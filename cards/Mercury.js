/*
  MERCURY  /  52 faces + 1 back
  The entire deck is in this file. Save it as Mercury.js and load it with
  a local script tag before the game script, or load it
  with require('./Mercury.js') in Node. No packages or network access needed.

  Use an image with img.src = MercuryDeck.src('As') in a browser.
  Keep a 5 to 7 aspect ratio. The corners are already rounded.
  MercuryDeck.svg('As') gives a complete, editable SVG string.
  MercuryDeck.codes lists the 53 asset IDs. Ten is T, e.g. Th or 10h.
  Suits are s / h / c / d. Use 'back' for all hidden cards.

  Use this optional Node snippet to export the individual SVGs.
    const deck = require('./Mercury.js');
    const fs = require('node:fs');
    fs.mkdirSync('cards', {recursive:true});
    for (const id of deck.codes) fs.writeFileSync('cards/' + id + '.svg', deck.svg(id));
*/
(function(root){
  'use strict';
  const suits={s:'spades',h:'hearts',c:'clubs',d:'diamonds'};
  const values='A23456789TJQK';
  const codes=Object.keys(suits).flatMap(s=>Array.from(values,r=>r+s)).concat('back');
  function code(input){
    const c=String(input).trim().replace(/^10/,'T');
    if(/^(back|\*)$/i.test(c))return 'back';
    const id=c.slice(0,1).toUpperCase()+c.slice(1).toLowerCase();
    if(!codes.includes(id))throw Error('Unknown playing card '+input);
    return id;
  }
  // Each original rank outline starts with its optical width.
  const glyphs={
    A:[86,'M40 -1H47L81 96H86V100H49V96H58L49 69H20L14 86C12 92 14 96 24 96V100H0V96C5 96 7 94 10 86ZM21.5 64H47L35 26Z'],
    2:[71,'M4 96C11 73 47 50 47 22C47 10 42 3 32 3C22 3 14 8 13 14C28 13 30 35 15 36C7 37 2 31 2 23C2 10 16 -2 35 -2C54 -2 68 7 68 23C68 47 33 60 15 83H50C60 83 63 79 66 66H70L66 100H4Z'],
    3:[71,'M4 19C4 7 19 -2 35 -2C55 -2 66 8 66 22C66 35 55 42 41 46C59 48 69 57 69 72C69 90 53 102 32 102C14 102 2 93 2 81C2 74 7 69 14 69C28 69 30 88 15 90C19 95 25 98 32 98C43 98 48 89 48 73C48 57 41 49 29 49H22V44H29C40 44 45 36 45 21C45 10 41 2 32 2C25 2 19 5 16 10C29 10 30 29 15 30C9 30 4 25 4 19Z'],
    4:[80,'M0 68L51 -1H61V66H76V72H61V96H72V100H29V96H41V72H0ZM8 66H41V21Z'],
    5:[71,'M9 0H63L61 16H13L11 46C16 39 25 35 36 35C55 35 69 47 69 67C69 87 54 102 32 102C13 102 2 92 2 81C2 73 7 69 13 69C27 69 29 88 15 90C18 95 24 98 32 98C44 98 48 86 48 68C48 48 43 41 32 41C22 41 15 46 10 55H5Z'],
    6:[74,'M23 52C27 43 34 39 45 39C62 39 72 52 72 69C72 89 57 102 37 102C14 102 2 85 2 59C2 22 24 -1 46 -1C59 -1 68 6 68 15C68 21 64 26 58 26C46 26 43 10 55 5C52 3 49 3 45 3C30 3 23 22 23 52ZM24 71C24 91 28 98 38 98C46 98 51 91 51 70C51 49 47 44 39 44C30 44 24 55 24 71Z'],
    7:[72,'M3 0H71V5C57 32 48 60 46 89C45 97 42 102 34 102C27 102 23 98 23 90C23 72 47 39 60 17H22C11 17 8 21 5 35H1Z'],
    8:[74,'M20 53C10 47 4 39 4 27C4 10 19 -2 38 -2C55 -2 68 7 68 21C68 32 62 38 51 44C65 51 72 60 72 72C72 90 56 102 36 102C16 102 2 93 2 77C2 66 9 59 20 53ZM46 41C52 36 55 29 55 20C55 9 48 2 37 2C27 2 20 8 20 17C20 27 30 32 46 41ZM25 56C19 61 16 67 16 78C16 90 23 98 36 98C48 98 55 91 55 81C55 71 42 65 25 56Z'],
    T:[114,'M0 13C12 11 22 5 28 0H32V96H43V100H0V96H12V15L0 18ZM49 50C49 15 63 -2 81 -2C101 -2 114 15 114 50C114 85 100 102 81 102C62 102 49 85 49 50ZM69 50C69 90 73 98 81 98C90 98 94 90 94 50C94 10 90 2 81 2C73 2 69 10 69 50Z'],
    J:[64,'M20 0H64V4H54V65C54 89 44 102 24 102C10 102 0 94 0 82C0 74 5 69 12 69C26 69 27 89 13 90C15 95 19 98 25 98C31 98 33 93 33 82V4H20Z'],
    Q:[91,'M45 102C20 102 2 80 2 50C2 21 20 -2 45 -2C71 -2 89 21 89 50C89 73 78 90 62 98C70 108 79 113 92 110V114C72 121 58 116 49 102ZM25 50C25 61 26 69 27 76C34 65 46 70 57 87C64 81 66 67 66 50C66 14 58 2 45 2C32 2 25 14 25 50ZM29 83C32 93 37 98 46 98C40 84 33 75 29 83Z'],
    K:[90,'M0 0H41V4H31V52L62 15C68 8 65 4 56 4V0H86V4C78 4 74 8 66 17L48 38L84 96H90V100H48V96H59L34 54L31 58V96H41V100H0V96H10V4H0Z']
  };
  const corners={
    s:'M50 0C48 17 3 38 3 62C3 85 31 94 46 74Q44 91 31 100H69Q56 90 54 74C70 94 97 85 97 62C97 38 52 17 50 0Z',
    c:'M38 43C17 24 28 0 50 0C72 0 83 24 62 43C79 31 100 42 100 61C100 85 71 94 55 73Q56 91 70 100H30Q44 91 45 73C29 94 0 85 0 61C0 42 21 31 38 43Z',
    h:'M50 100C46 80 1 58 1 27C1 0 35 -10 50 20C65 -10 99 0 99 27C99 58 54 80 50 100Z',
    d:'M50 0Q62 28 94 50Q63 70 50 100Q37 70 6 50Q38 28 50 0Z'
  };
  const silver=['020206','0a0a11','1a1820','353139','66636d','a29eaa','d5d3d9','f4f4f7','ffffff'];
  const ruby=['050003','160007','39000c','69000d','ab0019','e60023','ff293f','ff8c91','fff5f0'];
  function svg(input){
    const id=code(input), back=id==='back', r=id[0], s=back?'s':id[1], red=s==='d'||s==='h';
    const title=back?'Mercury back':({A:'Ace',J:'Jack',Q:'Queen',K:'King',T:'10'}[r]||r)+' of '+suits[s];
    const colors=red?ruby:silver;
    const prefix='m'+id;
    let defs='',art='';
    const url=k=>'url(#'+prefix+k+')';
    const color=i=>typeof i==='number'?'#'+colors[i]:i[0]==='#'?i:url(i);
    function ramp(name,params,stops,radial=false){
      const xy=params.split(' '), tag=radial?'radialGradient':'linearGradient';
      const attributes=(radial?['cx','cy','r','fx','fy']:['x1','y1','x2','y2']).slice(0,xy.length)
        .map((key,i)=>' '+key+'="'+xy[i]+'%"').join('');
      defs+='<'+tag+' id="'+prefix+name+'"'+attributes+'>'+stops.split(' ').map(item=>{
        const [at,v,a]=item.split(':');
        return '<stop offset="'+at+'%" stop-color="'+(v.length>1?'#'+v:color(+v))+'"'+(a?' stop-opacity="'+a+'"':'')+'/>';
      }).join('')+'</'+tag+'>';
    }
    const path=(d,c,o=1)=>'<path d="'+d+'" fill="'+color(c)+'"'+(o===1?'':' opacity="'+o+'"')+'/>';
    const group=(t,contents)=>'<g transform="'+t+'">'+contents+'</g>';
    const line=(d,c,w,o=1)=>'<path d="'+d+'" stroke="'+color(c)+'" stroke-width="'+w+'" opacity="'+o+'" fill="none"/>';
    const both=(left,other=left)=>left+group('translate(400 0) scale(-1 1)',other);
    const star='M0 -43C1 -5 3 -2 29 0C3 2 1 5 0 43C-1 5 -3 2 -29 0C-3 -2 -1 -5 0 -43Z';
    const spark=(x,y,k)=>group('translate('+x+' '+y+') scale('+k+')','<circle r="50" fill="'+url('light')+'"/>'+path(star,'#fffefa'));
    ramp('light','50 50 50','0:ffffff:.88 13:8:.49 48:7:.14 100:6:0',true);
    ramp('paper','3 0 95 100','0:22232d 17:0b0b10 35:030305 61:07060a 82:020203 100:17171e');
    ramp('rim','20 0 78 100','0:d6d9e0 9:484854 23:28272e 48:a4a5b1 64:55535f 78:26252a 100:ababba');
    ramp('ink','0 0 15 100',red?'0:ff9091 16:ff4c54 65:ff2536 100:ff4350':'0:ffffff 35:f7f8ff 85:dedfe9 100:c8cada');
    ramp('metal','3 18 98 81','0:2 6:4 13:8 15:6 21:2 28:0 31:3 41:6 54:8 61:5 64:2 72:0 78:1 82:4 91:8 95:3 100:1');
    ramp('film','0 0 6 100','0:7 7:4 18:1 27:0 34:2 45:7 47:8 50:4 54:2 68:0 76:2 83:5 90:1 95:5 100:0');
    ramp('reflect','0 72 100 37','0:0 15:2 24:6 28:8 34:3 38:1 47:0 68:2 75:4 79:8 86:5 94:2 100:1');
    ramp('spire','0 0 100 0','0:3 14:1 32:0 42:4 47:7 49:2 52:6 58:0 67:2 76:4 89:0 94:3 100:7');
    ramp('side','12 0 86 100','0:5 15:0 33:1 47:4 55:8 63:6 67:3 85:0 100:1');
    ramp('flare','0 3 91 98','0:3 16:6 34:8 67:8 82:6 100:2');
    ramp('dark','0 0 94 100','0:4 31:0 55:1 62:3 85:0 100:4');
    ramp('lobe','46 38 62 36 29','0:7 13:5 36:3 48:1 56:0 68:0 75:3 78:6 81:1 89:0 96:4 100:1',true);
    ramp('gloss','59 27 75 62 23','0:8 11:7 23:5 38:3 50:0 62:1 75:3 81:6 88:2 96:0 100:6',true);
    ramp('drop','30 49 72 27 57','0:7 14:5 28:3 50:2 66:1 77:3 86:6 93:3 100:0',true);
    ramp('core','59 53 72 59 49','0:6 17:5 42:3 54:2 71:1 82:0 92:4 100:1',true);
    ramp('shine','0 25 100 75','0:8:0 24:7:.83 50:8 76:7:.68 100:8:0');
    if(back){
      ramp('reverseStock','0 0 100 100','0:1b1b22 18:0a0a11 50:020204 82:0a0a11 100:1b1b22');
      ramp('reverseRim','20 0 80 100','0:cdcfd9 12:474750 30:31303a 50:a4a5b1 70:31303a 88:474750 100:cdcfd9');
    }
    function stem(){
      return both(
        path('M200 225C186 316 184 366 93 417C158 405 167 400 200 400Z','metal')+
        path('M200 230C195 306 189 374 114 408C165 394 180 385 200 338Z','film')+
        path('M195 294Q195 389 145 401Q195 391 197 370Z',1)+
        path('M199 297Q195 376 183 388L198 386Z','reflect')+
        path('M184 345Q166 385 109 411Q161 392 184 345Z',7)
      )+path('M93 417Q200 378 307 417Q201 390 93 417Z','metal')+
      path('M157 402Q200 383 244 403Q194 396 157 402Z',3);
    }
    function spade(){
      const body='M200 3C195 75 99 120 48 191C-18 280 32 371 150 347C85 341 102 294 147 281C193 269 191 235 200 232C209 235 207 269 253 281C298 294 315 341 250 347C368 371 418 280 352 191C301 120 205 75 200 3Z';
      const edge=path('M195 29C171 115 52 151 28 242C58 186 131 203 195 29Z','metal')+
        path('M189 49C162 125 64 151 43 210Q76 187 107 165Q174 113 189 49Z',0)+
        path('M175 77C143 132 83 145 65 186C80 170 142 140 175 77Z','flare')+
        path('M122 143Q83 169 79 184Q98 171 122 143Z',8)+
        path('M50 201C24 235 17 276 47 311C24 276 36 250 64 229C39 243 38 229 50 201Z','film')+
        path('M113 244C52 247 26 307 94 337C50 301 75 269 113 244Z','side')+
        path('M64 266Q37 290 62 313Q52 292 64 266Z',7)+
        path('M144 347C71 349 55 288 131 266Q170 255 180 237Q161 271 127 284C95 296 87 339 144 347Z','metal')+
        path('M101 338Q69 301 145 267C85 282 68 314 101 338Z',0)+
        path('M98 316C112 271 163 288 189 233Q181 264 143 281Q106 295 98 316Z','flare')+
        path('M170 259C127 284 82 268 83 313Q67 272 137 266Z','shine');
      return path(body,'film')+both(edge)+
        path('M200 10C181 172 57 165 51 254C120 246 155 268 199 224C255 266 287 243 348 260C343 180 222 173 200 10Z','dark')+
        path('M199 16C181 165 67 190 64 234C85 219 93 228 121 218C187 194 198 116 199 16Z','reflect')+
        path('M197 63C183 147 91 185 70 223C96 186 184 185 197 63Z',0)+
        path('M193 100Q178 162 106 207Q177 177 193 100Z','shine')+
        path('M202 36C229 179 337 188 343 243C310 217 299 248 251 227C214 212 211 189 194 184Q212 136 202 36Z','gloss')+
        path('M210 78C224 142 299 167 332 222C313 205 301 215 281 204Q234 186 210 78Z','side')+
        path('M230 132C259 181 291 174 318 208C298 194 279 209 230 132Z','flare')+
        path('M202 34Q219 174 199 213Q208 121 202 34Z',6)+
        path('M118 228C158 235 168 203 197 190Q168 224 118 228Z','metal')+
        path('M199 213C184 219 167 235 139 237Q181 242 199 213ZM205 208Q235 241 264 236Q243 229 205 208Z',0)+
        both(path('M200 3Q181 92 112 122Q192 75 200 3Z',7))+
        line(body,'metal',1.45)+stem()+spark(278,186,.64)+spark(67,184,.36);
    }

    function heart(){
      const body='M200 406C185 288 14 255 14 134C14 54 100 8 165 65C180 78 193 100 200 129C207 100 220 78 235 65C300 8 386 54 386 134C386 255 215 288 200 406Z';
      const wall=path('M196 376C178 289 23 244 22 133C40 164 67 113 105 170C140 217 169 274 196 376Z','film')+
        path('M194 363Q158 284 96 233C45 190 27 123 61 141C31 171 144 202 194 363Z','reflect')+
        path('M30 173C61 274 162 275 198 391C166 249 79 286 30 173Z','metal')+
        path('M38 182C72 226 112 218 150 280Q87 230 84 247Q44 216 38 182Z',0)+
        path('M39 192Q78 244 99 242Q64 229 39 192Z',6)+
        path('M200 404Q191 308 129 262Q167 300 200 404Z','side');
      const rim=path('M115 11C36 53 24 116 96 165C55 113 61 57 115 11Z','metal')+
        path('M69 62C54 95 69 143 96 165C73 119 74 108 69 62Z',0)+
        path('M91 29C46 68 27 93 23 138Q38 102 83 145C26 78 91 29 91 29Z','reflect')+
        path('M115 11Q29 73 66 124Q43 75 115 11Z',6)+
        path('M49 105C39 100 23 120 18 153Q17 118 36 87Q36 98 49 105Z','flare')+
        path('M64 96Q64 122 95 159Q60 129 64 96Z',7);
      return path(body,'lobe')+both(wall)+
        path('M200 393C197 258 66 203 68 101C71 29 171 10 200 140C230 10 329 29 332 101C334 203 203 258 200 393Z','core')+
        path('M199 153C181 52 126 36 91 60C65 79 67 112 102 162C97 103 170 113 199 153Z','metal')+
        path('M196 144Q158 49 94 82Q149 65 196 144Z',1)+
        path('M74 100C91 132 120 106 155 139C183 165 194 206 197 263Q178 239 138 218Q93 187 74 100Z','drop')+
        path('M68 92Q93 151 113 186Q82 157 68 92Z','side')+
        path('M98 154Q182 215 186 261Q162 224 130 211Z','shine')+
        path('M117 182Q156 212 175 240Q130 210 117 182Z',8)+
        path('M83 115Q116 101 152 134Q122 113 83 115Z',6)+
        path('M97 61Q151 30 187 105Q148 11 97 61Z','flare')+
        path('M200 149C218 36 315 13 330 96C332 140 275 161 245 206C224 238 206 286 200 322Z','gloss')+
        path('M202 155C234 50 292 57 318 72Q286 22 240 72Q219 92 202 155Z','film')+
        path('M210 130Q253 34 301 62Q251 48 210 130Z',7)+
        path('M223 166C288 96 293 154 324 93Q314 147 281 161Q232 188 208 245Z','side')+
        path('M217 220Q233 169 282 153Q242 183 217 220Z','metal')+
        path('M200 403Q194 272 182 249Q204 281 200 403Z','film')+
        path('M198 374Q205 258 263 191Q213 268 198 374Z','reflect')+
        line(body,'metal',1.5)+both(rim)+spark(279,96,.56)+spark(146,205,.43);
    }
    function diamond(){
      const body='M200 1C215 113 271 183 399 210C277 235 222 299 200 419C178 299 123 235 1 210C129 183 185 113 200 1Z';
      const edge=path('M198 16Q180 179 6 210Q136 175 198 16Z','metal')+
        path('M186 70Q148 184 29 206Q156 182 186 70Z',7)+
        path('M197 27C178 183 55 206 4 210Q142 221 159 168Q178 149 197 27Z','reflect')+
        path('M60 207C139 188 153 197 172 149Q143 207 60 207Z',6)+
        path('M16 210Q137 209 162 178Q125 213 167 241Q139 207 16 210Z','film')+
        path('M13 212Q147 208 184 319Q135 243 13 212Z','reflect')+
        path('M62 226C163 249 146 292 198 373Q159 247 62 226Z','shine')+
        path('M73 229Q142 245 160 299Q141 255 73 229Z',8)+
        path('M155 300C161 296 159 279 119 248Q172 259 200 417Q178 320 155 300Z','metal')+
        path('M151 290Q169 296 189 356Q164 296 151 290Z',6);
      return path(body,'metal')+both(edge)+
        path('M199 20Q190 160 101 209Q193 263 200 393Q206 272 297 210Q205 147 199 20Z','core')+
        path('M199 30C199 196 174 205 113 210C170 231 184 278 200 393Z','dark')+
        path('M198 35C194 138 167 168 144 190C197 166 193 116 198 35Z','reflect')+
        path('M170 316C185 272 122 221 95 210Q174 224 188 290L200 396Q185 307 170 316Z','side')+
        path('M111 210Q182 207 189 165Q192 207 111 210Z','metal')+
        path('M199 21Q188 174 197 211Q201 253 200 401Q207 280 201 212Q196 173 199 21Z','film')+
        path('M204 52Q231 186 325 210C230 209 229 242 200 380Q224 235 204 52Z','drop')+
        path('M210 97Q225 214 285 208Q236 176 210 97Z','flare')+
        path('M220 150Q236 198 268 205Q226 193 220 150Z',8)+
        path('M208 311Q223 226 321 211Q223 223 208 311Z','flare')+
        path('M204 173Q230 210 242 209Q220 208 204 173Z',6)+
        path('M102 203Q120 192 137 193Q124 194 102 203Z',8)+
        line(body,'film',1.65)+spark(237,185,.51)+spark(105,241,.36);
    }
    function club(){
      const bulb='M200 292C200 222 149 143 84 154C4 168 -29 279 48 330C105 367 168 329 178 297Q154 316 120 294C89 270 123 217 162 236Q190 251 200 292Z';
      const inner=path('M196 308C193 286 169 247 134 251C82 257 112 325 159 313Q137 364 64 335Q25 311 44 259Q84 189 144 202Q193 213 196 308Z','lobe')+
        path('M198 315C187 270 168 238 129 248C82 258 115 320 163 312Q139 327 100 310C59 289 100 204 151 229C188 247 198 291 198 315Z','reflect')+
        path('M184 265Q134 219 101 279C98 222 171 218 184 265Z',1)+
        path('M89 280Q78 222 144 222C68 210 59 297 93 305Z','film')+
        path('M179 255Q145 223 112 245Q146 217 179 255Z','shine')+
        path('M117 307Q145 344 180 294Q168 340 117 307Z','film')+
        path('M181 296Q144 357 72 332Q141 373 181 296Z','metal')+
        path('M178 296Q150 337 126 332Q152 328 178 296Z',8);
      const petal=path(bulb,'gloss')+
        path('M22 218C48 152 125 142 154 188C98 145 38 217 25 266Z','metal')+
        path('M20 253Q10 319 85 338C14 313 68 256 99 240Z','metal')+
        path('M63 187C34 209 38 274 65 283C29 235 96 205 125 212C119 174 99 170 63 187Z','drop')+
        path('M32 256Q41 186 110 171Q52 176 32 256Z',7)+
        path('M24 262Q40 314 62 318Q35 301 24 262Z',8)+
        path('M61 194Q78 173 119 180Q97 173 61 194Z',7)+inner+line(bulb,'metal',1.35);
      const crown='M199 280C199 196 99 161 105 85C109 34 154 5 200 5C257 5 300 44 296 96C290 166 206 197 201 280Z';
      return both(petal)+path(crown,'gloss')+
        path('M194 241C190 173 90 125 135 58Q166 10 227 24C157 30 157 137 194 241Z','metal')+
        path('M182 195C142 158 85 81 140 38Q96 84 182 195Z','film')+
        path('M135 71Q155 38 206 33C141 50 176 136 135 71Z','reflect')+
        path('M141 75Q141 42 204 35Q177 49 164 83Z','flare')+
        path('M195 192Q131 83 201 48C237 26 272 50 278 72Q229 74 203 201Z','gloss')+
        path('M180 110Q158 17 268 53Q185 35 180 110Z',8)+
        path('M268 54Q301 106 244 161Q268 83 194 214Q206 89 268 54Z','side')+
        path('M279 87Q242 130 225 152Q262 101 279 87Z',1)+
        path('M283 87C298 123 227 179 207 224Q258 135 283 87Z','reflect')+
        both(path('M200 278C177 180 144 167 119 145Q183 171 200 247Z','metal')+
             path('M193 252Q180 152 68 164Q174 160 193 252Z','shine'))+
        line(crown,'metal',1.5)+stem()+spark(218,59,.55)+spark(65,205,.38)+spark(298,238,.36);
    }
    function reverse(){
      const silver='#c4c5d0',red='#ff3745';
      const rails=[0,12,24].map(offset=>{
        const i=30+offset;
        return line('M'+i+' 414V'+(i+68)+'Q'+i+' '+i+' '+(i+68)+' '+i+'H424','metal',2.4);
      }).join('');
      const scroll=Array.from({length:15},(_,j)=>{
        const x=74+j*9;
        return line('M90 645Q'+(235+j*5)+' '+(566+j*3)+' '+x+' 354Q'+(76+j*4)+' '+(144+j*4)+' 378 88Q'+(117+j*4)+' '+(126+j*9)+' 341 218Q'+(191+j*4)+' 218 198 347T90 645Z',silver,1.3,.24);
      }).join('');
      const trim=rails+scroll+path('M34 632Q39 474 97 411Q43 489 34 632Z','metal')+
        path('M69 184Q74 73 195 66Q92 91 69 184Z','metal');
      const badge=group('translate(500 700)',path('M-345 0C-84 -4 -28 -15 0 -109C28 -15 84 -4 345 0C84 4 28 15 0 109C-28 15 -84 4 -345 0Z','reverseRim')+
        path('M-200 0Q-16 -1 0 -90Q16 -1 200 0Q16 1 0 90Q-16 1 -200 0Z',0)+
        group('scale(1.33 1.65)',path(star,'#f8f6fc')));
      const half=trim+group('translate(1000 0) scale(-1 1)',trim)+
        group('translate(256 79) scale(1.22)',spade())+
        group('translate(500 57) scale(.71 .84)',path(star,red))+
        group('translate(89 700) scale(1.24 1.64)',path(star,red))+
        line('M126 700H370M630 700H874',silver,1.5,.5);
      return halfTurn(half)+badge;
    }
    const rect=(inset,radius,fill)=>'<rect x="'+inset+'" y="'+inset+'" width="'+(1000-inset*2)+'" height="'+(1400-inset*2)+'" rx="'+radius+'" fill="'+color(fill)+'"/>';
    const halfTurn=body=>body+group('rotate(180 500 700)',body);
    function front(){
      const [width,d]=glyphs[r==='9'?'6':r];
      const strokeWidth=r==='T'?1.91:2.22, h=r==='Q'?2.15:2.34;
      const rank=group('translate(172 64) scale('+strokeWidth+' '+h+') translate('+(-width/2)+' 0)',
        group(r==='9'?'rotate(180 37 50)':'translate(0 0)','<path d="'+d+'" fill="'+url('ink')+'" fill-rule="evenodd"/>'));
      const mini=group('translate(750 86) scale(1.59 1.65)',path(corners[s],'ink'));
      const emblem=group('translate(154 333) scale(1.73)',({s:spade,h:heart,d:diamond,c:club})[s]());
      return emblem+halfTurn(rank+mini);
    }
    art=rect(0,49,back?'reverseRim':'rim')+rect(4.5,45,back?'reverseStock':'paper')+(back?reverse():front());
    return '<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="2100" viewBox="0 0 1000 1400" role="img" aria-label="'+title+'"><title>'+title+'</title><defs>'+defs+'</defs>'+art+'</svg>';
  }
  const api=Object.freeze({codes:Object.freeze(codes),code,svg,src:input=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(input))});
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.MercuryDeck=api;
})(globalThis);
