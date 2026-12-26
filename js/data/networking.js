export const NETWORKING_DATA = [
  {
    category: "Network Fundamentals",
    items: [
      {
        id: "osi-model",
        name: "OSI Model",
        desc: "OSI (Open Systems Interconnection) to model odniesienia opisujący komunikację sieciową za pomocą siedmiu warstw: fizycznej (Physical), łącza danych (Data Link), sieciowej (Network), transportowej (Transport), sesji (Session), prezentacji (Presentation) i aplikacji (Application). Każda warstwa odpowiada za inny zakres komunikacji. Model pomaga projektować sieci, analizować ruch i lokalizować błędy. Rzeczywiste protokoły nie zawsze odwzorowują te warstwy jeden do jednego.",
        example:
          "Jeśli aplikacja nie działa, możesz diagnozować kolejne warstwy: brak sygnału lub kabla (1), problem z Ethernetem albo VLAN-em (2), brak trasy IP (3), problem z TCP (4) lub błąd HTTP (7).",
      },
      {
        id: "tcp-ip-model",
        name: "TCP/IP Model",
        desc: "TCP/IP (Transmission Control Protocol / Internet Protocol) to praktyczny model komunikacji internetowej. Najczęściej przedstawia się go w czterech warstwach: dostępu do sieci (Network Access), internetu (Internet), transportowej (Transport) i aplikacji (Application). Obejmuje między innymi Ethernet, Wi-Fi, IP, TCP, UDP, HTTP i DNS. W przeciwieństwie do modelu OSI opisuje stos protokołów wykorzystywanych w rzeczywistych sieciach.",
        example:
          "Podczas otwierania strony HTTP działa w warstwie aplikacji, TCP odpowiada za transport danych, IP za adresowanie i przesyłanie między sieciami, a Ethernet lub Wi-Fi za komunikację w lokalnej sieci.",
      },
      {
        id: "ipv4-vs-ipv6",
        name: "IPv4 vs IPv6",
        desc: "IPv4 (Internet Protocol version 4) wykorzystuje 32-bitowe adresy zapisywane jako cztery liczby dziesiętne, np. 192.168.1.10. IPv6 (Internet Protocol version 6) używa adresów 128-bitowych zapisywanych szesnastkowo, np. 2001:db8::10. IPv6 zapewnia znacznie większą przestrzeń adresową i zmienia część mechanizmów komunikacji sieciowej. Oba protokoły mogą działać równolegle w konfiguracji dual-stack.",
        example:
          "Komputer może posiadać jednocześnie adres IPv4 192.168.1.10 i IPv6 2001:db8::10. W zależności od dostępności i konfiguracji połączenie z serwerem może zostać zrealizowane przez IPv4 lub IPv6.",
      },
      {
        id: "subnetting",
        name: "Subnetting",
        desc: "Subnetting to podział większej sieci IP na mniejsze podsieci za pomocą maski sieciowej i prefiksu CIDR (Classless Inter-Domain Routing). Pozwala efektywniej zarządzać adresami, oddzielać urządzenia i ograniczać domeny rozgłoszeniowe. Każda podsieć posiada własny adres sieci, zakres adresów hostów oraz adres rozgłoszeniowy w przypadku klasycznej adresacji IPv4.",
        example:
          "Sieć 192.168.10.0/24 można podzielić na podsieci /26: 192.168.10.0/26, 192.168.10.64/26, 192.168.10.128/26 i 192.168.10.192/26. Każda z nich zawiera 64 adresy, z czego standardowo 62 można przypisać hostom.",
      },
      {
        id: "mac-address",
        name: "MAC Address",
        desc: "MAC (Media Access Control) Address to adres warstwy łącza danych identyfikujący interfejs sieciowy w komunikacji lokalnej. Klasyczny adres MAC ma 48 bitów i jest zapisywany jako sześć par znaków szesnastkowych. Switch wykorzystuje adresy MAC do przekazywania ramek Ethernet do odpowiednich portów. Adres MAC nie zastępuje adresu IP i nie służy do routingu między sieciami.",
        example:
          "Komputer A wysyła ramkę Ethernet do komputera B. Switch odczytuje docelowy adres MAC i na podstawie swojej tablicy MAC przekazuje ramkę do portu, do którego podłączony jest komputer B.",
      },
      {
        id: "arp",
        name: "ARP",
        desc: "ARP (Address Resolution Protocol) to protokół używany w sieciach IPv4 do ustalania adresu MAC odpowiadającego lokalnemu adresowi IP. Urządzenie wysyła zapytanie rozgłoszeniowe, a właściciel poszukiwanego adresu odpowiada swoim adresem MAC. Wyniki są przechowywane w pamięci podręcznej ARP. W IPv6 podobną funkcję pełni Neighbor Discovery Protocol (NDP).",
        example:
          "Komputer chce wysłać pakiet do 192.168.1.20 w swojej sieci lokalnej, ale nie zna adresu MAC tego urządzenia. Wysyła ARP Request, otrzymuje ARP Reply i może przygotować ramkę Ethernet.",
      },
      {
        id: "vlan",
        name: "VLAN",
        desc: "VLAN (Virtual Local Area Network) to wirtualna sieć lokalna pozwalająca logicznie podzielić jedną infrastrukturę przełączników na odrębne domeny rozgłoszeniowe. Urządzenia w różnych VLAN-ach nie komunikują się bezpośrednio na poziomie warstwy drugiej. Komunikacja między nimi wymaga routingu, np. na routerze lub przełączniku warstwy trzeciej.",
        example:
          "W firmie VLAN 10 może obsługiwać komputery pracowników, VLAN 20 serwery, a VLAN 30 urządzenia IoT. Routing i reguły firewalla określają, które z tych sieci mogą się komunikować.",
      },
    ],
  },
  {
    category: "Protocols and Transport",
    items: [
      {
        id: "tcp",
        name: "TCP",
        desc: "TCP (Transmission Control Protocol) to połączeniowy protokół transportowy zapewniający uporządkowany strumień bajtów. Wykorzystuje numery sekwencyjne, potwierdzenia odbioru, retransmisje, kontrolę przepływu i mechanizmy kontroli przeciążenia. Połączenie jest zwykle ustanawiane przez three-way handshake: SYN, SYN-ACK i ACK. TCP nie gwarantuje jednak, że aplikacja po drugiej stronie poprawnie przetworzy otrzymane dane.",
        example:
          "Przeglądarka ustanawia połączenie TCP z serwerem. Wymieniają SYN, SYN-ACK i ACK. Następnie przesyłane są dane, a utracone fragmenty mogą zostać retransmitowane.",
      },
      {
        id: "udp",
        name: "UDP",
        desc: "UDP (User Datagram Protocol) to bezpołączeniowy protokół transportowy przesyłający datagramy bez gwarancji dostarczenia, kolejności i retransmisji. Nie ustanawia połączenia w taki sposób jak TCP i ma niewielki narzut protokołu. Jest wykorzystywany między innymi przez DNS, transmisje multimedialne, gry online i protokoły czasu rzeczywistego.",
        example:
          "W rozmowie VoIP utrata pojedynczego pakietu może spowodować krótkie zniekształcenie dźwięku. Oczekiwanie na retransmisję starego pakietu mogłoby zwiększyć opóźnienie całej rozmowy.",
      },
      {
        id: "http-vs-https",
        name: "HTTP vs HTTPS",
        desc: "HTTP (Hypertext Transfer Protocol) to protokół warstwy aplikacji wykorzystywany do komunikacji klient-serwer. Definiuje metody takie jak GET, POST, PUT i DELETE oraz kody odpowiedzi, np. 200, 404 i 500. HTTPS (Hypertext Transfer Protocol Secure) to HTTP przesyłany przez zabezpieczone połączenie TLS. TLS zapewnia szyfrowanie, integralność danych i uwierzytelnianie serwera. HTTPS nie gwarantuje jednak, że sama aplikacja jest bezpieczna.",
        example:
          "Przeglądarka wysyła GET /api/users do serwera. Serwer zwraca odpowiedź HTTP 200. Przy HTTPS komunikacja odbywa się wewnątrz szyfrowanego połączenia TLS.",
      },
      {
        id: "tls",
        name: "TLS",
        desc: "TLS (Transport Layer Security) to protokół kryptograficzny zabezpieczający komunikację pomiędzy urządzeniami. Zapewnia poufność, integralność oraz możliwość uwierzytelnienia drugiej strony za pomocą certyfikatów. Podczas handshake strony uzgadniają parametry kryptograficzne i ustanawiają klucze sesyjne. TLS jest wykorzystywany między innymi przez HTTPS, pocztę elektroniczną i wiele API.",
        example:
          "Podczas otwierania strony HTTPS przeglądarka i serwer uzgadniają parametry TLS, weryfikują certyfikat serwera i ustanawiają klucze sesyjne, które zabezpieczają dalszą komunikację.",
        relatedIds: ["tls-ssl", "mutual-tls"],
      },
      {
        id: "icmp",
        name: "ICMP",
        desc: "ICMP (Internet Control Message Protocol) to protokół pomocniczy wykorzystywany w sieciach IP do przekazywania informacji diagnostycznych i komunikatów o błędach. Nie służy do przesyłania danych aplikacji. Narzędzia takie jak ping wykorzystują komunikaty ICMP Echo Request i Echo Reply, aby sprawdzić osiągalność urządzenia oraz zmierzyć czas odpowiedzi.",
        example:
          "Polecenie ping 8.8.8.8 wysyła komunikaty Echo Request i oczekuje na Echo Reply. Brak odpowiedzi nie musi jednak oznaczać awarii urządzenia, ponieważ firewall może blokować ICMP.",
      },
      {
        id: "ports",
        name: "Network Ports",
        desc: "Port sieciowy to logiczny numer identyfikujący usługę lub punkt komunikacji w protokołach transportowych TCP i UDP. Numery portów mają zakres od 0 do 65535. Połączenie sieciowe można identyfikować za pomocą adresów IP, portów i protokołu transportowego. Popularne porty to 80 dla HTTP, 443 dla HTTPS, 53 dla DNS, 22 dla SSH i 25 dla SMTP.",
        example:
          "Serwer WWW może nasłuchiwać na TCP 443, a serwer SSH na TCP 22. Komputer klienta łączy się z konkretnym adresem IP i portem, aby dotrzeć do odpowiedniej usługi.",
      },
      {
        id: "socket",
        name: "Socket",
        desc: "Socket to punkt komunikacji udostępniany aplikacji przez system operacyjny. W sieciach IP socket jest zwykle powiązany z rodziną adresową, protokołem, adresem IP i portem. Program może utworzyć socket serwerowy nasłuchujący na porcie albo socket kliencki służący do nawiązywania połączeń. Socket nie jest tym samym co sam port.",
        example:
          "Serwer Express nasłuchujący na porcie TCP 3000 korzysta z socketu, przez który system operacyjny przekazuje mu przychodzące połączenia klientów.",
      },
      {
        id: "quic",
        name: "QUIC",
        desc: "QUIC to nowoczesny protokół transportowy działający nad UDP. Integruje mechanizmy niezawodnego przesyłania danych, kontroli przeciążenia i zabezpieczeń TLS 1.3. Jest podstawą HTTP/3. W przeciwieństwie do klasycznego HTTP/2 działającego najczęściej nad TCP pozwala ograniczyć część opóźnień związanych z ustanawianiem połączenia i blokowaniem strumieni.",
        example:
          "Przeglądarka obsługująca HTTP/3 może połączyć się z serwerem przez QUIC na UDP 443, zamiast korzystać z HTTP/2 przez TCP.",
      },
    ],
  },
  {
    category: "Name Resolution and Addressing",
    items: [
      {
        id: "dns",
        name: "DNS",
        desc: "DNS (Domain Name System) to hierarchiczny i rozproszony system nazw domenowych. Umożliwia odnajdywanie informacji przypisanych do domen, przede wszystkim adresów IP. Rekord A wskazuje adres IPv4, AAAA adres IPv6, CNAME alias, MX serwer pocztowy, NS serwery nazw, a TXT dowolne dane tekstowe wykorzystywane między innymi do weryfikacji domen i konfiguracji poczty. Resolver może korzystać z pamięci podręcznej, a rekordy mają określony TTL (Time To Live), czyli czas przechowywania informacji w cache.",
        example:
          "Po wpisaniu example.com przeglądarka korzysta z resolvera DNS. Resolver może zwrócić adres z cache albo przeprowadzić zapytania do hierarchii DNS: root, serwerów domeny najwyższego poziomu i serwerów autorytatywnych. Wynikiem może być adres IPv4 z rekordu A lub IPv6 z AAAA.",
      },
      {
        id: "dns-resolution",
        name: "DNS Resolution Process",
        desc: "DNS Resolution Process to proces uzyskiwania odpowiedzi DNS dla nazwy domenowej. Klient zwykle wysyła zapytanie do skonfigurowanego resolvera rekurencyjnego. Jeśli resolver nie ma odpowiedzi w cache, może kontaktować się z serwerami root, serwerami TLD (Top-Level Domain) i serwerami autorytatywnymi. Resolver zwraca wynik klientowi i może przechowywać go w cache zgodnie z TTL. Warto rozróżniać zapytanie rekurencyjne klienta od iteracyjnych zapytań wykonywanych przez resolver.",
        example:
          "Wpisujesz example.com w przeglądarce. System sprawdza dostępne lokalne cache, a następnie pyta skonfigurowany resolver DNS. Jeśli odpowiedzi nie ma w cache, resolver odnajduje właściwy serwer autorytatywny i zwraca adres IP.",
      },
      {
        id: "dhcp",
        name: "DHCP",
        desc: "DHCP (Dynamic Host Configuration Protocol) automatycznie przydziela urządzeniom parametry konfiguracji sieciowej, takie jak adres IP, maska podsieci, brama domyślna i serwery DNS. Typowy proces przydzielania adresu IPv4 określa się jako DORA: Discover, Offer, Request, Acknowledge. Adres jest przydzielany na określony czas, nazywany dzierżawą (lease).",
        example:
          "Laptop łączy się z Wi-Fi i wysyła DHCP Discover. Serwer DHCP proponuje adres 192.168.1.50, laptop wysyła Request, a serwer potwierdza przydział komunikatem Acknowledge.",
      },
      {
        id: "routing",
        name: "Routing",
        desc: "Routing to proces wybierania ścieżki, którą pakiet IP przechodzi między różnymi sieciami. Router analizuje docelowy adres IP i tablicę routingu, wybierając najbardziej szczegółowy pasujący prefiks (Longest Prefix Match). Trasy mogą być statyczne lub dynamiczne. Protokoły routingu, takie jak OSPF i BGP, umożliwiają wymianę informacji o dostępnych sieciach.",
        example:
          "Komputer chce połączyć się z adresem spoza swojej podsieci. Przekazuje pakiet do bramy domyślnej, a router wybiera kolejną trasę na podstawie swojej tablicy routingu.",
      },
      {
        id: "default-gateway",
        name: "Default Gateway",
        desc: "Default Gateway, czyli brama domyślna, to urządzenie sieciowe, do którego host przekazuje pakiety przeznaczone dla adresów spoza jego lokalnej podsieci. Najczęściej jest nim router. Brama domyślna nie musi być jedyną dostępną trasą, ale jest używana wtedy, gdy tablica routingu nie wskazuje bardziej szczegółowej trasy.",
        example:
          "Komputer ma adres 192.168.1.10/24 i bramę 192.168.1.1. Gdy chce połączyć się z serwerem 8.8.8.8, przekazuje pakiet do routera 192.168.1.1.",
      },
    ],
  },
  {
    category: "Network Infrastructure and Security",
    items: [
      {
        id: "networking-nat",
        name: "NAT",
        desc: "NAT (Network Address Translation) to mechanizm modyfikowania adresów IP w nagłówkach pakietów podczas przechodzenia przez urządzenie sieciowe. Jest często używany do umożliwienia wielu urządzeniom korzystania z jednego publicznego adresu IPv4. W typowej sieci domowej stosuje się PAT (Port Address Translation), który rozróżnia połączenia również za pomocą numerów portów.",
        example:
          "Kilka urządzeń w sieci domowej korzysta z prywatnych adresów 192.168.1.x. Router tłumaczy ich połączenia na jeden publiczny adres IP, wykorzystując różne porty do rozróżnienia sesji.",
        relatedIds: ["security-nat", "networking-vpn"],
      },
      {
        id: "firewall",
        name: "Firewall",
        desc: "Firewall, czyli zapora sieciowa, kontroluje ruch przychodzący i wychodzący na podstawie zdefiniowanych reguł. Może filtrować pakiety według adresów IP, portów, protokołów, stanu połączenia lub danych aplikacyjnych. Wyróżnia się między innymi firewalle sieciowe, hostowe i aplikacyjne. Firewall ogranicza nieautoryzowaną komunikację, ale jego skuteczność zależy od poprawnej konfiguracji.",
        example:
          "Reguła firewalla pozwala komputerom pracowników łączyć się z serwerem aplikacji na TCP 443, ale blokuje bezpośredni dostęp do portu administracyjnego TCP 22.",
      },
      {
        id: "networking-vpn",
        name: "VPN",
        desc: "VPN (Virtual Private Network) to technologia tworząca logiczny, zabezpieczony kanał komunikacji przez inną sieć, np. Internet. Może wykorzystywać szyfrowanie, uwierzytelnianie i tunelowanie pakietów. Stosuje się ją do bezpiecznego dostępu zdalnego do zasobów firmowych oraz łączenia oddziałów. VPN nie zapewnia automatycznie anonimowości ani pełnej ochrony urządzenia.",
        example:
          "Pracownik łączy się z firmową siecią przez VPN. Jego komputer uzyskuje bezpieczny dostęp do wewnętrznych serwerów, mimo że fizycznie znajduje się poza biurem.",
        relatedIds: ["security-vpn", "networking-nat"],
      },
      {
        id: "networking-proxy",
        name: "Proxy Server",
        desc: "Proxy Server to serwer pośredniczący w komunikacji między klientem a serwerem docelowym. Może przekazywać żądania, filtrować ruch, buforować odpowiedzi, rejestrować aktywność lub ukrywać adres klienta przed serwerem docelowym. Forward Proxy działa po stronie klienta, a Reverse Proxy po stronie serwera i często obsługuje wiele usług za jednym punktem wejścia.",
        example:
          "Przeglądarka wysyła żądanie do firmowego proxy, które sprawdza reguły dostępu i przekazuje żądanie do strony internetowej. Reverse proxy może natomiast odbierać żądania użytkowników i przekazywać je do odpowiednich serwerów aplikacyjnych.",
        relatedIds: ["security-proxy", "design-proxy"],
      },
      {
        id: "cdn",
        name: "CDN",
        desc: "CDN (Content Delivery Network) to rozproszona sieć serwerów przechowujących kopie treści bliżej użytkowników. Zmniejsza opóźnienia, ogranicza obciążenie serwera źródłowego i może poprawiać odporność na duży ruch. CDN często dostarcza obrazy, pliki JavaScript, arkusze CSS, materiały wideo i inne zasoby statyczne. Może również oferować ochronę przed atakami i filtrowanie ruchu.",
        example:
          "Użytkownik z Polski pobiera obraz ze strony korzystającej z CDN. Zamiast pobierać go bezpośrednio z serwera w USA, może otrzymać kopię z węzła znajdującego się bliżej jego lokalizacji.",
      },
      {
        id: "mtu",
        name: "MTU",
        desc: "MTU (Maximum Transmission Unit) określa maksymalny rozmiar jednostki danych, którą można przesłać przez dany interfejs lub łącze bez fragmentacji na tym poziomie. Typowa wartość MTU dla Ethernetu wynosi 1500 bajtów. Nieprawidłowa konfiguracja MTU może powodować problemy z niektórymi połączeniami, szczególnie gdy po drodze występują tunele VPN lub inne mechanizmy enkapsulacji.",
        example:
          "Po zestawieniu tunelu VPN dostępna przestrzeń na dane pakietu może się zmniejszyć. Jeśli MTU nie zostanie odpowiednio dobrane, część większych pakietów może nie przechodzić poprawnie.",
      },
    ],
  },
  {
    category: "Network Diagnostics and Monitoring",
    items: [
      {
        id: "ping",
        name: "Ping",
        desc: "Ping to narzędzie diagnostyczne wykorzystujące komunikaty ICMP Echo Request i Echo Reply do sprawdzania osiągalności urządzenia oraz pomiaru czasu odpowiedzi. Wynik może zawierać opóźnienie RTT (Round-Trip Time) i informacje o utraconych pakietach. Brak odpowiedzi nie zawsze oznacza awarię, ponieważ urządzenie lub firewall może blokować komunikaty ICMP.",
        example:
          "ping 8.8.8.8 pozwala sprawdzić, czy z komputera można uzyskać odpowiedź ICMP od wskazanego adresu i jakie jest przybliżone opóźnienie.",
      },
      {
        id: "traceroute",
        name: "Traceroute",
        desc: "Traceroute to narzędzie pokazujące kolejne routery, przez które przechodzą pakiety do miejsca docelowego. Wykorzystuje ograniczenie TTL (Time To Live) w IPv4 lub Hop Limit w IPv6. Każdy router zmniejsza tę wartość, a po jej wyzerowaniu może odesłać komunikat ICMP Time Exceeded. Dzięki temu można analizować trasę i lokalizować problemy na poszczególnych odcinkach.",
        example:
          "tracert example.com w Windows pokazuje kolejne przeskoki sieciowe na drodze do serwera. Gwiazdki nie muszą oznaczać awarii routera, ponieważ może on nie odpowiadać na zapytania diagnostyczne.",
      },
      {
        id: "nslookup",
        name: "nslookup",
        desc: "nslookup (Name Server Lookup) to narzędzie służące do wykonywania zapytań DNS. Pozwala sprawdzać adresy przypisane do domen, rekordy DNS oraz odpowiedzi konkretnych serwerów nazw. Jest przydatne podczas diagnozowania problemów z rozwiązywaniem nazw domenowych.",
        example:
          "nslookup example.com sprawdza, jakie adresy zwraca skonfigurowany resolver DNS. Możesz też wskazać konkretny serwer, np. nslookup example.com 1.1.1.1.",
      },
      {
        id: "netstat",
        name: "Netstat",
        desc: "Netstat (Network Statistics) to narzędzie prezentujące informacje o połączeniach sieciowych, portach nasłuchujących, statystykach protokołów i tablicy routingu. Pomaga sprawdzić, które połączenia TCP są aktywne i jakie usługi nasłuchują na lokalnych portach. W nowoczesnych systemach część jego funkcji zastępują nowsze narzędzia, np. ss w Linuxie.",
        example:
          "netstat -ano w Windows pokazuje aktywne połączenia, porty nasłuchujące, adresy oraz identyfikatory PID procesów, które można powiązać z programami w Menedżerze zadań.",
      },
      {
        id: "networking-wireshark",
        name: "Wireshark",
        desc: "Wireshark to analizator ruchu sieciowego umożliwiający przechwytywanie i analizowanie pakietów. Pozwala obserwować protokoły, adresy, porty, nagłówki i przebieg komunikacji. Jest wykorzystywany do diagnozowania problemów sieciowych, nauki protokołów i analizy bezpieczeństwa. Przy szyfrowanej komunikacji zawartość aplikacyjna jest zwykle niedostępna bez odpowiednich kluczy, ale metadane połączenia nadal mogą być widoczne.",
        example:
          "Przechwytujesz ruch podczas otwierania strony internetowej i analizujesz zapytanie DNS, ustanawianie połączenia TCP, handshake TLS oraz późniejszą komunikację HTTPS.",
        relatedIds: ["security-wireshark"],
      },
    ],
  },
];
