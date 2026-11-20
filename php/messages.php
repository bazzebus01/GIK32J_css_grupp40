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
</head>
<body>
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

    <br>
    <a href="../index.html">Tillbaka till startsidan</a>
  </main>
</body>
</html>
 
 