<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

define('DB_HOST', 'localhost');
define('DB_USER', 'pulsetech_user');
define('DB_PASS', 'pulsetech123'); 
define('DB_NAME', 'pulsetech_news');

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);

if ($conn->connect_error) {
    
    die("Connection failed: " . $conn->connect_error);
}

$conn->set_charset("utf8mb4");

?>