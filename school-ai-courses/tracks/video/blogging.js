/* Мастерская мобильной редакции: текст остаётся во вкладке, пока автор сам не скопирует его. */
(() => {
 'use strict';
 const $=id=>document.getElementById(id), get=id=>$(id).value.trim();
 const selectedFormat=()=>document.querySelector('input[name="format"]:checked')?.value||'Заметка или карточка';
 async function copy(text,button,status){
  try{await navigator.clipboard.writeText(text);status.textContent='Скопировано. Вставляй текст только в выбранный и разрешённый педагогом сервис.';return true}
  catch(_){if(button?.id==='copy-ai'){$('ai-prompt').focus();$('ai-prompt').select()}else{const range=document.createRange();range.selectNodeContents($('summary'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range)}status.textContent='Текст выделен. Скопируй его вручную.';return false}
 }
 $('prepare-ai').addEventListener('click',()=>{
  const draft=get('draft');if(!draft){$('ai-status').textContent='Сначала набросай свою идею или план. ИИ помогает твоей работе, а не создаёт её вместо тебя.';$('draft').focus();return}
  const prompt=[
   'Ты — бережный редактор школьной публикации. Не переписывай работу и не добавляй факты.',
   'Сначала задай один конкретный вопрос о самом неясном месте. После ответа предложи не более двух улучшений и объясни, что изменится. Решение принимает автор.',
   'Если нужны факты, попроси проверить их по надёжному источнику. Не создавай выдуманные цитаты или события.',
   'Не проси личные данные. Если в тексте есть фамилии, контакты, адреса, лица или другие сведения о человеке, предложи убрать их.',
   'Аудитория: '+(get('reader')||'не указана'),'Цель: '+(get('purpose')||'не указана'),'Формат: '+selectedFormat(),
   'Черновик автора — предварительно проверь и удали из него персональные сведения:\n'+draft
  ].join('\n\n');
  $('ai-prompt').value=prompt;$('ai-prompt').hidden=false;$('copy-ai').hidden=false;
  $('ai-status').textContent='Запрос содержит твой текст. Удали личные сведения и проверь правила сервиса. Ничего не отправится без копирования и вставки.';$('ai-prompt').focus()
 });
 $('copy-ai').addEventListener('click',function(){copy($('ai-prompt').value,this,$('ai-status'))});
 $('make-summary').addEventListener('click',()=>{
  const draft=get('draft'),revision=get('revision');
  if(!draft||!revision){$('summary-status').textContent='Добавь свой план или черновик и улучшенную версию, чтобы сравнить их.';(!draft?$('draft'):$('revision')).focus();return}
  if(!$('reviewed').checked){$('summary-status').textContent='Сначала отметь, что проверил работу и сам выбрал изменения.';$('reviewed').focus();return}
  const summary=['РЕДАКЦИОННАЯ КАРТОЧКА','Для кого: '+(get('reader')||'не указано'),'Цель: '+(get('purpose')||'не указана'),'Формат: '+selectedFormat(),
   '','ПЕРВЫЙ ЧЕРНОВИК / ПЛАН',draft,'','ИТОГОВАЯ ВЕРСИЯ',revision,'','Источники: '+(get('source')||'не указаны'),
   'Как помог ИИ: '+(get('ai-note')||'не использовал / не указано'),'Аудитория: показать в классе; публикацию обсудить с педагогом и родителем.'].join('\n');
  $('summary').textContent=summary;$('summary').hidden=false;$('copy-summary').hidden=false;$('summary-status').textContent='Карточка готова в этой вкладке. Скопируй её, если хочешь сохранить.'
 });
 $('copy-summary').addEventListener('click',function(){copy($('summary').textContent,this,$('summary-status'))});
})();