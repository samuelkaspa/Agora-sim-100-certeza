// ===== STATE =====
const completed = new Set(['g1']); // g1 is unlocked from start
let currentScreen = 'title';
const unlockOrder = ['g1','g2','g3','g4','g5','g6','g7'];

// ===== PARTICLES =====
function makeParticles(){
  const container = document.getElementById('particles');
  const items = ['🌸','💕','✨','🌷','💎','⭐','🍀','🌸','💖'];
  for(let i=0;i<22;i++){
    const p = document.createElement('div');
    p.className='particle';
    p.textContent=items[Math.floor(Math.random()*items.length)];
    p.style.left=Math.random()*100+'%';
    p.style.animationDuration=(8+Math.random()*14)+'s';
    p.style.animationDelay=(Math.random()*10)+'s';
    p.style.fontSize=(0.7+Math.random()*1.0)+'rem';
    container.appendChild(p);
  }
}
makeParticles();

// ===== NAVIGATION =====
function showScreen(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById('screen-'+id).classList.add('active');
  const showBack = (id!=='title' && id!=='hub');
  document.getElementById('backBtn').classList.toggle('show', showBack);
  currentScreen = id;
}
function goHub(){
  showScreen('hub');
  updateHub();
}
function goTo(id){
  showScreen(id);
  if(id==='g1') initStory();
  if(id==='g2') initRoleta();
  if(id==='g3') initHeart();
  if(id==='g4') initQuiz();
  if(id==='g5') initCraft();
  if(id==='g6') initStars();
  if(id==='g7') initLetter();
}
function tryCard(id){
  const card = document.getElementById('card-'+id);
  if(card.classList.contains('locked')){
    showNotif('complete o capítulo anterior primeiro! 🔒','fail');
    return;
  }
  goTo(id);
}
function startGame(){
  showScreen('hub');
  updateHub();
}
function updateHub(){
  const total = unlockOrder.length;
  const done  = unlockOrder.filter(id=>completed.has(id)).length;
  document.getElementById('mainProgress').style.width=(done/total*100)+'%';
  document.getElementById('progressText').textContent=done+'/'+total;
  unlockOrder.forEach((id,i)=>{
    const card=document.getElementById('card-'+id);
    if(!card) return;
    const isCompleted = completed.has(id);
    const isUnlocked  = i===0 || completed.has(unlockOrder[i-1]);
    card.classList.toggle('completed', isCompleted);
    card.classList.toggle('locked', !isUnlocked);
    card.querySelector('.lock-badge').style.display = (!isUnlocked)?'block':'none';
  });
}
function completeMinigame(id){
  completed.add(id);
  const idx = unlockOrder.indexOf(id);
  if(idx<unlockOrder.length-1){
    const nextId = unlockOrder[idx+1];
    showNotif('🎉 '+getCardTitle(nextId)+' desbloqueado!','love');
  }
  updateHub();
}
function getCardTitle(id){
  const titles={g1:'história',g2:'roleta',g3:'coração',g4:'quiz',g5:'crafting',g6:'estrelas',g7:'carta'};
  return titles[id]||id;
}

// ===== NOTIFICATION =====
function showNotif(msg, type='love'){
  const n=document.getElementById('notif');
  n.textContent=msg;
  n.className='notif show '+type;
  setTimeout(()=>n.classList.remove('show'),3200);
}

// ===== G1: STORY =====
const storyLines=[
  {name:'Ketlly 🌸',text:'oi!! vi seu vídeo e achei muito engraçado ahahah 😊',speaker:'ket'},
  {name:'eu 💙',text:'oi!! que feliz que achou hahah, sou meio idiota mesmo 😅 mas obrigado!!',speaker:'me'},
  {name:'eu 💙',text:'ei, você joga Minecraft? tenho um servidor lá, rola de entrar?',speaker:'me'},
  {name:'Ketlly 🌸',text:'jogo sim!! manda o ip, vou entrar 🥰',speaker:'ket'},
  {name:'narrador ✨',text:'e assim começou... dias jogando juntos, construindo casas, fazendo zoológico, enchendo de cachorrinhos 🐾',speaker:'narr'},
  {name:'narrador ✨',text:'ela ficou afk um dia... e aí veio o plano 😈',speaker:'narr'},
  {name:'eu 💙',text:'*prendeu a Ketlly em uma prisão de obsidiana enquanto estava afk* 😈😂',speaker:'me'},
  {name:'Ketlly 🌸',text:'??? POR QUE TÔ PRESA??? O QUE FOI ISSO KKKKKKK',speaker:'ket'},
  {name:'eu 💙',text:'hahahahahaha entrou no servidor e já vai sendo presa rs',speaker:'me'},
  {name:'eu 💙',text:'desculpa bb 🥰 pode sair agora',speaker:'me'},
  {name:'Ketlly 🌸',text:'...bb?? 😳💕',speaker:'ket'},
  {name:'narrador ✨',text:'e a partir daí... só foi melhorando 🌸 o "bb" abriu uma porta que nem o mais robusto portão de ferro fechava',speaker:'narr'},
];
let storyIdx=0;
function initStory(){storyIdx=0;renderStory();}
function renderStory(){
  const line=storyLines[storyIdx];
  const box=document.getElementById('storyText');
  const isNarr=line.speaker==='narr';
  const isMe  =line.speaker==='me';
  const color = isNarr?'var(--gold)':(isMe?'var(--blue)':'var(--pink)');
  const bg    = isNarr?'linear-gradient(135deg,#fffbf0,#fff8e0)':(isMe?'linear-gradient(135deg,#f0f5fa,#e8f0f8)':'linear-gradient(135deg,#fef0f5,#fbd0e0)');
  box.innerHTML=`
    <div class="dialogue-box" style="background:${bg};border-color:${color}">
      <div class="dialogue-name" style="color:${color}">${line.name}</div>
      <div class="dialogue-text">${line.text}</div>
    </div>`;
  const btn=document.getElementById('storyBtn');
  btn.textContent = storyIdx<storyLines.length-1 ? 'próximo 💕' : 'concluir! ✨';
}
function nextStory(){
  if(storyIdx<storyLines.length-1){storyIdx++;renderStory();}
  else{
    completeMinigame('g1');
    showNotif('💕 capítulo 1 completo! roleta desbloqueada!','love');
    goHub();
  }
}

// ===== G2: ROLETA =====
const flerts=[
  {text:'quando você disse "oi" no TikTok você mudou tudo sem nem saber... que mensagem pequena que abriu um mundo grande 🌸',emojis:'💕🌸💕'},
  {text:'você afk era minha oportunidade de te pregar peça, mas no fundo eu só queria que você voltasse logo pra continuar construindo comigo 🏠',emojis:'😅💙🏠'},
  {text:'os cachorrinhos do nosso zoológico foram os primeiros que cuidamos juntos... e eu quis cuidar de você também desde então 🐾',emojis:'🐾💕🌸'},
  {text:'quando eu te chamei de "bb" pela primeira vez meu coração disparou esperando sua resposta... que alívio quando veio com coração 💗',emojis:'💗😳✨'},
  {text:'nossa casa no Minecraft tem paredes de blocos, mas o que a mantém de pé é todo o carinho que a gente construiu juntos 🏡',emojis:'🏡💕🌷'},
  {text:'cada diamante que a gente achou junto eu pensei: isso aqui é menos valioso do que essa pessoa ao meu lado 💎',emojis:'💎💙💕'},
  {text:'você confusa saindo da prisão de obsidiana foi a coisa mais fofa que eu já vi. valeu muito a pena a traquinagem 😂💕',emojis:'😂🧱💕'},
];
let roletaUsed=[];
let roletaSpinning=false;
let roletaAngle=0;
let roletaDone=0;

function initRoleta(){
  roletaUsed=[];
  roletaDone=0;
  document.getElementById('flertCard').classList.remove('show');
  updateFlertDots();
  document.getElementById('roletaStatus').textContent='gire para ver um momento especial! ✨';
  document.getElementById('roletaBtn').disabled=false;
}
function updateFlertDots(){
  const d=document.getElementById('flertDots');
  d.innerHTML='';
  for(let i=0;i<flerts.length;i++){
    const dot=document.createElement('div');
    dot.className='flert-dot'+(i<roletaDone?' seen':'');
    d.appendChild(dot);
  }
}
function spinRoleta(){
  if(roletaSpinning) return;
  if(roletaDone>=flerts.length){
    showNotif('você viu todos os momentos! 🌸','love');
    return;
  }
  roletaSpinning=true;
  document.getElementById('roletaBtn').disabled=true;
  document.getElementById('flertCard').classList.remove('show');

  const available=flerts.map((_,i)=>i).filter(i=>!roletaUsed.includes(i));
  const chosen=available[Math.floor(Math.random()*available.length)];
  roletaUsed.push(chosen);
  roletaDone++;

  const spins=5+Math.floor(Math.random()*4);
  const target=roletaAngle+spins*360+(chosen/flerts.length)*360;
  const el=document.getElementById('roleta');
  const dur=2800;
  const start=performance.now();
  const startA=roletaAngle;

  function animate(now){
    const t=Math.min((now-start)/dur,1);
    const ease=1-Math.pow(1-t,4);
    roletaAngle=startA+(target-startA)*ease;
    el.style.transform=`rotate(${roletaAngle}deg)`;
    if(t<1){requestAnimationFrame(animate);}
    else{
      roletaAngle=target%360;
      el.style.transform=`rotate(${roletaAngle}deg)`;
      roletaSpinning=false;
      showFlert(chosen);
      updateFlertDots();
      if(roletaDone>=flerts.length){
        document.getElementById('roletaStatus').textContent='você viu todos os momentos! 🌸💕';
        document.getElementById('roletaBtn').textContent='completou! ✨';
        document.getElementById('roletaBtn').disabled=true;
        setTimeout(()=>{ completeMinigame('g2'); goHub(); },2000);
      } else {
        document.getElementById('roletaBtn').disabled=false;
        document.getElementById('roletaStatus').textContent=(flerts.length-roletaDone)+' momentos restantes 💕';
      }
    }
  }
  requestAnimationFrame(animate);
}
function showFlert(i){
  const f=flerts[i];
  document.getElementById('flertText').textContent=f.text;
  document.getElementById('flertEmojis').textContent=f.emojis;
  document.getElementById('flertCard').classList.add('show');
}

// ===== G3: CORAÇÃO =====
const heartPattern=[
  0,1,0,0,0,1,0,
  1,1,1,0,1,1,1,
  1,1,1,1,1,1,1,
  1,1,1,1,1,1,1,
  0,1,1,1,1,1,0,
  0,0,1,1,1,0,0,
  0,0,0,1,0,0,0,
];
let heartClicked=0;
let totalHeartBlocks=0;

function initHeart(){
  heartClicked=0;
  totalHeartBlocks=heartPattern.filter(x=>x).length;
  const grid=document.getElementById('heartGrid');
  grid.innerHTML='';
  heartPattern.forEach((v,i)=>{
    const b=document.createElement('div');
    b.className='mc-block '+(v?'clickable empty':'empty');
    if(v){
      b.onclick=()=>clickBlock(b);
      b.dataset.target='1';
    }
    grid.appendChild(b);
  });
  document.getElementById('blockCount').textContent='0/'+totalHeartBlocks;
  document.getElementById('heartCompleteBtn').style.display='none';
}
function clickBlock(b){
  if(b.classList.contains('red')||b.classList.contains('pink-b')) return;
  b.classList.add('clicked');
  heartClicked++;
  const ratio=heartClicked/totalHeartBlocks;
  b.classList.remove('empty');
  b.classList.add(ratio>0.5?'red':'pink-b');
  b.textContent='';
  document.getElementById('blockCount').textContent=heartClicked+'/'+totalHeartBlocks;
  if(heartClicked>=totalHeartBlocks){
    document.getElementById('heartCompleteBtn').style.display='block';
    showNotif('💕 coração completo! você construiu com amor!','love');
  }
}
function completeHeart(){
  completeMinigame('g3');
  showNotif('💖 o coração de blocos está feito! quiz desbloqueado!','love');
  goHub();
}

// ===== G4: QUIZ =====
const quizData=[
  {
    q:'Como a Ketlly me encontrou?',
    opts:['viu um vídeo meu no TikTok','eu postei uma foto no insta','um amigo nos apresentou','a gente estava no mesmo servidor'],
    correct:0,
    reaction:'isso mesmo! ela me encontrou pelo meu jeito no TikTok, sem eu postar nada especial 🌸',
    hint:'a gente nunca postou nenhum vídeo juntos... ela me achou pelo que eu era, não pelo que eu postava 💕 pensa no começo de tudo!'
  },
  {
    q:'Por que a Ketlly me chamou de atenção? O que ela viu em mim?',
    opts:['achou minha conta famosa','gostou do meu jeito, meu caráter mesmo','viu que eu jogava Minecraft','me achou bonito nas fotos'],
    correct:1,
    reaction:'exatamente! foi pelo meu jeito, meu caráter. ela me escolheu pelo que eu sou de verdade 💙',
    hint:'a gente nunca se conheceu por fama ou aparência... foi algo muito mais bonito que isso 🌸 o que faz uma pessoa se aproximar de verdade?'
  },
  {
    q:'O que a gente construiu primeiro junto no Minecraft?',
    opts:['lutamos contra o Ender Dragon','mineramos em cavernas profundas','casas e um zoológico com cachorrinhos','um castelo gigante'],
    correct:2,
    reaction:'isso mesmo! casas, zoológico e cachorrinhos foram os primeiros projetos nossos 🐾',
    hint:'pensa no começo, nas coisas simples que a gente fez... nada de batalhas épicas, foi algo muito mais fofo 🐾'
  },
  {
    q:'O que eu fiz enquanto ela estava afk?',
    opts:['decorei a casa dela de surpresa','deixei um bilhete fofo','prendi ela numa prisão de obsidiana','fui dormir e esqueci dela logada'],
    correct:2,
    reaction:'hahaha sim! a obsidiana foi genial 😂 ela voltou totalmente confusa e eu morrendo de rir',
    hint:'obsidiana é o bloco mais resistente do Minecraft... e eu usei isso a meu favor de um jeito muito malvado rs 😈🧱'
  },
  {
    q:'Qual foi a palavra que abriu as portas do nosso coração?',
    opts:['"oi"','"linda"','"bb"','"saudade"'],
    correct:2,
    reaction:'o "bb" saiu do coração antes de passar pelo cérebro... e mudou tudo 💕',
    hint:'foi uma palavra carinhosa, íntima, que escapou naturalmente... pequena mas com um peso enorme no momento certo 💕'
  },
  {
    q:'Como ficou a nossa história depois do "bb"?',
    opts:['ficou estranha por uns dias','ela ignorou e ficou quieta','só foi melhorando a cada dia','a gente parou de jogar'],
    correct:2,
    reaction:'só foi melhorando! como toda boa história de amor deve ser 🌸💕',
    hint:'quando duas pessoas se gostam de verdade, o tempo só faz bem... lembra como você se sentiu depois daquele momento? 🌸'
  },
];
let quizIdx=0, quizScore=0;
function initQuiz(){quizIdx=0;quizScore=0;renderQuiz();}
function renderQuiz(){
  const q=quizData[quizIdx];
  document.getElementById('quizCounter').textContent='pergunta '+(quizIdx+1)+' de '+quizData.length+' 🌸';
  document.getElementById('quizScore').textContent='pontos: '+quizScore+' ⭐';
  document.getElementById('quizQ').textContent=q.q;
  // clear hint
  const hintEl=document.getElementById('quizHint');
  if(hintEl){hintEl.style.display='none';hintEl.textContent='';}
  const opts=document.getElementById('quizOpts');
  opts.innerHTML='';
  q.opts.forEach((o,i)=>{
    const btn=document.createElement('div');
    btn.className='quiz-opt';
    btn.innerHTML='<span style="color:var(--rose);font-weight:800">'+(i===0?'A':i===1?'B':i===2?'C':'D')+')</span> '+o;
    btn.onclick=()=>answerQuiz(i,btn,q);
    opts.appendChild(btn);
  });
  document.getElementById('quizNextBtn').style.display='none';
}
function answerQuiz(i,el,q){
  document.querySelectorAll('.quiz-opt').forEach(o=>o.onclick=null);
  document.querySelectorAll('.quiz-opt')[q.correct].classList.add('correct');
  const hintEl=document.getElementById('quizHint');
  if(i===q.correct){
    quizScore++;
    if(hintEl){hintEl.style.display='none';}
    showNotif('✨ '+q.reaction,'love');
  } else {
    el.classList.add('wrong');
    // show inline hint
    if(hintEl){
      hintEl.textContent='💡 dica: '+q.hint;
      hintEl.style.display='block';
    }
    showNotif('ops! '+q.hint,'fail');
  }
  document.getElementById('quizScore').textContent='pontos: '+quizScore+' ⭐';
  document.getElementById('quizNextBtn').style.display='block';
  const nextBtn=document.getElementById('quizNextBtn');
  nextBtn.textContent = quizIdx<quizData.length-1 ? 'próxima pergunta 💫' : 'ver resultado! 🌸';
}
function nextQuiz(){
  quizIdx++;
  if(quizIdx<quizData.length){renderQuiz();}
  else{
    const opts=document.getElementById('quizOpts');
    opts.innerHTML='';
    const hintEl=document.getElementById('quizHint');
    if(hintEl) hintEl.style.display='none';
    document.getElementById('quizQ').textContent='você fez '+quizScore+' de '+quizData.length+' pontos! '+
      (quizScore>=5?'incrível, você conhece a nossa história de cor! 💕':'não importa o score, o que importa é que a história é linda e real! 🌸');
    document.getElementById('quizNextBtn').textContent='concluir! ✨';
    document.getElementById('quizNextBtn').onclick=()=>{completeMinigame('g4');showNotif('🎉 quiz completo! crafting desbloqueado!','love');goHub();};
  }
}

// ===== G5: CRAFT =====
const craftRecipes=[
  {
    name:'Lar Doce Lar',emoji:'🏠',
    items:{4:'🌲',1:'🧱',3:'🧱',5:'🧱',6:'🧱',7:'🧱',8:'🧱'},
    story:'nossa primeira casa, construída com amor e muita madeira torta 🏠💕'
  },
  {
    name:'Cachorrinho',emoji:'🐾',
    items:{0:'🦴',4:'🐺',8:'🦴'},
    story:'os cachorrinhos que a gente criou juntos no zoológico 🐾💕'
  },
  {
    name:'Diamante de Amor',emoji:'💎',
    items:{1:'⛏️',4:'💎',7:'💕'},
    story:'cada diamante que achamos valeu mais por estar do seu lado 💎💕'
  },
];
let craftSlots=Array(9).fill(null);
let craftRecipesDone=0;

function initCraft(){
  craftSlots=Array(9).fill(null);
  craftRecipesDone=0;
  renderCraftStep();
}

function renderCraftStep(){
  const recipe=craftRecipes[craftRecipesDone];
  craftSlots=Array(9).fill(null);

  // status
  document.getElementById('craftStatus').textContent=
    'receita '+(craftRecipesDone+1)+' de '+craftRecipes.length+': '+recipe.name;
  document.getElementById('craftResult').textContent='❓';
  document.getElementById('craftHint').classList.remove('show');
  document.getElementById('craftCompleteBtn').style.display='none';

  // build inventory with only needed items (with labels)
  const inv=document.getElementById('craftInventory');
  inv.innerHTML='<div style="font-size:0.8rem;font-weight:800;color:var(--rose);width:100%;text-align:center;margin-bottom:4px">clique em um item abaixo, depois clique no slot correto ✨ (os slots acendem em verde!)</div>';
  const uniqueItems=[...new Set(Object.values(recipe.items))];
  uniqueItems.forEach(item=>{
    const d=document.createElement('div');
    d.className='inv-item';
    d.textContent=item;
    d.style.position='relative';
    d.onclick=()=>selectCraftItem(item,d);
    inv.appendChild(d);
  });

  renderCraftGrid();
  highlightNextSlot();
}

let selectedCraftItem=null;

function selectCraftItem(item, el){
  selectedCraftItem=item;
  // highlight selected
  document.querySelectorAll('.inv-item').forEach(d=>d.style.outline='none');
  el.style.outline='3px solid var(--rose)';
  showNotif('agora clique no slot verde ✨','love');
  highlightNextSlot();
}

function highlightNextSlot(){
  const recipe=craftRecipes[craftRecipesDone];
  // highlight empty required slots
  document.querySelectorAll('.craft-slot').forEach((s,i)=>{
    const needed=recipe.items[i];
    const filled=craftSlots[i];
    if(needed && !filled){
      s.style.boxShadow='0 0 0 3px #a8e8c4';
      s.style.borderColor='#7dd4a8';
    } else {
      s.style.boxShadow='';
      s.style.borderColor='';
    }
  });
}

function renderCraftGrid(){
  const recipe=craftRecipes[craftRecipesDone];
  const g=document.getElementById('craftGrid');
  g.innerHTML='';
  for(let i=0;i<9;i++){
    const s=document.createElement('div');
    const needed=recipe.items[i];
    const filled=craftSlots[i];
    s.className='craft-slot'+(filled?' has-item':'');
    s.textContent=filled||'';
    // show ghost hint of what goes here
    if(needed && !filled){
      s.style.opacity='0.95';
      s.dataset.hint=needed;
      // faint ghost emoji
      s.innerHTML=`<span style="opacity:0.22;font-size:1.6rem">${needed}</span>`;
    }
    s.onclick=()=>placeItem(i,s);
    g.appendChild(s);
  }
}

function placeItem(i,s){
  const recipe=craftRecipes[craftRecipesDone];
  const needed=recipe.items[i]||null;
  if(!selectedCraftItem){showNotif('escolha um item do inventário primeiro! 🌸','fail');return;}
  if(!needed){showNotif('esse slot fica vazio nessa receita 🌸','fail');return;}
  if(selectedCraftItem!==needed){
    showNotif('esse item não vai aqui... olha o fantasma no slot! 👀','fail');
    s.style.animation='shake 0.3s ease';
    setTimeout(()=>s.style.animation='',400);
    return;
  }
  craftSlots[i]=selectedCraftItem;
  s.textContent=selectedCraftItem;
  s.classList.add('has-item');
  s.innerHTML=selectedCraftItem;
  s.style.boxShadow='0 0 0 3px var(--pink)';
  setTimeout(()=>{s.style.boxShadow='';},600);
  checkRecipe();
  highlightNextSlot();
}

function checkRecipe(){
  const recipe=craftRecipes[craftRecipesDone];
  let match=true;
  for(let i=0;i<9;i++){
    const expected=recipe.items[i]||null;
    if(craftSlots[i]!==expected){match=false;break;}
  }
  if(match){
    document.getElementById('craftResult').textContent=recipe.emoji;
    document.getElementById('craftHint').textContent='✨ '+recipe.story;
    document.getElementById('craftHint').classList.add('show');
    document.getElementById('craftCompleteBtn').style.display='block';
    showNotif('🎉 você criou: '+recipe.name+'!','love');
    selectedCraftItem=null;
    document.querySelectorAll('.inv-item').forEach(d=>d.style.outline='none');
  }
}

function clearCraft(){
  craftSlots=Array(9).fill(null);
  selectedCraftItem=null;
  renderCraftGrid();
  document.getElementById('craftResult').textContent='❓';
  document.getElementById('craftHint').classList.remove('show');
  document.getElementById('craftCompleteBtn').style.display='none';
  document.querySelectorAll('.inv-item').forEach(d=>d.style.outline='none');
  highlightNextSlot();
}

function completeCraft(){
  craftRecipesDone++;
  if(craftRecipesDone>=craftRecipes.length){
    completeMinigame('g5');
    showNotif('🔨 todos os itens criados! estrelas desbloqueadas!','love');
    goHub();
  } else {
    showNotif('próxima receita: '+craftRecipes[craftRecipesDone].name+' ✨','love');
    renderCraftStep();
  }
}

// ===== G6: STARS =====
let starCount=0, starTimer=0, starInterval=null, starSpawnInterval=null, starActive=false;
const starWishes=['⭐','🌟','✨','💫','🌸','💕','🌷','💎','🍀'];

function initStars(){
  starCount=0; starTimer=20; starActive=false;
  document.getElementById('starCount').textContent='0';
  document.getElementById('starTimer').textContent='20';
  document.getElementById('starField').innerHTML='';
  document.getElementById('starStartBtn').style.display='block';
}
function startStars(){
  document.getElementById('starStartBtn').style.display='none';
  starActive=true; starCount=0; starTimer=20;
  starInterval=setInterval(()=>{
    starTimer--;
    document.getElementById('starTimer').textContent=starTimer;
    if(starTimer<=0){endStars();}
  },1000);
  starSpawnInterval=setInterval(spawnStar,700);
}
function spawnStar(){
  if(!starActive) return;
  const field=document.getElementById('starField');
  const s=document.createElement('div');
  s.className='falling-star';
  s.textContent=starWishes[Math.floor(Math.random()*starWishes.length)];
  s.style.left=Math.random()*90+'%';
  const dur=1.8+Math.random()*2;
  s.style.animationDuration=dur+'s';
  s.onclick=()=>{
    if(!starActive) return;
    starCount++;
    document.getElementById('starCount').textContent=starCount;
    s.textContent='💕';
    s.style.transform='scale(1.5)';
    setTimeout(()=>s.remove(),300);
    showNotif(['✨ +1 estrela!','🌸 que fofa!','💕 pegou!','🌟 sim!'][Math.floor(Math.random()*4)],'love');
  };
  field.appendChild(s);
  setTimeout(()=>{if(s.parentNode)s.remove();},dur*1000);
}
function endStars(){
  starActive=false;
  clearInterval(starInterval);
  clearInterval(starSpawnInterval);
  document.getElementById('starField').innerHTML='<div style="display:flex;align-items:center;justify-content:center;height:100%;font-family:Fredoka One,sans-serif;font-size:1.1rem;color:var(--rose);text-align:center;padding:20px">você pegou '+starCount+' estrelas! 🌟<br>cada uma é um desejo nosso 💕</div>';
  setTimeout(()=>{completeMinigame('g6');showNotif('🌟 estrelas coletadas! carta desbloqueada!','love');goHub();},2500);
}

// ===== G7: CARTA =====
const letterContent=`Ketlly,

você não sabe o quanto um "oi" simples pode mudar a vida de alguém.

Quando você apareceu no meu TikTok, eu nunca imaginei que aquilo levaria para casas no Minecraft, zoológicos cheios de cachorrinhos, e uma história tão bonita assim.

Te prendi na obsidiana porque eu queria que você ficasse. Nem que fosse por alguns blocos, naquele momentinho.

Quando eu te chamei de "bb"... saiu do coração antes de passar pelo cérebro. E quando você respondeu, eu soube.

Obrigado por cada tarde jogando juntos. Por cada cachorrinho que a gente criou. Por cada diamante que a gente achou lado a lado.

Essa aventura com você é a mais linda que eu já joguei.

Você é especial demais, bb. 🌸💕`;

function initLetter(){
  const el=document.getElementById('letterText');
  el.textContent='';
  let i=0;
  const chars=letterContent.split('');
  const interval=setInterval(()=>{
    if(i<chars.length){el.textContent+=chars[i++];}
    else clearInterval(interval);
  },18);
}
function finishStory(){
  completeMinigame('g7');
  showScreen('g10');
  setTimeout(triggerConfetti,500);
}

// ===== CONFETTI =====
function triggerConfetti(){
  const pieces=['🌸','💕','✨','🌷','💎','⭐','🐾','🏠','💙'];
  for(let i=0;i<40;i++){
    setTimeout(()=>{
      const c=document.createElement('div');
      c.className='confetti-piece';
      c.textContent=pieces[Math.floor(Math.random()*pieces.length)];
      c.style.left=Math.random()*100+'%';
      c.style.animationDuration=(2+Math.random()*3)+'s';
      c.style.animationDelay=(Math.random()*1.5)+'s';
      document.body.appendChild(c);
      setTimeout(()=>c.remove(),5000);
    },i*80);
  }
}
