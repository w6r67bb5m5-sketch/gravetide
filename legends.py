# One picture for each legendary. Rows are the left half, lined up on the middle and mirrored; 'plenty' is drawn whole. Used by mkart.py.
CH='k.........|yk........|.yk.......|..yk......|..yk......|...yk.....|'
LEG={
# armour
'leech':'k..........k|kk........kR|kRk..kkkkkRk|kRRkkRRRRkk.|.kRrrRRRRRkk|kkRrrrRRRRRR|kRRrrrRRRrrR|kRRRRkRrrrrr|.kRRkkRrkkkk|..kk.kRkwkww|.....kRkwkkw|.....kRkwkrF|.....kRkkrrr|.....kRkkkrr|.....kRkwkkk|.....kRRkwkw|.....kkRRRRR|.....kyyyyyF|.....kRRkRRR|....kRrRkRrR|....kRRRkRRR|....kkkkkkkk',
'glac':'k.k.......|kckck....k|kcwckk.kkc|.kcwcckccc|.kccwwcccw|.kkccwwccw|..kkcccwkc|...kbccwwk|...kbbccww|...kbbccwc|...kkbbccc|...kbkbbcc|...kbbkkbb|..kcbbbkkb|..kccbbbkk|..kwkcbkcb|...k.kk.kk',
'soulm':'.kkk...kk.|kVVVkkkVVk|kVvVVVVVkk|kVvvVVVVVV|kkVvVVwwww|.kkVVwwwww|..kVVwkkww|..kVVwkkww|..kVVwwwww|..kVVVwwkk|..kVvVwwkk|..kVVVVwww|..kVvVVwVw|..kyyyyyyy|..kVvVVVvV|.kVVVVvVVV|.kkkkkkkkk',
'wings':'kk........|kfk.....kk|kFfk..kkMM|kfFfkkMMMk|kofFfkMMMM|.kofFfkMmM|kkoofFkMmm|kookofkMmf|.kkrokkMfF|.krrkokMmf|..kkrrkMmm|...krkkMMM|....k.kMMM|......kyyy|......kMMM|.....kMMkM|.....kkkkk',
# helms
'grave':'......kkkk|....kkVVVV|...kVVvvvv|..kVvvVVVV|..kVvVkkkk|.kVvVkkkkk|.kVvkkkkkk|.kVvkkggkk|.kVvkkgwkk|.kVvkkkkkk|.kVvVkkkkk|.kVvvVkkkk|.kVVvvVkkk|kVVVvvvVyy|kVVVVVVVyw|kkkkkkkkkk',
'carr':'.k....k..k|knk..knkkn|knk..knkkn|knnk.knnkn|kNnkkNnnkn|kNnnkNnnnn|.kNnnnnnnn|.kNnkkknnk|.kNnkrknkk|.kggkkknnn|.kgGgggGgg|..kGGkGGGk|..kkk.kGk.|......kGk.|.......k..',
'hours':'.........k|........ky|.k.....kyF|kyk...kkyF|kyk..kyykk|kyyk.kykww|kyyykykwww|kyFykykwwk|kyFyykkwwk|kyFFykkwkw|kyyFyykkww|.kyyyyyykk|.kbkyrkybb|.kyyyyyyyy|.kkkkkkkkk',
'cind':'.......k.k|....k.kfkf|...kfkfFfF|...kffFFFF|..kkofFFwF|.kMkkoffFF|kMMMkkkoff|kMmMMMMkkk|kMmMMMMMMM|kMmkkkkkMM|kMMkfFFfkM|kMMkkfffkM|kMMMkkkkkM|.kMMMMMMMM|.kMMMkMkMk|..kMMkMkMk|..kkkkkkkk',
# gloves
'venom':'.k.k.k....|kgkgkgk...|kgkgkgk.k.|kgkgkgkkgk|kggggGkgGk|kgggggkGk.|kgGgggGGk.|.kgggGGk..|.kkGGGk...|.kuuuuk...|.kUyUuk...|kuuuuuuk..|kUUUUUUk..|kkkkkkkk..',
'shat':'......k...|..k..kck.k|.kck.kwkkc|..kkkkkkkk|.kcwwkcwww|.kcccwkccw|kbcccwkccw|kbccccbccc|kbbkkkkkkk|kbccwwcccw|kbbcccwccc|.kbbccccwc|..kkbbbbbb|...kIiiiii|...kyyyyyy|..kIiiiiii|..kIIIIIII|..kkkkkkkk',
'titan':'..kkkkkkkk|.kyykyykyy|.kyFkyFkyF|kyyykyykyy|kUykkkkkkk|kUyyyyyyyy|kUyUUyyyyF|kUyyUUyyFF|.kUyyyyyyy|.kUUyyyyyU|..kkUUUUUU|.kMMmmmmmm|kMrMmmmmmm|kMMmmmmmrr|.kMMMMMMMM|..kkkkkkkk',
# boots
'statue':'....kkkkk.|....kmmmk.|....kmMmk.|....kmmmk.|...kmmMmk.|...kmmmmk.|.kkmmmMmk.|kmmmMmmmk.|kmMmmmMmk.|kMMMMMMMk.|kkkkkkkkkk|kuGukuGuku|.kk.kk.kk.',
'tread':'....kkkkk.|....kTTTk.|....kcTTk.|....kTTTk.|...kTcTTk.|...kTTTTk.|.kkTTcTTk.|kcTTTTTTk.|kTTTTTTTk.|kUUUUUUUk.|kgkggkgkk.|.kkgk.kgk.|...kk..k..|kggggggggg|.kkkkkkkkk',
'aval':'...kkkkkkk|..kwwwwwwk|..kwnwwnwk|...kkkkkk.|....kbbbk.|....kcbbk.|...kccbbk.|.kkccbbbk.|kcccbbbbk.|kwccbbbbk.|kkkkkkkkk.|kwkcwkcwk.|.k.kk.kk..',
# rings
'pair':'...kkk....|..krFrk...|..krrrk...|..kyryk...|..kyyyykk.|.kyykkyyyk|kyyk..kkyy|kyk.....ky|kyk.....ky|kyk.....ky|kyyk..kkyy|.kyykkyyyk|..kyyyykk.|...kkkk...',
'martyr':'......k..k|.....kNkkr|......kkrr|.....k.krw|....kNkkrr|.....knnrr|...kknnnnn|.kknnkkkkk|kNknk.....|.kknk.....|..knk.....|kkknk.....|kNknnk....|.kkknnkkkk|....knnnnn|...kNkkkkk|....k.....',
'devil':'.k........|knk...kkkk|knnk.krrrr|.knnkrrrrr|..kkrrkrrr|...krrFkrr|...krrrrrr|....krwkwk|...kkkrrrr|..kMMMkkkk|.kMMkk....|.kMk......|.kMk......|.kMMk.....|..kMMkkkkk|...kkMMMMM|.....kkkkk',
# amulets
'breath':CH+'....ykkkkk|....knnnnn|...knnnnnn|...knkkknn|...knkcknn|...knnkknk|....knnnnn|....kknknk|.....kkkkk|......c.cc|.....c.c.c',
'winter':CH+'....ykk...|...kkcck.k|..kcwwcckc|..kcwccccc|..kcccccwc|..kbcccwcw|...kbcccwc|....kbcccc|.....kbccc|......kbcc|.......kbb|........kk',
'plenty':'......kkk.........|..kkkkrrrkkkk.....|.kggkrrwrkyyyk....|kggGkrrrrkyFyk....|kkkkkkkkkkkkkkk...|.kFFFFFFFFFFFk....|.kkkkkkkkkkkkk....|..kunnuunnuuk.....|..kUunnuunnuk.....|...kUunnuunnuk....|....kUunnuunnk..k.|.....kUunnuunkkknk|......kkUunnuunnnk|........kkUUuunnk.|..........kkkkkk..'}
