// ── LOADER ──
window.addEventListener('load',()=>{
  setTimeout(()=>document.getElementById('loader').classList.add('hide'),1800)
})

// ── NAV ──
const nav=document.getElementById('nav')
const heroBg=document.getElementById('heroBg')
setTimeout(()=>heroBg.classList.add('ken'),100)
window.addEventListener('scroll',()=>{
  nav.classList.toggle('scrolled',window.scrollY>80)
},{passive:true})

// ── MOBILE MENU ──
const mob=document.getElementById('mob')
document.getElementById('ham').addEventListener('click',()=>{mob.classList.add('open');document.body.style.overflow='hidden'})
function closeMob(){mob.classList.remove('open');document.body.style.overflow=''}
document.getElementById('mobX').addEventListener('click',closeMob)

// ── SCROLL REVEAL ──
const ro=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');ro.unobserve(e.target)}})
},{threshold:.1,rootMargin:'0px 0px -40px 0px'})
document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el=>ro.observe(el))

// ── SMOOTH ANCHOR SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const t=document.querySelector(a.getAttribute('href'))
    if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'})}
  })
})

// ── MENU FILTER ──
document.querySelectorAll('.mf-btn').forEach(btn=>{
  btn.addEventListener('click',function(){
    document.querySelectorAll('.mf-btn').forEach(b=>b.classList.remove('on'))
    this.classList.add('on')
    const cat=this.dataset.cat
    document.querySelectorAll('.menu-card').forEach(card=>{
      if(cat==='all'||card.dataset.category===cat){
        card.style.display='block'
        card.style.animation='fadeIn .4s ease forwards'
      } else {
        card.style.display='none'
      }
    })
  })
})

// ── BOOKING MODAL ──
function openBooking(){
  document.getElementById('bookingModal').classList.add('open')
  document.body.style.overflow='hidden'
}
function closeBooking(){
  document.getElementById('bookingModal').classList.remove('open')
  document.body.style.overflow=''
  document.getElementById('confMsg').classList.remove('show')
}
document.getElementById('bookingModal').addEventListener('click',function(e){
  if(e.target===this)closeBooking()
})

// ── TABS ──
document.querySelectorAll('.tab-btn').forEach(btn=>{
  btn.addEventListener('click',function(){
    document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('on'))
    document.querySelectorAll('.tab-content').forEach(c=>c.classList.remove('on'))
    this.classList.add('on')
    document.getElementById('tab-'+this.dataset.tab).classList.add('on')
  })
})

// ── PAYMENT SELECTION ──
function selectPay(type){
  document.getElementById('pay-mpesa').classList.toggle('sel',type==='mpesa')
  document.getElementById('pay-arrival').classList.toggle('sel',type==='arrival')
  document.getElementById('mpesa-num').classList.toggle('show',type==='mpesa')
}

// ── SUBMIT BOOKING ──
function submitBooking(){
  const name=document.getElementById('r-name').value.trim()
  const phone=document.getElementById('r-phone').value.trim()
  const date=document.getElementById('r-date').value
  const time=document.getElementById('r-time').value
  const guests=document.getElementById('r-guests').value

  if(!name){alert('Please enter your name.');return}
  if(!phone){alert('Please enter your phone number.');return}
  if(!date){alert('Please select a date.');return}
  if(!time){alert('Please select a time.');return}
  if(!guests){alert('Please select number of guests.');return}

  document.getElementById('conf-phone').textContent=phone
  document.getElementById('confMsg').classList.add('show')

  // Also update WhatsApp link with details
  const msg=`Hello Malava Hotel & Bakery, I would like to make a reservation.%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ADate: ${encodeURIComponent(date)}%0ATime: ${encodeURIComponent(time)}%0AGuests: ${encodeURIComponent(guests)}`
  document.getElementById('wa-book-btn').href=`https://wa.me/254718686770?text=${msg}`

  document.getElementById('confMsg').scrollIntoView({behavior:'smooth',block:'nearest'})
}

// ── WA BOOK LINK default ──
document.getElementById('wa-book-btn').href='reservation'
