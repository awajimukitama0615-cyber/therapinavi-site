{
const SHOPS=[
 {id:'harmonia',name:'Harmonia(ハルモニア)',area:'大阪市内',pref:'osaka',type:['ルーム'],price:'80分 18,000円〜(ルーム代込み)',hours:'12:00〜24:00(最終受付21:30)',text:'ハーブティーで一息ついてから始まる、完全個室のオイルトリートメント。長めのコースほどお得です。',plan:'premium',kind:'seiyaku',sample:false,page:'shop-harmonia.html',img:'img/harmonia-room.jpg',thumbs:['img/harmonia-tea.jpg']},
 {id:'athena',name:'アテナ',area:'大阪市内',pref:'osaka',type:['出張','ルーム'],price:'料金は店舗ページで',hours:'完全予約制',text:'女性専用のアロマオイルマッサージ。施術前に希望や苦手な箇所を確認し、お好みに合わせます。',plan:'premium',kind:'seiyaku',sample:false,page:'shop-athena.html',img:'img/athena-treatment.jpg',thumbs:['img/athena-back.jpg']},
 {id:'aphrodite',name:'アフロディーテ',area:'徳島',pref:'tokushima',type:['出張'],price:'料金は店舗ページで',hours:'完全予約制',text:'徳島のホテルやご自宅に伺う、女性専用の出張オイルマッサージ。施術の前に希望や苦手な箇所を確認し、お好みに合わせて全身をほぐします。',plan:'premium',kind:'seiyaku',sample:false,page:'shop-aphrodite.html',img:'img/aphrodite-hotel.jpg',thumbs:['img/aphrodite-home.jpg']}
];
const RANK={premium:0,standard:1,light:2,free:3};
const PLAN_NAME={premium:'プレミアム',standard:'スタンダード',light:'ライト',free:'無料掲載'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KIND={todoke:'届出済み',seiyaku:'性的サービスなし'};
const kindTag=s=>s.kind?`<span class="kind ${s.kind}">${KIND[s.kind]}</span>`:'';
const tags=s=>`${s.plan==='premium'?'<span class="pr">PR</span>':''}${kindTag(s)}<span class="tag">${esc(s.area)}</span>${s.type.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}${s.video?'<span class="tag vid">動画あり</span>':''}${s.sample?'<span class="sample">サンプル</span>':''}`;
const card=s=>{
 const link=s.page?`<a class="btn" href="${esc(s.page)}">お店を見る</a>`:`<span class="btn ghost" aria-disabled="true">お店を見る</span>`;
 if(s.plan==='light')return `<article class="card light"><div class="ph sm"><span style="position:relative">${esc(s.name)}</span></div><div class="body"><div class="tags">${tags(s)}</div><p>${esc(s.text)}</p><p><strong>${esc(s.price)}</strong> ・ ${esc(s.hours)}</p></div></article>`;
 const strip=s.plan==='premium'?`<div class="strip">${(s.thumbs||[]).map(t=>`<img src="${esc(t)}" alt="">`).join('')}${s.video?'<span class="play" aria-label="動画あり">▶ 動画</span>':''}</div>`:'';
 return `<article class="card ${s.plan}"><div class="ph">${s.img?`<img src="${esc(s.img)}" alt="">`:''}<span style="position:relative">${esc(s.name)}</span>${strip}</div><div class="body"><div class="tags">${tags(s)}</div><p>${esc(s.text)}</p><p><strong>${esc(s.price)}</strong> ・ ${esc(s.hours)}</p><div style="margin-top:auto;padding-top:8px">${link}</div></div></article>`;
};
const textRow=s=>`<li><b>${esc(s.name)}</b>${kindTag(s)}<span>${esc(s.area)} ・ ${s.type.map(esc).join('・')} ・ ${esc(s.hours)}</span>${s.sample?'<span class="sample">サンプル</span>':''}<a href="${esc(s.url||'#')}">公式サイト</a></li>`;
const filter=(pref,type,kind)=>SHOPS.filter(s=>(!pref||pref==='all'||s.pref===pref)&&(!type||type==='all'||s.type.includes(type))&&(!kind||kind==='all'||s.kind===kind));
window.PORTAL={SHOPS,card,textRow,PLAN_NAME,list(pref,type,kind){return filter(pref,type,kind).filter(s=>s.plan!=='free').sort((a,b)=>RANK[a.plan]-RANK[b.plan])},free(pref,type,kind){return filter(pref,type,kind).filter(s=>s.plan==='free')}};

const head=document.getElementById('site-header');
if(head)head.innerHTML=`<header><div class="wrap"><a class="logo" href="index.html">セラピナビ<small>女性のためのオイルマッサージ検索</small></a><nav aria-label="メニュー"><a href="index.html">トップ</a><a href="osaka.html">お店を探す</a><a href="guide-first.html">はじめての方へ</a><a href="keisai.html">掲載をご希望の店舗様</a></nav></div></header>`;
const foot=document.getElementById('site-footer');
if(foot)foot.innerHTML=`<div class="wrap"><p class="notice18">18歳未満の方はご利用いただけません。</p><p>掲載店はすべて書類を確認したお店です。「届出済み」は届出確認書を、「性的サービスなし」は性的なサービスを行わない旨の誓約書をいただいたお店です。体への効果を約束するものではありません。有料掲載のお店は、掲載プランの順に上から表示しています。「PR」は広告枠です。</p><p><a href="area-osaka.html">大阪のお店</a> ・ <a href="area-tokushima.html">徳島のお店</a> ・ <a href="guide-first.html">はじめての方へ</a> ・ <a href="guide-hotel.html">ホテルで頼むとき</a> ・ <a href="guide-male-therapist.html">男性セラピストが不安な方へ</a> ・ <a href="guide-price.html">料金の目安</a></p><p><a href="keisai.html">掲載のご案内</a> ・ <a href="https://www.instagram.com/therapinavi/" rel="noopener">Instagram</a> ・ お問い合わせ:<a href="mailto:therapinavi.jp@outlook.jp">therapinavi.jp@outlook.jp</a></p><p>運営:セラピナビ運営事務局</p></div>`;

const gate=document.getElementById('gate');
if(gate){
 let ok=false;try{ok=sessionStorage.getItem('age-ok')==='1'}catch(e){}
 if(!ok)gate.hidden=false;
 document.getElementById('gate-yes').addEventListener('click',()=>{try{sessionStorage.setItem('age-ok','1')}catch(e){}gate.hidden=true});
 document.getElementById('gate-no').addEventListener('click',()=>{gate.querySelector('p').textContent='18歳未満の方はご利用いただけません。'});
}
}
