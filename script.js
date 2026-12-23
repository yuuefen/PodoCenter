const menuToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuToggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
const categoryToggle=document.querySelector('.category-toggle');
const categoryDetails=document.querySelector('.category-details');
categoryToggle?.addEventListener('click',()=>{const expanded=categoryToggle.getAttribute('aria-expanded')==='true';categoryToggle.setAttribute('aria-expanded',String(!expanded));categoryDetails.hidden=expanded;categoryToggle.firstChild.textContent=expanded?'Чем отличаются категории ':'Скрыть пояснение ';});
const tabs=[...document.querySelectorAll('.form-tab')];
const form=document.getElementById('lead-form');
const visitFields=document.getElementById('visit-fields');
const messageField=document.getElementById('message-field');
const requestType=form.querySelector('[name=request_type]');
const status=form.querySelector('.form-status');
const phone=form.querySelector('[name=phone]');
function digits(value){return value.replace(/\D/g,'').slice(0,11)}
phone.addEventListener('input',()=>{let d=digits(phone.value);if(d.startsWith('8'))d='7'+d.slice(1);if(d.length&& !d.startsWith('7'))d='7'+d;let out='+7';if(d.length>1)out+=' ('+d.slice(1,4);if(d.length>=4)out+=')';if(d.length>4)out+=' '+d.slice(4,7);if(d.length>7)out+='-'+d.slice(7,9);if(d.length>9)out+='-'+d.slice(9,11);phone.value=out;});
tabs.forEach(tab=>tab.addEventListener('click',()=>{tabs.forEach(t=>{t.classList.remove('active');t.setAttribute('aria-selected','false')});tab.classList.add('active');tab.setAttribute('aria-selected','true');const type=tab.dataset.form;requestType.value=type==='visit'?'Запись на приём':type==='call'?'Обратный звонок':'Вопрос подологу';visitFields.classList.toggle('hidden',type!=='visit');messageField.classList.toggle('hidden',type==='call');form.querySelector('[name=date]').required=type==='visit';form.querySelector('[name=format]').required=type==='visit';form.querySelector('[name=message]').required=type==='question';form.querySelector('.form-submit').innerHTML=type==='call'?'Заказать звонок <svg><use href="#i-arrow"/></svg>':type==='question'?'Отправить вопрос <svg><use href="#i-arrow"/></svg>':'Записаться на приём <svg><use href="#i-arrow"/></svg>';status.textContent='Демонстрационная форма: подключите CRM или сервис обработки заявок перед публикацией.';}));
form.addEventListener('submit',event=>{event.preventDefault();const raw=digits(phone.value);if(raw.length!==11){status.textContent='Пожалуйста, проверьте номер телефона.';phone.focus();return;}status.textContent='Форма проверена. Для приёма заявок подключите CRM или endpoint формы; сейчас данные никуда не отправляются.';});
