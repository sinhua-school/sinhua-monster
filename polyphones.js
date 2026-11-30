"use strict";
// Scope: the six authored 康軒一上 lesson character lists. See POLYPHONE-SOURCES.md.
const Polyphones=(()=>{
 const entries=[
  [
    "de",
    "的",
    2,
    "常用",
    [
      [
        "我的",
        "ㄨㄛˇ ˙ㄉㄜ"
      ],
      [
        "你的",
        "ㄋㄧˇ ˙ㄉㄜ"
      ],
      [
        "的確",
        "ㄉㄧˊ ㄑㄩㄝˋ"
      ],
      [
        "目的",
        "ㄇㄨˋ ㄉㄧˋ"
      ]
    ]
  ],
  [
    "fen",
    "分",
    2,
    "常用",
    [
      [
        "分開",
        "ㄈㄣ ㄎㄞ"
      ],
      [
        "分數",
        "ㄈㄣ ㄕㄨˋ"
      ],
      [
        "水分",
        "ㄕㄨㄟˇ ㄈㄣˋ"
      ],
      [
        "糖分",
        "ㄊㄤˊ ㄈㄣˋ"
      ]
    ]
  ],
  [
    "good",
    "好",
    2,
    "常用",
    [
      [
        "你好",
        "ㄋㄧˇ ㄏㄠˇ"
      ],
      [
        "好人",
        "ㄏㄠˇ ㄖㄣˊ"
      ],
      [
        "好奇",
        "ㄏㄠˋ ㄑㄧˊ"
      ],
      [
        "愛好",
        "ㄞˋ ㄏㄠˋ"
      ]
    ]
  ],
  [
    "le",
    "了",
    2,
    "常用",
    [
      [
        "好了",
        "ㄏㄠˇ ˙ㄌㄜ"
      ],
      [
        "來了",
        "ㄌㄞˊ ˙ㄌㄜ"
      ],
      [
        "了解",
        "ㄌㄧㄠˇ ㄐㄧㄝˇ"
      ],
      [
        "了不起",
        "ㄌㄧㄠˇ ㄅㄨˋ ㄑㄧˇ"
      ]
    ]
  ],
  [
    "he",
    "和",
    3,
    "常用",
    [
      [
        "和平",
        "ㄏㄜˊ ㄆㄧㄥˊ"
      ],
      [
        "和好",
        "ㄏㄜˊ ㄏㄠˇ"
      ],
      [
        "我和你",
        "ㄨㄛˇ ㄏㄢˋ ㄋㄧˇ"
      ],
      [
        "你和他",
        "ㄋㄧˇ ㄏㄢˋ ㄊㄚ"
      ],
      [
        "暖和",
        "ㄋㄨㄢˇ ˙ㄏㄨㄛ"
      ]
    ]
  ],
  [
    "da",
    "大",
    3,
    "常用",
    [
      [
        "大小",
        "ㄉㄚˋ ㄒㄧㄠˇ"
      ],
      [
        "大人",
        "ㄉㄚˋ ㄖㄣˊ"
      ],
      [
        "大夫",
        "ㄉㄞˋ ㄈㄨ",
        "這裡指醫生，選一個音。"
      ]
    ]
  ],
  [
    "zi",
    "子",
    4,
    "輕聲",
    [
      [
        "王子",
        "ㄨㄤˊ ㄗˇ"
      ],
      [
        "子女",
        "ㄗˇ ㄋㄩˇ"
      ],
      [
        "椅子",
        "ㄧˇ ˙ㄗ"
      ],
      [
        "孩子",
        "ㄏㄞˊ ˙ㄗ"
      ]
    ]
  ],
  [
    "kan",
    "看",
    4,
    "常用",
    [
      [
        "看見",
        "ㄎㄢˋ ㄐㄧㄢˋ"
      ],
      [
        "看書",
        "ㄎㄢˋ ㄕㄨ"
      ],
      [
        "看守",
        "ㄎㄢ ㄕㄡˇ"
      ],
      [
        "看門",
        "ㄎㄢ ㄇㄣˊ"
      ]
    ]
  ],
  [
    "shen",
    "什",
    5,
    "常用",
    [
      [
        "什麼",
        "ㄕㄣˊ ˙ㄇㄜ"
      ],
      [
        "為什麼",
        "ㄨㄟˋ ㄕㄣˊ ˙ㄇㄜ"
      ],
      [
        "什錦",
        "ㄕˊ ㄐㄧㄣˇ"
      ],
      [
        "什物",
        "ㄕˊ ㄨˋ"
      ]
    ]
  ],
  [
    "long",
    "長",
    6,
    "常用",
    [
      [
        "長大",
        "ㄓㄤˇ ㄉㄚˋ"
      ],
      [
        "長高",
        "ㄓㄤˇ ㄍㄠ"
      ],
      [
        "長短",
        "ㄔㄤˊ ㄉㄨㄢˇ"
      ],
      [
        "長度",
        "ㄔㄤˊ ㄉㄨˋ"
      ]
    ]
  ],
  [
    "red",
    "紅",
    6,
    "延伸",
    [
      [
        "紅色",
        "ㄏㄨㄥˊ ㄙㄜˋ"
      ],
      [
        "紅花",
        "ㄏㄨㄥˊ ㄏㄨㄚ"
      ],
      [
        "女紅",
        "ㄋㄩˇ ㄍㄨㄥ"
      ]
    ]
  ],
  [
    "shuo",
    "說",
    6,
    "常用",
    [
      [
        "說話",
        "ㄕㄨㄛ ㄏㄨㄚˋ"
      ],
      [
        "說明",
        "ㄕㄨㄛ ㄇㄧㄥˊ"
      ],
      [
        "說服",
        "ㄕㄨㄟˋ ㄈㄨˊ"
      ],
      [
        "遊說",
        "ㄧㄡˊ ㄕㄨㄟˋ"
      ]
    ]
  ],
  [
    "tou",
    "頭",
    6,
    "輕聲",
    [
      [
        "頭髮",
        "ㄊㄡˊ ㄈㄚˇ"
      ],
      [
        "點頭",
        "ㄉㄧㄢˇ ㄊㄡˊ"
      ],
      [
        "石頭",
        "ㄕˊ ˙ㄊㄡ"
      ],
      [
        "木頭",
        "ㄇㄨˋ ˙ㄊㄡ"
      ]
    ]
  ]
];
 const labels={polyphones:"多音字・生字混合"},pools={},metadata={},wordReadings={};
 for(const [id,targetCharacter,lesson,kind,words] of entries){
   const key="polyphones-"+id;
   metadata[key]={character:targetCharacter,lesson,kind};
   labels[key]="多音字・"+targetCharacter+(kind==="常用"?"":"（"+kind+"）");
   const sounds=[...new Set(words.map(([word,reading])=>reading.split(" ")[word.indexOf(targetCharacter)]))];
   pools[key]=words.map(([fullWord,reading,prompt],index)=>{
     const readings=reading.split(" "),value=readings[fullWord.indexOf(targetCharacter)];
     wordReadings[fullWord]=readings;
     const others=sounds.filter(sound=>sound!==value);
     const other=others[index%others.length];
     const contrast=words.find(([word,sound])=>sound.split(" ")[word.indexOf(targetCharacter)]!==value)[0];
     return {advanced:true,wordPractice:true,polyphone:true,id:"polyphone-v2:"+targetCharacter+":"+fullWord,targetCharacter,fullWord,lesson,kind,text:fullWord,prompt:prompt||"選一個音",value,options:[value,other],hint:"一起讀："+fullWord+"、"+contrast,explanation:fullWord};
   });
 }
 WordZhuyin.addPhrases(wordReadings);
 const defaultKeys=Object.keys(pools).filter(key=>metadata[key].kind!=="延伸");
 function keysFor(mode){return mode==="polyphones"?defaultKeys:[mode];}
 function selectedKeys(groups){return groups[1].filter(key=>metadata[key]&&groups[0].includes(String(metadata[key].lesson)));}
 function deckForKeys(keys,last){return Practice.balanced(keys.filter(key=>pools[key]).map(key=>[pools[key]]),last);}
 function makeDeck(mode,last){return deckForKeys(keysFor(mode),last);}
 return {labels,pools,metadata,defaultKeys,keysFor,selectedKeys,deckForKeys,makeDeck};
})();
