const API='https://solipseum-api.luxeverus.workers.dev';
export function setupStorage({read,apply}){
 const $=id=>document.getElementById(id);let token='',baseline='',busy=false;const key='solipseum.preview.draft.v1',sessionKey='solipseum.admin.session.v1';function remember(v){try{if(v)localStorage.setItem(sessionKey,v);else localStorage.removeItem(sessionKey)}catch{}}
 const status=s=>{$('storageStatus').textContent=s};
 const snapshot=()=>JSON.stringify(read());
 function buttons(){for(const id of ['saveWorking','loadWorking','publishWorking'])$(id).disabled=busy||!token;$('loadPublished').disabled=busy;$('adminLogin').disabled=busy;}
 async function request(path,method='GET',data){const headers={};if(path.startsWith('/api/admin/'))headers.Authorization='Bearer '+token;if(data!==undefined)headers['Content-Type']='application/json';const r=await fetch(API+path,{method,headers,body:data===undefined?undefined:JSON.stringify(data)});if(r.status===401&&path.startsWith('/api/admin/')){token='';remember('');buttons()}if(!r.ok)throw Error('HTTP '+r.status);return r.json()}
 async function run(fn){if(busy)return;busy=true;buttons();try{await fn()}catch(e){status('Ошибка: '+e.message)}finally{busy=false;buttons()}}
 function loaded(result){if(!result){status('Конфигурация отсутствует');return}apply(result.configuration);baseline=snapshot();status('Загружена ревизия '+result.revision)}
 $('adminLogin').onclick=()=>run(async()=>{const secret=$('adminToken').value;$('adminToken').value='';const r=await request('/api/session/login','POST',{token:secret});token=r.token;remember(token);status('Администратор авторизован')});
 $('adminLogout').onclick=()=>run(async()=>{if(token)await request('/api/admin/logout','POST');token='';remember('');$('adminToken').value='';status('Выход выполнен')});
 $('saveWorking').onclick=()=>run(async()=>{const data=read();const saved=JSON.stringify(data);const r=await request('/api/admin/working','PUT',data);baseline=saved;status('Рабочая ревизия '+r.result.revision+' сохранена')});
 $('loadWorking').onclick=()=>run(async()=>{if(snapshot()!==baseline&&!confirm('Заменить текущие настройки?'))return;loaded((await request('/api/admin/working')).result)});
 $('loadPublished').onclick=()=>run(async()=>{if(snapshot()!==baseline&&!confirm('Заменить текущие настройки?'))return;loaded((await request('/api/config/published')).result)});
 $('publishWorking').onclick=()=>run(async()=>{if(snapshot()!==baseline){status('Сначала сохрани рабочие настройки');return}if(!confirm('Опубликовать серверную рабочую конфигурацию?'))return;const r=await request('/api/admin/publish','POST');status('Опубликована ревизия '+r.result.revision)});
 $('restoreDraft').onclick=()=>{try{const raw=localStorage.getItem(key);if(raw&&confirm('Восстановить локальный черновик?')){apply(JSON.parse(raw));status('Локальный черновик восстановлен')}}catch(e){status('Ошибка черновика: '+e.message)}};
 baseline=snapshot();buttons();let last=baseline;
 setInterval(()=>{const now=snapshot();$('dirtyState').textContent=now===baseline?'Без локальных изменений':'Есть несохранённые изменения';if(now!==last){try{localStorage.setItem(key,now);last=now}catch(e){status('Локальное сохранение недоступно')}}},1000);
 return run(async()=>{try{token=localStorage.getItem(sessionKey)||''}catch{}if(token){try{await request('/api/admin/status');status('Сессия восстановлена')}catch(e){status('Проверка сессии: '+e.message)}}const r=await request('/api/config/published');if(snapshot()===last&&r.result){loaded(r.result);last=snapshot()}else if(!r.result)status('Используются заводские настройки')});
}
