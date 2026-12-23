export const DESIGN_PATTERNS_DATA = [
  {
    category: "1. SOLID",
    items: [
      {
        id: "solid-overview",
        name: "SOLID",
        desc: "Zbiór 5 podstawowych zasad projektowania obiektowego (Robert C. Martin), które pomagają tworzyć kod łatwy w utrzymaniu, rozbudowie i testowaniu. Dotyczą przede wszystkim przydziału odpowiedzialności oraz zarządzania zależnościami między modułami.",
        example:
          "S - Single Responsibility, O - Open/Closed, L - Liskov Substitution, I - Interface Segregation, D - Dependency Inversion.",
      },
      {
        id: "s-single-responsibility-principle",
        name: "S - Single Responsibility Principle",
        desc: "Zasada jednej odpowiedzialności: klasa, struktura lub pakiet powinny mieć jedną i tylko jedną odpowiedzialność (jeden powód do zmiany). W Go szczególnie ważne przy nazywaniu pakietów — unikaj worków bez dna typu 'utils'.",
        example:
          "Zamiast jednej przerośniętej struktury Ticket dla wszystkiego, używasz interfejsu Reservation z osobnymi typami (AirlineTicket, BusTicket, HotelReservation). W Go wzorcem są pakiety net/http i encoding/json.",
      },
      {
        id: "o-open-closed-principle",
        name: "O - Open/Closed Principle",
        desc: "Zasada otwarte-zamknięte: moduły i typy powinny być otwarte na rozbudowę, ale zamknięte na modyfikację istniejącego, działającego kodu.",
        example:
          "Dodajesz nową metodę płatności (np. BLIK) poprzez utworzenie nowej struktury implementującej interfejs Payment, bez edytowania funkcji obsługującej checkout.",
      },
      {
        id: "l-liskov-substitution-principle",
        name: "L - Liskov Substitution Principle",
        desc: "Zasada podstawienia Liskov: obiekty typu podrzędnego (lub implementacje interfejsu) muszą dać się podstawić w miejsce typu bazowego bez psucia poprawności działania programu.",
        example:
          "Jeśli funkcja oczekuje interfejsu Storage i wywołuje Save(), każda jego implementacja (PostgresStorage, MemoryStorage) musi działać zgodnie z kontraktem bez niespodziewanych panik czy zmian semantyki.",
      },
      {
        id: "i-interface-segregation-principle",
        name: "I - Interface Segregation Principle",
        desc: "Zasada segregacji interfejsów: lepiej mieć kilka małych, wyspecjalizowanych interfejsów niż jeden duży. Klient nie powinien być zmuszany do zależności od metod, których nie używa.",
        example:
          "Zamiast jednego wielkiego interfejsu Machine (Print, Scan, Fax), rozbijasz go na mniejsze: Printer, Scanner, Faxer — albo w stylu Go: io.Reader i io.Writer.",
      },
      {
        id: "d-dependency-inversion-principle",
        name: "D - Dependency Inversion Principle",
        desc: "Zasada odwrócenia zależności: moduły wysokiego poziomu nie powinny zależeć od modułów niskiego poziomu. Oba powinny zależeć od abstrakcji (interfejsów).",
        example:
          "Serwis zamówień nie tworzy bezpośrednio połączenia do PostgreSQL, tylko przyjmuje interfejs OrderRepository — dzięki temu w testach łatwo wstrzykniesz mocka.",
      },
    ],
  },
  {
    category: "2. Wzorce projektowe (GoF)",
    items: [
      {
        id: "factory-method",
        name: "Factory Method (Metoda wytwórcza)",
        desc: "Definiuje interfejs do tworzenia obiektu, ale pozwala podklasom/implementacjom zdecydować, jaki konkretny typ powstanie.",
        example:
          "Fabryka zwracająca różne implementacje Notifier (Email, SMS) w zależności od konfiguracji.",
      },
      {
        id: "abstract-factory",
        name: "Abstract Factory (Fabryka abstrakcyjna)",
        desc: "Tworzy całe rodziny powiązanych obiektów bez podawania ich konkretnych klas.",
        example:
          "Zestaw kontrolek UI dla Windows albo Linux (Button, Checkbox z jednej rodziny).",
      },
      {
        id: "builder",
        name: "Builder (Budowniczy) — uzupełnienie GoF",
        desc: "Rozdziela konstruowanie złożonego obiektu od jego reprezentacji, pozwalając budować go krok po kroku.",
        example:
          "Składanie zapytania HTTP lub konfiguracji serwera z opcjonalnymi polami.",
      },
      {
        id: "singleton",
        name: "Singleton",
        desc: "Gwarantuje istnienie tylko jednej instancji danego typu w aplikacji i zapewnia globalny punkt dostępu.",
        example:
          "Współdzielony rejestr konfiguracji lub pula zasobów (w Go zwykle lepiej przez jawne DI / sync.Once).",
      },
      {
        id: "adapter",
        name: "Adapter",
        desc: "Tłumaczy interfejs jednego obiektu na interfejs oczekiwany przez klienta.",
        example:
          "Owinięcie starego klienta płatności tak, aby spełniał nowy interfejs PaymentGateway.",
      },
      {
        id: "bridge",
        name: "Bridge (Most)",
        desc: "Rozdziela abstrakcję od jej implementacji, aby obie mogły rozwijać się niezależnie.",
        example:
          "Pilot (abstrakcja) sterujący telewizorem lub radiem (implementacja).",
      },
      {
        id: "composite",
        name: "Composite (Kompozyt)",
        desc: "Pozwala traktować pojedyncze obiekty i ich złożone drzewa w identyczny sposób.",
        example: "Drzewo katalogów i plików z jedną metodą Size().",
      },
      {
        id: "decorator",
        name: "Decorator (Dekorator)",
        desc: "Dynamicznie dokłada nowe zachowania do obiektu bez modyfikowania jego kodu.",
        example:
          "Middleware HTTP dodający logowanie, retry albo kompresję wokół handlera.",
      },
      {
        id: "facade",
        name: "Facade (Fasada)",
        desc: "Udostępnia uproszczony interfejs do złożonego podsystemu.",
        example:
          "Jedna funkcja Checkout() spinająca magazyn, płatność, fakturę i wysyłkę.",
      },
      {
        id: "flyweight",
        name: "Flyweight (Pyłek) — uzupełnienie GoF",
        desc: "Minimalizuje zużycie pamięci przez współdzielenie niezmiennego stanu między wieloma obiektami.",
        example:
          "Wspólne tekstury/sprite'y lub glify znaków w edytorze i grze 2D.",
      },
      {
        id: "proxy",
        name: "Proxy (Pełnomocnik)",
        desc: "Podstawia obiekt pośredniczący, który kontroluje dostęp do właściwego obiektu.",
        example:
          "Lazy loading, cache wyników albo kontrola uprawnień przed wywołaniem usługi.",
      },
      {
        id: "chain-of-responsibility",
        name: "Chain of Responsibility (Łańcuch zobowiązań)",
        desc: "Przekazuje żądanie wzdłuż łańcucha handlerów, aż któryś je obsłuży lub przerwie.",
        example: "Łańcuch filtrów auth -> rate-limit -> walidacja -> handler.",
      },
      {
        id: "command",
        name: "Command (Polecenie) — uzupełnienie GoF",
        desc: "Pakuje żądanie/operację w obiekt, umożliwiając kolejkowanie, logowanie i cofanie (undo).",
        example: "Kolejka zadań w tle albo historia operacji w edytorze.",
      },
      {
        id: "iterator",
        name: "Iterator — uzupełnienie GoF",
        desc: "Zapewnia sekwencyjny dostęp do elementów kolekcji bez ujawniania jej wewnętrznej struktury.",
        example:
          "Przechodzenie po grafie lub stronicowanych rekordach przez wspólny interfejs.",
      },
      {
        id: "mediator",
        name: "Mediator",
        desc: "Centralizuje komunikację między wieloma obiektami, żeby nie znały się nawzajem bezpośrednio.",
        example: "Kontroler formularza lub broker zdarzeń spinający moduły UI.",
      },
      {
        id: "memento",
        name: "Memento (Pamiątka)",
        desc: "Zapisuje migawkę stanu obiektu, aby móc przywrócić go później bez łamania enkapsulacji.",
        example:
          "Cofnięcie zmian (rollback) po nieudanej mutacji albo checkpoint stanu.",
      },
      {
        id: "observer",
        name: "Observer (Obserwator)",
        desc: "Powiadamia subskrybentów o zmianie stanu obiektu źródłowego.",
        example: "Pub/Sub albo nasłuchiwanie zmian stanu w aplikacji.",
      },
      {
        id: "state",
        name: "State (Stan)",
        desc: "Zmienia zachowanie obiektu wraz ze zmianą jego stanu wewnętrznego.",
        example:
          "Zamówienie: Draft -> Paid -> Shipped -> Cancelled z różnymi dozwolonymi akcjami.",
      },
      {
        id: "strategy",
        name: "Strategy (Strategia)",
        desc: "Definiuje rodzinę wymiennych algorytmów i pozwala podmieniać je w trakcie działania.",
        example: "Różne algorytmy sortowania, kompresji lub wyceny wysyłki.",
      },
      {
        id: "template-method",
        name: "Template Method (Metoda szablonowa) — uzupełnienie GoF",
        desc: "Ustala szkielet algorytmu w jednym miejscu, a wybrane kroki zostawia do nadpisania.",
        example:
          "Stały pipeline importu pliku (odczyt -> walidacja -> zapis -> raport) z różnymi parserami.",
      },
      {
        id: "visitor",
        name: "Visitor (Odwiedzający)",
        desc: "Pozwala dodać nową operację do struktury obiektów bez modyfikowania ich klas.",
        example:
          "Eksport drzewa AST lub dokumentu do JSON/XML/HTML osobnym wizytatorem.",
      },
    ],
  },
];
