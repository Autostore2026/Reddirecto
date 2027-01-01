(() => {
  const KEY='directo-comprador-demo-v1';
  const estado=q=>q.status==='Enviada'?'Aprobada':q.status;
  const detalle=q=>{const L={product:'Producto',date:'Fecha',status:'Estado',total:'Valor total',price:'Precio',entry:'Entrada',count:'Número de cuotas',installment:'Valor de cuota',frequency:'Frecuencia',method:'Forma de pago',note:'Observación',visit:'Visita',message:'Mensaje',name:'Nombre',identity:'Cédula',phone:'Teléfono',address:'Dirección',email:'Correo',references:'Referencias'},out=[];
    const walk=o=>Object.entries(o).forEach(([k,v])=>{if(v&&typeof v==='object'&&!Array.isArray(v))walk(v);else if(L[k]&&v!==''&&v!=null)out.push('<div class="row"><b>'+L[k]+'</b><span>'+String(k==='status'?estado(q):v).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';')+'</span></div>')});walk(q);return '<div class="xbox">'+out.join('')+'</div>'};
  const CLIENT='María Fernanda Paredes', SHOP='Óptica Visión Clara';
  const day=(offset=0)=>{const d=new Date();d.setDate(d.getDate()+offset);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  const seed=()=>({
    profile:{name:CLIENT,id:'0923456781',nationality:'Ecuatoriana',address:'Durán, Av. Central',city:'Durán',phone:'098 456 7890',email:'maria@cliente.demo',whatsapp:'098 456 7890'},
    credits:[
      {id:1,shop:SHOP,product:'Lentes progresivos y armazón',total:180,installment:45,paid:90,count:4,frequency:'Quincenal',start:day(-30),due:day(30),next:day(15),grace:5},
      {id:2,shop:'Comercial El Ahorro',product:'Cafetera compacta',total:120,installment:30,paid:30,count:4,frequency:'Mensual',start:day(-25),due:day(95),next:day(5),grace:5}],
    history:Array.from({length:5},(_,i)=>({name:['Armazón óptico','Audífonos','Lámpara de escritorio','Cafetera','Lentes de lectura'][i],closed:day(-150+i*25),due:day(-145+i*25),grace:5})),
    quotes:[{id:'demo-approved',shop:SHOP,product:'Armazón clásico',entry:15,count:4,frequency:'Quincenal',method:'Crédito directo',instrument:'Transferencia',installment:15,status:'Aprobada',date:day(-1),until:day(7),visit:'Lunes a viernes 09:00 a 18:00',note:'Av. Central 120, Durán'}],payments:[],complaints:[],corrections:[],
    links:[{shop:SHOP,status:'Vinculado'},{shop:'Comercial El Ahorro',status:'Vinculado'}],visitExampleAdded:true,
    profileUpdated:false
  });
  let memory;
  function read(){
    try{
      const raw=localStorage.getItem(KEY),s=raw?JSON.parse(raw):(memory||seed());
      s.profile.nationality??='Ecuatoriana';s.profile.city??='Durán';
      s.links??=[{shop:SHOP,status:'Vinculado'},{shop:'Comercial El Ahorro',status:'Vinculado'}];
      s.saleDrafts??=[];s.gallery??=[];s.archivedProducts??=[];
      if(!s.visitExampleAdded){
        if(!s.quotes.some(q=>q.id==='demo-approved'))s.quotes.push({id:'demo-approved',shop:SHOP,product:'Armazón clásico',entry:15,count:4,frequency:'Quincenal',method:'Crédito directo',instrument:'Transferencia',installment:15,status:'Aprobada',date:day(-1),until:day(7),visit:'Lunes a viernes 09:00 a 18:00',note:'Av. Central 120, Durán'});
        s.visitExampleAdded=true;
      }
      return s;
    }catch(e){return memory||seed()}
  }
  function save(s){memory=s;try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){showToast('No se pudo guardar el cambio en este navegador.')}}
  const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const money=n=>'$'+Number(n||0).toFixed(2);
  const date=d=>d?new Date(d+'T12:00:00').toLocaleDateString('es-EC'):'—';
  const uid=()=>Date.now()+Math.random().toString(36).slice(2,6);
  const add=(d,n)=>{const v=new Date(d+'T12:00:00');v.setDate(v.getDate()+n);return v.getFullYear()+'-'+String(v.getMonth()+1).padStart(2,'0')+'-'+String(v.getDate()).padStart(2,'0')};
  const btn=(label,action,id='',kind='soft')=>'<button type="button" class="btn '+kind+' small" data-client-action="'+action+'" data-id="'+esc(id)+'">'+esc(label)+'</button>';
  const pill=(label,kind='')=>'<span class="pill '+kind+'">'+esc(label)+'</span>';
  const panel=(title,desc,body)=>'<section class="panel clientPanel"><h2>'+esc(title)+'</h2><p>'+esc(desc)+'</p>'+body+'</section>';
  const field=(label,name,type,value='',extra='')=>'<label>'+esc(label)+'<input name="'+name+'" type="'+type+'" value="'+esc(value)+'" '+extra+'></label>';
  const row=(label,value)=>'<div class="row"><b>'+esc(label)+'</b><span>'+esc(value)+'</span></div>';
  const balance=c=>Math.max(0,Number(c.total)-Number(c.paid));
  const shopList=[
    {name:SHOP,ruc:'0991234567001',city:'Durán',address:'Av. Central 120',phone:'099 123 4567',web:'https://opticavision.example',social:'@opticavision',gps:'-2.1700, -79.8300',hours:'Lunes a viernes 09:00 a 18:00',plan:'Empresarial'},
    {name:'Comercial El Ahorro',ruc:'0995678901001',city:'Guayaquil',address:'Calle Mercado 45',phone:'098 234 5678',web:'',social:'@elahorro',gps:'-2.1800, -79.8800',hours:'Lunes a sábado 08:30 a 17:30',plan:'Emprendedor'},
    {name:'Ferretería Central',ruc:'0993456789001',city:'Durán',address:'Av. Principal 80',phone:'099 345 6789',web:'',social:'@ferreteriacentral',gps:'-2.1600, -79.8200',hours:'Lunes a viernes 08:00 a 17:00',plan:'Emprendedor'},
    {name:'Papelería del Barrio',ruc:'0996789012001',city:'Durán',address:'Calle Norte 15',phone:'098 345 6789',web:'',social:'',gps:'-2.1650, -79.8250',hours:'Lunes a sábado 09:00 a 18:00',plan:'Gratuito'}
  ];
  const linked=(s,shop)=>s.links.some(l=>l.shop===shop&&l.status==='Vinculado');
  let merchantShop=SHOP,pendingAction=null;
  const steps={Diaria:1,Semanal:7,Quincenal:15,Mensual:30};
  function installments(c){
    const step=steps[c.frequency]||Number(c.interval)||15;
    return Array.from({length:c.count},(_,i)=>{
      const manual=c.schedule?.[i];
      const amount=manual?manual.amount:Math.max(0,Math.min(c.installment,c.total-i*c.installment));
      const paid=c.allocations?Math.min(amount,Number(c.allocations[i]||0)):Math.min(amount,Math.max(0,c.paid-i*c.installment));
      const due=manual?manual.due:i===c.count-1?c.due:add(c.start,(i+1)*step);
      const days=Math.round((new Date(due+'T12:00:00')-new Date(day()+'T12:00:00'))/86400000);
      return {i,amount,paid,due,days,label:paid>=amount?'Cuota cancelada':days<0?'Vencida':days===0?'Hoy':'Por vencer'};
    });
  }
  function shopInfo(name){
    const p=shopList.find(x=>x.name===name);if(!p)return '';
    return '<div class="shopInfo">'+[['Establecimiento',p.name],['RUC',p.ruc],['Ciudad',p.city],['Dirección',p.address],['Teléfono',p.phone],['Página web',p.web||'No registrada'],['Redes sociales',p.social||'No registradas'],['GPS',p.gps],['Horarios',p.hours]].map(x=>row(x[0],x[1])).join('')+'</div>';
  }
  function mapLink(name){
    const p=shopList.find(x=>x.name===name);if(!p)return '';
    return '<a class="btn soft small mapLink" href="https://www.google.com/maps/search/?api=1&amp;query='+encodeURIComponent(p.gps)+'" target="_blank" rel="noopener">Ver ubicación en mapa</a>';
  }
  function missingDetails(s){const p=s.profile;return ['address','city','phone','email','reference1','referencePhone1','reference2','referencePhone2'].some(k=>!String(p[k]||'').trim())}
  function requestDetails(action){
    const s=read(),p=s.profile;if(!missingDetails(s)){action();return}
    pendingAction=action;
    modal('El establecimiento solicita más información','<p>Completa estos datos para enviar tu solicitud.</p><form class="agentForm" data-client-form="details">'+
      field('Dirección de domicilio','address','text',p.address,'required')+field('Ciudad','city','text',p.city,'required')+
      field('Teléfono','phone','tel',p.phone,'required')+field('Correo electrónico','email','email',p.email,'required')+
      field('Referencia personal 1','reference1','text',p.reference1,'required')+field('Teléfono de referencia 1','referencePhone1','tel',p.referencePhone1,'required')+
      field('Referencia personal 2','reference2','text',p.reference2,'required')+field('Teléfono de referencia 2','referencePhone2','tel',p.referencePhone2,'required')+
      field('Ubicación GPS (opcional)','gps','text',p.gps)+'<div class="full workActions"><button type="button" class="btn soft" data-gps>Usar mi ubicación</button><button class="btn primary">Guardar y continuar</button></div></form>');
  }
  function status(s){
    const overdue=s.credits.filter(c=>balance(c)>0&&day()>add(c.due,Number(c.grace)+30));
    if(overdue.length)return {name:'Rojo',stars:0,detail:'Una compra superó el plazo de gracia y 30 días adicionales sin completar el pago.',overdue};
    let stars=0,recovery=0,penalty=false,last='Bronce';
    [...s.history].sort((a,b)=>a.closed.localeCompare(b.closed)).forEach(h=>{
      if(h.closed<h.due){
        if(penalty){
          recovery++;
          if(recovery>=2){stars++;recovery=0;if(stars>=5){last='Oro';penalty=false}}
        }else{stars++;last=stars>=5?'Oro':'Plata'}
      }else{
        const graceEnd=add(h.due,h.grace||0),within=h.closed<=graceEnd;
        if(h.closed>add(graceEnd,30)){stars=0;recovery=0;penalty=true;last='Bronce'}
        else{const hadGold=stars>=5;stars=Math.max(0,stars-2);recovery=0;penalty=true;last=stars>=5?'Oro':hadGold||within?'Plata':'Bronce'}
      }
    });
    if(!stars)last='Bronce';
    return {name:last,stars,recovery,penalty,detail:last==='Oro'?'Tu historial refleja compras pagadas antes del vencimiento final.':last==='Plata'?'Puedes recuperar estrellas completando compras a crédito antes de la fecha final.':'Esta es tu categoría inicial o después de saldar una deuda fuera del plazo de gracia.'};
  }
  function star(gold){
    const id='star-'+uid(),fill=gold?'url(#'+id+')':'currentColor';
    return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(gold?'<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stop-color="#fff8bf"/><stop offset=".36" stop-color="#ffd53d"/><stop offset=".7" stop-color="#d28a00"/><stop offset="1" stop-color="#ffcc35"/></linearGradient></defs>':'')+
      '<path d="M12 2 15.1 8.4 22.2 9.4 17.1 14.4 18.3 21.5 12 18.1 5.7 21.5 6.9 14.4 1.8 9.4 8.9 8.4Z" fill="'+fill+'"/></svg>';
  }
  const bar=st=>{const w=st.name==='Rojo'?10:!st.stars?22:Math.min(100,st.stars*20),c={Rojo:'#c9272c',Bronce:'#a7663b',Plata:'#a8b3c4',Oro:'#1f9d55'}[st.name];return '<div class="nivel" role="img" aria-label="Nivel de crédito '+st.name+'"><i style="width:'+w+'%;background:'+c+'"></i></div>'};
  const badge=s=>{const st=status(s),stars=Math.min(20,Math.max(0,st.stars));return '<div class="clientBadge '+st.name.toLowerCase()+'"><span>Cliente '+esc(st.name)+'</span>'+(stars?'<b class="badgeStars" role="img" aria-label="'+st.stars+' estrellas">'+Array.from({length:stars},()=>star(st.name==='Oro')).join('')+(st.stars>20?' +'+(st.stars-20):'')+'</b>':'<b>Sin estrellas</b>')+'</div>'+bar(st)};
  function creditCard(c){
    const paidPct=Math.round(c.paid/c.total*100);
    return '<details class="clientCredit purchaseDetail"><summary><div class="clientCardTop"><div><span class="clientKicker">'+esc(c.shop)+'</span><h3>'+esc(c.product)+'</h3></div>'+pill(balance(c)?'Activa':'Pagado',balance(c)?'':'goldpill')+'</div>'+
      '<div class="clientAmounts"><div><small>Inicio de compra</small><b>'+date(c.start)+'</b></div><div><small>Fecha final</small><b>'+date(c.due)+'</b></div><div><small>Saldo pendiente</small><b>'+money(balance(c))+'</b></div></div>'+
      '<div class="bar"><i style="width:'+Math.min(100,paidPct)+'%"></i></div><small>'+paidPct+'% pagado · Desplegar tabla de amortización</small></summary>'+
      '<div class="clientActions" style="padding:0 17px"><button type="button" class="btn soft" data-stmt="view" data-id="'+esc(c.id)+'">Ver estado de cuenta</button></div><div class="installmentList">'+installments(c).map(i=>'<div class="row"><div><b>Cuota '+(i.i+1)+'</b><small>Vence '+date(i.due)+(i.paid>=i.amount?'':i.days>0?' · Faltan '+i.days+' días':i.days<0?' · '+Math.abs(i.days)+' días de atraso':' · Vence hoy')+'</small></div><b>'+money(i.amount)+'</b>'+tag(i)+(i.paid<i.amount?btn('Realizar el pago','payment',c.id+':'+i.i,'primary'):'')+'</div>').join('')+'</div>'+
      '<p>Frecuencia '+esc(c.frequency)+' · Forma de pago '+esc(c.method||'Según acuerdo con el establecimiento')+' · Gracia '+esc(c.grace)+' días</p></details>';
  }
  function overview(s){
    const st=status(s),active=s.credits.filter(c=>balance(c)>0),total=active.reduce((n,c)=>n+balance(c),0);
    const pending=s.payments.filter(p=>p.status==='Pendiente').length;
    return '<div class="clientWelcome"><div><span class="clientKicker">Mi cuenta</span><h1>Mis compras actuales activas</h1><p>Consulta tus compras y despliega cada tabla de pagos.</p></div><div class="clientWelcomeActions">'+badge(s)+btn('Invitar a otro cliente','goInvite','','gold')+'</div></div>'+
      '<div class="clientMetrics"><div><small>Compras activas</small><b>'+active.length+'</b></div><div><small>Deuda total pendiente</small><b>'+money(total)+'</b></div><div><small>Pagos por revisar</small><b>'+pending+'</b></div></div>'+
      (st.overdue||[]).map(c=>'<div class="debtAlert"><b>Acércate a '+esc(c.shop)+'</b><p>Saldo pendiente '+money(balance(c))+' · '+esc(shopList.find(x=>x.name===c.shop)?.address||'Consulta la dirección en el directorio')+'. Cancela la deuda con el establecimiento para recuperar tu estatus.</p>'+btn('Ver establecimiento','shop',c.shop)+'</div>').join('')+
      panel('Mis compras activas','Despliega una compra para consultar sus cuotas y reportar pagos.', '<div class="purchaseList">'+(active.map(creditCard).join('')||'<p>No tienes compras activas.</p>')+'</div>')+
      panel('Propuestas recientes','Consulta cuándo enviaste cada propuesta y la respuesta del establecimiento.',proposalRows(s,s.quotes.slice().reverse().slice(0,3)))+
      panel('Mi Estatus Comercial',st.detail,badge(s)+ '<div class="clientActions">'+btn('Ver mi estatus','goStatus')+'</div>');
  }
  function invitation(s){
    const qs=s.quotes.filter(q=>['Aprobada','Visita confirmada'].includes(q.status)&&q.until>=day());
    return qs.length?'<details class="approved"><summary>Créditos aprobados e invitaciones <b>'+qs.length+'</b></summary><div class="visitAlerts">'+qs.map(q=>'<div class="visitAlert"><div><span class="visitIcon">✓</span><div><b>'+esc(q.shop)+'</b><p>'+(q.status==='Aprobada'?'Aceptó tu solicitud de compra':'Visita registrada')+' · '+esc(q.product)+'</p></div></div>'+btn('Ver invitación','invitation',q.id,'primary')+'</div>').join('')+'</div></details>':'';
  }
  function invitationDetail(q,confirmed=false){
    const p=shopList.find(x=>x.name===q.shop);
    const remaining=Math.max(0,Math.round((new Date(q.until+'T12:00:00')-new Date(day()+'T12:00:00'))/86400000));
    modal(confirmed?'Información de visita':'Solicitud aceptada por el establecimiento',
      '<h3>'+esc(q.product)+'</h3><div class="visitMessage"><b>Acércate al establecimiento para continuar el proceso de compra</b>'+
      '<p>'+esc(q.shop)+' · '+esc(p?.address||'Consulta la dirección')+'</p><p>Horario '+esc(q.visit||p?.hours||'Consultar al local')+'</p></div>'+
      row('Vigencia hasta',date(q.until))+row('Días disponibles para acudir',remaining)+(p?row('Ubicación GPS',p.gps):'')+mapLink(q.shop)+
      (!confirmed?'<div class="clientActions">'+btn('Confirmar visita','acceptQuote',q.id,'primary')+' <button type="button" class="btn soft" data-novisit="'+q.id+'">No confirmar visita</button>'+'</div>':pill('Visita confirmada'))+
      '<details class="proposalExtra"><summary>Ver detalles de la propuesta</summary>'+row('Fecha de envío',date(q.date))+row('Entrada',money(q.entry))+row('Cuotas',q.count+' de '+money(q.installment))+
      (q.note?'<p>'+esc(q.note)+'</p>':'')+shopInfo(q.shop)+'</details>');
  }
  function credits(s){return panel('Mis compras actuales activas','Compras registradas por los establecimientos.', '<div class="purchaseList">'+s.credits.map(creditCard).join('')+'</div>')+
    panel('Comprobantes enviados','El establecimiento revisa cada comprobante antes de actualizar el saldo.',paymentList(s));}
  function paymentList(s){return s.payments.length?s.payments.map(p=>'<div class="row"><div><b>'+esc(p.shop)+' · '+money(p.amount)+'</b><small>'+date(p.date)+' · '+esc(p.file||'Pago reportado')+'</small></div>'+pill(p.status,p.status==='Pendiente'?'goldpill':'')+'</div>').join(''):'<p>No hay comprobantes enviados.</p>'}
  function statusView(s){
    const st=status(s);
    return panel('Mi Estatus Comercial','Consulta la categoría que refleja tu historial de pagos.',badge(s)+'<p>'+esc(st.detail)+'</p>')+
      panel('Cómo se asignan las insignias','La fecha final y el plazo de gracia determinan el resultado de cada compra.',
        '<div class="clientRules">'+[['Oro','Cinco o más estrellas por compras a crédito pagadas completamente antes de su fecha final.'],['Plata','Pago total después de la fecha final y dentro de la gracia, o pérdida de la categoría Oro.'],['Bronce','Categoría inicial o deuda saldada fuera del plazo de gracia.'],['Rojo','Una deuda sigue pendiente 30 días después de terminar su plazo de gracia. Se pierden las estrellas acumuladas.']].map(x=>'<div><b>'+esc(x[0])+'</b><p>'+esc(x[1])+'</p></div>').join('')+'</div><p>Una compra fuera de la fecha final descuenta al menos dos estrellas. Al perder Oro, el cliente queda en Plata con un máximo de cuatro estrellas. Cada dos compras consecutivas pagadas anticipadamente recuperan una estrella. Al llegar a cinco se recupera Oro.</p><p>Las cuotas intermedias muestran su propio estado. La insignia se evalúa sobre el pago total y la fecha final de la venta.</p>')+
      panel('Historial de compras finalizadas','Fechas utilizadas para consultar tu comportamiento de pago.',s.history.map(h=>'<div class="row"><div><b>'+esc(h.name)+'</b><small>Pagado '+date(h.closed)+' · Vence '+date(h.due)+'</small></div>'+pill(h.closed<h.due?'Anticipado':'Finalizado')+'</div>').join(''));
  }
  const products=[
    {id:'p1',name:'Lentes progresivos y armazón',shop:SHOP,price:180,icon:'◉',desc:'Lentes con tratamiento antirreflejo.'},
    {id:'p2',name:'Armazón clásico',shop:SHOP,price:75,icon:'◇',desc:'Armazón ligero de uso diario.'},
    {id:'p3',name:'Cafetera compacta',shop:'Comercial El Ahorro',price:120,icon:'☕',desc:'Cafetera para uso doméstico.'},
    {id:'p4',name:'Taladro inalámbrico',shop:'Ferretería Central',price:95,icon:'◇',desc:'Taladro para trabajos de hogar.'}
  ];
  function ads(){document.getElementById('xads')?.remove();const w=document.querySelector('.dashWrap');if(!w||!/Cliente|Comprador/.test(activeAccount?.name||''))return;
    let s={};try{s=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
    const l=productsFor(s).filter(p=>!p.archived&&shopList.find(x=>x.name===p.shop)?.plan!=='Gratuito');if(!l.length)return;
    (w.previousElementSibling||w).insertAdjacentHTML('beforebegin','<section id="xads" aria-label="Publicidad de establecimientos"><b>Publicidad de establecimientos · desliza →</b><div>'+l.map(p=>'<button type="button" data-client-action="quote" data-id="'+esc(p.id)+'">'+productArt(p)+'<strong>'+esc(p.name)+'</strong><small>'+esc(p.shop)+' · '+money(p.price)+'</small></button>').join('')+'</div></section>')}
  new MutationObserver(ads).observe(document.getElementById('dashContent'),{childList:true});
  function productsFor(s){return [...products,...(s.gallery||[])].map(p=>({...p,archived:(s.archivedProducts||[]).includes(p.id)}))}
  function productArt(p){return p.image?'<img class="catalogPhoto" src="'+esc(p.image)+'" alt="'+esc(p.name)+'">':'<div class="clientProductArt">'+esc(p.icon||'◇')+'</div>'}
  function catalogue(s){return panel('Buscador de artículos y ofertas','Explora productos publicados por establecimientos con planes pagados.',
    '<label class="clientSearch">Buscar artículo o establecimiento<input id="clientSearch" placeholder="Escribe para buscar"></label><div class="clientCards" id="clientProducts">'+productsFor(s).filter(p=>!p.archived&&shopList.find(x=>x.name===p.shop)?.plan!=='Gratuito').map(p=>'<article class="clientCredit" data-product-text="'+esc((p.name+' '+p.shop).toLowerCase())+'">'+productArt(p)+'<span class="clientKicker">'+esc(p.shop)+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.desc)+'</p><b>'+money(p.price)+'</b><div class="clientActions">'+btn('Ver detalle','quote',p.id,'primary')+'</div></article>').join('')+'</div>');}
  function directory(s){return panel('Directorio de establecimientos','Consulta datos de la red y solicita vinculación para gestionar compras.',
    '<label class="clientSearch">Buscar establecimiento<input id="directorySearch" placeholder="Nombre o ciudad"></label><div class="clientCards">'+shopList.map(p=>
      '<article class="clientCredit" data-shop-text="'+esc((p.name+' '+p.city).toLowerCase())+'"><span class="clientKicker">'+esc(p.city)+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.address)+'</p>'+
      (linked(s,p.name)?pill('Vinculado'):s.links.some(l=>l.shop===p.name&&l.status==='Pendiente')?pill('Solicitud pendiente','goldpill'):pill('Afiliado a la red'))+
      '<div class="clientActions">'+btn('Ver información','shop',p.name)+(s.links.some(l=>l.shop===p.name&&['Pendiente','Vinculado'].includes(l.status))?'':btn('Solicitar vinculación','requestLink',p.name,'primary'))+'</div>'+(p.plan==='Gratuito'?'':'<small>Al vincularte, este comercio podrá ver tu categoría.</small>')+'</article>').join('')+'</div>');}
  const inviteText='Te invito a conocer Directo Ecuador. Afíliate gratis para descubrir comercios y ofertas, enviar propuestas de compra y consultar tus cuotas y pagos desde tu perfil.';
  function inviteView(){
    const link=location.protocol==='https:'||location.protocol==='http:'?location.origin+location.pathname:'';
    return panel('Invitar a otro cliente','Comparte una invitación a Directo con una persona de tu confianza.',
      '<div class="invitePoster" aria-label="Tarjeta de invitación Directo Ecuador"><div class="inviteBrand"><span>D</span><b>Directo Ecuador</b></div>'+
      '<div><small>COMUNIDAD DIRECTO</small><h3>Descubre tu red de comercios</h3><p>Explora ofertas, envía propuestas y consulta tus pagos desde tu perfil.</p></div>'+
      '<strong>Afiliación totalmente gratis</strong></div>'+
      '<form class="agentForm" data-client-form="inviteSettings"><label class="full">Enlace de afiliación<input id="inviteUrl" type="url" value="'+esc(link)+'" placeholder="https://tu-plataforma.com/afiliar"></label>'+
      '<label class="full">Mensaje de invitación<textarea id="inviteMessage">'+esc(inviteText)+'</textarea></label></form>'+
      '<div class="clientActions inviteActions">'+btn('Elegir contacto del teléfono','inviteContacts','','primary')+btn('Compartir tarjeta','inviteShare')+
      btn('Abrir WhatsApp','inviteWhatsApp')+btn('Copiar mensaje','inviteCopy')+btn('Descargar tarjeta','inviteDownload')+'</div>'+
      '<p class="inviteHelp">Si el navegador no permite consultar contactos, abre WhatsApp y elige la persona. Revisa el mensaje antes de enviarlo.</p><div id="inviteRecipients"></div>');
  }
  function inviteMessage(){
    const message=document.getElementById('inviteMessage')?.value.trim()||inviteText;
    const link=document.getElementById('inviteUrl')?.value.trim()||'';
    if(link){try{const u=new URL(link);if(!['https:','http:'].includes(u.protocol))throw Error()}catch(e){showToast('Ingresa un enlace válido de afiliación.');return null}}
    return message+(link?'\n'+link:'');
  }
  function inviteImage(){
    const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=900;
    const c=canvas.getContext('2d'),bg=c.createLinearGradient(0,0,1200,900);
    function rounded(x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
    bg.addColorStop(0,'#11141d');bg.addColorStop(1,'#542127');c.fillStyle=bg;c.fillRect(0,0,1200,900);
    c.fillStyle='#be272d';rounded(70,60,88,88,24);c.fill();
    c.fillStyle='#fff';c.font='bold 54px Arial';c.fillText('D',93,122);
    c.font='bold 42px Arial';c.fillText('Directo Ecuador',185,117);
    c.fillStyle='#f2bd43';c.font='bold 25px Arial';c.fillText('COMUNIDAD DIRECTO',70,245);
    c.fillStyle='#fff';c.font='bold 70px Arial';c.fillText('Descubre tu red',70,345);c.fillText('de comercios',70,430);
    c.fillStyle='#e2e3e8';c.font='34px Arial';c.fillText('Explora ofertas y envía propuestas de compra.',70,535);c.fillText('Consulta tus cuotas y pagos desde tu perfil.',70,590);
    c.fillStyle='#ffc74a';rounded(70,685,710,85,22);c.fill();
    c.fillStyle='#282018';c.font='bold 34px Arial';c.fillText('Afiliación totalmente gratis',100,739);
    return canvas;
  }
  function downloadInvite(){
    const a=document.createElement('a');a.href=inviteImage().toDataURL('image/png');a.download='Invitacion-Directo-Ecuador.png';a.click();
  }
  function inviteFile(){
    const data=inviteImage().toDataURL('image/png').split(',')[1],bin=atob(data),bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));
    return new File([bytes],'Invitacion-Directo-Ecuador.png',{type:'image/png'});
  }
  function whatsappLink(message,phone=''){
    const a=document.createElement('a');a.href='https://wa.me/'+phone+'?text='+encodeURIComponent(message);a.target='_blank';a.rel='noopener';a.click();
  }
  function proposalRows(s,qs){
    return qs.length?qs.map(q=>{
      const remaining=q.until?Math.round((new Date(q.until+'T12:00:00')-new Date(day()+'T12:00:00'))/86400000):null;
      const validity=remaining===null?'':remaining<0?'Vigencia terminada':remaining===0?'Último día para acudir':'Quedan '+remaining+' día'+(remaining===1?'':'s')+' para acudir';
      return '<article class="proposalRow"><div><b>'+esc(q.product)+'</b><small>'+esc(q.shop)+' · Enviada el '+date(q.date)+'</small>'+
        (validity?'<small class="proposalValidity">'+esc(validity)+' · Hasta '+date(q.until)+'</small>':'')+'</div>'+
        '<div class="proposalActions">'+pill(estado(q),q.status==='Pendiente'?'goldpill':'')+btn('Ver negociación','proposalDetail',q.id,'primary')+'</div></article>';
    }).join(''):'<p>Aún no has enviado solicitudes.</p>';
  }
  function quotes(s){return panel('Cotizaciones enviadas','Consulta la respuesta y la vigencia de cada propuesta.',proposalRows(s,s.quotes.slice().reverse()));}
  function complaintView(s){return panel('Reclamos y quejas','Reporta un pago que el establecimiento aún no haya actualizado.',
    '<form class="agentForm" data-client-form="complaint"><label>Compra<select name="credit">'+s.credits.map(c=>'<option value="'+esc(c.id)+'">'+esc(c.product)+' · '+esc(c.shop)+'</option>').join('')+'</select></label><label class="full">Detalle<textarea name="message" required></textarea></label><div class="full"><button class="btn primary">Enviar reclamo</button></div></form>'+
    s.complaints.map(x=>'<div class="row"><div><b>'+esc(x.shop)+'</b><small>'+esc(x.message)+'</small></div>'+pill(x.status,'goldpill')+'</div>').join(''));}
  function profile(s){const p=s.profile;return panel('Mis datos','Actualiza tus datos de contacto. Los nombres y la cédula requieren una solicitud de corrección.',
    '<div class="clientInfo">'+row('Nombre',p.name)+row('Identificación',p.id)+row('Nacionalidad',p.nationality)+'</div>'+
    '<form class="agentForm" data-client-form="profile">'+field('Ciudad','city','text',p.city)+field('Teléfono','phone','tel',p.phone)+field('Correo','email','email',p.email)+field('WhatsApp','whatsapp','tel',p.whatsapp)+
    '<div class="full"><button class="btn primary">Guardar datos</button></div></form><div class="workNotice">La contraseña se gestiona desde el acceso de la plataforma. Su actualización real estará disponible al conectar el acceso.</div>'+
    btn('Solicitar corrección de identidad','correction'));}
  function modal(title,body){const el=document.createElement('div');el.className='agentModal clientModal';el.innerHTML='<div class="agentDialog" role="dialog" aria-label="'+esc(title)+'"><div class="agentIntro"><h2>'+esc(title)+'</h2>'+btn('Cerrar','close')+'</div>'+body+'</div>';document.body.appendChild(el)}
  function schedule(c){
    const rows=Array.from({length:c.count},(_,i)=>{
      const amount=Math.min(c.installment,c.total-i*c.installment),paid=Math.min(amount,Math.max(0,c.paid-i*c.installment));
      const due=add(c.start,Math.round((i+1)*(c.frequency==='Mensual'?30:15)));
      return '<div class="row"><div><b>Cuota '+(i+1)+'</b><small>Vence '+date(due)+'</small></div><span>'+money(amount)+'</span>'+pill(paid>=amount?'Pagada':'Pendiente',paid>=amount?'':'goldpill')+'</div>';
    }).join('');
    modal('Tabla de amortización','<h3>'+esc(c.product)+'</h3>'+row('Total',money(c.total))+row('Saldo',money(balance(c)))+rows+(balance(c)?btn('Reportar pago','payment',c.id,'primary'):''));
  }
  function merchant(s,name){
    const x=shopViews(s,name);if(x!==null)return x;
    const qs=s.quotes.filter(q=>q.shop===merchantShop),ps=s.payments.filter(p=>p.shop===merchantShop),cs=s.complaints.filter(c=>c.shop===merchantShop);
    if(name==='Vitrina y catálogo'){
      const paid=shopList.find(p=>p.name===merchantShop)?.plan!=='Gratuito';
      const items=productsFor(s).filter(p=>p.shop===merchantShop);
      return panel('Vitrina y catálogo','Los artículos publicados aparecen en el buscador del cliente.',
        (paid?'<form class="agentForm" data-client-form="gallery">'+field('Nombre del producto','name','text','','required maxlength="100"')+
          field('Precio ($)','price','number','','required min="0.01" step="0.01"')+
          field('Descripción','desc','text','','required maxlength="250"')+
          '<label>Foto del producto<input type="file" name="photo" accept="image/*"></label><div class="full"><button class="btn primary">Publicar producto</button></div></form>':
          '<div class="workNotice">La publicación en la vitrina está disponible en los planes de pago.</div>')+
        '<div class="clientCards">'+items.map(p=>'<article class="clientCredit">'+productArt(p)+'<h3>'+esc(p.name)+'</h3><p>'+esc(p.desc)+'</p><b>'+money(p.price)+'</b>'+
          '<div class="clientActions">'+pill(p.archived?'Archivado':'Publicado')+' '+(paid?btn(p.archived?'Publicar':'Archivar','toggleProduct',p.id):'')+'</div></article>').join('')+'</div>');
    }
    if(name==='Vinculaciones'){
      const ls=s.links.filter(l=>l.shop===merchantShop);
      return panel('Solicitudes de vinculación','El establecimiento acepta la vinculación antes de gestionar compras.',
        ls.length?ls.map(l=>'<div class="row"><b>'+esc(CLIENT)+'</b>'+pill(l.status,l.status==='Pendiente'?'goldpill':'')+
          (l.status==='Pendiente'?btn('Aceptar','acceptLink',l.shop,'primary')+' '+btn('Rechazar','rejectLink',l.shop):'')+'</div>').join(''):'<p>No hay solicitudes.</p>');
    }
    if(name==='Estatus Comercial')return statusSearchShop(s);
    if(name==='Nueva venta')return quoteForm(s);
    if(name==='Solicitudes de clientes')return panel('Solicitudes de clientes','Revisa las propuestas recibidas del comprador.',qs.length?qs.map(q=>'<details><summary class="row"><div><b>'+esc(CLIENT)+' · '+esc(q.product)+'</b><small>'+money(q.entry)+' de entrada · '+q.count+' cuotas de '+money(q.installment)+'</small></div>'+pill(estado(q),'goldpill')+(q.status==='Pendiente'?btn('Revisar','reviewQuote',q.id):'')+'</summary>'+detalle(q)+'</details>').join(''):'<p>No hay solicitudes recibidas.</p>');
    if(name==='Cartera y cobros')return panel('Clientes en gestión de pagos','Pulsa una cuota pendiente para registrar un pago en el local. Modificar valores requiere autorización de administración.',s.credits.filter(c=>c.shop===merchantShop).map(c=>'<details class="fold"><summary><b>'+esc(CLIENT)+'</b><span>Saldo '+money(balance(c))+'</span></summary><p>'+esc(c.product)+'</p>'+installments(c).map(q=>'<div class="row"><span>Cuota '+(q.i+1)+' · '+date(q.due)+' · '+money(q.amount-q.paid)+'</span>'+(q.paid<q.amount?'<button type="button" class="payState" title="Registrar pago" data-take="'+esc(c.id)+'" data-i="'+q.i+'">'+tag(q)+'</button>':tag(q))+'</div>').join('')+s.payments.filter(p=>p.credit===c.id&&p.at).map(p=>'<div class="row"><span>Pago en local '+money(p.amount)+' · '+esc(p.method)+' · '+new Date(p.at).toLocaleString('es-EC')+'</span>'+(Date.now()-p.at<9e5?'<button type="button" class="btn soft" data-void="'+esc(p.id)+'">Anular (15 min)</button>':pill('Bloqueado'))+'</div>').join('')+'<button type="button" class="btn soft" data-stmt="view" data-id="'+esc(c.id)+'">Ver estado de cuenta</button></details>').join('')||'<p>Sin compras registradas.</p>')+panel('Comprobantes recibidos','Revisa el pago antes de actualizar la cartera.',ps.some(p=>p.status==='Pendiente')?ps.filter(p=>p.status==='Pendiente').map(p=>'<details class="fold"><summary><b>'+esc(CLIENT)+'</b><span>'+money(p.amount)+'</span>'+pill(p.status,p.status==='Pendiente'?'goldpill':'')+'</summary>'+proof(p)+'</details>').join(''):'<p>No hay comprobantes pendientes.</p>')+
      panel('Reclamos del cliente','Seguimiento de pagos reportados.',cs.map(c=>{const p=ps[ps.length-1];return '<details class="fold"><summary><b>'+esc(CLIENT)+'</b><span>'+date(c.date)+'</span>'+pill(c.status,'goldpill')+'</summary><p>'+esc(c.message)+'</p>'+(p?proof(p):'<p>Sin comprobante adjunto.</p>')+(c.status!=='Regularizado'?'<button type="button" class="btn sent" data-fix="'+esc(c.id)+'">Marcar como regularizado</button>':'')+'</details>'}).join('')||'<p>No hay reclamos.</p>');
    return null;
  }
  const isPaid=()=>shopList.find(p=>p.name===merchantShop)?.plan!=='Gratuito';
  const passValid=(s,shop)=>(s.passes?.[shop]||'')>=day();
  const upToDate=s=>!s.credits.some(c=>installments(c).some(q=>q.due<day()&&q.paid<q.amount));
  function statusSearchShop(s){return panel('Estatus comercial','Busca por nombre o cédula a clientes vinculados. Para afiliados sin vinculación escribe el nombre completo o la cédula completa.','<label class="clientSearch">Buscar cliente<input id="nvSearch" placeholder="Nombre o cédula"></label><div id="nvResult"></div>')}
  function findClient(s,q){
    const l=linked(s,merchantShop),name=CLIENT.toLowerCase(),id=String(s.profile.id);
    if(q.length<3)return '';
    if(!(l?name.includes(q)||id.includes(q):q===name||q===id))return '<p>Sin resultados: no se encontró en la red con ese dato. Si no está vinculado, escribe el nombre o la cédula completa.</p>';
    const head='<div class="row"><b>'+esc(CLIENT)+'</b>'+pill('Pertenece a la red')+'</div>'+(l?'<div class="row"><span>Cédula '+esc(id)+'</span>'+pill('Vinculado')+'</div>':'');
    return head+(l&&isPaid()?badge(s):'');
  }
  function passControl(s,shop){
    if(shopList.find(p=>p.name===shop)?.plan==='Gratuito')return '';
    const b=(a,t)=>'<button type="button" class="btn soft" data-pass="'+a+'" data-shop="'+esc(shop)+'">'+t+'</button>';
    if(passValid(s,shop))return '<div class="clientActions">'+pill('Pase compartido hasta '+date(s.passes[shop]))+b('stop','Dejar de compartir')+'</div>';
    return '<div class="clientActions">'+(s.passAsk?.[shop]?'<b>Este comercio solicita tu Pase</b>'+b('send','Enviar')+b('no','No enviar'):b('send','Compartir mi Pase de confianza (30 días)'))+'</div>';
  }
  function sharePass(s,shop){(s.passes=s.passes||{})[shop]=add(day(),30);if(s.passAsk)delete s.passAsk[shop]}
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-pass]');if(!b)return;const s=read(),a=b.dataset.pass,shop=b.dataset.shop||merchantShop;
    if(a==='ask')(s.passAsk=s.passAsk||{})[shop]=true;
    else if(a==='send')sharePass(s,shop);
    else{if(s.passes)delete s.passes[shop];if(s.passAsk)delete s.passAsk[shop]}
    save(s);
    if(a==='ask'){document.getElementById('nvResult').innerHTML=findClient(s,document.getElementById('nvSearch').value.trim().toLowerCase())}else navigate('Directorio de establecimientos');
  });
  document.addEventListener('submit',e=>{
    const f=e.target;if(!f.matches('[data-client-form="quote"]')||!f.elements.pass?.checked)return;
    const shop=f.dataset.shop;setTimeout(()=>{const s=read();sharePass(s,shop);save(s)});
  },true);
  const nextDate=(start,f,n)=>{if(f!=='Mensual')return add(start,n*({Diaria:1,Semanal:7,Quincenal:15}[f]));const d=new Date(start+'T12:00:00'),dd=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);d.setDate(Math.min(dd,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return d.toLocaleDateString('en-CA')};
  function clientData(s){const p=s.profile;return [['Nombre',CLIENT],['Cédula',p.id],['Dirección',p.address],['Teléfono',p.phone],['Correo',p.email]].map(([k,v])=>'<div class="row"><b>'+k+'</b><span>'+esc(v||'Sin registrar')+'</span></div>').join('')}
  document.addEventListener('input',e=>{if(!e.target.matches('#nvForm [name=client]'))return;const s=read();if(e.target.value.trim()===String(s.profile.id))e.target.value=CLIENT;document.getElementById('nvClient').innerHTML=e.target.value===CLIENT?clientData(s):''});
  function quoteForm(s){
    if(!linked(s,merchantShop))return panel('Generar cotización','Solo para clientes vinculados.','<div class="workNotice">Acepta primero la solicitud de vinculación.</div>'+btn('Ver vinculaciones','merchantLinks'));
    setTimeout(()=>recalc(true));
    return panel('Generar cotización','La fecha final se calcula sola. Puedes ajustar el valor de cada cuota.','<form class="agentForm" id="nvForm"><label>Buscar cliente vinculado<input name="client" list="nvClients" required autocomplete="off" placeholder="Escribe nombre o cédula"><datalist id="nvClients"><option value="'+esc(CLIENT)+'">Cédula '+esc(s.profile.id)+'</option></datalist></label><div class="full" id="nvClient"></div>'+field('Producto o servicio','product','text','','required')+field('Monto total ($)','total','number','','required min="0.01" step="0.01" inputmode="decimal" placeholder="$ 0.00"')+field('Entrada / abono inicial ($)','entry','number',0,'min="0" step="0.01" inputmode="decimal"')+'<label>Número de cuotas<select name="count">'+Array.from({length:60},(_,i)=>'<option'+(i===3?' selected':'')+'>'+(i+1)+'</option>').join('')+'</select></label><label>Frecuencia<select name="frequency"><option>Diaria</option><option>Semanal</option><option selected>Quincenal</option><option>Mensual</option></select></label><label>Forma de pago<select name="method"><option>Efectivo</option><option>Transferencia</option><option>Cheque a fecha</option><option>Letra de cambio</option></select></label>'+field('Fecha de inicio','start','date',day(),'required')+field('Fecha final acordada','due','date','','readonly')+'<div class="full agentTable" id="nvRows"></div><div class="full workActions"><button class="btn primary">Enviar cotización</button><button type="button" class="btn soft" id="nvPdf">Descargar PDF</button></div></form>');
  }
  function recalc(reset){
    const f=document.getElementById('nvForm');if(!f)return;
    const total=cents(f.total.value)-cents(f.entry.value),n=Math.min(60,Math.max(1,Math.floor(Number(f.count.value))||1)),start=f.start.value||day();
    if(reset)f.due.value=nextDate(start,f.frequency.value,n);
    if(reset){const base=Math.floor(total/n);document.getElementById('nvRows').innerHTML='<table class="table"><tr><th>Cuota</th><th>Fecha</th><th>Valor ($)</th></tr>'+Array.from({length:n},(_,i)=>'<tr><td>'+(i+1)+'</td><td><input class="nvDate" type="date" required value="'+nextDate(start,f.frequency.value,i+1)+'"></td><td><input class="payInput" type="number" step="0.01" min="0" value="'+((i===n-1?total-base*(n-1):base)/100).toFixed(2)+'"></td></tr>').join('')+'</table><p id="nvSum"></p>'}
    const ds=[...f.querySelectorAll('.nvDate')];if(ds.length)f.due.value=ds.map(x=>x.value).sort().pop();
    const sum=[...f.querySelectorAll('.payInput')].reduce((a,x)=>a+Math.round(Number(x.value)*100),0);
    document.getElementById('nvSum').textContent=sum===total?'Las cuotas suman '+money(total/100):'Atención: las cuotas suman '+money(sum/100)+' y deben sumar '+money(total/100);
    return sum===total&&total>0;
  }
  document.addEventListener('input',e=>{
    const sent=e.target.closest('#nvForm')?.querySelector('.btn.sent');if(sent){sent.textContent='Enviar cotización';sent.classList.replace('sent','primary');sent.disabled=false;e.target.closest('#nvForm').querySelector('.visitMessage')?.remove()}
    if(e.target.id==='nvSearch'){const s=read(),q=e.target.value.trim().toLowerCase();document.getElementById('nvResult').innerHTML=findClient(s,q)}
    else if(e.target.closest('#nvForm'))recalc(['total','entry','count','frequency','start'].includes(e.target.name));
  });
  document.addEventListener('submit',e=>{
    if(e.target.id!=='nvForm')return;e.preventDefault();const f=e.target;
    if(f.client.value!==CLIENT){showToast('Elige un cliente vinculado de la lista');return}
    if(!recalc()){showToast('Las cuotas deben sumar el total');return}
    const s=read(),values=[...f.querySelectorAll('.payInput')].map(x=>Number(x.value));
    s.quotes.push({id:uid(),shop:merchantShop,product:f.product.value,entry:Number(f.entry.value)||0,dates:[...f.querySelectorAll('.nvDate')].map(x=>x.value),count:values.length,frequency:f.frequency.value,method:'Crédito directo',instrument:f.method.value,installment:values[0],values,status:'Aprobada',date:day(),until:add(day(),7),visit:'',note:''});
    save(s);const b=f.querySelector('.btn.primary,.btn.sent');b.textContent='✓ Cotización enviada';b.classList.replace('primary','sent');b.disabled=true;b.parentNode.insertAdjacentHTML('afterend','<div class="full visitMessage">Enviada a '+esc(CLIENT)+' el '+date(day())+'.</div>');showToast('Cotización enviada al cliente (demostración)');
  });
  document.addEventListener('click',e=>{
    if(e.target.id!=='nvPdf')return;const f=document.getElementById('nvForm');
    if(!f.reportValidity())return;if(f.client.value!==CLIENT){showToast('Elige un cliente vinculado de la lista');return}if(!recalc()){showToast('Las cuotas deben sumar el total');return}
    let p=document.getElementById('printSheet');if(!p){p=document.createElement('div');p.id='printSheet';document.body.appendChild(p)}
    const t=document.getElementById('nvRows').cloneNode(true);const live=document.querySelectorAll('#nvRows input');t.querySelectorAll('input').forEach((x,i)=>{const v=live[i];x.replaceWith(v.type==='date'?date(v.value):money(v.value))});
    p.innerHTML=logoImg(read(),merchantShop)+'<h1>Cotización</h1><h2>'+esc(merchantShop)+'</h2><p>'+clientData(read())+'<br>Producto: '+esc(f.product.value)+'<br>Total: '+money(f.total.value)+' · '+esc(f.frequency.value)+' · '+esc(f.method.value)+'<br>Entrada: '+money(f.entry.value||0)+'<br>Fecha final: '+date(f.due.value)+'</p>'+t.innerHTML;
    window.print();
  });
  const tag=q=>{const t=q.paid>=q.amount?['Pagado','ok']:q.due<day()?['Vencido','late']:q.due===day()?['Hoy','today']:['Por vencer','next'];return '<span class="est '+t[1]+'">'+t[0]+'</span>'};
  const proof=p=>'<p>'+esc(p.file||'Pago reportado')+' · '+date(p.date)+'</p>'+(p.attachment?(String(p.attachment).startsWith('data:image')?'<img class="proofImg" alt="Comprobante" src="'+p.attachment+'">':'<a download="'+esc(p.file)+'" href="'+p.attachment+'">Descargar soporte</a>'):'')+(p.status==='Pendiente'?'<div class="workActions">'+btn('Confirmar o rechazar','reviewPayment',p.id,'primary')+'</div>':'');
  const cents=v=>Math.round(Number(v)*100);
  function statement(c,edit){
    const inp=(t,v,k)=>edit?'<input class="payInput" data-k="'+k+'" type="'+t+'"'+(t==='number'?' min="0" step="0.01"':'')+' value="'+v+'">':(t==='date'?date(v):money(v));
    const u=read().profile,now=new Date();return '<h2>Estado de cuenta · '+esc(c.shop)+'</h2><div class="stmtData">'+[['Cliente',CLIENT],['Cédula',u.id],['Dirección',u.address],['Celular',u.phone],['Correo',u.email],['Producto',c.product],['Fecha de venta',c.start?date(c.start):'Sin registrar'],['Corte e impresión',now.toLocaleString('es-EC',{month:'long',year:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})]].map(([k,v])=>'<div><small>'+k+'</small><b>'+esc(v||'Sin registrar')+'</b></div>').join('')+'</div><div class="agentTable"><table class="table"><tr><th>Cuota</th><th>Fecha</th><th>Valor</th><th>Abonado</th><th>Pendiente</th><th>Estado</th></tr>'+installments(c).map(q=>'<tr class="cuota"><td>'+(q.i+1)+'</td><td>'+inp('date',q.due,'due')+'</td><td>'+inp('number',q.amount.toFixed(2),'amount')+'</td><td>'+inp('number',q.paid.toFixed(2),'paid')+'</td><td>'+money(q.amount-q.paid)+'</td><td>'+tag(q)+'</td></tr>').join('')+'</table></div><div class="payTotals">'+(c.entry?'<div><span>Entrada pagada aparte</span><span>'+money(c.entry)+'</span></div>':'')+'<div><span>Total en cuotas</span><span>'+money(c.total)+'</span></div><div><span>Cancelado</span><span>'+money(c.paid)+'</span></div><div><span>Saldo pendiente</span><span>'+money(balance(c))+'</span></div></div>';
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-stmt]');if(!b)return;const s=read(),a=b.dataset.stmt,c=s.credits.find(x=>String(x.id)===b.dataset.id);if(!c)return;
    if(a==='view'||a==='edit'){modal('Estado de cuenta',statement(c,a==='edit')+'<div class="workActions">'+(a==='edit'?'<button type="button" class="btn primary" data-stmt="save" data-id="'+esc(c.id)+'">Guardar cambios</button>':'<button type="button" class="btn primary" data-stmt="pdf" data-id="'+esc(c.id)+'">Descargar PDF</button>')+'<button type="button" class="btn soft" data-stmt="close" data-id="'+esc(c.id)+'">Cerrar</button></div>');return}
    if(a==='close'){b.closest('.clientModal').remove();return}
    if(a==='pdf'){let p=document.getElementById('printSheet');if(!p){p=document.createElement('div');p.id='printSheet';document.body.appendChild(p)}p.innerHTML=logoImg(s,c.shop)+statement(c,false);window.print();return}
    const rows=[...b.closest('.clientModal').querySelectorAll('.cuota')].map(r=>({due:r.querySelector('[data-k=due]').value,amount:cents(r.querySelector('[data-k=amount]').value),paid:cents(r.querySelector('[data-k=paid]').value)}));
    if(rows.some(r=>!r.due||r.amount<0||r.paid<0||r.paid>r.amount)){showToast('Revisa fechas y valores: el abono no puede superar la cuota');return}
    if(rows.reduce((t,r)=>t+r.amount,0)!==cents(c.total)){showToast('Las cuotas deben seguir sumando '+money(c.total));return}
    c.schedule=rows.map(r=>({due:r.due,amount:r.amount/100}));c.allocations=rows.map(r=>r.paid/100);
    c.total=rows.reduce((t,r)=>t+r.amount,0)/100;c.paid=rows.reduce((t,r)=>t+r.paid,0)/100;c.due=rows[rows.length-1].due;
    save(s);b.closest('.clientModal').remove();navigate('Cartera y cobros');showToast('Estado de cuenta actualizado');
  });
  // Cotización: al cambiar una cuota, el resto se reparte entre las siguientes
  document.addEventListener('change',e=>{
    const f=e.target.closest('#nvForm');if(!f||!e.target.classList.contains('payInput'))return;
    const all=[...f.querySelectorAll('.payInput')],i=all.indexOf(e.target),next=all.slice(i+1);if(!next.length)return;
    const rest=cents(f.total.value)-cents(f.entry.value)-all.slice(0,i+1).reduce((t,x)=>t+cents(x.value),0);if(rest<0){recalc();return}
    const base=Math.floor(rest/next.length);next.forEach((x,k)=>x.value=((k===next.length-1?rest-base*(next.length-1):base)/100).toFixed(2));recalc();
  });
  const applyProfiles=s=>shopList.forEach(p=>Object.assign(p,s.shopProfiles?.[p.name]?.pub));
  const limitNotice=s=>Object.entries(s.limits||{}).filter(([,v])=>v>0).map(([shop,v])=>'<div class="visitMessage"><b>'+esc(shop)+' te ofrece un cupo de '+money(v)+'</b></div>').join('');
  function shopViews(s,name){
    applyProfiles(s);
    const shop=merchantShop,info=shopList.find(p=>p.name===shop),credits=s.credits.filter(c=>c.shop===shop),open=credits.filter(c=>balance(c)>0);
    if(name==='Resumen'){
      const sum=k=>credits.reduce((t,c)=>t+Number(c[k]),0),qs=s.quotes.filter(q=>q.shop===shop);
      const dues=credits.flatMap(c=>installments(c).filter(q=>q.paid<q.amount).map(q=>({c,q}))),week=add(day(),7),group={late:dues.filter(d=>d.q.due<day()),today:dues.filter(d=>d.q.due===day()),soon:dues.filter(d=>d.q.due>day()&&d.q.due<=week),future:dues.filter(d=>d.q.due>week)},total=l=>l.reduce((a,d)=>a+d.q.amount-d.q.paid,0);
      return '<div class="dueBar">'+[['late','Vencido'],['today','Hoy'],['soon','Por vencer (7 días)'],['future','Futuro']].map(([k,t])=>'<button type="button" class="dueCard '+k+'" data-due="'+k+'"><b>'+money(total(group[k]))+'</b><small>'+t+' ▾</small></button>').join('')+[['got','Recibido',sum('paid')],['sold','Vendido a crédito',sum('total')],['all','Total a recibir',total(dues)]].map(x=>'<div class="dueCard '+x[0]+'"><b>'+money(x[2])+'</b><small>'+x[1]+'</small></div>').join('')+'</div>'+
        Object.entries(group).map(([k,l])=>'<div data-duelist="'+k+'" hidden>'+panel({late:'Clientes vencidos',today:'Clientes para cobrar hoy',soon:'Clientes por vencer',future:'Cobranza futura'}[k],'',l.map(d=>'<div class="row"><span>'+esc(CLIENT)+' · '+esc(d.c.product)+' · Cuota '+(d.q.i+1)+' · '+date(d.q.due)+'</span><b>'+money(d.q.amount-d.q.paid)+'</b>'+tag(d.q)+'</div>').join('')||'<p>No hay clientes en esta categoría.</p>')+'</div>').join('')+
        panel('Solicitudes y gestión realizada','Pendientes por revisar y respuestas ya dadas.',qs.map(q=>'<details><summary class="row"><div><b>'+esc(CLIENT)+'</b><small>'+esc(q.product)+'</small></div>'+pill(q.status,q.status==='Pendiente'?'goldpill':'')+'<button type="button" class="btn '+(q.status==='Pendiente'?'primary':'soft')+'" data-go="Solicitudes de clientes">'+(q.status==='Pendiente'?'Revisar':'Ver')+'</button></summary>'+detalle(q)+'</details>').join('')||'<p>No hay solicitudes.</p>');
    }
    if(name==='Clientes y cupos')return panel('Clientes y cupos','Asignar un cupo es opcional. El cliente lo verá en su perfil.',linked(s,shop)?'<form class="agentForm" data-shopform="limit">'+field(CLIENT+' · cupo ($)','limit','number',s.limits?.[shop]||'','required min="0" step="0.01"')+'<div class="full"><button class="btn primary">Guardar cupo</button></div></form><h3>Clientes con cupo</h3>'+(s.limits?.[shop]>0?'<div class="row"><b>'+esc(CLIENT)+'</b><span>'+money(s.limits[shop])+'</span></div>':'<p>Ninguno todavía. Para quitar un cupo, guárdalo en 0.</p>'):'<p>No tienes clientes vinculados.</p>');
    if(name==='Reporte de cobranza'){
      if(info.plan!=='Empresarial')return panel('Reporte de cobranza','Disponible solo para el plan Empresarial.','');
      const sent=(s.collections||[]).filter(r=>r.shop===shop);
      const pend=open.filter(c=>!sent.some(r=>r.credit===String(c.id)));
      return panel('Enviar clientes a cobranza','Marca las deudas que quieres que gestionemos.',(pend.length?'<form data-shopform="collect">'+pend.map(c=>'<label class="row"><span><input type="checkbox" name="credit" value="'+esc(c.id)+'"> '+esc(CLIENT)+' · '+esc(c.product)+'</span><b>'+money(balance(c))+'</b>'+pill(installments(c).some(q=>q.due<day()&&q.paid<q.amount)?'Vencida':'Por cobrar')+'</label>').join('')+'<div class="workActions"><button class="btn primary">Enviar a administración</button></div></form>':'')+open.filter(c=>!pend.includes(c)).map(c=>'<div class="row"><span>'+esc(CLIENT)+' · '+esc(c.product)+' · '+money(balance(c))+'</span><span class="est ok">✓ Ya está enviado</span></div>').join('')+(open.length?'':'<p>No hay saldos pendientes.</p>'))+
        panel('Seguimiento de cobranza','Lo que reporte el asistente asignado.',sent.map(r=>'<div class="row"><span>Enviado el '+date(r.date)+'</span>'+pill(r.aide?'Asignado a '+r.aide:'Pendiente de asignar','goldpill')+'</div>'+callList(r)).join(''));
    }
    if(name==='Plan, recibos y perfil'){
      const own=s.shopProfiles?.[shop]?.own||{};
      const f=(label,k,v,req)=>field(label,k,'text',v||'',req?'required':'');
      return panel('Perfil del establecimiento','Plan actual: '+info.plan+'. El representante solo lo verá la administración.','<form class="agentForm" data-shopform="profile">'+f('Nombre del establecimiento','name',own.name||shop,1)+f('Razón social','legalName',info.legalName,1)+f('RUC','ruc',info.ruc,1)+f('Representante o encargado','contact',own.contact,1)+f('Teléfono','phone',info.phone,1)+f('Dirección','address',info.address,1)+f('Página web','web',info.web)+f('Redes sociales','social',info.social)+f('Ubicación GPS','gps',info.gps)+'<label class="full">Logo del negocio (para impresos)<input type="file" accept="image/*" data-logo></label><div class="full">'+logoImg(s,shop)+'</div><div class="full workActions"><button class="btn primary">Guardar perfil</button><button type="button" class="btn soft" data-gps>Usar mi ubicación</button></div></form>')+panel('Recibos','Los envía la administración cuando registra tu pago.','<p>Aún no tienes recibos.</p>');
    }
    return null;
  }
  document.addEventListener('submit',e=>{
    const f=e.target,kind=f.dataset.shopform;if(!kind)return;e.preventDefault();
    const s=read(),shop=merchantShop,d=Object.fromEntries(new FormData(f));
    if(kind==='limit'){(s.limits=s.limits||{})[shop]=Number(d.limit)}
    else if(kind==='collect'){const ids=new FormData(f).getAll('credit');if(!ids.length){showToast('Marca al menos una deuda');return}(s.collections=s.collections||[]).push(...ids.map(credit=>({shop,credit,date:day()})))}
    else{const {name,contact,...pub}=d;(s.shopProfiles=s.shopProfiles||{})[shop]={pub,own:{name,contact}}}
    save(s);navigate({limit:'Clientes y cupos',collect:'Reporte de cobranza',profile:'Plan, recibos y perfil'}[kind]);showToast('Guardado (demostración)');
  });
  document.addEventListener('click',e=>{
    const go=e.target.closest('[data-go]');if(go){navigate(go.dataset.go);return}
    const du=e.target.closest('[data-due]');if(du){document.querySelectorAll('[data-duelist]').forEach(x=>x.hidden=x.dataset.duelist!==du.dataset.due);return}
    if(e.target.closest('[data-gps]'))navigator.geolocation.getCurrentPosition(p=>{e.target.closest('form').gps.value=p.coords.latitude.toFixed(5)+', '+p.coords.longitude.toFixed(5)},()=>showToast('No se pudo obtener la ubicación'));
  });
  const LEGAL={
terms:['Términos y condiciones',`BORRADOR PENDIENTE DE REVISIÓN LEGAL

Directo es operada por [razón social o titular], RUC [RUC], domicilio [dirección], correo [correo].

Qué hace Directo: conecta a clientes con establecimientos afiliados para consultar productos, enviar solicitudes, recibir cotizaciones y dar seguimiento a las cuotas.
Qué no hace: no vende los productos, no presta dinero, no otorga crédito ni aprueba compras. Cada establecimiento decide si vende, precio, plazo y condiciones.

El establecimiento responde por sus productos, precios, entregas, garantías, devoluciones, facturas, contratos, cobros y el uso de los datos que recibe.
Directo responde por el funcionamiento de la plataforma, la protección de los datos que trata, las obligaciones que la ley le imponga y la forma en que realice la cobranza que se le encargue.

El cliente entrega información veraz, cuida su contraseña y cumple lo acordado. Solo pueden registrarse mayores de 18 años.
Los cambios se avisarán en la plataforma y por correo; si se necesita una nueva autorización, se pedirá antes. Se aplican las leyes de Ecuador. Nada limita los derechos del consumidor ni del titular de datos.`],
privacy:['Política de privacidad',`BORRADOR PENDIENTE DE REVISIÓN LEGAL

Directo es responsable de los datos de registro, el historial en la plataforma y la categoría del cliente. Cada establecimiento es responsable de la información adicional que pide para una compra; Directo la recibe, almacena y entrega por cuenta de él, sin venderla ni usarla para otros fines.

Datos: nombres, cédula, nacionalidad, ciudad, teléfono, correo, WhatsApp; al comprar: domicilio, GPS (opcional) y referencias; solicitudes, cotizaciones, cuotas, pagos, atrasos y categoría (Oro, Plata, Bronce o Rojo).
Fines: crear la cuenta, tramitar solicitudes, estados de cuenta, calcular la categoría y gestionar cobros.
La categoría se calcula según los pagos registrados. Puede pedir explicación, corrección y revisión por una persona. No aprueba ni niega una compra por sí sola.
La categoría la ven los establecimientos con plan pagado a los que usted se vincule. Sus datos se comparten con el establecimiento al que envía su solicitud y con quien gestione su cobranza. No se muestran deudas ni compras con otros comercios.
Referencias: el cliente declara que las informó y aceptaron. No se les cobrarán sus deudas.
Conservación: [definir plazos]. El cumplimiento de pagos se conserva solo el tiempo que permita la ley.
Derechos: acceso, rectificación, eliminación, oposición, suspensión, portabilidad y retiro de la autorización en [correo de privacidad]. Retirarla no borra obligaciones pendientes. Puede reclamar ante la Superintendencia de Protección de Datos Personales.`],
request:['Solicitud de compra',`Solicitud dirigida a {nombre_comercial}
Razón social: {razon_social}
RUC: {ruc}
Dirección: {direccion}
Contacto para datos personales: {contacto}

Yo, {cliente}, con cédula {cedula}, solicito a {nombre_comercial} evaluar la compra de {producto} y declaro que la información que envío es verdadera.

Enviar la solicitud no obliga al establecimiento a aprobarla ni reemplaza el contrato de compra. {nombre_comercial} responde por el uso de la información y no puede usarla para otros fines.`],
shop:['Acuerdo del establecimiento',`{nombre_comercial}, con RUC {ruc}, se compromete a:
- Pedir solo los datos necesarios y usarlos únicamente para la solicitud y su cobro.
- Proteger la información y no compartirla sin autorización o mandato legal.
- Atender las solicitudes de los titulares sobre sus datos.
- Avisar a Directo de inmediato ante pérdida o acceso indebido.
- Responder por sus ventas, contratos, garantías y decisiones de crédito.
- Entregar solo deudas reales y actualizadas al pedir cobranza.`]};
  const legalText=(s,k,shop,product)=>{const i=shopList.find(p=>p.name===shop)||{},v={nombre_comercial:shop,razon_social:i.legalName||'[pendiente en el perfil]',ruc:i.ruc,direccion:i.address,contacto:i.phone,cliente:CLIENT,cedula:s.profile.id,producto:product};return (s.legal?.[k]??LEGAL[k][1]).replace(/\{(\w+)\}/g,(m,x)=>x in v?v[x]||'[pendiente]':m)};
  const box=t=>'<div class="legalBox">'+esc(t)+'</div>';
  window.showLegal=k=>{modal(LEGAL[k][0],box(legalText(read(),k)));document.querySelector('.clientModal:last-child').style.zIndex=60};
  function requestConsent(s,p){applyProfiles(s);const free=shopList.find(x=>x.name===p.shop)?.plan==='Gratuito';
    return '<div class="full">'+(free?'':'<p class="workNotice">Si estás vinculado, este comercio puede ver tu categoría.</p>')+box(legalText(s,'request',p.shop,p.name))+'<label class="check"><input type="checkbox" required> Autorizo a '+esc(p.shop)+' a usar estos datos para verificar identidad y referencias, evaluar la compra y gestionar el pago.</label>'+'<label class="check"><input type="checkbox" data-refs required> Informé a mis referencias personales y cuento con su aceptación.</label></div>'}
  function legalAdmin(){const s=read();return panel('Textos legales','Actualiza los documentos. Las palabras entre llaves, como {nombre_comercial} o {ruc}, se llenan solas.','<form data-legalform>'+Object.entries(LEGAL).map(([k,[t,d]])=>'<label class="legalEdit">'+t+'<textarea name="'+k+'" rows="9">'+esc(s.legal?.[k]??d)+'</textarea></label>').join('')+'<div class="workActions"><button class="btn primary">Guardar textos</button><button type="button" class="btn soft" data-legalreset>Restaurar originales</button></div></form>')}
  const showAdmin=()=>{document.getElementById('dashContent').innerHTML=legalAdmin()};
  document.addEventListener('submit',e=>{
    if(e.target.matches('[data-legalform]')){e.preventDefault();if(activeAccount?.name!=='Administrador general')return;const s=read();s.legal=Object.fromEntries(new FormData(e.target));save(s);showToast('Textos actualizados en este navegador')}
    else if(e.target.matches('[data-client-form="quote"]')){const shop=e.target.dataset.shop;setTimeout(()=>{const s=read();(s.consents=s.consents||[]).push({shop,date:new Date().toISOString(),text:legalText(s,'request',shop,'')});save(s)})}
  },true);
  document.addEventListener('click',e=>{if(e.target.closest('[data-legalreset]')&&activeAccount?.name==='Administrador general'){const s=read();delete s.legal;save(s);showAdmin()}});
  const EXTRA=[['address','Dirección de domicilio'],['city','Ciudad'],['phone','Teléfono'],['email','Correo electrónico'],['reference1','Nombre de la persona de referencia 1'],['referencePhone1','Número de la referencia 1'],['reference2','Nombre de la persona de referencia 2'],['referencePhone2','Número de la referencia 2']];
  const extraFields=s=>'<h3>Datos que solicita el establecimiento</h3><div class="agentForm" data-extra>'+EXTRA.map(([k,l])=>field(l,k,k==='email'?'email':'text',s.profile[k],'required')).join('')+field('Ubicación GPS (opcional)','gps','text',s.profile.gps)+'<button type="button" class="btn soft" data-gps>Usar mi ubicación</button></div>';
  document.addEventListener('click',e=>{
    const n=e.target.closest('[data-next],[data-back]');if(!n)return;const f=n.closest('form'),two=f.querySelector('[data-step2]'),one=f.querySelector('[data-step1]'),go=n.hasAttribute('data-next');
    const first=[...f.querySelectorAll('input,select')].filter(x=>!two.contains(x));
    if(go&&!first.every(x=>x.reportValidity()))return;
    const credit=f.elements.mode.value==='Crédito directo';
    two.querySelector('[data-extra]').querySelectorAll('input[name^=reference]').forEach(x=>{x.disabled=!credit;x.closest('label').hidden=!credit});
    const refs=two.querySelector('[data-refs]');refs.disabled=!credit;refs.closest('label').hidden=!credit;
    two.hidden=!go;one.hidden=go;[...f.children].filter(x=>x!==two&&x!==one).forEach(x=>x.hidden=go);
    f.closest('.agentDialog').scrollTop=0;
  });
  document.addEventListener('submit',e=>{
    if(!e.target.matches('[data-client-form="quote"]'))return;const s=read(),d=new FormData(e.target);
    [...EXTRA.map(x=>x[0]),'gps'].forEach(k=>{if(d.get(k))s.profile[k]=d.get(k)});save(s);
  },true);
  document.addEventListener('input',e=>{if(!e.target.matches('[data-adminfind]'))return;const s=read(),q=e.target.value.trim().toLowerCase();document.getElementById('adminFound').innerHTML=q.length<3?'':CLIENT.toLowerCase().includes(q)||String(s.profile.id).includes(q)?clientData(s)+badge(s):'<p>Cliente no afiliado a la red.</p>'});
  const logoImg=(s,shop)=>s.logos?.[shop]?'<img class="shopLogo" alt="Logo" src="'+s.logos[shop]+'">':'';
  document.addEventListener('change',e=>{if(!e.target.matches('[data-logo]')||!e.target.files[0])return;const img=new Image(),url=URL.createObjectURL(e.target.files[0]);img.onload=()=>{const k=Math.min(1,240/img.width,120/img.height),c=document.createElement('canvas');c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);const s=read();(s.logos=s.logos||{})[merchantShop]=c.toDataURL('image/png');save(s);URL.revokeObjectURL(url);navigate('Plan, recibos y perfil')};img.src=url});
  // Circuito de cobranza
  const AIDES=['Daniela Torres'],monthNow=()=>day().slice(0,7);let cobMonth='';
  const cobRows=s=>(s.collections||[]).filter(r=>r.date.slice(0,7)===(cobMonth||monthNow())).map(r=>({r,c:s.credits.find(c=>String(c.id)===r.credit)})).filter(x=>x.c);
  const cobPick=()=>'<label class="monthPick">Mes en curso<input type="month" data-cobmonth value="'+(cobMonth||monthNow())+'"></label>';
  const callList=r=>(r.calls||[]).map(k=>'<div class="row"><span>'+date(k.date)+' '+k.time+' · '+esc(k.answer)+'</span><span>'+esc(k.note)+'</span></div>').join('')||'<p>Sin llamadas registradas.</p>';
  const byShop=l=>[...new Set(l.map(x=>x.r.shop))].map(shop=>[shop,l.filter(x=>x.r.shop===shop)]);
  const plan=c=>installments(c).map(q=>'<div class="row"><span>Cuota '+(q.i+1)+' · '+date(q.due)+' · '+money(q.amount-q.paid)+'</span>'+tag(q)+'</div>').join('');
  const btnCob=(a,id,t,done)=>'<button type="button" class="btn '+(done?'sent':'primary')+'" data-cob="'+a+'" data-id="'+esc(id)+'">'+(done?'✓ ':'')+t+'</button>';
  const report=(s,shop,l)=>logoImg(s,shop)+'<h2>Reporte de cobranza · '+esc(shop)+'</h2><p>Mes '+(cobMonth||monthNow())+'</p>'+l.map(x=>'<h3>'+esc(CLIENT)+' · '+esc(x.c.product)+' · Saldo '+money(balance(x.c))+'</h3>'+callList(x.r)).join('');
  function cobView(name){
    const s=read(),who=activeAccount.name,aide=who==='Asistente de cobranza',boss=['Administrador general','Subadministrador'].includes(who);
    let l=cobRows(s);if(aide)l=l.filter(x=>x.r.aide===activeAccount.person);
    const shops=(title,body)=>panel(title,'',cobPick()+(byShop(l).map(([shop,rows])=>'<details class="clientCredit"><summary><b>'+esc(shop)+'</b> · '+rows.length+' enviados</summary>'+rows.map(body).join('')+'</details>').join('')||'<p>No hay clientes en este mes.</p>'));
    const reports=()=>panel('Reporte de actividad','Consolidado por establecimiento.',cobPick()+(byShop(l).map(([shop,rows])=>'<div class="clientCredit">'+report(s,shop,rows)+'<div class="workActions">'+btnCob('pdf',shop,'Descargar PDF')+(aide?btnCob('send',shop,s.reports?.[shop+(cobMonth||monthNow())]?'Enviado':'Enviar al establecimiento',s.reports?.[shop+(cobMonth||monthNow())]):'')+'</div></div>').join('')||'<p>Sin actividad en este mes.</p>'));
    if(boss&&name==='Estatus comercial')return panel('Estatus comercial','Busca por nombre o cédula.','<label class="clientSearch">Cliente<input data-adminfind placeholder="Nombre o cédula"></label><div id="adminFound"></div>');
    if(boss&&name==='Asistente cobranza')return shops('Cobranzas recibidas',x=>'<div class="row"><span>'+esc(CLIENT)+' · '+money(balance(x.c))+'</span>'+AIDES.map(a=>btnCob('assign',x.r.credit,x.r.aide?'Asignado a '+a:'Asignar a '+a,x.r.aide)).join('')+'</div>')+reports();
    if(!aide)return null;
    if(name==='Clientes de establecimientos asignados')return shops('Clientes de establecimientos asignados',x=>{const tel=String(s.profile.phone||'').replace(/\D/g,'').replace(/^0/,'593');return '<div class="row"><b>'+esc(CLIENT)+'</b><span>Cédula '+esc(s.profile.id)+' · '+esc(s.profile.address)+'</span></div><div class="row"><span>Teléfono '+esc(s.profile.phone)+'</span><a class="btn sent" target="_blank" rel="noopener" href="https://wa.me/'+tel+'">WhatsApp</a></div>'+plan(x.c)+'<form class="agentForm" data-call="'+esc(x.r.credit)+'"><label>Resultado<select name="answer"><option>Contestó</option><option>No contestó</option><option>Prometió pago</option></select></label>'+field('Observación de la gestión','note','text','','required')+'<div class="full"><button class="btn primary">Guardar gestión</button></div></form><h3>Gestiones guardadas</h3>'+callList(x.r)});
    if(name==='Reporte de actividad')return reports();
    return null;
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-cob]');if(!b)return;const s=read(),a=b.dataset.cob,id=b.dataset.id,m=cobMonth||monthNow();
    if(a==='pdf'){let p=document.getElementById('printSheet');if(!p){p=document.createElement('div');p.id='printSheet';document.body.appendChild(p)}p.innerHTML=report(s,id,cobRows(s).filter(x=>x.r.shop===id&&(activeAccount.name!=='Asistente de cobranza'||x.r.aide===activeAccount.person)));window.print();return}
    if(a==='assign')s.collections.find(r=>r.credit===id).aide=AIDES[0];else(s.reports=s.reports||{})[id+m]=day();
    save(s);navigate(document.querySelector('#sideItems button.active').textContent);
  });
  document.addEventListener('submit',e=>{const f=e.target;if(!f.dataset.call)return;e.preventDefault();const s=read(),r=s.collections.find(r=>r.credit===f.dataset.call),d=Object.fromEntries(new FormData(f));(r.calls=r.calls||[]).push({...d,date:day(),time:new Date().toTimeString().slice(0,5)});save(s);navigate('Clientes de establecimientos asignados');showToast('Gestión guardada')});
  document.addEventListener('change',e=>{if(e.target.matches('[data-cobmonth]')){cobMonth=e.target.value;navigate(document.querySelector('#sideItems button.active').textContent)}});
  document.addEventListener('click',e=>{
    const t=e.target.closest('[data-take],[data-void],[data-fix]');if(!t)return;const s=read();
    if(t.dataset.fix){const c=s.complaints.find(x=>String(x.id)===t.dataset.fix);c.status='Regularizado';save(s);navigate('Cartera y cobros');return}
    if(t.dataset.take){const c=s.credits.find(x=>String(x.id)===t.dataset.take),q=installments(c)[t.dataset.i];
      modal('Registrar pago en el local','<p>'+esc(CLIENT)+' · '+esc(c.product)+' · Cuota '+(q.i+1)+'</p><form class="agentForm" data-takeform="'+esc(c.id)+'" data-i="'+q.i+'">'+field('Valor ($)','amount','number',(q.amount-q.paid).toFixed(2),'required min="0.01" step="0.01" max="'+(q.amount-q.paid).toFixed(2)+'"')+'<label>Forma de pago<select name="method"><option>Efectivo</option><option>Transferencia</option><option>Cheque</option></select></label>'+field('Observación','note','text','')+'<div class="full"><p>Fecha y hora se guardan solas. Podrás anularlo solo durante 15 minutos.</p><button class="btn primary">Guardar pago</button></div></form>');return}
    const p=s.payments.find(x=>String(x.id)===t.dataset.void);if(!p||Date.now()-p.at>=9e5){showToast('El pago ya está bloqueado');return}
    const c=s.credits.find(x=>x.id===p.credit);c.allocations=installments(c).map(q=>q.paid);c.allocations[p.index]=Math.round((c.allocations[p.index]-p.amount)*100)/100;c.paid=Math.round((c.paid-p.amount)*100)/100;s.payments=s.payments.filter(x=>x!==p);save(s);navigate('Cartera y cobros');
  });
  document.addEventListener('submit',e=>{const f=e.target;if(!f.dataset.takeform)return;e.preventDefault();const s=read(),c=s.credits.find(x=>String(x.id)===f.dataset.takeform),d=Object.fromEntries(new FormData(f)),i=Number(f.dataset.i),amount=Number(d.amount);
    c.allocations=installments(c).map(q=>q.paid);c.allocations[i]=Math.round((c.allocations[i]+amount)*100)/100;c.paid=Math.round((c.paid+amount)*100)/100;
    s.payments.push({id:uid(),credit:c.id,index:i,shop:c.shop,amount,method:d.method,file:'Pago en el local',date:day(),at:Date.now(),status:'Confirmado'});save(s);f.closest('.clientModal').remove();navigate('Cartera y cobros');showToast('Pago registrado');
  });
  function navigate(name){
    const cv=cobView(name);if(cv!==null){document.getElementById('dashContent').innerHTML=cv;document.querySelectorAll('#sideItems button').forEach(x=>x.classList.toggle('active',x.textContent===name));return true}
    if(name==='Textos legales'&&activeAccount?.name==='Administrador general'){showAdmin();document.querySelectorAll('#sideItems button').forEach(x=>x.classList.toggle('active',x.textContent===name));return true}
    
    const r=activeAccount?.name,s=read();let html=null;
    if(r==='Cliente'){
      const views={'Mis compras actuales activas':overview,'Cotizaciones enviadas':quotes,'Buscador de artículos y ofertas':catalogue,'Directorio de establecimientos':directory,'Estatus comercial y reclamos':x=>statusView(x)+complaintView(x),'Mi perfil, usuario y contraseña':profile,'Invitar a otro cliente':inviteView};
      if(views[name])html=(name==='Mis compras actuales activas'?limitNotice(s):'')+views[name](s);
    }else if(r==='Establecimiento')html=merchant(s,name);
    else if(['Administrador general','Subadministrador'].includes(r)&&name==='Acuerdos de venta'){
      html=panel('Acuerdos de venta','Revisa las condiciones propuestas por los establecimientos.',
        s.saleDrafts.length?s.saleDrafts.map(d=>'<div class="row"><div><b>'+esc(d.shop)+' · '+esc(d.product)+'</b><small>'+money(d.total)+' · '+d.count+' cuotas · '+esc(d.frequency)+' · '+esc(d.method)+'</small></div>'+pill(d.status,'goldpill')+
        (d.status==='Pendiente'?btn('Aprobar calendario','approveDraft',d.id,'primary')+' '+btn('Rechazar','rejectDraft',d.id):'')+'</div>').join(''):'<p>No hay condiciones pendientes.</p>');
    }else if(['Administrador general','Subadministrador'].includes(r)&&name==='Reclamos y llamados'){
      html=panel('Reclamos y llamados','Seguimiento interno de pagos que el cliente reporta como pendientes de actualización.',
        (s.complaints.filter(c=>c.status!=='Regularizado').map(c=>{const p=s.payments.filter(p=>p.shop===c.shop).pop();return '<div class="row"><div><b>'+esc(c.shop)+' · '+esc(CLIENT)+'</b><small>'+esc(c.message)+' · '+date(c.date)+'</small><small>'+(p?'Pago reportado: '+money(p.amount)+' · '+esc(p.method)+' · '+date(p.date)+' · '+esc(p.status):'Sin pago adjunto')+'</small></div>'+pill(c.status,'goldpill')+(c.status==='Abierto'?btn('Llamado de atención','attendComplaint',c.id,'primary'):'')+'</div>'}).join('')||'<p>No hay reclamos pendientes.</p>'))+
        panel('Correcciones de identidad','Solicitudes recibidas del comprador.',s.corrections.length?s.corrections.map(c=>'<div class="row"><b>'+esc(c.message)+'</b>'+pill(c.status,'goldpill')+'</div>').join(''):'<p>No hay solicitudes.</p>');
    }
    if(html===null)return false;
    document.getElementById('dashContent').innerHTML=(r==='Cliente'?invitation(s):r==='Establecimiento'?merchantSelector():'')+html;
    document.querySelectorAll('#sideItems button').forEach(b=>b.classList.toggle('active',b.textContent===name));
    return true;
  }
  const prevRender=renderDash,prevSelect=selectMenu;
  renderDash=function(a){
    if(a.name==='Cliente')a.menu=['Mis compras actuales activas','Cotizaciones enviadas','Buscador de artículos y ofertas','Directorio de establecimientos','Estatus comercial y reclamos','Invitar a otro cliente','Mi perfil, usuario y contraseña'];
    if(a.name==='Establecimiento')a.menu=['Resumen','Vinculaciones','Solicitudes de clientes','Cartera y cobros','Estatus Comercial','Nueva venta','Clientes y cupos','Vitrina y catálogo','Reporte de cobranza','Plan, recibos y perfil'];
    prevRender(a);
    document.getElementById('dashboard').classList.toggle('buyerView',a.name==='Cliente');
    if(a.name==='Cliente'){
      document.querySelector('.workProfile')?.insertAdjacentHTML('beforeend','<div class="profileStatus">'+badge(read())+'</div>');
      navigate('Mis compras actuales activas');
    }
    if(a.name==='Establecimiento'){
      const s=read(),count=s.quotes.filter(q=>q.shop===merchantShop&&q.status==='Pendiente').length+s.payments.filter(p=>p.shop===merchantShop&&p.status==='Pendiente').length;
      document.getElementById('dashContent').insertAdjacentHTML('afterbegin',merchantSelector());
      if(count)document.getElementById('dashContent').insertAdjacentHTML('afterbegin',panel('Actividad del cliente',count+' solicitud(es) o pago(s) por revisar.',btn('Ver solicitudes','merchantQuotes')+' '+btn('Ver pagos','merchantPayments')));
    }
  };
  selectMenu=function(b,name){if(navigate(name))return;prevSelect(b,name)};
  function merchantSelector(){return '<label class="demoShopSelect">Establecimiento de prueba<select id="merchantShopSelect">'+shopList.map(p=>'<option '+(p.name===merchantShop?'selected':'')+'>'+esc(p.name)+'</option>').join('')+'</select></label>'}
  document.addEventListener('input',e=>{
    if(e.target.id==='clientSearch'){const q=e.target.value.toLowerCase();document.querySelectorAll('[data-product-text]').forEach(el=>el.hidden=!el.dataset.productText.includes(q))}
    if(e.target.id==='directorySearch'){const q=e.target.value.toLowerCase();document.querySelectorAll('[data-shop-text]').forEach(el=>el.hidden=!el.dataset.shopText.includes(q))}
    if(e.target.closest('[data-client-form="quote"]'))quotePreview(e.target.closest('form'));
    const sale=e.target.closest('[data-client-form="saleDraft"]');
    if(sale){const f=sale.elements,step=steps[f.frequency.value]||Number(f.interval.value);
      if(f.start.value&&Number(f.count.value)>0&&step>0)f.due.value=add(f.start.value,Number(f.count.value)*step);}
  });
  document.addEventListener('change',e=>{if(e.target.id==='merchantShopSelect'){merchantShop=e.target.value;renderDash(activeAccount)}});
  function quotePreview(f){
    const p=productsFor(read()).find(x=>String(x.id)===f.dataset.id);if(!p)return;
    const d=new FormData(f),entry=Number(d.get('entry')||0),count=Math.min(60,Math.max(1,Math.floor(Number(d.get('count')||1)))),balance=Math.max(0,p.price-entry),v=Math.round(balance/count*100)/100;
    if(d.get('mode')==='Contado'){f.querySelector('.quotePreview').innerHTML='Pago de contado <b>'+money(p.price)+'</b>';return}
    const step=steps[d.get('frequency')];
    const rows=Array.from({length:count},(_,i)=>'<div class="row"><b>Cuota '+(i+1)+'</b><span>'+(step?date(add(day(),step*(i+1))):'Fecha a convenir')+'</span><b>'+money(i===count-1?Math.max(0,balance-v*i):v)+'</b></div>').join('');
    f.querySelector('.quotePreview').innerHTML='Cuota estimada <b>'+money(v)+'</b> · Saldo '+money(balance)+'<details><summary>Ver tabla estimada de cuotas</summary><p>Fechas referenciales desde hoy. El establecimiento confirmará las condiciones.</p>'+rows+'</details>';
  }
  document.addEventListener('click',async e=>{
    const b=e.target.closest('[data-client-action]');if(!b)return;
    const action=b.dataset.clientAction,id=b.dataset.id,s=read();
    if(action==='close'){b.closest('.clientModal')?.remove();return}
    if(action==='goInvite'){navigate('Invitar a otro cliente');return}
    if(action==='toggleProduct'){
      const p=productsFor(s).find(x=>String(x.id)===id&&x.shop===merchantShop);if(!p)return;
      s.archivedProducts=p.archived?s.archivedProducts.filter(x=>x!==p.id):[...s.archivedProducts,p.id];
      save(s);navigate('Vitrina y catálogo');showToast('Vitrina actualizada');return;
    }
    if(action==='inviteDownload'){downloadInvite();return}
    if(action==='inviteWhatsApp'){
      const message=inviteMessage();if(message)whatsappLink(message);return;
    }
    if(action==='inviteCopy'){
      const message=inviteMessage();if(!message)return;
      try{await navigator.clipboard.writeText(message);showToast('Mensaje copiado')}
      catch(e){modal('Copiar invitación','<textarea class="copyInvite" readonly>'+esc(message)+'</textarea><p>Selecciona el texto y cópialo.</p>')}
      return;
    }
    if(action==='inviteShare'){
      const message=inviteMessage();if(!message)return;
      const file=inviteFile();
      if(navigator.canShare&&navigator.canShare({files:[file]})&&navigator.share){
        try{await navigator.share({title:'Invitación Directo Ecuador',text:message,files:[file]})}
        catch(e){if(e.name!=='AbortError')showToast('No se pudo compartir. Puedes descargar la tarjeta.')}
      }else{
        showToast('Este navegador no comparte imágenes. Descarga la tarjeta para adjuntarla en WhatsApp.');
      }return;
    }
    if(action==='inviteContacts'){
      const message=inviteMessage();if(!message)return;
      if(!navigator.contacts?.select){
        document.getElementById('inviteRecipients').innerHTML='<div class="workNotice">La lista de contactos no está disponible en este navegador. Usa «Abrir WhatsApp» para elegir el contacto allí.</div>';return;
      }
      try{
        const contacts=await navigator.contacts.select(['name','tel'],{multiple:true});
        const list=contacts.flatMap(c=>(c.tel||[]).map(t=>{
          let digits=t.replace(/\D/g,'');if(/^09\d{8}$/.test(digits))digits='593'+digits.slice(1);
          return {name:(c.name||[]).join(' ')||t,phone:digits};
        })).filter(c=>c.phone.length>=8&&c.phone.length<=15);
        document.getElementById('inviteRecipients').innerHTML=list.length?'<div class="contactChoices"><b>Contactos seleccionados</b>'+list.map(c=>
          '<div class="row"><span>'+esc(c.name)+'</span><a class="btn soft small" target="_blank" rel="noopener" href="https://wa.me/'+c.phone+'?text='+esc(encodeURIComponent(message))+'">Abrir WhatsApp</a></div>').join('')+'</div>':'<div class="workNotice">No se seleccionaron números disponibles.</div>';
      }catch(e){showToast('No se abrieron los contactos. Puedes elegirlos desde WhatsApp.')}
      return;
    }
    if(action==='goStatus'){navigate('Estatus comercial y reclamos');return}
    if(action==='merchantQuotes'){navigate('Solicitudes de clientes');return}
    if(action==='merchantPayments'){navigate('Cartera y cobros');return}
    if(action==='merchantLinks'){navigate('Vinculaciones');return}
    if(action==='approveDraft'||action==='rejectDraft'){
      const d=s.saleDrafts.find(x=>String(x.id)===id);if(!d||d.status!=='Pendiente')return;
      d.status=action==='approveDraft'?'Aprobado':'Rechazado';
      if(action==='approveDraft'){
        const interval=steps[d.frequency]||d.interval,installment=Math.round(d.total/d.count*100)/100;
        s.credits.push({id:uid(),shop:d.shop,product:d.product,total:d.total,paid:0,count:d.count,installment,frequency:d.frequency,interval,method:d.method,start:d.start,due:d.due,next:add(d.start,interval),grace:d.grace});
      }
      save(s);navigate('Acuerdos de venta');showToast('Acuerdo actualizado');return;
    }
    if(action==='attendComplaint'){
      const c=s.complaints.find(x=>String(x.id)===id);if(c){c.status='Llamado de atención enviado';save(s);navigate('Reclamos y llamados');showToast('Seguimiento registrado')}return;
    }
    if(action==='invitation'){
      const q=s.quotes.find(x=>String(x.id)===id);if(q)invitationDetail(q,q.status==='Visita confirmada');return;
    }
    if(action==='proposalDetail'){
      const q=s.quotes.find(x=>String(x.id)===id);if(!q)return;
      if(['Aprobada','Visita confirmada'].includes(q.status)&&q.until>=day()){invitationDetail(q,q.status==='Visita confirmada');return}
      modal('Detalle de negociación','<h3>'+esc(q.product)+'</h3>'+row('Establecimiento',q.shop)+row('Fecha de envío',date(q.date))+row('Estado',q.status)+
        row('Entrada',money(q.entry))+row('Cuotas',q.count+' de '+money(q.installment))+row('Frecuencia',q.frequency)+row('Forma de pago',q.method||'Por definir')+
        (q.note?'<p>'+esc(q.note)+'</p>':'')+(q.until?row('Vigencia',date(q.until)):'')+
        (q.status==='Ajustes solicitados'?btn('Ajustar propuesta','adjustQuote',q.id,'primary'):''));
      return;
    }
    if(action==='shop'){
      if(!shopList.some(p=>p.name===id))return;
      const isLinked=linked(s,id),pending=s.links.some(l=>l.shop===id&&l.status==='Pendiente');
      modal('Información del establecimiento',shopInfo(id)+mapLink(id)+'<div class="clientActions">'+
        (isLinked?pill('Vinculado a este establecimiento'):pending?pill('Vinculación pendiente','goldpill'):btn('Solicitar vinculación','requestLink',id,'primary'))+'</div>');return;
    }
    if(action==='requestLink'){
      b.closest('.clientModal')?.remove();
      const current=read();if(!current.links.some(l=>l.shop===id&&['Pendiente','Vinculado'].includes(l.status)))current.links.push({shop:id,status:'Pendiente',date:day()});
      save(current);navigate('Directorio de establecimientos');showToast('Solicitud de vinculación enviada');return;
    }
    if(action==='acceptLink'||action==='rejectLink'){
      const l=s.links.find(x=>x.shop===id&&x.status==='Pendiente');if(!l)return;
      l.status=action==='acceptLink'?'Vinculado':'Rechazada';save(s);navigate('Vinculaciones');showToast('Respuesta registrada');return;
    }
    if(action==='schedule'||action==='payment'){
      const [creditId,index]=id.split(':'),c=s.credits.find(x=>String(x.id)===creditId);if(!c)return;
      if(action==='schedule'){schedule(c);return}
      b.closest('.clientModal')?.remove();
      const installment=index!==undefined?installments(c)[Number(index)]:null,amount=installment?installment.amount-installment.paid:Math.min(c.installment,balance(c));
      modal('Realizar el pago','<p>'+esc(c.product)+' · '+esc(c.shop)+'</p>'+row('Fecha de venta',date(c.start))+row('Cuota',installment?String(installment.i+1):'Pago a cuenta')+
        '<form class="agentForm" data-client-form="payment" data-id="'+esc(creditId)+'" data-index="'+esc(index??'')+'">'+field('Valor del pago ($)','amount','number',amount,'required min="0.01" step="0.01" max="'+amount+'"')+
        '<label>Forma de pago<select name="method"><option>Transferencia</option><option>Efectivo</option><option>Cheque a fecha</option><option>Letra de cambio</option><option>Otro</option></select></label>'+
        field('Fecha del pago','paymentDate','date',day(),'required max="'+day()+'"')+
        '<label class="full">Tomar foto o adjuntar documento<input type="file" name="receipt" accept="image/*,application/pdf" required></label><div class="full"><button class="btn primary">Enviar comprobante</button></div></form>');return;
    }
    if(action==='quote'){
      const p=productsFor(s).find(x=>String(x.id)===id&&!x.archived);if(!p)return;
      if(!linked(s,p.shop)){modal('Vinculación necesaria','<p>Solicita vincularte con '+esc(p.shop)+' antes de enviar una cotización.</p>'+btn('Solicitar vinculación','requestLink',p.shop,'primary'));return}
      openQuote(p);return;
    }
    function openQuote(p){
      document.querySelector('.clientModal')?.remove();
      modal('Detalle del producto','<div class="detailArt">'+productArt(p)+'</div><h3>'+esc(p.name)+'</h3><p>'+esc(p.shop)+' · Precio '+money(p.price)+'</p><form class="agentForm" data-client-form="quote" data-id="'+esc(p.id)+'" data-shop="'+esc(p.shop)+'">'+
        '<label>Modalidad<select name="mode"><option>Crédito directo</option><option>Contado</option><option>Otro</option></select></label>'+
        field('Entrada / abono inicial ($)','entry','number',0,'required min="0" max="'+p.price+'" step="0.01"')+field('Número de cuotas','count','number',4,'required min="1" max="60"')+
        '<label>Frecuencia<select name="frequency"><option>Semanal</option><option>Quincenal</option><option>Mensual</option><option>Diaria</option><option>A convenir</option></select></label><label>Forma de pago<select name="method"><option>Transferencia</option><option>Efectivo</option><option>Cheque a fecha</option><option>Letra de cambio</option><option>Otro</option></select></label><div class="full quotePreview"></div><div class="full" data-step1><button type="button" class="btn primary" data-next>Continuar</button></div><div class="full" data-step2 hidden>'+extraFields(read())+requestConsent(read(),p)+'<div class="workActions"><button type="button" class="btn soft" data-back>Volver</button><button class="btn primary">Enviar solicitud de compra</button></div></div></form>');
      quotePreview(document.querySelector('.clientModal form'));
    }
    if(action==='reviewQuote'){
      const q=s.quotes.find(x=>String(x.id)===id);if(!q)return;
      modal('Solicitud del cliente',clientData(s)+[['Producto',q.product],['Modalidad',q.method],['Entrada / abono inicial',money(q.entry)],['Cuotas',q.count+' de '+money(q.installment)],['Frecuencia',q.frequency],['Forma de pago',q.instrument]].map(([k,v])=>'<div class="row"><b>'+k+'</b><span>'+esc(v||'—')+'</span></div>').join('')+'<form class="agentForm" data-client-form="reviewQuote" data-id="'+esc(id)+'">'+
        '<label>Respuesta<select name="result"><option>Aprobada</option><option>Ajustes solicitados</option><option>Rechazada</option></select></label>'+
        field('Vigencia de la cotización (días)','days','number',s.validity?.[q.shop]||7,'required min="1" max="60"')+field('Horario o cita','visit','text','Lunes a viernes, 09:00 a 17:00')+
        '<label class="full">Mensaje y dirección del local<textarea name="note">Av. Central, Durán. Ubicación de ejemplo: -2.17, -79.83</textarea></label><div class="full"><button class="btn primary">Enviar respuesta</button></div></form>');return;
    }
    if(action==='reviewPayment'){
      const p=s.payments.find(x=>String(x.id)===id);if(!p)return;
      modal('Revisar pago','<p>'+money(p.amount)+' · '+esc(p.method)+' · '+esc(p.file||'Sin archivo adjunto')+'</p>'+
        (p.attachment?'<a class="btn soft" href="'+esc(p.attachment)+'" download="'+esc(p.file)+'">Abrir comprobante adjunto</a>':'')+
        '<div class="clientActions">'+btn('Confirmar pago','confirmPayment',id,'primary')+' '+btn('Rechazar','rejectPayment',id)+'</div>');return;
    }
    if(action==='confirmPayment'||action==='rejectPayment'){
      const p=s.payments.find(x=>String(x.id)===id);if(!p||p.status!=='Pendiente')return;
      const c=s.credits.find(x=>x.id===p.credit);
      p.status=action==='confirmPayment'?'Confirmado':'Rechazado';
      if(action==='confirmPayment'&&c){
        const before=installments(c);
        c.allocations=before.map(i=>i.paid);
        let remaining=Math.min(p.amount,balance(c));
        const order=p.index!==''&&p.index!==undefined?[Number(p.index)]:before.map(i=>i.i);
        for(const i of order){if(!before[i])continue;const applied=Math.min(remaining,before[i].amount-before[i].paid);c.allocations[i]+=applied;remaining-=applied;}
        c.paid=Math.min(c.total,c.allocations.reduce((sum,n)=>sum+n,0));
        if(!balance(c)&&!c.closed){c.closed=p.paymentDate||day();s.history.push({name:c.product,closed:c.closed,due:c.due,grace:c.grace})}
        else c.next=add(c.start,(Math.floor(c.paid/c.installment)+1)*(c.frequency==='Mensual'?30:15));
      }
      save(s);b.closest('.clientModal')?.remove();navigate('Cartera y cobros');showToast('Revisión registrada');return;
    }
    if(action==='correction'){modal('Solicitar corrección','<form class="agentForm" data-client-form="correction"><label class="full">Describe la corrección solicitada<textarea name="message" required></textarea></label><div class="full"><button class="btn primary">Enviar a administración</button></div></form>');}
    if(action==='acceptQuote'){
      const q=s.quotes.find(x=>String(x.id)===id);if(!q||q.status!=='Aprobada'||q.until<day())return;
      q.status='Visita confirmada';q.accepted=day();save(s);b.closest('.clientModal')?.remove();invitationDetail(q,true);return;
    }
    if(action==='adjustQuote'){
      const q=s.quotes.find(x=>String(x.id)===id);if(!q)return;
      modal('Ajustar propuesta','<form class="agentForm" data-client-form="adjustQuote" data-id="'+esc(id)+'">'+
        field('Entrada ($)','entry','number',q.entry,'required min="0" max="'+(productsFor(s).find(p=>p.name===q.product&&p.shop===q.shop)?.price||Number.MAX_SAFE_INTEGER)+'" step="0.01"')+
        field('Número de cuotas','count','number',q.count,'required min="1" max="60"')+
        '<label>Frecuencia<select name="frequency">'+['Diaria','Semanal','Quincenal','Mensual','A convenir'].map(v=>'<option '+(q.frequency===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'+
        '<div class="full"><button class="btn primary">Enviar ajustes</button></div></form>');return;
    }
  });
  document.addEventListener('submit',async e=>{
    const f=e.target.closest('[data-client-form]');if(!f)return;
    e.preventDefault();const d=Object.fromEntries(new FormData(f)),s=read(),type=f.dataset.clientForm;
    if(type==='details'){
      Object.assign(s.profile,d);save(s);f.closest('.clientModal')?.remove();
      const action=pendingAction;pendingAction=null;if(action)action();return;
    }
    if(type==='profile'){Object.assign(s.profile,d);save(s);navigate('Mi perfil, usuario y contraseña');showToast('Datos actualizados');return}
    if(type==='payment'){
      const c=s.credits.find(x=>String(x.id)===f.dataset.id);if(!c||Number(d.amount)>balance(c))return;
      const file=d.receipt;if(!file?.size||file.size>1500000){showToast('Adjunta un archivo de hasta 1.5 MB para la demo.');return}
      const attachment=await new Promise(resolve=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>resolve('');reader.readAsDataURL(file)});
      if(!attachment){showToast('No se pudo leer el comprobante.');return}
      s.payments.push({id:uid(),credit:c.id,index:f.dataset.index||'',shop:c.shop,amount:Number(d.amount),method:d.method,file:file.name,attachment,date:day(),paymentDate:d.paymentDate,status:'Pendiente'});
    }else if(type==='gallery'){
      if(shopList.find(p=>p.name===merchantShop)?.plan==='Gratuito')return;
      let image='';const file=d.photo;
      if(file?.size){
        if(file.size>700000){showToast('Usa una foto de hasta 700 KB para la demo.');return}
        image=await new Promise(resolve=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>resolve('');reader.readAsDataURL(file)});
        if(!image){showToast('No se pudo leer la foto.');return}
      }
      s.gallery.push({id:uid(),name:d.name,price:Number(d.price),desc:d.desc,shop:merchantShop,image,icon:'◇'});
    }else if(type==='quote'){
      const p=productsFor(s).find(x=>String(x.id)===f.dataset.id);if(!p)return;
      if(d.mode==='Crédito directo'&&missingDetails(s)){requestDetails(()=>f.requestSubmit());return}
      const entry=Number(d.entry),count=Number(d.count);
      const cash=d.mode==='Contado';
      s.quotes.push({id:uid(),shop:p.shop,product:p.name,entry:cash?p.price:entry,count:cash?1:count,frequency:d.frequency,mode:d.mode,method:d.method,installment:cash?0:(p.price-entry)/count,status:'Pendiente',date:day()});
    }else if(type==='adjustQuote'){
      const q=s.quotes.find(x=>String(x.id)===f.dataset.id),p=productsFor(s).find(x=>x.name===q?.product&&x.shop===q?.shop);if(!q||!p)return;
      q.entry=Number(d.entry);q.count=Number(d.count);q.frequency=d.frequency;q.installment=(p.price-q.entry)/q.count;q.status='Pendiente';q.note='';q.until='';
    }else if(type==='saleDraft'){
      if(!linked(s,merchantShop)||d.due<d.start){showToast('Revisa la vinculación y las fechas.');return}
      s.saleDrafts.push({id:uid(),shop:merchantShop,product:d.product,total:Number(d.total),count:Number(d.count),frequency:d.frequency,interval:Number(d.interval)||15,method:d.method,start:d.start,due:d.due,grace:Number(d.grace),status:'Pendiente'});
    }else if(type==='reviewQuote'){
      const q=s.quotes.find(x=>String(x.id)===f.dataset.id);if(!q)return;
      (s.validity=s.validity||{})[q.shop]=Number(d.days);Object.assign(q,{status:d.result,until:d.result==='Aprobada'?add(day(),Number(d.days)):'',visit:d.visit,note:d.note});
    }else if(type==='complaint'){
      const c=s.credits.find(x=>String(x.id)===d.credit);if(!c)return;
      s.complaints.push({id:uid(),shop:c.shop,message:d.message,date:day(),status:'Abierto'});
    }else if(type==='correction')s.corrections.push({message:d.message,date:day(),status:'Pendiente'});
    else return;
    save(s);f.closest('.clientModal')?.remove();
    navigate(type==='gallery'?'Vitrina y catálogo':type==='saleDraft'?'Nueva venta':type==='reviewQuote'?'Solicitudes de clientes':type==='quote'||type==='adjustQuote'?'Cotizaciones enviadas':type==='payment'?'Mis compras actuales activas':type==='complaint'?'Estatus comercial y reclamos':'Mi perfil, usuario y contraseña');
    showToast('Registro guardado en la demostración');
  });
  window.addEventListener('storage',e=>{if(e.key===KEY&&activeAccount)renderDash(activeAccount)});
})();

(()=>{
const $=s=>document.querySelector(s),E=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const main=()=>get('directo-roles-demo-v2',{sales:[],advances:[]}),db=()=>get('directoAdmin',{f:{},staff:[],roles:[],log:[]});
const put=d=>localStorage.setItem('directoAdmin',JSON.stringify(d));
const now=()=>new Date().toLocaleDateString('sv').slice(0,7),ui={m:now()};
const staff=()=>[['Jorge Salgado','Agente de venta'],['Andrea Villacís','Agente de venta'],['Pedro Cedeño','Agente de venta'],['Ricardo Morales','Supervisor'],...db().staff.map(x=>[x.nombre,x.rol])];
const box=(t,h)=>'<section class="workPanel xbox"><h3>'+t+'</h3>'+h+'</section>';
const inp=(n,l,v='',t='text',x='required')=>'<label>'+l+(t==='area'?'<textarea name="'+n+'" rows="3">'+E(v)+'</textarea>':'<input name="'+n+'" type="'+t+'" value="'+E(v)+'" '+x+'>')+'</label>';
const sel=(k,l,o)=>'<label>'+l+'<select data-x="'+k+'"><option value="">Selecciona…</option>'+o.map(n=>'<option'+(ui[k]===n?' selected':'')+'>'+E(n)+'</option>').join('')+'</select></label>';
const mon=()=>'<label>Mes<input type="month" data-x="m" value="'+ui.m+'"></label>';
const form=(id,h,btn='Guardar',ok)=>'<form class="agentForm" data-xf="'+id+'">'+h+'<div class="full"><button class="btn '+(ok?'xok':'primary')+'">'+(ok?'✓ Guardado · actualizar':btn)+'</button></div></form>';
const sold=n=>main().sales.filter(x=>(n==='Ricardo Morales'||x.agent===n)&&x.date.slice(0,7)===ui.m&&x.status==='Pago confirmado'&&x.plan!=='Gratuito');
const row=(a,b)=>'<div class="row"><b>'+E(a)+'</b><span>'+E(b)+'</span></div>';
const fixed=(id,title,fields)=>{const v=db().f[id]||{};return box(title,form(id,fields.map(([n,l,t])=>inp(n,l,v[n],t||'text','')).join(''),'Guardar',db().f[id]))};
const est=x=>{if(x.plan==='Gratuito')return 'Plan gratuito';const n=new Date(x.date+'T12:00');n.setMonth(n.getMonth()+1);const d=(n-Date.now())/864e5;return d<0?'Vencido':d<=5?'Por vencer':'Activo'};
const shops=()=>[...new Set(main().sales.map(x=>x.name))];
const hist=()=>{const own=activeAccount.name==='Vendedor',w=own?activeAccount.person:ui.who,all=activeAccount.name==='Supervisor'&&!w;ui.list=w||all?sold(w||'Ricardo Morales'):[];
 return box('Historial de ventas',(own?'':sel('who','Colaborador',staff().map(x=>x[0])))+mon()+(ui.list.map(x=>row(x.name,x.plan+' · '+x.date+' · '+x.agent)).join('')||'<p>Selecciona colaborador o mes con ventas.</p>')+(ui.list.length?'<button type="button" class="btn primary" data-csv>Descargar hoja (Excel)</button>':''))};
const mios=()=>box('Mis liquidaciones',(db().roles.map((r,i)=>r.n===activeAccount.person?row(r.m,'Neto $'+r.net)+'<button type="button" class="btn soft" data-print="'+i+'">Descargar PDF</button>':'').join('')||'<p>Administración aún no ha emitido liquidaciones.</p>'));
const views={
'Establecimientos':()=>box('Establecimientos afiliados',main().sales.filter(x=>x.status==='Pago confirmado').map(x=>{const n=new Date(x.date+'T12:00');n.setMonth(n.getMonth()+1);return '<details><summary class="row"><b>'+E(x.name)+'</b><span>'+E(x.plan)+' · <b class="'+(est(x)==='Vencido'?'xbad':est(x)==='Por vencer'?'xwarn':'xgood')+'">'+est(x)+'</b></span></summary>'+row('RUC',x.identity||'—')+row('Último pago',x.date)+row('Próximo pago',x.plan==='Gratuito'?'No aplica':n.toLocaleDateString('es-EC'))+row('Valor a pagar',x.plan==='Gratuito'?'$0':db().f['plan|'+x.plan]?.precio?'$'+db().f['plan|'+x.plan].precio:'Define el precio en Planes y precios')+'</details>'}).join('')),
'Historial de ventas':hist,
'Personal y presupuestos':()=>['Presupuesto de agente colaborador','Presupuesto de grupo'].map((t,i)=>{const k=i?'sup':'ag',n=ui[k],id='meta|'+k+'|'+n+'|'+ui.m,v=db().f[id];return box(t,sel(k,i?'Supervisor':'Colaborador',staff().filter(x=>!i||x[1]==='Supervisor').map(x=>x[0]))+mon()+(n?form(id,inp('count','Clientes objetivo',v?.count,'number')+inp('amount','Monto objetivo ($)',v?.amount,'number'),'Guardar presupuesto',v):''))}).join(''),
'Personal y roles':()=>box('Nuevo personal o rol',form('staff',inp('nombre','Nombres y apellidos')+inp('cedula','Número de cédula')+inp('direccion','Dirección de domicilio')+inp('ciudad','Ciudad')+inp('telefono','Teléfono','','tel')+inp('codigo','Código')+'<label>Rol<select name="rol">'+['Supervisor','Agente de venta','Asistente de cobranza',...(activeAccount.name==='Administrador general'?['Subadministrador']:[])].map(r=>'<option>'+r+'</option>').join('')+'</select></label>'+inp('usuario','Usuario (correo)','','email')+inp('clave','Contraseña (demo: no se guarda)','','password'),'Crear'))+box('Personal registrado',db().staff.map(x=>row(x.nombre+' · '+x.codigo,x.rol+' · '+x.usuario)).join('')||'<p>Sin registros nuevos.</p>'),
'Liquidación de agentes':()=>{const l=ui.liq?sold(ui.liq):[],adv=main().advances.filter(a=>a.agent===ui.liq&&a.status==='Aprobado'&&a.date.slice(0,7)===ui.m).reduce((t,a)=>t+ +a.amount,0),done=db().roles.some(r=>r.n===ui.liq&&r.m===ui.m);return box('Liquidación de agentes',sel('liq','Agente a liquidar',staff().map(x=>x[0]))+mon()+(!ui.liq?'':done?'<p>Ya liquidado. Revisa Roles de pago.</p>':!l.length?'<p>Sin ventas en este mes.</p>':form('liq',l.map((x,i)=>inp('v'+i,x.name+' · '+x.plan+' — valor a pagar ($)','','number','required min="0" step="0.01"')).join('')+'<div class="full">'+row('Anticipos aprobados a descontar','$'+adv.toFixed(2))+'</div>','Emitir liquidación')))},
'Roles de pago y anticipos':()=>box('Roles de pago',sel('rp','Colaborador',staff().map(x=>x[0]))+mon()+(db().roles.map((r,i)=>r.m===ui.m&&(!ui.rp||r.n===ui.rp)?row(r.n,'Neto $'+r.net)+'<button type="button" class="btn soft" data-print="'+i+'">Imprimir / PDF</button>':'').join('')||'<p>Sin roles en este mes.</p>')),
'Planes y precios':()=>['Gratuito','Emprendedor','Empresarial'].map(p=>fixed('plan|'+p,'Plan '+p,[['precio','Precio mensual ($)'],['costo','Costos o valores adicionales'],['beneficios','Beneficios (uno por línea)','area']])).join(''),
'Portal público':()=>[['Encabezado',[['eslogan','Eslogan'],['titulo','Título principal'],['texto','Texto de presentación','area']]],['Contactos',[['telefono','Teléfono'],['whatsapp','WhatsApp'],['correo','Correo'],['direccion','Dirección'],['horario','Horario']]],['Redes y avisos',[['facebook','Facebook'],['instagram','Instagram'],['aviso','Datos adicionales','area']]]].map(([t,f])=>fixed('portal|'+t,t,f)).join(''),
'Bitácora subadministrador':()=>box('Movimientos del subadministrador',mon()+(db().log.filter(x=>x.d.slice(0,7)===ui.m).map(x=>row(x.t,new Date(x.d).toLocaleString('es-EC'))).join('')||'<p>Sin movimientos en este mes.</p>')),
'Control de contraseña y acceso':()=>fixed('acceso','Correos de acceso',[['ingreso','Correo con el que ingresas','email'],['envio','Correo donde recibes tus contraseñas','email']])
};
const show=()=>{$('#dashContent').innerHTML=(ui.fn||views[ui.v])()};
const prev=selectMenu;
selectMenu=function(b,name){
 const r=activeAccount?.name,adm=['Administrador general','Subadministrador'].includes(r);
 const own=['Supervisor','Vendedor'].includes(r)&&(name==='Mis liquidaciones'?mios:['Historial de ventas','Ventas realizadas'].includes(name)?hist:null);
 if(own){document.querySelectorAll('#sideItems button').forEach(x=>x.classList.toggle('active',x===b));ui.v=name;ui.fn=own;ui.who='';show();return}
 ui.fn=null;
 if(adm&&(views[name]||name==='Acuerdos de venta')){
  document.querySelectorAll('#sideItems button').forEach(x=>x.classList.toggle('active',x===b));
  if(views[name]){ui.v=name;show();return}
  prev(b,name);ui.v=name;
  $('#dashContent').insertAdjacentHTML('afterbegin',box('Informar a un establecimiento',form('acuerdo','<label>Establecimiento<input name="shop" list="xshops" placeholder="Buscar…" required></label><datalist id="xshops">'+shops().map(n=>'<option value="'+E(n)+'">').join('')+'</datalist>'+inp('info','Informativo del acuerdo','','area'),'Enviar'))+box('Historial de mensajes enviados',(db().msgs||[]).map(m=>row(m.shop+' · '+m.d,m.info)).join('')||'<p>Aún no hay mensajes.</p>'));return}
 prev(b,name)};
const rd=renderDash;
renderDash=function(a){rd(a);if(a.name==='Administrador general')$('#sideItems').insertAdjacentHTML('beforeend','<button type="button" onclick="selectMenu(this,\'Control de contraseña y acceso\')">Control de contraseña y acceso</button>')};
document.addEventListener('change',e=>{const k=e.target.dataset.x;if(k){ui[k]=e.target.value||now();if(k!=='m')ui[k]=e.target.value;show()}});
document.addEventListener('submit',e=>{const id=e.target.dataset.xf;if(!id)return;e.preventDefault();const d=db(),v=Object.fromEntries(new FormData(e.target));
 if(id==='staff'){delete v.clave;d.staff.push(v)}
 else if(id==='liq'){const items=sold(ui.liq).map((x,i)=>[x.name,x.plan,+v['v'+i]]),adv=main().advances.filter(a=>a.agent===ui.liq&&a.status==='Aprobado'&&a.date.slice(0,7)===ui.m).reduce((t,a)=>t+ +a.amount,0);d.roles.push({n:ui.liq,m:ui.m,items,adv,by:activeAccount.person,net:(items.reduce((t,x)=>t+x[2],0)-adv).toFixed(2)})}
 else if(id==='acuerdo')(d.msgs=d.msgs||[]).unshift({...v,d:new Date().toLocaleString('es-EC')});
 else d.f[id]=v;
 if(activeAccount.name==='Subadministrador')d.log.push({d:new Date().toISOString(),t:'Guardó: '+(ui.v||'Acuerdos de venta')});
 put(d);if(id==='acuerdo'){selectMenu(document.querySelector('#sideItems .active'),'Acuerdos de venta');showToast('✓ Mensaje enviado')}else{show();showToast('Guardado')}});
document.addEventListener('click',e=>{const i=e.target.dataset?.print;if(i===undefined)return;const r=db().roles[i],w=open('');if(!w)return showToast('Permite las ventanas emergentes');
 w.document.write('<meta charset="utf-8"><body style="font-family:sans-serif;padding:30px"><h1><span style="background:#c9272c;color:#fff;padding:4px 12px;border-radius:8px">D</span> Directo</h1><h2>Rol de pago '+r.m+'</h2><p>Colaborador: <b>'+E(r.n)+'</b><br>Pagado por: '+E(r.by)+'</p><table border="1" cellpadding="8" style="border-collapse:collapse;width:100%">'+r.items.map(x=>'<tr><td>'+E(x[0])+'</td><td>'+E(x[1])+'</td><td>$'+x[2].toFixed(2)+'</td></tr>').join('')+'</table><p>Anticipos: -$'+r.adv.toFixed(2)+'</p><h3>Valor pagado: $'+r.net+'</h3>');w.document.close();w.print()});
const CK='directo-comprador-demo-v1';
const alerta=()=>{$('#xalert')?.remove();if(activeAccount?.name!=='Establecimiento')return;const shop=$('#merchantShopSelect')?.value,l=(get(CK,{}).complaints||[]).filter(c=>c.shop===shop&&c.status==='Llamado de atención enviado');
 if(l.length)$('#dashContent').insertAdjacentHTML('beforebegin','<div id="xalert" role="alert">⚠️ Llamado de atención: regulariza el pago reportado por tu cliente. '+l.map(c=>E(c.message)).join(' · ')+'</div>')};
new MutationObserver(alerta).observe($('#dashContent'),{childList:true});
document.addEventListener('click',e=>{const id=e.target.dataset?.novisit;if(id){const s=get(CK,{}),q=s.quotes.find(x=>String(x.id)===id);q.status='Visita no confirmada';localStorage.setItem(CK,JSON.stringify(s));e.target.closest('.clientModal')?.remove();showToast('Visita no confirmada')}
 if(e.target.hasAttribute?.('data-csv')){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+[['Establecimiento','Plan','Fecha','Colaborador'],...ui.list.map(x=>[x.name,x.plan,x.date,x.agent])].map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(';')).join('\n')],{type:'text/csv'}));a.download='historial-ventas-'+ui.m+'.csv';a.click()}});
})();
