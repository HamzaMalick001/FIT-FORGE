<?php

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "fitforge";

$conn = mysqli_connect( $servername , $username , $password , $dbname );

if(!conn){
    die("connection failed");
}
?>