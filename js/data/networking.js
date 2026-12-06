export const NETWORKING_DATA = [
  {
    category: "Network Fundamentals",
    items: [
      {
        id: "osi-model",
        name: "OSI Model",
        desc:
          "OSI Model opisuje komunikację sieciową jako siedem warstw o odrębnych odpowiedzialnościach: fizycznej, łącza danych, sieciowej, transportowej, sesji, prezentacji i aplikacji. Ułatwia projektowanie, diagnozowanie i lokalizowanie błędów, ale praktyczne protokoły często nie odwzorowują tych warstw jeden do jednego.",
        example:
          "Jeśli aplikacja nie działa, identyfikujesz najpierw warstwę: brak kabla lub linku (1), błąd VLAN/switcha (2), brak trasowania (3), reset TCP (4) albo kod błędu HTTP (7).",
      },
      {
        id: "tcp-ip-model",
        name: "TCP/IP Model",
        desc:
          "TCP/IP Model opisuje praktyczny stos internetowy w czterech warstwach: dostępu do sieci, internetu, transportu i aplikacji. Łączy obsługę łączności fizycznej i adresowania z IP, niezawodnym TCP lub lekkim UDP oraz protokołami takimi jak HTTP i DNS.",
        example:
          "Żądanie HTTP do serwera przechodzi przez HTTP (aplikacja), TCP (transport), IP (internet) i Ethernet lub Wi-Fi (dostęp do sieci), a odpowiedź wraca odwrotną drogą.",
      },
      {
        id: "ipv4-vs-ipv6",
        name: "IPv4 vs IPv6",
        desc:
          "IPv4 używa 32-bitowych adresów zapisanych zwykle jako cztery liczby dziesiętne, a IPv6 128-bitowych adresów zapisanych szesnastkowo. IPv6 rozwiązuje ograniczenie przestrzeni adresowej IPv4, upraszcza część mechanizmów routingu i oferuje duże zakresy adresów, lecz wymaga obsługi obu stosów podczas migracji.",
        example:
          "IPv4 192.168.1.10 jest adresem sieci prywatnej, natomiast 2001:db8::10 jest przykładowym adresem IPv6; dual-stack pozwala urządzeniu kontaktować się w obu przestrzeniach.",
      },
      {
        id: "subnetting",
        name: "Subnetting",
        desc:
          "Subnetting dzieli większą sieć na mniejsze zakresy IP przez wydłużenie maski sieciowej. Pozwala ograniczać broadcasty, rozdzielać role i środowiska, planować adresację oraz kontrolować ruch za pomocą ACL i firewalli.",
        example:
          "Sieć 192.168.10.0/24 można podzielić na 192.168.10.0/26 dla pracowników i 192.168.10.64/26 dla serwerów, używając końcowego /26 jako puli do dalszego planowania.",
      },
    ],
  },
  {
    category: "Protocols and Transport",
    items: [
      {
        id: "tcp",
        name: "TCP",
        desc:
          "TCP to protokół transportowy utrzymujący połączenie i zapewniający dostarczanie strumienia bajtów w odpowiedniej kolejności. Nawiązuje sesję trzyetapowym procesem, numeruje segmenty, potwierdza ich odbiór i retransmituje dane utracone lub uznane za utracone.",
        example:
          "Pobieranie pliku przez HTTP działa przez TCP: SYN, SYN-ACK i ACK ustanawiają połączenie, a utracone fragmenty są retransmitowane bez pozostawiania luk w odebranym strumieniu.",
      },
      {
        id: "udp",
        name: "UDP",
        desc:
          "UDP to prosty, bezpołączeniowy protokół transportowy wysyłający datagramy bez gwarancji kolejności, dostarczenia ani retransmisji na poziomie protokołu. Jego niskie koszty administracyjne są przydatne, gdy opóźnienie lub regularność strumienia ma większe znaczenie niż pełna niezawodność.",
        example:
          "VoIP i gry online często używają UDP lub protokołów zbudowanych nad nim: utrata pojedynczej ramki może objawić się krótką przerwą, ale opóźniona retransmisja starego pakietu byłaby jeszcze bardziej szkodliwa.",
      },
      {
        id: "http-vs-https",
        name: "HTTP vs HTTPS",
        desc:
          "HTTP definiuje model komunikacji klient-serwer oparty na metodach takich jak GET, POST i DELETE oraz kodach statusu zwracanych w odpowiedzi. HTTPS przesyła ten sam protokół HTTP przez szyfrowane połączenie TLS, które chroni poufność i integralność oraz uwierzytelnia serwer przez certyfikat.",
        example:
          "GET /api/user pobiera zasób, POST /api/login przesyła poświadczenia, a 404 oznacza brak zasobu; po HTTPS dane są chronione podczas transportu, ale nadal wymagają autoryzacji i poprawnej obsługi sesji.",
      },
    ],
  },
  {
    category: "Name Resolution and Addressing",
    items: [
      {
        id: "dns",
        name: "DNS",
        desc:
          "DNS to rozproszony system tłumaczący nazwy domenowe na rekordy używane przez inne usługi, na przykład rekordy A i AAAA na adresy IP, CNAME na aliasy i MX na serwery pocztowe. Zwykle wykorzystuje cache i hierarchię serwerów, co skraca wyszukiwanie, ale oznacza zależność od ważności TTL i poprawnego zarządzania rekordami.",
        example:
          "Po wpisaniu www.example.com resolver sprawdza cache, następnie serwery rekurencyjne i rekordy A/AAAA; dopiero uzyskane adresy IP trafiają do warstwy TCP i HTTP.",
      },
      {
        id: "dhcp",
        name: "DHCP",
        desc:
          "DHCP automatyzuje przydzielanie klientom parametrów sieciowych, takich jak adres IP, maska, brama domyślna i serwery DNS. Prosty przebieg Discover/Offer/Request/Acknowledge ogranicza błędy ręcznej konfiguracji i pozwala odzyskiwać adresy po wygaśnięciu dzierżawy.",
        example:
          "Nowe urządzenie dołącza do sieci Wi-Fi, otrzymuje adres 192.168.1.50 na określony czas i dzięki opcji routera oraz DNS może wysyłać ruch poza sieć i rozpoznawać nazwy domenowe.",
      },
      {
        id: "routing",
        name: "Routing",
        desc:
          "Routing wybiera ścieżki, którymi pakiety IP przechodzą między sieciami na podstawie tablic routingu i reguł dotyczących prefiksów oraz kosztów. Może być statyczny, gdy administrator definiuje trasę ręcznie, lub dynamiczny, gdy protokoły wymieniają informacje o dostępnych sieciach i topologii.",
        example:
          "Host wysyłający pakiet sprawdza najdokładniejszy pasujący prefiks w tablicy routingu i przekazuje pakiet do bramy; router OSPF automatycznie może aktualizować trasę po awarii jednego łącza.",
      },
    ],
  },
]
