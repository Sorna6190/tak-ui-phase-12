(()=>{
  'use strict';
  const state = {
    baseUrl: 'http://127.0.0.1:4001',
    token: null,
    user: null,
    connected: false,
    arshia: {page:1,pageSize:20,q:'',categoryId:'',isActive:''},
    leads: {page:1,pageSize:20,q:'',country:'',province:'',city:'',category:'',brand:'',status:'',lat:'',lng:'',radiusKm:''},
    leadBootstrap: null,
    arshiaBootstrap: null,
    arshiaCategories: null,
    seq: 0
  };
  const $ = (s,root=document)=>root.querySelector(s);
  const esc = v => String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const nfmt = v => v===null||v===undefined||v===''?'—':new Intl.NumberFormat('fa-IR').format(Number(v));
  const statusBox=()=>$('#takApiStatusBox');
  function setStatus(message,kind='warn'){
    const box=statusBox();if(!box)return;box.className='tak-api-status '+kind;box.textContent=message;
  }
  function currentKey(){return $('#wsSidebar .ws-nav-item.active')?.dataset.wsNav||'';}
  function currentTab(){return $('#wsMain .ws-tab.active')?.dataset.wsTab||'overview';}
  function apiBase(){
    const raw=String($('#takApiBaseUrl')?.value||state.baseUrl).trim();
    const u=new URL(raw);
    if(!['http:','https:'].includes(u.protocol)||u.username||u.password||u.search||u.hash)throw new Error('آدرس API معتبر نیست.');
    const local=['localhost','127.0.0.1','::1'].includes(u.hostname);
    if(u.protocol!=='https:'&&!local)throw new Error('برای سرور غیرمحلی فقط HTTPS مجاز است.');
    u.pathname=u.pathname.replace(/\/+$/,'');
    return u;
  }
  async function rawRequest(path,{method='GET',body=null,auth=true,timeoutMs=12000,query=null}={}){
    const base=apiBase();
    const url=new URL(base.pathname.replace(/\/$/,'')+path,base.origin);
    if(url.origin!==base.origin)throw new Error('درخواست خارج از مبدأ مجاز مسدود شد.');
    if(query)Object.entries(query).forEach(([k,v])=>{if(v!==undefined&&v!==null&&String(v)!=='')url.searchParams.set(k,String(v))});
    const headers={Accept:'application/json'};
    if(body!==null)headers['Content-Type']='application/json';
    if(auth&&state.token)headers.Authorization='Bearer '+state.token;
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),timeoutMs);
    try{
      const response=await fetch(url.href,{
        method,headers,body:body===null?undefined:JSON.stringify(body),
        credentials:'omit',cache:'no-store',redirect:'error',signal:controller.signal
      });
      const raw=await response.text();
      let data=null;
      try{data=raw?JSON.parse(raw):null;}catch{throw new Error('پاسخ سرور JSON معتبر نیست.');}
      if(!response.ok){
        const message=data?.error||data?.message||('HTTP '+response.status);
        const error=new Error(message);error.status=response.status;error.payload=data;
        if(response.status===401&&auth){state.token=null;state.user=null;state.connected=false;updateConnectionButton();}
        throw error;
      }
      return data;
    }catch(error){
      if(error.name==='AbortError')throw new Error('مهلت پاسخ سرور تمام شد.');
      if(error instanceof TypeError)throw new Error('ارتباط با API برقرار نشد؛ آدرس، روشن بودن سرور و CORS را بررسی کن.');
      throw error;
    }finally{clearTimeout(timer);}
  }
  async function api(path,opts={}){if(!state.token)throw new Error('ابتدا با حساب TAK وارد شو.');return rawRequest(path,{...opts,auth:true});}
  function openModal(){const m=$('#takApiModal');m.classList.add('open');m.setAttribute('aria-hidden','false');$('#takApiBaseUrl').value=state.baseUrl;$('#takApiPhone').focus();}
  function closeModal(){const m=$('#takApiModal');m.classList.remove('open');m.setAttribute('aria-hidden','true');}
  function updateConnectionButton(){
    const b=$('#takApiConnectBtn');if(!b)return;
    b.dataset.connected=String(state.connected);
    b.textContent=state.connected?('● متصل: '+(state.user?.fullName||'TAK')):'◉ اتصال به بک‌اند';
    $('#takApiLogoutBtn').hidden=!state.connected;
    $('#takApiLoginFields').style.opacity=state.connected?'.65':'1';
    $('#takApiLoginBtn').disabled=state.connected;
    const sideStatus=$('#wsSidebar #wsApiStatus');
    if(sideStatus)sideStatus.textContent=state.connected?'API: متصل — '+(state.user?.fullName||'TAK'):'API: پیش‌نمایش / بدون نشست';
  }
  async function testHealth(){
    state.baseUrl=$('#takApiBaseUrl').value.trim();
    const health=await rawRequest('/health',{auth:false});
    const ready=await rawRequest('/ready',{auth:false});
    if(health?.ok!==true||ready?.ready!==true)throw new Error('سرور پاسخ داد اما وضعیت آمادگی دیتابیس تأیید نشد.');
    setStatus('سرور آماده است: '+(health.service||'TAK API')+' | Storage: '+(health.storage||'نامشخص'),'ok');
    return {health,ready};
  }
  async function login(){
    const phone=$('#takApiPhone').value.trim();
    const password=$('#takApiPassword').value;
    if(!phone||!password)throw new Error('شماره تلفن و گذرواژه را وارد کن.');
    await testHealth();
    setStatus('در حال احراز هویت…','warn');
    const result=await rawRequest('/api/auth/login',{method:'POST',auth:false,body:{phone,password}});
    if(!result?.token||!result?.user)throw new Error('پاسخ ورود ساختار مورد انتظار را ندارد.');
    state.token=result.token;
    const verified=await api('/api/auth/me');
    state.user=verified?.user||result.user;
    state.connected=true;
    $('#takApiPassword').value='';
    updateConnectionButton();
    setStatus('ورود موفق و نشست TAK تأیید شد. کاربر: '+(state.user.fullName||'')+' | نقش: '+(state.user.role||'نامشخص'),'ok');
    window.dispatchEvent(new CustomEvent('tak-api-authenticated',{detail:{user:state.user}}));
    refreshCurrentLiveScreen();
  }
  function logout(){
    state.token=null;state.user=null;state.connected=false;
    state.leadBootstrap=null;state.arshiaBootstrap=null;state.arshiaCategories=null;
    updateConnectionButton();
    setStatus('از نشست این صفحه خارج شدی. توکن از حافظه پاک شد.','warn');
    refreshCurrentLiveScreen();
  }
  function requireAuthHtml(){
    return `<div class="tak-live-empty"><b>برای مشاهده داده واقعی وارد سامانه TAK شو.</b><br>این صفحه تا قبل از احراز هویت هیچ آمار یا رکوردی را شبیه داده زنده نمایش نمی‌دهد.<br><button type="button" class="tak-live-btn primary" data-tak-open-login style="margin-top:12px">ورود به بک‌اند</button></div>`;
  }
  function renderApiError(error){
    const status=error?.status;
    if(status===401)return `<div class="tak-live-error">نشست معتبر نیست یا منقضی شده است. دوباره وارد سامانه شو.</div>`;
    if(status===403)return `<div class="tak-live-error">دسترسی این نقش برای مشاهده این اطلاعات مجاز نیست. سطح دسترسی از سرور تعیین می‌شود.</div>`;
    return `<div class="tak-live-error">دریافت داده ناموفق بود: ${esc(error?.message||'خطای نامشخص')}<br><small>داده نمونه جایگزین نشده است.</small><br><button type="button" class="tak-live-btn" data-tak-refresh-live>تلاش مجدد</button></div>`;
  }
  function liveBanner(title,desc){
    return `<div class="tak-live-banner"><div><b>${esc(title)}</b><small>${esc(desc)}</small></div><span class="tak-live-pill">● داده متصل به API</span></div>`;
  }
  function renderArshiaPage(){
    const target=$('#wsTabContent');if(!target)return;
    const filter=state.arshia;
    target.dataset.takLiveScreen='arshia-records';
    target.innerHTML=`<div class="tak-live-wrap">
      ${liveBanner('کاتالوگ زنده ARSHIA','فهرست محصولات از API اصلی TAK؛ دسترسی و company scope در سمت سرور اعمال می‌شود.')}
      <div class="tak-live-panel">
        <h3>فیلتر محصولات</h3>
        <form id="takArshiaFilter" class="tak-live-toolbar">
          <label>جست‌وجو<input id="takArshiaQ" value="${esc(filter.q)}" placeholder="نام، SKU یا بارکد"></label>
          <label>دسته‌بندی<select id="takArshiaCategory"><option value="">همه دسته‌ها</option>${(state.arshiaCategories||[]).map(c=>`<option value="${esc(c.id)}" ${filter.categoryId===c.id?'selected':''}>${esc(c.nameFa)}</option>`).join('')}</select></label>
          <label>وضعیت<select id="takArshiaActive"><option value="">همه</option><option value="true" ${filter.isActive==='true'?'selected':''}>فعال</option><option value="false" ${filter.isActive==='false'?'selected':''}>غیرفعال</option></select></label>
          <button class="primary" type="submit">اعمال فیلتر</button>
        </form>
        <div id="takArshiaResults" class="tak-live-loading">در حال دریافت محصولات از سرور…</div>
      </div>
    </div>`;
    loadArshiaProducts();
  }
  async function loadArshiaProducts(){
    const box=$('#takArshiaResults');if(!box)return;
    const f=state.arshia;const seq=++state.seq;
    box.innerHTML='<div class="tak-live-loading">در حال دریافت داده واقعی…</div>';
    try{
      if(!state.arshiaCategories){
        const [boot,cats]=await Promise.all([api('/api/arshia/bootstrap'),api('/api/arshia/categories')]);
        state.arshiaBootstrap=boot;state.arshiaCategories=cats?.items||[];
        const category=$('#takArshiaCategory');
        if(category)category.innerHTML='<option value="">همه دسته‌ها</option>'+state.arshiaCategories.map(c=>`<option value="${esc(c.id)}" ${f.categoryId===c.id?'selected':''}>${esc(c.nameFa)}</option>`).join('');
      }
      const contract=await import('./tak-api-contract.mjs');
      const result=await api('/api/arshia/products',{query:contract.toQueryParams({q:f.q,category_id:f.categoryId,is_active:f.isActive,page:f.page,pageSize:f.pageSize})});
      if(seq!==state.seq)return;
      const items=Array.isArray(result?.items)?result.items:[];
      const pagination=contract.getPagination(result,f.pageSize);
      const stats=state.arshiaBootstrap?.stats;
      const prices=items.map(i=>i.minEffectivePriceIrr).filter(v=>v!==null&&v!==undefined);
      box.innerHTML=`<div class="tak-live-kpis" style="margin-bottom:12px">
        <div class="tak-live-kpi"><small>کل محصولات ثبت‌شده</small><b>${nfmt(stats?.totalProducts??result.total)}</b><em>از API</em></div>
        <div class="tak-live-kpi"><small>محصولات فعال</small><b>${nfmt(stats?.activeProducts)}</b><em>از API</em></div>
        <div class="tak-live-kpi"><small>دسته‌بندی‌ها</small><b>${nfmt(stats?.categoriesCount??state.arshiaCategories?.length)}</b><em>از API</em></div>
        <div class="tak-live-kpi"><small>نتایج این صفحه</small><b>${nfmt(items.length)}</b><em>صفحه ${nfmt(result.page||f.page)}</em></div>
      </div>
      <div class="tak-live-table-wrap"><table class="tak-live-table"><thead><tr><th>محصول</th><th>SKU</th><th>دسته</th><th>بارکد</th><th>بسته‌بندی</th><th>واحد</th><th>حداقل قیمت مؤثر</th><th>وضعیت</th></tr></thead><tbody>
      ${items.length?items.map(i=>`<tr><td><b>${esc(i.nameFa)}</b></td><td dir="ltr">${esc(i.sku)}</td><td>${esc(i.categoryNameFa)}</td><td dir="ltr">${esc(i.barcode||'—')}</td><td>${esc(i.packSize||'—')}</td><td>${esc(i.unitOfMeasure||'—')}</td><td>${i.minEffectivePriceIrr==null?'—':nfmt(i.minEffectivePriceIrr)+' ریال'}</td><td>${i.isActive?'فعال':'غیرفعال'}</td></tr>`).join(''):`<tr><td colspan="8"><div class="tak-live-empty">برای این فیلتر محصولی یافت نشد.</div></td></tr>`}
      </tbody></table></div>
      <div class="tak-live-pagination"><span>کل نتایج: ${nfmt(result.total)} · صفحه ${nfmt(pagination.page)} از ${nfmt(pagination.pages)}</span><div><button type="button" data-arshia-page="${Math.max(1,pagination.page-1)}" ${pagination.page<=1?'disabled':''}>قبلی</button> <button type="button" data-arshia-page="${pagination.page+1}" ${pagination.page>=pagination.pages?'disabled':''}>بعدی</button></div></div>
      <div class="tak-live-note">قیمت‌ها عیناً با واحد IRR از API نمایش داده می‌شوند؛ تبدیل به تومان انجام نشده است. این صفحه فقط‌خواندنی است و هیچ تغییری در محصول یا قیمت ثبت نمی‌کند.</div>`;
    }catch(error){if(seq!==state.seq)return;box.innerHTML=renderApiError(error);}
  }
  function renderLeadPage(tab='overview'){
    const target=$('#wsTabContent');if(!target)return;
    target.dataset.takLiveScreen='lead-'+tab;
    const f=state.leads;
    target.innerHTML=`<div class="tak-live-wrap">
      ${liveBanner('هوش تجاری و سرنخ‌های جغرافیایی','داده‌های ثبت‌شده و مجاز در TAK؛ این API به‌تنهایی جست‌وجوی زنده اینترنتی یا نقشه انجام نمی‌دهد.')}
      <div id="takLeadKpis" class="tak-live-kpis">${tab==='overview'?'<div class="tak-live-loading">در حال دریافت خلاصه سرنخ‌ها…</div>':''}</div>
      <div class="tak-live-panel">
        <h3>جست‌وجو در سرنخ‌های موجود</h3>
        <form id="takLeadSearch" class="tak-live-toolbar">
          <label>عبارت جست‌وجو<input id="takLeadQ" value="${esc(f.q)}" placeholder="نام، نشانی یا عبارت مرتبط"></label>
          <label>استان<input id="takLeadProvince" value="${esc(f.province)}" placeholder="استان"></label>
          <label>شهر<input id="takLeadCity" value="${esc(f.city)}" placeholder="شهر"></label>
          <label>صنف<select id="takLeadCategory"><option value="">همه صنف‌ها</option>${(state.leadBootstrap?.categories||[]).map(c=>`<option value="${esc(c.code)}" ${f.category===c.code?'selected':''}>${esc(c.fa)}</option>`).join('')}</select></label>
          <label>برند مرتبط<select id="takLeadBrand"><option value="">همه برندها</option>${(state.leadBootstrap?.brands||[]).map(b=>`<option value="${esc(b.code)}" ${f.brand===b.code?'selected':''}>${esc(b.fa)}</option>`).join('')}</select></label>
          <label>وضعیت<select id="takLeadStatus"><option value="">همه وضعیت‌ها</option>${(state.leadBootstrap?.statuses||[]).map(s=>`<option value="${esc(s)}" ${f.status===s?'selected':''}>${esc(s)}</option>`).join('')}</select></label>
          <button class="primary" type="submit">جست‌وجوی سرور</button>
        </form>
        <div id="takLeadResults" class="tak-live-loading">در حال دریافت سرنخ‌ها…</div>
      </div>
      <div class="tak-live-note">نتایج از `/api/leads/search` می‌آیند و محدودیت مالکیت/نقش سمت سرور رعایت می‌شود. اطلاعات تماس در این فهرست نمایش داده نمی‌شوند. منبع Google Places در این نسخه غیرفعال است؛ scraping انجام نمی‌شود.</div>
    </div>`;
    loadLeads(tab==='overview');
  }
  async function loadLeads(withOverview=false){
    const box=$('#takLeadResults');if(!box)return;
    const seq=++state.seq;
    box.innerHTML='<div class="tak-live-loading">در حال دریافت داده واقعی از API…</div>';
    try{
      const bootPromise=state.leadBootstrap?Promise.resolve(state.leadBootstrap):api('/api/leads/bootstrap');
      const overviewPromise=withOverview?api('/api/leads/overview'):Promise.resolve(null);
      const [boot,overview]=await Promise.all([bootPromise,overviewPromise]);
      if(seq!==state.seq)return;
      state.leadBootstrap=boot;
      const filter=$('#takLeadCategory');
      if(filter)filter.innerHTML='<option value="">همه صنف‌ها</option>'+(boot.categories||[]).map(c=>`<option value="${esc(c.code)}" ${state.leads.category===c.code?'selected':''}>${esc(c.fa)}</option>`).join('');
      const brandFilter=$('#takLeadBrand');
      if(brandFilter)brandFilter.innerHTML='<option value="">همه برندها</option>'+(boot.brands||[]).map(b=>`<option value="${esc(b.code)}" ${state.leads.brand===b.code?'selected':''}>${esc(b.fa)}</option>`).join('');
      const statusFilter=$('#takLeadStatus');
      if(statusFilter)statusFilter.innerHTML='<option value="">همه وضعیت‌ها</option>'+(boot.statuses||[]).map(s=>`<option value="${esc(s)}" ${state.leads.status===s?'selected':''}>${esc(s)}</option>`).join('');
      if(overview){
        const k=overview.kpis||{};
        const kbox=$('#takLeadKpis');
        if(kbox)kbox.innerHTML=[
          ['کل سرنخ‌های قابل مشاهده',k.totalDiscovered],
          ['اعتبارسنجی‌شده',k.validated],
          ['واجدشرایط',k.qualified],
          ['تبدیل‌شده به مشتری/سفارش',k.converted]
        ].map(([label,value])=>`<div class="tak-live-kpi"><small>${label}</small><b>${nfmt(value??0)}</b><em>داده واقعی API</em></div>`).join('');
      }
      const f=state.leads;
      const result=await api('/api/leads/search',{query:{
        page:f.page,pageSize:f.pageSize,q:f.q,province:f.province,city:f.city,
        category:f.category,brand:f.brand,status:f.status,country:f.country,
        lat:f.lat,lng:f.lng,radiusKm:f.radiusKm
      }});
      if(seq!==state.seq)return;
      const items=Array.isArray(result?.items)?result.items:[];
      box.innerHTML=`<div class="tak-live-table-wrap"><table class="tak-live-table"><thead><tr><th>نام کسب‌وکار</th><th>صنف</th><th>استان</th><th>شهر</th><th>برند پیشنهادی</th><th>وضعیت</th><th>منبع</th><th>مجوز تماس</th></tr></thead><tbody>
      ${items.length?items.map(i=>`<tr><td><b>${esc(i.name)}</b></td><td>${esc(i.categoryLabelFa||i.category||'—')}</td><td>${esc(i.province||'—')}</td><td>${esc(i.city||'—')}</td><td>${esc(i.primaryBrand||'—')}</td><td>${esc(i.status||'—')}</td><td>${esc(i.sourceNameFa||i.sourceCode||'—')}</td><td>${i.doNotContact||i.contactPermission==='denied'?'منع تماس':i.contactPermission==='permitted'?'مجاز':'نامشخص'}</td></tr>`).join(''):`<tr><td colspan="8"><div class="tak-live-empty">سرنخی با این فیلترها پیدا نشد.</div></td></tr>`}
      </tbody></table></div>
      <div class="tak-live-pagination"><span>کل نتایج: ${nfmt(result.total)} · صفحه ${nfmt(result.page)} از ${nfmt(result.pages)}</span><div><button type="button" data-lead-page="${Math.max(1,f.page-1)}" ${f.page<=1?'disabled':''}>قبلی</button> <button type="button" data-lead-page="${f.page+1}" ${f.page>=Number(result.pages||1)?'disabled':''}>بعدی</button></div></div>`;
    }catch(error){if(seq!==state.seq)return;box.innerHTML=renderApiError(error);const k=$('#takLeadKpis');if(k&&withOverview)k.innerHTML=renderApiError(error);}
  }
  function renderCurrentLiveScreen(){
    const key=currentKey(),tab=currentTab(),target=$('#wsTabContent');if(!target)return;
    const screen=(key==='brand:arshia'&&tab==='records')?'arshia-records':
      (['geo-search','lead-management'].includes(key)&&['overview','records'].includes(tab))?'lead-'+tab:null;
    if(!screen){target.dataset.takLiveScreen='';return;}
    const recTab=$('#wsMain .ws-tab[data-ws-tab="records"]');
    if(recTab){const recLabel=key==='brand:arshia'?'کاتالوگ محصولات':(key==='geo-search'||key==='lead-management'?'فهرست سرنخ‌ها':'فهرست و سوابق');if(recTab.textContent!==recLabel)recTab.textContent=recLabel;}
    if(target.dataset.takLiveScreen===screen)return;
    if(!state.connected){
      target.dataset.takLiveScreen=screen;
      target.innerHTML=requireAuthHtml();
      return;
    }
    if(screen==='arshia-records'){renderArshiaPage();return;}
    renderLeadPage(tab);
  }
  function refreshCurrentLiveScreen(){
    const target=$('#wsTabContent');if(target)target.dataset.takLiveScreen='';
    renderCurrentLiveScreen();
  }
  function insertConnectionUi(){
    if(!$('#takApiConnectBtn')){
      const top=$('.topbar');const profile=$('#profileBtn');
      if(top){
        const btn=document.createElement('button');btn.id='takApiConnectBtn';btn.type='button';btn.className='top-pill';
        btn.textContent='◉ اتصال به بک‌اند';btn.addEventListener('click',openModal);
        top.insertBefore(btn,profile||null);
      }
    }
    if(!$('#takApiModal'))document.body.insertAdjacentHTML('beforeend',`
<div class="tak-api-modal" id="takApiModal" aria-hidden="true">
  <div class="tak-api-dialog" role="dialog" aria-modal="true" aria-labelledby="takApiTitle">
    <h2 id="takApiTitle">اتصال امن به بک‌اند TAK</h2>
    <p>این اتصال از API واقعی TAK SuperSite استفاده می‌کند. توکن فقط در حافظه همین صفحه می‌ماند و در localStorage یا فایل ذخیره نمی‌شود.</p>
    <div class="tak-api-field">
      <label for="takApiBaseUrl">آدرس API</label>
      <input id="takApiBaseUrl" type="url" value="http://127.0.0.1:4001" autocomplete="url" spellcheck="false">
    </div>
    <div class="tak-api-actions">
      <button type="button" id="takApiTestBtn">۱. بررسی سلامت سرور</button>
    </div>
    <div class="tak-api-status warn" id="takApiStatusBox" aria-live="polite">وضعیت: هنوز اتصالی برقرار نشده است.</div>
    <div id="takApiLoginFields">
      <div class="tak-api-field">
        <label for="takApiPhone">شماره تلفن حساب TAK</label>
        <input id="takApiPhone" type="tel" autocomplete="username" placeholder="+989xxxxxxxxx">
      </div>
      <div class="tak-api-field">
        <label for="takApiPassword">گذرواژه</label>
        <input id="takApiPassword" type="password" autocomplete="current-password" placeholder="گذرواژه حساب هلدینگ">
      </div>
      <div class="tak-api-actions">
        <button type="button" class="primary" id="takApiLoginBtn">ورود و بررسی دسترسی</button>
        <button type="button" class="danger" id="takApiLogoutBtn" hidden>خروج امن</button>
        <button type="button" id="takApiCloseBtn">بستن</button>
      </div>
    </div>
    <div class="tak-api-small">پیش‌نیاز اجرای محلی: بک‌اند روی پورت ۴۰۰۱ و رابط روی http://127.0.0.1:5180 اجرا شوند. در صورت تغییر CORS_ORIGINS، مبدأ رابط نیز باید در فهرست مجاز بک‌اند باشد. نام کاربری و رمز را فقط در فرم ورود وارد کن؛ هیچ secret سمت سرور را در این صفحه قرار نده.</div>
  </div>
</div>
`);
    $('#takApiTestBtn')?.addEventListener('click',async()=>{
      state.baseUrl=$('#takApiBaseUrl').value.trim();setStatus('در حال بررسی /health و /ready…','warn');
      try{await testHealth();}catch(e){setStatus(e.message,'error');}
    });
    $('#takApiLoginBtn')?.addEventListener('click',async()=>{
      const btn=$('#takApiLoginBtn');btn.disabled=true;setStatus('در حال ورود و تأیید نشست…','warn');
      try{await login();}catch(e){state.token=null;state.user=null;state.connected=false;updateConnectionButton();setStatus(e.message,'error');}
      finally{btn.disabled=state.connected;}
    });
    $('#takApiLogoutBtn')?.addEventListener('click',logout);
    $('#takApiCloseBtn')?.addEventListener('click',closeModal);
    $('#takApiModal')?.addEventListener('click',e=>{if(e.target.id==='takApiModal')closeModal();});
    $('#takApiPassword')?.addEventListener('keydown',e=>{if(e.key==='Enter')$('#takApiLoginBtn').click()});
    updateConnectionButton();
  }
  function attachWorkspaceActions(){
    const main=$('#wsMain');if(!main||main.dataset.takPhase12Bound)return;
    main.dataset.takPhase12Bound='true';
    main.addEventListener('submit',e=>{
      if(e.target.id==='takArshiaFilter'){
        e.preventDefault();state.arshia.q=$('#takArshiaQ')?.value.trim()||'';state.arshia.categoryId=$('#takArshiaCategory')?.value||'';state.arshia.isActive=$('#takArshiaActive')?.value||'';state.arshia.page=1;loadArshiaProducts();
      }
      if(e.target.id==='takLeadSearch'){
        e.preventDefault();
        state.leads.q=$('#takLeadQ')?.value.trim()||'';
        state.leads.province=$('#takLeadProvince')?.value.trim()||'';
        state.leads.city=$('#takLeadCity')?.value.trim()||'';
        state.leads.category=$('#takLeadCategory')?.value||'';
        state.leads.brand=$('#takLeadBrand')?.value||'';
        state.leads.status=$('#takLeadStatus')?.value||'';
        state.leads.page=1;loadLeads(currentTab()==='overview');
      }
    });
    main.addEventListener('click',e=>{
      const p=e.target.closest('[data-arshia-page]');if(p){state.arshia.page=Number(p.dataset.arshiaPage)||1;loadArshiaProducts();return;}
      const lp=e.target.closest('[data-lead-page]');if(lp){state.leads.page=Number(lp.dataset.leadPage)||1;loadLeads(currentTab()==='overview');return;}
      if(e.target.closest('[data-tak-open-login]')){openModal();return;}
      if(e.target.closest('[data-tak-refresh-live]')){refreshCurrentLiveScreen();return;}
    });
  }
  insertConnectionUi();
  attachWorkspaceActions();
  const main=$('#wsMain');
  if(main){
    const observer=new MutationObserver(()=>{attachWorkspaceActions();renderCurrentLiveScreen();});
    observer.observe(main,{childList:true,subtree:true});
  }
  window.addEventListener('tak-api-authenticated',refreshCurrentLiveScreen);
  window.TAKLiveAPI=Object.freeze({
    isConnected:()=>state.connected,
    getUser:()=>state.user?{...state.user}:null,
    logout,
    refresh:refreshCurrentLiveScreen
  });
})();
