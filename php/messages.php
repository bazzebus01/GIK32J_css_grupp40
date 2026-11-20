<?php

$name = trim($_POST['name'] ?? '');
$email = trim($_POST['epost'] ?? '');
$message = trim($_POST['message'] ?? '');

?>
<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <title>Kontaktbekräftelse</title>
  <link rel="stylesheet" href="../css/stylesheet.css">
</head>
<body>
          <!--bild som header(?), css.-->
  <header class="banner">
        <h1>Mr Beast Portfolio</h1>
        <img class="banner__image" src="../photos/header.png" height="250" alt="">
    </header>

    <!--navigations fält för att ta sig till olika sidor.-->
    <nav aria-label="Huvudmeny">
        <ul>
            <li><a href="../index.html">Startsida</a></li>
            <li><a href="pages/aboutMe.html">Om mig</a> </li>
            <li><a href="pages/education.html">Utbildning</a></li>
            <li><a href="pages/competencies.html">Kompetenser</a></li>
            <li><a href="pages/projects.html">Mina projekt</a></li>
            <li><a href="pages/contact.html">Kontakta mig</a></li>
        </ul>
    </nav>
  <main>
    <h1>Tack för ditt meddelande!</h1>

    <?php
    // 5. Servervalidering
    if($name === ''){
        echo "<p>Du måste ange ditt namn.</p>";
    } elseif($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)){
        echo "<p>Du måste ange en giltig e-postadress.</p>";
    } elseif($message !== ''){
                ?>
        <p>tack för ditt meddelande <strong><?php echo htmlspecialchars($name);?>!</strong></p>
        <p>Jag återkommer med svar så fort som möjligt till <?php echo htmlspecialchars($email)?>.</p>
        <?php
    }
    ?>


        <!--fotnot, länk till "contact" och länkar som github, linkedin m.m.-->
    <footer>
        <article>
            <h2>Tack för att du besöker min portfolio!</h2>
            <ul>
                <li><a href="pages/contact.html">Kontakta mig</a></li>
                <li><a href="https://github.com/" target="_blank" rel="noopener">Github</a></li>
                <li><a href="https://www.linkedin.com/" target="_blank" rel="noopener">LinkedIn</a></li>
            </ul>
            <p><strong>OBS! Detta är en fiktionell sida. Datan och personerna har ingen koppling.</strong></p>
        </article>
    </footer>

  </main>
</body>
</html>
 
 