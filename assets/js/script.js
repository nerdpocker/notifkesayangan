const btnPlay = document.querySelector('#button .mulai')
const messege = document.querySelector('.messege-box')
const messege1 = document.querySelector('.messege-box1')
const messege2 = document.querySelector('.messege-box2')
const messege2P = document.querySelector('.messege-box2 .pesan p')
const hilang1 = document.querySelector('.hilang1')
const nama = document.querySelectorAll('.nama h2')[0]
const nama1 = document.querySelectorAll('.nama h2')[1]
const waktu = document.getElementById('waktu')
const jam = waktu.querySelector('h1')
const hari = waktu.querySelector('p')
const bg1 = document.querySelector('.background1')
const bg2 = document.querySelector('.background2')
const body = document.querySelector('.body')
const audio = document.querySelector('.audio')

body.classList.add('background1')

const date = new Date()
const hour = String(date.getHours()).padStart(2, '0')
const minutes = String(date.getMinutes()).padStart(2, '0')
const day = date.getDay()
const tgl = date.getDate()
const month = date.getMonth()
const year = date.getFullYear()

hari.innerHTML = `${dayID()}, ${tgl} ${monthID()} ${year}`
jam.innerHTML = `${hour}:${minutes}`


// ================================
// ISI PESAN
// ================================

const pengirim = "jesscantikmanisluculucu"

const pesan = `happy 3rd mensive, my CAHL <333

can’t believe it’s already been three months of putting up with each other. thank you for being my favorite person to annoy, my best friend, and the guy who always keeps me grounded. i really appreciate all the little things you do for me, from checking up on me to just making every boring day feel so much lighter and funnier ;)

sorry in advance (and for the past three months) whenever i get too busy or accidentally make you feel less of a priority. i promise you’re always my number #1, and thank you for never getting tired of me.

ps: seriously, stop kebanyakan gaenakaann bczz literally i know you keep so much to yourself even things about me too 🙄 

thank you for making these past three months the happiest ones. love you endlessly, citoofell!
`


if (pengirim) {
  nama.innerHTML = pengirim
  nama1.innerHTML = pengirim
} else {
  nama.innerHTML = "Nama Kamu"
  nama1.innerHTML = "Nama Kamu"
}


// ================================
// TOMBOL MULAI
// ================================

btnPlay.addEventListener('click', () => {

  audio.play()

  messege1.style.display = "block"
  messege1.style.transform = "translateX(0)"

  btnPlay.style.display = "none"
  hilang1.style.display = "block"

})


// ================================
// TOMBOL LANJUT
// ================================

hilang1.addEventListener('click', () => {

  messege1.style.display = "none"

  messege2.style.transform = "translateX(0)"

  hilang1.style.display = "none"



    let i = 0
    const speed = 50

    // ================================
    // PESAN YANG AKAN DIKETIK
    // ================================

    const txt = `heyyyy sayangg. ${pesan}`


    // ================================
    // TYPEWRITER
    // ================================

    const typeWriter = () => {

      if (i < txt.length) {

        messege2P.innerHTML += txt.charAt(i)

        i++

        messege2.classList.remove('kelip')

        setTimeout(typeWriter, speed)

      } else {

        messege2.classList.add('kelip')

        body.classList.replace(
          'background1',
          'background2'
        )

        body.classList.add('muncul')
      }
    }

    typeWriter()
})

