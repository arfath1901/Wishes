<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Happy Birthday, My Love ❤️</title>
  <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css">
</head>
<body>
  <div class="hearts" aria-hidden="true"></div>

  <section class="screen" id="loveScreen">
    <main class="card">
      <div class="emoji">💗</div>
      <p class="subtitle">A special birthday surprise</p>
      <h1>Hello, Birthday Girl! 🎂</h1>
      <h2>Do you love me? 🥺</h2>
      <p class="description">Before your birthday surprise begins, I have something important to ask you.</p>
      <div class="buttons">
        <button class="yes" id="loveYes">Yes ❤️</button>
        <button class="no" id="loveNo">No 🙈</button>
      </div>
      <p class="response" id="loveMessage"></p>
    </main>
  </section>


  <audio id="bgMusic" loop preload="auto">
    <source src="${pageContext.request.contextPath}/audio/birthday-music.mp3" type="audio/mpeg">
    <source src="${pageContext.request.contextPath}/audio/birthday-music.m4a" type="audio/mp4">
  </audio>

  <!-- YOUR OWN voice message. Add your recording as audio/voice-message.mp3 -->
  <audio id="voiceMessage" preload="auto">
    <source src="${pageContext.request.contextPath}/audio/birthday-song.mp3" type="audio/mpeg">
    <source src="${pageContext.request.contextPath}/audio/voice-message.m4a" type="audio/mp4">
    <source src="${pageContext.request.contextPath}/audio/voice-message.ogg" type="audio/ogg">
    <source src="${pageContext.request.contextPath}/audio/birthday-song.wav" type="audio/wav">
  </audio>


  <section class="screen hidden" id="marriageScreen">
    <main class="card">
      <div class="emoji">💍</div>
      <p class="subtitle">One more question</p>
      <h1>Will you marry me?</h1>
      <p class="description">Chepu Nanni Marraige Cheskonthav ledha ?? Baga Chuskontha pleeeesssseeee..... Yes chepu😒</p>
      <div class="buttons">
        <button class="yes" id="marryYes">Yes, forever! 💕</button>
        <button class="no" id="marryNo">Not yet 🙈</button>
      </div>
      <p class="response" id="marryMessage"></p>
    </main>
  </section>

  <section class="screen hidden" id="cakeScreen">
    <main class="card cake-card">
      <p class="subtitle">Make a birthday wish</p>
      <h1>A cake just for you! 🎂</h1>
      <p class="description">Close your eyes, make a wish, then blow out the candles.</p>
      <div class="cake-scene">
        <div class="candles">
          <div class="candle"><span class="flame"></span></div>
          <div class="candle"><span class="flame"></span></div>
          <div class="candle"><span class="flame"></span></div>
        </div>
        <div class="cake-top"></div>
        <div class="cake-middle"><span class="icing"></span></div>
        <div class="cake-bottom"><span class="icing"></span></div>
        <div class="plate"></div>
      </div>
      <button class="yes blow-button" id="blowButton">Blow the candles ✨</button>
      <p class="response" id="cakeMessage">Tap the button when you're ready! 💨</p>
      <p class="music-note hidden" id="musicNote">🎵 Birthday music is playing!</p>
    </main>
  </section>

  <section id="birthdayScreen" class="hidden">
    <header class="birthday-header">
      <div class="emoji">🎉❤️🎂</div>
      <p class="subtitle">Today is all about you</p>
      <h1 id="birthdayTitle">Happy Birthday, My Girl!</h1>
      <p class="intro" id="birthdayIntro">My Dear Potti Madam❤️, Happy Birthday ra 😍, May this birthday brings you a lot of Happiness, Success, Health, Stay Energitic. May all ur dreams comes to true.Enjoy ur day keep always smiling😊, Your My Endless Happiness,
      Sorry for not celebrating together, Bez of exams😭, Next time we celebrate together I love💕, I Miss u soo much Potti Girl❤️. manchi ga chaduvo koni Manchi salary thiskoni Nanni baga chusko Sare na, Em chuskonthav Kadha, chuskonthavle Na Bangaram kada,
      Yapudu Happy gane undali, Ur my Happines, Sorry entha varaku nenu emaina tappu chesi unte😒. suppose niku nalo emaina changes kavali ante u can ask this is ur day, I Miss u soo much 😭. Baga Focus cheyi Ur boy is always with u, Once again happy birthday baby❤️</p>
      <div class="wish-box" id="wishBox">
        <h2>My Birthday Wishes For You 💌</h2>
        <p>Loading your birthday wishes...</p>
      </div>
    </header>

    <section class="memories-section">
      <p class="subtitle">A little collection of us</p>
      <h2>Our Beautiful Memories 📸</h2>
      <p class="intro">Every picture has a story, and every story reminds me of you.</p>
      <div class="gallery">
        <article class="memory-card">
          <img src="${pageContext.request.contextPath}/images/photo1.jpg" alt="Our first memory">
          <h3>Our First Memory ❤️</h3>
          <p>Mana 1st Meet 1st photo epuduki kuda gurthusthundhi, Buffalo apude antha bagunoo..😭, I miss those days😒</p>
        </article>
        <article class="memory-card">
          <img src="${pageContext.request.contextPath}/images/photo2.jpg" alt="A beautiful moment">
          <h3>1st Kiss echina Moment 🥰</h3>
          <p>Gurthundha Aroju mi frd bday unda mana Gupta lo meet ayintimi aroju 1st kiss echina moment</p>
        </article>
        <article class="memory-card">
          <img src="${pageContext.request.contextPath}/images/photo3.jpg" alt="A memory together">
          <h3>Sudden Suprise Moment 💕</h3>
          <p>Buffalo natho 3-4 days chat cheyale, call kuda cheyale, next day nenu mi college ki vacha kadha gurthundha, Apdu thiskonna photo edi</p>
        </article>
        <article class="memory-card">
          <img src="${pageContext.request.contextPath}/images/photo4.jpg" alt="Her beautiful smile">
          <h3>Bus-stand Meet-up 🌸</h3>
          <p>Aroju maki college unda nuvu Majestic ki vachi meet avudam ani adagina moment gurthundha.</p>
        </article>
        <article class="memory-card">
          <img src="${pageContext.request.contextPath}/images/photo5.jpg" alt="A special day">
          <h3>Same Color dress Meet-up ✨</h3>
          <p>White color Dress veskoni cubbon park lo meet ayina moment gurthundha, I can't forget that moment😍</p>
        </article>
        <article class="memory-card">
          <img src="${pageContext.request.contextPath}/images/photo6.jpg" alt="A special day">
          <h3>Lalbag Meet-up ✨</h3>
          <p>labbag lo meet ayindam + Some uncle vachi mi eddaraki marriage ayithundi ani 200 ki some juice echi mosam chesindhi gurthundha🤣 + some betting vesindhi gurthundha</p>
        </article>
        <article class="memory-card">
          <img src="${pageContext.request.contextPath}/images/photo7.jpg" alt="A special day">
          <h3>Cubbon park meet-up ✨</h3>
          <p>Gurthundha same edhe month lo adhe last year mana Flower show ki meet ayina moment + nuvu na chey patukoni story ki vesindhi😊</p>
        </article>
        <article class="memory-card">
          <img src="${pageContext.request.contextPath}/images/photo8.jpg" alt="A special day">
          <h3>Engagement ✨</h3>
          <p>Mana Engagement gurthundha Buslo ayindhe, Sahana akka proof ani cheskonnam kadha, Esari Malli cheskondam nuve ring techi veyi Ok naa</p>
        </article>
      </div>
    </section>

    <section class="final-letter">
      <div class="emoji">💌</div>
      <h2>One Last Thing, Baby...</h2>
      <p>Happy Birthday once again Dear❤️💚.

I may not always find the perfect words, but I hope you always feel how much you mean to me. Thank you for being with me. I want to keep creating beautiful memories with you I love U forever😍,Ur My Happines forever❤️💚. I wish U may understand How much i loving u.
I'm Soo lucky to have GF like u, Please Stay forever please I never want to loose u,
I love you so much, Baby❤️💚, Miss u😒
      I Would u won't like it Sorry i try my best next time..</p>
      <h3>Forever yours ❤️💚</h3>
    </section>
    <footer>Made with endless love❤️ Dear Potti Madam</footer>
  </section>

  <script>
    // Context path is supplied by JSP so the JavaScript works when deployed under a Tomcat context.
    window.APP_CONTEXT = "${pageContext.request.contextPath}";
  </script>
  <script src="${pageContext.request.contextPath}/js/script.js"></script>


</body>
</html>


