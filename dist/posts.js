window.posts = (() => {
const novemberPosted = new Set(["in-01","in-extra","pagi-01","pagi-02","pagi-ruby","pagi-05","pagi-07","pagi-extra","kolink-01","kolink-03","kolink-04","kolink-05","kolink-06"]);
const november = [
["in-01","in","入屋可以幫你處理啲咩？","輪播","done",null,"https://www.instagram.com/p/DgKlFGuGDrt/"],
["in-03","in","吸塵機買返屋企，收納位預咗未？","輪播","planned"],
["in-05","in","一件家居好物，圖解使用重點","輪播","planned"],
["in-06","in","新屋入伙，邊啲先買、邊啲可以等？","輪播","planned"],
["in-07","in","約師傅前，先準備呢 4 樣資料","輪播","planned"],
["in-08","in","由準備到完工：圖解師傅服務流程","輪播","planned"],
["in-extra","in","夢想之家","輪播","done",null,"https://www.instagram.com/p/DgKmJEvEw19/"],
["pagi-01","pagi","November, Two Birthstones","Reel","done",4,"https://www.instagram.com/reel/Df3mTFPB5Eg/"],
["pagi-02","pagi","Topaz Fun Facts","5-slide carousel","done",8,"https://www.instagram.com/p/DftMPQJE5K9/"],
["pagi-ruby","pagi","Ruby or Red Spinel?","5-slide carousel","done",12,"https://www.instagram.com/p/Df9qBEPk4CH/"],
["pagi-04","pagi","Red Stones x Russian Cultural Festival - ART Session","Single image","planned",16],
["pagi-05","pagi","A Closer Look: Art Meets Gemmology","5-slide carousel","done",20,"https://www.instagram.com/p/DgIC7Duk7QB/"],
["pagi-06","pagi","Exploring Red Stones with PAGI","15–30s Reel","planned",24],
["pagi-07","pagi","Before You Submit a Gemstone","5-slide carousel","done",28,"https://www.instagram.com/p/DgJiKUDE5mM/"],
["pagi-extra","pagi","PAGI in Shanghai","Carousel","done",null,"https://www.instagram.com/p/DfuFaBpkwfW/"],
["kolink-01","kolink","Creator DM readiness checklist","Carousel","ready",null,"https://www.instagram.com/p/Dfnvcr4k8IS/"],
["kolink-02","kolink","More than a busy inbox","Reels","ready"],
["kolink-03","kolink","Black Friday campaign DM preparation","Carousel","ready",null,"https://www.instagram.com/p/Df6MjZPpgHE/"],
["kolink-04","kolink","Still sending every link?","Reels","ready",null,"https://www.instagram.com/reel/Df1gaTrTmsK/"],
["kolink-05","kolink","From comment to conversation","Carousel","ready",null,"https://www.instagram.com/p/DgHWL7ZJ4Rf/"],
["kolink-06","kolink","Redeem your Christmas Bonus","Image Post","ready",null,"https://www.instagram.com/p/DgHgxwMpf_K/"],
["kolink-extra","kolink","額外排程（主題待補）","","ready"]
].map(([id,brand,topic,format,designStatus,day,permalink]) => ({
  id, brand, topic, format, designStatus, publicationStatus: novemberPosted.has(id) ? "posted" : "unverified", month:"2026-11",
  permalink,
  scheduled: day ? "2026-11-" + String(day).padStart(2,"0") : "",
  aliases: id === "pagi-ruby" ? ["紅寶石","红宝石","ruby"] : []
}));
const lateNovemberPosts = [
  ["in-02", "買梳化前，先量呢 3 個位", "2026-12-01", "https://www.instagram.com/p/DgaMZHKGGzz/"],
  ["in-04", "換新衣櫃，舊嗰個點處理？", "2026-12-01", "https://www.instagram.com/p/DgaIlnzGFOp/"],
  ["in-dec-siu-wu", "Project｜兆湖苑", "2026-12-01", "https://www.instagram.com/p/DgaKVE5mDxD/"],
  ["in-dec-shing-chi", "戶主案例｜盛緻苑", "2026-12-02", "https://www.instagram.com/p/DgdHGbLExXv/"],
].map(([id, topic, publishedAt, permalink]) => ({
  id, brand: "in", topic, format: "輪播", designStatus: "done",
  publicationStatus: "posted", month: "2026-11", publishedAt, permalink
}));
return [...lateNovemberPosts, ...november];
})();
