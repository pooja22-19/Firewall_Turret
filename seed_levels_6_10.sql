-- ============================================================================
-- FIREWALL TURRET: LEVELS 6 TO 10 QUESTION & ANSWER DATABASE SEED SCRIPT
-- Run this in MySQL (e.g. mysql -u root -p firewall < seed_levels_6_10.sql)
-- ============================================================================

-- LEVEL 6: Cyber Recon (5 Questions)
INSERT INTO questions (level, question_text) VALUES 
(6, 'What is the primary function of an Intrusion Detection System (IDS)?'),
(6, 'Which protocol securely transfers files between computers over SSH?'),
(6, 'What type of attack involves redirecting website traffic via DNS cache poisoning?'),
(6, 'What does the principle of Least Privilege require?'),
(6, 'Which cryptographic algorithm produces a 256-bit fixed-length hash?');

-- Answers for Level 6 Question 1
SET @q6_1 = (SELECT id FROM questions WHERE level=6 AND question_text LIKE 'What is the primary function of an Intrusion Detection System%');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q6_1, 'Monitor traffic and alert on suspicious activity', 1),
(@q6_1, 'Physically lock server room doors', 0),
(@q6_1, 'Increase broadband upload speed', 0),
(@q6_1, 'Format corrupted hard drives', 0);

-- Answers for Level 6 Question 2
SET @q6_2 = (SELECT id FROM questions WHERE level=6 AND question_text LIKE 'Which protocol securely transfers files%');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q6_2, 'SFTP (Port 22)', 1),
(@q6_2, 'HTTP (Port 80)', 0),
(@q6_2, 'Telnet (Port 23)', 0),
(@q6_2, 'SNMP (Port 161)', 0);

-- Answers for Level 6 Question 3
SET @q6_3 = (SELECT id FROM questions WHERE level=6 AND question_text LIKE 'What type of attack involves redirecting website traffic via DNS%');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q6_3, 'Pharming', 1),
(@q6_3, 'Keylogging', 0),
(@q6_3, 'Vishing', 0),
(@q6_3, 'Dumpster diving', 0);

-- Answers for Level 6 Question 4
SET @q6_4 = (SELECT id FROM questions WHERE level=6 AND question_text LIKE 'What does the principle of Least Privilege%');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q6_4, 'Grant only permissions strictly required for a user''s task', 1),
(@q6_4, 'Give every developer full root admin rights', 0),
(@q6_4, 'Disable passwords for internal employees', 0),
(@q6_4, 'Restrict computer access to business hours only', 0);

-- Answers for Level 6 Question 5
SET @q6_5 = (SELECT id FROM questions WHERE level=6 AND question_text LIKE 'Which cryptographic algorithm produces a 256-bit%');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q6_5, 'SHA-256', 1),
(@q6_5, 'Base64', 0),
(@q6_5, 'ROT13', 0),
(@q6_5, 'ASCII-8', 0);


-- LEVEL 7: Malware Defense (5 Questions)
INSERT INTO questions (level, question_text) VALUES 
(7, 'What vulnerability occurs when an attacker executes malicious JavaScript in a user''s browser?'),
(7, 'What does a Cross-Site Request Forgery (CSRF) token protect against?'),
(7, 'Why are salted password hashes more secure than plain MD5 hashes?'),
(7, 'What security header instructs browsers to strictly communicate over HTTPS only?'),
(7, 'Which technique is most effective at preventing SQL Injection?');

-- Answers for Level 7 Question 1
SET @q7_1 = (SELECT id FROM questions WHERE level=7 AND question_text LIKE 'What vulnerability occurs when an attacker executes malicious JavaScript%');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q7_1, 'Cross-Site Scripting (XSS)', 1),
(@q7_1, 'SYN flood attack', 0),
(@q7_1, 'ARP spoofing', 0),
(@q7_1, 'Cache miss', 0);

-- Answers for Level 7 Question 2
SET @q7_2 = (SELECT id FROM questions WHERE level=7 AND question_text LIKE 'What does a Cross-Site Request Forgery%');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q7_2, 'Unauthorized actions submitted on behalf of an authenticated user', 1),
(@q7_2, 'DDoS packet floods on port 53', 0),
(@q7_2, 'Physical server hardware theft', 0),
(@q7_2, 'Hard drive partition corruption', 0);

-- Answers for Level 7 Question 3
SET @q7_3 = (SELECT id FROM questions WHERE level=7 AND question_text LIKE 'Why are salted password hashes more secure%');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q7_3, 'Defends against precomputed rainbow table attacks', 1),
(@q7_3, 'Shortens the password length automatically', 0),
(@q7_3, 'Allows passwords to be recovered in plain text', 0),
(@q7_3, 'Speeds up database read queries', 0);

-- Answers for Level 7 Question 4
SET @q7_4 = (SELECT id FROM questions WHERE level=7 AND question_text LIKE 'What security header instructs browsers to strictly communicate%');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q7_4, 'Strict-Transport-Security (HSTS)', 1),
(@q7_4, 'X-Frame-Options', 0),
(@q7_4, 'Cache-Control', 0),
(@q7_4, 'Access-Control-Allow-Origin', 0);

-- Answers for Level 7 Question 5
SET @q7_5 = (SELECT id FROM questions WHERE level=7 AND question_text LIKE 'Which technique is most effective at preventing SQL Injection?');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q7_5, 'Parameterized queries and prepared statements', 1),
(@q7_5, 'Client-side character count check', 0),
(@q7_5, 'Converting all database queries to uppercase', 0),
(@q7_5, 'Storing database passwords in browser cookies', 0);


-- LEVEL 8: Cryptographic Shield (5 Questions)
INSERT INTO questions (level, question_text) VALUES 
(8, 'In asymmetric cryptography (Public Key Infrastructure), which key is kept confidential?'),
(8, 'What does a Digital Certificate primarily verify?'),
(8, 'What is the primary network defense against ARP Poisoning on a LAN?'),
(8, 'Which authentication protocol uses ticket-granting tickets (TGT) to verify identity?'),
(8, 'What is a Honeypot in cyber defense terminology?');

-- Answers for Level 8 Question 1
SET @q8_1 = (SELECT id FROM questions WHERE level=8 AND question_text LIKE 'In asymmetric cryptography%which key is kept%');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q8_1, 'Private Key', 1),
(@q8_1, 'Public Key', 0),
(@q8_1, 'Session Ticket', 0),
(@q8_1, 'Certificate Authority Root', 0);

-- Answers for Level 8 Question 2
SET @q8_2 = (SELECT id FROM questions WHERE level=8 AND question_text LIKE 'What does a Digital Certificate primarily verify?');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q8_2, 'Ownership and authenticity of a public encryption key', 1),
(@q8_2, 'Bandwidth speed of the server network adapter', 0),
(@q8_2, 'Total number of visitors on a website', 0),
(@q8_2, 'Accuracy of database records', 0);

-- Answers for Level 8 Question 3
SET @q8_3 = (SELECT id FROM questions WHERE level=8 AND question_text LIKE 'What is the primary network defense against ARP Poisoning%');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q8_3, 'Dynamic ARP Inspection (DAI) and static ARP tables', 1),
(@q8_3, 'Clearing the browser cache regularly', 0),
(@q8_3, 'Using longer passwords on user email', 0),
(@q8_3, 'Disabling computer Bluetooth', 0);

-- Answers for Level 8 Question 4
SET @q8_4 = (SELECT id FROM questions WHERE level=8 AND question_text LIKE 'Which authentication protocol uses ticket-granting tickets%');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q8_4, 'Kerberos', 1),
(@q8_4, 'FTP', 0),
(@q8_4, 'SMTP', 0),
(@q8_4, 'POP3', 0);

-- Answers for Level 8 Question 5
SET @q8_5 = (SELECT id FROM questions WHERE level=8 AND question_text LIKE 'What is a Honeypot in cyber defense terminology?');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q8_5, 'A decoy system set up to lure and monitor attackers', 1),
(@q8_5, 'A tool that cracks Wi-Fi passwords', 0),
(@q8_5, 'A cloud storage backup container', 0),
(@q8_5, 'A virus that corrupts registry keys', 0);


-- LEVEL 9: APT Threat Wave (5 Questions)
INSERT INTO questions (level, question_text) VALUES 
(9, 'What is Ransomware primarily designed to do to a victim''s files?'),
(9, 'What does a Reverse Shell allow a remote attacker to do?'),
(9, 'Which enterprise tool collects and correlates real-time security event logs?'),
(9, 'What is Typosquatting in social engineering attacks?'),
(9, 'In network traffic analysis, what does a sudden flood of TCP SYN packets without ACKs indicate?');

-- Answers for Level 9 Question 1
SET @q9_1 = (SELECT id FROM questions WHERE level=9 AND question_text LIKE 'What is Ransomware primarily designed to do%');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q9_1, 'Encrypt files and demand payment for the decryption key', 1),
(@q9_1, 'Overclock the CPU until hardware burns out', 0),
(@q9_1, 'Send promotional spam emails from contacts', 0),
(@q9_1, 'Permanently increase screen brightness', 0);

-- Answers for Level 9 Question 2
SET @q9_2 = (SELECT id FROM questions WHERE level=9 AND question_text LIKE 'What does a Reverse Shell allow a remote attacker to do?');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q9_2, 'Execute shell commands on a target by initiating a connection back to the attacker', 1),
(@q9_2, 'Decrypt router Wi-Fi signals in passive mode', 0),
(@q9_2, 'Format the client monitor display', 0),
(@q9_2, 'Synchronize system clock with NTP', 0);

-- Answers for Level 9 Question 3
SET @q9_3 = (SELECT id FROM questions WHERE level=9 AND question_text LIKE 'Which enterprise tool collects and correlates real-time security event logs?');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q9_3, 'SIEM (Security Information and Event Management)', 1),
(@q9_3, 'Simple Internet Email Monitoring', 0),
(@q9_3, 'Standard IP Encryption Module', 0),
(@q9_3, 'Synchronized Internal Ethernet Map', 0);

-- Answers for Level 9 Question 4
SET @q9_4 = (SELECT id FROM questions WHERE level=9 AND question_text LIKE 'What is Typosquatting in social engineering attacks?');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q9_4, 'Registering misspelled domain names to trick users into visiting fake sites', 1),
(@q9_4, 'Injecting keyloggers into mechanical keyboards', 0),
(@q9_4, 'Sending malicious faxes to corporate offices', 0),
(@q9_4, 'Stealing credentials via shoulder surfing', 0);

-- Answers for Level 9 Question 5
SET @q9_5 = (SELECT id FROM questions WHERE level=9 AND question_text LIKE 'In network traffic analysis, what does a sudden flood of TCP SYN packets%');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q9_5, 'SYN Flood DoS attack exhausting connection backlog', 1),
(@q9_5, 'Normal high-speed video streaming', 0),
(@q9_5, 'Successful TLS handshake completion', 0),
(@q9_5, 'Automated DNS record replication', 0);


-- LEVEL 10: Quantum Perimeter (5 Questions)
INSERT INTO questions (level, question_text) VALUES 
(10, 'What is the core philosophical rule of a Zero Trust security architecture?'),
(10, 'What does an Air-Gapped system refer to in critical infrastructure defense?'),
(10, 'What type of attack vector manipulates DNS queries to covertly exfiltrate stolen data?'),
(10, 'What is a Replay Attack and how is it typically mitigated?'),
(10, 'What does Defense-in-Depth mean in cybersecurity strategy?');

-- Answers for Level 10 Question 1
SET @q10_1 = (SELECT id FROM questions WHERE level=10 AND question_text LIKE 'What is the core philosophical rule of a Zero Trust%');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q10_1, 'Never trust, always verify every request regardless of location', 1),
(@q10_1, 'Trust all traffic that originates inside the corporate firewall', 0),
(@q10_1, 'Disable all firewall logs to prevent storage exhaustion', 0),
(@q10_1, 'Allow unauthenticated access for internal network printers', 0);

-- Answers for Level 10 Question 2
SET @q10_2 = (SELECT id FROM questions WHERE level=10 AND question_text LIKE 'What does an Air-Gapped system refer to%');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q10_2, 'A computer network physically isolated from all external networks and internet', 1),
(@q10_2, 'A laptop cooled entirely by ambient airflow', 0),
(@q10_2, 'A cloud server with automated load balancing', 0),
(@q10_2, 'A wireless mesh network operating on 5 GHz', 0);

-- Answers for Level 10 Question 3
SET @q10_3 = (SELECT id FROM questions WHERE level=10 AND question_text LIKE 'What type of attack vector manipulates DNS queries%');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q10_3, 'DNS Tunneling', 1),
(@q10_3, 'Ping of Death', 0),
(@q10_3, 'Smurf attack', 0),
(@q10_3, 'Land attack', 0);

-- Answers for Level 10 Question 4
SET @q10_4 = (SELECT id FROM questions WHERE level=10 AND question_text LIKE 'What is a Replay Attack and how is it typically mitigated?');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q10_4, 'Re-transmitting valid data packets; prevented using cryptographic nonces and timestamps', 1),
(@q10_4, 'Overwriting BIOS firmware; prevented using thermal paste', 0),
(@q10_4, 'Looping audio recordings; prevented using headphones', 0),
(@q10_4, 'Sending duplicate emails; prevented using spam filters', 0);

-- Answers for Level 10 Question 5
SET @q10_5 = (SELECT id FROM questions WHERE level=10 AND question_text LIKE 'What does Defense-in-Depth mean in cybersecurity strategy?');
INSERT INTO answers (question_id, answer_text, is_correct) VALUES
(@q10_5, 'Implementing multiple layers of security controls across the entire system', 1),
(@q10_5, 'Relying exclusively on a single perimeter firewall', 0),
(@q10_5, 'Hiding database passwords inside compiled source code', 0),
(@q10_5, 'Assigning root privileges to backup administrators', 0);
