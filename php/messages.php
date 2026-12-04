<?php

$name = trim($_POST['name'] ?? '');
$email = trim($_POST['epost'] ?? '');
$message = trim($_POST['message'] ?? '');

?>
<!DOCTYPE html>
<html lang="sv">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Bekräftelse på skickat meddelande till Mr Beast, återkoppling om att meddelandet har skickats och att svar kommer så snart som möjligt.">
    <title>Mr Beast - Kontaktbekräftelse</title>
    <link rel="stylesheet" href="../css/style.css">
    <link rel="icon" type="image/x-icon" href="../photos/favicon.ico">
  <script src="../js/script.js" defer></script>
</head>
<body>
        <!--bild som header(?), css.-->
        <header class="banner">
            <h1 class="banner__title">Mr Beast Portfolio</h1>
            <img class="banner__image" src="../photos/header.png" height="250" width="1200" alt="">
            
            <!--navigations fält för att ta sig till olika sidor.-->
            <nav class="main-nav" aria-label="Huvudmeny">
                <ul class="main-nav__list">
                    <li class="main-nav__item"><a class="main-nav__link" href="../index.html" aria-current="page">Startsida</a></li>
                    <li class="main-nav__item"><a class="main-nav__link" href="../pages/about-me.html">Om mig</a></li>
                    <li class="main-nav__item"><a class="main-nav__link" href="../pages/education.html">Utbildning</a></li>
                    <li class="main-nav__item"><a class="main-nav__link" href="../pages/competencies.html">Kompetenser</a></li>
                    <li class="main-nav__item"><a class="main-nav__link" href="../pages/projects.html">Mina projekt</a></li>
                    <li class="main-nav__item"><a class="main-nav__link main-nav__link--active" href="../pages/contact.html" aria-current="page">Kontakta mig</a></li>
                </ul>
            </nav>
        </header>
    <main class="site-main">
        <section class="confirmation" aria-labelledby="confirmation-heading">
            <h2 class="confirmation__subtitle" id="confirmation-heading">Tack <?php echo htmlspecialchars($name)?> för ditt meddelande</h2>
            <p class="confirmation__text">Jag återkommer med svar så fort som möjligt till <?php echo htmlspecialchars($email)?>.</p>
        </section>

  </main>
        <!--fotnot, länk till "contact" och länkar som github, linkedin m.m.-->
        <footer class="site-footer">
            <h2 class="site-footer__thank-you">Tack för att du besöker min portfolio!</h2>
            <ul class="site-footer__list">
                <li class="site-footer__item"><a class="site-footer__link" href="../pages/contact.html">Kontakta mig</a></li>
                <li class="site-footer__item"><a class="site-footer__link" href="https://github.com/" target="_blank" rel="noopener">Github (öppnas i ny flik)</a></li>
                <li class="site-footer__item"><a class="site-footer__link" href="https://www.linkedin.com/" target="_blank" rel="noopener">LinkedIn (öppnas i ny flik)</a></li>
            </ul>
            <p class="site-footer__disclaimer"><strong>OBS! Detta är en fiktionell sida. Datan och personerna har ingen koppling.</strong></p>
        </footer>
</body>
</html>
 
 