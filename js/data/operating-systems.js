export const OPERATING_SYSTEMS_DATA = [
  {
    category: "OS Fundamentals",
    items: [
      {
        id: "operating-systems-operating-system",
        name: "Operating System",
        desc: "Oprogramowanie systemowe zarządzające zasobami sprzętowymi i zapewniające procesom standardowe usługi, takie jak pliki, pamięć i sieć. Oddziela aplikacje od szczegółów konkretnych urządzeń, ale nie gwarantuje pełnej izolacji każdej aplikacji od pozostałych.",
        example:
          "Linux planuje wykonanie serwera WWW, przydziela mu pamięć i pośredniczy w dostępie do plików przez wywołania systemowe.",
        difficulty: "beginner",
        tags: ["operating-systems", "fundamentals", "kernel"],
        relatedIds: [
          "operating-systems-kernel",
          "operating-systems-user-space",
          "operating-systems-system-calls",
        ],
      },
      {
        id: "operating-systems-kernel",
        name: "Kernel",
        desc: "Jądro (kernel) to uprzywilejowany rdzeń, który steruje harmonogramowaniem CPU, pamięcią, urządzeniami i punktami wejścia wywołań systemowych. Jądro nie jest całym systemem operacyjnym: powłoki i narzędzia systemowe zwykle działają poza nim.",
        example:
          "Proces żąda odczytu pliku; jądro sprawdza uprawnienia i zleca sterownikowi pamięci masowej pobranie bloków.",
        difficulty: "intermediate",
        tags: ["operating-systems", "kernel", "architecture"],
        relatedIds: [
          "operating-systems-operating-system",
          "operating-systems-kernel-space",
          "operating-systems-system-calls",
          "hardware-iommu",
        ],
      },
      {
        id: "operating-systems-user-space",
        name: "User Space",
        desc: "Przestrzeń użytkownika (user space) to ograniczone środowisko wykonawcze dla zwykłych aplikacji i usług. Działające tam procesy nie mogą bezpośrednio wykonywać instrukcji uprzywilejowanych; o usługi jądra proszą przez kontrolowane interfejsy.",
        example:
          "Powłoka wiersza poleceń działa jako proces w user space i wywołuje jądro, aby otworzyć plik.",
        difficulty: "beginner",
        tags: ["operating-systems", "security", "processes"],
        relatedIds: [
          "operating-systems-kernel-space",
          "operating-systems-system-calls",
          "operating-systems-process",
        ],
      },
      {
        id: "operating-systems-kernel-space",
        name: "Kernel Space",
        desc: "Przestrzeń jądra (kernel space) to chroniona pamięć i domena uprawnień, w której wykonują się jądro oraz wiele sterowników. Błąd w jądrze może wyłożyć całą maszynę, w przeciwieństwie do awarii ograniczonej do odizolowanego procesu użytkownika.",
        example:
          "Wadliwy sterownik jądra może doprowadzić do awarii OS, podczas gdy awaria zwykłej aplikacji zwykle kończy tylko ten proces.",
        difficulty: "intermediate",
        tags: ["operating-systems", "kernel", "memory-protection"],
        relatedIds: [
          "operating-systems-user-space",
          "operating-systems-kernel",
          "operating-systems-drivers",
        ],
      },
      {
        id: "operating-systems-system-calls",
        name: "System Calls",
        desc: "Wywołania systemowe to kontrolowany interfejs, przez który proces użytkownika prosi jądro o wykonanie pracy uprzywilejowanej. API biblioteki może opakowywać kilka wywołań systemowych, więc funkcja na poziomie kodu źródłowego nie musi oznaczać jednego syscalla.",
        example:
          "W systemach uniksowych open/read/write pozwalają programowi uzyskać dostęp do pliku bez bezpośredniego dotykania urządzenia pamięci masowej.",
        difficulty: "intermediate",
        tags: ["operating-systems", "kernel", "api"],
        relatedIds: [
          "operating-systems-kernel",
          "operating-systems-user-space",
          "operating-systems-process",
        ],
      },
      {
        id: "operating-systems-boot-process",
        name: "Boot Process",
        desc: "Proces rozruchu inicjalizuje sprzęt i ładuje system operacyjny, zwykle poprzez firmware, bootloader oraz jądro lub loader systemowy. Secure Boot weryfikuje dozwolone komponenty rozruchowe; jest czymś innym niż szyfrowanie dysku i uwierzytelnianie użytkownika.",
        example:
          "UEFI uruchamia podpisany bootloader, który ładuje jądro Linuksa i initramfs przed uruchomieniem PID 1.",
        difficulty: "intermediate",
        tags: ["operating-systems", "boot", "firmware"],
        relatedIds: [
          "operating-systems-kernel",
          "operating-systems-services",
          "operating-systems-windows-kernel",
        ],
      },
      {
        id: "operating-systems-interrupts",
        name: "Interrupts",
        desc: "Przerwanie sygnalizuje CPU, że jakieś zdarzenie wymaga uwagi, co pozwala urządzeniom i timerom powiadamiać OS bez ciągłego odpytywania (polling). Jądro obsługuje przerwanie i planuje odroczoną pracę, gdy przetwarzanie nie może bezpiecznie zakończyć się od razu.",
        example:
          "Karta sieciowa sygnalizuje nadejście pakietu; jej sterownik rejestruje zdarzenie, a stos sieciowy przetwarza dane.",
        difficulty: "intermediate",
        tags: ["operating-systems", "hardware", "kernel"],
        relatedIds: [
          "operating-systems-drivers",
          "cpu-central-processing-unit",
          "dma-direct-memory-access",
        ],
      },
      {
        id: "operating-systems-drivers",
        name: "Drivers",
        desc: "Sterownik urządzenia tłumaczy żądania OS na operacje zrozumiałe dla sprzętu i zwraca wyniki. Sterowniki mogą działać w przestrzeni jądra lub użytkownika; sama instalacja sterownika nie czyni urządzenia bezpiecznym ani niezawodnym.",
        example:
          "Sterownik pamięci masowej mapuje żądanie odczytu bloku na komendy kontrolera wymagane do pobrania sektorów.",
        difficulty: "intermediate",
        tags: ["operating-systems", "hardware", "kernel"],
        relatedIds: [
          "operating-systems-kernel",
          "operating-systems-interrupts",
          "dma-direct-memory-access",
        ],
      },
    ],
  },
  {
    category: "Processes and Threads",
    items: [
      {
        id: "operating-systems-process",
        name: "Process",
        desc: "Proces to uruchomiony program z odizolowaną wirtualną przestrzenią adresową i zasobami zarządzanymi przez system operacyjny. Wiele procesów może uruchamiać ten sam plik wykonywalny, ale mają osobny stan, chyba że celowo współdzielą zasoby.",
        example:
          "Dwa okna przeglądarki mogą używać osobnych procesów renderujących, tak aby awaria jednej karty nie musiała kończyć drugiego.",
        difficulty: "beginner",
        tags: ["operating-systems", "processes", "execution"],
        relatedIds: [
          "operating-systems-thread",
          "operating-systems-process-states",
          "computer-science-concurrency",
        ],
      },
      {
        id: "operating-systems-thread",
        name: "Thread",
        desc: "Wątek to ścieżka wykonania możliwa do zaplanowania w ramach procesu; wątki w jednym procesie współdzielą jego przestrzeń adresową i wiele zasobów. Współdzielenie ułatwia komunikację, ale wymaga synchronizacji wokół mutowalnych danych.",
        example:
          "Serwer używa wątku roboczego do obsługi żądania, podczas gdy wątek akceptujący nasłuchuje nowych połączeń.",
        difficulty: "beginner",
        tags: ["operating-systems", "threads", "concurrency"],
        relatedIds: [
          "operating-systems-process",
          "operating-systems-context-switching",
          "computer-science-thread",
          "thread-pool",
        ],
      },
      {
        id: "operating-systems-context-switching",
        name: "Context Switching",
        desc: "Przełączenie kontekstu (context switch) zapisuje jeden kontekst wykonania i przywraca inny, aby CPU mogło uruchomić inny wątek lub proces. Przełączanie umożliwia wielozadaniowość, ale ma narzut; nadmierne przełączanie może marnować czas CPU i rozregulowywać cache.",
        example:
          "Scheduler zapisuje rejestry wątku A, wybiera gotowy do uruchomienia wątek B i przywraca zapisane rejestry B.",
        difficulty: "intermediate",
        tags: ["operating-systems", "threads", "scheduling"],
        relatedIds: [
          "operating-systems-thread",
          "operating-systems-scheduling",
          "computer-science-concurrency",
        ],
      },
      {
        id: "operating-systems-scheduling",
        name: "Scheduling",
        desc: "Harmonogramowanie CPU wybiera, który gotowy wątek otrzyma czas procesora i na jak długo. Polityki równoważą opóźnienia, przepustowość, sprawiedliwość i priorytety; scheduler nie sprawi, że obciążenie zależne od CPU zużyje mniej łącznych obliczeń.",
        example:
          "Scheduler z podziałem czasu wywłaszcza długotrwały proces, aby aplikacje interaktywne mogły szybko odpowiedzieć.",
        difficulty: "intermediate",
        tags: ["operating-systems", "threads", "performance"],
        relatedIds: [
          "operating-systems-process-states",
          "operating-systems-context-switching",
          "computer-science-parallelism",
        ],
      },
      {
        id: "operating-systems-process-states",
        name: "Process States",
        desc: "Stany procesu opisują fazy cyklu życia, takie jak nowy (new), gotowy (ready), uruchomiony (running), zablokowany (blocked) i zakończony (terminated). Zablokowany proces czeka na zdarzenie lub zasób i po prostu nie zużywa rdzenia CPU podczas oczekiwania.",
        example:
          "Proces zablokowany na I/O dysku staje się gotowy do uruchomienia po nadejściu zdarzenia zakończenia I/O.",
        difficulty: "beginner",
        tags: ["operating-systems", "processes", "scheduling"],
        relatedIds: [
          "operating-systems-process",
          "operating-systems-scheduling",
          "operating-systems-interrupts",
        ],
      },
      {
        id: "operating-systems-ipc",
        name: "IPC",
        desc: "Komunikacja międzyprocesowa (IPC) obejmuje mechanizmy pozwalające osobnym procesom wymieniać dane lub koordynować pracę, w tym potoki (pipes), gniazda, pamięć współdzieloną i kolejki komunikatów. Wybór wpływa na przepustowość, izolację i wymagania synchronizacji.",
        example:
          "Powłoka łączy grep z sort potokiem, strumieniując wyjście grep bezpośrednio na wejście sort.",
        difficulty: "intermediate",
        tags: ["operating-systems", "processes", "communication"],
        relatedIds: [
          "operating-systems-pipes",
          "operating-systems-process",
          "computer-science-concurrency",
        ],
      },
      {
        id: "operating-systems-mutex",
        name: "Mutex",
        desc: "Muteks zapewnia wyłączny dostęp do wspólnej sekcji krytycznej, a jego własność zwykle należy do wątku, który go zablokował. Różni się od sygnalizacji opartej na liczniku w semaforze i musi być zwalniany na każdej ścieżce sterowania.",
        example:
          "Zablokuj muteks na czas aktualizacji wspólnego licznika w pamięci, a potem odblokuj go przed wykonaniem I/O sieciowego.",
        difficulty: "intermediate",
        tags: ["operating-systems", "synchronization", "concurrency"],
        relatedIds: [
          "operating-systems-semaphore",
          "operating-systems-race-condition",
          "computer-science-mutex",
          "read-write-lock",
        ],
      },
      {
        id: "operating-systems-semaphore",
        name: "Semaphore",
        desc: "Semafor utrzymuje licznik przepustek, aby koordynować dostęp do ograniczonej liczby zasobów lub sygnalizować zdarzenia. W przeciwieństwie do muteksu nie musi kodować własności przez wątek, który pobrał przepustkę.",
        example:
          "Semafor z pięcioma przepustkami ogranicza liczbę współbieżnych workerów do pięciu eksportów bazy danych.",
        difficulty: "intermediate",
        tags: ["operating-systems", "synchronization", "concurrency"],
        relatedIds: [
          "operating-systems-mutex",
          "operating-systems-deadlock",
          "semaphore",
        ],
      },
      {
        id: "operating-systems-deadlock",
        name: "Deadlock",
        desc: "Zakleszczenie (deadlock) występuje, gdy uczestnicy czekają cyklicznie na zasoby trzymane przez siebie nawzajem, więc żaden nie może iść dalej. Zapobieganie może narzucać kolejność zasobów; wykrywanie i odtwarzanie zamiast tego identyfikuje i rozbija cykle po ich wystąpieniu.",
        example:
          "Wątek A blokuje plik, a potem bazę danych, podczas gdy B blokuje bazę, a potem plik; spójna kolejność blokad zapobiega cyklowi.",
        difficulty: "advanced",
        tags: ["operating-systems", "synchronization", "concurrency"],
        relatedIds: [
          "operating-systems-mutex",
          "operating-systems-semaphore",
          "databases-deadlock",
          "computer-science-deadlock",
        ],
      },
      {
        id: "operating-systems-race-condition",
        name: "Race Condition",
        desc: "Wyścig (race condition) występuje, gdy wynik zależy od niekontrolowanego czasu lub przeplotu operacji współbieżnych. Chroń współdzielony stan synchronizacją lub projektuj operacje jako atomowe, zamiast polegać na typowej kolejności harmonogramowania.",
        example:
          "Dwa wątki czytają saldo 100 i każdy odejmuje 30; bez aktualizacji atomowej oba mogą zapisać 70 zamiast 40.",
        difficulty: "intermediate",
        tags: ["operating-systems", "synchronization", "concurrency"],
        relatedIds: [
          "operating-systems-mutex",
          "operating-systems-thread",
          "computer-science-race-condition",
        ],
      },
    ],
  },
  {
    category: "Memory Management",
    items: [
      {
        id: "operating-systems-virtual-memory",
        name: "Virtual Memory",
        desc: "Pamięć wirtualna daje każdemu procesowi przestrzeń adresową, którą OS i sprzęt mapują na pamięć fizyczną lub inne zaplecze. Zapewnia izolację i elastyczną alokację, ale nie oznacza, że każda strona wirtualna jest aktualnie obecna w RAM.",
        example:
          "Dwa procesy mogą jednocześnie używać adresu wirtualnego 0x400000, podczas gdy tablice stron mapują go na różne strony fizyczne.",
        difficulty: "intermediate",
        tags: ["operating-systems", "memory", "virtualization"],
        relatedIds: [
          "operating-systems-physical-memory",
          "operating-systems-page-table",
          "ram-random-access-memory",
        ],
      },
      {
        id: "operating-systems-physical-memory",
        name: "Physical Memory",
        desc: "Pamięć fizyczna to rzeczywisty sprzęt RAM adresowalny przez podsystem pamięci. Różni się od pamięci wirtualnej, której adresy są tłumaczone i mogą odnosić się do stron nieobecnych aktualnie w RAM.",
        example:
          "Tablica stron mapuje wirtualną stronę procesu na ramkę w zainstalowanym RAM.",
        difficulty: "beginner",
        tags: ["operating-systems", "memory", "hardware"],
        relatedIds: [
          "operating-systems-virtual-memory",
          "operating-systems-paging",
          "ram-random-access-memory",
        ],
      },
      {
        id: "operating-systems-paging",
        name: "Paging",
        desc: "Stronicowanie (paging) dzieli wirtualne przestrzenie adresowe na strony o stałym rozmiarze, a pamięć fizyczną na ramki, po czym mapuje strony na ramki. Unika zewnętrznej fragmentacji dla alokacji fizycznych, ale nadal może powodować fragmentację wewnętrzną i narzut tablic stron.",
        example:
          "Wirtualna strona 4 KiB jest mapowana na dostępną ramkę fizyczną, gdy proces po raz pierwszy jej dotknie.",
        difficulty: "intermediate",
        tags: ["operating-systems", "memory", "virtual-memory"],
        relatedIds: [
          "operating-systems-page-table",
          "operating-systems-page-fault",
          "operating-systems-virtual-memory",
        ],
      },
      {
        id: "operating-systems-page-table",
        name: "Page Table",
        desc: "Tablica stron rejestruje tłumaczenia i uprawnienia dostępu dla wirtualnych stron procesu. Sprzętowe cache tłumaczeń, takie jak TLB, przyspieszają wyszukiwanie; zmiana mapowań może wymagać unieważnienia zakeszowanych tłumaczeń.",
        example:
          "Wpis mapuje stronę wirtualną 12 na ramkę fizyczną 203 i oznacza ją jako do odczytu dla użytkownika, ale nie do zapisu.",
        difficulty: "advanced",
        tags: ["operating-systems", "memory", "translation"],
        relatedIds: [
          "operating-systems-paging",
          "operating-systems-memory-protection",
          "operating-systems-page-fault",
        ],
      },
      {
        id: "operating-systems-page-fault",
        name: "Page Fault",
        desc: "Błąd strony (page fault) to wyjątek CPU zgłaszany, gdy dostęp wymaga tłumaczenia lub narusza uprawnienia strony. Poprawna strona nieobecna w pamięci może zostać załadowana; niepoprawny lub zabroniony dostęp może zakończyć proces, więc nie każdy page fault jest błędem.",
        example:
          "Pierwszy dostęp do pliku zmapowanego w pamięci wywołuje page fault, a OS ładuje potrzebną stronę pliku do RAM.",
        difficulty: "intermediate",
        tags: ["operating-systems", "memory", "virtual-memory"],
        relatedIds: [
          "operating-systems-paging",
          "operating-systems-page-table",
          "operating-systems-memory-mapping",
        ],
      },
      {
        id: "operating-systems-memory-mapping",
        name: "Memory Mapping",
        desc: "Mapowanie pamięci wiąże plik lub obszar urządzenia z zakresem adresów procesu, umożliwiając dostęp przez operacje pamięciowe. Mapowania współdzielone mogą wspierać IPC, a prywatne używają copy-on-write; samo mapowanie nie gwarantuje, że wszystkie dane są w RAM.",
        example:
          "Program mapuje duży plik i czyta wybrane fragmenty bez wcześniejszego kopiowania całego pliku do osobnego bufora.",
        difficulty: "intermediate",
        tags: ["operating-systems", "memory", "files"],
        relatedIds: [
          "operating-systems-page-fault",
          "operating-systems-file-system",
          "operating-systems-ipc",
        ],
      },
      {
        id: "operating-systems-heap",
        name: "Heap",
        desc: "Sterta procesu to obszar używany dla dynamicznie alokowanych obiektów, których czas życia nie jest związany z jednym wywołaniem funkcji. Polityki alokacji i zwalniania wpływają na fragmentację i wydajność; sterta nie jest tym samym co pamięć dyskowa.",
        example:
          "Długotrwały wpis cache jest alokowany na stercie i zwalniany, gdy zostaje eksmitowany.",
        difficulty: "beginner",
        tags: ["operating-systems", "memory", "allocation"],
        relatedIds: [
          "operating-systems-memory-allocation",
          "computer-science-stack-vs-heap",
          "computer-science-garbage-collection",
        ],
      },
      {
        id: "operating-systems-stack",
        name: "Stack",
        desc: "Stos wątku przechowuje ramki wywołań, stan lokalny i informacje powrotu dla zagnieżdżonych wywołań funkcji. Każdy wątek ma zazwyczaj własny stos; głęboka rekurencja lub duże lokalne alokacje mogą go wyczerpać.",
        example:
          "Każde rekurencyjne wywołanie parsowania dodaje ramkę; nieograniczona rekurencja może zakończyć się przepełnieniem stosu.",
        difficulty: "beginner",
        tags: ["operating-systems", "memory", "execution"],
        relatedIds: [
          "operating-systems-heap",
          "operating-systems-thread",
          "computer-science-call-stack",
        ],
      },
      {
        id: "operating-systems-memory-allocation",
        name: "Memory Allocation",
        desc: "Alokacja pamięci rezerwuje adresowalną przestrzeń dla procesu lub obiektu — automatycznie, dynamicznie albo przez interfejsy OS. Sukces alokacji nie gwarantuje, że strony fizyczne zostały już zatwierdzone (committed) lub że dostęp do nich jest tani.",
        example:
          "Proces żąda bufora, sprawdza błąd alokacji, używa go i zwalnia po zakończeniu jego czasu życia.",
        difficulty: "intermediate",
        tags: ["operating-systems", "memory", "allocation"],
        relatedIds: [
          "operating-systems-heap",
          "operating-systems-swap",
          "computer-science-memory-allocation",
        ],
      },
      {
        id: "operating-systems-swap",
        name: "Swap",
        desc: "Swap to przestrzeń na dysku używana do przechowywania stron pamięci, które nie są aktualnie obecne w RAM. Pomaga łagodzić presję pamięciową, ale jest znacznie wolniejszy od pamięci operacyjnej i nie zastępuje wystarczającego RAM ani limitów po stronie aplikacji.",
        example:
          "Pod presją pamięci OS przenosi nieaktywne strony do swapu, a częste swapowanie sygnalizuje możliwy thrashing.",
        difficulty: "intermediate",
        tags: ["operating-systems", "memory", "performance"],
        relatedIds: [
          "operating-systems-virtual-memory",
          "operating-systems-physical-memory",
          "ram-random-access-memory",
        ],
      },
      {
        id: "operating-systems-memory-protection",
        name: "Memory Protection",
        desc: "Ochrona pamięci wykorzystuje sprzęt i politykę OS, aby ograniczyć, do jakich adresów i jakich operacji proces może mieć dostęp. Izoluje procesy i obszary jądra, ale pamięć współdzielona oraz dostęp do urządzeń wymagają jawnych, starannie ograniczonych uprawnień.",
        example:
          "Strona oznaczona jako tylko do odczytu wywołuje błąd ochrony, jeśli niezaufany proces próbuje do niej zapisać.",
        difficulty: "intermediate",
        tags: ["operating-systems", "memory", "security"],
        relatedIds: [
          "operating-systems-page-table",
          "operating-systems-virtual-memory",
          "hardware-iommu",
        ],
      },
    ],
  },
  {
    category: "File Systems",
    items: [
      {
        id: "operating-systems-file-system",
        name: "File System",
        desc: "System plików porządkuje trwałe dane w nazwanych plikach i katalogach oraz rejestruje metadane i alokację. Zapewnia przestrzeń nazw i reguły dostępu; trwałość nadal zależy od sprzętu, keszowania i strategii backupu.",
        example:
          "Aplikacja zapisuje raport do /var/reports i polega na zamontowanym systemie plików, aby zmapować tę ścieżkę na bloki pamięci.",
        difficulty: "beginner",
        tags: ["operating-systems", "storage", "files"],
        relatedIds: [
          "operating-systems-inode",
          "operating-systems-mounting",
          "operating-systems-journaling",
        ],
      },
      {
        id: "operating-systems-inode",
        name: "Inode",
        desc: "W systemach plików typu uniksowego inode przechowuje metadane i odwołania do zawartości pliku, podczas gdy wpisy katalogowe mapują nazwy na numery inode. Nazwa pliku nie jest więc zapisana jako nieodłączna tożsamość samego inode.",
        example:
          "Dwa dowiązania twarde (hard link) mogą mieć różne nazwy, ale wskazywać na ten sam inode i zawartość pliku.",
        difficulty: "intermediate",
        tags: ["operating-systems", "filesystem", "metadata"],
        relatedIds: [
          "operating-systems-file-descriptor",
          "operating-systems-hard-link",
          "operating-systems-symbolic-link",
        ],
      },
      {
        id: "operating-systems-file-descriptor",
        name: "File Descriptor",
        desc: "Deskryptor pliku to mała liczba całkowita lokalna dla procesu, odnosząca się do otwartego pliku, potoku, gniazda lub uchwytu urządzenia. Nie jest nazwą pliku ani inode; deskryptory można dziedziczyć lub duplikować i należy je zamykać, gdy nie są już potrzebne.",
        example:
          "Proces uniksowy czyta z deskryptora 0 (stdin) i zapisuje wyjście na deskryptor 1 (stdout).",
        difficulty: "intermediate",
        tags: ["operating-systems", "files", "processes"],
        relatedIds: [
          "operating-systems-inode",
          "operating-systems-pipes",
          "operating-systems-redirection",
        ],
      },
      {
        id: "operating-systems-mounting",
        name: "Mounting",
        desc: "Montowanie (mounting) dołącza system plików do katalogu w przestrzeni nazw ścieżek systemu. Punkt montowania udostępnia zamontowaną zawartość, a opcje montowania mogą ograniczać zachowanie, np. wykonywanie lub zapis.",
        example:
          "Zamontuj osobny wolumen danych w /srv/data, aby usługa przechowywała uploady poza głównym systemem plików.",
        difficulty: "intermediate",
        tags: ["operating-systems", "filesystem", "storage"],
        relatedIds: [
          "operating-systems-file-system",
          "operating-systems-permissions",
          "devops-docker",
        ],
      },
      {
        id: "operating-systems-permissions",
        name: "Permissions",
        desc: "Uprawnienia uniksowe kontrolują dostęp do odczytu, zapisu i wykonywania dla właściciela, grupy oraz pozostałych użytkowników, z dostępnymi dodatkowo ACL i bitami specjalnymi. Uprawnienia plików i katalogów różnią się: bit wykonywania na katalogu pozwala na przechodzenie przez niego.",
        example:
          "chmod 640 secrets.conf daje odczyt/zapis właścicielowi, odczyt grupie i brak dostępu pozostałym.",
        difficulty: "beginner",
        tags: ["operating-systems", "filesystem", "security"],
        relatedIds: [
          "operating-systems-file-system",
          "operating-systems-linux-permissions",
          "authorization",
          "permissions",
        ],
      },
      {
        id: "operating-systems-journaling",
        name: "Journaling",
        desc: "System plików z kronikowaniem (journaling) rejestruje planowane zmiany metadanych lub danych, aby móc odzyskać spójność strukturalną po awarii. Kronikowanie nie jest backupem i nie musi zapobiegać utracie niedawno zapisanych danych aplikacji.",
        example:
          "Po zaniku zasilania ponowne odtworzenie kroniki systemu plików przywraca metadane katalogów i alokacji do spójnego stanu.",
        difficulty: "advanced",
        tags: ["operating-systems", "filesystem", "recovery"],
        relatedIds: [
          "operating-systems-file-system",
          "operating-systems-ntfs",
          "databases-backup-recovery",
        ],
      },
      {
        id: "operating-systems-hard-link",
        name: "Hard Link",
        desc: "Dowiązanie twarde (hard link) to kolejna nazwa katalogowa dla tego samego obiektu pliku, zwykle w obrębie tego samego systemu plików. Usunięcie jednej nazwy nie usuwa zawartości, dopóki istnieje inne dowiązanie; katalogi są zazwyczaj ograniczane, aby uniknąć cykli.",
        example:
          "Utwórz drugą nazwę pliku poleceniem ln report.txt archive/report-copy.txt; obie nazwy wskazują ten sam inode.",
        difficulty: "intermediate",
        tags: ["operating-systems", "filesystem", "links"],
        relatedIds: [
          "operating-systems-inode",
          "operating-systems-symbolic-link",
        ],
      },
      {
        id: "operating-systems-symbolic-link",
        name: "Symbolic Link",
        desc: "Dowiązanie symboliczne (symlink) to osobny obiekt systemu plików zawierający ścieżkę do innego celu. W przeciwieństwie do hard linka może przekraczać granice systemów plików i wskazywać na katalogi, ale staje się wiszące, jeśli docelowa ścieżka zniknie.",
        example:
          "ln -s /opt/app/current /srv/www wiąże katalog główny serwera WWW z aktywnym wydaniem aplikacji.",
        difficulty: "beginner",
        tags: ["operating-systems", "filesystem", "links"],
        relatedIds: ["operating-systems-hard-link", "operating-systems-inode"],
      },
    ],
  },
  {
    category: "Linux",
    items: [
      {
        id: "operating-systems-linux-architecture",
        name: "Linux Architecture",
        desc: "Systemy Linux łączą jądro Linuksa z narzędziami przestrzeni użytkownika, bibliotekami, usługami oraz wyborem pakietów i konfiguracji danej dystrybucji. Dystrybucja to nie samo jądro, a różne dystrybucje mogą dostarczać inne wersje i ustawienia domyślne.",
        example:
          "Ubuntu i Fedora używają jądra Linuksa, ale różnią się narzędziami pakietowymi, polityką wydań i konfiguracją domyślną.",
        difficulty: "beginner",
        tags: ["operating-systems", "linux", "architecture"],
        relatedIds: [
          "operating-systems-kernel",
          "operating-systems-shell",
          "operating-systems-package-managers",
        ],
      },
      {
        id: "operating-systems-shell",
        name: "Shell",
        desc: "Powłoka (shell) interpretuje polecenia oraz łączy programy, zmienne i przekierowania; to interfejs przestrzeni użytkownika, a nie jądro. Różne powłoki mają inną składnię i funkcje, nawet gdy wywołują te same narzędzia.",
        example:
          "Powłoka rozwija zmienną i uruchamia grep jako proces potomny, aby przeszukać plik logów.",
        difficulty: "beginner",
        tags: ["operating-systems", "linux", "command-line"],
        relatedIds: [
          "operating-systems-bash",
          "operating-systems-pipes",
          "operating-systems-redirection",
        ],
      },
      {
        id: "operating-systems-bash",
        name: "Bash",
        desc: "Bash to powłoka poleceń i język skryptowy powszechnie używany w Linuksie. Skrypty powłoki wymagają poprawnego cytowania i jawnej obsługi błędów, ponieważ podział na słowa, rozwijanie globów i status potoku mogą w przeciwnym razie dać zaskakujące wyniki.",
        example:
          "while IFS= read -r line; do printf '%s\\n' \"$line\"; done < input.txt czyta linie bez dzielenia ich po spacjach.",
        difficulty: "beginner",
        tags: ["operating-systems", "linux", "scripting"],
        relatedIds: [
          "operating-systems-shell",
          "operating-systems-pipes",
          "operating-systems-environment-variables",
        ],
      },
      {
        id: "operating-systems-linux-processes",
        name: "Processes (Linux)",
        desc: "Linux udostępnia informacje o procesach przez interfejsy takie jak /proc oraz narzędzia typu ps, top i pgrep. Identyfikator procesu (PID) wskazuje działający proces tylko przez czas jego życia i może zostać później ponownie użyty.",
        example:
          "ps -eo pid,comm,%cpu --sort=-%cpu wypisuje procesy posortowane według bieżącego użycia CPU.",
        difficulty: "beginner",
        tags: ["operating-systems", "linux", "processes"],
        relatedIds: [
          "operating-systems-process",
          "operating-systems-signals",
          "operating-systems-services",
        ],
      },
      {
        id: "operating-systems-signals",
        name: "Signals",
        desc: "Sygnały to asynchroniczne powiadomienia dostarczane procesom dla zdarzeń takich jak zakończenie lub przerwanie przez użytkownika. Wiele sygnałów można obsłużyć lub zignorować; SIGKILL i SIGSTOP nie, dlatego łagodne zamykanie powinno zwykle zaczynać się od SIGTERM.",
        example:
          "kill -TERM 1234 prosi proces 1234 o zamknięcie się i posprzątanie przed wyjściem.",
        difficulty: "intermediate",
        tags: ["operating-systems", "linux", "processes"],
        relatedIds: [
          "operating-systems-linux-processes",
          "operating-systems-services",
        ],
      },
      {
        id: "operating-systems-linux-permissions",
        name: "Permissions (Linux)",
        desc: "Linux łączy bity właściciela/grupy/trybu z własnością, ACL, capabilities oraz polityką montowania, aby kontrolować dostęp. Uruchomienie jako root omija wiele kontroli uznaniowych, więc usługi powinny używać wąsko ograniczonych kont i uprawnień.",
        example:
          "chown app:app /srv/app/data && chmod 750 /srv/app/data daje dostęp kontu usługi i jego grupie.",
        difficulty: "beginner",
        tags: ["operating-systems", "linux", "security"],
        relatedIds: [
          "operating-systems-permissions",
          "operating-systems-services",
          "security-least-privilege",
        ],
      },
      {
        id: "operating-systems-services",
        name: "Services",
        desc: "Usługa to długotrwały program działający w tle, zarządzany przez system operacyjny lub menedżer usług. Różni się od jednorazowego polecenia cyklem życia, nadzorem, logami i polityką restartu.",
        example:
          "Usługa serwera WWW startuje przy rozruchu, działa na dedykowanym użytkowniku i restartuje się po nieoczekiwanym wyjściu.",
        difficulty: "beginner",
        tags: ["operating-systems", "linux", "services"],
        relatedIds: [
          "operating-systems-systemd",
          "operating-systems-linux-processes",
          "devops-deployment",
        ],
      },
      {
        id: "operating-systems-systemd",
        name: "systemd",
        desc: "systemd to menedżer systemu i usług w Linuksie, który uruchamia jednostki (units) oraz śledzi zależności, gniazda, timery i usługi. Kolejność jednostek i ich gotowość to różne kwestie; After= porządkuje start, ale nie musi dowodzić, że inna usługa jest już gotowa.",
        example:
          "systemctl enable --now api.service włącza jednostkę przy rozruchu i uruchamia ją od razu.",
        difficulty: "intermediate",
        tags: ["operating-systems", "linux", "services"],
        relatedIds: [
          "operating-systems-services",
          "operating-systems-environment-variables",
        ],
      },
      {
        id: "operating-systems-package-managers",
        name: "Package Managers",
        desc: "Menedżer pakietów instaluje, aktualizuje i usuwa oprogramowanie, śledząc wersje oraz zależności. Pakiety systemowe różnią się od zależności na poziomie języka i kontenerów; mieszanie repozytoriów lub omijanie metadanych pakietów utrudnia aktualizacje bezpieczeństwa.",
        example:
          "apt install nginx instaluje pakiet dystrybucji i rejestruje go pod kątem przyszłych aktualizacji.",
        difficulty: "beginner",
        tags: ["operating-systems", "linux", "packages"],
        relatedIds: [
          "operating-systems-linux-architecture",
          "devops-docker-image",
          "devops-artifact-repository",
        ],
      },
      {
        id: "operating-systems-environment-variables",
        name: "Environment Variables",
        desc: "Zmienne środowiskowe to pary klucz–wartość w postaci tekstowej, dziedziczone przez procesy potomne przy starcie. Wygodnie konfigurują programy, ale mogą wyciekać przez logi, inspekcję procesów lub raporty awarii, więc sekrety wymagają świadomego obchodzenia się z nimi.",
        example:
          "DATABASE_URL jest wstrzykiwane do procesu usługi podczas wdrożenia, zamiast być zaszyte na sztywno w kodzie źródłowym.",
        difficulty: "beginner",
        tags: ["operating-systems", "linux", "configuration"],
        relatedIds: [
          "operating-systems-bash",
          "operating-systems-systemd",
          "devops-configuration-management",
        ],
      },
      {
        id: "operating-systems-pipes",
        name: "Pipes",
        desc: "Potok (pipe) to strumień bajtów IPC łączący piszącego z czytającym, zwykle między poleceniami powłoki. Potoki zapewniają strumieniowe łączenie, ale nie zachowują granic komunikatów, a obsługa błędów po stronie odbiorcy ma znaczenie.",
        example:
          "journalctl -u api | grep -i timeout strumieniuje logi usługi do filtra tekstowego.",
        difficulty: "beginner",
        tags: ["operating-systems", "linux", "ipc"],
        relatedIds: [
          "operating-systems-ipc",
          "operating-systems-redirection",
          "operating-systems-file-descriptor",
        ],
      },
      {
        id: "operating-systems-redirection",
        name: "Redirection",
        desc: "Przekierowanie w powłoce łączy standardowe strumienie wejścia, wyjścia i błędów z plikami lub innymi deskryptorami. Kolejność ma znaczenie: przekierowanie wyjścia przed połączeniem stderr różni się od połączenia obu przed przekierowaniem.",
        example:
          "command >run.log 2>&1 zapisuje stdout i stderr do jednego logu; użyj >>, aby dopisywać zamiast nadpisywać.",
        difficulty: "beginner",
        tags: ["operating-systems", "linux", "shell"],
        relatedIds: [
          "operating-systems-pipes",
          "operating-systems-file-descriptor",
          "operating-systems-bash",
        ],
      },
    ],
  },
  {
    category: "Windows Internals",
    items: [
      {
        id: "operating-systems-windows-kernel",
        name: "Windows Kernel",
        desc: "Jądro i warstwa wykonawcza (executive) Windowsa zapewniają harmonogramowanie, zarządzanie pamięcią, I/O, bezpieczeństwo oraz infrastrukturę usług systemowych. Aplikacje użytkownika komunikują się przez udokumentowane API i wywołania systemowe, zamiast bezpośrednio sterować wnętrzem jądra.",
        example:
          "Proces Windowsa wywołuje API plików; menedżer I/O przekazuje pracę przez stos sterowników systemu plików i pamięci masowej.",
        difficulty: "advanced",
        tags: ["operating-systems", "windows", "kernel"],
        relatedIds: [
          "operating-systems-kernel",
          "operating-systems-windows-processes",
          "operating-systems-handles",
        ],
      },
      {
        id: "operating-systems-windows-services",
        name: "Windows Services",
        desc: "Usługi Windowsa to procesy działające w tle, zarządzane przez Service Control Manager, z konfigurowanym typem uruchomienia, kontem i akcjami odtwarzania. Usługa może hostować wiele komponentów, więc jej proces nie zawsze odpowiada 1:1 jednej usłudze.",
        example:
          "sc query raportuje stan usługi; wdrożenie może ją zrestartować dopiero po sprawdzeniu endpointu zdrowia.",
        difficulty: "intermediate",
        tags: ["operating-systems", "windows", "services"],
        relatedIds: [
          "operating-systems-services",
          "operating-systems-windows-processes",
          "devops-deployment",
        ],
      },
      {
        id: "operating-systems-registry",
        name: "Registry",
        desc: "Rejestr Windows to hierarchiczna baza konfiguracji podzielona na ule (hives) i klucze. Nie jest uniwersalnym zamiennikiem plików; zmiany wymagają właściwych uprawnień, oczekiwanych typów danych oraz kontroli przez backup lub polityki.",
        example:
          "Instalator zapisuje ustawienie aplikacji pod kluczem producenta, zamiast zmieniać niepowiązane ustawienia domyślne całego systemu.",
        difficulty: "intermediate",
        tags: ["operating-systems", "windows", "configuration"],
        relatedIds: [
          "operating-systems-windows-services",
          "operating-systems-windows-security-model",
        ],
      },
      {
        id: "operating-systems-ntfs",
        name: "NTFS",
        desc: "NTFS to system plików Windows obsługujący metadane, kronikowanie (journaling), listy kontroli dostępu (ACL) oraz funkcje takie jak alternatywne strumienie danych. Te możliwości zależą od konfiguracji i nie zastępują backupów ani kontroli integralności po stronie aplikacji.",
        example:
          "Wolumen NTFS nakłada ACL na katalog tak, aby tylko konto usługi mogło czytać przesłane pliki.",
        difficulty: "intermediate",
        tags: ["operating-systems", "windows", "filesystem"],
        relatedIds: [
          "operating-systems-file-system",
          "operating-systems-journaling",
          "operating-systems-permissions",
        ],
      },
      {
        id: "operating-systems-windows-processes",
        name: "Windows Processes",
        desc: "Proces Windowsa zapewnia przestrzeń adresową i zasoby dla jednego lub wielu wątków. Narzędzia takie jak Menedżer zadań i Get-Process pokazują stan w czasie działania, podczas gdy PID jest tymczasowy i może zostać ponownie użyty po zakończeniu.",
        example:
          "Get-Process -Name notepad wypisuje pasujące instancje procesu oraz ich bieżące zużycie zasobów.",
        difficulty: "beginner",
        tags: ["operating-systems", "windows", "processes"],
        relatedIds: [
          "operating-systems-process",
          "operating-systems-thread",
          "operating-systems-handles",
        ],
      },
      {
        id: "operating-systems-handles",
        name: "Handles",
        desc: "Uchwyt (handle) w Windowsie to odniesienie o zasięgu procesu do obiektu zarządzanego przez jądro, np. pliku, procesu, zdarzenia lub klucza rejestru. Uchwyty trzeba poprawnie zamykać; uchwyt to nie to samo co surowy wskaźnik ani PID.",
        example:
          "Usługa otwiera uchwyt pliku, czyta plik, a następnie zamyka uchwyt, aby zwolnić referencję obiektu jądra.",
        difficulty: "intermediate",
        tags: ["operating-systems", "windows", "resources"],
        relatedIds: [
          "operating-systems-windows-processes",
          "operating-systems-file-descriptor",
          "operating-systems-windows-kernel",
        ],
      },
      {
        id: "operating-systems-windows-security-model",
        name: "Windows Security Model",
        desc: "Bezpieczeństwo Windowsa używa tożsamości, tokenów dostępu, przywilejów i deskryptorów zabezpieczeń do decydowania o dostępie do obiektów. Członkostwo w grupie administratorów nie oznacza, że każdy proces zawsze działa z podwyższonymi uprawnieniami; UAC i zasada najmniejszych uprawnień ograniczają rutynowe wykonanie.",
        example:
          "Usługa działa na dedykowanym koncie wirtualnym, którego token daje dostęp wyłącznie do wymaganego katalogu.",
        difficulty: "advanced",
        tags: ["operating-systems", "windows", "security", "permissions"],
        relatedIds: [
          "operating-systems-registry",
          "operating-systems-windows-services",
          "authorization",
          "security-least-privilege",
        ],
      },
      {
        id: "operating-systems-powershell",
        name: "PowerShell",
        desc: "PowerShell to wieloplatformowa powłoka i język skryptowy przekazujący w potokach ustrukturyzowane obiekty .NET, a nie tylko tekst. Cytowanie, polityka wykonywania oraz zachowanie obsługi błędów wpływają na to, jak skrypty radzą sobie z awariami.",
        example:
          "Get-Service | Where-Object Status -eq 'Running' filtruje obiekty usług bez parsowania sformatowanego tekstu konsoli.",
        difficulty: "beginner",
        tags: ["operating-systems", "windows", "scripting"],
        relatedIds: [
          "operating-systems-shell",
          "operating-systems-windows-services",
          "operating-systems-environment-variables",
        ],
      },
    ],
  },
];
