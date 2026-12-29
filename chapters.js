// 五大章節完整地圖、互動角色、劇情抉擇、聖體奇蹟圖鑑與兒童成聖工具包
// 忠實改編自《與聖卡洛・阿庫蒂斯對話》
(function () {
  const TOOLKIT_ITEMS = [
    { num: 1, title: '每天參與彌撒', desc: '卡洛說：「如果你每天參與彌撒，就可以直奔天堂。」在彌撒中與耶穌相遇。' },
    { num: 2, title: '在聖體櫃前朝拜耶穌 15 分鐘', desc: '把煩惱與喜樂都告訴聖體中的耶穌，在靜默中聆聽祂的話語。' },
    { num: 3, title: '每天誦念玫瑰經', desc: '卡洛常在上學路上或散步時念玫瑰經，說這是「通往天堂最短的階梯」。' },
    { num: 4, title: '每天閱讀一小段福音', desc: '讓耶穌的話成為每日的生活指南，避免福音種子被世俗荊棘窒息。' },
    { num: 5, title: '定期辦告解（修和聖事）', desc: '像熱氣球卸下沙袋一樣，把小過失交給天主的慈悲，重新燃點愛火。' },
    { num: 6, title: '向天主承諾幫助他人', desc: '主動關心身邊被冷落、貧窮或需要陪伴的人，在他們身上看見基督。' },
    { num: 7, title: '向你的護守天使求助', desc: '護守天使終生陪伴保護我們，卡洛常祈求護守天使的啟發與助佑。' }
  ];

  const MIRACLE_CATALOG = [
    {
      id: 'lanciano',
      place: '義大利・蘭恰諾（8世紀）',
      title: '最著名的蘭恰諾聖體奇蹟',
      summary: '一位神父在彌撒中懷疑麵餅是否真成為基督體血，祝聖後麵餅竟化為真實血肉。1973年化驗顯示為人類心肌組織，血型 AB 型（與都靈聖殮布相同）。',
      unlockedByDefault: false
    },
    {
      id: 'florence',
      place: '義大利・佛羅倫斯（1230 / 1595）',
      title: '聖安博聖堂的兩次奇蹟',
      summary: '卡洛親自走訪過的佛羅倫斯聖安博聖堂，曾發生兩次聖體奇蹟——聖爵中殘留的聖血凝結成真實鮮血，至今仍清晰可見。',
      unlockedByDefault: false
    },
    {
      id: 'worldwide',
      place: '全球 17 國・超過 150 個見證',
      title: '跨越千年的「日常奇蹟」指南',
      summary: '卡洛強調：最偉大的奇蹟是耶穌降生成人與每天的彌撒聖祭；這些聖體奇蹟網站（miracolieucaristici.org）則是幫助我們打開「信德之眼」的珍貴路標。',
      unlockedByDefault: false
    },
    {
      id: 'bethlehem',
      place: '白冷郡・麵包之家',
      title: '卡洛的驚喜發現：第二次道成肉身',
      summary: '卡洛發現耶穌誕生的小鎮「白冷郡（Bethlehem）」原意就是「麵包之家」！耶穌從誕生起，就預告了自己要成為我們的生命之糧。',
      unlockedByDefault: false
    }
  ];

  const CHAPTERS = [
    // ==================== 第 1 章 ====================
    {
      id: 0,
      numLabel: '第 1 章',
      title: '永遠親近耶穌',
      subtitle: '1991–1998・從倫敦受洗到 7 歲初領聖體',
      theme: 'milan',
      worldW: 1120,
      worldH: 720,
      spawn: { x: 240, y: 450 },
      bgStyle: 'milan_home',
      // 碰撞矩形（建築物與圍牆）
      walls: [
        { x: 0, y: 0, w: 1120, h: 90 },
        { x: 0, y: 690, w: 1120, h: 40 },
        { x: 0, y: 0, w: 30, h: 720 },
        { x: 1090, y: 0, w: 30, h: 720 },
        // 家園牆壁
        { x: 80, y: 110, w: 340, h: 110 },
        // 修院聖堂外牆（中間留大門入口 x:760~860）
        { x: 600, y: 90, w: 155, h: 120 },
        { x: 865, y: 90, w: 190, h: 120 },
        { x: 585, y: 90, w: 24, h: 400 },
        { x: 1040, y: 90, w: 24, h: 400 }
      ],
      decor: [
        { type: 'zone_home', x: 80, y: 110, w: 360, h: 290, label: '米蘭的家' },
        { type: 'zone_church', x: 605, y: 105, w: 435, h: 385, label: '羅密特修院小聖堂' },
        { type: 'garden_path', x: 240, y: 430, w: 580, h: 75 },
        { type: 'tree', x: 490, y: 170 },
        { type: 'tree', x: 510, y: 580 },
        { type: 'tree', x: 150, y: 585 },
        { type: 'flowers', x: 350, y: 550 },
        { type: 'flowers', x: 680, y: 565 }
      ],
      introLines: [
        { speaker: 'carlo', name: '卡洛', text: '嗨！歡迎來到我的故事！我是卡洛・阿庫蒂斯，一個愛穿 T 恤運動鞋、喜歡足球和電腦的義大利男孩。' },
        { speaker: 'carlo', name: '卡洛', text: '先逛逛我在米蘭的家吧！找找那隻倫敦買的「白色小羊」，也跟波蘭保母貝婭塔聊聊，最後一起走進右邊的小聖堂！' }
      ],
      getQuestText(flags) {
        if (!flags.c1_lamb) return '在左邊家園找找童年禮物「白色玩具小羊」';
        if (!flags.c1_beata) return '和花園裡的波蘭保母「貝婭塔」聊聊玫瑰經與洗禮';
        if (!flags.c1_altar) return '走進右邊的「小聖堂」，在耶穌聖體前進行 7 歲初領聖體！';
        return '和聖堂門外的媽媽「安東尼婭」分享喜悅，準備進入第 2 章！';
      },
      entities: [
        {
          id: 'lamb_toy',
          kind: 'prop',
          propType: 'lamb',
          label: '白色毛毛玩具小羊',
          x: 205, y: 295,
          isDone: (f) => !!f.c1_lamb,
          interact: (ctx) => [
            { speaker: 'carlo', name: '卡洛', text: '哈哈，這隻白色毛毛小羊是媽媽在倫敦哈羅德百貨買給我的！我 1991 年 5 月 3 日在倫敦出生，兩週後就在那裡受洗了。' },
            { speaker: 'carlo', name: '卡洛', text: '雖然我完全記不得豪華的小羊洗禮蛋糕，但長大後我明白：洗禮不是單純的取名儀式，而是「打開救恩之門的鑰匙」！（用一輩子都不足夠感謝耶穌賜下聖洗的大恩！）',
              choices: [
                {
                  text: '「受洗對我們每個人有什麼特別意義？」',
                  reply: '每個受洗者都領受了信、望、愛三德！就像獲得了改變世界的超能力，能分享天主的生命，讓生命綻放光彩！',
                  goodDeed: '領悟聖洗的恩賜：分享天主的生命',
                  points: 10,
                  flag: 'c1_lamb'
                },
                {
                  text: '「小羊也好可愛，就像耶穌是善良的牧羊人！」',
                  reply: '沒錯！天主從我們還是小嬰兒時就溫柔地牽著我們的手，帶領我們走上回家的路。',
                  goodDeed: '在童年禮物中感謝善牧耶穌',
                  points: 10,
                  flag: 'c1_lamb'
                }
              ]
            }
          ]
        },
        {
          id: 'beata',
          kind: 'npc',
          charId: 'beata',
          label: '波蘭保母 貝婭塔',
          x: 420, y: 360,
          isDone: (f) => !!f.c1_beata,
          interact: (ctx) => [
            { speaker: 'beata', name: '貝婭塔', text: '小卡洛，你又在問天主的事啦？還記得我們 5 歲時去龐貝聖母聖殿，你在聖母像前說的話嗎？' },
            { speaker: 'carlo', name: '卡洛', text: '當然記得！那天我向瑪利亞許願，要把自己完全獻給她。謝謝妳總是教我念玫瑰經，還回答我三歲起就問不完的信仰問題！' },
            { speaker: 'beata', name: '貝婭塔', text: '神父剛才還稱讚你呢，說你雖然才 7 歲，但對耶穌的愛已經非常成熟，特批你提前初領聖體！',
              onComplete: (api) => {
                api.setFlag('c1_beata', true);
                api.addGoodDeed('與貝婭塔一起誦念玫瑰經，親近聖母瑪利亞', 10);
              }
            }
          ]
        },
        {
          id: 'c1_shrine',
          kind: 'prop',
          propType: 'shrine',
          label: '花園聖母像',
          x: 475, y: 290,
          optional: true,
          interact: () => [
            { speaker: 'carlo', name: '卡洛', text: '小時候我喜歡在公園採最美麗的花朵獻給聖母。瑪利亞對天主說「我願意」，是我們跟隨耶穌最棒的榜樣！' }
          ]
        },
        {
          id: 'c1_altar',
          kind: 'prop',
          propType: 'monstrance',
          label: '聖堂祭台・7歲初領聖體',
          x: 820, y: 215,
          isDone: (f) => !!f.c1_altar,
          interact: (api) => {
            if (!api.flags.c1_lamb || !api.flags.c1_beata) {
              return [
                { speaker: 'priest', name: '神父', text: '卡洛，聖堂一直為你敞開！不過在初領聖體前，要不要先看看你的白色小羊，也跟貝婭塔打聲招呼呢？' }
              ];
            }
            return [
              { speaker: 'priest', name: '神父', text: '卡洛，今天是 1998 年 6 月 16 日。你準備好在聖體中迎接耶穌基督了嗎？' },
              { speaker: 'carlo', name: '卡洛', text: '準備好了！神父，我真的好渴望永遠與耶穌同在！' },
              { speaker: 'monstrance', name: '聖體中的耶穌', tag: '初領聖體時刻', text: '一片溫柔的金光照亮整個小聖堂。卡洛合起雙手，在心裡輕輕祈禱：「耶穌，請直接進來！把這裡當您的家！」',
                choices: [
                  {
                    text: '在日記寫下：「我的人生計劃就是要永遠親近耶穌！」',
                    reply: '從這一天起，我每天都要參與彌撒！我要讓耶穌成為我生命的導演，在聖體中領受祂，在生活中效法祂！',
                    goodDeed: '立下人生計劃：永遠親近耶穌',
                    points: 20,
                    flag: 'c1_altar',
                    triggerJesusMoment: {
                      id: 'jm_1',
                      title: '耶穌是生命的食糧',
                      verse: '「我就是生命的食糧；到我這裏來的，永不會饑餓；信從我的，總不會渴。」（若 6:35）',
                      reflection: '耶穌不只活在兩千年前的歷史書裡。卡洛發現，耶穌誕生的小鎮「白冷郡」意思就是「麵包之家」——祂透過聖體聖事真實來到我們中間，渴望成為我們每一天的力量與朋友。',
                      carloQuote: '「我的人生計劃就是要永遠親近耶穌。簡單說，就是希望耶穌能成為我生命的導演！」'
                    },
                    unlockMiracle: 'bethlehem'
                  }
                ]
              }
            ];
          }
        },
        {
          id: 'c1_mom',
          kind: 'npc',
          charId: 'mom',
          label: '母親 安東尼婭',
          x: 730, y: 545,
          isDone: (f) => !!f.c1_done,
          interact: (api) => {
            if (!api.flags.c1_altar) {
              return [
                { speaker: 'mom', name: '安東尼婭', text: '寶貝，老實說媽媽以前一生只去過三次聖堂……但看你這麼期待初領聖體，我也很好奇耶穌究竟有多特別。你先進聖堂吧！' }
              ];
            }
            return [
              { speaker: 'mom', name: '安東尼婭', text: '卡洛！我看見你從聖堂出來時，眼睛閃閃發光。以前我總被忙碌與時尚分心，像柏拉圖洞穴裡只看牆上陰影的人。' },
              { speaker: 'mom', name: '安東尼婭', text: '但看著你這麼真心愛耶穌，我也想轉身看見真正的光。明天起，媽媽陪你一起每天去參加彌撒，好嗎？' },
              { speaker: 'carlo', name: '卡洛', text: '太棒了媽媽！原來把耶穌介紹給身邊的人，就是我的使命啊！準備好看看我長大後的米蘭校園生活了嗎？',
                choices: [
                  {
                    text: '✨ 前往第 2 章：校園裡的小暖燈',
                    reply: '出發！走進米蘭校園，看看怎麼在日常生活中活出耶穌的愛！',
                    flag: 'c1_done',
                    nextChapter: 1
                  },
                  {
                    text: '先留在家園多逛一下',
                    reply: '好呀！想出發時隨時再跟我或媽媽說一聲，或點右上角的「章節」切換喔！'
                  }
                ]
              }
            ];
          }
        }
      ]
    },

    // ==================== 第 2 章 ====================
    {
      id: 1,
      numLabel: '第 2 章',
      title: '校園裡的小暖燈',
      subtitle: '米蘭求學歲月・在他人身上尋找基督',
      theme: 'school',
      worldW: 1120,
      worldH: 720,
      spawn: { x: 180, y: 420 },
      bgStyle: 'milan_school',
      walls: [
        { x: 0, y: 0, w: 1120, h: 120 },
        { x: 0, y: 690, w: 1120, h: 40 },
        { x: 0, y: 0, w: 30, h: 720 },
        { x: 1090, y: 0, w: 30, h: 720 }
      ],
      decor: [
        { type: 'school_building', x: 60, y: 20, w: 1000, h: 115, label: '米蘭校園・聖多默學院 ＆ 良十三世高中' },
        { type: 'courtyard_tile', x: 120, y: 180, w: 880, h: 450 },
        { type: 'tree', x: 160, y: 220 },
        { type: 'tree', x: 940, y: 220 },
        { type: 'tree', x: 160, y: 580 },
        { type: 'tree', x: 940, y: 580 },
        { type: 'bench', x: 540, y: 230 },
        { type: 'bench', x: 540, y: 560 }
      ],
      introLines: [
        { speaker: 'carlo', name: '卡洛', text: '歡迎來到我的米蘭校園！我喜歡跟大家開玩笑當開心果，不過校園裡偶爾也會有讓人難過的小風波。' },
        { speaker: 'carlo', name: '卡洛', text: '讓我們在中庭走走，看看哪幾位同學現在最需要一盞「小暖燈」的陪伴！' }
      ],
      getQuestText(flags) {
        const doneCount = (flags.c2_anita ? 1 : 0) + (flags.c2_leo ? 1 : 0) + (flags.c2_marco ? 1 : 0);
        if (doneCount < 3) return `在校園中庭關心 3 位需要幫助的同學（已完成 ${doneCount} / 3）`;
        return '所有同學都露出笑容了！點選校園布告欄回顧今日省察，前往第 3 章！';
      },
      entities: [
        {
          id: 'anita',
          kind: 'npc',
          charId: 'anita',
          label: '穿印度紗麗的同學 阿妮塔',
          x: 370, y: 290,
          isDone: (f) => !!f.c2_anita,
          interact: () => [
            { speaker: 'bully', name: '起鬨的同學', text: '哈哈，妳今天怎麼穿這塊彩色的印度布來學校啊？真奇怪！' },
            { speaker: 'anita', name: '阿妮塔', text: '（低頭攥緊衣角）這是我家鄉的傳統紗麗……' },
            { speaker: 'carlo', name: '卡洛', text: '嘿，這時候我該怎麼回應呢？',
              choices: [
                {
                  text: '挺身而出尊重地制止，並幽默讚美紗麗很漂亮！',
                  reply: '「喂！這件紗麗超有文化特色好不好，比我們單調的制服帥多了！大家都是天主獨一無二的寶貝，難道要靠貶低別人讓自己發光嗎？」起鬨的同學不好意思地摸摸頭道歉了！',
                  goodDeed: '替被嘲笑的阿妮塔挺身而出，做一盞小暖燈',
                  points: 15,
                  flag: 'c2_anita'
                },
                {
                  text: '先溫柔站到阿妮塔身邊，明確表達「沒有人應該被嘲笑」',
                  reply: '我堅定但尊重地說：「每個人都值得被尊重，我們不該說人壞話。與其做手電筒照人缺點，不如當盞小暖燈呀！」阿妮塔抬起頭，露出了安心的笑容。',
                  goodDeed: '堅定且溫柔地反對校園霸凌',
                  points: 15,
                  flag: 'c2_anita'
                }
              ]
            }
          ]
        },
        {
          id: 'bully_npc',
          kind: 'npc',
          charId: 'bully',
          label: '校園同學',
          x: 425, y: 290,
          optional: true,
          interact: (api) => [
            {
              speaker: 'bully',
              name: '同學',
              text: api.flags.c2_anita
                ? '卡洛，剛才你說得對，我以後不會亂取笑別人了。你真是個講義氣的開心果！'
                : '咦，卡洛，你找阿妮塔有事嗎？'
            }
          ]
        },
        {
          id: 'leo',
          kind: 'npc',
          charId: 'leo',
          label: '孤單坐在長椅上的好友 利奧',
          x: 615, y: 270,
          isDone: (f) => !!f.c2_leo,
          interact: () => [
            { speaker: 'leo', name: '利奧', text: '卡洛……我爸媽最近一直在鬧離婚，回家好冷清，我什麼都不想做……' },
            { speaker: 'carlo', name: '卡洛', text: '這讓我想起我很愛讀的《小王子》，狐狸說：「正是你為你的玫瑰所花的時間，才使你的玫瑰如此珍貴。」',
              choices: [
                {
                  text: '邀請利奧週末來家裡吃爆米花、看我自拍的搞笑短片！',
                  reply: '「利奧，這個週末來我家吧！我拍了一部超好笑的狗狗短片《博物館驚魂》，我媽會準備爆米花，把我們家當你第二個家！」利奧眼眶紅紅地說：「謝謝你願意花時間陪我！」',
                  goodDeed: '邀請父母離異的朋友利奧融入家庭溫暖',
                  points: 15,
                  flag: 'c2_leo'
                },
                {
                  text: '先靜靜坐在長椅上聽他說話，並約他放學一起去踢球',
                  reply: '「不管發生什麼，我都在你身邊。點亮他人的心，自己的世界也會更明亮！」利奧終於鬆了一口氣，笑著點了點頭。',
                  goodDeed: '用心傾聽並陪伴受傷的朋友',
                  points: 15,
                  flag: 'c2_leo'
                }
              ]
            }
          ]
        },
        {
          id: 'marco',
          kind: 'npc',
          charId: 'marco',
          label: '坐輪椅的同學 馬可',
          x: 785, y: 495,
          isDone: (f) => !!f.c2_marco,
          interact: () => [
            { speaker: 'marco', name: '馬可', text: '卡洛！大家都在趕著拼考試成績、跑操場，有時候我覺得自己跟不上「正常人」的步調……' },
            { speaker: 'carlo', name: '卡洛', text: '馬可，有些同學整天追逐成績和成功，但人生遠不止這些！',
              choices: [
                {
                  text: '「重要的不是所謂『正常』，而是在任何境遇活出真我！」',
                  reply: '我推著馬可一起到陽光最好的花園角落聊天。「在我看來，你在天主心中有著最特別的位置，陪伴本身就是最好的禮物！」',
                  goodDeed: '用心陪伴不同能力者馬可，看見他珍貴的靈魂',
                  points: 15,
                  flag: 'c2_marco'
                },
                {
                  text: '「《小王子》說：真正重要的東西，只有用心才能看清！」',
                  reply: '「馬可，我們一起去組隊玩智力問答吧！我最喜歡跟你聊天了！」馬可開心大笑起來。',
                  goodDeed: '以真誠友誼肯定朋友的獨特價值',
                  points: 15,
                  flag: 'c2_marco'
                }
              ]
            }
          ]
        },
        {
          id: 'c2_board',
          kind: 'prop',
          propType: 'notice',
          label: '校園福音反思布告欄',
          x: 540, y: 420,
          isDone: (f) => !!f.c2_done,
          interact: (api) => {
            if (!api.flags.c2_anita || !api.flags.c2_leo || !api.flags.c2_marco) {
              return [
                { speaker: 'carlo', name: '卡洛', text: '布告欄上寫著《瑪竇福音》：「眼睛就是身體的燈。」先去關心還沒聊到的同學，再回來一起總結今天的發現吧！' }
              ];
            }
            return [
              { speaker: 'carlo', name: '卡洛', text: '今天校園裡每一個微笑都好珍貴！眼睛是靈魂的窗戶，我每天都反省自己：今天有沒有用心尋找在他人身上的基督？',
                onComplete: (a) => {
                  a.showJesusMoment({
                    id: 'jm_2',
                    title: '在身邊每個人身上遇見耶穌',
                    verse: '「眼睛就是身體的燈。」（瑪 6:22）',
                    reflection: '認識耶穌不只是背誦經文，更是學會用耶穌的眼光看世界。當我們主動陪伴孤單的朋友、維護被嘲笑的人、尊重每一個獨特的生命，其實就是在與耶穌相遇。',
                    carloQuote: '「與其做手電筒照人缺點，不如當盞小暖燈呀！點亮他人的心，自己的世界也會更明亮。」'
                  }, () => {
                    a.setFlag('c2_done', true);
                    a.openDialogue([
                      {
                        speaker: 'carlo',
                        name: '卡洛',
                        text: '放學了！接下來一起去米蘭的傍晚街頭，再去我最愛的聖瑪格麗塔海邊吧！',
                        choices: [
                          { text: '🌊 前往第 3 章：街頭與海邊的禮物', reply: '出發去買冰淇淋、探望街頭朋友，還要去海邊找海豚！', nextChapter: 2 },
                          { text: '先留在校園多走一走', reply: '沒問題！隨時可以從右上角「章節」出發。' }
                        ]
                      }
                    ]);
                  });
                }
              }
            ];
          }
        }
      ]
    },

    // ==================== 第 3 章 ====================
    {
      id: 2,
      numLabel: '第 3 章',
      title: '街頭與海邊的禮物',
      subtitle: '神貧的精神 ＆ 守護天主創造的地球',
      theme: 'seaside',
      worldW: 1180,
      worldH: 740,
      spawn: { x: 180, y: 310 },
      bgStyle: 'street_seaside',
      walls: [
        { x: 0, y: 0, w: 1180, h: 90 },
        { x: 0, y: 710, w: 1180, h: 40 },
        { x: 0, y: 0, w: 30, h: 740 },
        { x: 1150, y: 0, w: 30, h: 740 },
        // 海水線（不能走進深海，木棧道可走）
        { x: 0, y: 575, w: 770, h: 165 },
        { x: 920, y: 575, w: 260, h: 165 }
      ],
      decor: [
        { type: 'street_top', x: 0, y: 0, w: 1180, h: 380, label: '米蘭街角小巷' },
        { type: 'beach_sand', x: 0, y: 380, w: 1180, h: 195, label: '聖瑪格麗塔海濱沙灘' },
        { type: 'ocean', x: 0, y: 575, w: 1180, h: 165 },
        { type: 'pier', x: 770, y: 540, w: 150, h: 120 },
        { type: 'tree', x: 110, y: 150 },
        { type: 'tree', x: 640, y: 150 }
      ],
      introLines: [
        { speaker: 'carlo', name: '卡洛', text: '我家境雖然很富裕，但我早早就明白：金錢就像碎紙，生命中最重要的是靈魂的高貴——也就是怎麼愛天主與近人！' },
        { speaker: 'carlo', name: '卡洛', text: '上面是米蘭街頭（有冰淇淋攤和街角朋友），下面是我最愛的海灘和爺爺的船。我們一起用行動活出愛吧！' }
      ],
      getQuestText(flags) {
        const trashCount = ['t1', 't2', 't3', 't4'].filter((k) => flags['c3_' + k]).length;
        if (!flags.c3_gelato) return '到左上角「冰淇淋小攤」處理找零的小插曲';
        if (!flags.c3_yusuf) return '去街角探望無家可歸的朋友「尤素福」，送上熱飲與關懷';
        if (trashCount < 4) return `在海灘用垃圾鉗撿起塑膠垃圾守護地球（已清理 ${trashCount} / 4）`;
        if (!flags.c3_dolphins) return '走上右下方木棧道找「外祖父」，一起出海向耶穌祈禱看海豚！';
        return '太感動了！點擊外祖父或右上角進入第 4 章！';
      },
      entities: [
        {
          id: 'gelato_vendor',
          kind: 'npc',
          charId: 'gelato',
          label: '冰淇淋店員',
          x: 260, y: 205,
          isDone: (f) => !!f.c3_gelato,
          interact: () => [
            { speaker: 'gelato', name: '冰淇淋店員', text: '天氣真熱啊！卡洛，這是你的冰淇淋和找零——哎呀，剛才忙昏頭了，好像不小心多找了你 20 分錢？' },
            { speaker: 'carlo', name: '卡洛', text: '天氣超熱，走回去好曬喔……朋友剛才建議我「20 分錢而已，明天再還就好」，但我該怎麼做？',
              choices: [
                {
                  text: '立刻跑回來還 20 分錢！「店家今天晚上要結帳呢！」',
                  reply: '店員感動地笑了：「你這孩子真體貼！如果帳目少 20 分，我今晚就得找半天呢，謝謝你！」誠實和體諒就藏在日常小事裡！',
                  goodDeed: '大熱天立刻跑回冰淇淋店歸還多找的 20 分錢',
                  points: 15,
                  flag: 'c3_gelato'
                },
                {
                  text: '不但立刻歸還，還主動微笑道謝並祝福他生意平安',
                  reply: '「天主愛樂捐與誠實的人！」善行不需要驚天動地，向店員微笑、體貼別人，就是愛近人。',
                  goodDeed: '以誠實與溫暖對待辛苦工作的店員',
                  points: 15,
                  flag: 'c3_gelato'
                }
              ]
            }
          ]
        },
        {
          id: 'gelato_cart_prop',
          kind: 'prop',
          propType: 'gelato_cart',
          label: '義大利冰淇淋攤',
          x: 335, y: 205,
          optional: true,
          interact: () => [
            { speaker: 'carlo', name: '卡洛', text: '我其實超愛冰淇淋和朱古力醬的！但我也學著節制飲食，把多餘的零用錢存起來幫助更需要的人。' }
          ]
        },
        {
          id: 'yusuf',
          kind: 'npc',
          charId: 'yusuf',
          label: '街角無家可歸的朋友 尤素福',
          x: 840, y: 225,
          isDone: (f) => !!f.c3_yusuf,
          interact: () => [
            { speaker: 'yusuf', name: '尤素福', text: '傍晚起風了……孩子，你是每天路過都會跟我打招呼的卡洛嗎？' },
            { speaker: 'carlo', name: '卡洛', text: '德蘭修女說得好：「許多人談論窮人，卻少有人與窮人交談，其實加爾各答就在你身邊。」我用自己的零用錢買了熱飲和睡袋！',
              choices: [
                {
                  text: '平等地坐下來和尤素福聊天，遞上熱飲與睡袋',
                  reply: '我從不希望幫助別人時帶有居高臨下的姿態。天主愛每一個人，沒有人被排除在外！尤素福捧著熱茶說：「卡洛，你讓我覺得自己真的被當成朋友看待！」',
                  goodDeed: '用零用錢送熱飲與睡袋，並平等結交街友尤素福',
                  points: 20,
                  flag: 'c3_yusuf'
                },
                {
                  text: '送上熱飲和毛毯，並問他今晚還有什麼需要幫忙',
                  reply: '在窮人身上認出耶穌的面容，是我最珍貴的功課。當我們愛他人身上的耶穌時，耶穌也以愛回報我們！',
                  goodDeed: '在窮人身上看見耶穌的面容',
                  points: 20,
                  flag: 'c3_yusuf'
                }
              ]
            }
          ]
        },
        // 4 個海邊塑膠垃圾
        ...[
          { key: 't1', x: 200, y: 465, msg: '撿起一個塑膠瓶！卡洛說：「地球不能變成旋轉的垃圾桶！」' },
          { key: 't2', x: 375, y: 505, msg: '夾起塑膠碎片！我痛恨看見天主美麗的大自然被廢物污染。' },
          { key: 't3', x: 545, y: 460, msg: '清理完塑膠袋！平常也要記得不浪費水，隨手關燈喔！' },
          { key: 't4', x: 690, y: 510, msg: '沙灘變乾淨了！只有為未來留下更美好的世界，才是真正善用科技與生活。' }
        ].map((t, idx) => ({
          id: 'trash_' + t.key,
          kind: 'prop',
          propType: 'trash',
          label: `海邊塑膠垃圾 (${idx + 1})`,
          x: t.x, y: t.y,
          hideWhenDone: true,
          isDone: (f) => !!f['c3_' + t.key],
          interact: (api) => [
            {
              speaker: 'carlo',
              name: '卡洛',
              text: t.msg,
              onComplete: (a) => {
                a.setFlag('c3_' + t.key, true);
                a.addGoodDeed('海邊淨灘：守護天主創造的地球家園', 5);
              }
            }
          ]
        })),
        {
          id: 'grandpa',
          kind: 'npc',
          charId: 'grandpa',
          label: '外祖父與海濱小船',
          x: 845, y: 560,
          isDone: (f) => !!f.c3_dolphins,
          interact: (api) => {
            const trashCount = ['t1', 't2', 't3', 't4'].filter((k) => api.flags['c3_' + k]).length;
            if (!api.flags.c3_gelato || !api.flags.c3_yusuf || trashCount < 4) {
              return [
                { speaker: 'grandpa', name: '外祖父', text: '卡洛，開船前要不要先把米蘭街頭的事情辦完，順便把沙灘上剩下的垃圾清乾淨呢？爺爺在碼頭等你！' }
              ];
            }
            if (api.flags.c3_dolphins) {
              return [
                {
                  speaker: 'grandpa',
                  name: '外祖父',
                  text: '剛才那群海豚真是奇蹟般的景象！準備好回米蘭看你的電腦計劃了嗎？',
                  choices: [
                    { text: '💻 前往第 4 章：通往天堂的高速公路', reply: '出發！看看我怎麼用電腦建立「聖體奇蹟」網站！', nextChapter: 3 },
                    { text: '再看一會兒海豚', reply: '好呀，大自然真是天主最美的禮物！' }
                  ]
                }
              ];
            }
            return [
              { speaker: 'grandpa', name: '外祖父', text: '沙灘好乾淨呀！上船吧卡洛，我們出海兜風去。聽說你前幾天偷偷向耶穌許了一個願？' },
              { speaker: 'carlo', name: '卡洛', text: '嘿嘿！海豚是象徵和平與和諧的動物，讓我覺得最接近耶穌基督。幾天前我祈求耶穌賜我一個小恩典，讓我回米蘭前能看見海豚……' },
              { speaker: 'grandpa', name: '外祖父', text: '天哪！卡洛你快看海面——一大群海豚正游到船邊躍出水面！爺爺出海這麼多年從沒見過這種景象！',
                onComplete: (a) => {
                  window.soundEngine.playSplash();
                  a.setFlag('c3_dolphins', true);
                  a.addGoodDeed('仰望受造界之美，感謝耶穌聆聽祈禱', 15);
                  a.showJesusMoment({
                    id: 'jm_3',
                    title: '愛窮人、也愛整個受造界的基督',
                    verse: '「神貧的人是有福的，因為天國是他們的。」（瑪 5:3）',
                    reflection: '耶穌降生成人，選擇了「窮人的靈魂」——不累積財富權勢，只為天主和他人而活。同時，整個地球都是天主永恆計劃的一部分，愛護窮人與守護大自然，都是在回應耶穌的愛。',
                    carloQuote: '「自從耶穌降生後，愛戰勝了公義，慈悲超越了懲罰。天主愛每一個人，沒有人被排除在外。」'
                  }, () => {
                    a.openDialogue([
                      {
                        speaker: 'carlo',
                        name: '卡洛',
                        text: '太震撼了！耶穌真的在日常生活中陪伴我們。接下來，我帶你回我的電腦書房，一起打造「聖體奇蹟」網站！',
                        choices: [
                          { text: '💻 前往第 4 章：通往天堂的高速公路', reply: '開機！讓科技成為傳遞福音的工具！', nextChapter: 3 },
                          { text: '再留在海邊欣賞一下海豚', reply: '好呀，想出發隨時再找爺爺或點右上角「章節」！' }
                        ]
                      }
                    ]);
                  });
                }
              }
            ];
          }
        },
        {
          id: 'grandpa_boat',
          kind: 'prop',
          propType: 'boat',
          label: '爺爺的摩托艇',
          x: 845, y: 645,
          optional: true,
          interact: () => [
            { speaker: 'carlo', name: '卡洛', text: '聖詠 8:4 說：「當我仰望你手指創造的穹蒼，和你在天上佈置的星辰月亮：世人算什麼，你竟對他懷念不忘？」' }
          ]
        },
        {
          id: 'dolphins_pod',
          kind: 'prop',
          propType: 'dolphin',
          label: '躍出海面的海豚群',
          x: 520, y: 650,
          showOnlyWhen: (f) => !!f.c3_dolphins,
          optional: true,
          interact: () => [
            { speaker: 'carlo', name: '卡洛', text: '耶穌真的垂允了我的祈禱，送給我這麼驚喜的海豚禮物！' }
          ]
        }
      ]
    },

    // ==================== 第 4 章 ====================
    {
      id: 3,
      numLabel: '第 4 章',
      title: '通往天堂的高速公路',
      subtitle: '聖體奇蹟網站・告解熱氣球・朝拜耶穌聖體',
      theme: 'church',
      worldW: 1140,
      worldH: 720,
      spawn: { x: 220, y: 420 },
      bgStyle: 'desk_and_church',
      walls: [
        { x: 0, y: 0, w: 1140, h: 90 },
        { x: 0, y: 690, w: 1140, h: 40 },
        { x: 0, y: 0, w: 30, h: 720 },
        { x: 1110, y: 0, w: 30, h: 720 },
        // 書房與聖堂隔牆（中間留走道 y:350~490）
        { x: 460, y: 90, w: 28, h: 255 },
        { x: 460, y: 495, w: 28, h: 205 }
      ],
      decor: [
        { type: 'study_room', x: 30, y: 90, w: 430, h: 600, label: '卡洛的電腦書房' },
        { type: 'grand_church', x: 488, y: 90, w: 622, h: 600, label: '家門口的耶路撒冷・堂區聖堂' },
        { type: 'carpet_aisle', x: 488, y: 370, w: 510, h: 90 }
      ],
      introLines: [
        { speaker: 'carlo', name: '卡洛', text: '嘿！這裡是我的書房，我有 PlayStation 和 GameCube，也超愛寫 C++ 和做網頁。但我提醒自己：絕不能被電玩奴役，要守護內在的自由！' },
        { speaker: 'carlo', name: '卡洛', text: '先到書桌幫我把「聖體奇蹟」網站建好，再走進右邊的聖堂體驗「告解熱氣球」，最後到發光的聖體前與耶穌相會！' }
      ],
      getQuestText(flags) {
        if (!flags.c4_website) return '到左邊書桌點擊「卡洛的電腦」，建立聖體奇蹟網站';
        if (!flags.c4_confession) return '走進右邊聖堂，到上方「告解亭」體驗卡洛的熱氣球卸重比喻';
        if (!flags.c4_adoration) return '走到聖堂最右側的「耶穌聖體光座」前靜默朝拜';
        return '你已發現通往天堂的高速公路！和聖堂的神父對話前往最終章！';
      },
      entities: [
        {
          id: 'c4_computer',
          kind: 'prop',
          propType: 'computer',
          label: '卡洛的電腦與遊戲機書桌',
          x: 245, y: 240,
          isDone: (f) => !!f.c4_website,
          interact: (api) => {
            if (api.flags.c4_website) {
              return [
                { speaker: 'carlo', name: '卡洛', text: '我們的聖體奇蹟網站已經上線啦！你隨時可以點右上角的「💻 奇蹟圖鑑」慢慢閱讀！' }
              ];
            }
            return [
              { speaker: 'carlo', name: '卡洛', text: '我八歲就有第一台 PlayStation，還超愛蜘蛛人和寶可夢！有次奶奶生日送我新遊戲機，我轉贈給嘉布遣修會跟貧困兒童分享。' },
              { speaker: 'carlo', name: '卡洛', text: '我發現電腦技能不該只用來娛樂，更應該幫助人認識耶穌！十一歲起我花兩年半調查了 17 國 150 多個聖體奇蹟——來幫我把網站資料整理上線吧！',
                onComplete: (a) => a.openWebsiteMinigame()
              }
            ];
          }
        },
        {
          id: 'c4_confessional',
          kind: 'prop',
          propType: 'confessional',
          label: '修和聖事・告解亭',
          x: 685, y: 215,
          isDone: (f) => !!f.c4_confession,
          interact: (api) => {
            if (api.flags.c4_confession) {
              return [
                { speaker: 'carlo', name: '卡洛', text: '每次領完修和聖事，靈魂就像卸下沙袋的熱氣球一樣輕盈！記住，神父是代表耶穌，透過他，耶穌以慈悲醫治我們的生命。' }
              ];
            }
            return [
              { speaker: 'carlo', name: '卡洛', text: '在親近聖體前，我很喜歡定期辦告解！很多人覺得告解很沉重，其實它是重新設定人生指南針的平安聖事。' },
              { speaker: 'carlo', name: '卡洛', text: '我常用「熱氣球」來比喻修和聖事——點進來一起體驗卸下心靈重物的感覺吧！',
                onComplete: (a) => a.openBalloonMinigame()
              }
            ];
          }
        },
        {
          id: 'c4_monstrance',
          kind: 'prop',
          propType: 'monstrance',
          label: '耶穌聖體光座（朝拜聖體）',
          x: 985, y: 410,
          isDone: (f) => !!f.c4_adoration,
          interact: (api) => {
            if (!api.flags.c4_website || !api.flags.c4_confession) {
              return [
                { speaker: 'carlo', name: '卡洛', text: '耶穌正在聖體裡靜靜等我們呢！要不要先完成書房的「聖體奇蹟網站」和「告解熱氣球」，再帶著預備好的心來朝拜聖體？' }
              ];
            }
            return [
              { speaker: 'carlo', name: '卡洛', text: '你知道嗎？演唱會前、足球賽前總是大排長龍，但在聖體前卻很少看見排隊的人潮。' },
              { speaker: 'carlo', name: '卡洛', text: '其實我們比兩千年前的門徒更幸運！他們想見耶穌得走好幾里路，而我們只需走進最近的聖堂，就能遇見「家門口的耶路撒冷」！' },
              { speaker: 'monstrance', name: '聖體中的耶穌', tag: '靜默朝拜時刻', text: '紅色聖體燈輕輕閃耀。耶穌升天前許諾：「我同你們天天在一起。」祂不強迫任何人，只靜靜等待我們自由地打開心扉。',
                choices: [
                  {
                    text: '在心中向耶穌訴說我的煩惱、喜樂與感謝',
                    reply: '曬太陽會讓人變黑，但當我們站在耶穌聖體面前，我們就會成為聖人！領受聖體越多，我們就越肖似耶穌。',
                    goodDeed: '在聖體前靜默朝拜，打開心扉親近耶穌',
                    points: 25,
                    flag: 'c4_adoration',
                    triggerJesusMoment: {
                      id: 'jm_4',
                      title: '耶穌真實臨在於聖體——「我同你們天天在一起」',
                      verse: '「我生活已不是我生活，而是基督在我內生活。」（迦 2:20）',
                      reflection: '用肉眼看，聖體似乎只是麵餅與葡萄酒；但用「信德的眼睛」，我們看見天主聖子將自己全部的愛傾注給我們。聖體是耶穌的心，是治療軟弱的良藥，更是我們與天主合一的泉源。',
                      carloQuote: '「聖體中的耶穌是我通往天堂的高速公路！每次進聖堂，都當作是『前往天堂』！」'
                    }
                  }
                ]
              }
            ];
          }
        },
        {
          id: 'c4_priest',
          kind: 'npc',
          charId: 'priest',
          label: '堂區神父',
          x: 685, y: 575,
          isDone: (f) => !!f.c4_done,
          interact: (api) => {
            if (!api.flags.c4_adoration) {
              return [
                { speaker: 'priest', name: '神父', text: '卡洛，謝謝你幫堂區教小孩要理，還設計了「兒童成聖工具包」（你可以打開右上角「📓 日記」查看喔）！快去完成網站與朝拜聖體吧。' }
              ];
            }
            return [
              { speaker: 'priest', name: '神父', text: '卡洛，你的聖體奇蹟網站已經幫助了全世界無數堂區的人重新愛上耶穌！現在，你最想念的城市是哪裡呢？' },
              { speaker: 'carlo', name: '卡洛', text: '是亞西西！我在那裡最幸福，能從聖堂的寂靜、大自然的綠坡和聖方濟各的榜樣中聽見天主的聲音。我們出發去最終章吧！',
                choices: [
                  { text: '🕊️ 前往第 5 章：亞西西與生命迷宮', reply: '走吧！前往亞西西，並走進沙特爾主教座堂的朝聖迷宮！', flag: 'c4_done', nextChapter: 4 },
                  { text: '再留在聖堂安靜一會兒', reply: '好呀，在聖體前停留多久都很美好。' }
                ]
              }
            ];
          }
        }
      ]
    },

    // ==================== 第 5 章 ====================
    {
      id: 4,
      numLabel: '第 5 章',
      title: '亞西西與生命迷宮',
      subtitle: '2006・死亡是通往永恆的跳板，每個人都是原版',
      theme: 'assisi',
      worldW: 1180,
      worldH: 740,
      spawn: { x: 150, y: 400 },
      bgStyle: 'assisi_labyrinth',
      walls: [
        { x: 0, y: 0, w: 1180, h: 85 },
        { x: 0, y: 710, w: 1180, h: 40 },
        { x: 0, y: 0, w: 30, h: 740 },
        { x: 1150, y: 0, w: 30, h: 740 },
        // 沙特爾簡化版可走迷宮矮牆（右側 x:570~1090, y:140~640，留有寬敞清晰走道）
        { x: 570, y: 140, w: 520, h: 24 },
        { x: 570, y: 616, w: 520, h: 24 },
        { x: 1066, y: 140, w: 24, h: 500 },
        { x: 570, y: 140, w: 24, h: 190 },
        { x: 570, y: 450, w: 24, h: 190 },
        // 內層迷宮隔牆（優雅一筆通往中心，不卡人！）
        { x: 675, y: 235, w: 305, h: 22 },
        { x: 675, y: 235, w: 22, h: 285 },
        { x: 675, y: 500, w: 220, h: 22 },
        { x: 958, y: 235, w: 22, h: 287 },
        { x: 770, y: 320, w: 115, h: 22 },
        { x: 770, y: 430, w: 115, h: 22 }
      ],
      decor: [
        { type: 'assisi_hill', x: 30, y: 85, w: 530, h: 625, label: '亞西西・蘇巴西奧山坡與寶尊堂' },
        { type: 'labyrinth_floor', x: 570, y: 140, w: 520, h: 500, label: '沙特爾主教座堂・生命朝聖迷宮' },
        { type: 'olive_tree', x: 120, y: 185 },
        { type: 'olive_tree', x: 430, y: 185 },
        { type: 'olive_tree', x: 130, y: 590 },
        { type: 'olive_tree', x: 430, y: 590 },
        { type: 'flowers', x: 280, y: 530 }
      ],
      introLines: [
        { speaker: 'carlo', name: '卡洛', text: '亞西西是我覺得最幸福的城市！左邊是放風箏的蘇巴西奧山綠坡，右邊則是讓我印象深刻的法國沙特爾主教座堂「生命迷宮」。' },
        { speaker: 'carlo', name: '卡洛', text: '先跟亞西西的方濟會修士聊聊，看看我最愛的風箏，再一起走進生命迷宮，抵達中心的永恆之光吧！' }
      ],
      getQuestText(flags) {
        if (!flags.c5_friar) return '在亞西西山坡與「方濟會修士」對話，聆聽簡樸與喜樂的秘密';
        if (!flags.c5_courage) return '點擊「蘇巴西奧山風箏」，了解 15 歲的卡洛如何勇敢面對病痛';
        if (!flags.c5_labyrinth) return '走進右邊的「沙特爾生命迷宮」，一路走向中央的金色十字架！';
        return '你已完成聖卡洛的旅程！隨時可再次觸碰迷宮中心重溫紀念卡。';
      },
      entities: [
        {
          id: 'c5_friar',
          kind: 'npc',
          charId: 'friar',
          label: '亞西西 方濟會修士',
          x: 285, y: 245,
          isDone: (f) => !!f.c5_friar,
          interact: () => [
            { speaker: 'friar', name: '方濟會修士', text: '平安美善！卡洛，你每次從繁忙的米蘭來到亞西西寶尊堂，總是特別快樂呢。' },
            { speaker: 'carlo', name: '卡洛', text: '是啊！我最愛聖方濟各的《受造物讚》，也敬佩他對聖體的熱愛。這裡提醒我實踐「減法」——減少自我，好給天主與愛人騰出更多空間！' },
            { speaker: 'friar', name: '方濟會修士', text: '所以你才請求父母，將來一定要把你安葬在亞西西。至今每天都有世界各地的朝聖者來這裡，因你的見證而心頭火熱！',
              onComplete: (a) => {
                a.setFlag('c5_friar', true);
                a.addGoodDeed('學習「不是我，而是天主」的減法靈修', 15);
              }
            }
          ]
        },
        {
          id: 'c5_kite',
          kind: 'prop',
          propType: 'kite',
          label: '蘇巴西奧山的風箏（15歲的勇氣）',
          x: 340, y: 485,
          markerOffsetY: 72,
          isDone: (f) => !!f.c5_courage,
          interact: () => [
            { speaker: 'carlo', name: '卡洛', text: '2006 年 10 月，我 15 歲時突然確診急性白血病。病情惡化得很快，住進加護病房時真的很痛苦。' },
            { speaker: 'carlo', name: '卡洛', text: '但我把這一切與十字架上的耶穌結合。我告訴父母：「我將我的痛苦獻給教宗和教會。」醫生問我痛不痛，我微笑說：「我很好，還有人比我痛苦得多！」' },
            { speaker: 'carlo', name: '卡洛', text: '半夜看見媽媽在床邊累得睡著了，我也請護士別叫醒她——「她也很累，醒來只會更擔心我。」',
              choices: [
                {
                  text: '「即使面對死亡，你為什麼還能這麼平安？」',
                  reply: '因為耶穌解答了死亡之謎！死亡不是終結，而是通往永恆的跳板，是我奔向主耶穌懷抱的相遇！我死而無憾，因為沒有浪費任何一分鐘在不討天主喜悅的事上。',
                  goodDeed: '領悟十字架的真愛與面對苦難的平安勇氣',
                  points: 20,
                  flag: 'c5_courage'
                }
              ]
            }
          ]
        },
        {
          id: 'c5_goal',
          kind: 'prop',
          propType: 'labyrinth_goal',
          label: '沙特爾生命迷宮中心・與耶穌相遇',
          x: 830, y: 385,
          markerOffsetY: 32,
          isDone: (f) => !!f.c5_labyrinth,
          interact: (api) => {
            if (!api.flags.c5_friar || !api.flags.c5_courage) {
              return [
                { speaker: 'carlo', name: '卡洛', text: '我們已經來到迷宮中心了！不過先回左邊亞西西山坡找找方濟會修士和風箏，聽完最後一段故事再點亮這道永恆之光吧！' }
              ];
            }
            return [
              { speaker: 'carlo', name: '卡洛', text: '我曾和爸媽參觀法國沙特爾主教座堂，地板上有座象徵朝聖天堂的巨大迷宮。當時我比媽媽預期早了好多抵達中心——或許那就是我早早奔向天鄉的小小徵兆吧！' },
              { speaker: 'carlo', name: '卡洛', text: '現在輪到你了！記住：沒有兩個指紋是完全相同的。天主希望你成為祂獨一無二的傑作——「每個人出生時都是原版，但許多人死時成了影印本！」' },
              { speaker: 'monstrance', name: '復活的基督耶穌', tag: '永恆的邀請', text: '柔和而明亮的陽光擁抱著整個迷宮。教宗在《生活的基督》中曾引用卡洛的見證對我們說：「基督活著，並要你活得精彩！」',
                onComplete: (a) => {
                  a.setFlag('c5_labyrinth', true);
                  a.addGoodDeed('走過生命迷宮，回應耶穌的愛活出「原版」人生', 30);
                  a.showJesusMoment({
                    id: 'jm_5',
                    title: '基督活著，並召叫你成為獨一無二的原版',
                    verse: '「一粒麥子如果不落在地裡死了，仍只是一粒；如果死了，才結出許多子粒來。」（若 12:24）',
                    reflection: '透過卡洛短短 15 年的生命，我們看見耶穌並不是遙不可及的雕像，而是愛我們到底、陪伴我們喜怒哀樂的活生生救主。成聖不是靠自己做到完美，而是敞開心讓耶穌的愛流進生命裡。',
                    carloQuote: '「憂鬱是向內看自己，而喜樂是向外看天主。永遠記住：你也能成為聖人！」'
                  }, () => {
                    a.openEndingModal();
                  });
                }
              }
            ];
          }
        }
      ]
    }
  ];

  window.GameData = {
    CHAPTERS,
    MIRACLE_CATALOG,
    TOOLKIT_ITEMS
  };
})();
