const modal=document.querySelector('#modal'), input=document.querySelector('#modalInput'), title=document.querySelector('#modalTitle'), label=document.querySelector('#fieldLabel'), toastEl=document.querySelector('#toast');
let mode='group', toastTimer;
function toast(message){toastEl.textContent=message;toastEl.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toastEl.classList.remove('show'),2300)}
function openModal(nextMode){mode=nextMode;title.textContent=nextMode==='group'?'Créer un groupe':'Ajouter un événement';label.textContent=nextMode==='group'?'Nom du groupe':'Nom de l’événement';input.placeholder=nextMode==='group'?'Ex. : Famille':'Ex. : Anniversaire de Léa';input.value='';modal.showModal();setTimeout(()=>input.focus(),100)}
document.querySelector('#newGroupBtn').addEventListener('click',()=>openModal('group'));
document.querySelector('#newGroupTile').addEventListener('click',()=>openModal('group'));
document.querySelector('#addEventBtn').addEventListener('click',()=>openModal('event'));
document.querySelector('#modalForm').addEventListener('submit',e=>{
  if(e.submitter?.value!=='ok')return;
  e.preventDefault();const value=input.value.trim();if(!value)return;
  if(mode==='group'){
    const tile=document.createElement('button');tile.className='group-tile lilac';tile.innerHTML='<span class="emoji">🎁</span><b></b><small>1 membre</small>';tile.querySelector('b').textContent=value;
    tile.addEventListener('click',()=>toast('Groupe « '+value+' » : prochaine étape'));document.querySelector('#groups').insertBefore(tile,document.querySelector('#newGroupTile'));
  }else{
    const article=document.createElement('article');article.className='event';
    article.innerHTML='<div class="date butter"><small>À VENIR</small><b>★</b></div><div><b></b><small>Événement ajouté</small></div><span class="event-icon">🎉</span>';article.querySelector('div:nth-child(2) b').textContent=value;document.querySelector('#events').appendChild(article);
  }
  modal.close();toast(mode==='group'?'Groupe créé dans cette maquette':'Événement ajouté dans cette maquette');
});
document.querySelectorAll('.group-tile[data-group]').forEach(tile=>tile.addEventListener('click',()=>toast('Ouverture de « '+tile.dataset.group+' » : listes à développer')));
document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));tab.classList.add('active');
  const name={home:'Accueil',groups:'Groupes',calendar:'Calendrier',profile:'Profil'}[tab.dataset.tab];
  if(tab.dataset.tab!=='home')toast(name+' : écran prévu dans le prochain jalon');
}));
document.querySelector('#search').addEventListener('input',e=>{if(e.target.value.trim())toast('La recherche sera connectée aux listes dans le prochain jalon')});
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
