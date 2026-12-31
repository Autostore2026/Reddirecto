(() => {
  const KEY='directo-roles-demo-v2', OLD='directo-agente-demo-v1', AGENT='Jorge Salgado';
  const date=(offset=0)=>{const d=new Date();d.setDate(d.getDate()+offset);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  const month=()=>date().slice(0,7);
  const previousDate=()=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-15'};
  const seed=()=>({
    prospects:[
      {id:1,name:'Comercial Nuevo Hogar',identity:'0991234567001',address:'Av. Central, Durán',phone:'099 123 4567',contact:'Ana Ruiz',web:'',email:'ventas@ejemplo.demo',social:'',gps:'-2.1700, -79.8300',plan:'Emprendedor',agent:AGENT,date:date(-10),until:date(35),status:'En decisión'},
      {id:2,name:'Óptica del Parque',identity:'0992345678001',address:'Calle del Parque, Guayaquil',phone:'098 234 5678',contact:'Luis Vera',web:'',email:'',social:'',gps:'-2.1800, -79.8800',plan:'Empresarial',agent:AGENT,date:date(-4),until:date(41),status:'En decisión'},
      {id:3,name:'Ferretería Central',identity:'0993456789001',address:'Durán',phone:'099 345 6789',contact:'Elena Paz',web:'',email:'',social:'',gps:'-2.1600, -79.8200',plan:'Emprendedor',agent:'Andrea Villacís',date:date(-7),until:date(38),status:'En decisión'}],
    sales:[
      {id:10,name:'Óptica Visión Clara',identity:'0994567890001',plan:'Empresarial',agent:AGENT,date:date(),status:'Pago confirmado',commission:null},
      {id:11,name:'Comercial El Ahorro',identity:'0995678901001',plan:'Emprendedor',agent:AGENT,date:month()+'-01',status:'Pago confirmado',commission:null},
      {id:12,name:'Hogar del Pacífico',identity:'0996789012001',plan:'Emprendedor',agent:AGENT,date:previousDate(),status:'Pago confirmado',commission:35}],
    goals:{[month()]:{count:10,amount:1200}},advances:[],
    payroll:[{agent:AGENT,month:previousDate().slice(0,7),lines:[{name:'Hogar del Pacífico',date:previousDate(),plan:'Emprendedor',value:35}],subtotal:35,deductions:0,total:35}],
    policy:{max:100,limit:1,enabled:true},photos:{},plans:{Gratuito:0,Emprendedor:12,Empresarial:16}
  });
  let memory;
  function read(){
    try{
      const raw=localStorage.getItem(KEY);
      if(raw)return JSON.parse(raw);
      const old=localStorage.getItem(OLD),s=seed();
      if(old){
        const o=JSON.parse(old);
        if(o.prospects)s.prospects=o.prospects.map(p=>({...p,identity:p.identity||p.ruc||'',web:p.web||'',email:p.email||'',social:p.social||''}));
        if(o.sales)s.sales=o.sales;
        if(o.goal)s.goals[o.goal.month||month()]={count:o.goal.count,amount:o.goal.amount};
        if(o.advances)s.advances=o.advances.map(a=>({...a,date:a.date||date(),status:a.status==='Revisado'?'Pendiente':a.status}));
        if(o.payroll)s.payroll=o.payroll.filter(p=>Array.isArray(p.lines));
      }
      return memory||s;
    }catch(e){return memory||seed()}
  }
  function save(s){memory=s;try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){showToast('No se pudo guardar en el navegador. Revisa el espacio disponible.')}}
  const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money=n=>'$'+Number(n||0).toFixed(2);
  const dateText=d=>d?new Date(d+'T12:00:00').toLocaleDateString('es-EC'):'—';
  const remaining=d=>Math.max(0,Math.round((new Date(d+'T12:00:00')-new Date(date()+'T12:00:00'))/86400000));
  const uid=()=>Date.now()+Math.random().toString(36).slice(2,7);
  const button=(label,action,id='',kind='soft')=>'<button type="button" class="btn '+kind+' small" data-work-action="'+action+'" data-id="'+esc(id)+'">'+esc(label)+'</button>';
  const pill=(label,kind='')=>'<span class="pill '+kind+'">'+esc(label)+'</span>';
  const panel=(title,desc,body)=>'<section class="panel workPanel"><h2>'+esc(title)+'</h2><p>'+esc(desc)+'</p>'+body+'</section>';
  const table=(heads,rows)=>'<div class="agentTable"><table class="table"><thead><tr>'+heads.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+(rows.length?rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join(''):'<tr><td colspan="'+heads.length+'">No hay registros para mostrar.</td></tr>')+'</tbody></table></div>';
  const ownSales=s=>s.sales.filter(x=>x.agent===AGENT);
  const paid=(s,m)=>ownSales(s).filter(x=>x.status==='Pago confirmado'&&x.plan!=='Gratuito'&&x.date.slice(0,7)===m);
  const active=p=>p.status==='En decisión'&&p.until>=date();
  const norm=v=>String(v||'').toLowerCase().replace(/\s/g,'');
  const role=()=>activeAccount?.name;
  const admin=()=>['Administrador general','Subadministrador'].includes(role());
  const selected={month:month(),payMonth:month()};
  const monthPicker=(value,field)=>'<label class="monthPick">Mes de consulta<input type="month" data-work-change="'+field+'" value="'+esc(value)+'"></label>';
  function portrait(name){
    const colors=[['#d2a17f','#343746','#d9e5ec'],['#bd825d','#422c30','#e5dce9'],['#d6a786','#263341','#dce9e3'],['#ae7856','#372925','#e8ded0']];
    const n=[...name].reduce((a,c)=>a+c.charCodeAt(0),0)%colors.length,[skin,hair,bg]=colors[n];
    const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="'+bg+'"/><path d="M6 80c2-18 16-25 34-25s32 7 34 25" fill="#354558"/><path d="M29 50h22v13c-7 6-15 6-22 0z" fill="'+skin+'"/><ellipse cx="40" cy="34" rx="19" ry="24" fill="'+hair+'"/><ellipse cx="40" cy="37" rx="15" ry="20" fill="'+skin+'"/><path d="M23 28c0-17 31-23 35 0-8-1-14-6-19-11-4 6-9 10-16 11" fill="'+hair+'"/><path d="M31 36h4m10 0h4" stroke="#423126" stroke-width="2" stroke-linecap="round"/><path d="M35 47q5 4 10 0" fill="none" stroke="#754e40" stroke-width="2" stroke-linecap="round"/></svg>';
    return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  }
  function photo(s,name){return s.photos[name]||portrait(name)}
  function addProfile(a){
    const s=read(),dash=document.getElementById('dashboard'),wrap=dash.querySelector('.dashWrap');
    dash.querySelector('.workProfile')?.remove();
    const el=document.createElement('div');el.className='workProfile';
    const img=esc(photo(s,a.person));
    el.innerHTML='<div class="workPerson"><img class="personPhoto" src="'+img+'" alt="Foto de perfil de '+esc(a.person)+'"><div><span class="workEyebrow">'+esc(a.role)+'</span><h2>'+esc(a.person)+'</h2><p>'+esc(a.sub)+'</p></div></div>'+
      (a.name==='Vendedor'?goalPanel(s):'')+'<label class="photoChange">Cambiar foto<input type="file" accept="image/*" data-work-photo hidden></label>';
    dash.insertBefore(el,wrap);
    const logo=dash.querySelector('.dashTop .logo');
    if(logo){logo.classList.add('photoLogo');logo.innerHTML='<img src="'+img+'" alt="">'}
  }
  function ring(value,target){
    const pct=target?Math.round(value/target*100):0,over=Math.max(0,value-target),left=Math.max(0,target-value);
    if(!target)return '<div class="goalText"><b>Sin meta asignada</b><span>'+value+' clientes vendidos</span></div>';
    return '<div class="goalRing" style="--progress:'+Math.min(100,pct)+'%"><div><b>'+pct+'%</b><small>cumplido</small></div></div><div class="goalText"><b>'+value+' de '+target+' clientes</b><span>'+left+' para alcanzar la meta</span>'+(over?'<strong>Sobre la meta · +'+over+' ('+(pct-100)+'%)</strong>':'')+'</div>';
  }
  function goalPanel(s){
    const m=month(),g=s.goals[m]||{count:0,amount:0},sales=paid(s,m),total=sales.reduce((n,x)=>n+Number(s.plans[x.plan]||0),0);
    return '<section class="goalPanel"><div class="goalHeading"><div><span class="workEyebrow">Presupuesto mensual</span><h2>Mi cumplimiento</h2><p>Periodo '+esc(m)+' · Planes pagados</p></div></div><div class="goalBody">'+ring(sales.length,Number(g.count))+ '</div><div class="goalAmount">Monto de planes <b>'+money(total)+'</b> de '+money(g.amount)+'</div></section>';
  }
  function registered(s,all=false){
    const rows=s.prospects.filter(p=>all||p.agent===AGENT).map(p=>[
      '<b>'+esc(p.name)+'</b><br><small>'+esc(p.identity||p.ruc)+'</small>',dateText(p.date),
      active(p)?pill(remaining(p.until)+' días restantes','goldpill'):pill(p.status==='Afiliado'?'Afiliado':'Disponible'),
      esc(p.status),button('Ver ficha','detail',p.id)+(p.agent===AGENT&&active(p)?' '+button('Enviar afiliación','affiliate',p.id,'primary'):'')
    ]);
    return table(['Establecimiento','Registro','Protección','Estado','Acciones'],rows);
  }
  function capture(){
    return panel('Reclutamiento de cliente','Registra un establecimiento prospecto. La protección comercial dura 45 días.',
      '<form class="agentForm" data-work-form="capture">'+
      field('Nombre del establecimiento','name','text',true)+field('RUC o cédula','identity','text',true)+
      field('Dirección','address','text',true)+field('Teléfono','phone','tel',true)+
      field('Persona de contacto','contact','text',true)+
      '<label>Plan de interés<select name="plan"><option>Gratuito</option><option>Emprendedor</option><option>Empresarial</option></select></label>'+
      field('Página web','web','text')+field('Correo electrónico','email','email')+field('Redes sociales','social','text')+
      field('GPS de captación','gps','text',true,'Latitud, longitud')+
      '<label class="full">Observaciones<textarea name="note"></textarea></label>'+
      '<div class="full workActions">'+button('Tomar ubicación actual','gps')+button('Usar GPS de ejemplo','sampleGps')+'<button class="btn primary">Guardar establecimiento</button></div></form>');
  }
  function field(label,name,type,required=false,placeholder=''){
    return '<label>'+esc(label)+'<input name="'+name+'" type="'+type+'" '+(required?'required ':'')+'placeholder="'+esc(placeholder)+'"></label>';
  }
  function statusSearch(){
    return panel('Estado de establecimiento','Busca por nombre, RUC o cédula para consultar su vinculación o el plazo de captación.',
      '<form class="agentForm" data-work-form="lookup">'+field('Nombre o número de identificación','query','text',true)+
      '<div class="workActions"><button class="btn dark">Buscar</button></div></form><div id="workLookup"></div>');
  }
  function saleTable(rows,showValues=false){
    return table(['Establecimiento','Fecha de suscripción','Plan','Estado',...(showValues?['Agente','Valor asignado']:[])],rows.map(x=>[
      '<b>'+esc(x.name)+'</b>',dateText(x.date),esc(x.plan),pill(x.status,x.status==='Por confirmar'?'goldpill':''),
      ...(showValues?[esc(x.agent),x.commission==null?'Por asignar':money(x.commission)]:[])
    ]));
  }
  function monthlySales(s){
    return panel('Ventas realizadas','Suscripciones de planes pagados del agente durante el mes calendario.',
      '<div class="workActions">'+monthPicker(selected.month,'month')+button('Revisar mes anterior','previousMonth')+'</div>'+saleTable(paid(s,selected.month)));
  }
  function payrollFor(s,m){return s.payroll.find(x=>x.agent===who()&&x.month===m)}
  function payrollDetails(s,p){
    if(!p)return '<div class="workNotice">La liquidación de este mes aún está pendiente de elaboración por administración.</div>'+(role()==='Supervisor'?'':saleTable(paid(s,selected.month),true));
    return table(['Establecimiento','Fecha','Plan','Valor'],p.lines.map(x=>[esc(x.name),dateText(x.date),esc(x.plan),money(x.value)]))+
      '<div class="payTotals"><div>Clientes vendidos <b>'+p.lines.length+'</b></div><div>Subtotal <b>'+money(p.subtotal)+'</b></div><div>Anticipos descontados <b>− '+money(p.deductions)+'</b></div><div>Total a pagar <b>'+money(p.total)+'</b></div></div>';
  }
  function liquidation(s){
    const p=payrollFor(s,selected.month);
    return panel('Mis liquidaciones','Hoja mensual preparada con las ventas y los valores registrados por administración.',
      '<div class="workActions">'+monthPicker(selected.month,'month')+button('Revisar mes anterior','previousMonth')+'</div>'+(p?'<div class="workActions">'+pill('Liquidación emitida')+button('Descargar PDF','print','','primary')+'</div>':'')+payrollDetails(s,p));
  }
  function advance(s){
    const p=s.policy;
    return panel('Anticipo','La solicitud se rige por la política definida por el administrador general.',
      '<div class="workNotice">Límite de ejemplo '+money(p.max)+' · Hasta '+esc(p.limit)+' solicitud(es) al mes · '+(p.enabled?'Habilitado':'Suspendido')+'</div>'+
      (p.enabled?'<form class="agentForm" data-work-form="advance">'+field('Valor solicitado ($)','amount','number',true)+field('Motivo','reason','text',true)+'<div class="full"><button class="btn primary">Enviar solicitud</button></div></form>':'')+
      table(['Fecha','Valor','Motivo','Estado'],s.advances.filter(a=>a.agent===who()).map(a=>[dateText(a.date),money(a.amount),esc(a.reason),pill(a.status,a.status==='Pendiente'?'goldpill':'')])));
  }
  function adminPayroll(s){
    const m=selected.payMonth,p=payrollFor(s,m),rows=paid(s,m);
    const pending=s.advances.filter(a=>a.status==='Pendiente');
    const advances=panel('Solicitudes de anticipo','Revisa las solicitudes del agente.',
      table(['Agente','Fecha','Valor','Estado','Acciones'],s.advances.map(a=>[esc(a.agent),dateText(a.date),money(a.amount),pill(a.status),a.status==='Pendiente'?button('Aprobar','approveAdvance',a.id,'primary')+' '+button('Rechazar','rejectAdvance',a.id):'—'])));
    const form=p?payrollDetails(s,p)+'<div class="workActions">'+button('Descargar PDF','print','','primary')+'</div>':
      '<form data-work-form="payroll"><div class="agentTable"><table class="table"><thead><tr><th>Establecimiento</th><th>Fecha</th><th>Plan</th><th>Valor a pagar ($)</th></tr></thead><tbody>'+
      rows.map(x=>'<tr><td>'+esc(x.name)+'</td><td>'+dateText(x.date)+'</td><td>'+esc(x.plan)+'</td><td><input class="payInput" name="value_'+esc(x.id)+'" type="number" min="0" step="0.01" required></td></tr>').join('')+
      '</tbody></table></div><div id="payPreview" class="workNotice"></div><button class="btn primary" '+(rows.length?'':'disabled')+'>Emitir liquidación</button></form>';
    return panel('Liquidación de agentes','Jorge Salgado · Agente Ven 002. Ingresa manualmente el valor de cada venta.',
      monthPicker(m,'payMonth')+form)+advances;
  }
  function policy(s){
    return panel('Política de anticipos','Configuración del administrador general para las solicitudes de agentes.',
      '<form class="agentForm" data-work-form="policy"><label>Valor máximo ($)<input name="max" type="number" min="0" step="0.01" value="'+esc(s.policy.max)+'" required></label>'+
      '<label>Solicitudes máximas al mes<input name="limit" type="number" min="1" value="'+esc(s.policy.limit)+'" required></label>'+
      '<label>Estado<select name="enabled"><option value="yes" '+(s.policy.enabled?'selected':'')+'>Habilitado</option><option value="no" '+(!s.policy.enabled?'selected':'')+'>Suspendido</option></select></label>'+
      '<div class="full"><button class="btn primary">Guardar política</button></div></form>');
  }
  function goals(s){
    const g=s.goals[month()]||{count:10,amount:1200};
    return panel('Presupuesto del agente','Jorge Salgado · Meta para el mes actual.',
      '<form class="agentForm" data-work-form="goal"><label>Clientes objetivo<input name="count" type="number" min="1" value="'+esc(g.count)+'" required></label>'+
      '<label>Monto objetivo ($)<input name="amount" type="number" min="0" step="0.01" value="'+esc(g.amount)+'" required></label><div class="full"><button class="btn primary">Guardar presupuesto</button></div></form>');
  }
  const TEAM=['Jorge Salgado','Andrea Villacís','Pedro Cedeño'],SUPGOAL=3,sup={};
  const who=()=>role()==='Vendedor'?AGENT:activeAccount.person;
  document.addEventListener('click',e=>{const b=e.target.closest('[data-supagent]');if(b){sup.agent=b.dataset.supagent;render('Equipo de agentes')}});
  document.addEventListener('change',e=>{if(e.target.matches('[data-supmonth]')){sup.month=e.target.value;render(document.querySelector('#sideItems button.active')?.textContent||'Resumen')}});
  const agentGoal=(n,done,g)=>{const p=Math.round(done*100/g);return '<section class="goalPanel"><div class="goalHeading"><span class="workEyebrow">Meta y cumplimiento</span><h2>'+esc(n)+'</h2></div><div class="goalBody"><div class="goalRing" style="--progress:'+Math.min(100,p)+'%"><div><b>'+p+'%</b><small>cumplido</small></div></div><div class="goalText"><b>'+done+' de '+g+' clientes</b><span>'+(done>=g?'✓ Meta alcanzada':'Le faltan '+(g-done)+' para llegar')+'</span></div></div></section>'};
  function groupBox(s){const m=month(),g=s.groupGoals?.[m]||{count:30,amount:3600},l=s.sales.filter(x=>TEAM.includes(x.agent)&&x.status==='Pago confirmado'&&x.plan!=='Gratuito'&&x.date.slice(0,7)===m),total=l.reduce((n,x)=>n+Number(s.plans[x.plan]||0),0),p=Math.round(l.length*100/g.count);
    return '<section class="goalPanel"><div class="goalHeading"><span class="workEyebrow">Presupuesto mensual del grupo</span><h2>Mi cumplimiento</h2><p>Periodo '+m+' · Planes pagados</p></div><div class="goalBody"><div class="goalRing" style="--progress:'+Math.min(100,p)+'%"><div><b>'+p+'%</b><small>cumplido</small></div></div><div class="goalText"><b>'+l.length+' de '+g.count+' clientes</b><span>'+Math.max(0,g.count-l.length)+' para alcanzar la meta</span></div><div class="goalAmount">Monto de planes <b>$'+total.toFixed(2)+'</b> de $'+Number(g.amount).toFixed(2)+'</div></div></section>'}
  document.addEventListener('submit',e=>{if(!e.target.matches('[data-group]'))return;e.preventDefault();const s=read(),d=Object.fromEntries(new FormData(e.target));(s.groupGoals=s.groupGoals||{})[month()]={count:Math.max(1,Number(d.count)),amount:Number(d.amount)};save(s);showToast('Presupuesto de grupo guardado')});
  function gestiones(p){
    return '<h4>Gestiones realizadas</h4>'+((p.log||[]).map(g=>'<div class="row"><div><b>'+dateText(g.date)+' · '+esc(g.time)+' — '+esc(g.decision)+'</b><small>Plan de interés: '+esc(g.plan)+'</small><small>'+esc(g.note)+'</small></div></div>').join('')||'<p>Sin gestiones registradas.</p>')+
      '<form class="agentForm" data-gestion="'+p.id+'"><label>Fecha<input type="date" name="date" required></label><label>Hora<input type="time" name="time" required></label><label>Decisión<select name="decision"><option>En decisión</option><option>Posible compra</option><option>Volver a visitar</option><option>No interesado</option></select></label><label>Plan de interés<select name="plan">'+['Por definir','Gratuito','Emprendedor','Empresarial'].map(x=>'<option'+(x===p.plan?' selected':'')+'>'+x+'</option>').join('')+'</select></label><label class="full">Observación<textarea name="note" rows="3" required></textarea></label><div class="full"><button class="btn primary">Guardar gestión</button></div></form>';
  }
  document.addEventListener('submit',e=>{const f=e.target;if(!f.dataset.gestion)return;e.preventDefault();const s=read(),p=s.prospects.find(x=>String(x.id)===f.dataset.gestion),g=Object.fromEntries(new FormData(f));(p.log=p.log||[]).push(g);p.status=g.decision;save(s);sup.open=p.id;render('Equipo de agentes');showToast('Gestión guardada')});
  function render(name){
    const s=read(),r=role(),c=document.getElementById('dashContent');
    if(r==='Vendedor'){
      if(name==='Resumen')c.innerHTML=panel('Establecimientos captados','Seguimiento de captaciones vigentes y anteriores.',registered(s)+button('Reclutar cliente','recruit','','primary'));
      else if(name==='Reclutamiento de cliente')c.innerHTML=capture()+panel('Establecimientos captados','Cada registro conserva su fecha de protección.',registered(s));
      else if(name==='Estado de establecimiento')c.innerHTML=statusSearch();
      else if(name==='Ventas realizadas')c.innerHTML=monthlySales(s);
      else if(name==='Mis liquidaciones')c.innerHTML=liquidation(s);
      else if(name==='Anticipo')c.innerHTML=advance(s);
      else if(name==='Actualizar clave')c.innerHTML=panel('Actualizar clave','La cuenta la entrega administración.',
        '<div class="workNotice">La actualización de credenciales estará disponible al conectar el acceso real de la plataforma.</div>');
      else return false;
    }else if(r==='Asistente de cobranza'){
      if(name==='Mis liquidaciones')c.innerHTML=liquidation(s);
      else if(name==='Anticipo')c.innerHTML=advance(s);
      else if(name==='Actualizar clave')c.innerHTML=panel('Actualizar clave','La cuenta la entrega administración.','<div class="workNotice">Disponible al conectar el acceso real.</div>');
      else return false;
    }else if(admin()){
      if(name==='Personal y presupuestos'){c.innerHTML=goals(s)+panel('Presupuesto de grupo','Supervisor Ricardo Morales · mes actual.','<form class="agentForm" data-group>'+field('Clientes objetivo del grupo','count','number',true)+field('Monto objetivo ($)','amount','number',true)+'<div class="full"><button class="btn primary">Guardar</button></div></form>');return true}
      if(name==='Liquidación de agentes')c.innerHTML=adminPayroll(s);
      else if(name==='Política de anticipos'&&r==='Administrador general')c.innerHTML=policy(s);
      else if(name==='Presupuestos de agentes')c.innerHTML=goals(s);
      else if(name==='Captaciones'||name==='Captaciones agentes')c.innerHTML=panel('Captaciones de '+(sup.month||month()),'Quién captó cada establecimiento y su plazo.','<label class="monthPick">Mes<input type="month" data-supmonth value="'+(sup.month||month())+'"></label>'+table(['Establecimiento','Captado por','Registro','Plazo','Estado'],s.prospects.filter(p=>p.date.slice(0,7)===(sup.month||month())).map(p=>[esc(p.name),esc(p.agent),dateText(p.date),active(p)?remaining(p.until)+' días':'Liberado',esc(p.status)])))+capture();
      else if(name==='Historial de ventas'||name==='Presupuestos y comisiones')c.innerHTML=panel('Ventas de agentes','Ventas compartidas con supervisión y administración.',
        saleTable(s.sales,true)+s.sales.filter(x=>x.status==='Por confirmar').map(x=>'<div class="row"><b>'+esc(x.name)+'</b>'+button('Confirmar pago','confirmSale',x.id,'primary')+'</div>').join(''))+goals(s);
      else return false;
    }else if(r==='Supervisor'){
      const m=sup.month||month(),goal=(s.goals[month()]||{count:10}).count,sold=(n,mm)=>s.sales.filter(x=>(!n||x.agent===n)&&TEAM.includes(x.agent)&&x.status==='Pago confirmado'&&x.plan!=='Gratuito'&&x.date.slice(0,7)===mm),mine=s.prospects.filter(p=>p.agent===who()),
        picker='<label class="monthPick">Calendario<input type="month" data-supmonth value="'+esc(m)+'"></label>',pct=(n,g)=>Math.round(n*100/g)+'%';
      if(name==='Resumen'||name==='Ventas del equipo')c.innerHTML=panel(name==='Resumen'?'Resumen del equipo':'Ventas del equipo','Consolidado de planes pagados.',picker+'<div class="row"><b>Total del equipo: '+sold(null,m).length+' ventas</b>'+pill(pct(sold(null,m).length,goal*TEAM.length)+' de la meta')+'</div>'+table(['Agente','Ventas','Cumplimiento'],TEAM.map(n=>[esc(n),sold(n,m).length,pct(sold(n,m).length,goal)]))+saleTable(sold(null,m),true));
      else if(name==='Equipo de agentes'){
        const n=sup.agent;
        c.innerHTML=panel('Equipo de agentes','Pulsa un nombre para ver su trabajo. Porcentaje del mes actual.',TEAM.map(t=>'<div class="row"><button type="button" class="btn '+(t===n?'primary':'soft')+'" data-supagent="'+esc(t)+'">'+esc(t)+'</button>'+pill(pct(sold(t,month()).length,goal)+' del mes')+'</div>').join(''))+
          (n?panel(n,'Ventas pagadas y gestiones del periodo.',picker+agentGoal(n,sold(n,m).length,(s.goals[m]||{count:10}).count)+'<h3>Establecimientos afiliados y pagados</h3>'+saleTable(sold(n,m))+'<h3>Establecimientos captados en el mes</h3>'+(s.prospects.filter(p=>p.agent===n&&p.date.slice(0,7)===m).map(p=>'<details class="fold"'+(sup.open==p.id?' open':'')+'><summary><b>'+esc(p.name)+'</b><span>'+dateText(p.date)+' · '+esc(p.status)+'</span></summary>'+[['RUC o cédula',p.ruc],['Dirección',p.address],['Teléfono',p.phone],['Contacto',p.contact],['GPS',p.gps]].map(([k,v])=>'<div class="row"><b>'+k+'</b><span>'+esc(v||'—')+'</span></div>').join('')+(p.gps?'<a class="btn soft" target="_blank" rel="noopener" href="https://www.google.com/maps?q='+encodeURIComponent(p.gps)+'">📍 Ver ubicación en el mapa</a>':'')+gestiones(p)+'</details>').join('')||'<p>Sin captaciones en este mes.</p>')):'');
      }
      else if(name==='Estado de establecimiento')c.innerHTML=statusSearch()+panel('Captaciones del equipo · '+(sup.month||month()),'Cambia el mes para ver el historial.','<label class="monthPick">Mes<input type="month" data-supmonth value="'+(sup.month||month())+'"></label>'+table(['Establecimiento','Captado por','Registro','Se libera en','Estado'],s.prospects.filter(p=>p.date.slice(0,7)===(sup.month||month())).map(p=>[esc(p.name),esc(p.agent),dateText(p.date),active(p)?remaining(p.until)+' días':'Liberado',esc(p.status)])))+capture();
      else if(name==='Metas')c.innerHTML=panel('Metas del mes','Clientes con plan pagado.',table(['Objetivo','Meta','Logrado','Avance'],[['Personal',SUPGOAL,mine.filter(p=>p.status==='Afiliado'&&p.date.slice(0,7)===month()).length],['Grupo',(s.groupGoals?.[month()]||{count:30}).count,sold(null,month()).length]].map(x=>[x[0]+(x[0]==='Personal'?' (ejemplo)':''),x[1],x[2],pct(x[2],x[1])])));
      else if(name==='Mis liquidaciones')c.innerHTML=liquidation(s);
      else if(name==='Anticipo')c.innerHTML=advance(s);
      else if(name==='Actualizar clave')c.innerHTML=panel('Actualizar clave','La cuenta la entrega administración.','<div class="workNotice">El cambio de clave estará disponible al conectar el acceso real de la plataforma.</div>');
      else return false;
      document.querySelector('.workProfile .goalPanel')?.remove();document.querySelector('.workProfile')?.insertAdjacentHTML('beforeend',groupBox(s));
    }else return false;
    updatePreview();return true;
  }
  function navigate(name){
    document.querySelectorAll('#sideItems button').forEach(b=>b.classList.toggle('active',b.textContent===name));
    render(name);
  }
  const originalRender=renderDash,originalSelect=selectMenu;
  renderDash=function(a){
    if(a.name==='Vendedor')a.menu=['Resumen','Reclutamiento de cliente','Estado de establecimiento','Ventas realizadas','Mis liquidaciones','Anticipo','Actualizar clave'];
    if(a.name==='Administrador general')a.menu=['Resumen','Establecimientos','Acuerdos de venta','Reclamos y llamados','Captaciones agentes','Historial de ventas','Personal y roles','Presupuestos de agentes','Liquidación de agentes','Política de anticipos','Planes y precios','Portal público','Bitácora subadministrador'];
    if(a.name==='Subadministrador')a.menu=['Resumen','Establecimientos y recibos','Acuerdos de venta','Captaciones','Asistente cobranza','Clientes y Score','Reclamos y llamados','Historial de ventas','Personal y presupuestos','Presupuestos de agentes','Liquidación de agentes','Roles de pago y anticipos','Bitácora'];
    if(a.name==='Supervisor')a.menu=['Resumen','Equipo de agentes','Estado de establecimiento','Metas','Mis liquidaciones','Anticipo','Actualizar clave'];
    if(a.name==='Asistente de cobranza')a.menu=['Resumen','Clientes de establecimientos asignados','Reporte de actividad','Mis liquidaciones','Anticipo','Actualizar clave'];
    if(a.name==='Administrador general'&&!a.menu.includes('Asistente cobranza'))a.menu.splice(4,0,'Asistente cobranza','Estatus comercial');
    if(a.name==='Subadministrador')a.menu=a.menu.filter(x=>x!=='Bitácora'&&x!=='Presupuestos de agentes').map(x=>x==='Clientes y Score'?'Estatus comercial':x);
    if(a.name==='Administrador general')a.menu=a.menu.map(x=>x==='Presupuestos de agentes'?'Personal y presupuestos':x);
    originalRender(a);addProfile(a);
    if(['Administrador general','Subadministrador'].includes(a.name))unify(a);
    if(a.name==='Supervisor'){sup.agent=sup.month=null;render('Resumen')}
    if(a.name==='Vendedor')render('Resumen');
  };
  function unify(a){
    const list=['Resumen','Establecimientos','Acuerdos de venta','Reclamos y llamados','Asistente cobranza','Estatus comercial','Captaciones','Historial de ventas','Personal y roles','Personal y presupuestos','Liquidación de agentes','Roles de pago y anticipos'];
    if(a.name==='Administrador general')list.push('Política de anticipos','Planes y precios','Portal público','Bitácora subadministrador','Textos legales');
    document.getElementById('sideItems').innerHTML=list.map(n=>'<button type="button" onclick="selectMenu(this,\''+n+'\')">'+(n==='Captaciones'?'Captaciones de establecimientos':n)+'</button>').join('');
    document.querySelector('#sideItems button').classList.add('active');
  }
  selectMenu=function(b,name){if(render(name)){
    document.querySelectorAll('#sideItems button').forEach(x=>x.classList.toggle('active',x===b));return;
  }originalSelect(b,name)};
  function dialog(title,body){
    const el=document.createElement('div');el.className='agentModal';
    el.innerHTML='<div class="agentDialog" role="dialog" aria-label="'+esc(title)+'"><div class="agentIntro"><h2>'+esc(title)+'</h2>'+button('Cerrar','close')+'</div>'+body+'</div>';
    document.body.appendChild(el);
  }
  function preview(form){
    const s=read(),m=selected.payMonth,subtotal=[...form.querySelectorAll('.payInput')].reduce((n,i)=>n+Number(i.value||0),0);
    const deductions=s.advances.filter(a=>a.agent===AGENT&&a.status==='Aprobado'&&a.date.slice(0,7)===m&&!a.applied).reduce((n,a)=>n+Number(a.amount),0);
    return {subtotal,deductions,total:subtotal-deductions};
  }
  function updatePreview(){
    const f=document.querySelector('[data-work-form="payroll"]'),el=document.getElementById('payPreview');
    if(f&&el){const p=preview(f);el.innerHTML='Subtotal '+money(p.subtotal)+' · Anticipos '+money(p.deductions)+' · <b>Total '+money(p.total)+'</b>'}
  }
  document.addEventListener('input',e=>{if(e.target.classList.contains('payInput'))updatePreview()});
  document.addEventListener('change',e=>{
    const el=e.target;
    if(el.dataset.workChange){selected[el.dataset.workChange]=el.value||month();navigate(el.dataset.workChange==='month'?(role()==='Vendedor'&&document.querySelector('#sideItems .active')?.textContent==='Mis liquidaciones'?'Mis liquidaciones':'Ventas realizadas'):'Liquidación de agentes');return}
    if(el.hasAttribute('data-work-photo')&&el.files[0]){
      const f=el.files[0];if(!f.type.startsWith('image/')||f.size>1500000){showToast('Selecciona una imagen de hasta 1.5 MB.');return}
      const reader=new FileReader();reader.onload=()=>{const s=read();s.photos[activeAccount.person]=reader.result;save(s);renderDash(activeAccount);showToast('Foto de perfil actualizada')};reader.readAsDataURL(f);
    }
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-work-action]');if(!b)return;
    const action=b.dataset.workAction,id=b.dataset.id,s=read();
    if(action==='close'){b.closest('.agentModal')?.remove();return}
    if(action==='recruit'){navigate('Reclutamiento de cliente');return}
    if(action==='previousMonth'){
      const d=new Date(selected.month+'-15T12:00:00');d.setMonth(d.getMonth()-1);
      selected.month=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
      navigate(document.querySelector('#sideItems .active')?.textContent==='Mis liquidaciones'?'Mis liquidaciones':'Ventas realizadas');return;
    }
    if(action==='sampleGps'){b.closest('form').elements.gps.value='-2.1700, -79.8300';return}
    if(action==='gps'){
      const input=b.closest('form').elements.gps;
      if(!navigator.geolocation){showToast('Ubicación no disponible. Ingresa una referencia.');return}
      navigator.geolocation.getCurrentPosition(p=>{input.value=p.coords.latitude.toFixed(6)+', '+p.coords.longitude.toFixed(6)},()=>showToast('No se obtuvo la ubicación. Puedes ingresarla manualmente.'),{timeout:10000});return;
    }
    if(action==='detail'){
      const p=s.prospects.find(x=>String(x.id)===id);if(!p)return;
      dialog('Ficha del establecimiento','<h3>'+esc(p.name)+'</h3>'+[
        ['RUC o cédula',p.identity||p.ruc],['Dirección',p.address],['Teléfono',p.phone],['Contacto',p.contact],
        ['Página web',p.web],['Correo',p.email],['Redes sociales',p.social],['GPS',p.gps],['Plan de interés',p.plan],
        ['Fecha de registro',dateText(p.date)],['Fin de protección',dateText(p.until)],['Estado',p.status]
      ].map(x=>'<div class="row"><b>'+esc(x[0])+'</b><span>'+esc(x[1]||'—')+'</span></div>').join(''));return;
    }
    if(action==='affiliate'){
      const p=s.prospects.find(x=>String(x.id)===id);if(!p||!active(p))return;
      dialog('Enviar afiliación','<p>'+esc(p.name)+' · '+esc(p.plan)+'</p><div class="workActions">'+button('Enviar a administración','sendAffiliate',id,'primary')+'</div>');return;
    }
    if(action==='sendAffiliate'){
      const p=s.prospects.find(x=>String(x.id)===id);if(!p||!active(p))return;
      p.status='Afiliación solicitada';s.sales.push({id:uid(),name:p.name,identity:p.identity,plan:p.plan,agent:p.agent,date:date(),status:p.plan==='Gratuito'?'Plan gratuito':'Por confirmar',commission:null});
      save(s);b.closest('.agentModal')?.remove();navigate('Reclutamiento de cliente');showToast('Afiliación enviada a administración');return;
    }
    if(action==='confirmSale'){
      const x=s.sales.find(y=>String(y.id)===id);if(!x)return;
      dialog('Confirmar suscripción','<p>'+esc(x.name)+' · '+esc(x.plan)+'</p><form data-work-form="confirmSale" data-id="'+esc(id)+'"><button class="btn primary">Registrar pago confirmado</button></form>');return;
    }
    if(action==='approveAdvance'||action==='rejectAdvance'){
      const a=s.advances.find(x=>String(x.id)===id);if(!a||a.status!=='Pendiente')return;
      a.status=action==='approveAdvance'?'Aprobado':'Rechazado';save(s);navigate('Liquidación de agentes');showToast('Decisión registrada');return;
    }
    if(action==='print'){printSheet();return}
  });
  document.addEventListener('submit',e=>{
    const f=e.target.closest('[data-work-form]');if(!f)return;
    e.preventDefault();const d=Object.fromEntries(new FormData(f)),s=read(),kind=f.dataset.workForm;
    if(kind==='lookup'){
      const q=norm(d.query),matches=[...s.prospects.map(p=>({...p,kind:'prospect'})),...s.sales.map(p=>({...p,kind:'sale'}))].filter(p=>norm(p.name).includes(q)||norm(p.identity||p.ruc).includes(q));
      document.getElementById('workLookup').innerHTML=matches.length?matches.map(p=>'<div class="row"><b>'+esc(p.name)+'</b>'+pill(p.kind==='sale'&&['Pago confirmado','Plan gratuito'].includes(p.status)?'Vinculado a la red':p.kind==='prospect'&&active(p)?'Captado por '+p.agent+' · se libera en '+remaining(p.until)+' días':p.kind==='sale'&&p.status==='Por confirmar'?'Afiliación por confirmar':'Disponible para reclutar',p.kind==='prospect'&&active(p)?'goldpill':'')+'</div>').join(''):'<div class="workNotice">No se encontraron coincidencias.</div>';return;
    }
    if(kind==='capture'){
      const id=norm(d.identity);
      if(s.sales.some(x=>norm(x.identity)===id&&['Pago confirmado','Plan gratuito'].includes(x.status))){showToast('El establecimiento ya está vinculado a la red.');return}
      const p=s.prospects.find(x=>norm(x.identity||x.ruc)===id&&active(x));
      if(p){showToast('Captación vigente · '+remaining(p.until)+' días restantes.');return}
      s.prospects.unshift({...d,id:uid(),agent:who(),date:date(),until:date(45),status:'En decisión'});
      save(s);navigate(role()==='Supervisor'?'Estado de establecimiento':admin()?(role()==='Subadministrador'?'Captaciones':'Captaciones agentes'):'Reclutamiento de cliente');showToast('Establecimiento registrado');return;
    }
    if(kind==='advance'){
      const count=s.advances.filter(a=>a.agent===who()&&a.date.slice(0,7)===month()).length;
      if(!s.policy.enabled||Number(d.amount)>s.policy.max||Number(d.amount)<=0||count>=s.policy.limit){showToast('La solicitud supera la política vigente.');return}
      s.advances.push({id:uid(),agent:who(),date:date(),amount:Number(d.amount),reason:d.reason,status:'Pendiente'});
    }else if(kind==='confirmSale'){
      const x=s.sales.find(y=>String(y.id)===f.dataset.id);if(!x)return;x.status='Pago confirmado';x.date=date();
      const p=s.prospects.find(y=>norm(y.identity||y.ruc)===norm(x.identity)&&norm(x.identity));if(p)p.status='Afiliado';
      f.closest('.agentModal')?.remove();
    }else if(kind==='goal')s.goals[month()]={count:Number(d.count),amount:Number(d.amount)};
    else if(kind==='policy')s.policy={max:Number(d.max),limit:Number(d.limit),enabled:d.enabled==='yes'};
    else if(kind==='payroll'){
      const m=selected.payMonth;if(payrollFor(s,m))return;
      const p=preview(f);if(p.total<0){showToast('Los anticipos superan el subtotal. Revisa los valores.');return}
      const lines=paid(s,m).map(x=>({...x,value:Number(d['value_'+x.id]||0)}));
      s.payroll.push({agent:AGENT,month:m,lines,...p});
      s.advances.filter(a=>a.agent===AGENT&&a.status==='Aprobado'&&a.date.slice(0,7)===m&&!a.applied).forEach(a=>a.applied=m);
      lines.forEach(l=>{const x=s.sales.find(y=>y.id===l.id);if(x)x.commission=l.value});
    }else return;
    save(s);
    const target={advance:'Anticipo',confirmSale:role()==='Subadministrador'?'Historial de ventas':'Historial de ventas',goal:'Presupuestos de agentes',policy:'Política de anticipos',payroll:'Liquidación de agentes'}[kind];
    navigate(target);showToast('Registro guardado en la demostración');
  });
  function printSheet(){
    const s=read(),m=role()==='Vendedor'?selected.month:selected.payMonth,p=payrollFor(s,m);if(!p)return;
    document.getElementById('printSheet')?.remove();
    const el=document.createElement('section');el.id='printSheet';
    el.innerHTML='<h1>Directo Ecuador</h1><h2>Liquidación mensual de agente</h2><p>Agente Ven 002 · '+esc(AGENT)+' · Periodo '+esc(m)+'</p>'+payrollDetails(s,p);
    document.body.appendChild(el);window.print();
  }
  window.addEventListener('storage',e=>{if(e.key===KEY&&activeAccount)renderDash(activeAccount)});
})();

(()=>{const b=document.createElement('button');b.id='themeBtn';b.type='button';
const set=d=>{document.documentElement.classList.toggle('dark',d);b.textContent=d?'☀️ Claro':'🌙 Oscuro'};
let d=false;try{d=localStorage.getItem('directoTema')==='oscuro'}catch(e){}
set(d);b.onclick=()=>{d=!d;set(d);try{localStorage.setItem('directoTema',d?'oscuro':'claro')}catch(e){}};document.body.appendChild(b)})();
