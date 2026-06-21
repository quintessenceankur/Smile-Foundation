<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $amt = $_POST['amount'] ?? 0;
  // Log to CSV or database
  file_put_contents('donation_logs.csv', "$amt,".date('c')."\n", FILE_APPEND);
  echo 'Logged';
  exit;
}
// Show basic response or error
echo 'Invalid request';
?>
