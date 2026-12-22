(()=>{
const form=document.querySelector('#safariBookingForm')
const quota=document.querySelector('#bookingQuota'), vehicle=document.querySelector('#safariType')
const showPackage=key=>{
 const [mode,...category]=key.split('-')
 const type=category.join(' ')
 if(!['Canter','Gypsy'].includes(mode)||!['Advance','Current','Tatkal','Premium Tatkal'].includes(type))return
 const safari=form.querySelector('[name="travelService"][value="Jungle Safari"]')
 safari.checked=true
 const update=el=>el.dispatchEvent(new Event('change',{bubbles:true}))
 update(safari)
 quota.value=type.includes('Tatkal')?type:type+' Booking'
 update(quota)
 vehicle.value=type.includes('Tatkal')?'Gypsy Exclusive (6-Seater Jeep)':mode+' Sharing (Per Seat)'
 update(vehicle)
}
document.querySelectorAll('[data-package]').forEach(link=>{
 if(!form){link.href='index.html?option='+link.dataset.package+'#booking-form';return}
 link.addEventListener('click',()=>showPackage(link.dataset.package))
})
if(!form)return
const line=document.createElement('div')
line.className='package-summary';line.setAttribute('aria-live','polite')
form.prepend(line)
const refresh=()=>{
 line.hidden=!form.querySelector('[name="travelService"][value="Jungle Safari"]').checked
 line.textContent=(vehicle.value?vehicle.value.split(' ')[0]+' · ':'')+quota.value+' · On quote'
}
form.addEventListener('change',refresh)
document.querySelectorAll('a[href="#booking-form"]').forEach(a=>a.addEventListener('click',refresh))
showPackage(new URLSearchParams(location.search).get('option')||'')
refresh()
const foot=document.querySelector('.booking-note')
if(foot)foot.textContent='Private agency enquiry only. Rates on quote. Only a Forest Department permit confirms your safari.'
})();
