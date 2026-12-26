export const SECURITY_DATA = [
  {
    category: "Fundamenty Security",
    items: [
      {
        id: "cia-triad-confidentiality-integrity-availability",
        name: "CIA Triad (Confidentiality, Integrity, Availability)",
        desc: "Trzy filary bezpieczeństwa: Poufność (tylko uprawnieni czytają), Integralność (dane niezmienione) i Dostępność (system działa, gdy jest potrzebny).",
        example:
          "Szyfrowanie AES = C, podpis/hash SHA-256 = I, klaster HA/backup = A.",
      },
      {
        id: "aaa-authentication-authorization-accounting",
        name: "AAA (Authentication, Authorization, Accounting)",
        desc: "Authentication (kim jesteś), Authorization (co ci wolno zrobić), Accounting (logowanie i audyt działań).",
        example:
          "Logowanie SSO -> weryfikacja roli RBAC -> zapis zdarzenia w SIEM.",
      },
      {
        id: "non-repudiation",
        name: "Non-repudiation",
        desc: "Niezaprzeczalność - brak możliwości wyparcia się wykonania operacji lub wysłania wiadomości.",
        example:
          "Podpis cyfrowy kluczem prywatnym pod dokumentem lub commitem Git.",
      },
      {
        id: "security-least-privilege",
        name: "Least Privilege",
        desc: "Zasada najmniejszych uprawnień - użytkownik lub proces otrzymuje absolutne minimum dostępu wymagane do pracy.",
        example:
          "Kontener działa jako non-root, a konto aplikacji ma tylko SELECT/INSERT na konkretnych tabelach.",
        relatedIds: ["design-least-privilege"],
      },
      {
        id: "defense-in-depth",
        name: "Defense in Depth",
        desc: "Obrona warstwowa - wiele niezależnych barier ochronnych; ominięcie jednej nie daje pełnego dostępu do systemu.",
        example:
          "WAF + mTLS + segmentacja sieci + RBAC + szyfrowanie bazy danych.",
      },
      {
        id: "security-zero-trust",
        name: "Zero Trust",
        desc: "Nigdy nie ufaj, zawsze weryfikuj - brak domyślnego zaufania wynikającego z lokalizacji w sieci wewnętrznej.",
        example:
          "Każdy request między mikroserwisami wymaga uwierzytelnienia mTLS i ważnego tokena.",
        relatedIds: ["design-zero-trust", "mutual-tls"],
      },
      {
        id: "threat-modeling",
        name: "Threat Modeling",
        desc: "Systematyczne identyfikowanie zagrożeń, wektorów ataku i zabezpieczeń na etapie projektowania architektury.",
        example:
          "Analiza przepływu danych (DFD) metodą STRIDE przed wdrożeniem nowej usługi.",
      },
      {
        id: "risk-management",
        name: "Risk Management",
        desc: "Identyfikacja, szacowanie i obsługa ryzyka (mitygacja, akceptacja, transfer lub unikanie).",
        example:
          "Ryzyko = Prawdopodobieństwo wystąpienia × Wpływ finansowy/operacyjny.",
      },
      {
        id: "attack-surface",
        name: "Attack Surface",
        desc: "Powierzchnia ataku - suma wszystkich punktów wejścia (porty, endpointy API, formularze, zależności).",
        example:
          "Wyłączenie zbędnych usług i zamknięcie nieużywanych portów zmniejsza attack surface.",
      },
      {
        id: "security-by-design",
        name: "Security by Design",
        desc: "Projektowanie oprogramowania z bezpieczeństwem jako fundamentem od samego początku, a nie łatką po fakcie.",
        example:
          "Domyślne wymuszanie TLS, walidacja schematów wejściowych i separacja sekretów.",
      },
      {
        id: "security-by-obscurity",
        name: "Security by Obscurity",
        desc: "Poleganie wyłącznie na ukryciu sposobu działania systemu jako zabezpieczeniu (antywzorzec).",
        example:
          "Zmiana portu SSH z 22 na 2222 przy włączonym logowaniu prostym hasłem.",
      },
      {
        id: "compliance-vs-security",
        name: "Compliance vs Security",
        desc: "Zgodność z normami/regulacjami (papier i audyt) kontra realna odporność techniczna na ataki.",
        example:
          "Organizacja spełnia wymogi audytu, ale pada po prostym phishingu z powodu braku MFA.",
      },
    ],
  },
  {
    category: "Web Security — OWASP Top 10",
    items: [
      {
        id: "a01-broken-access-control",
        name: "A01 Broken Access Control",
        desc: "Brak egzekwowania uprawnień - użytkownik może podejrzeć lub zmodyfikować cudze zasoby albo funkcje admina.",
        example:
          "Zmiana ID w URL (/api/invoices/101 -> /102) zwraca fakturę innego klienta (IDOR).",
      },
      {
        id: "a02-cryptographic-failures",
        name: "A02 Cryptographic Failures",
        desc: "Wyciek wrażliwych danych przez brak szyfrowania, przestarzałe algorytmy lub złą obsługę kluczy.",
        example:
          "Przesyłanie danych po HTTP lub hashowanie haseł MD5/SHA1 bez soli.",
      },
      {
        id: "a03-injection",
        name: "A03 Injection",
        desc: "Niezaufane dane użytkownika trafiają do interpretera jako część komendy lub zapytania.",
        example: "SQL Injection, OS Command Injection, LDAP/NoSQL Injection.",
      },
      {
        id: "a04-insecure-design",
        name: "A04 Insecure Design",
        desc: "Błędy logiczne i architektoniczne w samym projekcie procesu biznesowego, których nie naprawi sama poprawka w kodzie.",
        example:
          "Brak limitu prób wpisania 4-cyfrowego kodu SMS lub brak walidacji kroków koszyka.",
      },
      {
        id: "a05-security-misconfiguration",
        name: "A05 Security Misconfiguration",
        desc: "Niebezpieczna konfiguracja serwera, chmury lub frameworka, domyślne hasła, zbędne funkcje.",
        example:
          "Zostawiony tryb DEBUG=true na produkcji (stack trace z sekretami) lub otwarty bucket S3.",
      },
      {
        id: "a06-vulnerable-components",
        name: "A06 Vulnerable Components",
        desc: "Używanie nieaktualnych bibliotek, pakietów lub obrazów kontenerów ze znanymi podatnościami (CVE).",
        example:
          "Stara wersja biblioteki do parsowania XML/JSON podatna na zdalne wykonanie kodu (RCE).",
      },
      {
        id: "a07-authentication-failures",
        name: "A07 Authentication Failures",
        desc: "Błędy w uwierzytelnianiu i zarządzaniu sesją umożliwiające przejęcie konta.",
        example:
          "Brak rotacji ID sesji po zalogowaniu, brak ochrony brute-force lub tokeny bez wygasania.",
      },
      {
        id: "a08-software-data-integrity-failures",
        name: "A08 Software/Data Integrity Failures",
        desc: "Ufa się kodowi, aktualizacjom lub danym bez weryfikacji ich podpisu i integralności.",
        example:
          "Pobieranie obrazów Docker bez hash digest lub niezabezpieczona deserializacja obiektów.",
      },
      {
        id: "a09-logging-monitoring-failures",
        name: "A09 Logging & Monitoring Failures",
        desc: "Brak rejestrowania zdarzeń bezpieczeństwa i brak alertów pozwalających wykryć atak na czas.",
        example:
          "Brak śladu po nieudanych próbach logowania i zmianach uprawnień administratora.",
      },
      {
        id: "a10-ssrf",
        name: "A10 SSRF",
        desc: "Server-Side Request Forgery - zmuszenie serwera do wykonania żądania sieciowego pod wskazany cel.",
        example:
          "Podanie http://169.254.169.254/latest/meta-data/ w funkcji pobierania awatara z URL.",
      },
    ],
  },
  {
    category: "Web Security — OWASP ASVS (L1 / L2 / L3)",
    items: [
      {
        id: "l1-basic-security",
        name: "L1 Basic Security",
        desc: "Poziom podstawowy ASVS - ochrona przed najczęstszymi, zautomatyzowanymi atakami webowymi.",
        example:
          "Wymagany dla większości standardowych aplikacji webowych i prostych API.",
      },
      {
        id: "l2-standard-security",
        name: "L2 Standard Security",
        desc: "Poziom standardowy ASVS - dla aplikacji przetwarzających wrażliwe dane biznesowe lub osobowe.",
        example:
          "Systemy B2B, e-commerce, panele administracyjne z zaawansowaną kontrolą sesji i kryptografią.",
      },
      {
        id: "l3-advanced-critical-security",
        name: "L3 Advanced / Critical Security",
        desc: "Poziom krytyczny ASVS - najwyższy rygor dla systemów o krytycznym znaczeniu i wysokim ryzyku ataku.",
        example:
          "Bankowość, infrastruktura krytyczna, systemy medyczne, wojskowe i platformy tożsamości.",
      },
    ],
  },
  {
    category: "Web Security — Typowe podatności webowe",
    items: [
      {
        id: "xss-stored-reflected-dom",
        name: "XSS (Stored, Reflected, DOM)",
        desc: "Cross-Site Scripting - wstrzyknięcie złośliwego JavaScriptu wykonywanego w przeglądarce ofiary.",
        example:
          "Stored: zapis w bazie (np. komentarz); Reflected: w parametrze URL; DOM: manipulacja DOM po stronie klienta.",
      },
      {
        id: "csrf",
        name: "CSRF",
        desc: "Cross-Site Request Forgery - zmuszenie zalogowanej przeglądarki ofiary do wysłania niechcianego żądania.",
        example:
          "Ukryty formularz na obcej stronie zmienia hasło lub przelewa środki dzięki ciasteczku sesji.",
      },
      {
        id: "sql-injection",
        name: "SQL Injection",
        desc: "Wstrzyknięcie złośliwego kodu SQL przez niesparametryzowane dane wejściowe.",
        example:
          "' OR 1=1 -- w polu loginu omija autoryzację lub zrzuca zawartość tabel.",
      },
      {
        id: "command-injection",
        name: "Command Injection",
        desc: "Wykonanie dowolnych poleceń powłoki systemu operacyjnego na serwerze aplikacji.",
        example:
          "Parametr ping?host=8.8.8.8; cat /etc/passwd przekazany bezpośrednio do exec/system.",
      },
      {
        id: "xxe",
        name: "XXE",
        desc: "XML External Entity - wykorzystanie parsera XML do odczytu lokalnych plików serwera lub wykonania SSRF.",
        example:
          'Definicja <!ENTITY xxe SYSTEM "file:///etc/passwd"> w przesyłanym dokumencie XML.',
      },
      {
        id: "ssrf",
        name: "SSRF",
        desc: "Server-Side Request Forgery - wykorzystanie serwera jako proxy do skanowania sieci wewnętrznej lub chmury.",
        example:
          "Odpytywanie wewnętrznych serwisów na localhost lub metadanych instancji chmurowej.",
      },
      {
        id: "idor",
        name: "IDOR",
        desc: "Insecure Direct Object Reference - bezpośredni dostęp do obiektu po ID bez sprawdzenia właściciela.",
        example:
          "GET /api/users/42/profile zwraca dane innego użytkownika po zmianie numeru 42.",
      },
      {
        id: "open-redirect",
        name: "Open Redirect",
        desc: "Przekierowanie użytkownika na dowolny zewnętrzny adres URL kontrolowany przez atakującego.",
        example:
          "https://zaufana-domena.pl/login?next=https://falszywa-strona-phishing.pl",
      },
      {
        id: "clickjacking",
        name: "Clickjacking",
        desc: "Nałożenie niewidocznej ramki <iframe> z docelową stroną pod fałszywym przyciskiem dla użytkownika.",
        example:
          "Ofiara klika 'Odbierz nagrodę', a w rzeczywistości klika 'Usuń konto' w ukrytym iframe.",
      },
      {
        id: "file-upload-vulnerabilities",
        name: "File Upload vulnerabilities",
        desc: "Przesłanie złośliwego pliku (np. web shella) przez brak walidacji typu, rozszerzenia i zawartości.",
        example:
          "Wgranie shell.php.jpg do katalogu publicznego, który serwer wykonuje jako skrypt.",
      },
      {
        id: "path-traversal",
        name: "Path Traversal",
        desc: "Wyjście poza katalog roboczy za pomocą sekwencji ../ w celu odczytu lub nadpisania plików.",
        example: "GET /download?file=../../../../etc/shadow",
      },
      {
        id: "deserialization-attacks",
        name: "Deserialization attacks",
        desc: "Przekazanie spreparowanych zserializowanych danych, które przy odtwarzaniu obiektu uruchamiają kod (RCE).",
        example:
          "Niezaufane payloady w formatach Java Serialization, PHP unserialize lub Python pickle.",
      },
      {
        id: "template-injection",
        name: "Template Injection",
        desc: "SSTI (Server-Side Template Injection) - wstrzyknięcie składni silnika szablonów po stronie serwera.",
        example:
          "Wpisanie {{7*7}} w polu nazwy użytkownika zwraca 49 (Jinja2, Twig, Freemarker).",
      },
      {
        id: "race-conditions",
        name: "Race Conditions",
        desc: "Wykorzystanie okna czasowego między sprawdzeniem warunku a wykonaniem akcji (TOCTOU).",
        example:
          "Równoległe wysłanie 20 żądań użycia jednorazowego kodu rabatowego w tej samej milisekundzie.",
      },
    ],
  },
  {
    category: "Application Security (AppSec)",
    items: [
      {
        id: "secure-sdlc",
        name: "Secure SDLC",
        desc: "Włączenie praktyk bezpieczeństwa w każdy etap cyklu życia oprogramowania (od planowania po utrzymanie).",
        example:
          "Threat modeling na starcie -> SAST w CI -> pentesty przed release -> monitoring na prod.",
      },
      {
        id: "code-review-sast",
        name: "Code Review (SAST)",
        desc: "Static Application Security Testing - analiza statyczna kodu źródłowego bez jego uruchamiania.",
        example:
          "Semgrep, SonarQube lub CodeQL wykrywający niezabezpieczone zapytania SQL w PR.",
      },
      {
        id: "dast",
        name: "DAST",
        desc: "Dynamic Application Security Testing - testowanie działającej aplikacji od zewnątrz (black-box).",
        example:
          "OWASP ZAP lub Nuclei skanujące uruchomione środowisko staging pod kątem XSS i nagłówków.",
      },
      {
        id: "iast",
        name: "IAST",
        desc: "Interactive Application Security Testing - analiza z wnętrza działającej aplikacji za pomocą agenta.",
        example:
          "Agent w runtime śledzi przepływ danych podczas testów automatycznych i wskazuje dokładną linię kodu.",
      },
      {
        id: "rasp",
        name: "RASP",
        desc: "Runtime Application Self-Protection - ochrona wbudowana w runtime aplikacji blokująca ataki w czasie rzeczywistym.",
        example:
          "Moduł w aplikacji wykrywa próbę SQLi w locie i przerywa wykonanie zapytania.",
      },
      {
        id: "dependency-scanning",
        name: "Dependency Scanning",
        desc: "Automatyczne skanowanie bibliotek zewnętrznych (SCA) pod kątem znanych podatności i licencji.",
        example: "Trivy, Grype, npm audit lub govulncheck w pipeline CI/CD.",
      },
      {
        id: "secrets-management",
        name: "Secrets Management",
        desc: "Bezpieczne przechowywanie, wstrzykiwanie i rotacja haseł, kluczy API i certyfikatów poza kodem.",
        example:
          "HashiCorp Vault, AWS Secrets Manager lub SOPS zamiast plików .env w repozytorium.",
      },
      {
        id: "threat-modeling-stride-dread",
        name: "Threat Modeling (STRIDE, DREAD)",
        desc: "Metodyki analizy zagrożeń: STRIDE kategoryzuje typy ataków, DREAD służy do ich punktowej oceny ryzyka.",
        example:
          "Spoofing, Tampering, Repudiation, Information Disclosure, DoS, Elevation of Privilege.",
      },
      {
        id: "secure-coding-practices",
        name: "Secure Coding Practices",
        desc: "Zestaw reguł pisania odpornego kodu (parametryzacja zapytań, bezpieczne domyślne ustawienia, minimalizacja zależności).",
        example:
          "Używanie prepared statements i silnie typowanych parserów zamiast sklejania stringów.",
      },
      {
        id: "input-validation-api",
        name: "Input Validation",
        desc: "Rygorystyczna walidacja typu, długości, formatu i zakresu wszystkich danych przychodzących po stronie serwera.",
        example:
          "Biała lista dozwolonych znaków i walidacja schematu JSON/Zod przed logiką biznesową.",
      },
      {
        id: "output-encoding",
        name: "Output Encoding",
        desc: "Kodowanie danych przed ich wyrenderowaniem w konkretnym kontekście (HTML, JS, URL, SQL), aby zneutralizować kod.",
        example:
          "Zamiana < i > na < oraz > przed wstawieniem tekstu użytkownika do szablonu HTML.",
      },
      {
        id: "error-handling",
        name: "Error Handling",
        desc: "Bezpieczna obsługa błędów - zwracanie ogólnych komunikatów użytkownikowi, a szczegółów tylko do logów.",
        example:
          "Zwrócenie HTTP 500 z UUID błędu zamiast pełnego stack trace z nazwami tabel i ścieżkami.",
      },
      {
        id: "session-management",
        name: "Session Management",
        desc: "Bezpieczne tworzenie, przechowywanie, odświeżanie i unieważnianie sesji użytkownika.",
        example:
          "Ciasteczka z flagami HttpOnly, Secure, SameSite=Strict oraz regeneracja ID po logowaniu.",
      },
    ],
  },
  {
    category: "Identity & Access Management (IAM)",
    items: [
      {
        id: "authentication",
        name: "Authentication",
        desc: "Potwierdzenie tożsamości podmiotu (użytkownika lub usługi) za pomocą poświadczeń.",
        example:
          "Hasło + klucz sprzętowy FIDO2/WebAuthn lub certyfikat klienta mTLS.",
      },
      {
        id: "authorization",
        name: "Authorization",
        desc: "Decyzja, czy uwierzytelniony podmiot ma prawo wykonać konkretną akcję na danym zasobie.",
        example:
          "Sprawdzenie, czy user z rolą 'editor' może edytować artykuł o ID 15.",
      },
      {
        id: "mfa",
        name: "MFA",
        desc: "Multi-Factor Authentication - uwierzytelnianie wieloskładnikowe łączące min. 2 kategorie (wiedza, posiadanie, cecha).",
        example:
          "Hasło (coś, co wiesz) + aplikacja TOTP lub klucz YubiKey (coś, co masz).",
      },
      {
        id: "sso",
        name: "SSO",
        desc: "Single Sign-On - jedno logowanie daje dostęp do wielu powiązanych aplikacji bez ponownego wpisywania hasła.",
        example:
          "Keycloak, Okta lub Entra ID logujące użytkownika do poczty, panelu i wiki.",
      },
      {
        id: "oauth-2-0",
        name: "OAuth 2.0",
        desc: "Standard delegowania autoryzacji - pozwala aplikacji uzyskać ograniczony dostęp do zasobów bez podawania hasła.",
        example:
          "Access token z zakresem (scope) read:profile wydany przez serwer autoryzacji.",
      },
      {
        id: "openid-connect",
        name: "OpenID Connect",
        desc: "Warstwa tożsamości zbudowana na OAuth 2.0 dostarczająca ustandaryzowany token ID (JWT) z danymi użytkownika.",
        example:
          "Przycisk 'Zaloguj przez Google / Keycloak' zwracający id_token z sub i email.",
      },
      {
        id: "saml",
        name: "SAML",
        desc: "Security Assertion Markup Language - oparty na XML standard wymiany danych uwierzytelniania i autoryzacji (częsty w enterprise).",
        example:
          "Korporacyjny IdP wysyła podpisane potwierdzenie tożsamości (SAML Assertion) do aplikacji SaaS.",
      },
      {
        id: "rbac",
        name: "RBAC",
        desc: "Role-Based Access Control - nadawanie uprawnień poprzez przypisywanie użytkowników do zdefiniowanych ról.",
        example:
          "Role: Admin, Operator, Viewer - każda ma przypisany stały zestaw uprawnień.",
      },
      {
        id: "abac",
        name: "ABAC",
        desc: "Attribute-Based Access Control - dynamiczna autoryzacja na podstawie atrybutów użytkownika, zasobu i kontekstu.",
        example:
          "Dostęp przyznany tylko gdy user.dept == doc.dept AND czas_pracy == true AND ip == firmowe.",
      },
      {
        id: "pam-privileged-access-management",
        name: "PAM (Privileged Access Management)",
        desc: "Zarządzanie, izolacja i nagrywanie sesji kont o najwyższych uprawnieniach (root, Domain Admin).",
        example:
          "Dostęp Just-in-Time (JIT) na 30 minut po akceptacji z pełnym zapisem sesji SSH/RDP.",
      },
      {
        id: "identity-federation",
        name: "Identity Federation",
        desc: "Połączenie systemów tożsamości różnych organizacji lub domen tak, aby użytkownicy mogli logować się swoimi kontami.",
        example:
          "Pracownicy partnera logują się do Twojego portalu poświadczeniami ze swojego IdP.",
      },
    ],
  },
  {
    category: "Cryptography",
    items: [
      {
        id: "symmetric-encryption",
        name: "Symmetric Encryption",
        desc: "Szyfrowanie symetryczne - ten sam klucz służy do szyfrowania i deszyfrowania danych (bardzo szybkie).",
        example:
          "AES-256-GCM, ChaCha20-Poly1305 do szyfrowania dysków, baz i ruchu po uzgodnieniu klucza.",
      },
      {
        id: "asymmetric-encryption",
        name: "Asymmetric Encryption",
        desc: "Szyfrowanie asymetryczne - para kluczy: publiczny (do szyfrowania/weryfikacji) i prywatny (do deszyfrowania/podpisu).",
        example:
          "RSA, Ed25519, ECDSA - wymiana kluczy, podpisy cyfrowe i certyfikaty.",
      },
      {
        id: "hash-functions",
        name: "Hash Functions",
        desc: "Jednokierunkowe funkcje skrótu zamieniające dowolne dane w ciąg stałej długości bez możliwości odwrócenia.",
        example:
          "SHA-256 do weryfikacji integralności plików; Argon2id do przechowywania haseł.",
      },
      {
        id: "digital-signatures",
        name: "Digital Signatures",
        desc: "Podpis cyfrowy gwarantujący autentyczność nadawcy, integralność danych oraz niezaprzeczalność.",
        example:
          "Podpisanie skrótu dokumentu kluczem prywatnym; każdy zweryfikuje go kluczem publicznym.",
      },
      {
        id: "pki",
        name: "PKI",
        desc: "Public Key Infrastructure - cała infrastruktura (CA, certyfikaty, CRL/OCSP) do zarządzania kluczami publicznymi i zaufaniem.",
        example:
          "Wewnętrzne Root CA podpisujące Intermediate CA, które wystawia certyfikaty dla usług.",
      },
      {
        id: "tls-ssl",
        name: "TLS/SSL",
        desc: "Protokoły zapewniające poufność i integralność komunikacji w sieci (SSL jest przestarzały, używa się TLS 1.2/1.3).",
        example:
          "HTTPS chroniący ruch między przeglądarką a serwerem przed podsłuchem i modyfikacją.",
        relatedIds: ["tls", "mutual-tls"],
      },
      {
        id: "key-exchange",
        name: "Key Exchange",
        desc: "Bezpieczne uzgodnienie wspólnego klucza symetrycznego przez niezaufany kanał sieciowy.",
        example:
          "ECDHE (Elliptic Curve Diffie-Hellman Ephemeral) zapewniający Perfect Forward Secrecy.",
      },
      {
        id: "key-management",
        name: "Key Management",
        desc: "Pełny cykl życia kluczy kryptograficznych: generowanie, bezpieczne przechowywanie, rotacja i unieważnianie.",
        example:
          "Trzymanie kluczy głównych w HSM/KMS z automatyczną rotacją co 90 dni.",
      },
      {
        id: "hmac",
        name: "HMAC",
        desc: "Hash-based Message Authentication Code - kod uwierzytelniający wiadomość łączący funkcję skrótu z tajnym kluczem.",
        example:
          "Weryfikacja podpisu webhooków (np. GitHub/Stripe) nagłówkiem X-Hub-Signature-256.",
      },
      {
        id: "certificates",
        name: "Certificates",
        desc: "Dokumenty (np. X.509) wiążące klucz publiczny z tożsamością domeny, serwera lub użytkownika, podpisane przez CA.",
        example:
          "Certyfikat TLS potwierdzający, że klucz publiczny należy do domeny api.twojadomena.pl.",
      },
      {
        id: "encryption-at-rest",
        name: "Encryption at Rest",
        desc: "Szyfrowanie danych spoczywających na nośnikach (dyski, bazy danych, backupy, buckety obiektowe).",
        example:
          "LUKS na dysku serwera Linux, TDE w bazie danych lub szyfrowanie SSE w S3/MinIO.",
      },
      {
        id: "encryption-in-transit",
        name: "Encryption in Transit",
        desc: "Szyfrowanie danych podczas ich przesyłania przez sieć między klientem, serwerem i bazą danych.",
        example:
          "Wymuszenie TLS 1.3 dla ruchu zewnętrznego oraz mTLS wewnątrz klastra.",
      },
    ],
  },
  {
    category: "Network Security",
    items: [
      {
        id: "firewalls",
        name: "Firewalls",
        desc: "Zapory sieciowe filtrujące ruch przychodzący i wychodzący na podstawie reguł (IP, porty, protokoły, stan połączenia).",
        example:
          "nftables/ufw na serwerze blokujące wszystko poza portami 443 i WireGuard.",
      },
      {
        id: "ids-ips",
        name: "IDS / IPS",
        desc: "IDS (Intrusion Detection) wykrywa i alarmuje o atakach w ruchu sieciowym; IPS (Prevention) dodatkowo je blokuje w locie.",
        example:
          "Suricata lub Snort analizujący pakiety pod kątem sygnatur exploitów i skanowania.",
      },
      {
        id: "security-vpn",
        name: "VPN",
        desc: "Virtual Private Network - szyfrowany tunel łączący zdalnego użytkownika lub oddział z siecią prywatną.",
        example:
          "WireGuard lub Tailscale tworzący bezpieczną sieć mesh między serwerami i laptopem.",
        relatedIds: ["networking-vpn"],
      },
      {
        id: "security-nat",
        name: "NAT",
        desc: "Network Address Translation - tłumaczenie adresów prywatnych sieci lokalnej na publiczny adres IP (nie jest to mechanizm bezpieczeństwa sam w sobie).",
        example:
          "Router mapuje ruch z podsieci 192.168.1.0/24 na jeden zewnętrzny adres WAN.",
        relatedIds: ["networking-nat"],
      },
      {
        id: "security-proxy",
        name: "Proxy",
        desc: "Pośrednik w ruchu sieciowym: Forward Proxy chroni/kontroluje klientów, Reverse Proxy chroni i odciąża serwery.",
        example:
          "Nginx/Envoy jako reverse proxy terminujący TLS i ukrywający topologię backendu.",
        relatedIds: ["networking-proxy", "design-proxy"],
      },
      {
        id: "segmentation",
        name: "Segmentation",
        desc: "Podział sieci na odizolowane strefy (VLAN, podsieci) w celu ograniczenia ruchu bocznego po włamaniu.",
        example:
          "Oddzielenie strefy DMZ, sieci produkcyjnej, bazy danych i sieci zarządzania (OOB).",
      },
      {
        id: "zero-trust-network",
        name: "Zero Trust Network",
        desc: "Architektura sieciowa (ZTNA) zastępująca tradycyjny dostęp do całej podsieci mikro-autoryzacją do pojedynczych usług.",
        example:
          "Zamiast pełnego VPN do LAN, użytkownik dostaje tunel wyłącznie do konkretnej aplikacji po weryfikacji urządzenia.",
      },
      {
        id: "dns-security",
        name: "DNS Security",
        desc: "Ochrona zapytań i rekordów DNS przed manipulacją, podsłuchem i przekierowaniem na fałszywe serwery.",
        example:
          "DNSSEC (podpisywanie rekordów), DoH/DoT (szyfrowanie zapytań) oraz sinkholing złośliwych domen.",
      },
      {
        id: "dhcp-attacks",
        name: "DHCP Attacks",
        desc: "Ataki na protokół przydzielania adresów IP, np. wyczerpanie puli (DHCP Starvation) lub podstawienie fałszywego serwera (Rogue DHCP).",
        example:
          "Obrona przez DHCP Snooping na przełącznikach sieciowych (zaufane vs niezaufane porty).",
      },
      {
        id: "arp-spoofing",
        name: "ARP Spoofing",
        desc: "Wysyłanie fałszywych komunikatów ARP w sieci lokalnej w celu powiązania swojego adresu MAC z IP bramy lub ofiary.",
        example:
          "Atakujący przechwytuje ruch w LAN jako brama domyślna; mitygacja: Dynamic ARP Inspection (DAI).",
      },
      {
        id: "mitm",
        name: "MITM",
        desc: "Man-in-the-Middle - przechwytywanie i ewentualna modyfikacja komunikacji między dwiema stronami bez ich wiedzy.",
        example:
          "Podsłuch w niezabezpieczonym publicznym Wi-Fi bez HSTS/TLS lub z fałszywym certyfikatem.",
      },
      {
        id: "port-scanning",
        name: "Port Scanning",
        desc: "Skanowanie portów TCP/UDP w celu wykrycia aktywnych hostów, otwartych usług i ich wersji.",
        example:
          "Nmap wykrywający otwarty port 5432 (PostgreSQL) wystawiony niepotrzebnie na świat.",
      },
      {
        id: "network-hardening",
        name: "Network Hardening",
        desc: "Utwardzanie konfiguracji urządzeń i protokołów sieciowych poprzez wyłączenie zbędnych funkcji i szyfrowanie zarządzania.",
        example:
          "Wyłączenie Telnet/HTTP, wyłączenie nieużywanych portów na switchu, włączenie 802.1X.",
      },
    ],
  },
  {
    category: "Cloud Security",
    items: [
      {
        id: "shared-responsibility-model",
        name: "Shared Responsibility Model",
        desc: "Podział odpowiedzialności: dostawca chmury chroni infrastrukturę (Security OF the cloud), a klient swoje dane i konfigurację (Security IN the cloud).",
        example:
          "AWS dba o fizyczne serwerownie i hypervisor, ale to Ty odpowiadasz za reguły firewalli, IAM i szyfrowanie.",
      },
      {
        id: "iam-w-chmurze",
        name: "IAM w chmurze",
        desc: "Zarządzanie tożsamościami, rolami i politykami dostępu do zasobów chmurowych dla ludzi i usług.",
        example:
          "Zastąpienie stałych kluczy API rolami IAM / Workload Identity o wąskich uprawnieniach.",
      },
      {
        id: "cloud-misconfigurations",
        name: "Cloud Misconfigurations",
        desc: "Błędy konfiguracji zasobów chmurowych będące najczęstszą przyczyną wycieków danych w chmurze.",
        example:
          "Publiczny odczyt na buckecie S3, otwarty port 22 na 0.0.0.0/0 w Security Group.",
      },
      {
        id: "container-security",
        name: "Container Security",
        desc: "Zabezpieczanie obrazów kontenerów, rejestrów i środowiska uruchomieniowego (runtime).",
        example:
          "Minimalne obrazy distroless/alpine, skanowanie CVE (Trivy), brak flagi --privileged i read-only rootfs.",
      },
      {
        id: "kubernetes-security",
        name: "Kubernetes Security",
        desc: "Ochrona klastra K8s: kontrola dostępu API, izolacja podów, sekrety i polityki sieciowe.",
        example:
          "Pod Security Standards, NetworkPolicies blokujące ruch między namespace'ami i twardy RBAC.",
      },
      {
        id: "secrets-w-chmurze",
        name: "Secrets w chmurze",
        desc: "Zarządzanie kluczami i hasłami w dedykowanych usługach chmurowych zamiast w zmiennych środowiskowych czy kodzie.",
        example:
          "AWS Secrets Manager, GCP Secret Manager lub Azure Key Vault z audytem odczytów.",
      },
      {
        id: "cloud-logging",
        name: "Cloud Logging",
        desc: "Centralne rejestrowanie wszystkich wywołań API kontrolnego i zdarzeń w chmurze na potrzeby audytu i detekcji.",
        example:
          "AWS CloudTrail lub GCP Audit Logs wykrywające utworzenie nowego konta admina.",
      },
      {
        id: "cspm",
        name: "CSPM",
        desc: "Cloud Security Posture Management - ciągłe skanowanie konfiguracji chmury pod kątem błędów i zgodności z benchmarkami.",
        example:
          "Narzędzie automatycznie wykrywa nieszyfrowany wolumen lub zbyt szeroką politykę IAM (np. CIS Benchmark).",
      },
      {
        id: "cwpp",
        name: "CWPP",
        desc: "Cloud Workload Protection Platform - ochrona samych obciążeń (maszyn wirtualnych, kontenerów, serverless) w trakcie działania.",
        example:
          "Wykrywanie anomalii procesów, złośliwego kodu i exploitów wewnątrz działających kontenerów.",
      },
      {
        id: "ciem",
        name: "CIEM",
        desc: "Cloud Infrastructure Entitlement Management - analiza i redukcja nadmiarowych uprawnień tożsamości i usług w chmurze.",
        example:
          "Wykrycie roli serwisowej, która ma uprawnienia Admin, a od 90 dni używa tylko odczytu z jednego bucketa.",
      },
    ],
  },
  {
    category: "SIEM / SOC / Monitoring — SIEM",
    items: [
      {
        id: "log-collection",
        name: "Log Collection",
        desc: "Centralne zbieranie logów z systemów, aplikacji, sieci i urządzeń bezpieczeństwa w jedno miejsce.",
        example:
          "Agenty/forwardery wysyłające logi Linux, firewalli i API do centralnego kolektora.",
      },
      {
        id: "log-correlation",
        name: "Log Correlation",
        desc: "Łączenie powiązanych zdarzeń z różnych źródeł i w czasie w celu wykrycia złożonego ataku.",
        example:
          "Kilka nieudanych logowań z jednego IP połączone z udanym logowaniem i zmianą roli.",
      },
      {
        id: "alerting",
        name: "Alerting",
        desc: "Generowanie powiadomień dla analityków, gdy spełniona jest reguła lub przekroczony próg anomalii.",
        example:
          "Alert o uruchomieniu nieznanego binarium w kontenerze produkcyjnym.",
      },
      {
        id: "use-cases",
        name: "Use Cases",
        desc: "Konkretne scenariusze detekcji opisujące zachowanie atakującego, wymagane logi i reakcję.",
        example:
          "Wykrywanie masowego skanowania zasobów lub nietypowego eksportu danych.",
      },
      {
        id: "dashboards",
        name: "Dashboards",
        desc: "Widoki podsumowujące stan bezpieczeństwa, wolumen zdarzeń, błędy i trendy w czasie.",
        example:
          "Panel z liczbą alertów wg priorytetu, statusem agentów i ruchem sieciowym.",
      },
      {
        id: "threat-intelligence",
        name: "Threat Intelligence",
        desc: "Wzbogacanie logów i alertów zewnętrzną wiedzą o zagrożeniach (np. wskaźniki IP/domen/haszy).",
        example:
          "Automatyczne oznaczenie połączenia wychodzącego na znany adres infrastruktury ataku.",
      },
    ],
  },
  {
    category: "SIEM / SOC / Monitoring — SOC",
    items: [
      {
        id: "soc-level-1-monitoring",
        name: "SOC Level 1 (Monitoring)",
        desc: "Pierwsza linia SOC - bieżący monitoring alertów, wstępna segregacja (triage) i eskalacja.",
        example:
          "Oddzielenie fałszywych alarmów od realnych incydentów i przekazanie ich do L2.",
      },
      {
        id: "soc-level-2-investigation",
        name: "SOC Level 2 (Investigation)",
        desc: "Druga linia SOC - pogłębiona analiza incydentów, korelacja śladów i koordynacja powstrzymania.",
        example:
          "Odtworzenie osi czasu zdarzeń na hostach i kontach objętych alertem.",
      },
      {
        id: "soc-level-3-threat-hunting",
        name: "SOC Level 3 (Threat Hunting)",
        desc: "Trzecia linia SOC - proaktywne szukanie ukrytych zagrożeń bez czekania na gotowy alert.",
        example:
          "Weryfikacja hipotez pod kątem nietypowych połączeń wychodzących lub aktywności procesów.",
      },
      {
        id: "incident-response",
        name: "Incident Response",
        desc: "Ustrukturyzowane reagowanie na incydenty bezpieczeństwa od wykrycia po przywrócenie pracy.",
        example:
          "Izolacja zagrożonego hosta, unieważnienie tokenów i analiza przyczyny źródłowej.",
      },
      {
        id: "playbooks",
        name: "Playbooks",
        desc: "Szczegółowe procedury działania dla konkretnych typów incydentów (krok po kroku, co sprawdzić i zrobić).",
        example:
          "Procedura postępowania przy podejrzeniu przejęcia konta lub wycieku poświadczeń.",
      },
      {
        id: "runbooks",
        name: "Runbooks",
        desc: "Praktyczne instrukcje techniczne wykonania konkretnych czynności operacyjnych i diagnostycznych.",
        example:
          "Komendy i kroki do zrzutu logów, izolacji węzła lub rotacji kluczy.",
      },
    ],
  },
  {
    category: "SIEM / SOC / Monitoring — SOAR",
    items: [
      {
        id: "automation",
        name: "Automation",
        desc: "Automatyczne wykonywanie powtarzalnych zadań przy obsłudze alertów bez ręcznego klikania.",
        example:
          "Automatyczne pobranie reputacji adresu IP i dopisanie kontekstu do zgłoszenia.",
      },
      {
        id: "orchestration",
        name: "Orchestration",
        desc: "Łączenie wielu różnych narzędzi (SIEM, EDR, firewall, IAM, ticket) w jeden spójny przepływ pracy.",
        example:
          "Alert z SIEM -> sprawdzenie hosta w EDR -> blokada na firewallu -> zgłoszenie w trackerze.",
      },
      {
        id: "incident-enrichment",
        name: "Incident Enrichment",
        desc: "Automatyczne uzupełnianie alertu o dodatkowy kontekst, aby przyspieszyć decyzję analityka.",
        example:
          "Dołączenie informacji o właścicielu hosta, roli użytkownika i historii logowań.",
      },
    ],
  },
  {
    category: "Incident Response",
    items: [
      {
        id: "detection",
        name: "Detection",
        desc: "Wykrycie odchylenia od normy lub zdarzenia wskazującego na możliwy incydent bezpieczeństwa.",
        example:
          "Alert z monitoringu, zgłoszenie użytkownika lub nietypowy ruch w sieci.",
      },
      {
        id: "analysis",
        name: "Analysis",
        desc: "Ocena skali, zakresu, wpływu i wektora zdarzenia oraz potwierdzenie, czy to realny incydent.",
        example:
          "Ustalenie, jakie systemy, dane lub konta zostały dotknięte i kiedy to się zaczęło.",
      },
      {
        id: "containment",
        name: "Containment",
        desc: "Powstrzymanie rozprzestrzeniania się incydentu (krótko- i długoterminowe) przy zachowaniu dowodów.",
        example:
          "Odcięcie segmentu sieci, zablokowanie konta lub odizolowanie instancji.",
      },
      {
        id: "eradication",
        name: "Eradication",
        desc: "Całkowite usunięcie przyczyny incydentu i śladów obecności atakującego ze środowiska.",
        example:
          "Usunięcie złośliwych plików/usług, załatanie podatności i zmiana kompromitowanych poświadczeń.",
      },
      {
        id: "recovery",
        name: "Recovery",
        desc: "Bezpieczne przywrócenie systemów do normalnej produkcji i monitorowanie pod kątem nawrotu.",
        example:
          "Odtworzenie usług ze zweryfikowanych backupów i uważny nadzór po włączeniu.",
      },
      {
        id: "lessons-learned",
        name: "Lessons Learned",
        desc: "Podsumowanie po incydencie - co zadziałało, co zawiodło i jakie poprawki wdrożyć na przyszłość.",
        example:
          "Aktualizacja reguł detekcji, procedur i architektury po zamknięciu sprawy.",
      },
      {
        id: "forensics",
        name: "Forensics",
        desc: "Cyfrowa kryminalistyka - zabezpieczanie i analiza śladów na dyskach, pamięci, logach i sieci.",
        example:
          "Analiza artefaktów systemowych i logów w celu odtworzenia przebiegu zdarzeń.",
      },
      {
        id: "chain-of-custody",
        name: "Chain of Custody",
        desc: "Łańcuch dowodowy - udokumentowana historia, kto, kiedy i jak zbierał oraz przechowywał dowody.",
        example:
          "Sumy kontrolne, znaczniki czasu i dziennik przekazywania nośników lub obrazów dysków.",
      },
    ],
  },
  {
    category: "Threat Intelligence & Attacks",
    items: [
      {
        id: "threat-actors",
        name: "Threat Actors",
        desc: "Podmioty stojące za atakami - od pojedynczych osób po grupy finansowe, hakerskie czy państwowe.",
        example:
          "Grupy nastawione na wymuszenia, kradzież danych lub zakłócanie działania usług.",
      },
      {
        id: "apt",
        name: "APT",
        desc: "Advanced Persistent Threat - zaawansowane, długotrwałe i skoordynowane kampanie często o dużym zapleczu.",
        example:
          "Długofalowa obecność w sieci ofiary i stopniowe pozyskiwanie celów.",
      },
      {
        id: "kill-chain",
        name: "Kill Chain",
        desc: "Model etapów ataku od rozpoznania i dostarczenia ładunku aż po realizację celu.",
        example:
          "Ujęcie ataku jako sekwencji faz, które można przerywać na różnych etapach obrony.",
      },
      {
        id: "mitre-att-ck",
        name: "MITRE ATT&CK",
        desc: "Baza wiedzy opisująca realne taktyki i techniki zachowań przeciwników na podstawie obserwacji z praktyki.",
        example:
          "Mapowanie aktywności na etapy dostępu wstępnego, utrzymania dostępu czy ruchu bocznego.",
      },
      {
        id: "ttps",
        name: "TTPs",
        desc: "Tactics, Techniques and Procedures - ogólny cel ataku, sposób jego realizacji oraz konkretne kroki.",
        example:
          "Charakterystyczny schemat działania grupy pozwalający odróżnić ją od innych.",
      },
      {
        id: "malware-types",
        name: "Malware Types",
        desc: "Rodzaje złośliwego oprogramowania różniące się celem i sposobem działania w systemie.",
        example:
          "Trojany, programy szpiegujące, moduły zdalnego dostępu czy robaki sieciowe.",
      },
      {
        id: "phishing",
        name: "Phishing",
        desc: "Podszywanie się pod zaufany podmiot (np. w mailu lub komunikatorze) w celu wyłudzenia danych lub kliknięcia.",
        example:
          "Fałszywa strona logowania imitująca znany serwis firmowy lub bankowy.",
      },
      {
        id: "social-engineering",
        name: "Social Engineering",
        desc: "Manipulacja psychologiczna ludźmi w celu skłonienia ich do ujawnienia informacji lub wykonania działania.",
        example:
          "Wykorzystanie pośpiechu, autorytetu lub zaufania zamiast luki w kodzie.",
      },
      {
        id: "ransomware",
        name: "Ransomware",
        desc: "Oprogramowanie szyfrujące dane lub blokujące dostęp do systemów i żądające okupu.",
        example:
          "Szyfrowanie zasobów sieciowych i serwerów z żądaniem zapłaty za klucz.",
      },
      {
        id: "botnets",
        name: "Botnets",
        desc: "Sieci zainfekowanych urządzeń połączonych w celu zdalnego sterowania nimi na dużą skalę.",
        example:
          "Wykorzystanie wielu hostów do wysyłki spamu, skanowania lub przeciążania celów.",
      },
    ],
  },
  {
    category: "Pentesting / Offensive Security",
    items: [
      {
        id: "reconnaissance",
        name: "Reconnaissance",
        desc: "Zbieranie informacji o celu - publicznie dostępnych danych, domen, infrastruktury i powiązań.",
        example:
          "Inwentaryzacja subdomen, rekordów DNS i publicznych śladów organizacji.",
      },
      {
        id: "scanning",
        name: "Scanning",
        desc: "Aktywne badanie dostępności hostów, otwartych portów i działających usług sieciowych.",
        example:
          "Wykrywanie nasłuchujących portów i identyfikacja wersji oprogramowania.",
      },
      {
        id: "enumeration",
        name: "Enumeration",
        desc: "Szczegółowe wyciąganie informacji z wykrytych usług, udziałów, katalogów czy użytkowników.",
        example:
          "Listowanie zasobów, konfiguracji lub punktów końcowych dostępnych w usłudze.",
      },
      {
        id: "exploitation",
        name: "Exploitation",
        desc: "Wykorzystanie zidentyfikowanej podatności w celu uzyskania nieautoryzowanego dostępu lub efektu.",
        example:
          "Potwierdzenie podatności przez kontrolowane użycie luki w środowisku testowym.",
      },
      {
        id: "post-exploitation",
        name: "Post-Exploitation",
        desc: "Działania po uzyskaniu wstępnego dostępu - ocena wartości hosta, uprawnień i dalszych możliwości.",
        example:
          "Sprawdzenie kontekstu uruchomienia procesu, dostępu do sieci i lokalnych zasobów.",
      },
      {
        id: "privilege-escalation",
        name: "Privilege Escalation",
        desc: "Podniesienie poziomu uprawnień - lokalnie na hoście lub w ramach całej domeny/systemu.",
        example:
          "Przejście ze zwykłego konta użytkownika na uprawnienia administracyjne lub root.",
      },
      {
        id: "persistence",
        name: "Persistence",
        desc: "Mechanizmy utrzymania dostępu w systemie mimo restartu, wylogowania lub zmiany sesji.",
        example:
          "Rejestracja zadania, usługi lub wpisu startowego uruchamianego automatycznie.",
      },
      {
        id: "lateral-movement",
        name: "Lateral Movement",
        desc: "Ruch boczny - przemieszczanie się po sieci między kolejnymi hostami i zasobami.",
        example:
          "Przejście z jednego serwera lub stacji roboczej na kolejny zasób w sieci wewnętrznej.",
      },
      {
        id: "red-team",
        name: "Red Team",
        desc: "Symulacja realnego, wieloetapowego ataku sprawdzająca odporność ludzi, procesów i detekcji.",
        example:
          "Testowanie zdolności organizacji do wykrycia i powstrzymania złożonego scenariusza.",
      },
      {
        id: "bug-bounty",
        name: "Bug Bounty",
        desc: "Program zgłaszania podatności przez zewnętrznych badaczy za wynagrodzenie w zamian za odpowiedzialne ujawnienie.",
        example:
          "Zgłoszenie luki w aplikacji zgodnie z regulaminem i zakresem programu.",
      },
    ],
  },
  {
    category: "Defensive Security",
    items: [
      {
        id: "blue-team",
        name: "Blue Team",
        desc: "Zespół defensywny - odpowiada za ochronę systemów, detekcję zagrożeń, monitoring i reakcję.",
        example:
          "Konfiguracja zabezpieczeń, analiza alertów i usuwanie skutków incydentów.",
      },
      {
        id: "detection-engineering",
        name: "Detection Engineering",
        desc: "Projektowanie, testowanie i utrzymywanie reguł oraz logiki wykrywania zagrożeń na podstawie telemetrii.",
        example:
          "Pisanie reguł wykrywających nietypowe zachowania procesów lub logowań.",
      },
      {
        id: "hardening",
        name: "Hardening",
        desc: "Utwardzanie systemów i usług - usuwanie zbędnych funkcji, kont i domyślnych ustawień.",
        example:
          "Ograniczenie usług w tle, wyłączenie zbędnych portów i zaostrzenie polityk.",
      },
      {
        id: "patch-management",
        name: "Patch Management",
        desc: "Proces testowania i wdrażania poprawek bezpieczeństwa dla systemów, aplikacji i bibliotek.",
        example:
          "Priorytetyzacja aktualizacji na podstawie podatności i ekspozycji usług.",
      },
      {
        id: "endpoint-security",
        name: "Endpoint Security",
        desc: "Ochrona stacji roboczych i serwerów (endpointów) przed złośliwym kodem i nadużyciami.",
        example:
          "Kontrola procesów, integralności plików i polityk na końcówkach.",
      },
      {
        id: "edr-xdr",
        name: "EDR / XDR",
        desc: "EDR monitoruje endpointy i reaguje na zagrożenia; XDR koreluje dane z wielu warstw (endpoint, sieć, chmura, tożsamość).",
        example:
          "Wykrycie podejrzanego łańcucha procesów i powiązanie go ze zdarzeniami sieciowymi.",
      },
      {
        id: "antivirus",
        name: "Antivirus",
        desc: "Klasyczna ochrona antywirusowa oparta m.in. na sygnaturach, heurystyce i skanowaniu plików.",
        example:
          "Wykrywanie i kwarantanna znanych plików złośliwego oprogramowania.",
      },
      {
        id: "dlp",
        name: "DLP",
        desc: "Data Loss Prevention - kontrola i zapobieganie nieautoryzowanemu wynoszeniu lub wyciekowi wrażliwych danych.",
        example:
          "Wykrycie próby wysłania poufnych danych poza dozwolone kanały.",
      },
    ],
  },
  {
    category: "Mobile Security",
    items: [
      {
        id: "android-security",
        name: "Android Security",
        desc: "Bezpieczeństwo platformy Android - sandbox aplikacji, uprawnienia, verified boot i izolacja procesów.",
        example:
          "Rozdzielenie uprawnień systemowych, podpisów aplikacji i dostępu do zasobów.",
      },
      {
        id: "ios-security",
        name: "iOS Security",
        desc: "Bezpieczeństwo platformy iOS - sprzętowa enkrypcja, podpisany kod, piaskownica i kontrola uprawnień.",
        example:
          "Izolacja danych aplikacji oraz kontrola dostępu do aparatu, lokalizacji czy kontaktów.",
      },
      {
        id: "reverse-engineering",
        name: "Reverse Engineering",
        desc: "Analiza binarnego lub spakowanego kodu aplikacji w celu zrozumienia jej logiki i zabezpieczeń.",
        example:
          "Badanie mechanizmów weryfikacji, obsługi tokenów lub ukrytych ścieżek w paczce.",
      },
      {
        id: "mobile-malware",
        name: "Mobile Malware",
        desc: "Złośliwe oprogramowanie na urządzenia mobilne wyłudzające dane, uprawnienia lub środki.",
        example:
          "Aplikacja podszywająca się pod użyteczne narzędzie i żądająca nadmiarowych uprawnień.",
      },
      {
        id: "secure-storage",
        name: "Secure Storage",
        desc: "Bezpieczne przechowywanie tokenów, kluczy i danych wrażliwych w pamięci urządzenia.",
        example:
          "Korzystanie z bezpiecznych magazynów systemowych zamiast zwykłych plików lub preferencji.",
      },
      {
        id: "api-security",
        name: "API Security",
        desc: "Zabezpieczenie komunikacji aplikacji mobilnej z backendem - uwierzytelnianie, autoryzacja i ochrona kanału.",
        example:
          "Weryfikacja każdego żądania po stronie serwera oraz ochrona przed nadużyciami API.",
      },
    ],
  },
  {
    category: "API Security",
    items: [
      {
        id: "rest-security",
        name: "REST Security",
        desc: "Zabezpieczanie endpointów REST - kontrola metod/zasobów, autoryzacja na każdym wywołaniu i bezpieczne formaty danych.",
        example:
          "Weryfikacja uprawnień do zasobu w każdym handlerze oraz unikanie wycieku zbędnych pól w odpowiedzi.",
      },
      {
        id: "graphql-security",
        name: "GraphQL Security",
        desc: "Ochrona API GraphQL przed nadużyciami zapytań, ujawnianiem schematu i nadmiernym obciążeniem serwera.",
        example:
          "Ograniczanie głębokości/złożoności zapytań, wyłączenie introspekcji na produkcji i kontrola autoryzacji na poziomie resolverów.",
      },
      {
        id: "authentication-flaws",
        name: "Authentication flaws",
        desc: "Błędy uwierzytelniania w API - słabe lub brakujące tokeny, brak weryfikacji podpisu albo zbyt długi czas życia sesji.",
        example:
          "Przyjmowanie tokenów bez sprawdzenia odbiorcy/wydawcy lub brak rotacji po kompromitacji.",
      },
      {
        id: "security-rate-limiting",
        name: "Rate Limiting",
        desc: "Ograniczanie liczby żądań w czasie dla klienta, IP lub tokena w celu ochrony przed brute-force i nadużyciami.",
        example:
          "Limit prób logowania lub wywołań kosztownego endpointu na minutę.",
        relatedIds: ["design-rate-limiting", "api-gateway-security"],
      },
      {
        id: "api-gateway-security",
        name: "API Gateway Security",
        desc: "Centralne egzekwowanie polityk bezpieczeństwa na wejściu do API - autoryzacja, limity, filtrowanie i logowanie.",
        example:
          "Weryfikacja tokenów, rate limiting i blokowanie podejrzanego ruchu przed dotarciem do usług backendowych.",
        relatedIds: ["api-gateway", "secure-gateway", "security-rate-limiting"],
      },
    ],
  },
  {
    category: "DevSecOps",
    items: [
      {
        id: "ci-cd-security",
        name: "CI/CD Security",
        desc: "Zabezpieczanie procesów integracji i wdrażania kodu - izolacja runnerów, uprawnienia i kontrola zmian.",
        example:
          "Ograniczenie uprawnień pipeline'u do minimum oraz weryfikacja zatwierdzeń przed wdrożeniem.",
      },
      {
        id: "pipeline-security",
        name: "Pipeline Security",
        desc: "Ochrona samej definicji i wykonania potoku budowania przed wstrzyknięciem kroków lub nadużyciem zmiennych.",
        example:
          "Zabezpieczenie skryptów budujących i blokowanie nieautoryzowanych modyfikacji konfiguracji CI.",
      },
      {
        id: "iac-security",
        name: "IaC Security",
        desc: "Infrastructure as Code security - wykrywanie błędów konfiguracji w szablonach infrastruktury przed ich wdrożeniem.",
        example:
          "Sprawdzanie manifestów i konfiguracji chmurowych pod kątem otwartego dostępu lub braku szyfrowania.",
      },
      {
        id: "secrets-in-ci",
        name: "Secrets in CI",
        desc: "Bezpieczna obsługa kluczy i poświadczeń w potokach CI/CD bez ich wypisywania w logach czy trzymania w repozytorium.",
        example:
          "Maskowanie sekretów w logach budowania i pobieranie ich dynamicznie tylko na czas zadania.",
      },
      {
        id: "artifact-security",
        name: "Artifact Security",
        desc: "Ochrona paczek, binariów i obrazów powstałych w procesie budowania przed podmianą lub użyciem niezweryfikowanych wersji.",
        example:
          "Podpisywanie artefaktów oraz weryfikacja ich pochodzenia i sum przed wdrożeniem.",
      },
      {
        id: "supply-chain-attacks",
        name: "Supply Chain Attacks",
        desc: "Ataki na łańcuch dostaw oprogramowania - kompromitacja zależności, paczek, narzędzi lub źródeł kodu.",
        example:
          "Wprowadzenie złośliwego kodu w zewnętrznej bibliotece lub przejęcie konta autora pakietu.",
      },
    ],
  },
  {
    category: "System / OS Security",
    items: [
      {
        id: "linux-hardening",
        name: "Linux Hardening",
        desc: "Utwardzanie systemów Linux - minimalizacja usług, polityki uprawnień, kontrola kont i bezpieczne parametry jądra.",
        example:
          "Wyłączenie zbędnych usług, ograniczenie dostępu administracyjnego i kontrola uprawnień plików.",
      },
      {
        id: "windows-security",
        name: "Windows Security",
        desc: "Zabezpieczanie systemów Windows - kontrola kont, polityki bezpieczeństwa, usługi systemowe i ochrona pamięci/procesów.",
        example:
          "Ograniczenie uprawnień lokalnych administratorów, kontrola skryptów i egzekwowanie polityk.",
      },
      {
        id: "permissions",
        name: "Permissions",
        desc: "System uprawnień do plików, katalogów, usług i obiektów systemowych określający odczyt, zapis i wykonanie.",
        example:
          "Ograniczenie dostępu do plików konfiguracyjnych i kluczy wyłącznie dla właściwego użytkownika.",
      },
      {
        id: "kernel-exploits",
        name: "Kernel Exploits",
        desc: "Wykorzystanie podatności w jądrze systemu operacyjnego w celu obejścia izolacji lub podniesienia uprawnień.",
        example:
          "Błąd w obsłudze wywołań systemowych lub sterownika pozwalający uzyskać wyższe uprawnienia.",
      },
      {
        id: "sandboxing",
        name: "Sandboxing",
        desc: "Izolowanie aplikacji lub procesów w ograniczonym środowisku, aby zminimalizować skutki ich ewentualnego przejęcia.",
        example:
          "Ograniczenie dostępu procesu do systemu plików, sieci i wywołań systemowych.",
      },
      {
        id: "virtualization-security",
        name: "Virtualization Security",
        desc: "Bezpieczeństwo maszyn wirtualnych i hypervisorów - izolacja między gośćmi oraz ochrona warstwy zarządzania.",
        example:
          "Separacja sieci wirtualnych, ochrona panelu hypervisora i kontrola dostępu do migawek.",
      },
    ],
  },
  {
    category: "Compliance / Governance",
    items: [
      {
        id: "iso-27001",
        name: "ISO 27001",
        desc: "Międzynarodowy standard zarządzania bezpieczeństwem informacji (SZBI) oparty na ryzyku i ciągłym doskonaleniu.",
        example:
          "Utrzymanie polityk, rejestru ryzyk, kontroli bezpieczeństwa i regularnych audytów.",
      },
      {
        id: "nist",
        name: "NIST",
        desc: "Zbiory wytycznych i ram bezpieczeństwa (np. NIST CSF, SP 800) porządkujące ochronę, wykrywanie i reagowanie.",
        example:
          "Porządkowanie działań wokół funkcji identyfikacji, ochrony, wykrywania, reagowania i odtwarzania.",
      },
      {
        id: "gdpr",
        name: "GDPR",
        desc: "RODO - unijne rozporządzenie o ochronie danych osobowych określające zasady ich przetwarzania i prawa osób.",
        example:
          "Podstawa prawna przetwarzania, minimalizacja danych, retencja i obsługa żądań użytkowników.",
      },
      {
        id: "hipaa",
        name: "HIPAA",
        desc: "Amerykańskie regulacje dotyczące ochrony danych medycznych i zdrowotnych oraz prywatności pacjentów.",
        example:
          "Kontrola dostępu, poufność i integralność dokumentacji oraz danych zdrowotnych.",
      },
      {
        id: "pci-dss",
        name: "PCI-DSS",
        desc: "Standard bezpieczeństwa danych kart płatniczych dla podmiotów przetwarzających, przechowujących lub przesyłających dane kart.",
        example:
          "Segmentacja środowiska płatniczego, kontrola dostępu i ochrona danych posiadaczy kart.",
      },
      {
        id: "risk-assessment",
        name: "Risk Assessment",
        desc: "Ocena ryzyka - identyfikacja aktywów, zagrożeń i podatności oraz określenie poziomu ryzyka biznesowego.",
        example:
          "Ranking obszarów wymagających pilnych działań na podstawie skali skutków i szansy wystąpienia.",
      },
      {
        id: "policies",
        name: "Policies",
        desc: "Formalne dokumenty i zasady określające wymagania, odpowiedzialności i reguły postępowania w organizacji.",
        example:
          "Polityka haseł, pracy zdalnej, klasyfikacji danych czy zgłaszania incydentów.",
      },
      {
        id: "audits",
        name: "Audits",
        desc: "Systematyczna weryfikacja zgodności procesów, konfiguracji i dokumentacji z przyjętymi wymaganiami lub normami.",
        example:
          "Przegląd uprawnień, konfiguracji i dowodów wdrożenia zabezpieczeń przez audytora.",
      },
    ],
  },
  {
    category: "Narzędzia (Tooling)",
    items: [
      {
        id: "burp-suite",
        name: "Burp Suite",
        desc: "Zestaw narzędzi do testowania i analizy bezpieczeństwa aplikacji webowych oraz ruchu HTTP/HTTPS.",
        example:
          "Przechwytywanie, modyfikacja i ponowne wysyłanie żądań w celu badania zachowania aplikacji.",
      },
      {
        id: "metasploit",
        name: "Metasploit",
        desc: "Platforma do testowania podatności i weryfikacji podatności w kontrolowanych środowiskach.",
        example:
          "Sprawdzanie podatności usług w ramach autoryzowanych testów bezpieczeństwa.",
      },
      {
        id: "nmap",
        name: "Nmap",
        desc: "Narzędzie do odkrywania hostów w sieci, skanowania portów oraz rozpoznawania usług i systemów.",
        example:
          "Sprawdzenie, jakie porty i usługi są widoczne na danym hoście lub podsieci.",
      },
      {
        id: "security-wireshark",
        name: "Wireshark",
        desc: "Analizator pakietów sieciowych pozwalający przechwytywać i badać ruch na poziomie protokołów.",
        example:
          "Diagnostyka komunikacji sieciowej, opóźnień lub nietypowych pakietów w ruchu.",
        relatedIds: ["networking-wireshark"],
      },
      {
        id: "nessus",
        name: "Nessus",
        desc: "Skaner podatności służący do wykrywania znanych luk i brakujących poprawek w systemach i usługach.",
        example:
          "Okresowe skanowanie hostów w celu identyfikacji podatnego oprogramowania.",
      },
      {
        id: "splunk",
        name: "Splunk",
        desc: "Platforma do zbierania, przeszukiwania, korelacji i analizy dużych wolumenów logów oraz zdarzeń.",
        example:
          "Budowanie zapytań, dashboardów i alertów na podstawie strumieni logów.",
      },
      {
        id: "elk-stack",
        name: "ELK Stack",
        desc: "Zestaw narzędzi (Elasticsearch, Logstash/Beats, Kibana) do zbierania, indeksowania i wizualizacji logów.",
        example:
          "Centralne wyszukiwanie logów aplikacyjnych i systemowych z podglądem w Kibanie.",
      },
      {
        id: "crowdstrike",
        name: "CrowdStrike",
        desc: "Platforma ochrony punktów końcowych i wykrywania zagrożeń w czasie rzeczywistym.",
        example:
          "Monitorowanie aktywności na stacjach i serwerach oraz reagowanie na anomalie.",
      },
      {
        id: "defender",
        name: "Defender",
        desc: "Ekosystem zabezpieczeń Microsoft (np. endpoint, chmura, tożsamość) do ochrony, detekcji i zarządzania podatnościami.",
        example:
          "Ochrona stacji roboczych i chmury oraz centralny podgląd alertów i zaleceń.",
      },
      {
        id: "snort",
        name: "Snort",
        desc: "Silnik analizy ruchu sieciowego oparty na regułach, używany do wykrywania lub blokowania zagrożeń.",
        example:
          "Dopasowywanie wzorców w pakietach sieciowych do zdefiniowanych reguł bezpieczeństwa.",
      },
    ],
  },
  {
    category: "Inne ważne obszary",
    items: [
      {
        id: "secure-architecture",
        name: "Secure Architecture",
        desc: "Projektowanie systemów z podziałem na strefy zaufania, izolacją komponentów i ograniczeniem skutków awarii.",
        example:
          "Oddzielenie warstwy publicznej, logiki biznesowej, tożsamości i wrażliwych danych.",
      },
      {
        id: "privacy-engineering",
        name: "Privacy Engineering",
        desc: "Wdrażanie ochrony prywatności w architekturze i danych - minimalizacja, anonimizacja i kontrola dostępu.",
        example:
          "Zbieranie wyłącznie niezbędnych danych i ograniczanie ich widoczności w systemach.",
      },
      {
        id: "data-protection",
        name: "Data Protection",
        desc: "Kompleksowa ochrona danych w całym cyklu życia przed utratą, modyfikacją lub nieuprawnionym dostępem.",
        example:
          "Szyfrowanie, kontrola dostępu, klasyfikacja danych i kopie zapasowe.",
      },
      {
        id: "backup-recovery",
        name: "Backup & Recovery",
        desc: "Tworzenie kopii zapasowych oraz procedury odtwarzania danych i systemów po awarii lub incydencie.",
        example:
          "Regularne, odizolowane kopie z testowanym odtwarzaniem w określonym czasie.",
      },
      {
        id: "business-continuity",
        name: "Business Continuity",
        desc: "Ciągłość działania - utrzymanie lub szybkie wznowienie kluczowych procesów biznesowych mimo poważnych zakłóceń.",
        example:
          "Plany awaryjne na wypadek niedostępności systemu, dostawcy lub lokalizacji.",
      },
      {
        id: "physical-security",
        name: "Physical Security",
        desc: "Bezpieczeństwo fizyczne - ochrona budynków, serwerowni, szaf i sprzętu przed niepowołanym dostępem lub uszkodzeniem.",
        example:
          "Kontrola dostępu, monitoring, zamki i zabezpieczenie nośników danych.",
      },
      {
        id: "insider-threats",
        name: "Insider Threats",
        desc: "Zagrożenia wewnętrzne - ryzyko wynikające z działań osób mających legalny dostęp do zasobów (celowych lub nieumyślnych).",
        example:
          "Omyłkowe udostępnienie danych lub nadużycie uprawnień przez pracownika/kontrahenta.",
      },
    ],
  },

  {
    category: "Hardware & Computer Architecture",
    items: [
      {
        id: "ecc-memory-error-correcting-code",
        name: "ECC Memory (Error-Correcting Code)",
        desc: "Pamięć z korekcją błędów - wykorzystuje dodatkowe bity kontrolne do wykrywania i korygowania błędów transmisji lub przechowywania danych. Typowa implementacja SECDED koryguje pojedynczy bit i wykrywa podwójny błąd bitowy.",
        example:
          "Serwery z pamięcią ECC automatycznie korygują pojedyncze błędy bitowe, ograniczając ryzyko uszkodzenia danych w RAM.",
      },
      {
        id: "memory-scrubbing",
        name: "Memory Scrubbing",
        desc: "Mechanizm okresowego odczytywania pamięci RAM w celu wykrywania i korygowania błędów ECC, zanim staną się przyczyną poważniejszej awarii.",
        example:
          "Kontroler pamięci serwera cyklicznie sprawdza komórki RAM i koryguje wykryte błędy.",
      },
      {
        id: "chipkill",
        name: "Chipkill",
        desc: "Technologia zaawansowanej ochrony pamięci serwerowej pozwalająca przetrwać awarię całego układu DRAM lub odpowiednio dużej grupy bitów, zależnie od implementacji.",
        example:
          "Serwer może nadal pracować mimo uszkodzenia jednego układu pamięci DRAM na module DIMM.",
      },
      {
        id: "numa-non-uniform-memory-access",
        name: "NUMA (Non-Uniform Memory Access)",
        desc: "Architektura wieloprocesorowa, w której czas dostępu do pamięci zależy od jej fizycznego powiązania z danym procesorem lub węzłem NUMA.",
        example:
          "Proces uruchomiony na CPU 0 korzysta z lokalnej pamięci szybciej niż z pamięci przypisanej do CPU 1.",
      },
      {
        id: "cache-coherence",
        name: "Cache Coherence",
        desc: "Mechanizmy zapewniające spójność kopii danych przechowywanych w pamięciach podręcznych wielu rdzeni procesora.",
        example:
          "Protokół MESI pilnuje, aby rdzenie CPU nie korzystały z nieaktualnych kopii tej samej linii cache.",
      },
      {
        id: "security-iommu",
        name: "IOMMU (Input-Output Memory Management Unit)",
        desc: "Sprzętowy mechanizm kontrolujący dostęp urządzeń DMA do pamięci RAM poprzez translację adresów i izolację zakresów pamięci.",
        example:
          "IOMMU ogranicza kartę PCIe do dostępu wyłącznie do przydzielonych jej obszarów pamięci, zamiast pozwalać na dowolny dostęp DMA.",
        relatedIds: ["hardware-iommu"],
      },
      {
        id: "rowhammer",
        name: "Rowhammer",
        desc: "Sprzętowa podatność pamięci DRAM polegająca na zakłócaniu sąsiednich wierszy pamięci poprzez intensywne aktywowanie określonych wierszy, co może powodować niezamierzone zmiany bitów.",
        example:
          "Wielokrotne odczytywanie określonych obszarów DRAM może doprowadzić do zmiany bitów w sąsiednich komórkach pamięci.",
      },
      {
        id: "cache-side-channel-attacks",
        name: "Cache Side-Channel Attacks",
        desc: "Ataki wykorzystujące różnice w czasie dostępu do pamięci podręcznej procesora do wyciągania informacji o operacjach wykonywanych przez inne procesy.",
        example:
          "Ataki typu Prime+Probe lub Flush+Reload pozwalają analizować aktywność cache i w określonych warunkach wyciągać informacje o danych przetwarzanych przez ofiarę.",
      },
      {
        id: "tpm-trusted-platform-module",
        name: "TPM (Trusted Platform Module)",
        desc: "Dedykowany układ bezpieczeństwa przechowujący klucze kryptograficzne i rejestrujący pomiary integralności komponentów uruchamianego systemu.",
        example:
          "TPM 2.0 współpracuje z Secure Boot i BitLocker, umożliwiając weryfikację stanu platformy oraz ochronę kluczy szyfrujących.",
      },
      {
        id: "secure-boot",
        name: "Secure Boot",
        desc: "Mechanizm weryfikacji podpisów cyfrowych komponentów procesu uruchamiania systemu, ograniczający możliwość załadowania nieautoryzowanego bootloadera lub sterownika EFI.",
        example:
          "UEFI sprawdza podpis bootloadera przed przekazaniem mu kontroli nad uruchamianiem systemu operacyjnego.",
      },
    ],
  },
];
