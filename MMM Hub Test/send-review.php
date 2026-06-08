<?php
/**
 * MediaMasterMarketing LLC - Contact Form Handler
 * Optimized for SiteGround PHP Hosting
 */

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header("Location: index.html#contact");
    exit;
}

// Honeypot check (spam protection)
if (!empty($_POST['website'])) {
    // Silently redirect for bots
    header("Location: index.html#contact");
    exit;
}

// Configuration
$to_email = "mediamasterdata117@gmail.com, bryxzjaspher@gmail.com";
$subject = "New Free Business Review Request - MediaMasterMarketing";

// Sanitize and collect inputs
$full_name      = isset($_POST['full_name']) ? strip_tags(trim($_POST['full_name'])) : '';
$business_name  = isset($_POST['business_name']) ? strip_tags(trim($_POST['business_name'])) : 'Not Provided';
$visitor_email  = isset($_POST['email']) ? strip_tags(trim($_POST['email'])) : '';
$interest       = isset($_POST['interest']) ? strip_tags(trim($_POST['interest'])) : 'General Inquiry';
$submission_date = date("F j, Y, g:i a");

// Basic validation
if (empty($full_name) || empty($visitor_email) || !filter_var($visitor_email, FILTER_VALIDATE_EMAIL)) {
    header("Location: index.html?status=error#contact");
    exit;
}

// Prepare email body
$body = "--- New Inquiry from MediaMasterMarketing Hub ---\n\n";
$body .= "Full Name: $full_name\n";
$body .= "Business Name: $business_name\n";
$body .= "Email Address: $visitor_email\n";
$body .= "Primary Growth Interest: $interest\n\n";
$body .= "Submitted On: $submission_date\n\n";
$body .= "Note: This inquiry was copied to the MediaMasterMarketing operations inbox for testing and verification.\n";
$body .= "--------------------------------------------------";

// Headers
// Prevent header injection by removing line breaks from name/email
$safe_name  = str_replace(array("\r", "\n"), '', $full_name);
$safe_email = str_replace(array("\r", "\n"), '', $visitor_email);

$from_email = "no-reply@mediamastermarketing.com";
$from_name  = "MediaMasterMarketing Hub";

$headers = "From: $from_name <$from_email>\r\n";
$headers .= "Reply-To: $safe_name <$safe_email>\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// The -f parameter sets the "envelope sender" which is critical for passing SPF checks
$additional_params = "-f" . $from_email;

// Send email
if (mail($to_email, $subject, $body, $headers, $additional_params)) {
    header("Location: index.html?status=success#contact");
} else {
    header("Location: index.html?status=error#contact");
}
exit;
?>