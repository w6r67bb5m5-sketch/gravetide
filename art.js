// Pixel art. Each row is the left half; mirrored unless the sprite is listed in FULL.
const C={k:'#140d10',s:'#e8ad86',h:'#6b321c',b:'#3d6db0',y:'#e8b84a',w:'#fff6e4',r:'#d8352f',R:'#7d1626',g:'#8cc060',G:'#47773a',p:'#e88aa0',o:'#ee8a2e',m:'#a8a4b0',M:'#4b4656',c:'#8fe0f5',v:'#9a5bd0',V:'#46306b',i:'#b3bac8',I:'#6b7184',n:'#ece2c6',N:'#b8a983',u:'#8a5a36',U:'#54351f',f:'#ff8a3c',F:'#ffdc78',T:'#1f5f60',B:'#2a2540',q:'#7ff0c0',Q:'#2f9a7a'};
const A={
zom:'....kkkk|...kGGGG|..kGgggg|..kggggg|..kgwkgg|..kggggg|..kgkwkw|...kgggg|..kkmmmm|.kgmmmrm|kggkmmmm|kkk.kmmm|...kMMMM|...kMMkk|...kkkk.',
bat:'k.......|kk....k.|kvk..kvk|kvvkkvvv|kvvvvvyv|.kvvvvvv|.kvkvvvw|..k.kvvv|.....kkk',
gho:'....kkkk|...kwwww|..kwwwww|..kwwwww|..kwkkww|..kwkkww|.kwwwwww|.kwwwwkk|.kwwwwkk|.kwwwwww|.kwcwwww|.kwcwwcw|.kwkwwkc|..k.kk.k',
count:'....kkkk|...kMMMM|..kMMMwM|..kMwwww|r.kwwwww|rkkwrkww|rrkwwwww|krrkwkkk|krrrkkwr|krrrkkww|krrrMMwr|krrMMMMr|krrMMMMM|krrMMMMM|.krkMMkk|..k.kkk.',
swamp:'..k..kkk|.kgkkggg|.kggGggg|..kggyyk|..kggyyk|..kggggg|..kgkkkk|..kgrwrw|.kkgkkkk|kggGgggg|kggGGgyy|kgkgGgyy|kgkggGyy|wk.kgggg|...kggkk|..kwwk..',
cat:'k.k.........k.|kokk........ko|kokok.......kk|koookk.....kok|kykooookkkkook|kooooohohohook|kpoooohohohok.|.kkooooooooook.|..kok.kokkok..|..kk..kk.kk...',
slime:'......kk|....kkgg|...kgggg|..kggwgg|..kgwggg|.kggwkgg|.kggkkgg|.kgggggg|kggGgggk|kgGggggg|kGGGgggg|.kkkkkkk',
witch:'......kk|.....kvv|....kvvv|....kvvv|...kvvyy|kkkkkkkk|kvvvvvvv|.kkkkkkk|..kggkgg|..kggggG|...kgkkk|..kkkggg|.kvvkkkk|kvkvvvvv|kgkvvvvv|.kkvvvvv|..kvvvvv|..kkkkkk',
diva:'..kk.kkk|.kmmkmmm|kmmmmmmm|kmmmwwww|kmmwwwww|kmmwkkww|kmmwrkww|.kmwwwww|.kkwwkrr|..kkwwkr|.kwkkwww|kwwcwkyy|kwkccwww|kk.kcccc|..kccccc|.kcccccc|.kcwccwc|..kkkkkk',
robo:'kkk.kkkk|krkkmmmm|kkkkmmmm|..kmmmmm|..kmkkkk|..kmkrrk|..kmkkkk|..kmmmmm|..kmwkwk|.kkkkkkk|kmmRRRRR|kmkRRyRR|kmkRRyRR|kykRRRRR|kkkkkkkk|..kmmk..|.kMMMk..',
wolf:'.k....kk|.kk..kMM|.kMkkMMM|.kpMMMMM|..kMMyMM|..kMMkMM|..kMMMmm|...kMmmk|..kkMkwk|.kMMMkkk|kMMMMMMM|kwkMMMmm|.k.kMMmm|...kMMkk|..kwwk..',
kat:'.........kk|........kwk|.......kwk.|......kwk..|.....kwk...|kk..kwk....|kykkwk.....|.kyyk......|..kyk......|.krkyk.....|krk.kk.....|kk.........',
crow:'....kkk.....|...kbbbk....|..kbybbbk...|kyykbbbbbk..|.kkbbbbbbbkk|..kbBBBbbbbk|...kbBBBbkk.|....kkkkk...|.....k.k....',
candle:'....kk|....ky|...kyo|....ko|...kkk|..kMMM|..kMMM|..kMMM|.kkMMM|kyyyyy|kkkkkk',
fang:'kkkkkk|kRRRRR|kwwwww|kwwkww|kwk.kk|kk....',
mirror:'..kkkk|.kyyyy|kycccc|kycwcc|kywccc|kycccc|kycccc|.kyyyy|..kkkk|....ky|....ky|....kk',
spirit:'..kkk|.kccc|kcckc|kcccc|kcccc|kcckc|.kk.k',
mag:'kkkk|krrk|krrk|krrk|krrr|.krr|..kk',
h_clerk:'....kkkr|...kiirr|..kiiiii|..kiiiii|..kikkkk|..kikwwk|..kiiiki|...kiiki|..kkkkkk|.kiikrrr|kiiikrry|kiIkkrry|kiIkiirr|.kkiiiik|..kIIkk.|..kkkk..',
h_kid:'....kkkk|...kGGGG|..kGgggg|..kGghhh|..kGhsss|..kGswks|..kGssss|...kGsss|..kkkggg|..kGkuuu|.kGGkuuy|.kskGuuu|.kskGGGG|..kkUUUU|...kUUkk|...kkk..',
h_proj:'....kkkk|...kwwwy|..kwwwwy|..kyyyyy|..kmmsss|..kmswks|..kmssss|...kssmm|..kkkmmm|.kwwkwwy|.kwwkwwy|kwwkwyyy|kskkwwwy|.kkwwwwy|..kwwwwy|..kkkkkk',
h_usher:'.....kkk|...kkRRR|..kRRRRR|kkkkkkkk|kRRRRRRR|.kkhssss|..khswks|..kkssss|...kkwww|..kRkwww|.kRRkMMM|.kRskMMy|.kRkkMMM|..kkkMMM|...kUUkk|...kkk..',
h_critic:'....kkkk|...kVVVV|..kVVVVV|..kVvvkk|..kVkwww|..kVkwkw|..kVkwww|..kVVkww|..kkVVkk|.kVVVVVn|.kVVVVVn|kVVkVVVV|kwkkVVVV|.kkVVVVV|..kVVVVV|..kkkkkk',
h_stunt:'k...kkkk|nk.kiiii|nnkiiiii|knkiIIII|.kkissss|..kswkss|..kooooo|..kooooo|.kksoooo|kssskooo|kssksssk|kssksssu|ksskuuuu|.kkuuUUU|..kuuukk|..kkkk..',
skel:'....kkkk|...knnnn|..knnnnn|..knkknn|..knkrnn|..knnnnk|...knknk|....kknk|...kkknn|..knkknn|.knk.kkn|.knkknnn|.kk..kkn|...kknnn|...knkk.|..knnk..',
spid:'k..k....|.kk.kkkk|k..kMMMM|.kkMMMMM|...kMrMr|kkkMMMMM|k..kkMwk|.kk.kkkk|k..k....',
brute:'......kkkk|.....kgggg|.....kgggg|.....kgrkg|.....kgggg|..kkkkgkwk|.kggGkkggg|kgggGkuuuu|kgggkuuuuu|kgGkkuuuuu|kggk.kuuUu|kgggkkUUUU|kgggk.kMMM|.kkk..kMMk|......kMMk|.....kkkkk',
bloat:'.....kkk|....kggg|....kgkg|....kggg|..kkkgkk|.kgggggg|kgGggggg|kggggrgg|kgggpppg|kgGggpgg|kggggggg|.kgggggg|..kkgggk|...kggk.|...kkkk.',
skull:'..kkkkkk|.knnnnnn|knnnnnnn|knkkknnn|knkrknnk|knkkknnk|.knnnnnn|..kknknk|...knknk|....kkkk',
cult:'.....kkk|....kRRR|...kRRRR|...kRkkk|...kRkyk|...kRkkk|..kkRRkk|.kRRkRRR|.kRRkRRy|kRRkRRRR|kskkRRRR|.k.kRRRR|...kRRRR|...kRRRR|..kRRRRR|..kkkkkk',
imp:'.k...kkk|krk.krrr|krrkrrrr|.krrrrrr|..krykrr|..krrrrr|...krwkw|.kkkkrrr|krrkkrrr|krkkrrRR|kkk.krRR|....krrr|....krkk|...krrk.|...kkkk.',
demon:'k...kkkk|kk.krrrr|nkkrrrrr|.knrrrrr|..krFkrr|..krrrrr|..krkwkw|...krrrr|..kkRRRR|.krrkRRR|krrkrRRR|krk.krrr|.k..kRRR|...kRRkk|...kkk..',
fin0:'.......kkkkk|......kMMMMM|.....kMMMMMM|....kMMMkkkk|....kMMknnnn|....kMMknkkn|....kMMknkrn|....kMMknnnk|.....kMMknkn|...kkkMMkkkk|..kMMMkMMMMM|.kMMMMkMMMMM|.kMmMMkMuuuu|kMMmMkMMMyyM|kMMMkkMMMMMM|kMMkkMMMMMMM|knnk.kMMMmMM|knkk.kMMMmMM|.kk.kMMMmMMM|...kMMMMmMMM|...kMMkMMMMk|...kkk.kkkk.',
fin1:'......kkkkkk|.....kTTTTTT|....kTTTTTTT|....kTwwwwww|...kTTwccccc|...kTTwckkcc|...kTTwckykc|...kTTwccccc|...kTTTcckkk|....kTTTcccc|..kkkTTTTwww|.kTTTkTTTwyw|kTTTTkTTwyyy|kTTkkTTTTwyw|kcck.kTTTTTT|kckk.kTTTTTT|.kk.kTTTTTTT|...kTTTkTTTT|..kTTkkTTkTT|.kTTk.kTk.kT|.kTk.kTTk.kT|..k..kkk..kk',
fin2:'.....kk..kkk|.....kck.kcc|.....kcckccc|.....kcccccc|.....kwwwwww|.....kwkkwww|.....kwkckww|.....kwwwwwk|......kwwkwk|.kkkkkkwwwww|kcccckkmmmmm|kcwccckmcccm|kccccckmmcmm|.kcckkmmmmmm|.kmmk.kmmmcm|.kmmk.kbbbbb|kwwk..kbbbbb|kwkk.kbbbbbb|.kk..kbbkbbb|....kbbbkbbb|....kbbk.kbb|....kkkk.kkk',
fin3:'kk.......kkk|knk....kkrrr|knnk..krrrrr|.knnkkrrrrrr|..knnkrrrrrr|...kkrrFFkrr|....krrkFkrr|....krrrrrrr|.....krwkwkw|..kkkkrrrrrr|.krrrrkRRRRR|krrrrrkRfffR|krrRrkRRfFFf|krrkkrRRRfFF|krrk.krRRRfF|krrk.krrRRRf|kwwk..krrrrR|kwkk..kMMMMM|.kk..kMMMMMM|....krrrkMMM|....krrk.kkk|...kkkkk....',
disc:'..kkkk...|.kiiiik..|kiwiiuk..|kwiiiuuk.|kiiikkuk.|.kkk.kuk.|.....kuk.|.....kuk.|.....kUk.|......k..',
fire:'...kk|..kuu|...kc|..kcc|.kcff|kcfff|kcffF|kcfFF|.kcff|..kkk',
beam:'....k|.k..F|..k.k|...FF|.kFFw|FkFww|.kFFw|...FF|..k.k|.k..F|....k',
saucer:'..kkkk|.kwwww|kwwwrr|kwwrkk|kwwrkk|kwwwrr|.kwwww|..kkkk',
ufo:'.....kkkk|...kkwwww|..kwwwwww|.kwrwwrrr|.kwwwrrkk|kwwwwrkkk|kwrwwrkkk|.kwwwrrkk|.kwwwwrrr|..kwrwwww|...kkwwww|....kkkkk|...kr.kr.|..kr..kr.|..k...k..',
zap:'.....kkk|....kcck|...kcck.|..kcck..|.kcccckk|kkkcccck|..kccck.|..kcck..|.kcck...|.kck....|.kk.....',
tape:'.kkkk|knnnn|knnnn|knkkn|knkkn|knnnk|.knnn|.knkn|..kkk',
fog:'...kkk|.kkggg|kggwgg|kgwggg|kggggg|.kkkgg|kggkkk|kgwggg|kggggg|.kkkkk',
pop:'.....k|k...kg|gk..kg|kgk.kg|.kgkgg|..kggw|kkgggw|ggggww|kkgggw|..kggw|.kgkgg|kgk.kg|gk..kg|k...kg|.....k',
kern:'.k|kg|kg|kw|kg|.k',
soda:'..kk|..ku|..kc|.kcc|kcgg|kggg|kgwg|kggg|.kkk',
shoe:'..kkk...|.knnnk..|.knnnk..|.kNnnk..|.kNnnkk.|.kNnnnnk|.kNnnnnk|.kkkkkkk',
energy:'kkkkkkkkk|kukrrrrrk|kukrryrrk|kukryyyrk|kukrryrrk|kukrrrrrk|kukrrkrrk|kukkk.kkk|kuk......|kuk......|kkk......',
ticket:'..kkk|.kyyy|kyyoo|kyoyy|kyoyw|kyoyy|kyyoo|.kyyy|..kkk',
bulb:'....k|..kkr|.krrf|krrfF|krfFF|krfFF|.krfF|..krf|...kk',
glass:'...kk|..kcc|.kccw|.kcww|kccwc|kccwc|.kccc|.kccc|..kcc|...kk',
rew:'kkkkk|kuuuu|.kwww|.kwyy|..kwy|...ky|..kwy|.kwyy|.kyyy|kuuuu|kkkkk',
badge:'.kkk..|kGGGkk|kGgggg|kGggwg|kGgggg|.kGggg|..kGgg|...kGg|....kG|.....k',
butter:'..kkkk|.kikik|kiiiii|kikikk|kiiiii|kIIIII|.kIIII|.kyyyy|.kiiii|..kkkk',
card:'kkkk|krrk|krrk|krrk|krrr|.krr|..kk',
reel:'..k|.kc|.kc|kcw|kcw|kcc|.kk',
heal:'..kk|..ku|..kw|.kkw|krrr|krrw|krrr|krrr|.kkk',
film:'...kk|..kmm|.kmmm|kmmrr|kmrFF|kmmrr|kmmmm|kMmmm|kMMMM|kkkkk',
helm:'...kkk|..kiii|.kiiii|.kiiii|kiikkk|kiikkk|kiiiik|kiIIik|kIIkik|.kkkkk',
body:'.kk..k|kiikki|kiiiii|kkiiii|.kiiiI|.kiiiI|.kiIII|.kuuuu|.kiiii|kiiiII|kkkkkk',
boot:'.kkkk....|.kiik....|.kiik....|.kiIk....|.kiikkk..|.kiiiiikk|.kIIIIIik|.kkkkkkkk',
ring:'...kk|..krF|..krr|.kkyy|.kykk|kyk..|kyk..|kyk..|.kykk|..kyy|...kk',
neck:'k....|yk...|.yk..|.yk..|..yk.|...yk|...kk|..kvv|..kvw|..kvv|...kk',
grave:'..kkk|.kmmm|kmmMm|kmMMM|kmmMm|kmmmm|kMmmm|kMMmm|kkkkk',
tree:'k....k...k..|uk..ku..ku..|.uk.ku.ku...|..ukuukuk.k.|...kuuuk.ku.|....kuukku..|....kuuuk...|....kuuk....|....kuuk....|...kUuuk....|..kUUUuuk...',
pine:'.....k|....kw|...kww|....kG|...kGw|..kGww|...kGG|..kGGw|.kGGww|..kkGG|.kGGGG|kGGGww|kkkkkk|....ku|....ku',
icex:'....k|...kc|..kcw|..kcw|k.kcc|ckkcc|cckcw|kcccc|kkkkk',
pillar:'.kkkk|kmmmm|.kmMm|.kmMm|.kmMm|.kmMm|.kmMm|kmmmm|kMMMM|kkkkk',
bones:'...k...k..|..knk.knk.|.kknnnnkk.|knnkkknnnk|.kk.k..kk.',
vent:'..kkkk|.kMMff|kMffFF|kMfFFF|.kMMff|..kkkk',
spike:'....k|....k|...kM|...kM|..kMM|..kMm|.kMMM|.kMMm|kMMMM|kkkkk',
bolt:'...kkkk.|..kFFFk.|..kFFk..|.kFFk...|.kFFkkk.|.kFFFFk.|..kkFFk.|...kFk..|..kFk...|..kk....|..k.....',
fball:'...kk|..kfk|.kffk|.kfoo|kfoFF|kroFw|kroFw|kroFF|.kroo|..krr|...kk',
wall:'k..k..k.|kk.kk.kk|kfkfkfkf|kfffkfff|kffFffFf|krfFFfFF|krfFwFFw|krffFFfF|kkkkkkkk',
meteor:'......kf..|....kkffk.|..kkfoFk..|.krfoFFk..|krMMofFk..|kMmMMok...|kMMMmMk...|kMmMMMk...|.kMMMk....|..kkk.....',
orb:'...kkk|..kccc|.kcwwc|kcwwcc|kcwccb|kcccbc|kccbcc|.kccbb|..kccc|...kkk',
nova:'.....k|.k..kc|.kc.kw|..kckw|...kcw|kkkccw|kccwww|kkkccw|...kcw|..kckw|.kc.kw|.k..kc|.....k',
spear:'......kkkk|.....kcwwk|....kcwwck|...kcwwck.|..kcwwck..|..kbwck...|.kbcck....|.kIbk.....|kIkk......|kk........',
scale:'...kk|..krr|.krrr|krrfr|krfrr|krrrf|kRrfr|kRRrr|.kRRr|..kRR|...kk',
oil:'...kk|..kyy|...ky|..kkk|.kyyy|kyyFy|kyFfF|kyFfF|kyyFy|.kyyy|kkkkk',
feather:'......kk|....kkFk|...kfFFk|..kffFwk|..kfFwk.|.krfwfk.|.krwffk.|.kwrfk..|.kwkk...|kuk.....|kk......',
flake:'....k|.k.kc|kck.k|.kckc|..kcc|kckcw|kcccw|kckcw|..kcc|.kckc|kck.k|.k.kc|....k',
skin:'kk..k|kckkc|kcccw|kccwc|kcwcc|.kccb|.kccb|..kcb|..kcb|...kb|....k',
tear:'....k|....k|...kc|...kc|..kcw|..kcw|.kcwc|.kcwc|kccwc|kcccb|kccbb|.kbbb|..kkk',
h_sorc:'.....kkk|....kBBB|...kBbbb|..kBbbbb|.kkkkkkk|kBbbbbbb|.kkkssss|...kswks|...kwwsw|....kwww|...kkwww|..kBBkbw|.kBBbkby|.kskBkby|.k.kBBbb|...kkkkk',
fin4:'kk...........k|knk........kkr|knnk.....kkrrr|.knnk...krrrrr|.knNnkkkrrrRrr|..knNnnkrrRRrr|...kknkkrrkkRr|.kk..krrkFFkRr|kRRk.krrrkFFkr|kRRRkkrrrrkkrr|kRRRRkkrrrrrRk|kRkRRRkrkwkwkw|kRkkRRkRrkkkkk|kk.kRRkRrrwkwk|k.kkkkkkRrrrrr|.krrrrrkkRRRRR|krrnrrrrkrrRff|krnkrrRrkrRfFF|krrkkrrRkRfFFw|krrk.krrkkRfFF|krRk.krrRkRRff|krRk..krrkrRRf|krrk..kRrrrrRR|kwkwk.kRMMMMMM|kwkwk.kMMMyMMM|.k.k..kMMkMMMM|.....kMMMkkMMM|.....krrRk.kMM|....krrrRk..kk|....kwkwkk....',
cross:'...kk|..kmm|..kmm|kkkmm|kmmmM|kmMMr|kkkmM|..kmM|..kmM|..kmM|..kmM|.kkmM|kmmmM|kMMMM|kkkkk',
angel:'......kkk|.....kmmm|.kk..kmMm|kmmk.kmkm|kmmmkkMmm|kmmmmkkMM|kMmmkmmkm|kMmmkmmkk|kMMmkMmmm|.kMmkkMmm|.kMMk.kmm|..kMk.kmM|...k.kmmM|.....kmMm|....kmmMm|...kkkkkk|..kmmmmmm|..kMMMMMM|..kkkkkkk',
coffin:'..kkkk|.kUUUU|.kUuuu|kUuuuu|kUuuuy|kUuuuy|kUuyyy|kUuuuy|kUuuuy|.kUuuy|.kUuuy|.kUuuy|.kUuuu|..kUuu|..kUuu|..kUUU|..kkkk',
fence:'..k....k|.kIk..kI|.kIk..kI|..k....k|kkkkkkkk|kIIIIIII|kkkkkkkk|..k....k|..k....k|..k....k|..k....k|..k....k|kkkkkkkk|kIIIIIII|kkkkkkkk|..k....k|..k....k',
gallows:'kkkkkkkkkkkk..|kUuuuuuuuuuk..|kUukkkkkkkkk..|kUukuk....n...|kUkuk.....n...|kUuk.....knk..|kUuk....knnnk.|kUuk....kknkk.|kUuk....knnnk.|kUuk.....knk..|kUuk....kkMkk.|kUuk...kMMMMMk|kUuk...kMMMMMk|kUuk...knMMMnk|kUuk....kMMMk.|kUuk....kMMMk.|kUuk....kMkMk.|kUuk....kn.nk.|kUuk..........|kUuk..........|kkkkkk........|kUuuukk.......|kkkkkkk.......',
dtree:'k.....k....k....|Bk...kB...kB..k.|.Bk..kB..kB..kB.|.kBk.kBk.kB.kB..|..kBkkBBkkBkB...|k..kBBkBBkBBk..k|Bk..kBBkBBBk..kB|.Bkk.kBBBBk.kkB.|..kBkkkBBBkkBk..|...kBBBBBBBBk...|....kkBBBBkk....|......kBBk......|......kBBk......|......kBrk......|.....kBrBk......|.....kBBBk......|.....kBBBBk.....|....kBBkBBk.....|..kkBBk.kBBkk...|.kBBkk...kkBBk..',
candles:'.....y.....|.....F...y.|.y..kFk..F.|.F.knnnk.k.|kFkknNnkknk|knkknNnkknk|knNknNnknNk|knNkNNNknNk|kNNkNNNkNNk|kkkkkkkkkkk|kMMMMMMMMMk|kkkkkkkkkkk',
arch:'kkkkk.........|kmmMkkk.......|kmMMmmMkk.....|kMMkMmmmMk....|kkkkkMMmmMk...|....kkkMmmMk..|......kkMmmk..|.......kMmmMk.|.......kkMmmk.|........kMmmk.|........kMMmk.|........kMmmk.|........kMmMk.|........kMmmk.|........kMMmk.|........kMmmk.|........kMmmk.|.......kkkkkkk|.......kmmmmMk|.......kkkkkkk',
sarc:'..kkkkkk|.kmmmmmm|kmMMMMMM|kmMmmkkm|kmMmknnk|kmMmkknk|kmMmmkkm|kmMmmmyy|kmMmmkyk|kmMmmkky|kmMmmmyy|kmMMMMMM|kmmmmmmm|kMMMMMMM|kMkMMkMM|kMMMMMMM|kkkkkkkk',
skpile:'........k|......kkn|.....knnn|.....knkk|...kkknnk|..knnknnn|.knnnnkkn|.knkkknnn|.knnknknk|kkknnnknk|knnkkkknn|knkknnnkn|knnkknkkk|kknkknnkn|kkkkkkkkk',
cage:'...k|...k|..kI|.kII|kIkI|kIkI|kInn|kIkn|kInk|kInn|kIkn|kInk|kIkn|kIkI|kIII|.kkk',
stake:'....k|...ku|...ku|..kkk|.knnn|.knkn|.knnk|..knk|kk.kk|knknn|knnkn|.kknn|..knr|...ku|..knr|..knu|..kku|...kr|...ku|..kUu|.kkkk',
brazier:'....kr|..k.rf|..krff|.krfFF|.krfFw|.kffFw|kkkkkk|kIIIII|.kIIII|..kkkI|....kI|....kI|...kkI|..kIII|.kkkkk',
garg:'.k...kk.k|kMk..kMkk|kMMk.kMMM|kMMMkkMrk|kMmMMkMMM|kMMmMkkwk|kMkMMMkkk|kMkkMMMMM|kk.kMMmmM|...kMMMMM|..kMMkMMM|..kMkkMMk|.kkkkkkkk|.kmmmmmmm|.kMMMMMMM|..kMMMMMM|..kMMkMMM|..kMMMMMM|.kkkkkkkk',
window:'......kk|....kkmm|...kmmmk|..kmmkkb|.kmmkbck|.kmkbkcb|kmmkkkkk|kmkbckbc|kmkcbkcr|kmkbckbr|kmkcbkrr|kmkkkkkk|kmkbckbc|kmkcbkcb|kmkbckbc|kmkkkkkk|kmmmmmmm|kMMMMMMM|kkkkkkkk',
spire:'......k|.....kc|.....kc|....kcc|....kcb|.k..kcb|kck.kcb|kcbkkcb|kcbkccb|.kcbkcb|.kcbkcB|..kcbcB|..kbbbB|.kbbBBB|kkkkkkk',
frozen:'...kkk|..kccc|.kcccc|.kcnnn|kccnkn|kccnnk|kcccnk|kcMMnn|kcMcMM|kcMcMM|kcccMM|kcncMM|kcccMk|kcccMk|kccbnk|kbbbbb|kkkkkk',
ribs:'k.......|nk.....k|nnk..kkn|.nnkknnk|..knnk.k|k..kk..n|nk...kkn|nnkkknnk|.nnnnk.k|..kkk..n|.......n|......kn|......kn',
spikes:'k......|Ik..k..|IIk.Ik.|kIIkIIk|.kIIkII|.kIIIkI|..kIrIk|..kIIrI|.kRIIII|kkkkkkk',
obelisk:'....k|...kB|..kBB|..kBr|..kBB|.kBBr|.kBrB|.kBBr|.kBBB|.kBrr|.kBBr|kBBrB|kBBBr|kBBBB|kkkkk|kMMMM|kkkkk',
l_leech:'k..........k|kk........kR|kRk..kkkkkRk|kRRkkRRRRkk.|.kRrrRRRRRkk|kkRrrrRRRRRR|kRRrrrRRRrrR|kRRRRkRrrrrr|.kRRkkRrkkkk|..kk.kRkwkww|.....kRkwkkw|.....kRkwkrF|.....kRkkrrr|.....kRkkkrr|.....kRkwkkk|.....kRRkwkw|.....kkRRRRR|.....kyyyyyF|.....kRRkRRR|....kRrRkRrR|....kRRRkRRR|....kkkkkkkk',
l_glac:'k.k.......|kckck....k|kcwckk.kkc|.kcwcckccc|.kccwwcccw|.kkccwwccw|..kkcccwkc|...kbccwwk|...kbbccww|...kbbccwc|...kkbbccc|...kbkbbcc|...kbbkkbb|..kcbbbkkb|..kccbbbkk|..kwkcbkcb|...k.kk.kk',
l_soulm:'.kkk...kk.|kVVVkkkVVk|kVvVVVVVkk|kVvvVVVVVV|kkVvVVwwww|.kkVVwwwww|..kVVwkkww|..kVVwkkww|..kVVwwwww|..kVVVwwkk|..kVvVwwkk|..kVVVVwww|..kVvVVwVw|..kyyyyyyy|..kVvVVVvV|.kVVVVvVVV|.kkkkkkkkk',
l_wings:'kk........|kfk.....kk|kFfk..kkMM|kfFfkkMMMk|kofFfkMMMM|.kofFfkMmM|kkoofFkMmm|kookofkMmf|.kkrokkMfF|.krrkokMmf|..kkrrkMmm|...krkkMMM|....k.kMMM|......kyyy|......kMMM|.....kMMkM|.....kkkkk',
l_grave:'......kkkk|....kkVVVV|...kVVvvvv|..kVvvVVVV|..kVvVkkkk|.kVvVkkkkk|.kVvkkkkkk|.kVvkkggkk|.kVvkkgwkk|.kVvkkkkkk|.kVvVkkkkk|.kVvvVkkkk|.kVVvvVkkk|kVVVvvvVyy|kVVVVVVVyw|kkkkkkkkkk',
l_carr:'.k....k..k|knk..knkkn|knk..knkkn|knnk.knnkn|kNnkkNnnkn|kNnnkNnnnn|.kNnnnnnnn|.kNnkkknnk|.kNnkrknkk|.kggkkknnn|.kgGgggGgg|..kGGkGGGk|..kkk.kGk.|......kGk.|.......k..',
l_hours:'.........k|........ky|.k.....kyF|kyk...kkyF|kyk..kyykk|kyyk.kykww|kyyykykwww|kyFykykwwk|kyFyykkwwk|kyFFykkwkw|kyyFyykkww|.kyyyyyykk|.kbkyrkybb|.kyyyyyyyy|.kkkkkkkkk',
l_cind:'.......k.k|....k.kfkf|...kfkfFfF|...kffFFFF|..kkofFFwF|.kMkkoffFF|kMMMkkkoff|kMmMMMMkkk|kMmMMMMMMM|kMmkkkkkMM|kMMkfFFfkM|kMMkkfffkM|kMMMkkkkkM|.kMMMMMMMM|.kMMMkMkMk|..kMMkMkMk|..kkkkkkkk',
l_venom:'.k.k.k....|kgkgkgk...|kgkgkgk.k.|kgkgkgkkgk|kggggGkgGk|kgggggkGk.|kgGgggGGk.|.kgggGGk..|.kkGGGk...|.kuuuuk...|.kUyUuk...|kuuuuuuk..|kUUUUUUk..|kkkkkkkk..',
l_shat:'......k...|..k..kck.k|.kck.kwkkc|..kkkkkkkk|.kcwwkcwww|.kcccwkccw|kbcccwkccw|kbccccbccc|kbbkkkkkkk|kbccwwcccw|kbbcccwccc|.kbbccccwc|..kkbbbbbb|...kIiiiii|...kyyyyyy|..kIiiiiii|..kIIIIIII|..kkkkkkkk',
l_titan:'..kkkkkkkk|.kyykyykyy|.kyFkyFkyF|kyyykyykyy|kUykkkkkkk|kUyyyyyyyy|kUyUUyyyyF|kUyyUUyyFF|.kUyyyyyyy|.kUUyyyyyU|..kkUUUUUU|.kMMmmmmmm|kMrMmmmmmm|kMMmmmmmrr|.kMMMMMMMM|..kkkkkkkk',
l_statue:'....kkkkk.|....kmmmk.|....kmMmk.|....kmmmk.|...kmmMmk.|...kmmmmk.|.kkmmmMmk.|kmmmMmmmk.|kmMmmmMmk.|kMMMMMMMk.|kkkkkkkkkk|kuGukuGuku|.kk.kk.kk.',
l_tread:'....kkkkk.|....kTTTk.|....kcTTk.|....kTTTk.|...kTcTTk.|...kTTTTk.|.kkTTcTTk.|kcTTTTTTk.|kTTTTTTTk.|kUUUUUUUk.|kgkggkgkk.|.kkgk.kgk.|...kk..k..|kggggggggg|.kkkkkkkkk',
l_aval:'...kkkkkkk|..kwwwwwwk|..kwnwwnwk|...kkkkkk.|....kbbbk.|....kcbbk.|...kccbbk.|.kkccbbbk.|kcccbbbbk.|kwccbbbbk.|kkkkkkkkk.|kwkcwkcwk.|.k.kk.kk..',
l_pair:'...kkk....|..krFrk...|..krrrk...|..kyryk...|..kyyyykk.|.kyykkyyyk|kyyk..kkyy|kyk.....ky|kyk.....ky|kyk.....ky|kyyk..kkyy|.kyykkyyyk|..kyyyykk.|...kkkk...',
l_martyr:'......k..k|.....kNkkr|......kkrr|.....k.krw|....kNkkrr|.....knnrr|...kknnnnn|.kknnkkkkk|kNknk.....|.kknk.....|..knk.....|kkknk.....|kNknnk....|.kkknnkkkk|....knnnnn|...kNkkkkk|....k.....',
l_devil:'.k........|knk...kkkk|knnk.krrrr|.knnkrrrrr|..kkrrkrrr|...krrFkrr|...krrrrrr|....krwkwk|...kkkrrrr|..kMMMkkkk|.kMMkk....|.kMk......|.kMk......|.kMMk.....|..kMMkkkkk|...kkMMMMM|.....kkkkk',
l_breath:'k.........|yk........|.yk.......|..yk......|..yk......|...yk.....|....ykkkkk|....knnnnn|...knnnnnn|...knkkknn|...knkcknn|...knnkknk|....knnnnn|....kknknk|.....kkkkk|......c.cc|.....c.c.c',
l_winter:'k.........|yk........|.yk.......|..yk......|..yk......|...yk.....|....ykk...|...kkcck.k|..kcwwcckc|..kcwccccc|..kcccccwc|..kbcccwcw|...kbcccwc|....kbcccc|.....kbccc|......kbcc|.......kbb|........kk',
l_plenty:'......kkk.........|..kkkkrrrkkkk.....|.kggkrrwrkyyyk....|kggGkrrrrkyFyk....|kkkkkkkkkkkkkkk...|.kFFFFFFFFFFFk....|.kkkkkkkkkkkkk....|..kunnuunnuuk.....|..kUunnuunnuk.....|...kUunnuunnuk....|....kUunnuunnk..k.|.....kUunnuunkkknk|......kkUunnuunnnk|........kkUUuunnk.|..........kkkkkk..',
fu0:'........k....k........|.......krk..krk.......|...k...kfrkkrfk...k...|..krkk.kffrrffk.kkrk..|...kookkffrrffkkook...|...koporokkkkoropok...|...koooookkkkoooook...|.kkkkrooookkoooorkkkk.|krrffokooooooookoffrrk|.krffkFFkooookFFkffrk.|..kroooFooooooFooork..|..krkkooooooooookkrk..|.krfoooookrrkooooofrk.|krfffkkonnkknnokkfffrk|.kkkkooonnnnnnoookkkk.|....kfookwkkwkoofk....|...krffoonnnnooffrk...|...kfrkkooooookkrfk...|..krkk.kffrrffk.kkrk..|...k...krrkkrrk...k...|.......krk..krk.......|........k....k........',
fu1:'...kFFk..........kFk..|..kFFk..........kFFk..|..kFk..........kFFk...|.kFkk.........kFFk....|kFFFFk.......kFFFFk...|.kFFk....kkkk.kkFFk...|.kFk.kkkkkwwkkkkFk....|kFk.kkwwbbbbbbwkkk....|.k.kkwwbbckkcbbwwkk...|..kkwwwbwwkkccbwwwkk..|.kkwwwbbcckkccbbwwwwk.|kkwwwwbbcckkccbbwwwwwk|.kkwwwwbcckkccbwwwwwk.|..kkwwwbcckkccbwwwkk..|..kkkwwwbbccbbwwwkk...|.kFkkkwwwbbbbwwkkk....|kFFFFkkkkkwwkkkkFFk...|.kFFk....kkkk..kFFk...|.kFk..........kFFk....|kFk...........kFk.....|.k.............k......|......................',
fu2:'......................|......................|......................|......................|........k....k........|.......kRk..kRk.......|...kkkkkRRkkRRkkkkk...|..krrrrkkkRRkkkrrrrk..|.krrrrrrrFRRFrrrrrrrk.|.krrrrrrrRRRRrrrrrrrk.|.krrrrrrrwRRwrrrrrrrk.|.krrrrrrrRRRRrrrrrrrk.|.krkkrrrrRRRRrrrrkkrk.|..k..krkkrRRrkkrk..k..|......k..krrk..k......|.k.......kkkk.......k.|krk.k.k.krkkrk.k.k.krk|krrkRkRkrrkkrrkRkRkrrk|krrrRRRrrrkkrrrRRRrrrk|krkrrRrrkrkkrkrrRrrkrk|.k.kkrkk.k..k.kkrkk.k.|.....k..........k.....',
fu3:'........kkk...........|......kkFFFk..kkk.....|.....kFFkkk..kiiwk....|......kk....kiiwk.....|..k.........kiwwk.....|.kwkkk...kkkiiwik..k..|.kiwwikkkyykiwwk..kFk.|.kiiwwwiyykyywik..kFk.|..kiiiwwyiRRyyyk...kFk|...kkiiyyRRRRiyyk..kFk|.k...kkyRRFFRRkyk..kFk|kFk..kykRRFFRRykk...k.|kFk..kyyiRRRRyyiikk...|kFk...kyyyRRiywwiiik..|.kFk..kiwyykyyiwwwiik.|.kFk..kwwikyykkkiwwik.|..k..kiwiikkk...kkkwk.|.....kwwik.........k..|.....kwiik....kk......|....kwiik..kkkFFk.....|.....kkk..kFFFkk......|...........kkk........',
fu4:'..........kk..........|.........kffk.........|...k.....kffk.....k...|..kykk..kkffkk..kkyk..|...kyykkffffffkkyyk...|...kyIIffFUUFffIIyk...|....kwIIIIUUIIIIwk....|....kwIIIIUUIIIIwk....|...kIwIIIIUUIIIIwIk...|.kkkIwIIIIUUIIIIwIkkk.|kffffwIIIIUUIIIIwffffk|kffffwIIFFUUFFIIwffffk|.kkkfFFFFFUUFFFFFfkkk.|...kffFFFFUUFFFFffk...|....kfFFFFUUFFFFfk....|....kyfFFFUUFFFfyk....|...kyyyffFUUFffyyyk...|...kyykkffUUffkkyyk...|..kykk..kkUUkk..kkyk..|...k.....kffk.....k...|.........kffk.........|..........kk..........',
fu5:'.........kkkk.........|........krrfrk........|.......krrrrrrk.......|....kkkkrffffrkkkk....|...krrrrrffffrrrrrk...|..kfrrffrffffrffrrfk..|..krrffffkFFkffffrrk..|..krrfffFFFFFFfffrrk..|...krrffFFRRFFffrrk...|...krrffFFRRFFffrrk...|...krfffFFRRFFfffrk...|..krrffffFFFFffffrrk..|..krrffffffffffffrrk..|..kfrrrrrffffrrrrrfk..|..kkkrrkrffffrkrrkkk..|.kggkkkkrrrrrrkkkkggk.|..kggggkkrrrrkgggggk..|..kgggggkkfGkkgggggk..|..kggggggkGGkgggggk...|...kkkkgggGGgggkkk....|.......kkkGGkkk.......|.........kGGk.........',
fu6:'......................|......................|..........kk..........|.........kcbk.........|.........kwbk.........|.........kwbk.........|.........kwbk.........|........kbwbk...k.....|.....k..kcwbk..kck....|....kck.kcwbbk.kwk....|....kwk.kcwbbkkbwbk...|...kbwbkkcwbbkkcwbk...|...kcwbkGcwbbGkcwbk...|..kkcwbggcwbbggwwbkk..|.kGGwcbggcwbbggwcbGGk.|kGGgwcbgcwwbbbgwcbgGGk|kGFFwcbgcwcbbbgwcbggGk|kGGgggggggggggggggFGGk|.kGGggggFggFggggggGGk.|..kGGGGggggggggGGGGk..|...kkGGGGGGGGGGGGkk...|.....kkkkkkkkkkkk.....',
fu7:'......................|..kkkkkkk....kkkkkk...|.kiiiiiiik..kiiiiiik..|.kwiiiiiik...kkkiiiwk.|.kwiiiiiik..kFFiiiiwk.|.kwiiiiiik.kFFkiiiiwk.|kwiiiiiiuk.kFFiiiiiiwk|kwiiiiiiuukFFkiiiiiiwk|kwiiiiiuuuFFFuuiiiiiwk|.kkiiikkukFFuukkiiikk.|...kkk..kFFkkkkkkkk...|........kkkkFFk.......|.......kuukFFFk.......|.......kuukFFkk.......|......kuuukFkuuk......|.....kuuukkFkuuuk.....|....kuuukkFk.kuuuk....|...kuuuukkFk.kuuuuk...|...kuuuk.kk...kuuuk...|..kuuuk........kuuuk..|..kuuk..k.......kuuuk.|..kuuk...........kuuk.',
fu8:'.......k......k.......|......kck....krk......|......kck...krrk......|..k...kckkkkkkrk......|.kck..kkbbrrrrkk.kkk..|.kcckkbbbffffrrrkrrrk.|..kkkbbcfffffffrrkrk..|....kbccffffffffrkrk..|...kbbccfFFFFfffrrk...|kkkkbcccwFFFFFfffrkkk.|ccckbcccwwFFFFfffrkrrk|kkkkbcccwwwwFFfffrkrrk|...kbcccwwwwwFfffrkkk.|...kbbcccwwwwcffrrk...|...kkbccccccccffrkrk..|..kckbbcccccccfrrkrk..|.kcckkbbbccccrrrkrrrk.|..kk..kkbbbbrrkk.kkk..|......kckkkkkkrk......|......kck...krrk......|......kck....krk......|.......k......k.......',
fu9:'...kFFk............krk|...kFFk...........krrk|..kFFk...........kFrk.|.kFFkk..........kFFrk.|kFFFFFk.kkkkkk.kFFrrk.|.kkFFk.kMmmmMMkFFFrk..|.kFFk.kmmmmmmmMFFFrk..|.kFk.kmmmmmmmmmMFrrk..|kFk.kMmkkmmkkmmMMrk...|.k..kMmkrmmrkmmMMrk...|....kMmmmmmmmmmMMk....|....kMmmmkkmmmmMMk....|....kMmmmmmmmmmMMk....|.....kMmwkwkmmMMk.....|.....krMMmmmMMMrk.....|.....krkMMMMMMkrk.....|..k.krrkkkkkkkrrk..k..|.krkkrrrkkrrkkrrrkkrk.|krrkkrFrkkrrkkrFrkrrk.|krrrrrFrkrrrrrrFrkrrrk|rrFrrrFrrrFFrrrFrrrFrk|rFFFrFFFrrFFrrFFFrFFFr',
fu10:'..........kk..........|.........kwwk.........|.........kwwk.........|........kwwwwk........|......kkbbccbbkk......|..kkkkbkkbbbbkkbkkkk..|.kwwwwbk.kbbk.kbwwwwk.|..kwwcbckkcckkcbcwwk..|..kwccbbckwwkcbbccwk..|...kbbbccwwwwccbbbk...|....kkkkwwbbwwkkkk....|....kkkkwwbbwwkkkk....|...kbbbccwwwwccbbbk...|..kwccbbckwwkcbbccwk..|..kwwcbckkcckkcbcwwk..|.kwwwwbk.kcbk.kbwwwwk.|..kkkkbkkbbbbkkbkkkk..|......kkbbccbbkk......|........kwwwwk........|.........kwwk.........|.........kwwk.........|..........kk..........',
fu11:'.........kuuk.........|.........kuuk.........|.........kuuk.........|.........kuuk.........|.........kuuk.........|...kkkkkkkuukkkkkkk...|..kiiiiiiiiiiiiiiiik..|..kwwwwwwwwwwwwwwwwk..|..kiiiiiiFyyFiiiiiik..|..kiiiiiiyFFyiiiiiik..|..kiiiiiiyFFyiiiiiik..|..kiiiiiiFyyFiiiiiik..|..kiiiiiiiiiiiiiiiik..|k.kIIIIIIIIIIIIIIIIkk.|fk.kkkkkkkkkkkkkkkkkfk|kk.kkkkUUrFFrUUkkkkkkf|kFkUUUurFFFrFFruUUUfkk|.kUuuurFFrFrrFFruuuUk.|kUuurFFrrrFurrrFFruuUk|kUurFFruuFrurrrrFFruUk|kUUFrruuuFruurrurrFrUk|.kUrrUUuuFruurrrUUrrk.',
fu12:'......................|.k......k.kk.k......k.|kBk....kVkVVkVk....kBk|kBVk...kVVVVVVk...kVBk|kBBVk...kkkkkk...kVBBk|kBBBVk.kkvvvvkk.kVBBBk|kBBBVVkvnnnnnnvkVVBBBk|kBBBBVBnnnnnnnnBVBBBBk|kBBBBBvkkknnkkkvBBBBBk|.kVVBBvkvknnkvkvBBVVk.|.kBVVVvkkknnkkkvVVVBk.|.kBBBBvnnnnnnnnvBBBBk.|.kBBBBvnnnkknnnvBBBBk.|.kBkVVVvnnnnnnvVVVkBk.|..k.kBBvnnnnnnvBBk.k..|....kBBBnknknnBBBk....|....kBBknknknnkBBk....|.....kk.k.k.kk.kk.....|......................|......................|......................|......................',
fu13:'.kkkkkkkkkkkkkkkkkkkk.|kffrrFFFFFFfffrrrFFFfk|.krFFFFFFffrrrFFFfffrk|.kFFFFfffrrrFFfffrrrFk|.krrrrrrrrrrrrrrrrrrrk|..krrrFFfffrrrFFFfffk.|..kFFfffrrrFFFfffrrk..|..kffrrrFFfffrrrFFk.k.|..krrrrrrrrrrrrrrrkkfk|.kkFfffrrrFFFfffrk.kfk|kfkkfrrFFFfffrrrFk.kfk|kfk.kFFFfffrrrFFfkkfFf|kfk..krrrrrrrrrrrk.kkk|fFfk..krrFFFfffrrkk...|kkkk...kFfffrrrFFkfk..|..kfk..kfrrrFFFfkkfk..|..kfk..krrrrrrrrkkfk..|..kfk..kfffrrrkkkfFfk.|.kfFfk.krrFFFk...kkk..|..kkk..kFFfkk.........|.......krrk...........|........kk............',
fu14:'...............kkk....|.....kkkkkkkkkkFFFk...|....kqqqwwwwwwFFFFk...|...kqqqwwwkkkFFFFk....|..kqqqwwkk.kFFFFk.....|.kqqqwwk..kFFFFkkk....|kqqqwwk...kFFFkQqqk...|kqqqwwk..kFFFQQqkk....|qqqqwk..kFFFFFFFFk....|qqqwwk.kFFFFFFFFFk....|qqqwwkkFFFFFFFFFk.....|qqqwwk.kkkkFFFFk......|qqqwwk....kFFFqk......|qqqqwk...kFFFQQqk.....|kqqqwwk..kFFkQQqkk....|kqqqwwk.kFFk.kkQqqk...|.kqqqwwkkFFk...kkk....|..kqqqwwFFk...........|...kqqqwFwkkkk........|....kqqqwwwwwwk.......|.....kkkkkkkkk........|......................',
fu15:'........kkkkkk........|.....kkkwwwwwwk.......|...kkmmwwwwwwwwkkk....|..kmmwwwwwwwwwwwwmk...|..kmwwwwwwwwwwwwwwmk..|.kmwwwwwwwwwwwwwwwwmk.|.kmwwwwwwwwwwwwwwwwmk.|.kmwwwwwwwwwwwwwwwwmk.|.kmmwwwwwwwwwwwwwwmmk.|..kmmwwwwwwwwwwwwmmk..|..kMMMMMMMMMMMMMMMMMk.|..kMMMMMMMMMMMMMMMMMk.|.kcwccbkkkkkkkkkcwccbk|.kcwccbkkcwccbkkcwccbk|..kcwbk.kcwccbk.kcwbk.|..kcwbk..kcwbk..kcwbk.|...kck.k.kcwbkk..kck..|...kbkkwk.kckkwk.kbk..|....k..k..kbk.k...k...|....k......k.....k....|...kwk..........kwk...|....k............k....',
fu16:'......kkkkkkkkkk......|....kkGGGGGGGGGGkk....|...kGGGGgrrgggGGGGk...|..kGGggggggggggggrrk..|.kGrrggggggggggggggGk.|.kGggggggggggggggggGk.|.kggggggggggggggggggk.|.kGgggggggGGgrrggggGk.|.kGgggggggGGgggggggGk.|.kGGGrrgGGGGGGgggGGGk.|..kGGGGuuuuuuuuGGGGk..|...kGGGUuuuuuuUGGGk...|....kkGFFuuFFuUGkk....|......kUFuuFuuUk......|......kUuuuuuuUk......|......kUuuuuuuUk......|......kUkukkukUk......|......kUkkkkkkUk......|.....kuUuuuuuuUkk.....|....kuuuuuuuuuuuuk....|..kkuuuuuuuuuuuuuukk..|.kuuuuuuuuuuuuuuuuuuk.',
fu17:'.......kkkkk..........|.....kkrrrrwkkk.......|....krrrrwwwwrwk......|...krrrwwwkkkrk.......|..krrrrwwk...k........|.krrrrwwk......kkk....|krrrrwwk.....kkRRrk...|krrrrwk.....kRRrrk....|rrrrwwk....kRRRrk.....|rrrrwwk....kRRrk......|rrrrwwk...kRRRrk......|rrrrwwk...kRRRk.......|rrrrwwk...kRRRrk......|rrrrwwk....kRRrk......|krrrrwk....kRRRrk.....|krrrrwwk....kRRrrk....|.krrrrwwk....kkRRrk...|..krrrrwwk.....kkk.k..|...krrrwwwkkkkk...krk.|...krrrrrwwwwwwk..krk.|...krkkrrrrwkkk....k..|....k..kkkkk..........',
fu18:'.........kkkkkkkkk....|.......kkqwwwwwwwqk...|......kqwwqqQQqqwwwk..|.....kqwwqQkkkkQQqwwk.|....kqwqQkk.kkkkkkkk..|....kwwQk.kkqqqkk.....|k..kqwqk.kwwwwwwwk....|wk.kqwQkkwwqQQQqwwk...|wk.kwwQkkqQQkkkQqwwk..|wQkkwwQkkQwwQk.kQqwk..|wQkkqwQkQwwwwQk.kQwqk.|wqQkkwqQQwwwwQwkkQqwk.|wwQkkqwqQQwwQQwqkkqwk.|qwqQkkqwwqQQkQwqkkqwk.|kwwQkkkkkkkkkqwkkQqwk.|.kwqQQkkkkkkQwwkkQqwk.|..kwwqQQQQQqwwk.kQwqk.|...kqwwqqqwwwqkkQqwk..|....kkqwwwwkkkkQqwqk..|......kkkkk..kQqwwk...|.............kqwqk....|............kwwqk.....',
h_mal:'k.....kk|nk..kkrr|knkkrrRr|.knkrrrr|..krFFkr|..krkkrr|..krrrrr|..krkwkw|kk.kkrrr|kRkkrRRR|kRRkrRff|kRkrkRfF|k.krkkRf|.krrk.kM|.kwk.kMM|...kkMMM|...krrkk|...kwkk.',
ham:'.kkkkkkk|kIIiiiii|kIiiiwwi|kIiiiiii|kIIIIIII|.kkkkkku|......ku|......kU|......ku|......kU|......ku|.....kkk',
chak:'...kkkk|.kkiiww|.kiwiii|kiwikkk|kiiik..|kwik...|kiik...|kIiik..|kIIikkk|.kIIiii|.kkIIII|...kkkk',
hex:'...kkkk|..kvvvv|.kvwwww|kvwwwww|kvwkkww|kvwkrww|kvwwwwk|.kvwwww|..kkwkw|...kwkw|...kkkk',
root:'....k...|...kG..k|k..kg.kg|kGkkgkkg|kgGkggkG|.kggkGgk|..kkgkgg|kuukkGgg|kUuuukkk|.kkUUuuu|...kkkkk',
hail:'...kkkk|.kkmwww|kmwwwww|kmmwwww|kMmmmmm|.kkkkkk|..kc.kc|.kcw.kw|.kk..kc|...kc.k|..kcw..|..kk..k',
ice1:'...k|..kc|.kcw|kcww|kbcw|.kbc|..kb|...k',
gust:'....kkkk...|...kqwwqk..|...kk..kwk.|kkkkkkkkqk.|kqwwwwwqk..|kkkkkkkkkkk|kQqqqwwwwqk|kkkkkkkkkwk|....kQ.kqqk|....kqqqkk.|.....kkkk..',
twis:'kkkkkkkkkkk|kqwwwwwwqqk|.kQqqqqqQk.|.kkwwwwqkk.|..kQqqqQk..|...kwwqk...|...kQqQk...|....kwqk...|....kQk....|...kqk.....|...kk......',
razr:'......kkkk.|....kkwwwwk|...kwwqkkk.|..kwqqk....|..kwqk.....|.kwqqk.....|.kwqk......|.kwqqk.....|..kwqk.....|..kwqqk....|...kwwqkkk.|....kkwwwwk|......kkkk.',
ward:'...kkkk|.kkqqww|kqqkkkk|kqk..kQ|kqk.kQw|kqk.kQw|kqk.kQQ|kqqk.kQ|.kqqkkk|..kkqqq|....kkk',
wing:'.kk........|kwwkk......|kqwwwkkk...|.kqwwwwwkk.|.kkqqwwwwwk|..kqqqqwwwk|..kkkQqqqwk|....kQQqqk.|.....kkQQk.|.......kkk.',
chime:'.....ku|kkkkkuu|kUUUUUU|kkkkkkk|.kI.kI.|.ki.ki.|.kw.ki.|.ki.kwk|.kk.ki.|.....k.',
cloak:'...kkkk|..kQqqq|..kqwww|.kQqkkk|.kqqkkk|.kqwqkk|kQqwqqk|kqqwqqq|kqwqqwq|kQwQqwq|kQQQQqQ|kkkkkkk',
hell:'k....kkk|nk..krrr|knkkrrff|.knrrffF|..krffFF|..krfFFw|..krfFFw|...krfFF|...kkrff|.....krr|......kk',
altar:'n.........|kn......kk|.knk...krr|..knkkkrfF|...kkMkrfF|...kMMMkrf|...kMmMMkk|..kMMMMMMM|..kMmMrMMM|..kMMMMrMr|..kMMmMMrM|..kMMMMMMM|.kMMMMMMMM|.kMmMMMmMM|kkkkkkkkkk'},FULL=['cat', 'kat', 'crow', 'disc', 'zap', 'shoe', 'energy', 'boot', 'tree', 'bones', 'bolt', 'wall', 'meteor', 'spear', 'feather', 'gallows', 'dtree', 'candles', 'arch', 'l_plenty', 'gust', 'twis', 'razr', 'wing', 'fu0', 'fu1', 'fu2', 'fu3', 'fu4', 'fu5', 'fu6', 'fu7', 'fu8', 'fu9', 'fu10', 'fu11', 'fu12', 'fu13', 'fu14', 'fu15', 'fu16', 'fu17', 'fu18'];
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
const IC={};for(const k of [...Object.keys(W),...Object.keys(P),...Object.keys(SLOTS)])IC[k]=SP[k=='ufo'?'saucer':k].toDataURL();for(const k in LG)IC['l_'+k]=SP['l_'+k].toDataURL();IC.hell=SP.hell.toDataURL();FU.forEach((f,i)=>IC['fu'+i]=SP['fu'+i].toDataURL());
// The picture of a piece of gear: legendaries have their own
const itk=it=>it.lg?'l_'+it.lg:it.s;
const RI={mega:'energy',lens:'skull',twin:'film',nine:'bulb',skate:'boot',ice:'icex',vac:'mag',boom:'reel',queen:'gho',poster:'saucer',wild:'zap',slow:'rew',big:'butter',gold:'ticket'};
// Backdrop colour of each place, used behind pictures
const GR=[['#1b161e'],['#122022'],['#1a2638'],['#260f0f']];

// The ground: one 256 px tile for each of the 16 levels. s: soil, c: cobbles, f: flagstones, m: chapel checker.
// [kind, dark base, stone, light edge, gaps, extras]
const GND=[['c','#141116','#29252e','#3a3542','#0b090d','moss bone'],['s','#110f0f','#1d1918','#2b2422','#090807','root bone blood'],['f','#131116','#2b2731','#3d3845','#09070b','skull blood'],['c','#140d10','#2c2026','#40303a','#0b0608','blood bone skull'],
 ['f','#0b1416','#1a2a2c','#294042','#050b0d','water moss'],['f','#0e1213','#202a28','#323d38','#060909','web bone'],['m','#120d14','#2b1c2c','#3d2a3f','#080509','rune blood'],['m','#0a1315','#17302f','#28484a','#050a0c','water skull blood'],
 ['s','#101722','#1a2432','#33445a','#0a0f18','snow bone'],['s','#0f1520','#1b2534','#3b4f66','#090d16','snow bone blood'],['c','#0e1420','#202c3f','#34465e','#080c15','snow ice'],['m','#0c1220','#1c2a44','#324768','#070b14','ice blood skull'],
 ['s','#130c0b','#221513','#38211b','#0a0605','ember bone'],['f','#100908','#241412','#38201a','#8a2c12','lava'],['m','#120808','#2f1413','#4a201b','#080404','ember rune blood'],['m','#0f0508','#320d14','#54151d','#741a12','lava skull blood']];
const tiles=GND.map(([kd,base,st,ed,gap,ex],lv)=>{const t=cv(256,256),x=t.getContext('2d');let q=97+lv*131;const r=n=>(q=(q*16807)%2147483647)%n,has=k=>ex.includes(k),px=(a,b,w,h,c)=>{x.fillStyle=c;for(const i of [0,-256])for(const j of [0,-256])if(a+w+i>0&&b+h+j>0)x.fillRect(a+i,b+j,w,h)};
 px(0,0,256,256,kd=='s'?base:gap);
 if(kd=='s'){for(let i=0;i<700;i++)px(r(128)*2,r(128)*2,r(4)?2:6,2,r(3)?st:r(2)?ed:gap);for(let i=0;i<9;i++){let a=r(128)*2,b=r(128)*2;for(let j=0;j<16;j++){px(a,b,2+r(2)*2,2,gap);a+=r(3)*2;b+=(r(3)-1)*2}}}
 if(kd=='c')for(let j=0;j<16;j++)for(let i=0;i<13;i++){if(r(9)==0)continue;const a=i*20+(j%2?10:0)+r(2)*2,b=j*16,w=14+r(2)*2,h=12;px(a+2,b,w-4,h,st);px(a,b+2,w,h-4,st);px(a+2,b,w-4,2,ed);px(a,b+2,2,h-6,ed);if(r(3)==0)px(a+4+r(3)*2,b+4,4,2,base)}
 if(kd=='f')for(let j=0;j<4;j++)for(let i=0;i<4;i++){const a=i*64+(j%2?32:0),b=j*64;px(a+2,b+2,60,60,st);px(a+2,b+2,60,2,ed);px(a+2,b+2,2,60,ed);px(a+4,b+58,58,4,base);for(let n=0;n<14;n++)px(a+6+r(26)*2,b+6+r(25)*2,2+r(3)*2,2,r(2)?base:ed);if(r(2)){let c=a+10+r(18)*2,d=b+4;for(let n=0;n<12;n++){px(c,d,2,4,gap);d+=4;c+=(r(3)-1)*4}}}
 if(kd=='m')for(let j=0;j<8;j++)for(let i=0;i<8;i++){const a=i*32,b=j*32,o=(i+j)%2;px(a+1,b+1,30,30,o?st:base);px(a+1,b+1,30,2,o?ed:st);if(r(4)==0)for(let n=0;n<7;n++)px(a+6+n*2,b+4+n*3,2,4,gap);if(o&&r(5)==0){px(a+14,b+6,4,20,ed);px(a+8,b+12,16,4,ed)}}
 const blob=(n,c,s)=>{for(let i=0;i<n;i++){const a=r(256),b=r(256),R=s/2+r(s);for(let y=-R;y<R;y+=2){const w=Math.floor(Math.sqrt(R*R-y*y)*(.75+r(40)/100)/2)*2;px(a-w,b+Math.round(y*.35)*2,w*2,2,c)}for(let j=0;j<6;j++)px(a+(r(5)-2)*R*.6&~1,b+(r(5)-2)*R*.3&~1,4,2,c)}};
 if(has('snow')){blob(5,'#2c3b50',14);blob(4,'#46596f',9)}
 if(has('water')){blob(4,'#0a2226',20);blob(3,'#12383c',11)}
 if(has('blood')){blob(3,'#3a0a10',11);blob(2,'#560f16',6)}
 if(has('moss'))for(let i=0;i<40;i++)px(r(128)*2,r(128)*2,4,2,'#1d2a20');
 if(has('root'))for(let i=0;i<7;i++){let a=r(128)*2,b=r(128)*2;for(let j=0;j<22;j++){px(a,b,4,2,j%4?'#2a1f1b':'#3a2c26');a+=2;b+=(r(3)-1)*2}}
 if(has('bone'))for(let i=0;i<2;i++){const a=r(120)*2,b=r(120)*2;px(a+2,b+2,10,2,'#8f866f');px(a,b,4,2,'#a89f86');px(a,b+4,4,2,'#a89f86');px(a+10,b,4,2,'#a89f86');px(a+10,b+4,4,2,'#a89f86')}
 if(has('skull'))for(let i=0;i<2;i++){const a=r(118)*2,b=r(118)*2;px(a+2,b,12,2,'#857c67');px(a,b+2,16,8,'#857c67');px(a+4,b+10,8,4,'#6e6655');px(a+3,b+4,4,4,gap=='#741a12'?'#120506':gap);px(a+9,b+4,4,4,gap=='#741a12'?'#120506':gap);px(a+7,b+12,2,2,'#120a0a')}
 if(has('web'))for(let i=0;i<3;i++){const a=r(100)*2+20,b=r(100)*2+20;for(let k=0;k<8;k++)for(let n=2;n<26;n+=2)px(a+Math.round(Math.cos(k*.785)*n/2)*2,b+Math.round(Math.sin(k*.785)*n/2)*2,2,2,'#4a5552');for(const n of [8,16,24])for(let k=0;k<40;k++)px(a+Math.round(Math.cos(k*.157)*n/2)*2,b+Math.round(Math.sin(k*.157)*n/2)*2,2,2,'#3a4442')}
 if(has('rune'))for(let i=0;i<4;i++){const a=r(110)*2,b=r(110)*2,c='#7a1a26';px(a+8,b,2,20,c);px(a+2,b+4,14,2,c);px(a+4,b+12,10,2,c);px(a,b+18,18,2,c)}
 if(has('ice'))for(let i=0;i<9;i++){let a=r(128)*2,b=r(128)*2;for(let j=0;j<14;j++){px(a,b,2,2,j%5?'#49698c':'#86b4d0');a+=2;b+=(r(4)-1)*2}}
 if(has('ember'))for(let i=0;i<34;i++)px(r(128)*2,r(128)*2,2,2,r(2)?'#a83a16':'#f08a34');
 if(has('lava'))for(let i=0;i<7;i++){let a=r(128)*2,b=r(128)*2;for(let j=0;j<26;j++){px(a-2,b-2,8,6,'#5c1408');px(a,b,4,2,j%3?'#e2561c':'#ffb648');a+=2+r(2)*2;b+=(r(3)-1)*2}}
 return t});
// Things standing about: [sprite, size, glow colour]
const PROP=[
 [['cross',2.6],['grave',2.6],['dtree',4],['angel',3],['candles',2.2,'#ffb648'],['fence',2.6],['coffin',2.6],['gallows',3.6],['cross',2.6],['skpile',2]],
 [['arch',4],['skpile',2.4],['sarc',2.8],['candles',2.4,'#6fe0b0'],['cage',3],['garg',2.8],['skpile',2],['pillar',3.4],['coffin',2.6],['angel',3]],
 [['spire',3.2,'#5aa8e0'],['window',3.4,'#4a86d8'],['frozen',2.8],['stake',2.8],['dtree',4],['cross',2.8],['spire',2.4],['angel',3],['candles',2.2,'#8fd0ff'],['garg',2.8]],
 [['spikes',2.8],['brazier',2.8,'#ff7a2a'],['stake',3],['ribs',3.6],['obelisk',3.6,'#e0301c'],['garg',3],['cage',3],['skpile',2.6],['brazier',2.8,'#ff7a2a'],['spikes',3.4]]];
for(const [k,m] of [['garg_3',['garg',{m:'#7a3a30',M:'#46201c'}]],['dtree_2',['dtree',{B:'#33465e',r:'#8fd0ff'}]],['cross_2',['cross',{m:'#8fa6bd',M:'#455a72'}]],['angel_2',['angel',{m:'#a5bacd',M:'#53687f'}]],['garg_2',['garg',{m:'#8fa6bd',M:'#3e5068'}]]])make(k,...m);
// Big marks painted on the floor, one here and there
const MARK=[['circle','#6d1620'],['rose','#26514f'],['rose','#36587f'],['circle','#c23a18']].map(([k,col],p)=>{const n=96,t=cv(n,n),x=t.getContext('2d'),dot=(a,b,s=1)=>x.fillRect(Math.round(a),Math.round(b),s,s),circ=(r,s=1)=>{for(let i=0;i<r*7;i++)dot(48+Math.cos(i/r)*r,48+Math.sin(i/r)*r,s)},ln=(a,b,c,d)=>{const L=Math.hypot(c-a,d-b);for(let i=0;i<=L;i++)dot(a+(c-a)*i/L,b+(d-b)*i/L)},at=(r,i,m)=>[48+Math.sin(i*6.2832/m)*r,48-Math.cos(i*6.2832/m)*r];x.fillStyle=col;circ(45,2);circ(39);
 if(k=='circle'){for(let i=0;i<5;i++)ln(...at(38,i,5),...at(38,i+2,5));circ(15);for(let i=0;i<20;i++){const [a,b]=at(42,i,20);dot(a-1,b-1,i%2?3:2)}}else{for(let i=0;i<12;i++){ln(...at(13,i,12),...at(38,i,12));const [a,b]=at(30,i+.5,12);for(let j=0;j<44;j++)dot(a+Math.cos(j/7)*6,b+Math.sin(j/7)*6)}circ(12);circ(6,2)}return t});
// Drifting fog and soft lights
const FOG=(()=>{const t=cv(512,512),x=t.getContext('2d');let q=77;const r=n=>(q=(q*16807)%2147483647)%n;for(let i=0;i<34;i++){const a=r(512),b=r(512),R=50+r(80);for(const u of [0,-512,512])for(const v of [0,-512,512]){const g=x.createRadialGradient(a+u,b+v,0,a+u,b+v,R);g.addColorStop(0,'#ffffff30');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(a+u-R,b+v-R,R*2,R*2)}}return t})(),FOGC=['#7f8a86','#4f8f84','#a9c4de','#8a3020'].map(k=>{const t=cv(512,512),x=t.getContext('2d');x.drawImage(FOG,0,0);x.globalCompositeOperation='source-in';x.fillStyle=k;x.fillRect(0,0,512,512);return t}),LT={};
const light=c=>LT[c]??=(()=>{const t=cv(128,128),x=t.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,c+'88');g.addColorStop(.4,c+'33');g.addColorStop(1,c+'00');x.fillStyle=g;x.fillRect(0,0,128,128);return t})();
const DARK=['8,6,12','3,10,12','5,9,20','14,3,4'];
