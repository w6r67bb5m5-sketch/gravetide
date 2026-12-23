import re
O=open('../last-clerk/art.js').read()
body=re.search(r"const A=\{(.*?)\},FULL",O,re.S).group(1)
old=dict(re.findall(r"(\w+):'([^']*)'",body))
keep=['zom','bat','gho','count','swamp','cat','slime','witch','diva','robo','wolf','kat','crow','candle','fang','mirror','spirit','mag']
N={k:old[k] for k in keep}
N.update({
'h_clerk':'....kkkr|...kiirr|..kiiiii|..kiiiii|..kikkkk|..kikwwk|..kiiiki|...kiiki|..kkkkkk|.kiikrrr|kiiikrry|kiIkkrry|kiIkiirr|.kkiiiik|..kIIkk.|..kkkk..',
'h_kid':'....kkkk|...kGGGG|..kGgggg|..kGghhh|..kGhsss|..kGswks|..kGssss|...kGsss|..kkkggg|..kGkuuu|.kGGkuuy|.kskGuuu|.kskGGGG|..kkUUUU|...kUUkk|...kkk..',
'h_proj':'....kkkk|...kwwwy|..kwwwwy|..kyyyyy|..kmmsss|..kmswks|..kmssss|...kssmm|..kkkmmm|.kwwkwwy|.kwwkwwy|kwwkwyyy|kskkwwwy|.kkwwwwy|..kwwwwy|..kkkkkk',
'h_usher':'.....kkk|...kkRRR|..kRRRRR|kkkkkkkk|kRRRRRRR|.kkhssss|..khswks|..kkssss|...kkwww|..kRkwww|.kRRkMMM|.kRskMMy|.kRkkMMM|..kkkMMM|...kUUkk|...kkk..',
'h_critic':'....kkkk|...kVVVV|..kVVVVV|..kVvvkk|..kVkwww|..kVkwkw|..kVkwww|..kVVkww|..kkVVkk|.kVVVVVn|.kVVVVVn|kVVkVVVV|kwkkVVVV|.kkVVVVV|..kVVVVV|..kkkkkk',
'h_stunt':'k...kkkk|nk.kiiii|nnkiiiii|knkiIIII|.kkissss|..kswkss|..kooooo|..kooooo|.kksoooo|kssskooo|kssksssk|kssksssu|ksskuuuu|.kkuuUUU|..kuuukk|..kkkk..',
'skel':'....kkkk|...knnnn|..knnnnn|..knkknn|..knkrnn|..knnnnk|...knknk|....kknk|...kkknn|..knkknn|.knk.kkn|.knkknnn|.kk..kkn|...kknnn|...knkk.|..knnk..',
'spid':'k..k....|.kk.kkkk|k..kMMMM|.kkMMMMM|...kMrMr|kkkMMMMM|k..kkMwk|.kk.kkkk|k..k....',
'brute':'......kkkk|.....kgggg|.....kgggg|.....kgrkg|.....kgggg|..kkkkgkwk|.kggGkkggg|kgggGkuuuu|kgggkuuuuu|kgGkkuuuuu|kggk.kuuUu|kgggkkUUUU|kgggk.kMMM|.kkk..kMMk|......kMMk|.....kkkkk',
'bloat':'.....kkk|....kggg|....kgkg|....kggg|..kkkgkk|.kgggggg|kgGggggg|kggggrgg|kgggpppg|kgGggpgg|kggggggg|.kgggggg|..kkgggk|...kggk.|...kkkk.',
'skull':'..kkkkkk|.knnnnnn|knnnnnnn|knkkknnn|knkrknnk|knkkknnk|.knnnnnn|..kknknk|...knknk|....kkkk',
'cult':'.....kkk|....kRRR|...kRRRR|...kRkkk|...kRkyk|...kRkkk|..kkRRkk|.kRRkRRR|.kRRkRRy|kRRkRRRR|kskkRRRR|.k.kRRRR|...kRRRR|...kRRRR|..kRRRRR|..kkkkkk',
'imp':'.k...kkk|krk.krrr|krrkrrrr|.krrrrrr|..krykrr|..krrrrr|...krwkw|.kkkkrrr|krrkkrrr|krkkrrRR|kkk.krRR|....krrr|....krkk|...krrk.|...kkkk.',
'demon':'k...kkkk|kk.krrrr|nkkrrrrr|.knrrrrr|..krFkrr|..krrrrr|..krkwkw|...krrrr|..kkRRRR|.krrkRRR|krrkrRRR|krk.krrr|.k..kRRR|...kRRkk|...kkk..',
'fin0':'.......kkkkk|......kMMMMM|.....kMMMMMM|....kMMMkkkk|....kMMknnnn|....kMMknkkn|....kMMknkrn|....kMMknnnk|.....kMMknkn|...kkkMMkkkk|..kMMMkMMMMM|.kMMMMkMMMMM|.kMmMMkMuuuu|kMMmMkMMMyyM|kMMMkkMMMMMM|kMMkkMMMMMMM|knnk.kMMMmMM|knkk.kMMMmMM|.kk.kMMMmMMM|...kMMMMmMMM|...kMMkMMMMk|...kkk.kkkk.',
'fin1':'......kkkkkk|.....kTTTTTT|....kTTTTTTT|....kTwwwwww|...kTTwccccc|...kTTwckkcc|...kTTwckykc|...kTTwccccc|...kTTTcckkk|....kTTTcccc|..kkkTTTTwww|.kTTTkTTTwyw|kTTTTkTTwyyy|kTTkkTTTTwyw|kcck.kTTTTTT|kckk.kTTTTTT|.kk.kTTTTTTT|...kTTTkTTTT|..kTTkkTTkTT|.kTTk.kTk.kT|.kTk.kTTk.kT|..k..kkk..kk',
'fin2':'.....kk..kkk|.....kck.kcc|.....kcckccc|.....kcccccc|.....kwwwwww|.....kwkkwww|.....kwkckww|.....kwwwwwk|......kwwkwk|.kkkkkkwwwww|kcccckkmmmmm|kcwccckmcccm|kccccckmmcmm|.kcckkmmmmmm|.kmmk.kmmmcm|.kmmk.kbbbbb|kwwk..kbbbbb|kwkk.kbbbbbb|.kk..kbbkbbb|....kbbbkbbb|....kbbk.kbb|....kkkk.kkk',
'fin3':'kk.......kkk|knk....kkrrr|knnk..krrrrr|.knnkkrrrrrr|..knnkrrrrrr|...kkrrFFkrr|....krrkFkrr|....krrrrrrr|.....krwkwkw|..kkkkrrrrrr|.krrrrkRRRRR|krrrrrkRfffR|krrRrkRRfFFf|krrkkrRRRfFF|krrk.krRRRfF|krrk.krrRRRf|kwwk..krrrrR|kwkk..kMMMMM|.kk..kMMMMMM|....krrrkMMM|....krrk.kkk|...kkkkk....',
'disc':'..kkkk...|.kiiiik..|kiwiiuk..|kwiiiuuk.|kiiikkuk.|.kkk.kuk.|.....kuk.|.....kuk.|.....kUk.|......k..',
'fire':'...kk|..kuu|...kc|..kcc|.kcff|kcfff|kcffF|kcfFF|.kcff|..kkk','beam':'....k|.k..F|..k.k|...FF|.kFFw|FkFww|.kFFw|...FF|..k.k|.k..F|....k',
'saucer':'..kkkk|.kwwww|kwwwrr|kwwrkk|kwwrkk|kwwwrr|.kwwww|..kkkk',
'ufo':'.....kkkk|...kkwwww|..kwwwwww|.kwrwwrrr|.kwwwrrkk|kwwwwrkkk|kwrwwrkkk|.kwwwrrkk|.kwwwwrrr|..kwrwwww|...kkwwww|....kkkkk|...kr.kr.|..kr..kr.|..k...k..',
'zap':'.....kkk|....kcck|...kcck.|..kcck..|.kcccckk|kkkcccck|..kccck.|..kcck..|.kcck...|.kck....|.kk.....','tape':'.kkkk|knnnn|knnnn|knkkn|knkkn|knnnk|.knnn|.knkn|..kkk',
'fog':'...kkk|.kkggg|kggwgg|kgwggg|kggggg|.kkkgg|kggkkk|kgwggg|kggggg|.kkkkk','pop':'.....k|k...kg|gk..kg|kgk.kg|.kgkgg|..kggw|kkgggw|ggggww|kkgggw|..kggw|.kgkgg|kgk.kg|gk..kg|k...kg|.....k','kern':'.k|kg|kg|kw|kg|.k',
'soda':'..kk|..ku|..kc|.kcc|kcgg|kggg|kgwg|kggg|.kkk','shoe':'..kkk...|.knnnk..|.knnnk..|.kNnnk..|.kNnnkk.|.kNnnnnk|.kNnnnnk|.kkkkkkk',
'energy':'kkkkkkkkk|kukrrrrrk|kukrryrrk|kukryyyrk|kukrryrrk|kukrrrrrk|kukrrkrrk|kukkk.kkk|kuk......|kuk......|kkk......','ticket':'..kkk|.kyyy|kyyoo|kyoyy|kyoyw|kyoyy|kyyoo|.kyyy|..kkk',
'bulb':'....k|..kkr|.krrf|krrfF|krfFF|krfFF|.krfF|..krf|...kk','glass':'...kk|..kcc|.kccw|.kcww|kccwc|kccwc|.kccc|.kccc|..kcc|...kk','rew':'kkkkk|kuuuu|.kwww|.kwyy|..kwy|...ky|..kwy|.kwyy|.kyyy|kuuuu|kkkkk',
'badge':'.kkk..|kGGGkk|kGgggg|kGggwg|kGgggg|.kGggg|..kGgg|...kGg|....kG|.....k','butter':'..kkkk|.kikik|kiiiii|kikikk|kiiiii|kIIIII|.kIIII|.kyyyy|.kiiii|..kkkk','card':old['mag'],
'reel':'..k|.kc|.kc|kcw|kcw|kcc|.kk','heal':'..kk|..ku|..kw|.kkw|krrr|krrw|krrr|krrr|.kkk','film':'...kk|..kmm|.kmmm|kmmrr|kmrFF|kmmrr|kmmmm|kMmmm|kMMMM|kkkkk',
'helm':'...kkk|..kiii|.kiiii|.kiiii|kiikkk|kiikkk|kiiiik|kiIIik|kIIkik|.kkkkk','body':'.kk..k|kiikki|kiiiii|kkiiii|.kiiiI|.kiiiI|.kiIII|.kuuuu|.kiiii|kiiiII|kkkkkk','boot':'.kkkk....|.kiik....|.kiik....|.kiIk....|.kiikkk..|.kiiiiikk|.kIIIIIik|.kkkkkkkk',
'ring':'...kk|..krF|..krr|.kkyy|.kykk|kyk..|kyk..|kyk..|.kykk|..kyy|...kk','neck':'k....|yk...|.yk..|.yk..|..yk.|...yk|...kk|..kvv|..kvw|..kvv|...kk',
'grave':'..kkk|.kmmm|kmmMm|kmMMM|kmmMm|kmmmm|kMmmm|kMMmm|kkkkk','tree':'k....k...k..|uk..ku..ku..|.uk.ku.ku...|..ukuukuk.k.|...kuuuk.ku.|....kuukku..|....kuuuk...|....kuuk....|....kuuk....|...kUuuk....|..kUUUuuk...',
'pine':'.....k|....kw|...kww|....kG|...kGw|..kGww|...kGG|..kGGw|.kGGww|..kkGG|.kGGGG|kGGGww|kkkkkk|....ku|....ku','icex':'....k|...kc|..kcw|..kcw|k.kcc|ckkcc|cckcw|kcccc|kkkkk',
'pillar':'.kkkk|kmmmm|.kmMm|.kmMm|.kmMm|.kmMm|.kmMm|kmmmm|kMMMM|kkkkk','bones':'...k...k..|..knk.knk.|.kknnnnkk.|knnkkknnnk|.kk.k..kk.','vent':'..kkkk|.kMMff|kMffFF|kMfFFF|.kMMff|..kkkk','spike':'....k|....k|...kM|...kM|..kMM|..kMm|.kMMM|.kMMm|kMMMM|kkkkk'})
from gothic import N2,FULL2,GROUND
N.update(N2)
from legends import LEG
N.update({'l_'+k:v for k,v in LEG.items()})
from fusions import FUS
N.update({'fu%d'%i:v for i,v in enumerate(FUS)})
from grands import GRS,HEART
N.update({'gf%d'%i:v for i,v in enumerate(GRS)});N['heart']=HEART
N.update({'h_mal':'k.....kk|nk..kkrr|knkkrrRr|.knkrrrr|..krFFkr|..krkkrr|..krrrrr|..krkwkw|kk.kkrrr|kRkkrRRR|kRRkrRff|kRkrkRfF|k.krkkRf|.krrk.kM|.kwk.kMM|...kkMMM|...krrkk|...kwkk.',
'ham':'.kkkkkkk|kIIiiiii|kIiiiwwi|kIiiiiii|kIIIIIII|.kkkkkku|......ku|......kU|......ku|......kU|......ku|.....kkk',
'chak':'...kkkk|.kkiiww|.kiwiii|kiwikkk|kiiik..|kwik...|kiik...|kIiik..|kIIikkk|.kIIiii|.kkIIII|...kkkk',
'hex':'...kkkk|..kvvvv|.kvwwww|kvwwwww|kvwkkww|kvwkrww|kvwwwwk|.kvwwww|..kkwkw|...kwkw|...kkkk',
'root':'....k...|...kG..k|k..kg.kg|kGkkgkkg|kgGkggkG|.kggkGgk|..kkgkgg|kuukkGgg|kUuuukkk|.kkUUuuu|...kkkkk',
'hail':'...kkkk|.kkmwww|kmwwwww|kmmwwww|kMmmmmm|.kkkkkk|..kc.kc|.kcw.kw|.kk..kc|...kc.k|..kcw..|..kk..k',
'ice1':'...k|..kc|.kcw|kcww|kbcw|.kbc|..kb|...k',
'gust':'....kkkk...|...kqwwqk..|...kk..kwk.|kkkkkkkkqk.|kqwwwwwqk..|kkkkkkkkkkk|kQqqqwwwwqk|kkkkkkkkkwk|....kQ.kqqk|....kqqqkk.|.....kkkk..',
'twis':'kkkkkkkkkkk|kqwwwwwwqqk|.kQqqqqqQk.|.kkwwwwqkk.|..kQqqqQk..|...kwwqk...|...kQqQk...|....kwqk...|....kQk....|...kqk.....|...kk......',
'razr':'......kkkk.|....kkwwwwk|...kwwqkkk.|..kwqqk....|..kwqk.....|.kwqqk.....|.kwqk......|.kwqqk.....|..kwqk.....|..kwqqk....|...kwwqkkk.|....kkwwwwk|......kkkk.',
'ward':'...kkkk|.kkqqww|kqqkkkk|kqk..kQ|kqk.kQw|kqk.kQw|kqk.kQQ|kqqk.kQ|.kqqkkk|..kkqqq|....kkk',
'wing':'.kk........|kwwkk......|kqwwwkkk...|.kqwwwwwkk.|.kkqqwwwwwk|..kqqqqwwwk|..kkkQqqqwk|....kQQqqk.|.....kkQQk.|.......kkk.',
'chime':'.....ku|kkkkkuu|kUUUUUU|kkkkkkk|.kI.kI.|.ki.ki.|.kw.ki.|.ki.kwk|.kk.ki.|.....k.',
'cloak':'...kkkk|..kQqqq|..kqwww|.kQqkkk|.kqqkkk|.kqwqkk|kQqwqqk|kqqwqqq|kqwqqwq|kQwQqwq|kQQQQqQ|kkkkkkk',
'hell':'k....kkk|nk..krrr|knkkrrff|.knrrffF|..krffFF|..krfFFw|..krfFFw|...krfFF|...kkrff|.....krr|......kk',
'altar':'n.........|kn......kk|.knk...krr|..knkkkrfF|...kkMkrfF|...kMMMkrf|...kMmMMkk|..kMMMMMMM|..kMmMrMMM|..kMMMMrMr|..kMMmMMrM|..kMMMMMMM|.kMMMMMMMM|.kMmMMMmMM|kkkkkkkkkk'})
N['h_sorc']='|'.join(q.rjust(8,'.') for q in N['h_sorc'].split('|'))
FULL=['cat','kat','crow','disc','zap','shoe','energy','boot','tree','bones']+FULL2+['l_plenty','gust','twis','razr','wing']+['fu%d'%i for i in range(len(FUS))]+['gf%d'%i for i in range(7)]+['heart']
for k,v in N.items():
    w={len(q) for q in v.split('|')}
    if len(w)>1: print('uneven',k,sorted(w))
src="// Pixel art. Each row is the left half; mirrored unless the sprite is listed in FULL.\nconst C={k:'#140d10',s:'#e8ad86',h:'#6b321c',b:'#3d6db0',y:'#e8b84a',w:'#fff6e4',r:'#d8352f',R:'#7d1626',g:'#8cc060',G:'#47773a',p:'#e88aa0',o:'#ee8a2e',m:'#a8a4b0',M:'#4b4656',c:'#8fe0f5',v:'#9a5bd0',V:'#46306b',i:'#b3bac8',I:'#6b7184',n:'#ece2c6',N:'#b8a983',u:'#8a5a36',U:'#54351f',f:'#ff8a3c',F:'#ffdc78',T:'#1f5f60',B:'#2a2540',q:'#7ff0c0',Q:'#2f9a7a'};\nconst A={\n"+",\n".join(f"{k}:'{v}'" for k,v in N.items())+"},FULL="+repr(FULL)+""";
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},SP={},WH={};
function make(name,k,re={}){const r=A[k].split('|').map(s=>FULL.includes(k)?s:s+[...s].reverse().join('')),c=cv(Math.max(...r.map(s=>s.length)),r.length),x=c.getContext('2d');
 r.forEach((s,j)=>[...s].forEach((q,i)=>{const f=re[q]||C[q];if(f){x.fillStyle=f;x.fillRect(i,j,1,1)}}));SP[name]=c;
 const d=cv(c.width,c.height),y=d.getContext('2d');y.drawImage(c,0,0);y.globalCompositeOperation='source-in';y.fillStyle='#fff';y.fillRect(0,0,99,99);WH[name]=d}
for(const k in A)make(k,k);
make('crow','crow',{b:'#4a4568'});make('mini','slime');make('hand','butter');make('tiger2','cat',{o:'#ff5a1e',h:'#ffdc78',p:'#ffdc78'});make('crow2','crow',{b:'#b3202c',B:'#6d1020'});
// Each place dresses the monsters differently: [sprite, colour swaps]
const LOOK=[{sla:['brute'],ufo:['skull'],clown:['bloat']},
 {zom:['skel'],bat:['spid'],gho:['gho',{w:'#a9e0c8',c:'#5fae9b'}],slime:['slime',{g:'#a56bd8',G:'#5f3590'}],mini:['slime',{g:'#a56bd8',G:'#5f3590'}],sla:['brute',{g:'#6fb3a4',G:'#3f7a6a',u:'#46546b',U:'#2e3848'}],ufo:['skull',{n:'#c3dd9c'}],clown:['bloat',{g:'#6fb3a4',G:'#3f7a6a'}],witch:['witch',{v:'#2d6b66'}]},
 {zom:['skel',{n:'#d8f0fa',r:'#3aa6e0'}],bat:['bat',{v:'#9fd6ef'}],gho:['gho',{w:'#e6f7ff'}],slime:['slime',{g:'#a4e0f2',G:'#5a9fc0'}],mini:['slime',{g:'#a4e0f2',G:'#5a9fc0'}],wolf:['wolf',{M:'#dfe9f2',m:'#ffffff'}],sla:['brute',{g:'#f2f7fa',G:'#b9cddb',u:'#7a90a8',U:'#53677e'}],ufo:['skull',{n:'#d8f0fa',r:'#3aa6e0'}],clown:['bloat',{g:'#a4e0f2',G:'#5a9fc0'}],witch:['witch',{v:'#4a86b8',g:'#e6f7ff',G:'#a8cfe0'}],cult:['cult',{R:'#2f5f8a'}]},
 {zom:['demon'],bat:['bat',{v:'#c4302a'}],gho:['gho',{w:'#ffb066',c:'#ff6a2a'}],slime:['slime',{g:'#ff7a2a',G:'#a8321a'}],mini:['slime',{g:'#ff7a2a',G:'#a8321a'}],wolf:['wolf',{M:'#7a1f18',m:'#ff8a3c'}],sla:['brute',{g:'#c9402e',G:'#7d1f1a',u:'#3a2626',U:'#241616'}],ufo:['skull',{n:'#ffcf9a'}],clown:['bloat',{g:'#d0582e',G:'#7d2a1a'}],witch:['witch',{v:'#8e1430',g:'#d98a5a',G:'#a35a35'}],cult:['cult',{R:'#5c3577'}]}];
const SKN=LOOK.map((o,p)=>{const m={};for(const k in o){m[k]=k+'_'+p;make(m[k],...o[k])}return m});
const skin=(p,k)=>SKN[p][k]||k;
const IC={};for(const k of [...Object.keys(W),...Object.keys(P),...Object.keys(SLOTS)])IC[k]=SP[k=='ufo'?'saucer':k].toDataURL();for(const k in LG)IC['l_'+k]=SP['l_'+k].toDataURL();IC.hell=SP.hell.toDataURL();FU.forEach((f,i)=>IC['fu'+i]=SP['fu'+i].toDataURL());GF.forEach((f,i)=>IC['gf'+i]=SP['gf'+i].toDataURL());IC.heart=SP.heart.toDataURL();
// The picture of a piece of gear: legendaries have their own
const itk=it=>it.lg?'l_'+it.lg:it.s;
const RI={mega:'energy',lens:'skull',twin:'film',nine:'bulb',skate:'boot',ice:'icex',vac:'mag',boom:'reel',queen:'gho',poster:'saucer',wild:'zap',slow:'rew',big:'butter',gold:'ticket'};
// Backdrop colour of each place, used behind pictures
const GR=[['#1b161e'],['#122022'],['#1a2638'],['#260f0f']];
"""+GROUND
open('art.js','w').write(src)
