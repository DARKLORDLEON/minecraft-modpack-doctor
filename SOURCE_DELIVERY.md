# SOURCE DELIVERY — Home dashboard

## Complete `#page-home` markup

```html
<section class="tab-page is-active" id="page-home" data-page="home">
 <div class="home-dashboard">
  <section class="home-hero-banner" data-scene="fortress" aria-labelledby="dashboardHeroTitle">
   <div class="home-hero-banner-image"></div>
   <div class="home-hero-banner-shade"></div>
   <div class="home-hero-banner-copy">
    <span class="home-hero-kicker" id="dashboardHeroKicker">YOUR MINECRAFT WORKSPACE</span>
    <h1 class="home-brand-title"><span>MINECRAFT</span><strong id="dashboardHeroTitle">MODPACK DOCTOR</strong></h1>
    <p id="dashboardHeroDescription">Your Minecraft mods, modpacks and creations — all in one place.</p>
    <div class="home-hero-feature-words"><span>✦ <span id="homeHeroFeatureOne">Community</span></span><span>✦ <span id="homeHeroFeatureTwo">Mods</span></span><span>✦ <span id="homeHeroFeatureThree">Skins</span></span><span>✦ <span id="homeHeroScenesLabel">More to explore</span></span></div>
   </div>
   <aside class="home-hero-callout">
    <span class="home-hero-callout-kicker" id="homeHeroCalloutKicker">FIX · CREATE · PLAY</span>
    <p id="homeHeroCalloutText">Discover your next modpack, share your own creations and make Minecraft even better.</p>
    <a href="#page-java" data-tab="java" class="home-hero-primary" id="dashboardExploreLink"><span id="homeHeroCalloutButton">Explore now</span><b>›</b></a>
    <a href="#page-doctor" data-tab="doctor" class="home-hero-callout-secondary" id="dashboardDoctorLink"><span id="homeHeroCalloutSecondaryText">Need help with a crash?</span><strong id="homeHeroCalloutSecondaryLabel">Open Doctor ↗</strong></a>
   </aside>
   <div class="home-hero-scene-picker" id="homeHeroScenePicker" aria-label="Choose world scene">
    <button type="button" class="home-hero-scene-dot is-active" data-hero-scene="fortress" id="homeSceneFortress" aria-label="Castle courtyard" aria-pressed="true"></button>
    <button type="button" class="home-hero-scene-dot" data-hero-scene="portal" id="homeScenePortal" aria-label="Nether portal" aria-pressed="false"></button>
    <button type="button" class="home-hero-scene-dot" data-hero-scene="night" id="homeSceneNight" aria-label="Moonlit fortress" aria-pressed="false"></button>
   </div>
  </section>

  <div class="home-primary-cards">
   <section class="home-daily-card" aria-labelledby="dashboardDailyTitle">
    <div class="home-daily-art">
     <div class="home-daily-art-glow"></div>
     <img class="home-daily-emerald-block" src="https://blockrender.dev/render/block/emerald_block.png?size=512" alt="Minecraft emerald block" loading="eager" decoding="async">
     <img class="home-daily-emerald-small one" src="https://blockrender.dev/render/item/emerald.png?size=128" alt="" aria-hidden="true">
     <img class="home-daily-emerald-small two" src="https://blockrender.dev/render/item/emerald.png?size=128" alt="" aria-hidden="true">
    </div>
    <div class="home-daily-copy">
     <div class="home-daily-title-row"><span class="home-daily-gift">🎁</span><div><span class="home-section-kicker" id="dashboardDailyKicker">DAILY TREASURE</span><h2 id="dashboardDailyTitle">Claim your daily reward!</h2></div></div>
     <p id="dashboardDailyDescription">Log in every day and collect 10 Emeralds for free.</p>
     <div class="home-daily-reward-value"><strong>+10</strong><span id="dashboardDailyCurrency">Emeralds</span></div>
     <button type="button" class="home-daily-main-button" id="homeDailyClaimButton"><span aria-hidden="true">🎁</span><span id="homeDailyClaimLabel">Claim reward</span><b>›</b></button>
     <p class="home-daily-inline-status" id="homeDailyRewardStatus" role="status" aria-live="polite">Your daily Emerald reward is ready.</p>
    </div>
   </section>

   <section class="home-wallet-card">
    <div class="home-card-heading"><span class="home-section-kicker" id="dashboardEmeraldLabel">YOUR WALLET</span><button type="button" class="home-card-help" id="homeOpenEmerald" aria-label="Open wallet details">?</button></div>
    <div class="home-wallet-main">
     <img src="https://blockrender.dev/render/item/emerald.png?size=512" alt="" width="86" height="86">
     <div><strong id="homeEmeraldBalance">—</strong><span id="homeWalletUnit">Emeralds</span></div>
    </div>
    <div class="home-wallet-actions">
     <button type="button" id="homeWalletHistory" class="home-secondary-action"><span>◷</span><span id="homeWalletHistoryLabel">My activity</span></button>
     <button type="button" id="homeWalletDetails" class="home-secondary-action"><span>▥</span><span id="homeWalletDetailsLabel">Details</span></button>
    </div>
   </section>

   <section class="home-xp-card">
    <div class="home-card-heading"><span class="home-section-kicker" id="dashboardXpLabel">XP LEVEL</span><span class="home-xp-star">✦</span></div>
    <div class="home-xp-main">
     <div><span id="homePlayerLevel">—</span><strong><span id="homeXpBalance">—</span><small> / 1,000 XP</small></strong></div>
     <div class="home-xp-emblem"><span id="homeXpLevelNumber">—</span></div>
    </div>
    <div class="home-xp-track"><i id="homeXpProgress"></i></div>
    <div class="home-xp-caption"><span id="homeXpCaption">Keep creating to earn XP</span><b>✦</b></div>
   </section>
  </div>

  <div class="home-feature-news-row">
   <div class="home-feature-cards">
    <a href="#page-creators" data-tab="creators" class="home-showcase-card showcase-creator">
     <span class="home-showcase-icon"><img src="https://blockrender.dev/render/item/writable_book.png?size=256" alt=""></span>
     <strong id="homeToolCreatorTitle">Creator Hub</strong>
     <p id="homeToolCreatorText">Share your projects and discover creations from other players.</p>
     <span class="home-showcase-action" id="homeCreatorAction">Explore <b>›</b></span>
    </a>
    <a href="#page-creators" data-tab="creators" class="home-showcase-card showcase-community">
     <span class="home-showcase-icon"><img src="https://blockrender.dev/render/item/lantern.png?size=256" alt=""></span>
     <strong id="homeCommunityTitle">Community</strong>
     <p id="homeCommunityText">Meet other creators, share ideas and build together.</p>
     <span class="home-showcase-action" id="homeCommunityAction">Join the community <b>›</b></span>
    </a>
    <a href="#page-skins" data-tab="skins" class="home-showcase-card showcase-skin">
     <span class="home-showcase-icon"><img src="https://mc-heads.net/avatar/MHF_Steve/128" alt=""></span>
     <strong id="homeToolSkinTitle">Skin Studio</strong>
     <p id="homeToolSkinText">Create, customize and download your Minecraft skin.</p>
     <span class="home-showcase-action" id="homeSkinAction">Open Studio <b>›</b></span>
    </a>
   </div>
   <aside class="home-announcements">
    <div class="home-section-heading"><div><span class="home-section-kicker" id="dashboardNewsKicker">WHAT'S NEW</span><h2 id="dashboardNewsTitle">Announcements</h2></div><a href="#page-creators" data-tab="creators" class="home-view-all" id="homeNewsViewAll">View all ›</a></div>
    <article class="home-news-item"><span class="home-news-icon green"><img src="https://blockrender.dev/render/item/writable_book.png?size=128" alt=""></span><div><b id="dashboardNewsOneTitle">Creator Hub is open!</b><p id="dashboardNewsOneBody">Share your projects and discover new creations.</p><small id="dashboardNewsOneTag">NEW</small></div></article>
    <article class="home-news-item"><span class="home-news-icon emerald"><img src="https://blockrender.dev/render/item/emerald.png?size=128" alt=""></span><div><b id="dashboardNewsTwoTitle">Emerald wallet</b><p id="dashboardNewsTwoBody">Collect your daily +10 Emerald reward.</p><small id="dashboardNewsTwoTag">DAILY</small></div></article>
    <article class="home-news-item"><span class="home-news-icon purple"><img src="https://mc-heads.net/avatar/MHF_Steve/128" alt=""></span><div><b id="dashboardNewsThreeTitle">Skin Studio</b><p id="dashboardNewsThreeBody">Design and preview your own skin in the browser.</p><small id="dashboardNewsThreeTag">CREATE</small></div></article>
   </aside>
  </div>

  <section class="home-quick-section">
   <div class="home-section-heading"><div><span class="home-section-kicker" id="dashboardQuickKicker">JUMP INTO YOUR NEXT ADVENTURE</span><h2 id="dashboardQuickTitle">Quick access</h2></div><span class="home-heading-mark">✦</span></div>
   <div class="home-quick-grid">
    <a class="home-quick-card purple" href="#page-doctor" data-tab="doctor"><span class="home-quick-icon"><img src="https://blockrender.dev/render/item/iron_pickaxe.png?size=128" alt=""></span><span><b id="homeQuickDoctorTitle">Modpack Doctor</b><small id="homeQuickDoctorText">Find and fix mod issues.</small></span><i>↗</i></a>
    <a class="home-quick-card blue" href="#page-java" data-tab="java"><span class="home-quick-icon"><img src="https://blockrender.dev/render/item/enchanted_book.png?size=128" alt=""></span><span><b id="dashboardModsTitle">Mod library</b><small id="dashboardModsDescription">Explore mods and modpacks.</small></span><i>↗</i></a>
    <a class="home-quick-card violet" href="#page-scanner" data-tab="scanner"><span class="home-quick-icon"><img src="https://blockrender.dev/render/item/spyglass.png?size=128" alt=""></span><span><b id="dashboardScannerTitle">Mod scanner</b><small id="dashboardScannerDescription">Inspect your local mod folder.</small></span><i>↗</i></a>
    <a class="home-quick-card emerald" href="#page-bedrock" data-tab="bedrock"><span class="home-quick-icon"><img src="https://blockrender.dev/render/item/grass_block.png?size=128" alt=""></span><span><b id="homeQuickBedrockTitle">Bedrock Mobile</b><small id="homeQuickBedrockText">Find content for mobile.</small></span><i>↗</i></a>
   </div>
  </section>

  <div class="home-lower-grid">
   <section class="home-projects-panel" aria-labelledby="homeFeaturedTitle">
    <div class="home-section-heading"><div><span class="home-section-kicker" id="homeFeaturedKicker">FROM MODRINTH</span><h2 id="homeFeaturedTitle">Popular modpacks</h2><p id="homeFeaturedIntro">Real project listings from the Modrinth catalogue.</p></div><a class="home-view-all" href="#page-java" data-tab="java" id="homeFeaturedViewAll">View all ›</a></div>
    <p class="home-project-status" id="homeFeaturedStatus" role="status" aria-live="polite">Loading popular modpacks…</p>
    <div class="home-project-grid" id="homeFeaturedProjects"></div>
   </section>
   <aside class="home-community-stack">
    <section class="home-community-panel">
     <div class="home-community-symbol"><img src="https://blockrender.dev/render/item/emerald_block.png?size=128" alt=""></div>
     <span class="home-section-kicker" id="dashboardCommunityKicker">COMMUNITY</span>
     <h2 id="dashboardCommunityTitle">Minecraft is better together.</h2>
     <p id="dashboardCommunityDescription">Discover community projects or submit your own creation for review.</p>
     <a href="#page-creators" data-tab="creators" id="dashboardCommunityLink">Open Creator Hub ↗</a>
    </section>
    <section class="home-community-note">
     <div class="home-community-note-icon">⚒</div>
     <div><b id="homeDoctorNudgeTitle">Need help with a modpack?</b><p id="homeDoctorNudgeText">Paste your crash log and start troubleshooting.</p><a href="#page-doctor" data-tab="doctor" id="homeDoctorNudgeLink">Open Modpack Doctor ↗</a></div>
    </section>
   </aside>
  </div>
 </div>
</section>
```

## Home-specific dashboard CSS selectors and media-query rules

```css
.home-dashboard{display:grid;gap:15px}

.home-hero-row{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(250px,.86fr);gap:14px;align-items:stretch}

.home-hero{position:relative;isolation:isolate;display:flex;align-items:flex-end;min-height:270px;overflow:hidden;padding:clamp(19px,3vw,31px);border:1px solid rgba(143,157,199,.18);border-radius:16px;background:#17192a url("https://cdn.pixabay.com/photo/2014/11/13/15/24/minecraft-529461_1280.jpg") center 50%/cover no-repeat;box-shadow:0 18px 46px rgba(0,0,0,.23)}

.home-hero-overlay{position:absolute;z-index:-1;inset:0;background:linear-gradient(90deg,rgba(7,10,20,.93) 0%,rgba(9,12,23,.76) 40%,rgba(9,12,22,.18) 100%),linear-gradient(0deg,rgba(7,10,19,.6),transparent 60%)}

.home-hero-content{max-width:610px;position:relative;z-index:1}

.home-hero-kicker{color:#89efa0;font:900 8px ui-monospace,monospace;letter-spacing:1.7px}

.home-hero-content h2{margin:10px 0 8px;color:#fff;font-size:clamp(25px,3.5vw,40px);line-height:1.06;letter-spacing:-1.2px;text-shadow:0 3px 24px rgba(0,0,0,.55)}

.home-hero-content p{max-width:500px;margin:0;color:#d2d5e3;font-size:10px;line-height:1.7;text-shadow:0 2px 10px rgba(0,0,0,.6)}

.home-hero-actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:17px}

.home-hero-primary,.home-hero-secondary{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:37px;padding:9px 14px;border-radius:9px;font-size:9px;font-weight:950;text-decoration:none;transition:transform .18s,filter .18s}

.home-hero-primary{border:1px solid rgba(205,255,218,.34);background:linear-gradient(100deg,#51e67f,#9bf3a5);color:#062416;box-shadow:0 8px 22px rgba(47,213,100,.16)}

.home-hero-secondary{border:1px solid rgba(204,214,240,.25);background:rgba(11,15,29,.58);color:#f0efff;backdrop-filter:blur(8px)}

.home-hero-primary:hover,.home-hero-secondary:hover{transform:translateY(-2px);filter:brightness(1.08)}

.home-hero-foot{display:flex;flex-wrap:wrap;gap:15px;margin-top:14px;color:#a8b5a9;font-size:8px;font-weight:800;text-shadow:0 1px 9px #000}

.home-xp-row{display:flex;justify-content:space-between;gap:9px;margin-top:12px;color:#9ca7c0;font-size:8px}

.home-xp-row strong{color:#dcdff3;font-size:9px}

.home-xp-track{height:6px;margin-top:8px;overflow:hidden;border-radius:99px;background:#26253c}

.home-xp-track i{display:block;width:0;height:100%;border-radius:inherit;background:linear-gradient(90deg,#864ee9,#c16cff);box-shadow:0 0 12px rgba(177,97,255,.35);transition:width .35s}

.home-wallet-balance{display:flex;align-items:center;gap:8px;margin-top:13px;padding:9px;border:1px solid rgba(67,219,125,.19);border-radius:10px;background:rgba(23,102,59,.12)}

.home-wallet-balance>img{width:36px;height:36px;object-fit:contain;image-rendering:pixelated;filter:drop-shadow(0 0 8px rgba(48,255,117,.27))}

.home-wallet-balance>div{display:grid;gap:2px;min-width:0;flex:1}

.home-wallet-balance small{color:#84ce9b;font:850 7px ui-monospace,monospace;letter-spacing:1px}

.home-wallet-balance strong{color:#f2fff2;font-size:21px;line-height:1.1;font-variant-numeric:tabular-nums}

.home-wallet-balance span{color:#7fe399;font-size:8px}

.home-wallet-balance button{width:27px;height:27px;min-width:27px;min-height:27px;padding:0;border:1px solid rgba(142,246,169,.3);border-radius:8px;background:rgba(70,217,105,.16);color:#a7f5b5;font-size:14px}

.home-daily-mini{margin-top:10px;padding:10px;border:1px solid rgba(236,191,77,.17);border-radius:10px;background:linear-gradient(145deg,rgba(111,80,28,.15),rgba(68,59,32,.08))}

.home-daily-mini-title{display:flex;align-items:center;gap:8px}

.home-daily-mini-title>span{display:grid;place-items:center;width:27px;height:27px;border-radius:8px;background:rgba(245,196,84,.12);font-size:14px}

.home-daily-mini-title div{display:grid;gap:3px}

.home-daily-mini-title b{color:#f1eddf;font-size:8px}

.home-daily-mini-title small{color:#a6a18b;font-size:7px}

.home-daily-claim{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:33px;margin-top:9px;padding:7px 10px;border:1px solid rgba(189,255,198,.35);border-radius:8px;background:linear-gradient(100deg,#4cdc79,#9bf0a1);color:#082616;font-size:8px;font-weight:950}

.home-daily-claim b{font-size:15px}.home-daily-claim:disabled{opacity:.55;cursor:not-allowed}

.home-daily-status{min-height:12px;margin:6px 0 0;color:#9eb49f;font-size:7px;line-height:1.5;overflow-wrap:anywhere}

.home-feature-strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}

.home-feature-chip{display:flex;align-items:center;gap:9px;min-width:0;padding:10px 11px;border:1px solid var(--app-line);border-radius:10px;background:linear-gradient(145deg,#121829,#0e1421);text-decoration:none;transition:transform .18s,border-color .18s}

.home-feature-chip:hover{transform:translateY(-2px);border-color:rgba(133,106,229,.38)}

.home-feature-chip>span:nth-child(2){display:grid;gap:3px;min-width:0}

.home-feature-chip b{overflow:hidden;color:#e7e9f6;font-size:8px;text-overflow:ellipsis;white-space:nowrap}

.home-feature-chip small{overflow:hidden;color:#8792ac;font-size:7px;text-overflow:ellipsis;white-space:nowrap}

.home-feature-chip>i{margin-left:auto;color:#7782a0;font-size:12px;font-style:normal}

.home-daily-row{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(250px,.85fr);gap:12px;align-items:stretch}

.home-daily-card{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(130px,.85fr) minmax(0,1.15fr);gap:12px;align-items:center;min-height:174px;padding:15px;overflow:hidden;border:1px solid rgba(70,242,142,.46);border-radius:14px;background:radial-gradient(ellipse at 17% 50%,rgba(36,232,111,.19),transparent 48%),linear-gradient(110deg,#0b3b28,#0d2c25 55%,#0e2524);box-shadow:0 12px 34px rgba(18,170,89,.09),inset 0 1px rgba(225,255,236,.08)}

.home-daily-card:after{content:"";position:absolute;z-index:-1;inset:0;background:linear-gradient(115deg,transparent 25%,rgba(160,255,184,.05) 50%,transparent 76%);pointer-events:none}

.home-daily-copy{min-width:0}

.home-daily-copy h2{margin:6px 0;color:#f1fff5;font-size:clamp(17px,2vw,23px);line-height:1.15;letter-spacing:-.4px}

.home-daily-copy>p{margin:0;color:#b8d8c2;font-size:9px;line-height:1.55}

.home-daily-amount{display:flex;align-items:center;gap:7px;margin:8px 0}

.home-daily-amount img{width:31px;height:31px;object-fit:contain;image-rendering:pixelated;filter:drop-shadow(0 0 8px rgba(39,255,126,.3))}

.home-daily-amount strong{color:#5df28f;font-size:21px;font-weight:950;text-shadow:0 0 16px rgba(44,255,128,.16)}

.home-daily-amount strong span{font-size:11px}

.home-daily-main-button{display:flex;align-items:center;justify-content:space-between;gap:10px;width:min(100%,225px);min-height:37px;padding:8px 11px;border:1px solid rgba(198,255,213,.45);border-radius:9px;background:linear-gradient(100deg,#4bdf83,#9bf6a6);color:#062619;font-size:9px;font-weight:950;box-shadow:0 7px 22px rgba(50,224,115,.15)}

.home-daily-main-button:disabled{opacity:.55;filter:saturate(.55);cursor:not-allowed;box-shadow:none}

.home-daily-main-button b{font-size:16px}

.home-daily-inline-status{min-height:11px;margin:6px 0 0;color:#a5e4b8;font-size:7px;line-height:1.45;overflow-wrap:anywhere}

.home-announcements,.home-projects-panel,.home-community-panel,.home-community-note{padding:14px;border:1px solid rgba(145,157,199,.14);border-radius:13px;background:linear-gradient(145deg,#111827,#0e1421);box-shadow:0 13px 32px rgba(0,0,0,.12)}

.home-news-item{display:flex;gap:9px;padding:9px 0;border-bottom:1px solid rgba(145,157,199,.1)}

.home-news-item:last-child{border-bottom:0;padding-bottom:0}

.home-news-icon{display:grid;place-items:center;width:27px;height:27px;flex:none;border-radius:8px;font-size:14px}

.home-news-icon.green{background:rgba(84,211,129,.12);color:#7fe69b}.home-news-icon.emerald{background:rgba(64,225,120,.12);color:#81eca0}.home-news-icon.purple{background:rgba(142,98,230,.14);color:#bea0ff}

.home-news-item div{display:grid;gap:3px;min-width:0}

.home-news-item b{color:#eceefa;font-size:8px}

.home-news-item p{margin:0;color:#8993ad;font-size:7px;line-height:1.5}

.home-quick-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}

.home-quick-card{display:flex;align-items:center;gap:9px;min-width:0;min-height:72px;padding:10px;border:1px solid rgba(145,157,199,.14);border-radius:11px;background:#111729;text-decoration:none;transition:transform .18s,border-color .18s,filter .18s}

.home-quick-card:hover{transform:translateY(-3px);border-color:rgba(135,111,224,.42);filter:brightness(1.08)}

.home-quick-card.purple{background:linear-gradient(120deg,rgba(72,43,133,.32),#151629)}

.home-quick-card.blue{background:linear-gradient(120deg,rgba(32,75,135,.32),#131b2c)}

.home-quick-card.violet{background:linear-gradient(120deg,rgba(82,52,132,.34),#171729)}

.home-quick-card.emerald{background:linear-gradient(120deg,rgba(27,105,69,.28),#122029)}

.home-quick-icon{display:grid;place-items:center;width:32px;height:32px;flex:none;border-radius:9px;background:rgba(255,255,255,.065);color:#c3a7ff;font-size:18px}

.home-quick-card.blue .home-quick-icon{color:#8fc1ff}.home-quick-card.violet .home-quick-icon{color:#c8a4ff}.home-quick-card.emerald .home-quick-icon{color:#8be9a7}

.home-quick-card>span:nth-child(2){display:grid;gap:3px;min-width:0}

.home-quick-card b{color:#f0effc;font-size:8px;line-height:1.3}

.home-quick-card small{color:#969cb5;font-size:7px;line-height:1.4}

.home-quick-card i{margin-left:auto;color:#a3a8c1;font-size:12px;font-style:normal}

.home-project-status{min-height:12px;margin:0 0 8px;color:#858faa;font-size:8px}

.home-project-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}

.home-project-card{display:flex;gap:9px;min-width:0;padding:8px;border:1px solid rgba(145,157,199,.12);border-radius:9px;background:rgba(8,13,23,.5);text-decoration:none;transition:border-color .18s,background .18s}

.home-project-card:hover{border-color:rgba(117,214,151,.35);background:rgba(19,42,38,.55)}

.home-project-card img,.home-project-placeholder{width:53px;height:53px;flex:none;object-fit:cover;border-radius:8px;background:linear-gradient(145deg,#263b55,#184b3d)}

.home-project-copy{display:grid;align-content:center;gap:4px;min-width:0}

.home-project-copy b{overflow:hidden;color:#f1f2fc;font-size:8px;text-overflow:ellipsis;white-space:nowrap}

.home-project-copy p{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin:0;color:#9099b1;font-size:7px;line-height:1.4}

.home-project-copy small{color:#6fd992;font-size:7px;font-weight:850}

.home-community-panel{position:relative;overflow:hidden;background:radial-gradient(ellipse at 90% 0%,rgba(116,75,208,.2),transparent 52%),linear-gradient(145deg,#211a3b,#111727);border-color:rgba(134,105,215,.2)}

.home-community-symbol{display:grid;place-items:center;width:30px;height:30px;margin-bottom:8px;border-radius:8px;background:rgba(140,103,228,.16);color:#c6aaff;font-size:19px}

.home-community-panel h2{margin:6px 0;color:#f2efff;font-size:14px;letter-spacing:-.25px}

.home-community-panel p{margin:0 0 10px;color:#9d9bb7;font-size:8px;line-height:1.55}

.home-community-panel a{color:#ba9fff;font-size:8px;font-weight:900;text-decoration:none}

.home-community-note{display:flex;gap:10px;align-items:flex-start;background:linear-gradient(140deg,#102b2b,#111827);border-color:rgba(87,215,154,.16)}

.home-community-note-icon{display:grid;place-items:center;width:29px;height:29px;flex:none;border-radius:8px;background:rgba(75,221,135,.12);color:#83eda4}

.home-community-note b{color:#e8f8ed;font-size:8px}

.home-community-note p{margin:4px 0;color:#91a89e;font-size:7px;line-height:1.45}

.home-community-note a{color:#81e9a1;font-size:7px;font-weight:900;text-decoration:none}

@media(max-width:1150px){.topbar-context{display:none}.home-hero-row{grid-template-columns:minmax(0,1.45fr) minmax(235px,.9fr)}.home-quick-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.home-feature-strip{grid-template-columns:repeat(2,minmax(0,1fr))}}

@media(max-width:680px){.topbar{flex-wrap:wrap;gap:8px;padding:9px 12px}.topbar-search{order:3;flex-basis:100%;max-width:none}.topbar-actions{gap:6px}.topbar-actions select{height:33px}.emerald-wallet-open{min-height:33px;padding:4px 7px}.emerald-wallet-open #emeraldTopCurrency{display:none}.account-open{min-height:33px;padding:3px 7px}.home-hero-row,.home-daily-row,.home-lower-grid{grid-template-columns:1fr}.home-hero{min-height:232px;background-position:56% center}.home-player-panel{max-width:none}.home-daily-card{grid-template-columns:minmax(95px,.7fr) minmax(0,1.3fr);min-height:158px;padding:12px}.home-chest-stage{min-height:115px}.home-project-grid{grid-template-columns:1fr}.home-feature-strip{gap:7px}.home-feature-chip{padding:8px}.home-quick-grid{gap:7px}.home-quick-card{min-height:68px;padding:8px}.home-section-heading h2{font-size:14px}main{padding:14px 11px 34px}}

@media(max-width:430px){.brand-copy small{max-width:245px}.topbar-actions{width:100%;justify-content:space-between}.account-open{margin-left:auto}.home-hero-content h2{font-size:26px}.home-hero-foot{gap:8px}.home-feature-chip small{font-size:6px}.home-daily-card{grid-template-columns:1fr}.home-chest-stage{min-height:90px}.home-pixel-chest{transform:scale(.9)}.home-quick-card{align-items:flex-start}.home-quick-icon{width:29px;height:29px}.home-quick-card>i{display:none}}

@media(prefers-reduced-motion:reduce){.home-hero-primary,.home-hero-secondary,.home-feature-chip,.home-quick-card,.home-project-card{transition:none!important}.home-hero-primary:hover,.home-hero-secondary:hover,.home-feature-chip:hover,.home-quick-card:hover{transform:none!important}}

.home-hero{min-height:310px;background-position:center 52%}

.home-hero-overlay{background:linear-gradient(90deg,rgba(7,10,20,.84) 0%,rgba(9,12,23,.56) 42%,rgba(9,12,22,.1) 100%),linear-gradient(0deg,rgba(7,10,19,.48),transparent 62%)}

.home-hero-kicker,.home-section-kicker{font-size:9px}

.home-hero-content h2{font-size:clamp(30px,3.6vw,46px)}

.home-hero-content p{font-size:12px}

.home-hero-primary,.home-hero-secondary{font-size:11px;min-height:42px;padding:10px 16px}

.home-xp-row{font-size:10px}

.home-xp-row strong{font-size:11px}

.home-feature-chip{padding:12px}

.home-feature-chip b{font-size:10px}

.home-feature-chip small{font-size:9px}

.home-daily-card{min-height:205px;padding:18px}

.home-daily-copy h2{font-size:clamp(20px,2.1vw,25px)}

.home-daily-copy>p{font-size:10px}

.home-daily-amount strong{font-size:23px}

.home-daily-main-button{font-size:10px;min-height:41px;cursor:pointer}

.home-daily-inline-status{font-size:9px}

.home-news-item b{font-size:10px}

.home-news-item p{font-size:9px}

.home-quick-card{min-height:82px;padding:12px}

.home-quick-card b{font-size:10px}

.home-quick-card small{font-size:9px}

.home-project-copy b{font-size:10px}

.home-project-copy p{font-size:9px}

.home-project-copy small{font-size:8px}

.home-community-panel h2{font-size:16px}

.home-community-panel p{font-size:9px}

.home-community-panel a,.home-community-note a{font-size:9px}

.home-community-note b{font-size:10px}

.home-community-note p{font-size:8px}

.home-hero-primary,.home-hero-secondary,.home-feature-chip,.home-quick-card{cursor:pointer}

.home-hero{min-height:300px;background-position:center 52%;border-color:rgba(190,164,255,.21);box-shadow:0 18px 48px rgba(0,0,0,.26),inset 0 1px rgba(255,255,255,.06)}

.home-hero-overlay{background:linear-gradient(90deg,rgba(7,10,20,.78) 0%,rgba(9,12,23,.43) 43%,rgba(9,12,22,.08) 100%),linear-gradient(0deg,rgba(7,10,19,.42),transparent 64%),linear-gradient(115deg,rgba(107,61,170,.12),transparent 55%)}

.home-hero-content h2{max-width:660px;font-size:clamp(31px,3.8vw,48px);line-height:1.04;text-shadow:0 3px 24px rgba(0,0,0,.46)}

.home-hero-kicker{font-size:9px;letter-spacing:2px}

.home-hero-content p{max-width:550px;font-size:12px;text-shadow:0 2px 10px rgba(0,0,0,.55)}

.home-hero-primary,.home-hero-secondary{min-height:42px;padding:10px 16px;font-size:10px}

.home-xp-row{margin-top:16px;font-size:9px}

.home-xp-row strong{font-size:10px}

.home-xp-track{height:8px;margin-top:9px;background:linear-gradient(90deg,#242340,#1b2636)}

.home-xp-track i{background:linear-gradient(90deg,#7a4fe3,#bd75ff);box-shadow:0 0 14px rgba(179,103,255,.4)}

.home-wallet-balance{display:flex;align-items:center;gap:11px;margin-top:17px;padding:12px 13px;border:1px solid rgba(72,226,125,.22);border-radius:13px;background:linear-gradient(110deg,rgba(21,105,58,.22),rgba(9,35,32,.54));box-shadow:inset 0 1px rgba(255,255,255,.04)}

.home-wallet-balance>img{width:47px;height:47px;flex:none;object-fit:contain;filter:drop-shadow(0 0 11px rgba(56,255,127,.38))}

.home-wallet-balance>div{display:grid;gap:3px;min-width:0;flex:1}

.home-wallet-balance small{font-size:8px;letter-spacing:1.25px;color:#86d6a0}

.home-wallet-balance strong{font-size:25px;line-height:1.05;color:#effff1;font-variant-numeric:tabular-nums}

.home-wallet-balance span{font-size:8px;color:#82d39b}

.home-wallet-spark{color:#7bf3a0;font-size:22px;text-shadow:0 0 12px rgba(65,255,130,.4)}

.feature-chip-icon img,.home-quick-icon img,.home-news-icon img{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 3px 5px rgba(0,0,0,.25))}

.home-feature-chip{min-height:62px;padding:11px 13px}

.home-feature-chip b{font-size:9px}

.home-feature-chip small{font-size:8px}

.home-quick-icon{width:42px;height:42px;background:rgba(255,255,255,.045)}

.home-quick-card{min-height:86px;padding:12px 13px}

.home-quick-card b{font-size:9px}

.home-quick-card small{font-size:8px}

.home-news-icon{width:33px;height:33px;background:rgba(255,255,255,.04)}

.home-daily-card{min-height:204px;padding:17px 19px;background:radial-gradient(ellipse at 14% 50%,rgba(53,255,132,.2),transparent 46%),linear-gradient(110deg,#0b422d,#0f302b 54%,#122a2d);border-color:rgba(94,255,156,.52);box-shadow:0 15px 42px rgba(23,190,97,.11),inset 0 1px rgba(255,255,255,.07)}

.home-daily-copy h2{font-size:clamp(20px,2.2vw,26px)}

.home-daily-copy>p{font-size:10px}

.home-daily-amount img{width:40px;height:40px}

.home-daily-amount strong{font-size:25px}

.home-daily-main-button{width:min(100%,245px);min-height:42px;font-size:10px}

.home-announcements,.home-projects-panel,.home-community-panel,.home-community-note{border-color:rgba(147,163,205,.17);background:linear-gradient(145deg,rgba(18,26,43,.98),rgba(12,18,31,.99))}

.home-project-card img,.home-project-placeholder{width:63px;height:63px}

.home-community-panel{background:radial-gradient(ellipse at 90% 0%,rgba(140,87,226,.24),transparent 55%),linear-gradient(145deg,#241b45,#12192a);border-color:rgba(161,128,243,.28)}

.home-hero-overlay{
 background:
  linear-gradient(90deg,rgba(7,10,20,.79) 0%,rgba(9,12,23,.55) 42%,rgba(9,12,22,.08) 100%),
  linear-gradient(0deg,rgba(7,10,19,.46),transparent 62%),
  linear-gradient(125deg,rgba(100,56,153,.12),transparent 58%);
}

.home-daily-card{
 background:
  radial-gradient(ellipse at 13% 50%,rgba(53,255,132,.23),transparent 45%),
  linear-gradient(110deg,#093b29,#0c302c 56%,#11272b);
}

.home-hero[data-scene="fortress"]{
 background-image:url("https://cdn.pixabay.com/photo/2014/11/13/15/24/minecraft-529461_1280.jpg");
}

.home-hero[data-scene="portal"]{
 background-image:url("https://cdn.pixabay.com/photo/2016/08/08/10/42/minecraft-1578068_1280.png");
 background-position:center 52%;
}

.home-hero[data-scene="night"]{
 background-image:url("https://cdn.pixabay.com/photo/2014/11/13/15/20/minecraft-529455_1280.jpg");
 background-position:center 48%;
}

.home-hero-scene-picker{
 position:relative;
 z-index:2;
 display:flex;
 align-items:center;
 gap:9px;
 width:max-content;
 max-width:100%;
 margin-top:15px;
 padding:7px 10px;
 border:1px solid rgba(219,225,255,.2);
 border-radius:999px;
 background:rgba(8,12,23,.58);
 backdrop-filter:blur(10px);
 box-shadow:0 5px 18px rgba(0,0,0,.13);
}

.home-hero-scene-picker>span:first-child{
 color:#d4d9ec;
 font:850 7px ui-monospace,monospace;
 letter-spacing:1.05px;
}

.home-hero-scene-dots{display:flex;align-items:center;gap:6px}

.home-hero-scene-dot{
 display:grid;
 place-items:center;
 width:18px;height:18px;min-height:18px;min-width:18px;
 padding:0;
 border:1px solid rgba(219,225,255,.22);
 border-radius:50%;
 background:rgba(255,255,255,.08);
 cursor:pointer;
 transition:transform .18s,border-color .18s,background .18s;
}

.home-hero-scene-dot span{
 display:block;width:5px;height:5px;border-radius:50%;
 background:#aab3ca;
}

.home-hero-scene-dot:hover{transform:scale(1.12);border-color:rgba(255,255,255,.55)}

.home-hero-scene-dot.is-active{
 border-color:#a78aff;
 background:rgba(137,91,224,.3);
 box-shadow:0 0 12px rgba(145,95,244,.28);
}

.home-hero-scene-dot.is-active span{
 width:7px;height:7px;background:#b99aff;box-shadow:0 0 9px rgba(180,139,255,.8);
}

.home-hero-scene-count{
 color:#8793ad;
 font:800 7px ui-monospace,monospace;
 font-variant-numeric:tabular-nums;
}

.home-hero[data-scene="portal"] .home-hero-overlay{
 background:linear-gradient(90deg,rgba(8,8,25,.82),rgba(11,10,30,.48) 45%,rgba(16,8,31,.1)),linear-gradient(0deg,rgba(6,7,20,.5),transparent 68%);
}

.home-hero[data-scene="night"] .home-hero-overlay{
 background:linear-gradient(90deg,rgba(6,10,25,.84),rgba(8,13,30,.54) 45%,rgba(8,12,28,.15)),linear-gradient(0deg,rgba(5,8,20,.53),transparent 68%);
}

.home-dashboard{display:grid;gap:15px}

.home-hero-banner{position:relative;isolation:isolate;display:flex;align-items:center;justify-content:center;min-height:235px;overflow:hidden;padding:25px;border:1px solid rgba(152,133,225,.27);border-radius:15px;background:#181529}

.home-hero-banner-image{position:absolute;inset:0;z-index:-3;background:url("https://cdn.pixabay.com/photo/2014/11/13/15/24/minecraft-529461_1280.jpg") center 46%/cover no-repeat;transform:scale(1.015)}

.home-hero-banner-shade{position:absolute;inset:0;z-index:-2;background:linear-gradient(90deg,rgba(7,8,23,.35),rgba(9,10,23,.28) 45%,rgba(8,10,24,.46)),linear-gradient(0deg,rgba(7,9,22,.48),rgba(12,11,27,.1) 58%,rgba(9,8,20,.2)),linear-gradient(120deg,rgba(118,55,164,.42),rgba(36,40,87,.08) 52%,rgba(32,104,62,.16))}

.home-hero-banner-copy{position:relative;z-index:2;display:grid;justify-items:center;text-align:center;max-width:820px;margin:auto;padding:8px 235px 5px 20px}

.home-hero-kicker{color:#b9f2be;font:900 8px ui-monospace,monospace;letter-spacing:2.2px;text-shadow:0 2px 8px #171020}

.home-hero-banner-copy>p{max-width:630px;margin:3px 0 0;color:#f3f3ff;font-size:12px;font-weight:780;text-shadow:0 2px 8px #080915}

.home-hero-feature-words{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:16px;margin-top:14px;color:#ffdc7b;font-size:9px;font-weight:900;text-shadow:0 2px 6px rgba(0,0,0,.75)}

.home-hero-feature-words>span>span{color:#fff}

.home-hero-callout{position:absolute;z-index:3;right:14px;top:14px;bottom:14px;width:213px;display:flex;flex-direction:column;justify-content:center;padding:16px;border:1px solid rgba(172,180,219,.19);border-radius:11px;background:rgba(12,16,31,.76);backdrop-filter:blur(12px);box-shadow:0 12px 30px rgba(0,0,0,.2)}

.home-hero-callout-kicker{color:#9ceea9;font:850 7px ui-monospace,monospace;letter-spacing:1.1px}

.home-hero-callout p{margin:9px 0 13px;color:#e7e8f3;font-size:10px;line-height:1.65}

.home-hero-primary{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:37px;padding:9px 12px;border:1px solid rgba(205,255,218,.35);border-radius:8px;background:linear-gradient(100deg,#4cdd78,#8fed91);color:#072616;font-size:9px;font-weight:950;text-decoration:none;box-shadow:0 7px 20px rgba(57,220,109,.14)}

.home-hero-primary b{font-size:16px}

.home-hero-callout-secondary{margin-top:10px;color:#bfc6dd;font-size:8px;line-height:1.6;text-decoration:none}

.home-hero-callout-secondary span{display:block;color:#9f91ea;font-weight:900}

.home-hero-scene-picker{position:absolute;z-index:4;bottom:12px;left:50%;display:flex;gap:6px;transform:translateX(-50%)}

.home-hero-scene-dot{width:8px;height:8px;min-width:8px;min-height:8px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.45);cursor:pointer}

.home-hero-scene-dot.is-active{background:#b18aff;box-shadow:0 0 11px rgba(169,120,255,.8)}

.home-hero-banner[data-scene="fortress"] .home-hero-banner-image{background-image:url("https://cdn.pixabay.com/photo/2014/11/13/15/24/minecraft-529461_1280.jpg")}

.home-hero-banner[data-scene="portal"] .home-hero-banner-image{background-image:url("https://cdn.pixabay.com/photo/2016/08/08/10/42/minecraft-1578068_1280.png")}

.home-hero-banner[data-scene="night"] .home-hero-banner-image{background-image:url("https://cdn.pixabay.com/photo/2014/11/13/15/20/minecraft-529455_1280.jpg")}

.home-primary-cards{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(220px,.92fr) minmax(220px,.92fr);gap:12px;align-items:stretch}

.home-daily-card{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(150px,.85fr) minmax(0,1.15fr);align-items:center;gap:10px;min-height:194px;padding:14px 16px;overflow:hidden;border:1px solid rgba(80,247,139,.58);border-radius:13px;background:radial-gradient(ellipse at 10% 48%,rgba(49,252,120,.22),transparent 46%),linear-gradient(110deg,#083f29,#0e352b 57%,#102c31);box-shadow:0 13px 38px rgba(24,173,83,.1),inset 0 1px rgba(255,255,255,.08)}

.home-daily-card:after{content:"";position:absolute;z-index:-1;inset:0;background:linear-gradient(120deg,transparent 30%,rgba(182,255,195,.045) 50%,transparent 70%)}

.home-daily-art{position:relative;display:grid;place-items:center;min-height:145px;isolation:isolate}

.home-daily-art-glow{position:absolute;z-index:-1;width:145px;height:130px;border-radius:50%;background:rgba(52,255,114,.19);filter:blur(30px)}

.home-daily-emerald-block{width:min(100%,112px);height:auto;object-fit:contain;filter:drop-shadow(0 13px 13px rgba(0,0,0,.28)) drop-shadow(0 0 13px rgba(49,255,104,.28));transform:rotate(-7deg)}

.home-daily-emerald-small{position:absolute;width:30px;height:30px;object-fit:contain;filter:drop-shadow(0 0 9px rgba(51,255,110,.55))}

.home-daily-emerald-small.one{left:8%;top:17%}

.home-daily-emerald-small.two{right:5%;bottom:12%;width:24px;height:24px}

.home-daily-copy{position:relative;z-index:1;min-width:0}

.home-daily-title-row{display:flex;align-items:center;gap:9px}

.home-daily-gift{display:grid;place-items:center;width:32px;height:32px;border-radius:9px;background:rgba(255,201,72,.12);font-size:17px}

.home-daily-copy .home-section-kicker{color:#8ce6a2;font-size:8px}

.home-daily-copy h2{margin:4px 0 5px;color:#f7fff7;font-size:clamp(16px,1.5vw,21px);line-height:1.15;letter-spacing:-.3px}

.home-daily-copy>p{margin:0;color:#c4e0ce;font-size:9px;line-height:1.5}

.home-daily-reward-value{display:flex;align-items:baseline;gap:7px;margin:8px 0 9px}

.home-daily-reward-value strong{color:#59f18c;font-size:29px;font-weight:1000;line-height:1;text-shadow:0 0 17px rgba(55,255,112,.2)}

.home-daily-reward-value span{color:#9df0ab;font-size:10px;font-weight:850}

.home-daily-main-button{display:flex;align-items:center;justify-content:space-between;gap:10px;width:min(100%,215px);min-height:36px;margin-top:1px;padding:8px 11px;border:1px solid rgba(198,255,213,.42);border-radius:8px;background:linear-gradient(100deg,#54e77a,#9bf2a4);color:#072818;font-size:9px;font-weight:950;cursor:pointer;box-shadow:0 7px 18px rgba(50,224,115,.14)}

.home-daily-main-button:disabled{opacity:.55;cursor:not-allowed;filter:saturate(.6)}

.home-daily-main-button b{font-size:16px}

.home-daily-inline-status{min-height:11px;margin-top:5px!important;color:#a8d9b7!important;font-size:7px!important;overflow-wrap:anywhere}

.home-wallet-card,.home-xp-card{position:relative;display:flex;flex-direction:column;justify-content:space-between;min-width:0;min-height:194px;padding:15px;border:1px solid rgba(119,153,173,.24);border-radius:13px;background:linear-gradient(145deg,#121e27,#111827);box-shadow:0 11px 28px rgba(0,0,0,.14)}

.home-wallet-card{background:radial-gradient(ellipse at 85% 2%,rgba(46,219,112,.11),transparent 48%),linear-gradient(145deg,#10202a,#111827);border-color:rgba(75,213,125,.24)}

.home-wallet-main{display:flex;align-items:center;gap:12px;margin:5px 0 10px}

.home-wallet-main img{width:69px;height:69px;object-fit:contain;filter:drop-shadow(0 0 12px rgba(53,255,120,.28))}

.home-wallet-main>div{display:grid;gap:2px}

.home-wallet-main strong{color:#f5fff6;font-size:clamp(30px,3vw,42px);font-weight:1000;line-height:1;font-variant-numeric:tabular-nums}

.home-wallet-main span{color:#64e98c;font-size:10px;font-weight:900}

.home-wallet-actions{display:grid;grid-template-columns:1fr 1fr;gap:7px}

.home-xp-card{background:radial-gradient(ellipse at 88% 10%,rgba(135,75,224,.2),transparent 56%),linear-gradient(145deg,#1b1931,#151727);border-color:rgba(145,101,230,.25)}

.home-xp-star{color:#b58bff;font-size:19px;text-shadow:0 0 13px rgba(173,111,255,.65)}

.home-xp-main{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:5px 0}

.home-xp-main>div:first-child{display:grid;gap:6px;min-width:0}

.home-xp-main>div:first-child>span{color:#bdabd9;font-size:9px;font-weight:800}

.home-xp-main strong{color:#f6f1ff;font-size:24px;font-weight:950;line-height:1}

.home-xp-main strong small{color:#c2bad7;font-size:9px;font-weight:650}

.home-xp-emblem{position:relative;display:grid;place-items:center;width:70px;height:78px;flex:none;clip-path:polygon(50% 0,94% 19%,87% 70%,50% 100%,13% 70%,6% 19%);background:linear-gradient(145deg,#a66bff,#43258c 52%,#1a1743);filter:drop-shadow(0 0 13px rgba(148,78,245,.45))}

.home-xp-emblem:before{content:"";position:absolute;inset:5px;clip-path:inherit;background:linear-gradient(145deg,#40226e,#15162d)}

.home-xp-emblem span{position:relative;color:#f5eaff;font-size:23px;font-weight:1000;text-shadow:0 2px 4px #160c2a}

.home-xp-track{height:8px;margin-top:7px;overflow:hidden;border-radius:99px;background:#29233e}

.home-xp-track i{display:block;width:0;height:100%;border-radius:inherit;background:linear-gradient(90deg,#8b4df0,#c184ff);box-shadow:0 0 12px rgba(183,117,255,.45);transition:width .35s}

.home-xp-caption{display:flex;justify-content:space-between;gap:8px;margin-top:7px;color:#9f94ba;font-size:8px}

.home-feature-news-row{display:grid;grid-template-columns:minmax(0,2.1fr) minmax(285px,1fr);gap:12px;align-items:stretch}

.home-feature-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}

.home-showcase-card{position:relative;display:flex;flex-direction:column;min-height:154px;overflow:hidden;padding:13px;border:1px solid rgba(134,156,200,.18);border-radius:11px;text-decoration:none;transition:transform .18s,border-color .18s,filter .18s}

.home-showcase-card:hover{transform:translateY(-3px);border-color:rgba(156,129,243,.45);filter:brightness(1.07)}

.home-showcase-icon{display:grid;place-items:center;width:35px;height:35px;margin-bottom:9px;border:1px solid rgba(255,255,255,.08);border-radius:9px;background:rgba(255,255,255,.055)}

.home-showcase-icon img{width:29px;height:29px;object-fit:contain;filter:drop-shadow(0 4px 5px rgba(0,0,0,.3))}

.home-showcase-card strong{color:#f1effc;font-size:11px;font-weight:900}

.home-showcase-card p{margin:6px 0 10px;color:#c0bfd0;font-size:8px;line-height:1.5}

.home-showcase-action{display:flex;align-items:center;justify-content:space-between;gap:7px;width:max-content;max-width:100%;margin-top:auto;padding:7px 9px;border:1px solid rgba(171,160,235,.2);border-radius:7px;background:rgba(108,82,191,.35);color:#e0d4ff;font-size:8px;font-weight:850}

.home-showcase-action b{font-size:13px}

.home-news-item{display:flex;align-items:flex-start;gap:9px;padding:9px 0;border-bottom:1px solid rgba(151,164,199,.11)}

.home-news-item:last-child{border:0;padding-bottom:0}

.home-news-icon{display:grid;place-items:center;width:31px;height:31px;flex:none;border-radius:8px;background:rgba(255,255,255,.05)}

.home-news-icon img{width:25px;height:25px;object-fit:contain}

.home-news-icon.green{background:rgba(58,216,138,.12)}.home-news-icon.emerald{background:rgba(45,221,110,.12)}.home-news-icon.purple{background:rgba(154,100,237,.14)}

.home-news-item div{display:grid;gap:3px;min-width:0}

.home-news-item b{color:#f0effb;font-size:8px}

.home-news-item p{margin:0;color:#a0a9bf;font-size:7px;line-height:1.45}

.home-news-item small{color:#6fdb92;font-size:6px;font-weight:900;letter-spacing:.75px}

.home-quick-section{padding-top:1px}

.home-quick-section .home-section-heading{margin-bottom:9px}

.home-quick-section .home-section-kicker{color:#76e99a}

.home-quick-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}

.home-quick-card{display:flex;align-items:center;gap:9px;min-width:0;min-height:69px;padding:9px 11px;border:1px solid rgba(145,157,199,.15);border-radius:10px;background:#12192a;text-decoration:none;transition:transform .18s,border-color .18s}

.home-quick-card:hover{transform:translateY(-2px);border-color:rgba(140,122,225,.42)}

.home-quick-card.purple{background:linear-gradient(115deg,rgba(82,49,141,.3),#15182a)}

.home-quick-card.blue{background:linear-gradient(115deg,rgba(39,91,152,.28),#141b2d)}

.home-quick-card.violet{background:linear-gradient(115deg,rgba(101,64,157,.27),#17182d)}

.home-quick-card.emerald{background:linear-gradient(115deg,rgba(31,111,70,.25),#142028)}

.home-quick-icon{display:grid;place-items:center;width:33px;height:33px;flex:none;border-radius:8px;background:rgba(255,255,255,.055)}

.home-quick-icon img{width:27px;height:27px;object-fit:contain}

.home-quick-card>span:nth-child(2){display:grid;gap:3px;min-width:0}

.home-quick-card b{color:#edeffc;font-size:8px}

.home-quick-card small{color:#969fb6;font-size:7px;line-height:1.45}

.home-quick-card i{margin-left:auto;color:#939bb3;font-size:12px;font-style:normal}

.home-projects-panel{min-width:0;padding:14px;border:1px solid rgba(143,157,199,.17);border-radius:12px;background:linear-gradient(145deg,#131a2a,#0f1523)}

.home-project-status{min-height:12px;margin:0 0 8px;color:#8994af;font-size:8px}

.home-project-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}

.home-project-card{display:flex;gap:9px;min-width:0;padding:8px;border:1px solid rgba(145,157,199,.13);border-radius:9px;background:rgba(8,13,23,.45);text-decoration:none}

.home-project-card:hover{border-color:rgba(117,214,151,.35);background:rgba(19,42,38,.48)}

.home-project-card img,.home-project-placeholder{width:48px;height:48px;flex:none;object-fit:cover;border-radius:7px;background:#18243a}

.home-project-copy{display:grid;align-content:center;gap:3px;min-width:0}

.home-project-copy b{overflow:hidden;color:#f0f2ff;font-size:8px;text-overflow:ellipsis;white-space:nowrap}

.home-project-copy p{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin:0;color:#a0a8bd;font-size:7px;line-height:1.4}

.home-project-copy small{color:#69df94;font-size:7px;font-weight:850}

.home-community-stack{display:grid;gap:9px}

.home-community-panel{position:relative;overflow:hidden;padding:15px;border:1px solid rgba(145,108,222,.26);border-radius:12px;background:radial-gradient(ellipse at 90% 0%,rgba(135,80,219,.2),transparent 52%),linear-gradient(145deg,#211b3a,#14182a)}

.home-community-symbol{display:grid;place-items:center;width:31px;height:31px;margin-bottom:8px;border-radius:8px;background:rgba(139,99,222,.14)}

.home-community-symbol img{width:25px;height:25px;object-fit:contain}

.home-community-panel h2{margin:6px 0;color:#f6f1ff;font-size:14px}

.home-community-panel p{margin:0 0 10px;color:#aaa6bf;font-size:8px;line-height:1.55}

.home-community-panel a,.home-community-note a{color:#c4a9ff;font-size:8px;font-weight:900;text-decoration:none}

.home-community-note{display:flex;gap:9px;padding:12px;border:1px solid rgba(74,205,127,.18);border-radius:10px;background:linear-gradient(135deg,#102b29,#15182a)}

.home-community-note-icon{display:grid;place-items:center;width:30px;height:30px;flex:none;border-radius:8px;background:rgba(79,219,134,.12);color:#87efa5}

.home-community-note b{color:#e9fff0;font-size:8px}

.home-community-note p{margin:4px 0;color:#9cb2a6;font-size:7px;line-height:1.45}

@media(prefers-reduced-motion:reduce){.home-showcase-card,.home-quick-card,.home-hero-primary{transition:none!important}}

.home-hero-callout-secondary{display:grid;gap:2px}

.home-hero-callout-secondary strong{color:#b9a7ff;font-size:8px}

.home-wallet-card,.home-xp-card{box-shadow:0 12px 30px rgba(0,0,0,.16),inset 0 1px rgba(255,255,255,.025)}

.home-daily-card{box-shadow:0 13px 36px rgba(24,173,83,.11),inset 0 1px rgba(255,255,255,.07)}

.home-showcase-card:before{
 content:"";
 position:absolute;inset:0;z-index:-1;border-radius:inherit;
 background:linear-gradient(90deg,rgba(8,12,25,.94) 0%,rgba(9,13,27,.72) 54%,rgba(10,14,26,.2) 100%),linear-gradient(0deg,rgba(7,9,19,.45),transparent 78%);
}

.home-showcase-card .home-showcase-icon{
 width:37px;height:37px;
 border-color:rgba(255,255,255,.13);
 background:rgba(9,14,27,.54);
 box-shadow:0 5px 13px rgba(0,0,0,.17);
 backdrop-filter:blur(6px);
}

.home-showcase-card strong{
 max-width:95%;
 font-size:12px;
 text-shadow:0 2px 8px rgba(0,0,0,.55);
}

.home-showcase-card p{
 max-width:95%;
 color:#e0e2ec;
 font-size:8px;
 text-shadow:0 2px 7px rgba(0,0,0,.7);
}

.home-showcase-action{
 background:rgba(37,45,80,.68);
 border-color:rgba(209,198,255,.3);
 box-shadow:0 4px 13px rgba(0,0,0,.15);
}

.home-feature-news-row{gap:13px}

.home-news-item{padding:10px 0}

.home-news-item b{font-size:9px}

.home-news-item p{font-size:8px}

html[data-theme="light"] .tab-page .panel,html[data-theme="light"] .hub-section,html[data-theme="light"] .coming-page,html[data-theme="light"] .skin-editor-shell,html[data-theme="light"] .creator-intake-card,html[data-theme="light"] .creator-live-panel,html[data-theme="light"] .home-projects-panel,html[data-theme="light"] .home-announcements,html[data-theme="light"] .home-wallet-card,html[data-theme="light"] .home-xp-card,html[data-theme="light"] .home-quick-card,html[data-theme="light"] .home-showcase-card{
 background-color:#fff;color:#172033;border-color:#d7deeb;box-shadow:0 9px 26px rgba(25,39,65,.06)
}

html[data-theme="light"] .tab-page h2,html[data-theme="light"] .tab-page h3,html[data-theme="light"] .home-section-heading h2,html[data-theme="light"] .home-project-copy b,html[data-theme="light"] .home-showcase-card strong{color:#172033}

html[data-theme="light"] .tab-page p,html[data-theme="light"] .home-showcase-card p,html[data-theme="light"] .home-project-copy p,html[data-theme="light"] .home-project-status,html[data-theme="light"] .home-quick-card small{color:#596780}

html[data-theme="light"] .home-news-item b,html[data-theme="light"] .home-quick-card b{color:#26344c}

html[data-theme="light"] .home-project-card{background:#f7f9fd;border-color:#d8e0ed}

html[data-theme="light"] .home-project-card:hover{background:#edf8f0}

html[data-theme="light"] .home-community-note{background:#edf8f2;border-color:#c8e7d2}

html[data-theme="light"] .home-community-note b{color:#1b5735}

html[data-theme="emerald"] .home-xp-card{background:linear-gradient(145deg,#12362e,#101d26);border-color:rgba(73,212,151,.24)}

html[data-theme="ender"] .home-daily-card{border-color:rgba(122,218,153,.35)}

html[data-theme="ender"] .home-xp-card{background:radial-gradient(ellipse at 88% 10%,rgba(154,84,242,.28),transparent 56%),linear-gradient(145deg,#251b43,#151326)}

html[data-theme="light"] .home-wallet-card,html[data-theme="light"] .home-xp-card,html[data-theme="light"] .home-announcements,html[data-theme="light"] .home-projects-panel,html[data-theme="light"] .home-community-note{background:#fff!important;border-color:#d7deeb;color:#172033}

html[data-theme="light"] .home-wallet-main strong,html[data-theme="light"] .home-xp-main strong,html[data-theme="light"] .home-announcements h2,html[data-theme="light"] .home-announcements b,html[data-theme="light"] .home-projects-panel h2,html[data-theme="light"] .home-project-copy b,html[data-theme="light"] .home-community-note b{color:#172033}

html[data-theme="light"] .home-wallet-main span,html[data-theme="light"] .home-xp-caption,html[data-theme="light"] .home-announcements p,html[data-theme="light"] .home-project-copy p,html[data-theme="light"] .home-community-note p{color:#65728a}

html[data-theme="light"] .home-xp-track{background:#e7eaf2}

html[data-theme="light"] .home-xp-caption b{color:#8052cb}

html[data-theme="light"] .home-news-item{border-color:#e4e8f0}

html[data-theme="light"] .home-project-placeholder{background:#e6ebf3}
```

## Home scene rendering / slideshow JavaScript

```js
const heroSceneRoot=$("page-home")?.querySelector(".home-hero-banner");
document.querySelectorAll("[data-hero-scene]").forEach((button,index)=>{
 button.addEventListener("click",()=>{
  const scene=button.dataset.heroScene;
  if(!heroSceneRoot||!["fortress","portal","night"].includes(scene))return;
  heroSceneRoot.dataset.scene=scene;
  document.querySelectorAll("[data-hero-scene]").forEach((dot,dotIndex)=>{
   const active=dot===button;
   dot.classList.toggle("is-active",active);
   dot.setAttribute("aria-pressed",String(active));
  });
  const count=$("homeHeroSceneCount");
  if(count)count.textContent=String(index+1).padStart(2,"0")+" / 03";
 });
});
```

## Reward and home artwork references

- `https://blockrender.dev/render/block/emerald_block.png?size=512`
- `https://blockrender.dev/render/item/emerald.png?size=128`
- `https://blockrender.dev/render/item/emerald.png?size=512`
- `https://blockrender.dev/render/item/emerald_block.png?size=128`
- `https://blockrender.dev/render/item/enchanted_book.png?size=128`
- `https://blockrender.dev/render/item/grass_block.png?size=128`
- `https://blockrender.dev/render/item/iron_pickaxe.png?size=128`
- `https://blockrender.dev/render/item/lantern.png?size=256`
- `https://blockrender.dev/render/item/spyglass.png?size=128`
- `https://blockrender.dev/render/item/writable_book.png?size=128`
- `https://blockrender.dev/render/item/writable_book.png?size=256`
