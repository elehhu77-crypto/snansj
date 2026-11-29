/* بيانات المنتجات والفئات */
var CATS={tel:'اتصالات',game:'ألعاب',store:'متاجر التطبيقات',fun:'ترفيه'};
var P=[
 {id:'libyana',n:'ليبيانا',sub:'رصيد شحن',c:'tel',g:['#5B1E8C','#8E3DC4'],stock:80,d:[{l:'5 دينار',p:5},{l:'10 دنانير',p:10},{l:'20 دينار',p:20},{l:'50 دينار',p:50}]},
 {id:'almadar',n:'المدار',sub:'رصيد شحن',c:'tel',g:['#0E7C66','#17A98B'],stock:80,d:[{l:'5 دينار',p:5},{l:'10 دنانير',p:10},{l:'20 دينار',p:20},{l:'50 دينار',p:50}]},
 {id:'googleplay',n:'Google Play',sub:'بطاقة هدية',c:'store',g:['#1B6B4A','#2FA36F'],stock:40,d:[{l:'$5',p:34},{l:'$10',p:66},{l:'$25',p:162},{l:'$50',p:320}]},
 {id:'apple',n:'Apple Gift Card',sub:'App Store · iTunes',c:'store',g:['#2B2F3A','#5A6275'],stock:30,d:[{l:'$10',p:68},{l:'$25',p:166},{l:'$50',p:328},{l:'$100',p:650}]},
 {id:'pubg',n:'PUBG Mobile',sub:'شدات UC',c:'game',g:['#8A5A00','#D18B0A'],stock:60,d:[{l:'60 UC',p:7},{l:'325 UC',p:35},{l:'660 UC',p:70},{l:'1800 UC',p:178}]},
 {id:'freefire',n:'Free Fire',sub:'جواهر',c:'game',g:['#B3341F','#E8573B'],stock:60,d:[{l:'110 جوهرة',p:8},{l:'341 جوهرة',p:24},{l:'570 جوهرة',p:40},{l:'1166 جوهرة',p:80}]},
 {id:'playstation',n:'PlayStation',sub:'بطاقة رصيد PSN',c:'game',g:['#12307F','#2F63D6'],stock:25,d:[{l:'$10',p:68},{l:'$20',p:134},{l:'$50',p:330}]},
 {id:'xbox',n:'Xbox',sub:'بطاقة هدية',c:'game',g:['#14631F','#2E9E3F'],stock:6,d:[{l:'$10',p:68},{l:'$25',p:166},{l:'$50',p:328}]},
 {id:'steam',n:'Steam',sub:'محفظة Steam',c:'game',g:['#1B2A41','#3A5577'],stock:20,d:[{l:'$10',p:67},{l:'$20',p:132},{l:'$50',p:325}]},
 {id:'netflix',n:'Netflix',sub:'اشتراك',c:'fun',g:['#7A0F18','#C1272D'],stock:15,d:[{l:'شهر واحد',p:45},{l:'3 أشهر',p:130}]},
 {id:'spotify',n:'Spotify',sub:'Premium',c:'fun',g:['#136B3A','#1FA85A'],stock:0,d:[{l:'شهر واحد',p:30},{l:'3 أشهر',p:85}]},
 {id:'shahid',n:'شاهد VIP',sub:'اشتراك',c:'fun',g:['#0F6B73','#1C9AA6'],stock:12,d:[{l:'شهر واحد',p:25},{l:'3 أشهر',p:70}]}
];
