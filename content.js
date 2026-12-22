/*
  Rachel 作品集：所有文字和作品資料都在這個檔案。
  改完存檔，重新整理網頁就會更新。

  怎樣改：
  - 每段文字有兩個版本：zh 是中文，en 是英文。只改引號 "" 裡面的字。
  - make 是做法標籤，只可以填四個字其中一個：
      "human" = 人手剪接（粉）   "ai" = AI 製作（藍）   "both" = 人手 + AI（兩色重疊）   "todo" = 未定
  - 有【待補】的地方，等你補資料後改掉。
  - 想換影片次序，把整個 { ... } 搬到前面或後面。第一條會放在正中間。
  - 不要刪走逗號、引號和括號。
*/
window.SITE = {
  name: "Rachel Jin",
  navName: "Rachel",

  // 版面左下角的 (01) (02)。不想要就把 true 改成 false
  numbers: true,

  nav: {
    work: { zh: "作品", en: "Work" },
    about: { zh: "關於", en: "About" },
    contact: { zh: "聯絡", en: "Contact" }
  },

  makes: {
    human: { zh: "人手剪接", en: "Edited by hand" },
    ai: { zh: "AI 製作", en: "Made with AI" },
    both: { zh: "人手 + AI", en: "By hand + AI" },
    todo: { zh: "【待補：做法】", en: "[To add: how it was made]" }
  },

  hero: {
    // 主標：每一項是一行
    title: {
      zh: ["Hi，我是 Rachel。", "專注 AI 自動化剪輯與影像生成。"],
      en: ["Hi, I'm Rachel.", "I focus on automated AI editing and image generation."]
    },
    // 副標
    sub: {
      zh: "兼顧質與速——30 秒商業廣告，人手剪輯 40 分鐘出片。",
      en: "Quality and speed: a 30-second commercial, cut by hand in 40 minutes."
    },
    now: {
      zh: "現職 Tinson Design 社交媒體營銷，個人帳號亦有多條影片播放量破百萬。",
      en: "Now in social media marketing at Tinson Design. Several videos on my own account have passed a million views."
    },
    seeWork: { zh: "看作品", en: "See my work" },
    cv: { zh: "下載 CV", en: "Download CV" }
  },

  cvFile: "files/Rachel-Jin-CV.pdf",
  email: "rvcheljin@gmail.com",
  xiaohongshu: "https://www.rednote.com/user/profile/56590e4de00dd813590be413",

  // 首頁資料夾。image 是正方形封面，go 是按下後跳到哪個版面（對應下面 panels 的 id）
  folder: {
    count: { zh: "6 個分類", en: "6 categories" },
    open: { zh: "打開資料夾", en: "Open the folder" },
    close: { zh: "收起資料夾", en: "Close the folder" },
    cards: [
      { title: { zh: "Tinson Design", en: "Tinson Design" }, sub: { zh: "室內設計", en: "Interior design" }, image: "images/cover-tinson.webp", go: "tinson" },
      { title: { zh: "S Design", en: "S Design" }, sub: { zh: "高端室內設計", en: "Luxury interiors" }, image: "images/cover-s-design.webp", go: "s-design" },
      { title: { zh: "AI 影片製作", en: "AI films" }, image: "images/cover-ai-film.webp", go: "ai-film" },
      { title: { zh: "IG 貼文", en: "IG posts" }, image: "images/cover-expo.webp", go: "ig" },
      { title: { zh: "工展會 x 馬百良", en: "Expo x Ma Pak Leung" }, image: "images/cover-mapakleung.webp", go: "mapakleung" },
      { title: { zh: "小紅書", en: "Xiaohongshu" }, image: "images/cover-xiaohongshu.webp", go: "xiaohongshu" }
    ]
  },

  profile: {
    kind: { zh: "個人簡介", en: "About me" },
    title: "Profile.",
    tags: { zh: "#個人簡介", en: "#About" },
    photo: "images/rachel.webp",
    lists: [
      {
        label: { zh: "學歷", en: "Education" },
        rows: [
          { zh: "香港理工大學　精神健康碩士", en: "The Hong Kong Polytechnic University, Master of Arts in Mental Health", when: "2025.09 – 2026.12" },
          { zh: "馬來西亞 UCSI University　心理學學士", en: "UCSI University, Malaysia, BA (Hons) Psychology", when: "2022.01 – 2024.12" }
        ]
      },
      {
        label: { zh: "經歷", en: "Experience" },
        rows: [
          { zh: "Tinson Design　社交媒體營銷專員", en: "Tinson Design, Social Media Marketing Specialist", when: { zh: "2026.03 至今", en: "2026.03 – now" } },
          { zh: "小紅書 Rachel日記　內容創作者", en: "Rachel日記 on Xiaohongshu, Content Creator", when: { zh: "2024.12 至今", en: "2024.12 – now" } }
        ]
      }
    ],
    toolsLabel: { zh: "工具", en: "Tools" },
    tools: [
      { use: { zh: "剪接", en: "Editing" }, names: ["CapCut", "DaVinci Resolve"] },
      { use: { zh: "AI 影片", en: "AI video" }, names: ["Seedance", "Higgsfield"] },
      { use: { zh: "AI 圖片", en: "AI images" }, names: ["ChatGPT", "Claude Code"] },
      { use: { zh: "腳本", en: "Scripts" }, names: ["Claude", "Gemini"] },
      { use: { zh: "AI 剪輯", en: "AI editing" }, names: ["Codex", "Claude Code", "Antigravity"] }
    ],
    pills: ["Digital Marketing", "Content Creator", "Video Editor"],
    lead: { zh: "我是 Rachel，從構思腳本、拍攝到剪接，都可以獨立完成。", en: "I'm Rachel. From script ideas and filming to the final cut, I can do it all on my own." },
    text: [
      {
        zh: "目前在香港一家室內設計公司做數字營銷，同時運營三個品牌帳號。由腳本、畫面拍攝/生成到剪接，都會用市面上最先進的 AI 工具提升效率。",
        en: "I do digital marketing at an interior design company in Hong Kong, where I run three brand accounts. From scripts to filming, generated visuals and editing, I use the most advanced AI tools on the market to work faster."
      },
      {
        zh: "工作以外，我經營小紅書帳號「Rachel日記」，分享香港生活與旅行攻略，累積 15.4 萬獲讚與收藏。與多個品牌建立商務合作推廣。",
        en: "Outside work I run Rachel日記 on Xiaohongshu, sharing Hong Kong life and travel guides. It has 154K likes and saves, and I have promoted several brands through commercial partnerships."
      }
    ]
  },

  // 每一項是一個版面，由上至下排列
  panels: [
    {
      id: "tinson",
      kind: { zh: "室內設計", en: "Interior design" },
      title: "Tinson Design.",
      tags: { zh: "#Reels #廣告", en: "#Reels #Ads" },
      points: [
        { label: { zh: "目標", en: "Goal" }, text: { zh: "為擁有 1.5 萬粉絲的品牌帳號製作內容，介紹訂造傢俬和收納設計。", en: "Make content for a brand account with 15K followers, on custom furniture and storage." } },
        { label: { zh: "我負責什麼", en: "My role" }, text: { zh: "腳本、拍攝和剪接。每條片的分工寫在影片下面。", en: "Script, filming and editing. My part in each film is listed under it." } },
        { label: { zh: "怎樣做", en: "Approach" }, text: { zh: "一條片只講一個賣點，例如一間 55 呎書房或一張 C 字櫃，開頭就說出來。", en: "One selling point per film, such as a 55 sq ft study or a C-shaped cabinet, stated at the start." } },
        { label: { zh: "結果", en: "Outcome" }, text: { zh: "帳號瀏覽量保持穩定，客戶查詢增多。", en: "Steady views on the account and more client enquiries." } }
      ],
      films: [
        { id: "ts-threebeds", make: "human", length: "1:05", title: { zh: "一房三張床：11.6 萬次播放", en: "Three beds, one room: 116K plays" }, role: { zh: "腳本、拍攝、剪接", en: "Script, filming, editing" } },
        { id: "ts-shop", make: "human", length: "0:57", title: { zh: "新樓傢俬套餐探店", en: "Showroom visit ad" }, role: { zh: "腳本、拍攝、剪接", en: "Script, filming, editing" } },
        { id: "ts-30k", make: "both", length: "0:29", title: { zh: "三萬幾全屋訂造", en: "Custom home for HK$30K+" }, role: { zh: "腳本、拍攝，用 AI 剪接", en: "Script, filming, edited with AI" } },
        { id: "ts-study", make: "both", length: "0:47", title: { zh: "55 呎書房", en: "A 55 sq ft study" }, role: { zh: "腳本、拍攝、剪接，部分鏡頭由 AI 生成", en: "Script, filming, editing. Some shots are AI-generated" } },
        { id: "ts-oldflat", make: "both", length: "0:40", title: { zh: "舊樓翻新", en: "Old flat makeover" }, role: { zh: "拍攝素材、修改腳本，由 AI 起稿和剪接", en: "Filming, script edits. AI drafted the script and edited" } },
        { id: "ts-expo", make: "human", length: "0:34", title: { zh: "家居展預熱片", en: "Home expo teaser" }, role: { zh: "腳本、拍攝、剪接", en: "Script, filming, editing" } },
        { id: "ts-oneshot", make: "human", length: "0:38", title: { zh: "一鏡到底看全屋", en: "One-take home tour" }, role: { zh: "拍攝、剪接", en: "Filming, editing" } },
        { id: "ts-ccab", make: "human", length: "0:32", title: { zh: "C 字櫃收納", en: "C-shaped storage" }, role: { zh: "腳本、剪接", en: "Script, editing" } }
      ]
    },
    {
      id: "youtube",
      kind: { zh: "Tinson Design 長片", en: "Long-form for Tinson Design" },
      title: "YouTube.",
      tags: { zh: "#單位直擊 #業主訪問", en: "#Home tours #Interviews" },
      wide: true,
      films: [
        { id: "yt-sierra", make: "human", length: "0:36", title: { zh: "Sierra Sea 業主訪問", en: "Sierra Sea homeowner interview" }, role: { zh: "腳本、拍攝、剪接。這裡是 36 秒精華，全片 9 分 45 秒。", en: "Script, filming, editing. This is a 36-second cut of a 9:45 film." }, link: "https://youtu.be/YcNvzZlD1DI" },
        { id: "yt-threebeds", make: "both", length: "0:44", title: { zh: "一間細房三張床", en: "Three beds in one small room" }, role: { zh: "腳本、拍攝，用 AI 剪接。這裡是 44 秒精華，全片 5 分 12 秒。", en: "Script, filming, edited with AI. This is a 44-second cut of a 5:12 film." }, link: "", linkNote: { zh: "完整版尚未在 YouTube 發佈。", en: "The full film is not on YouTube yet." } }
      ]
    },
    {
      id: "s-design",
      kind: { zh: "高端室內設計", en: "Luxury interiors" },
      title: "S Design.",
      tags: { zh: "#高端品牌廣告", en: "#Premium brand ads" },
      // 四點加起來 150 字以內
      points: [
        { label: { zh: "目標", en: "Goal" }, text: { zh: "介紹 S Design 的全屋訂製服務，請客人預約參觀 showroom。", en: "Introduce S Design's whole-home custom furniture and bring clients to book a showroom visit." } },
        { label: { zh: "我負責什麼", en: "My role" }, text: { zh: "兩條廣告的腳本、拍攝和剪接；項目片的 AI prompt 和剪接；收納案例的拍攝和改稿。", en: "Script, filming and editing for the two ads. AI prompts and editing for the project film. Filming and script edits for the storage film." } },
        { label: { zh: "怎樣做", en: "Approach" }, text: { zh: "廣告先拍櫃門、皮料和手工，再交代設計、度尺和安裝。", en: "The ads open on doors, leather and joinery, then show design, measuring and installation." } },
        { label: { zh: "結果", en: "Outcome" }, text: { zh: "交付四條直向影片，長 23 至 51 秒。", en: "Delivered four vertical films, 23 to 51 seconds long." } }
      ],
      films: [
        { id: "sd-craft", make: "human", length: "0:51", title: { zh: "全屋訂製工藝廣告", en: "Craftsmanship ad" }, role: { zh: "腳本、拍攝、剪接", en: "Script, filming, editing" } },
        { id: "sd-showroom", make: "both", length: "0:45", title: { zh: "Showroom 廣告", en: "Showroom ad" }, role: { zh: "腳本、拍攝、剪接，部分片段由 AI 生成", en: "Script, filming, editing. Some shots are AI-generated" } },
        { id: "sd-tworoom", make: "both", length: "0:39", title: { zh: "兩房收納案例", en: "Two-bedroom storage" }, role: { zh: "拍攝素材、修改腳本，由 AI 起稿和剪接", en: "Filming, script edits. AI drafted the script and edited" }, note: { zh: "室內畫面是效果圖，並非完工實景。", en: "Interiors are renderings, not a finished home." } },
        { id: "sd-grosvenor", make: "both", length: "0:23", title: { zh: "Grosvenor Place 項目片", en: "Grosvenor Place film" }, role: { zh: "AI prompt、剪接", en: "AI prompts, editing" }, note: { zh: "室內效果圖由 AI 生成，並非完工實景。", en: "Interiors are AI-generated, not a finished home." } }
      ]
    },
    {
      id: "ai-film",
      kind: { zh: "AI 影片製作", en: "AI film making" },
      title: "AI Film.",
      tags: { zh: "#由腳本到成片", en: "#Script to final cut" },
      points: [
        { label: { zh: "目標", en: "Goal" }, text: { zh: "不用約演員和場地，也可以拍出裝修短劇和講解片。", en: "Make renovation dramas and explainers without booking actors or locations." } },
        { label: { zh: "我負責什麼", en: "My role" }, text: { zh: "廠房短劇的腳本和剪接、取消訂單的靈感、講解片的改稿。畫面由 AI 生成。", en: "Script and editing for the factory drama, the idea for the cancelled order, script edits for the explainer. AI generated the shots." } },
        { label: { zh: "怎樣做", en: "Approach" }, text: { zh: "短劇用衝突開場，再帶出服務；講解片用改造前後對照。", en: "The dramas open on a conflict, then introduce the service. The explainer compares before and after." } },
        { label: { zh: "使用工具", en: "Tools" }, text: { zh: "Seedance、MiniMax Audio、CapCut 等。", en: "Seedance, MiniMax Audio, CapCut and others." } }
      ],
      process: [
        { step: { zh: "腳本", en: "Script" }, tool: "Claude", text: { zh: "講解片由 AI 起稿，我只改少量字句。廠房短劇由我自己寫。", en: "AI drafted the explainer and I made small edits. I wrote the factory drama myself." } },
        { step: { zh: "效果圖", en: "Renderings" }, tool: "ChatGPT", text: { zh: "生成改造後的室內效果圖，和改造前的實景並排對照。", en: "Generates the “after” interiors, shown against photos of the real room before." } },
        { step: { zh: "數字人和畫面生成", en: "Avatar and shots" }, tool: "Seedance, Higgsfield", text: { zh: "生成人物、廠房和單位場景。同一角色在兩條短劇都出現。", en: "Generates people, the factory and the flats. The same characters appear in both dramas." } },
        { step: { zh: "剪接", en: "Editing" }, tool: "CapCut, Codex, Claude Code, Antigravity", text: { zh: "講解片用 AI 剪接。廠房短劇由我自己剪。", en: "AI edited the explainer. I cut the factory drama myself." } }
      ],
      note: { zh: "室內效果圖由 AI 生成，並非完工實景。", en: "Interior renderings are AI-generated, not photos of finished homes." },
      films: [
        { id: "ai-factory", make: "both", length: "0:34", title: { zh: "短劇：廠房預先試裝", en: "Drama: the factory test-fit" }, role: { zh: "腳本、剪接，畫面由 AI 生成", en: "Script, editing. Shots generated by AI" } },
        { id: "ai-avatar", make: "ai", length: "0:45", title: { zh: "數字人講解兩房改造", en: "Avatar explains a makeover" }, role: { zh: "修改腳本，其餘由 AI 完成。45 秒精華。", en: "Script edits, the rest by AI. A 45-second cut." } },
        { id: "ai-cancel", make: "ai", length: "0:34", title: { zh: "短劇：裝修好取消訂單", en: "Drama: the cancelled order" }, role: { zh: "提供靈感", en: "The idea" } }
      ]
    },
    {
      id: "ig",
      kind: { zh: "IG 貼文", en: "Instagram posts" },
      title: "IG Posts.",
      tags: { zh: "#家居博覽 #平面設計", en: "#Home expo #Graphic design" },
      ratio: 0.8,
      points: [
        { label: { zh: "目標", en: "Goal" }, text: { zh: "為 Tinson Design 參加香港家居博覽做預熱，並介紹訂造傢俬的用料。", en: "Build interest before Tinson Design's booth at a Hong Kong home expo, and explain its materials." } },
        { label: { zh: "我負責什麼", en: "My role" }, text: { zh: "拍攝素材，把排版和配色的想法寫成 prompt，由 Claude Code 製作圖片。", en: "I shot the material and turned my layout and colour ideas into prompts. Claude Code made the images." } },
        { label: { zh: "怎樣做", en: "Approach" }, text: { zh: "封面交代展期和攤位，內頁分開講訂造傢俬、全屋裝修和簽約禮遇。", en: "The cover gives dates and booth. Each inside page covers one offer: furniture, renovation, gifts." } },
        { label: { zh: "結果", en: "Outcome" }, text: { zh: "半小時輕鬆完成人工製作需要三天的高質量貼文。", en: "High-quality posts in half an hour. Made by hand, they would take three days." } }
      ],
      images: [
        { image: "images/ig-expo-1.webp", w: 1080, h: 1350, title: { zh: "家居博覽：封面", en: "Home expo: cover" } },
        { image: "images/ig-expo-2.webp", w: 1080, h: 1350, title: { zh: "家居博覽：訂造傢俬", en: "Home expo: custom furniture" } },
        { image: "images/ig-expo-3.webp", w: 1080, h: 1350, title: { zh: "家居博覽：全屋裝修", en: "Home expo: full renovation" } },
        { image: "images/ig-expo-4.webp", w: 1080, h: 1350, title: { zh: "家居博覽：簽約禮遇", en: "Home expo: sign-up gifts" } },
        { image: "images/ig-material-1.webp", w: 1080, h: 1080, title: { zh: "材質篇：封面", en: "Materials: cover" } },
        { image: "images/ig-material-2.webp", w: 1080, h: 1080, title: { zh: "材質篇：設計美學", en: "Materials: design" } },
        { image: "images/ig-material-3.webp", w: 1080, h: 1080, title: { zh: "材質篇：材料選配", en: "Materials: choosing finishes" } }
      ]
    },
    {
      id: "mapakleung",
      kind: { zh: "第 60 屆香港工展會", en: "The 60th HK Brands & Products Expo" },
      title: "工展會 x 馬百良",
      titleEn: "Ma Pak Leung.",
      tags: { zh: "#品牌合作 #小紅書", en: "#Brand collaboration" },
      ratio: 0.75,
      points: [
        { label: { zh: "目標", en: "Goal" }, text: { zh: "為馬百良在工展會的攤位，寫一篇讀者會收藏的小紅書攻略。", en: "Write a Xiaohongshu guide worth saving, for Ma Pak Leung's booth at the expo." } },
        { label: { zh: "我負責什麼", en: "My role" }, text: { zh: "拍攝素材，把排版和配色的想法寫成 prompt，由 Claude Code 製作圖片。", en: "I shot the material and turned my layout and colour ideas into prompts. Claude Code made the images." } },
        { label: { zh: "怎樣做", en: "Approach" }, text: { zh: "先教買票、玩樂和小食，第五張才帶到馬百良，再逐件介紹產品。", en: "Tickets, activities and snacks come first. The brand appears on image five, then each product." } },
        { label: { zh: "結果", en: "Outcome" }, text: { zh: "交付 13 張圖，已在 Rachel日記 發佈。", en: "Delivered 13 images, published on Rachel日記." } }
      ],
      note: { zh: "這是與馬百良的品牌合作內容。左右滑動看 13 張圖。", en: "This is a brand collaboration with Ma Pak Leung. Swipe to see all 13 images." },
      images: [
        { image: "images/mpl-01.webp", w: 1080, h: 1440, title: { zh: "封面", en: "Cover" } },
        { image: "images/mpl-02.webp", w: 1080, h: 1440, title: { zh: "門票怎樣買", en: "Buying tickets" } },
        { image: "images/mpl-03.webp", w: 1080, h: 1440, title: { zh: "現場玩什麼", en: "What to do" } },
        { image: "images/mpl-04.webp", w: 1080, h: 1440, title: { zh: "邊逛邊吃", en: "What to eat" } },
        { image: "images/mpl-05.webp", w: 1080, h: 1440, title: { zh: "帶到馬百良攤位", en: "Arriving at the booth" } },
        { image: "images/mpl-06.webp", w: 1080, h: 1440, title: { zh: "產品：安宮丸", en: "Product: On Kung Pill" } },
        { image: "images/mpl-07.webp", w: 1080, h: 1440, title: { zh: "產品：熬雞精", en: "Product: chicken essence" } },
        { image: "images/mpl-08.webp", w: 1080, h: 1440, title: { zh: "產品：秋梨潤喉蜜", en: "Product: pear loquat syrup" } },
        { image: "images/mpl-09.webp", w: 1080, h: 1440, title: { zh: "產品：六寶靈芝", en: "Product: Six Treasures Lingzhi" } },
        { image: "images/mpl-10.webp", w: 1080, h: 1440, title: { zh: "產品：經典紅盒", en: "Product: the classic red box" } },
        { image: "images/mpl-11.webp", w: 1080, h: 1440, title: { zh: "產品：糖果", en: "Product: sweets" } },
        { image: "images/mpl-12.webp", w: 1080, h: 1440, title: { zh: "價錢表", en: "Price sheet" } },
        { image: "images/mpl-13.webp", w: 1080, h: 1440, title: { zh: "攤位資料", en: "Booth details" } }
      ]
    },
    {
      id: "xiaohongshu",
      kind: { zh: "小紅書個人帳號", en: "My Xiaohongshu account" },
      title: "Rachel日記",
      tags: { zh: "#15.4 萬獲讚與收藏", en: "#154K likes and saves" },
      points: [
        { label: { zh: "目標", en: "Goal" }, text: { zh: "用自己的行程，寫不用花大錢的旅行攻略和香港生活。", en: "Turn my own trips into budget travel guides and Hong Kong life posts." } },
        { label: { zh: "我負責什麼", en: "My role" }, text: { zh: "由選題、拍攝到發佈，獨立經營。", en: "I run it alone, from topics and filming to publishing." } },
        { label: { zh: "怎樣做", en: "Approach" }, text: { zh: "標題先寫日數和預算，例如「6 天 5 夜，人均 6000」。", en: "Titles lead with days and budget, such as “6 days, 5 nights, ¥6,000 each”." } },
        { label: { zh: "結果", en: "Outcome" }, text: { zh: "3,617 粉絲，15.4 萬獲讚與收藏，接過 Unichi TeddiLab 和 3M 的合作。", en: "3,617 followers, 154K likes and saves, and paid work with Unichi TeddiLab and 3M." } }
      ],
      // 抖音只放數據
      numbers: {
        title: { zh: "抖音同名帳號", en: "Same name on Douyin" },
        stats: [
          { n: { zh: "61.8 萬", en: "618K" }, label: { zh: "獲讚", en: "likes" } },
          { n: { zh: "625.9 萬", en: "6.26M" }, label: { zh: "單條影片最高播放", en: "plays on my top video" } }
        ]
      },
      films: [
        // image 是封面截圖，按播放就會播 media/xhs-newyork.mp4
        { id: "xhs-newyork", make: "human", image: "images/xhs-newyork.webp", w: 636, h: 1131, length: "3:36", title: { zh: "紐約 20 美元民宿", en: "The US$20 New York stay" }, role: { zh: "4.9 萬讚的主打筆記", en: "My top post, with 49K likes" } },
        { id: "xhs-bali", make: "both", length: "0:47", title: { zh: "帶媽媽去峇里島 6 天", en: "Six days in Bali with Mum" }, role: { zh: "拍攝素材、修改腳本，由 AI 起稿和剪接", en: "Filming, script edits. AI drafted the script and edited" } },
        { id: "xhs-museum", make: "both", length: "0:30", title: { zh: "惡心食物博物館探店", en: "Disgusting Food Museum" }, role: { zh: "用 AI 剪接。30 秒精華。", en: "Edited with AI. A 30-second cut." } },
        { id: "xhs-balifood", make: "both", length: "0:40", title: { zh: "帶媽媽吃遍峇里島", en: "Eating around Bali with Mum" }, role: { zh: "拍攝素材、修改腳本，由 AI 起稿和剪接", en: "Filming, script edits. AI drafted the script and edited" } }
      ]
    }
  ],

  contact: {
    kind: { zh: "聯絡", en: "Get in touch" },
    title: "Contact.",
    word: { zh: "開拍", en: "action" },
    lead: { zh: "品牌短片、實拍剪輯或 AI 影像合作，歡迎直接聯絡。", en: "For brand films, filming and editing, or AI visuals, please get in touch." },
    xhs: { zh: "小紅書 Rachel日記", en: "Rachel日記 on Xiaohongshu" },
    top: { zh: "返回頁頂", en: "Back to top" }
  },

  // 網頁上的按鈕和提示
  ui: {
    play: { zh: "播放", en: "Play" },
    enlarge: { zh: "放大", en: "Enlarge" },
    show: { zh: "看", en: "Show" },
    prev: { zh: "上一個", en: "Previous" },
    next: { zh: "下一個", en: "Next" },
    close: { zh: "關閉", en: "Close" },
    full: { zh: "看 YouTube 完整版", en: "Watch the full film on YouTube" },
    process: { zh: "製作流程", en: "How it is made" },
    videoError: { zh: "影片載入不到。直接打開影片檔案", en: "The video did not load. Open the file directly" },
    skip: { zh: "跳到主要內容", en: "Skip to content" }
  }
};
