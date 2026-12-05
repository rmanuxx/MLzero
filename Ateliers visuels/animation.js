// Animations locales : étapes algorithmiques séparées de leur interpolation visuelle.
const animationModes=new Set(['regression','gradient','kmeans']);
const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
let animationRunning=false,animationFrame=0,lastTime=0,elapsed=0,speed=1,stepNumber=0,transition=null,phase='assign',inertiaHistory=[];
const clusterColors=['#397861','#9990bd','#d58c4d'];
const cloud=[];
for(const [cx,cy] of [[2.1,2.3],[7.6,2.5],[5.2,7.6]])for(let i=0;i<28;i++){const angle=i*2.399963,rad=.25+1.25*Math.sqrt((i+.5)/28);cloud.push([cx+Math.cos(angle)*rad,cy+Math.sin(angle)*rad*.85]);}
const initialCenters=[[1,7],[4,1],[8.5,7]];
let centers=initialCenters.map(p=>p.slice()),assignments=[];
function assignPoints(cs=centers){return cloud.map(p=>{let best=0,bestD=Infinity;cs.forEach((c,j)=>{const d=(p[0]-c[0])**2+(p[1]-c[1])**2;if(d<bestD){bestD=d;best=j}});return best})}
function clusterInertia(cs=centers,labels=assignments){return cloud.reduce((sum,p,i)=>sum+(p[0]-cs[labels[i]][0])**2+(p[1]-cs[labels[i]][1])**2,0)}
function updatedCenters(){return centers.map((c,j)=>{const group=cloud.filter((_,i)=>assignments[i]===j);return group.length?[mean(group.map(p=>p[0])),mean(group.map(p=>p[1]))]:c.slice()})}
function animationStatus(message){const el=$('animation-status');if(el)el.textContent=message}
function clusterRender(display=centers){graph(0,10,0,10);const labels=assignments.length?assignments:assignPoints(display);cloud.forEach((p,i)=>line(p[0],p[1],display[labels[i]][0],display[labels[i]][1],clusterColors[labels[i]]+'65',1));cloud.forEach((p,i)=>dot(p[0],p[1],clusterColors[labels[i]],4));display.forEach((c,j)=>{dot(c[0],c[1],clusterColors[j],11);const pt=xy(c[0],c[1]);text(pt[0]-4,pt[1]+4,String(j+1),'white')});$('plot').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="84 points en deux dimensions, reliés aux trois centres attribués"><title>K-means : affectation et déplacement des centres</title>${parts.join('')}</svg>`;$('metrics').innerHTML=metric('Points / centres','84 / 3')+metric('Mises à jour',String(stepNumber))+metric('Inertie actuelle',fmt(clusterInertia(display,labels)));document.querySelector('.legend').innerHTML=clusterColors.map((c,i)=>`<span><i style="background:${c}"></i>Groupe ${i+1}</span>`).join('');}
const renderBeforeAnimation=render;
render=function(){if(current.id==='kmeans')clusterRender();else renderBeforeAnimation()};
function setPlayLabel(){if($('anim-play'))$('anim-play').textContent=animationRunning?'❚❚ Pause':'▶ Animer';}
function pauseAnimation(){animationRunning=false;cancelAnimationFrame(animationFrame);lastTime=0;setPlayLabel();}
function applyTransition(t){const ease=t*t*(3-2*t);if(transition.mode==='kmeans'){const display=transition.from.map((c,j)=>c.map((v,k)=>v+(transition.to[j][k]-v)*ease));clusterRender(display)}else{for(const key of Object.keys(transition.from))state[key]=transition.from[key]+(transition.to[key]-transition.from[key])*ease;render();syncSliders();}}
function syncSliders(){if(current.id==='kmeans')return;current.ctrl.forEach(([key])=>{if($(key))$(key).value=state[key]});}
function finishTransition(){if(!transition)return;if(transition.mode==='kmeans'){centers=transition.to.map(p=>p.slice());stepNumber++;inertiaHistory.push(clusterInertia());phase='assign';}else{Object.assign(state,transition.to);stepNumber++;}transition=null;render();syncSliders();}
function prepareStep(){
 if(current.id==='kmeans'){
   if(phase==='assign'){const next=assignPoints();const changed=next.some((v,i)=>v!==assignments[i]);assignments=next;phase='update';clusterRender();animationStatus(`Affectation : chaque point rejoint son centre le plus proche. ${changed?'Les liens ont été recalculés.':'Les affectations sont stables.'}`);return false;}
   const next=updatedCenters();if(next.every((c,j)=>Math.hypot(c[0]-centers[j][0],c[1]-centers[j][1])<1e-8)){pauseAnimation();animationStatus('Convergence : les centres sont les moyennes de leurs groupes. Relancez avec Réinitialiser.');return false;}
   transition={mode:'kmeans',from:centers.map(p=>p.slice()),to:next};animationStatus('Mise à jour : les centres glissent vers la moyenne de leurs points. Les liens restent attachés.');
 }else if(current.id==='gradient'){
   const gradient=2*(state.w-3),next=state.w-state.rate*gradient;
   if(Math.abs(gradient)<.002||state.rate===0){pauseAnimation();animationStatus(state.rate===0?'Taux nul : aucun déplacement.':'Minimum approché : le gradient devient presque nul.');return false;}
   if(!Number.isFinite(next)||next < -1||next > 6){pauseAnimation();animationStatus(`Le pas proposé donne w = ${fmt(next)}, hors de la plage affichée [−1, 6]. Le poids actuel est conservé : réduisez le taux pour poursuivre.`);return false;}
   transition={mode:'gradient',from:{w:state.w},to:{w:next}};animationStatus(`Étape ${stepNumber+1} : w ← ${fmt(state.w)} − ${fmt(state.rate)} × ${fmt(gradient)} = ${fmt(next)}.`);
 }else if(current.id==='regression'){
   const errors=points.map(([x,y])=>state.a*x+state.b-y),ga=2*mean(errors.map((e,i)=>e*points[i][0])),gb=2*mean(errors),rate=.02;
   if(Math.hypot(ga,gb)<.005||stepNumber>=400){pauseAnimation();animationStatus('Ajustement terminé pour cette démonstration. Une faible erreur ici ne garantit pas la généralisation.');return false;}
   transition={mode:'regression',from:{a:state.a,b:state.b},to:{a:state.a-rate*ga,b:state.b-rate*gb}};animationStatus(`Étape ${stepNumber+1} : gradients pente ${fmt(ga)}, biais ${fmt(gb)} ; taux fixe 0,02.`);
 }else return false;
 return true;
}
function oneStep(){pauseAnimation();if(transition)finishTransition();else if(prepareStep())finishTransition();}
function tick(now){if(!animationRunning)return;if(!lastTime)lastTime=now;elapsed+=(now-lastTime)*speed;lastTime=now;const duration=motionPreference.matches?650:850;if(!transition){if(elapsed>=300){elapsed=0;prepareStep();}}else if(motionPreference.matches){if(elapsed>=duration){finishTransition();elapsed=0;}}else{applyTransition(Math.min(1,elapsed/duration));if(elapsed>=duration){finishTransition();elapsed=0;}}if(animationRunning)animationFrame=requestAnimationFrame(tick);}
function resetAnimationState(){pauseAnimation();transition=null;stepNumber=0;elapsed=0;phase='assign';centers=initialCenters.map(p=>p.slice());assignments=assignPoints();inertiaHistory=[clusterInertia()];}
function mountAnimation(){if(!animationModes.has(current.id))return;
 if(current.id==='kmeans'){
   $('controls').innerHTML='';$('title').textContent='Les centres prennent leur place.';$('description').textContent='84 points, trois amas et trois centres. Observez les fils se réorganiser, puis les centres glisser vers la moyenne de leur groupe.';$('question').textContent='Deux étapes qui se répondent';$('explanation').textContent='Affecter chaque point au centre le plus proche, puis déplacer chaque centre vers la moyenne de ses points. Les fils montrent les affectations réellement utilisées.';$('formula').textContent='Inertie = Σ distance(point, centre attribué)²';$('details').textContent='Le calcul utilise ici les deux coordonnées de chaque point. Si un groupe devient vide, son centre est conservé. Les couleurs sont des numéros de groupes, pas des classes connues.';$('challenge').textContent='Mettez en pause après une affectation. Quel centre va se déplacer le plus ? Comparez l’inertie avant et après la mise à jour.';$('answer').textContent='Un centre éloigné de la moyenne de son groupe se déplace davantage. Chaque étape exacte de k-means ne peut pas augmenter l’inertie, à l’arrondi près.';$('limit').textContent='Données fictives et initialisation fixée pour une démonstration reproductible. K-means peut converger vers des solutions différentes selon ses centres initiaux.';
 }
 $('controls').insertAdjacentHTML('beforeend',`<section class="animation-panel" aria-label="Commandes de l’animation"><div class="animation-buttons"><button id="anim-play">▶ Animer</button><button id="anim-step">Un pas</button><button id="anim-reset">↺ Repartir</button></div><label for="anim-speed">Vitesse <output id="speed-value">${speed}×</output></label><input id="anim-speed" type="range" min="0.25" max="2" step="0.25" value="${speed}"><p id="animation-status" role="status">Prédisez le mouvement, puis lancez l’animation ou avancez d’un pas.</p><small>${motionPreference.matches?'Mouvements réduits : étapes discrètes, sans interpolation.':'Les animations ne démarrent jamais automatiquement.'}</small></section>`);
 $('anim-play').addEventListener('click',()=>{if(animationRunning)pauseAnimation();else{animationRunning=true;lastTime=0;setPlayLabel();animationFrame=requestAnimationFrame(tick)}});$('anim-step').addEventListener('click',oneStep);$('anim-reset').addEventListener('click',()=>select(current.id));$('anim-speed').addEventListener('input',e=>{speed=Number(e.target.value);$('speed-value').textContent=speed+'×'});
 current.ctrl.forEach(([key])=>{const slider=$(key);if(slider)slider.addEventListener('input',()=>{pauseAnimation();transition=null;stepNumber=0;elapsed=0;animationStatus('Paramètre modifié. Prédisez la prochaine étape puis relancez.');})});render();
}
const selectBeforeAnimation=select;select=function(id){resetAnimationState();selectBeforeAnimation(id);mountAnimation()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseAnimation()});motionPreference.addEventListener('change',()=>{pauseAnimation();if(transition)finishTransition();select(current.id)});
select(current.id);
