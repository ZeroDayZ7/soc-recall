export const DESIGN_PATTERNS_DATA = [
  {
    category: "1. SOLID - zasady projektowania obiektowego",
    items: [
      {
        id: "solid-overview",
        name: "SOLID",
        desc: "Zbiór pięciu zasad projektowania obiektowego sformułowanych i spopularyzowanych przez Roberta C. Martina. Pomagają budować systemy o czytelnych odpowiedzialnościach, ograniczonych zależnościach i przewidywalnym zachowaniu.",
        example:
          "S - Single Responsibility, O - Open/Closed, L - Liskov Substitution, I - Interface Segregation, D - Dependency Inversion.",
      },
      {
        id: "s-single-responsibility-principle",
        name: "S - Single Responsibility Principle",
        desc: "Zasada jednej odpowiedzialności. Moduł powinien mieć jeden główny powód do zmiany. Odpowiedzialność oznacza tutaj obszar funkcjonalny lub grupę interesariuszy, a nie koniecznie jedną metodę.",
        example:
          "Rozdzielenie generowania faktury, wysyłania wiadomości e-mail i zapisywania zamówienia na osobne komponenty.",
      },
      {
        id: "o-open-closed-principle",
        name: "O - Open/Closed Principle",
        desc: "Zasada otwarte-zamknięte. Komponent powinien umożliwiać rozszerzanie zachowania bez konieczności ciągłego modyfikowania stabilnego kodu. Można to osiągać przez kompozycję, interfejsy i polimorfizm.",
        example:
          "Dodanie nowej implementacji PaymentProvider bez przepisywania całego procesu realizacji zamówienia.",
      },
      {
        id: "l-liskov-substitution-principle",
        name: "L - Liskov Substitution Principle",
        desc: "Zasada podstawienia Liskov. Implementacje typu bazowego muszą zachowywać jego kontrakt. Podstawienie jednej implementacji inną nie powinno naruszać poprawności działania programu.",
        example:
          "Każda implementacja Storage musi prawidłowo realizować kontrakt odczytu i zapisu, również w przypadku błędów.",
      },
      {
        id: "i-interface-segregation-principle",
        name: "I - Interface Segregation Principle",
        desc: "Zasada segregacji interfejsów. Klienci nie powinni zależeć od metod, których nie potrzebują. Lepiej tworzyć małe, wyspecjalizowane interfejsy niż jeden rozbudowany kontrakt.",
        example: "Rozdzielenie interfejsu Machine na Printer, Scanner i Faxer.",
      },
      {
        id: "d-dependency-inversion-principle",
        name: "D - Dependency Inversion Principle",
        desc: "Zasada odwrócenia zależności. Moduły wysokiego poziomu i niskiego poziomu powinny zależeć od abstrakcji, a szczegóły implementacyjne nie powinny determinować architektury domeny.",
        example:
          "OrderService korzysta z interfejsu OrderRepository, a nie bezpośrednio z konkretnego klienta PostgreSQL.",
      },
    ],
  },
  {
    category: "2. Zasady projektowania oprogramowania",
    items: [
      {
        id: "dry",
        name: "DRY - Don't Repeat Yourself",
        desc: "Zasada unikania powielania wiedzy w systemie. Każda istotna reguła biznesowa powinna mieć jedno autorytatywne źródło. Nie oznacza to mechanicznego eliminowania każdego podobnego fragmentu kodu.",
        example:
          "Wspólna funkcja walidująca adres e-mail zamiast kopiowania i utrzymywania tej samej logiki w wielu formularzach.",
      },
      {
        id: "kiss",
        name: "KISS - Keep It Simple",
        desc: "Zasada prostoty. Rozwiązanie powinno być tak proste, jak to możliwe, ale nadal poprawnie realizować wymagania. Nie należy dodawać abstrakcji i mechanizmów bez rzeczywistej potrzeby.",
        example:
          "Zastosowanie prostej funkcji zamiast budowania rozbudowanego systemu pluginów dla jednej operacji.",
      },
      {
        id: "yagni",
        name: "YAGNI - You Aren't Gonna Need It",
        desc: "Zasada unikania implementowania funkcjonalności, która nie jest obecnie potrzebna. Przyszłe wymagania powinny być uwzględniane w rozsądnej architekturze, ale nie powinny prowadzić do spekulacyjnego programowania.",
        example:
          "Nie budujesz systemu obsługi dziesięciu dostawców płatności, kiedy aplikacja obsługuje obecnie tylko jednego.",
      },
      {
        id: "separation-of-concerns",
        name: "Separation of Concerns",
        desc: "Rozdzielenie zagadnień. Poszczególne części systemu powinny odpowiadać za odrębne obszary funkcjonalne. Dzięki temu zmiany w jednej dziedzinie nie powodują niepotrzebnych zmian w innych.",
        example:
          "Oddzielenie warstwy prezentacji, logiki biznesowej i dostępu do danych.",
      },
      {
        id: "composition-over-inheritance",
        name: "Composition over Inheritance",
        desc: "Preferowanie kompozycji nad dziedziczeniem. Zachowanie obiektu można budować przez łączenie mniejszych komponentów zamiast tworzenia głębokich hierarchii klas.",
        example:
          "Obiekt NotificationService otrzymuje komponenty EmailSender i TemplateRenderer zamiast dziedziczyć po rozbudowanej klasie bazowej.",
      },
      {
        id: "law-of-demeter",
        name: "Law of Demeter",
        desc: "Prawo Demeter ogranicza wiedzę obiektu o wewnętrznej strukturze innych obiektów. Komponent powinien komunikować się przede wszystkim z bezpośrednimi współpracownikami.",
        example:
          "Zamiast order.GetCustomer().GetAddress().GetCity() udostępniasz odpowiednią operację na obiekcie Order lub Customer.",
      },
      {
        id: "tell-dont-ask",
        name: "Tell, Don't Ask",
        desc: "Zasada sugerująca przekazywanie obiektom poleceń wykonania operacji zamiast pobierania ich stanu i podejmowania decyzji poza nimi.",
        example:
          "order.Pay() zamiast pobrania statusu zamówienia, sprawdzania go w wielu miejscach i samodzielnej zmiany pól.",
      },
      {
        id: "fail-fast",
        name: "Fail Fast",
        desc: "System powinien możliwie wcześnie wykrywać nieprawidłowe dane, naruszenia kontraktów i błędne stany, zamiast pozwalać im propagować się przez kolejne warstwy.",
        example:
          "Walidacja konfiguracji przy uruchomieniu aplikacji zamiast odkrywania braku wymaganego klucza API podczas obsługi pierwszego żądania.",
      },
      {
        id: "least-knowledge",
        name: "Principle of Least Knowledge",
        desc: "Zasada minimalnej wiedzy. Komponenty powinny znać tylko informacje i zależności niezbędne do realizacji swojej odpowiedzialności.",
        example:
          "Moduł raportowania otrzymuje gotowe dane raportu zamiast uzyskiwać bezpośredni dostęp do wszystkich repozytoriów aplikacji.",
      },
      {
        id: "principle-of-least-astonishment",
        name: "Principle of Least Astonishment",
        desc: "Zasada najmniejszego zaskoczenia. Interfejsy, nazwy metod i zachowanie systemu powinny być zgodne z uzasadnionymi oczekiwaniami użytkowników i programistów.",
        example:
          "Metoda GetUser() pobiera użytkownika, a nie modyfikuje jego danych lub nie usuwa rekordu.",
      },
      {
        id: "encapsulation",
        name: "Encapsulation",
        desc: "Enkapsulacja polega na ukrywaniu wewnętrznego stanu i szczegółów implementacyjnych oraz udostępnianiu kontrolowanego interfejsu do wykonywania operacji.",
        example:
          "Saldo konta bankowego jest modyfikowane przez Deposit() i Withdraw(), a nie przez bezpośrednią zmianę publicznego pola.",
      },
      {
        id: "information-hiding",
        name: "Information Hiding",
        desc: "Ukrywanie informacji polega na izolowaniu decyzji projektowych, które mogą się zmieniać, za stabilnymi granicami modułów.",
        example:
          "Moduł płatności ukrywa szczegóły integracji z operatorem i udostępnia jedynie operacje wymagane przez resztę systemu.",
      },
      {
        id: "explicit-over-implicit",
        name: "Explicit over Implicit",
        desc: "Preferowanie jawnego zachowania, zależności i konfiguracji nad ukrytymi efektami ubocznymi i nieoczywistymi mechanizmami.",
        example:
          "Jawne przekazanie zależności do konstruktora zamiast pobierania ich z globalnego rejestru.",
      },
    ],
  },
  {
    category: "3. GRASP - zasady przypisywania odpowiedzialności",
    items: [
      {
        id: "grasp-overview",
        name: "GRASP",
        desc: "General Responsibility Assignment Software Patterns to zestaw dziewięciu zasad pomagających przypisywać odpowiedzialności klasom i obiektom w projektowaniu obiektowym. Ich celem jest uzyskanie spójnego podziału obowiązków i ograniczenie niepotrzebnych zależności.",
        example:
          "Wykorzystanie Information Expert, Controller i Low Coupling podczas projektowania systemu rezerwacji.",
      },
      {
        id: "grasp-information-expert",
        name: "Information Expert",
        desc: "Odpowiedzialność za operację powinna trafić do obiektu, który posiada informacje potrzebne do jej wykonania.",
        example:
          "Obiekt Order oblicza wartość zamówienia, ponieważ posiada informacje o pozycjach, ilościach i cenach.",
      },
      {
        id: "grasp-creator",
        name: "Creator",
        desc: "Obiekt powinien tworzyć inne obiekty, jeżeli zawiera je, agreguje, wykorzystuje lub posiada dane potrzebne do ich inicjalizacji.",
        example:
          "Order tworzy OrderItem, ponieważ zarządza kolekcją pozycji zamówienia.",
      },
      {
        id: "grasp-controller",
        name: "Controller",
        desc: "Odpowiedzialność za przyjmowanie i koordynowanie żądań systemowych powinna należeć do odpowiedniego kontrolera, a nie bezpośrednio do interfejsu użytkownika.",
        example:
          "OrderController odbiera żądanie utworzenia zamówienia i przekazuje je do warstwy aplikacyjnej.",
      },
      {
        id: "grasp-low-coupling",
        name: "Low Coupling",
        desc: "Niskie sprzężenie oznacza ograniczanie liczby i siły zależności między komponentami. Zmiana jednego modułu nie powinna wymuszać niepotrzebnych zmian w wielu innych.",
        example:
          "Serwis korzysta z interfejsu repozytorium zamiast bezpośrednio zależeć od implementacji konkretnej bazy danych.",
      },
      {
        id: "grasp-high-cohesion",
        name: "High Cohesion",
        desc: "Wysoka spójność oznacza, że element systemu realizuje niewielki, logicznie powiązany zestaw obowiązków.",
        example:
          "PaymentService odpowiada za procesy płatnicze, a nie za wysyłanie newsletterów i generowanie raportów magazynowych.",
      },
      {
        id: "grasp-polymorphism",
        name: "Polymorphism",
        desc: "Polimorfizm pozwala przypisywać różne implementacje tego samego zachowania do typów realizujących wspólny kontrakt.",
        example:
          "Różne implementacje PaymentMethod realizują operację Pay() zgodnie z własnym mechanizmem płatności.",
      },
      {
        id: "grasp-pure-fabrication",
        name: "Pure Fabrication",
        desc: "Sztuczna konstrukcja to klasa lub komponent wprowadzony w celu poprawy spójności i ograniczenia sprzężenia, mimo że nie odpowiada bezpośrednio pojęciu z domeny biznesowej.",
        example:
          "OrderRepository oddziela logikę dostępu do bazy od modelu domenowego Order.",
      },
      {
        id: "grasp-indirection",
        name: "Indirection",
        desc: "Pośrednictwo wprowadza dodatkowy komponent między elementami systemu, aby ograniczyć ich bezpośrednią zależność i umożliwić niezależne zmiany.",
        example:
          "MessageBroker pośredniczy w komunikacji pomiędzy usługą zamówień i usługą powiadomień.",
      },
      {
        id: "grasp-protected-variations",
        name: "Protected Variations",
        desc: "Zasada chronienia przed zmianami. Punkty systemu podatne na zmiany powinny być izolowane za stabilnymi interfejsami i kontraktami.",
        example:
          "Interfejs Storage pozwala wymieniać lokalny system plików na magazyn chmurowy bez zmiany logiki biznesowej.",
      },
    ],
  },

  {
    category: "4. GoF - wzorce kreacyjne (Creational Patterns)",
    items: [
      {
        id: "gof-creational-overview",
        name: "Wzorce kreacyjne",
        desc: "Grupa pięciu klasycznych wzorców GoF odpowiedzialnych za proces tworzenia obiektów. Oddzielają sposób konstruowania instancji od kodu, który z nich korzysta, ograniczając zależność od konkretnych typów.",
        example:
          "Factory Method, Abstract Factory, Builder, Prototype i Singleton.",
      },
      {
        id: "factory-method",
        name: "Factory Method (Metoda wytwórcza)",
        desc: "Definiuje kontrakt tworzenia obiektów, pozostawiając implementacjom lub klasom potomnym decyzję o tym, jaki konkretny produkt zostanie utworzony.",
        example:
          "NotificationFactory tworzy EmailNotification lub SMSNotification zależnie od wybranej implementacji.",
      },
      {
        id: "abstract-factory",
        name: "Abstract Factory (Fabryka abstrakcyjna)",
        desc: "Udostępnia interfejs do tworzenia rodzin powiązanych obiektów bez uzależniania klienta od ich konkretnych klas.",
        example:
          "WindowsUIFactory tworzy zestaw kontrolek Windows, a LinuxUIFactory zestaw kontrolek Linux.",
      },
      {
        id: "builder",
        name: "Builder (Budowniczy)",
        desc: "Oddziela konstruowanie złożonego obiektu od jego reprezentacji. Pozwala budować obiekt etapami, kontrolować wymagane parametry i obsługiwać różne warianty konfiguracji.",
        example:
          "HttpRequestBuilder pozwala ustawić metodę, adres, nagłówki i body przed utworzeniem gotowego żądania.",
      },
      {
        id: "prototype",
        name: "Prototype (Prototyp)",
        desc: "Tworzy nowe obiekty przez kopiowanie istniejących instancji, zamiast konstruowania ich od podstaw. Przydatny, gdy inicjalizacja obiektu jest kosztowna lub potrzebne są liczne warianty podobnych obiektów.",
        example:
          "Edytor graficzny klonuje istniejący kształt, zachowując jego ustawienia, ale tworząc niezależną kopię.",
      },
      {
        id: "singleton",
        name: "Singleton",
        desc: "Zapewnia istnienie jednej instancji danego typu w określonym zakresie i udostępnia kontrolowany sposób dostępu do niej. Wprowadza globalny stan i może utrudniać testowanie, dlatego powinien być stosowany świadomie.",
        example:
          "Wspólny rejestr konfiguracji aplikacji inicjalizowany jednokrotnie. W Go można wykorzystać sync.Once, choć często lepsze jest jawne Dependency Injection.",
      },
    ],
  },
  {
    category: "5. GoF - wzorce strukturalne (Structural Patterns)",
    items: [
      {
        id: "gof-structural-overview",
        name: "Wzorce strukturalne",
        desc: "Grupa siedmiu klasycznych wzorców GoF opisujących sposób łączenia klas i obiektów w większe struktury. Pomagają budować elastyczne systemy bez nadmiernego uzależniania komponentów od siebie.",
        example:
          "Adapter, Bridge, Composite, Decorator, Facade, Flyweight i Proxy.",
      },
      {
        id: "adapter",
        name: "Adapter (Adapter)",
        desc: "Przekształca interfejs istniejącego obiektu w interfejs oczekiwany przez klienta. Pozwala współpracować komponentom, które nie są ze sobą bezpośrednio kompatybilne.",
        example:
          "LegacyPaymentAdapter opakowuje stary system płatności i udostępnia nowy interfejs PaymentGateway.",
      },
      {
        id: "bridge",
        name: "Bridge (Most)",
        desc: "Oddziela abstrakcję od jej implementacji, umożliwiając niezależny rozwój obu części. Zapobiega rozrastaniu się hierarchii klas przy wielu kombinacjach zachowań.",
        example:
          "RemoteControl współpracuje z różnymi implementacjami Device, takimi jak Television i Radio.",
      },
      {
        id: "composite",
        name: "Composite (Kompozyt)",
        desc: "Pozwala traktować pojedyncze obiekty i grupy obiektów w jednolity sposób. Buduje strukturę drzewiastą, w której elementy mogą zawierać kolejne elementy.",
        example:
          "System plików: File i Directory udostępniają wspólny kontrakt operacji, takich jak wyświetlanie zawartości.",
      },
      {
        id: "decorator",
        name: "Decorator (Dekorator)",
        desc: "Dynamicznie rozszerza zachowanie obiektu przez opakowanie go innym obiektem implementującym ten sam interfejs. Pozwala dodawać funkcjonalności bez modyfikowania oryginalnej klasy.",
        example:
          "HTTP middleware opakowuje handler dodatkowymi funkcjami, takimi jak logowanie, kompresja lub pomiar czasu.",
      },
      {
        id: "facade",
        name: "Facade (Fasada)",
        desc: "Udostępnia uproszczony interfejs do złożonego podsystemu. Ukrywa szczegóły współpracy wielu komponentów i ułatwia korzystanie z całego systemu.",
        example:
          "CheckoutFacade koordynuje magazyn, płatności, fakturowanie i wysyłkę.",
      },
      {
        id: "flyweight",
        name: "Flyweight (Pyłek)",
        desc: "Ogranicza zużycie pamięci przez współdzielenie wspólnego, możliwie niezmiennego stanu pomiędzy wieloma logicznymi obiektami. Rozdziela stan współdzielony od stanu zależnego od konkretnego wystąpienia.",
        example:
          "Gra 2D współdzieli tekstury i definicje drzew, przechowując osobno pozycję i stan każdego drzewa.",
      },
      {
        id: "proxy",
        name: "Proxy (Pełnomocnik)",
        desc: "Udostępnia obiekt pośredniczący o tym samym lub zgodnym interfejsie, który kontroluje dostęp do właściwego obiektu. Może realizować opóźnione ładowanie, cache, kontrolę dostępu lub komunikację zdalną.",
        example:
          "ImageProxy ładuje dużą grafikę dopiero wtedy, gdy jest rzeczywiście potrzebna.",
      },
    ],
  },
  {
    category: "6. GoF - wzorce behawioralne (Behavioral Patterns)",
    items: [
      {
        id: "gof-behavioral-overview",
        name: "Wzorce behawioralne",
        desc: "Grupa jedenastu klasycznych wzorców GoF opisujących komunikację, podział odpowiedzialności i współpracę obiektów. Koncentrują się na sposobie realizacji zachowania systemu.",
        example:
          "Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method i Visitor.",
      },
      {
        id: "chain-of-responsibility",
        name: "Chain of Responsibility (Łańcuch zobowiązań)",
        desc: "Przekazuje żądanie przez łańcuch niezależnych handlerów. Każdy element może obsłużyć żądanie, przekazać je dalej lub zakończyć przetwarzanie.",
        example:
          "Łańcuch middleware HTTP: uwierzytelnianie, rate limiting, walidacja i właściwy handler.",
      },
      {
        id: "command",
        name: "Command (Polecenie)",
        desc: "Hermetyzuje żądanie jako osobny obiekt zawierający informacje potrzebne do wykonania operacji. Umożliwia kolejkowanie, logowanie, opóźnione wykonanie oraz implementację undo i redo.",
        example:
          "Edytor tekstu zapisuje operacje InsertTextCommand i DeleteTextCommand w historii umożliwiającej cofanie zmian.",
      },
      {
        id: "interpreter",
        name: "Interpreter (Interpreter)",
        desc: "Definiuje reprezentację gramatyki danego języka oraz mechanizm interpretowania jego wyrażeń. Przydatny dla małych języków dziedzinowych i prostych reguł, ale może stać się niepraktyczny przy rozbudowanej gramatyce.",
        example:
          "Silnik reguł interpretuje wyrażenia IF balance > 1000 AND status = active.",
      },
      {
        id: "iterator",
        name: "Iterator (Iterator)",
        desc: "Udostępnia sposób sekwencyjnego przechodzenia po elementach kolekcji bez ujawniania jej wewnętrznej reprezentacji.",
        example:
          "Iterator pozwala przechodzić po elementach drzewa, niezależnie od tego, czy dane są przechowywane w tablicy, liście czy strukturze drzewa.",
      },
      {
        id: "mediator",
        name: "Mediator (Mediator)",
        desc: "Centralizuje komunikację między współpracującymi obiektami. Ogranicza bezpośrednie zależności między komponentami, przenosząc koordynację do osobnego obiektu.",
        example:
          "Mediator formularza koordynuje zależności między polami, przyciskami i walidacją.",
      },
      {
        id: "memento",
        name: "Memento (Pamiątka)",
        desc: "Pozwala zapisać i odtworzyć wcześniejszy stan obiektu bez ujawniania jego wewnętrznej reprezentacji. Przydatny przy historii zmian i przywracaniu poprzednich wersji.",
        example:
          "Edytor grafiki zapisuje migawki dokumentu, aby umożliwić undo i przywracanie poprzedniego stanu.",
      },
      {
        id: "observer",
        name: "Observer (Obserwator)",
        desc: "Definiuje zależność jeden-do-wielu pomiędzy obiektem źródłowym a obserwatorami. Zmiana stanu źródła powoduje powiadomienie zainteresowanych subskrybentów.",
        example:
          "Komponent interfejsu aktualizuje widok po otrzymaniu informacji o zmianie danych.",
      },
      {
        id: "state",
        name: "State (Stan)",
        desc: "Pozwala zmieniać zachowanie obiektu zależnie od jego aktualnego stanu, przenosząc logikę poszczególnych stanów do oddzielnych implementacji.",
        example:
          "Proces zamówienia ma stany Draft, Paid, Shipped i Cancelled, z różnymi dozwolonymi operacjami.",
      },
      {
        id: "strategy",
        name: "Strategy (Strategia)",
        desc: "Definiuje rodzinę wymiennych algorytmów udostępniających wspólny kontrakt. Pozwala wybierać implementację zależnie od kontekstu bez rozbudowanych instrukcji warunkowych.",
        example:
          "System dostawy wybiera różne strategie obliczania ceny dla kuriera, paczkomatu i odbioru osobistego.",
      },
      {
        id: "template-method",
        name: "Template Method (Metoda szablonowa)",
        desc: "Definiuje szkielet algorytmu w klasie bazowej, pozostawiając wybrane kroki do implementacji przez klasy potomne. Zachowuje wspólną kolejność operacji.",
        example:
          "Pipeline importu pliku zawsze wykonuje odczyt, walidację, przetwarzanie i zapis, ale parser może się różnić.",
      },
      {
        id: "visitor",
        name: "Visitor (Odwiedzający)",
        desc: "Pozwala definiować nowe operacje na elementach istniejącej struktury obiektów bez umieszczania każdej operacji w klasach tych elementów. Szczególnie przydatny przy stabilnej strukturze typów i częstym dodawaniu nowych operacji.",
        example:
          "Visitor przechodzi po drzewie AST i wykonuje osobne operacje eksportu do JSON, XML lub generowania kodu.",
      },
    ],
  },

  {
    category: "7. Architektura warstwowa i strukturalna",
    items: [
      {
        id: "layered-architecture",
        name: "Layered Architecture (Architektura warstwowa)",
        desc: "Organizuje aplikację w logiczne warstwy o odrębnych odpowiedzialnościach. Typowy podział obejmuje prezentację, logikę aplikacyjną, domenę i dostęp do danych. Zależności między warstwami powinny być jasno określone.",
        example:
          "Frontend komunikuje się z kontrolerem API, kontroler przekazuje zadanie do serwisu, a serwis korzysta z repozytorium.",
      },
      {
        id: "three-tier-architecture",
        name: "Three-Tier Architecture (Architektura trójwarstwowa)",
        desc: "Dzieli system na trzy główne warstwy: prezentacji, logiki aplikacyjnej i danych. Często są one również fizycznie wdrażane jako osobne komponenty lub serwery.",
        example: "Przeglądarka, serwer aplikacyjny i serwer PostgreSQL.",
      },
      {
        id: "client-server",
        name: "Client-Server Architecture",
        desc: "Model architektoniczny, w którym klient inicjuje komunikację z serwerem, a serwer udostępnia zasoby, dane lub usługi. Rozdziela interfejs i część odpowiedzialności klienta od centralnego przetwarzania.",
        example:
          "Aplikacja desktopowa wysyła żądanie HTTP do serwera Go, który uwierzytelnia użytkownika i zwraca dane.",
      },
      {
        id: "monolithic-architecture",
        name: "Monolithic Architecture (Architektura monolityczna)",
        desc: "Aplikacja jest rozwijana i wdrażana jako jedna jednostka. Może zawierać wiele logicznie rozdzielonych modułów, ale zazwyczaj współdzielą one proces i cykl wdrożeniowy.",
        example:
          "Serwer Go obsługujący konta, zamówienia, płatności i powiadomienia jako jedna aplikacja.",
      },
      {
        id: "modular-monolith",
        name: "Modular Monolith (Monolit modułowy)",
        desc: "Łączy pojedynczą jednostkę wdrożeniową z wyraźnie wydzielonymi modułami i kontrolowanymi granicami zależności. Pozwala utrzymać prostotę wdrażania bez rezygnowania z porządku architektonicznego.",
        example:
          "Jedna aplikacja backendowa posiada moduły Accounts, Orders, Payments i Notifications, z których każdy udostępnia ograniczony interfejs.",
      },
      {
        id: "component-based-architecture",
        name: "Component-Based Architecture",
        desc: "Buduje system z niezależnych komponentów posiadających określone interfejsy i odpowiedzialności. Komponenty można rozwijać i testować w kontrolowanej izolacji.",
        example:
          "Aplikacja składa się z komponentów Authentication, Reporting, Billing i Notification.",
      },
      {
        id: "microkernel-architecture",
        name: "Microkernel Architecture (Architektura mikrokernela)",
        desc: "Opiera system na minimalnym rdzeniu zapewniającym podstawowe funkcje oraz rozszerzeniach dostarczających dodatkowe możliwości. Przydatna w aplikacjach wymagających pluginów.",
        example:
          "Edytor posiada rdzeń obsługujący dokumenty i system pluginów dodających formaty plików oraz narzędzia.",
      },
      {
        id: "microservices-architecture",
        name: "Microservices Architecture (Mikrousługi)",
        desc: "Dzieli system na niezależnie wdrażane usługi odpowiadające za określone obszary biznesowe. Usługi komunikują się przez jasno określone kontrakty i mogą posiadać własne modele oraz magazyny danych.",
        example:
          "Oddzielne usługi Accounts, Orders, Payments i Notifications komunikujące się przez HTTP lub komunikaty.",
      },
      {
        id: "service-oriented-architecture",
        name: "SOA - Service-Oriented Architecture",
        desc: "Architektura zorientowana na usługi. Organizuje funkcjonalność systemu jako zestaw usług udostępniających kontrakty i współpracujących w ramach większego ekosystemu. W klasycznych implementacjach często wykorzystuje centralną infrastrukturę integracyjną.",
        example:
          "System przedsiębiorstwa integruje usługi ERP, CRM, magazynowe i finansowe przez wspólne kontrakty.",
      },
    ],
  },
  {
    category: "8. Architektury domenowe i zależności",
    items: [
      {
        id: "clean-architecture",
        name: "Clean Architecture (Czysta architektura)",
        desc: "Podejście architektoniczne promujące niezależność domeny i logiki aplikacyjnej od frameworków, baz danych, interfejsów użytkownika oraz infrastruktury. Zależności w kodzie powinny być skierowane do wewnątrz, w stronę reguł biznesowych.",
        example:
          "Use case CreateOrder korzysta z abstrakcji repozytorium, a adapter PostgreSQL implementuje ją poza warstwą domenową.",
      },
      {
        id: "hexagonal-architecture",
        name: "Hexagonal Architecture (Ports and Adapters)",
        desc: "Oddziela rdzeń aplikacji od świata zewnętrznego za pomocą portów i adapterów. Port definiuje sposób komunikacji, a adapter dostosowuje konkretną technologię do tego kontraktu.",
        example:
          "Aplikacja udostępnia port HTTP dla klientów i port OrderRepository implementowany przez adapter PostgreSQL.",
      },
      {
        id: "onion-architecture",
        name: "Onion Architecture (Architektura cebulowa)",
        desc: "Organizuje system w koncentryczne warstwy, w których domena znajduje się w centrum. Zależności kierowane są do wewnętrznych warstw, a infrastruktura pozostaje na zewnątrz.",
        example:
          "Domain nie zna Entity Framework ani PostgreSQL. Infrastruktura implementuje interfejsy wymagane przez domenę.",
      },
      {
        id: "domain-driven-design",
        name: "DDD - Domain-Driven Design",
        desc: "Podejście do projektowania złożonych systemów skoncentrowane na modelowaniu domeny biznesowej i współpracy z ekspertami dziedzinowymi. Obejmuje strategiczne i taktyczne techniki modelowania.",
        example:
          "System bankowy modeluje pojęcia Account, Transaction, Balance i Transfer zgodnie z rzeczywistymi regułami domeny.",
      },
      {
        id: "bounded-context",
        name: "Bounded Context (Ograniczony kontekst)",
        desc: "Wyznacza granicę, wewnątrz której model domenowy, język i reguły mają jednoznaczne znaczenie. Różne konteksty mogą używać tych samych nazw dla odmiennych pojęć.",
        example:
          "W kontekście sprzedaży Customer oznacza kupującego, a w kontekście fakturowania może oznaczać podmiot rozliczeniowy.",
      },
      {
        id: "domain-model",
        name: "Domain Model (Model domenowy)",
        desc: "Reprezentuje logikę i reguły biznesowe w modelu obiektowym. Encje, obiekty wartości i usługi domenowe współpracują w celu zachowania poprawności reguł domeny.",
        example:
          "Order zawiera metody AddItem(), RemoveItem() i CalculateTotal(), które pilnują reguł zamówienia.",
      },
      {
        id: "event-driven-architecture",
        name: "Event-Driven Architecture (Architektura sterowana zdarzeniami)",
        desc: "Organizuje komunikację i reakcje systemu wokół zdarzeń opisujących fakty, które już zaszły. Producenci zdarzeń nie muszą bezpośrednio znać wszystkich konsumentów.",
        example:
          "OrderPlaced powoduje reakcję usług magazynowych, płatniczych i powiadomień.",
      },
      {
        id: "space-based-architecture",
        name: "Space-Based Architecture",
        desc: "Rozkłada przetwarzanie i stan aplikacji na wiele jednostek działających równolegle, aby ograniczyć wąskie gardła centralnej bazy danych i poprawić skalowalność.",
        example:
          "System o dużym ruchu rozdziela sesje i dane operacyjne pomiędzy wiele współpracujących instancji.",
      },
      {
        id: "serverless-architecture",
        name: "Serverless Architecture",
        desc: "Wykorzystuje zarządzane usługi chmurowe i środowiska uruchamiające funkcje lub zadania na żądanie. Operator platformy zarządza znaczną częścią infrastruktury, ale aplikacja nadal wymaga projektowania skalowania, bezpieczeństwa i kosztów.",
        example:
          "Funkcja uruchamiana po przesłaniu pliku do magazynu obiektowego przetwarza obraz i zapisuje wynik.",
      },
    ],
  },
  {
    category: "9. Wzorce prezentacji i interfejsu użytkownika",
    items: [
      {
        id: "mvc",
        name: "MVC - Model View Controller",
        desc: "Dzieli aplikację na Model reprezentujący dane i logikę, View odpowiedzialny za prezentację oraz Controller obsługujący wejście i koordynujący interakcję. Szczegóły przepływu zależą od konkretnej implementacji frameworka.",
        example:
          "Kontroler odbiera żądanie użytkownika, pobiera dane z modelu i wybiera widok HTML.",
      },
      {
        id: "mvp",
        name: "MVP - Model View Presenter",
        desc: "Oddziela widok od logiki prezentacji przez Presenter, który koordynuje komunikację pomiędzy widokiem i modelem. Widok często udostępnia interfejs, dzięki czemu można go łatwo zastępować podczas testów.",
        example:
          "Presenter pobiera dane użytkownika z serwisu i przekazuje gotowe wartości do widoku formularza.",
      },
      {
        id: "mvvm",
        name: "MVVM - Model View ViewModel",
        desc: "Rozdziela dane aplikacji, widok oraz ViewModel zawierający stan i logikę prezentacji. Często wykorzystuje data binding do synchronizacji widoku ze stanem ViewModel.",
        example:
          "Komponent Vue lub aplikacja desktopowa korzysta z ViewModel przechowującego dane formularza i stan walidacji.",
      },
      {
        id: "flux-architecture",
        name: "Flux Architecture",
        desc: "Architektura zarządzania stanem oparta na jednokierunkowym przepływie danych. Akcje są przetwarzane przez centralny mechanizm, który aktualizuje magazyn stanu, a widoki reagują na zmiany.",
        example:
          "Interakcja użytkownika emituje Action, Dispatcher kieruje ją do Store, a interfejs odczytuje zaktualizowany stan.",
      },
      {
        id: "unidirectional-data-flow",
        name: "Unidirectional Data Flow",
        desc: "Wzorzec przepływu danych, w którym zmiany stanu przechodzą przez jasno określony, jednokierunkowy mechanizm. Ułatwia śledzenie źródeł zmian i diagnozowanie błędów.",
        example:
          "Komponent emituje zdarzenie, store aktualizuje stan, a widok renderuje nowe dane.",
      },
      {
        id: "component-driven-development",
        name: "Component-Driven Development",
        desc: "Podejście do budowania interfejsu przez rozwijanie i testowanie małych, niezależnych komponentów UI. Każdy komponent posiada określone wejścia, wyjścia i odpowiedzialność.",
        example:
          "Przycisk, modal, formularz i panel użytkownika są rozwijane jako niezależne komponenty z własnymi stanami i testami.",
      },
      {
        id: "atomic-design",
        name: "Atomic Design",
        desc: "Metoda organizacji systemu interfejsu przez hierarchię elementów: atoms, molecules, organisms, templates i pages. Pomaga standaryzować i ponownie wykorzystywać komponenty.",
        example:
          "Input i Button tworzą komponent formularza, który jest częścią większego panelu logowania.",
      },
    ],
  },
  {
    category: "10. Architektura odczytu, zapisu i historii danych",
    items: [
      {
        id: "cqrs",
        name: "CQRS - Command Query Responsibility Segregation",
        desc: "Oddziela operacje zmieniające stan systemu (Command) od operacji odczytu danych (Query). Modele zapisu i odczytu mogą być projektowane niezależnie, ale nie zawsze muszą korzystać z osobnych baz danych.",
        example:
          "CreateOrder zapisuje zamówienie, a GetOrderSummary pobiera zoptymalizowany widok danych przeznaczony do wyświetlenia.",
      },
      {
        id: "event-sourcing",
        name: "Event Sourcing",
        desc: "Przechowuje zmiany stanu jako uporządkowany dziennik zdarzeń zamiast zapisywać wyłącznie aktualny stan obiektu. Aktualny stan można odtworzyć przez ponowne zastosowanie zdarzeń.",
        example:
          "Konto bankowe przechowuje zdarzenia MoneyDeposited i MoneyWithdrawn, z których wyliczane jest aktualne saldo.",
      },
      {
        id: "materialized-view",
        name: "Materialized View",
        desc: "Przechowuje wcześniej obliczony wynik zapytania lub projekcję danych, aby przyspieszyć odczyt. Widok wymaga odświeżania lub aktualizowania po zmianach źródłowych.",
        example:
          "Dashboard sprzedaży odczytuje przygotowaną wcześniej sumę zamówień zamiast za każdym razem agregować miliony rekordów.",
      },
      {
        id: "data-centric-architecture",
        name: "Data-Centric Architecture",
        desc: "Organizuje system wokół wspólnego modelu lub magazynu danych, z którego korzysta wiele komponentów. Wymaga szczególnej uwagi przy zarządzaniu schematami, integralnością i współbieżnym dostępem.",
        example:
          "Wiele modułów analitycznych korzysta z centralnego repozytorium danych przedsiębiorstwa.",
      },
    ],
  },

  {
    category: "11. Wzorce warstwy aplikacyjnej",
    items: [
      {
        id: "service-layer",
        name: "Service Layer (Warstwa usług)",
        desc: "Definiuje granicę aplikacji i udostępnia operacje realizujące przypadki użycia. Koordynuje logikę aplikacyjną, transakcje i współpracę komponentów, nie powinien jednak przejmować wszystkich reguł domenowych.",
        example:
          "OrderService udostępnia CreateOrder(), CancelOrder() i GetOrder(), koordynując repozytoria oraz usługi domenowe.",
      },
      {
        id: "application-service",
        name: "Application Service (Usługa aplikacyjna)",
        desc: "Implementuje konkretny przypadek użycia i koordynuje operacje domenowe oraz infrastrukturę. Zazwyczaj nie zawiera złożonych reguł biznesowych, lecz zarządza przepływem wykonania.",
        example:
          "RegisterUserUseCase waliduje żądanie, wywołuje domenową rejestrację użytkownika i zapisuje wynik przez repozytorium.",
      },
      {
        id: "domain-service",
        name: "Domain Service (Usługa domenowa)",
        desc: "Reprezentuje operację biznesową, która nie pasuje naturalnie do jednej konkretnej encji lub obiektu wartości. Zawiera logikę domenową, a nie techniczną orkiestrację aplikacji.",
        example:
          "TransferService realizuje reguły przelewu pomiędzy dwoma kontami bankowymi.",
      },
      {
        id: "transaction-script",
        name: "Transaction Script",
        desc: "Organizuje logikę biznesową jako procedury realizujące pojedyncze operacje systemowe. Jest prostym rozwiązaniem dla aplikacji o nieskomplikowanych regułach domenowych.",
        example:
          "Funkcja RegisterCustomer wykonuje walidację, zapis klienta i utworzenie podstawowych ustawień.",
      },
      {
        id: "use-case-interactor",
        name: "Use Case Interactor",
        desc: "Komponent realizujący jeden przypadek użycia aplikacji. Odpowiada za przebieg operacji, współpracę z portami i przygotowanie wyniku dla warstwy prezentacji.",
        example:
          "PlaceOrderInteractor przyjmuje dane zamówienia, uruchamia wymagane operacje i zwraca wynik realizacji.",
      },
      {
        id: "dependency-injection",
        name: "Dependency Injection (Wstrzykiwanie zależności)",
        desc: "Technika dostarczania obiektowi jego zależności z zewnątrz zamiast tworzenia ich bezpośrednio wewnątrz komponentu. Ułatwia testowanie, konfigurację i wymianę implementacji.",
        example:
          "OrderService otrzymuje OrderRepository i PaymentGateway przez konstruktor.",
      },
      {
        id: "dependency-injection-container",
        name: "Dependency Injection Container",
        desc: "Mechanizm zarządzający rejestrowaniem, tworzeniem i dostarczaniem zależności aplikacji. Może kontrolować cykl życia obiektów i ich zakresy. Nie jest wymagany, aby stosować Dependency Injection.",
        example:
          "Kontener DI rejestruje UserRepository jako implementację interfejsu IUserRepository i dostarcza ją serwisom.",
      },
      {
        id: "inversion-of-control",
        name: "Inversion of Control (IoC)",
        desc: "Zasada odwrócenia sterowania, w której komponent nie zarządza samodzielnie całym przepływem wykonania lub tworzeniem swoich zależności. Kontrolę przejmuje framework, kontener lub zewnętrzny mechanizm.",
        example:
          "Framework HTTP wywołuje zarejestrowany handler w odpowiedzi na przychodzące żądanie.",
      },
      {
        id: "unit-of-work",
        name: "Unit of Work (Jednostka pracy)",
        desc: "Śledzi zmiany wykonane na obiektach podczas jednej operacji biznesowej i koordynuje ich zapis w ramach jednej transakcji. Pomaga zachować spójność zmian obejmujących wiele rekordów.",
        example:
          "Zmiana zamówienia, zmniejszenie stanu magazynowego i zapis płatności odbywają się w ramach jednej jednostki pracy.",
      },
      {
        id: "transaction-script-pattern",
        name: "Transaction Management",
        desc: "Zarządza granicami transakcji, określając, które operacje muszą zostać zatwierdzone razem lub wycofane w przypadku błędu. Może wykorzystywać transakcje bazodanowe lub mechanizmy rozproszone.",
        example:
          "Utworzenie zamówienia i pozycji zamówienia jest wykonywane w jednej transakcji SQL.",
      },
    ],
  },
  {
    category: "12. Wzorce dostępu do danych",
    items: [
      {
        id: "repository",
        name: "Repository (Repozytorium)",
        desc: "Udostępnia domenie lub warstwie aplikacyjnej kolekcję obiektów domenowych, ukrywając szczegóły ich przechowywania i pobierania. Oddziela logikę biznesową od technologii persystencji.",
        example:
          "OrderRepository udostępnia FindByID(), Save() i Delete(), ukrywając zapytania SQL.",
      },
      {
        id: "dao",
        name: "DAO - Data Access Object",
        desc: "Oddziela operacje dostępu do danych od pozostałej logiki aplikacji. Udostępnia metody wykonywania zapytań i operacji zapisu, często bezpośrednio związanych ze strukturą bazy danych.",
        example:
          "UserDAO udostępnia metody pobierania użytkowników i wykonywania operacji SQL na tabeli users.",
      },
      {
        id: "data-mapper",
        name: "Data Mapper",
        desc: "Oddziela obiekty domenowe od schematu bazy danych za pomocą warstwy mapującej dane pomiędzy reprezentacjami. Model domenowy nie musi znać szczegółów persystencji.",
        example:
          "DataMapper przekształca rekord tabeli orders w obiekt Order i odwrotnie.",
      },
      {
        id: "active-record",
        name: "Active Record",
        desc: "Łączy reprezentację rekordu danych z metodami odpowiedzialnymi za jego zapis, aktualizację i usuwanie. Upraszcza typowe operacje CRUD, ale silniej wiąże model z persystencją.",
        example:
          "User.save() zapisuje dane konkretnego użytkownika bezpośrednio przez mechanizm ORM.",
      },
      {
        id: "identity-map",
        name: "Identity Map",
        desc: "Zapewnia, że w ramach określonego kontekstu pracy ta sama encja bazodanowa jest reprezentowana przez jedną instancję obiektu. Zapobiega rozbieżnościom wynikającym z wielokrotnego ładowania tej samej encji.",
        example:
          "Dwa zapytania o użytkownika o ID 42 w tym samym kontekście zwracają tę samą instancję obiektu.",
      },
      {
        id: "lazy-loading",
        name: "Lazy Loading (Leniwe ładowanie)",
        desc: "Opóźnia pobieranie danych lub tworzenie kosztownych zasobów do momentu ich rzeczywistego użycia. Może ograniczyć niepotrzebną pracę, ale wymaga kontroli nad liczbą zapytań i momentem dostępu.",
        example:
          "Dane szczegółowe zamówienia są pobierane z bazy dopiero wtedy, gdy użytkownik otworzy szczegóły.",
      },
      {
        id: "eager-loading",
        name: "Eager Loading (Wczesne ładowanie)",
        desc: "Pobiera wymagane dane z wyprzedzeniem, zwykle razem z głównym obiektem lub w zaplanowanym zestawie zapytań. Pozwala ograniczyć liczbę dodatkowych operacji podczas późniejszego korzystania z danych.",
        example:
          "Pobranie zamówienia razem z pozycjami w jednym zaplanowanym zapytaniu zamiast osobnego zapytania dla każdej pozycji.",
      },
      {
        id: "query-object",
        name: "Query Object",
        desc: "Reprezentuje zapytanie jako osobny obiekt, który przechowuje kryteria filtrowania, sortowania i ograniczania wyników. Ułatwia budowanie złożonych zapytań i ich ponowne wykorzystanie.",
        example:
          "UserQuery zawiera filtry statusu, rolę, zakres dat i parametry paginacji.",
      },
      {
        id: "specification",
        name: "Specification (Specyfikacja)",
        desc: "Hermetyzuje regułę biznesową lub kryterium wyboru obiektów w postaci osobnego, wielokrotnego użytku obiektu. Specyfikacje można łączyć za pomocą operatorów logicznych.",
        example:
          "PremiumCustomerSpecification sprawdza, czy klient spełnia warunki programu premium.",
      },
      {
        id: "table-data-gateway",
        name: "Table Data Gateway",
        desc: "Udostępnia obiekt reprezentujący dostęp do jednej tabeli lub widoku bazy danych. Każda metoda wykonuje operację na określonym zbiorze rekordów.",
        example:
          "OrdersTableGateway udostępnia operacje SelectByCustomer(), Insert() i UpdateStatus().",
      },
      {
        id: "row-data-gateway",
        name: "Row Data Gateway",
        desc: "Reprezentuje pojedynczy wiersz tabeli jako obiekt udostępniający metody pobierania i modyfikowania danych.",
        example:
          "Obiekt UserRow reprezentuje jeden rekord tabeli users i udostępnia Save() oraz Delete().",
      },
      {
        id: "data-transfer-object",
        name: "DTO - Data Transfer Object",
        desc: "Prosty obiekt służący do przenoszenia danych pomiędzy granicami warstw, usług lub procesów. Zwykle nie zawiera złożonej logiki biznesowej i pozwala kontrolować format wymienianych informacji.",
        example:
          "CreateUserRequest przenosi nazwę użytkownika, adres e-mail i hasło do endpointu rejestracji.",
      },
      {
        id: "view-model",
        name: "View Model",
        desc: "Model przygotowany specjalnie dla potrzeb konkretnego widoku lub interfejsu użytkownika. Może łączyć dane z wielu źródeł i prezentować je w formie wygodnej do wyświetlenia.",
        example:
          "DashboardViewModel zawiera nazwę użytkownika, liczbę zamówień, saldo i statystyki przygotowane dla dashboardu.",
      },
      {
        id: "data-access-object-factory",
        name: "Data Access Factory",
        desc: "Tworzy i udostępnia odpowiednie implementacje komponentów dostępu do danych. Oddziela wybór konkretnej technologii persystencji od kodu, który z niej korzysta.",
        example:
          "DatabaseFactory tworzy odpowiednią implementację dostępu do PostgreSQL lub SQLite na podstawie konfiguracji.",
      },
    ],
  },
  {
    category: "13. Wzorce walidacji i przetwarzania danych",
    items: [
      {
        id: "input-validation",
        name: "Input Validation",
        desc: "Sprawdza poprawność danych wejściowych przed przekazaniem ich do dalszego przetwarzania. Walidacja powinna obejmować typ, format, zakres i wymagane ograniczenia biznesowe.",
        example:
          "API sprawdza, czy adres e-mail ma prawidłowy format, a ilość zamawianego produktu jest większa od zera.",
      },
      {
        id: "normalization",
        name: "Data Normalization",
        desc: "Przekształca dane do ustalonej, spójnej reprezentacji. Może obejmować normalizację tekstu, dat, jednostek, identyfikatorów lub struktur danych.",
        example:
          "Adres e-mail jest normalizowany według przyjętej polityki przed porównaniem i zapisaniem.",
      },
      {
        id: "anti-corruption-layer",
        name: "Anti-Corruption Layer",
        desc: "Chroni model domenowy przed niepożądanym wpływem zewnętrznego systemu lub obcego modelu danych. Tłumaczy jego kontrakty, nazewnictwo i semantykę na pojęcia używane we własnej aplikacji.",
        example:
          "Adapter integracyjny przekształca niejednoznaczne statusy z zewnętrznego ERP na wewnętrzny model zamówień.",
      },
      {
        id: "result-pattern",
        name: "Result Pattern",
        desc: "Reprezentuje wynik operacji jako sukces zawierający wartość albo kontrolowany błąd. Pozwala jawnie obsługiwać niepowodzenia bez polegania wyłącznie na wyjątkach.",
        example:
          "RegisterUser zwraca Result<User, RegistrationError> z informacją o powodzeniu lub przyczynie odrzucenia rejestracji.",
      },
      {
        id: "null-object",
        name: "Null Object",
        desc: "Zastępuje brakujący obiekt specjalną implementacją realizującą ten sam interfejs i zapewniającą bezpieczne, zdefiniowane zachowanie. Ogranicza potrzebę sprawdzania null w wielu miejscach.",
        example:
          "NullLogger implementuje interfejs Logger, ale ignoruje wszystkie komunikaty.",
      },
      {
        id: "object-pool",
        name: "Object Pool (Pula obiektów)",
        desc: "Utrzymuje zbiór wcześniej utworzonych obiektów lub zasobów, które mogą być wielokrotnie wykorzystywane. Może ograniczyć koszt częstej alokacji, ale wymaga zarządzania cyklem życia i czyszczeniem stanu.",
        example:
          "Pula połączeń bazodanowych udostępnia istniejące połączenia zamiast tworzyć nowe dla każdego żądania.",
      },
      {
        id: "pagination",
        name: "Pagination (Paginacja)",
        desc: "Dzieli duże zbiory wyników na mniejsze porcje, ograniczając ilość danych przesyłanych i przetwarzanych jednorazowo. Może być oparta na numerach stron lub kursorach.",
        example:
          "API zwraca 20 użytkowników na stronę i umożliwia przechodzenie do kolejnych wyników.",
      },
      {
        id: "cursor-pagination",
        name: "Cursor-Based Pagination",
        desc: "Wykorzystuje stabilny kursor wskazujący miejsce kontynuacji pobierania danych. Przy dużych i często zmieniających się zbiorach może być wydajniejsza i bardziej przewidywalna niż paginacja offsetowa.",
        example:
          "API zwraca kolejne rekordy na podstawie identyfikatora ostatniego elementu z poprzedniej odpowiedzi.",
      },
      {
        id: "bulkhead-data-processing",
        name: "Bulk Data Processing",
        desc: "Przetwarza duże zbiory danych w kontrolowanych porcjach, ograniczając zużycie pamięci i zasobów. Pozwala również lepiej zarządzać błędami i ponawianiem operacji.",
        example:
          "Import miliona rekordów jest wykonywany partiami po 1000 elementów zamiast ładowania całego pliku do pamięci.",
      },
    ],
  },

  {
    category: "14. Wzorce integracji i komunikacji",
    items: [
      {
        id: "api-gateway",
        name: "API Gateway",
        desc: "Pojedynczy punkt wejścia do systemu, który kieruje żądania do odpowiednich usług i może realizować uwierzytelnianie, autoryzację, limitowanie ruchu, agregację odpowiedzi oraz monitoring.",
        example:
          "Klient komunikuje się z API Gateway, który przekazuje żądania do usług Accounts, Orders i Payments.",
      },
      {
        id: "backend-for-frontend",
        name: "BFF - Backend for Frontend",
        desc: "Wprowadza osobną warstwę backendową dostosowaną do potrzeb konkretnego klienta lub interfejsu. Pozwala przygotowywać odpowiedzi i operacje zoptymalizowane dla różnych platform.",
        example:
          "Osobny BFF dla aplikacji mobilnej i aplikacji webowej agreguje dane z tych samych usług, ale zwraca różne formaty odpowiedzi.",
      },
      {
        id: "message-broker",
        name: "Message Broker",
        desc: "Pośredniczy w przesyłaniu komunikatów pomiędzy producentami i konsumentami. Może zapewniać kolejkowanie, routing, buforowanie, potwierdzanie odbioru i trwałe przechowywanie wiadomości.",
        example:
          "RabbitMQ lub Apache Kafka pośredniczy w przekazywaniu zdarzeń pomiędzy usługami.",
      },
      {
        id: "message-queue",
        name: "Message Queue (Kolejka komunikatów)",
        desc: "Przechowuje komunikaty oczekujące na przetworzenie przez konsumentów. Oddziela moment wysłania zadania od momentu jego wykonania i pozwala kontrolować obciążenie systemu.",
        example:
          "Zamówienie dodane do kolejki jest przetwarzane przez worker odpowiedzialny za generowanie faktury.",
      },
      {
        id: "publish-subscribe",
        name: "Publish/Subscribe (Pub/Sub)",
        desc: "Pozwala producentom publikować komunikaty do określonego kanału lub tematu, bez bezpośredniej znajomości subskrybentów. Wielu odbiorców może reagować na to samo zdarzenie.",
        example:
          "OrderPlaced jest publikowany na temacie, a usługi magazynowa, analityczna i powiadomień subskrybują to zdarzenie.",
      },
      {
        id: "request-reply",
        name: "Request/Reply",
        desc: "Model komunikacji, w którym nadawca wysyła żądanie i oczekuje odpowiedzi od odbiorcy. Może działać synchronicznie lub asynchronicznie z wykorzystaniem identyfikatora korelacji.",
        example:
          "Usługa zamówień wysyła żądanie do usługi płatności i oczekuje odpowiedzi zawierającej wynik autoryzacji.",
      },
      {
        id: "point-to-point",
        name: "Point-to-Point Messaging",
        desc: "Model komunikacji, w którym wiadomość trafia do określonego odbiorcy lub grupy konkurujących konsumentów, a jej przetworzenie jest zwykle przypisane jednemu z nich.",
        example:
          "Zadanie wysłania e-maila trafia do kolejki, z której pobiera je jeden dostępny worker.",
      },
      {
        id: "event-notification",
        name: "Event Notification",
        desc: "Wysyła krótką informację o wystąpieniu zdarzenia, bez konieczności przesyłania całego stanu zmienionego obiektu. Odbiorca może pobrać dodatkowe informacje ze źródła.",
        example:
          "UserRegistered zawiera identyfikator użytkownika, a zainteresowana usługa pobiera jego szczegóły przez API.",
      },
      {
        id: "event-carried-state-transfer",
        name: "Event-Carried State Transfer",
        desc: "Przesyła w zdarzeniu wystarczającą ilość danych, aby odbiorcy mogli aktualizować własne projekcje bez wykonywania dodatkowych zapytań do usługi źródłowej.",
        example:
          "CustomerUpdated zawiera nowy adres i nazwę klienta, dzięki czemu usługa zamówień może aktualizować lokalną kopię danych.",
      },
      {
        id: "request-response",
        name: "Request-Response",
        desc: "Wzorzec komunikacji oparty na parze żądanie-odpowiedź. Klient inicjuje operację, a serwer zwraca rezultat, status lub informację o błędzie.",
        example:
          "Klient HTTP wysyła GET /users/42 i otrzymuje odpowiedź JSON z danymi użytkownika.",
      },
      {
        id: "webhook",
        name: "Webhook",
        desc: "Mechanizm powiadamiania systemu zewnętrznego przez wysłanie żądania HTTP po wystąpieniu określonego zdarzenia. Wymaga zabezpieczenia podpisu, kontroli ponowień i ochrony przed duplikatami.",
        example:
          "Operator płatności wysyła webhook payment.completed po zakończeniu transakcji.",
      },
      {
        id: "anti-corruption-layer",
        name: "Anti-Corruption Layer",
        desc: "Warstwa tłumacząca model i kontrakty zewnętrznego systemu na wewnętrzny język aplikacji. Chroni domenę przed przejmowaniem obcych konwencji i ograniczeń.",
        example:
          "Adapter integracyjny zamienia statusy z zewnętrznego ERP na wewnętrzne statusy zamówienia.",
      },
      {
        id: "strangler-fig",
        name: "Strangler Fig Pattern",
        desc: "Strategia stopniowego zastępowania starego systemu nowymi komponentami. Nowa funkcjonalność jest kierowana do nowych usług, podczas gdy pozostała część nadal działa w starym systemie.",
        example:
          "Nowe API obsługuje rejestrację użytkowników, a starszy monolit nadal obsługuje pozostałe funkcje aż do ich migracji.",
      },
      {
        id: "api-composition",
        name: "API Composition",
        desc: "Łączy dane pochodzące z wielu usług w jedną odpowiedź przeznaczoną dla klienta. Upraszcza frontend, ale wymaga kontroli opóźnień i dostępności zależnych usług.",
        example:
          "Endpoint dashboardu pobiera profil użytkownika, zamówienia i płatności z trzech różnych usług.",
      },
      {
        id: "service-registry",
        name: "Service Registry and Discovery",
        desc: "Umożliwia rejestrowanie usług i odnajdywanie ich aktualnych adresów przez inne komponenty systemu. Może wspierać dynamiczne środowiska, w których instancje usług pojawiają się i znikają.",
        example:
          "Usługa Orders odnajduje aktualne instancje Payments przez rejestr usług.",
      },
    ],
  },
  {
    category: "15. Wzorce transakcji rozproszonych",
    items: [
      {
        id: "saga-pattern",
        name: "Saga Pattern",
        desc: "Organizuje długotrwałą transakcję rozproszoną jako sekwencję lokalnych transakcji wykonywanych przez różne usługi. W przypadku niepowodzenia wykorzystuje operacje kompensujące, aby przywrócić akceptowalny stan biznesowy.",
        example:
          "Rezerwacja podróży obejmuje rezerwację lotu, hotelu i samochodu. Jeśli hotel nie zostanie zarezerwowany, system uruchamia operacje kompensujące.",
      },
      {
        id: "transactional-outbox",
        name: "Transactional Outbox",
        desc: "Zapisuje zmianę biznesową i komunikat do wysłania w tej samej lokalnej transakcji bazodanowej. Osobny proces publikuje zapisane komunikaty do brokera, ograniczając ryzyko rozbieżności między bazą danych i komunikacją.",
        example:
          "Zapis zamówienia i zdarzenia OrderPlaced następuje w jednej transakcji SQL, a worker później publikuje zdarzenie do brokera.",
      },
      {
        id: "transactional-inbox",
        name: "Transactional Inbox",
        desc: "Zapisuje identyfikatory odebranych komunikatów razem z efektami ich przetworzenia w jednej lokalnej transakcji. Pozwala wykrywać ponownie dostarczone wiadomości i ograniczać wielokrotne wykonanie tej samej operacji.",
        example:
          "Consumer zapisuje message_id i aktualizuje stan zamówienia w jednej transakcji. Powtórna wiadomość z tym samym ID zostaje pominięta.",
      },
      {
        id: "two-phase-commit",
        name: "Two-Phase Commit (2PC)",
        desc: "Protokół koordynowania transakcji obejmującej wiele uczestniczących zasobów. Składa się z fazy przygotowania i zatwierdzenia. Zapewnia określone gwarancje atomowości, ale może powodować blokowanie zasobów i zwiększać zależność od koordynatora.",
        example:
          "Koordynator transakcji przygotowuje zmiany w dwóch bazach danych, a następnie wydaje decyzję o zatwierdzeniu.",
      },
      {
        id: "compensating-transaction",
        name: "Compensating Transaction",
        desc: "Wykonuje operacje biznesowe odwracające skutki wcześniej zatwierdzonych działań, gdy klasyczny rollback nie jest możliwy. Kompensacja nie musi oznaczać dokładnego cofnięcia stanu historycznego.",
        example:
          "Jeśli zamówienie zostało opłacone, ale wysyłka nie może zostać zrealizowana, system uruchamia zwrot płatności.",
      },
      {
        id: "eventual-consistency",
        name: "Eventual Consistency",
        desc: "Model spójności, w którym repliki lub niezależne modele danych mogą przez pewien czas prezentować różne wartości, ale przy braku kolejnych zmian i poprawnym dostarczaniu aktualizacji powinny ostatecznie osiągnąć zgodny stan.",
        example:
          "Po zakupie produkt może przez krótką chwilę mieć stary stan magazynowy w widoku raportowym, zanim dotrze zdarzenie aktualizujące.",
      },
      {
        id: "outbox-relay",
        name: "Outbox Relay",
        desc: "Proces odczytujący komunikaty zapisane w tabeli Outbox i przekazujący je do systemu komunikacyjnego. Może działać przez polling lub mechanizm CDC, czyli Change Data Capture.",
        example:
          "Worker cyklicznie pobiera nieopublikowane zdarzenia z tabeli outbox i publikuje je do Kafka.",
      },
      {
        id: "change-data-capture",
        name: "CDC - Change Data Capture",
        desc: "Przechwytuje zmiany wykonywane w bazie danych i udostępnia je innym systemom jako strumień zdarzeń. Może wykorzystywać dziennik transakcyjny bazy danych zamiast odpytywania tabel.",
        example:
          "Debezium odczytuje zmiany z PostgreSQL WAL i przekazuje je do Kafka.",
      },
    ],
  },
  {
    category: "16. Wzorce odporności i niezawodności",
    items: [
      {
        id: "circuit-breaker",
        name: "Circuit Breaker (Wyłącznik obwodu)",
        desc: "Monitoruje nieudane wywołania zewnętrznej usługi i czasowo blokuje kolejne próby po przekroczeniu ustalonego progu. Typowe stany to Closed, Open i Half-Open.",
        example:
          "Po serii błędów API płatności Circuit Breaker blokuje dalsze wywołania na określony czas, zamiast przeciążać niedostępną usługę.",
      },
      {
        id: "retry-pattern",
        name: "Retry Pattern",
        desc: "Ponawia operację po przejściowym błędzie. Powinien uwzględniać limit prób, klasyfikację błędów i strategię opóźnień. Nie każdą operację można bezpiecznie ponawiać.",
        example:
          "Klient HTTP ponawia żądanie po chwilowym błędzie połączenia, jeśli operacja jest bezpieczna do ponowienia.",
      },
      {
        id: "exponential-backoff",
        name: "Exponential Backoff",
        desc: "Zwiększa odstęp pomiędzy kolejnymi próbami wykonania operacji, zwykle wykładniczo. Ogranicza presję na przeciążony system i daje mu czas na odzyskanie dostępności.",
        example:
          "Kolejne próby następują po 1, 2, 4 i 8 sekundach, z opcjonalnym losowym jitterem.",
      },
      {
        id: "timeout-pattern",
        name: "Timeout Pattern",
        desc: "Ogranicza maksymalny czas oczekiwania na odpowiedź lub zakończenie operacji. Zapobiega bezterminowemu blokowaniu zasobów i pozwala szybciej reagować na niedostępność zależności.",
        example:
          "Żądanie do zewnętrznego API ma limit czasu 3 sekund, po którym zwracany jest kontrolowany błąd.",
      },
      {
        id: "bulkhead",
        name: "Bulkhead Pattern (Grodzie)",
        desc: "Izoluje zasoby i obciążenie poszczególnych części systemu, aby awaria lub przeciążenie jednej zależności nie zablokowały pozostałych.",
        example:
          "Usługi płatności i raportowania korzystają z osobnych pul połączeń i limitów współbieżności.",
      },
      {
        id: "fallback",
        name: "Fallback Pattern",
        desc: "Udostępnia alternatywne zachowanie, gdy podstawowa operacja nie może zostać wykonana. Fallback powinien zachowywać semantykę systemu i nie może maskować krytycznych błędów.",
        example:
          "Jeśli usługa rekomendacji jest niedostępna, aplikacja pokazuje popularne produkty zamiast personalizowanych propozycji.",
      },
      {
        id: "rate-limiting",
        name: "Rate Limiting",
        desc: "Ogranicza liczbę operacji wykonywanych przez klienta lub system w określonym przedziale czasu. Chroni usługi przed nadużyciami i nadmiernym obciążeniem.",
        example:
          "API pozwala wykonać maksymalnie 100 żądań na minutę dla określonego klucza API.",
      },
      {
        id: "load-shedding",
        name: "Load Shedding",
        desc: "Celowo odrzuca część żądań lub zadań, gdy system jest przeciążony, aby zachować dostępność najważniejszych funkcji.",
        example:
          "Podczas przeciążenia serwer odrzuca niskopriorytetowe żądania generowania raportów, chroniąc obsługę logowania i płatności.",
      },
      {
        id: "health-check",
        name: "Health Check",
        desc: "Udostępnia mechanizm sprawdzania stanu aplikacji i jej zależności. Rozróżnienie gotowości do obsługi ruchu od samego działania procesu pomaga systemom orkiestracji podejmować właściwe decyzje.",
        example:
          "Endpoint /health/live sprawdza działanie procesu, a /health/ready weryfikuje gotowość do obsługi żądań.",
      },
      {
        id: "graceful-degradation",
        name: "Graceful Degradation",
        desc: "Pozwala systemowi zachować podstawową funkcjonalność mimo niedostępności części komponentów lub usług. Funkcje dodatkowe mogą być czasowo ograniczane.",
        example:
          "Sklep nadal umożliwia przeglądanie produktów, gdy usługa rekomendacji jest niedostępna.",
      },
      {
        id: "idempotency",
        name: "Idempotency (Idempotentność)",
        desc: "Operacja jest idempotentna, jeśli wielokrotne wykonanie z tym samym wejściem daje ten sam efekt końcowy co pojedyncze wykonanie. Jest szczególnie istotna w komunikacji sieciowej i przetwarzaniu ponawianych żądań.",
        example:
          "API płatności wykorzystuje Idempotency-Key, aby ponowione żądanie nie obciążyło klienta drugi raz.",
      },
      {
        id: "idempotent-consumer",
        name: "Idempotent Consumer",
        desc: "Konsument komunikatów jest zaprojektowany tak, aby wielokrotne otrzymanie tej samej wiadomości nie powodowało wielokrotnego wykonania efektu biznesowego.",
        example:
          "Consumer zapisuje identyfikatory przetworzonych wiadomości i ignoruje ponowne dostarczenie tego samego zdarzenia.",
      },
      {
        id: "retry-with-jitter",
        name: "Retry with Jitter",
        desc: "Dodaje losowe odchylenie do czasu oczekiwania pomiędzy ponowieniami, aby wiele klientów nie ponawiało żądań jednocześnie. Ogranicza zjawisko synchronizacji ruchu po awarii.",
        example:
          "Klienci wykonują retry po losowym czasie z przedziału 2-5 sekund zamiast dokładnie po 3 sekundach.",
      },
    ],
  },
  {
    category: "17. Wzorce bezpieczeństwa komunikacji",
    items: [
      {
        id: "zero-trust",
        name: "Zero Trust Architecture",
        desc: "Model bezpieczeństwa zakładający, że żaden użytkownik, urządzenie ani komponent nie powinien być automatycznie uznawany za zaufany tylko ze względu na położenie w sieci. Dostęp jest weryfikowany na podstawie tożsamości, kontekstu i polityk.",
        example:
          "Każda usługa weryfikuje tożsamość wywołującego i zakres jego uprawnień, nawet w sieci wewnętrznej.",
      },
      {
        id: "token-based-authentication",
        name: "Token-Based Authentication",
        desc: "Wykorzystuje tokeny do reprezentowania uwierzytelnionej tożsamości i przekazywania informacji potrzebnych do weryfikacji żądań. Token powinien mieć określony zakres, czas życia i zasady walidacji.",
        example:
          "Klient przesyła access token w nagłówku Authorization: Bearer, a API weryfikuje jego podpis i uprawnienia.",
      },
      {
        id: "mutual-tls",
        name: "Mutual TLS (mTLS)",
        desc: "Rozszerza standardowy TLS o wzajemne uwierzytelnianie certyfikatami klienta i serwera. Pozwala potwierdzać tożsamość obu stron połączenia.",
        example:
          "Dwie usługi backendowe ustanawiają połączenie HTTPS, wzajemnie weryfikując certyfikaty.",
      },
      {
        id: "secure-gateway",
        name: "Secure Gateway",
        desc: "Kontroluje komunikację pomiędzy różnymi strefami zaufania. Może egzekwować uwierzytelnianie, autoryzację, filtrowanie ruchu i polityki bezpieczeństwa.",
        example:
          "Gateway weryfikuje token użytkownika i zakres uprawnień przed przekazaniem żądania do usługi wewnętrznej.",
      },
      {
        id: "correlation-id",
        name: "Correlation ID",
        desc: "Przekazuje unikalny identyfikator przez kolejne żądania i usługi, aby można było powiązać logi, komunikaty i operacje należące do jednego przepływu.",
        example:
          "Żądanie HTTP otrzymuje X-Correlation-ID, który jest przekazywany do usług zamówień i płatności.",
      },
      {
        id: "distributed-tracing",
        name: "Distributed Tracing",
        desc: "Śledzi przebieg pojedynczego żądania przez wiele usług, rejestrując poszczególne operacje jako powiązane span-y. Pomaga wykrywać opóźnienia i miejsca awarii w rozproszonych systemach.",
        example:
          "OpenTelemetry przekazuje trace przez API Gateway, Orders i Payments, umożliwiając analizę całej ścieżki żądania.",
      },
    ],
  },
  {
    category: "18. Wzorce współbieżności i przetwarzania",
    items: [
      {
        id: "producer-consumer",
        name: "Producer-Consumer",
        desc: "Wzorzec współbieżności oddzielający producentów generujących zadania od konsumentów, którzy je przetwarzają. Komunikacja odbywa się najczęściej przez bezpieczną współbieżnie kolejkę.",
        example:
          "Wątki producentów dodają zadania do kolejki, a wątki konsumentów pobierają je i wykonują niezależnie.",
      },
      {
        id: "worker-pool",
        name: "Worker Pool",
        desc: "Zarządza grupą pracowników wykonujących zadania z jednej lub kilku kolejek. Pozwala kontrolować współbieżność i ponownie wykorzystywać zasoby zamiast tworzyć nowy wątek dla każdego zadania.",
        example:
          "Backend wykorzystuje pulę 8 workerów do przetwarzania zadań wysyłania wiadomości e-mail.",
      },
      {
        id: "thread-pool",
        name: "Thread Pool",
        desc: "Utrzymuje zestaw wcześniej utworzonych wątków, które wykonują przekazywane im zadania. Ogranicza koszt wielokrotnego tworzenia i niszczenia wątków oraz umożliwia kontrolowanie liczby równoległych operacji.",
        example:
          "Serwer HTTP korzysta ze wspólnej puli wątków do obsługi przychodzących żądań.",
      },
      {
        id: "pipeline-pattern",
        name: "Pipeline Pattern",
        desc: "Dzieli przetwarzanie danych na kolejne etapy, w których wynik jednego etapu staje się wejściem następnego. Poszczególne etapy mogą działać niezależnie i być wykonywane współbieżnie.",
        example:
          "Przetwarzanie obrazu obejmuje pobranie pliku, walidację, zmianę rozmiaru, kompresję i zapis.",
      },
      {
        id: "fan-out-fan-in",
        name: "Fan-Out / Fan-In",
        desc: "Fan-Out rozdziela zadanie na wiele równoległych operacji, natomiast Fan-In zbiera i łączy ich wyniki. Pozwala wykorzystać równoległość przy zadaniach, które można niezależnie podzielić.",
        example:
          "Dashboard pobiera dane o użytkowniku, zamówieniach i płatnościach równolegle, a następnie łączy odpowiedzi.",
      },
      {
        id: "reactor-pattern",
        name: "Reactor Pattern",
        desc: "Wzorzec obsługi zdarzeń wejścia/wyjścia, w którym pojedynczy lub niewielka liczba wątków reaguje na gotowość operacji I/O i przekazuje obsługę odpowiednim handlerom. Umożliwia obsługę wielu połączeń bez przypisywania osobnego wątku do każdego z nich.",
        example:
          "Serwer sieciowy wykorzystuje epoll w systemie Linux do wykrywania gotowości wielu gniazd sieciowych.",
      },
      {
        id: "proactor-pattern",
        name: "Proactor Pattern",
        desc: "Model asynchronicznego przetwarzania operacji, w którym system inicjuje operację I/O, a po jej zakończeniu dostarcza informację o wyniku do odpowiedniego handlera. Różni się od Reactor tym, że reaguje na zakończenie operacji, a nie tylko gotowość do jej wykonania.",
        example:
          "Aplikacja inicjuje asynchroniczny odczyt pliku, a system wywołuje callback po zakończeniu operacji.",
      },
      {
        id: "actor-model",
        name: "Actor Model",
        desc: "Model współbieżności, w którym niezależne jednostki zwane aktorami posiadają własny stan i komunikują się przez asynchroniczne wiadomości. Aktorzy nie współdzielą bezpośrednio swojego stanu, co ogranicza problemy związane z synchronizacją.",
        example:
          "Każdy użytkownik aktywnej sesji gry jest reprezentowany przez aktora, który przetwarza otrzymane komunikaty.",
      },
      {
        id: "semaphore",
        name: "Semaphore (Semafor)",
        desc: "Mechanizm synchronizacji kontrolujący dostęp do ograniczonej liczby współdzielonych zasobów. Semafor licznikowy pozwala jednocześnie korzystać z zasobu określonej liczbie wątków.",
        example:
          "Semafor ogranicza liczbę jednoczesnych zapytań do zewnętrznego API do maksymalnie 10.",
      },
      {
        id: "read-write-lock",
        name: "Read-Write Lock",
        desc: "Mechanizm synchronizacji umożliwiający wielu czytelnikom jednoczesny dostęp do danych, ale wymagający wyłącznego dostępu podczas zapisu. Jest przydatny, gdy odczyty występują znacznie częściej niż modyfikacje.",
        example:
          "Wiele wątków odczytuje konfigurację aplikacji, natomiast aktualizacja konfiguracji wymaga wyłącznej blokady.",
      },
      {
        id: "double-checked-locking",
        name: "Double-Checked Locking",
        desc: "Technika ograniczania kosztu synchronizacji podczas inicjalizacji współdzielonego obiektu. Sprawdza warunek przed wejściem do sekcji krytycznej i ponownie wewnątrz blokady. Wymaga poprawnego uwzględnienia modelu pamięci danego języka.",
        example:
          "Singleton jest inicjalizowany dopiero przy pierwszym użyciu, a kolejne odczyty nie wymagają ponownego zdobywania blokady.",
      },
      {
        id: "futures-promises",
        name: "Futures / Promises",
        desc: "Abstrakcje reprezentujące wynik operacji, która zakończy się w przyszłości. Pozwalają komponować operacje asynchroniczne bez konieczności blokowania wątku oczekującego na rezultat.",
        example:
          "Klient API rozpoczyna pobieranie danych i kontynuuje dalsze przetwarzanie po uzyskaniu wyniku Promise lub Future.",
      },
      {
        id: "async-await",
        name: "Async / Await",
        desc: "Mechanizm językowy ułatwiający pisanie kodu asynchronicznego w formie przypominającej kod synchroniczny. Pozwala zawieszać i wznawiać wykonanie funkcji bez konieczności blokowania wątku na czas oczekiwania.",
        example:
          "Endpoint asynchronicznie pobiera dane z bazy i oczekuje na rezultat przy użyciu await.",
      },
    ],
  },
  {
    category: "19. Wzorce programowania funkcyjnego",
    items: [
      {
        id: "pure-functions",
        name: "Pure Functions (Czyste funkcje)",
        desc: "Funkcje, które dla tych samych argumentów zawsze zwracają ten sam wynik i nie powodują efektów ubocznych. Nie modyfikują zewnętrznego stanu ani nie zależą od ukrytego kontekstu.",
        example:
          "Funkcja calculateTotal(price, tax) zawsze oblicza tę samą wartość dla identycznych argumentów.",
      },
      {
        id: "immutability",
        name: "Immutability (Niemutowalność)",
        desc: "Zasada polegająca na niezmienianiu istniejących danych po ich utworzeniu. Zamiast modyfikować obiekt, tworzy się jego nową wersję z odpowiednimi zmianami.",
        example:
          "Aktualizacja profilu użytkownika tworzy nowy obiekt z nowym adresem zamiast modyfikować poprzedni.",
      },
      {
        id: "function-composition",
        name: "Function Composition",
        desc: "Łączenie kilku mniejszych funkcji w jedną większą funkcję, w której wynik jednej operacji staje się argumentem kolejnej. Pozwala budować złożoną logikę z prostych i niezależnych elementów.",
        example:
          "Dane użytkownika przechodzą kolejno przez funkcje normalize, validate i transform.",
      },
      {
        id: "higher-order-functions",
        name: "Higher-Order Functions",
        desc: "Funkcje wyższego rzędu przyjmują inne funkcje jako argumenty lub zwracają funkcje jako wyniki. Pozwalają tworzyć elastyczne mechanizmy przetwarzania i ponownie wykorzystywać logikę.",
        example:
          "Funkcja map przyjmuje funkcję przekształcającą i stosuje ją do każdego elementu tablicy.",
      },
      {
        id: "currying",
        name: "Currying",
        desc: "Technika przekształcania funkcji przyjmującej wiele argumentów w sekwencję funkcji, z których każda przyjmuje jeden argument. Ułatwia tworzenie funkcji częściowo wyspecjalizowanych.",
        example: "Funkcja add(a, b) zostaje przekształcona w add(a)(b).",
      },
      {
        id: "partial-application",
        name: "Partial Application",
        desc: "Technika tworzenia nowej funkcji przez wcześniejsze przypisanie części argumentów funkcji bazowej. Pozwala przygotowywać wyspecjalizowane warianty ogólnych operacji.",
        example:
          "Funkcja log(level, message) zostaje częściowo zastosowana do poziomu ERROR, tworząc logError(message).",
      },
      {
        id: "functor",
        name: "Functor",
        desc: "Abstrakcja programowania funkcyjnego opisująca strukturę, której zawartość można przekształcać przy użyciu operacji map, zachowując jej zewnętrzną strukturę. Mapowanie powinno spełniać określone prawa matematyczne.",
        example:
          "Optional.map przekształca wartość znajdującą się wewnątrz Optional bez konieczności ręcznego sprawdzania jej obecności.",
      },
      {
        id: "monad",
        name: "Monad",
        desc: "Abstrakcja umożliwiająca komponowanie operacji zależnych od kontekstu przy użyciu odpowiedniej operacji wiążącej, często nazywanej flatMap lub bind. Pomaga kontrolować przepływ obliczeń takich jak błędy, brak wartości czy operacje asynchroniczne.",
        example:
          "Result.flatMap pozwala połączyć walidację, zapis i dalsze przetwarzanie danych bez ręcznego zagnieżdżania kolejnych kontroli błędów.",
      },
      {
        id: "either-result",
        name: "Either / Result",
        desc: "Typy reprezentujące wynik operacji, który może zawierać poprawną wartość albo informację o błędzie. Umożliwiają jawne modelowanie niepowodzeń zamiast polegania wyłącznie na wyjątkach.",
        example:
          "Funkcja parseUser zwraca Result<User, ValidationError>, dzięki czemu wywołujący musi obsłużyć oba warianty.",
      },
      {
        id: "option-maybe",
        name: "Option / Maybe",
        desc: "Typ reprezentujący wartość, która może istnieć lub być nieobecna. Zastępuje część zastosowań wartości null i pozwala jawnie modelować brak wyniku.",
        example:
          "Funkcja findUser zwraca Option<User>, jeśli użytkownik może nie istnieć.",
      },
      {
        id: "pipeline-functional",
        name: "Functional Pipeline",
        desc: "Przetwarzanie danych za pomocą sekwencji funkcji transformujących wartości. Każdy etap przyjmuje wynik poprzedniego, co ułatwia testowanie i komponowanie operacji.",
        example:
          "Lista zamówień przechodzi przez filter, map, sort i reduce, tworząc podsumowanie sprzedaży.",
      },
    ],
  },
  {
    category: "20. Wzorce i techniki testowania oprogramowania",
    items: [
      {
        id: "test-double",
        name: "Test Double",
        desc: "Ogólne określenie obiektu zastępującego rzeczywistą zależność podczas testowania. Pozwala izolować testowany komponent od bazy danych, API, systemu plików lub innych zewnętrznych usług.",
        example:
          "Test zamówienia wykorzystuje zastępczy obiekt PaymentGateway zamiast łączyć się z prawdziwym operatorem płatności.",
      },
      {
        id: "mock",
        name: "Mock",
        desc: "Obiekt testowy skonfigurowany do weryfikowania oczekiwanych interakcji z testowanym komponentem. Pozwala sprawdzić, czy określone metody zostały wywołane z właściwymi argumentami i odpowiednią liczbę razy.",
        example:
          "Test sprawdza, czy metoda sendNotification została wywołana dokładnie raz po utworzeniu zamówienia.",
      },
      {
        id: "stub",
        name: "Stub",
        desc: "Obiekt testowy zwracający wcześniej zdefiniowane odpowiedzi na wywołania metod. Umożliwia kontrolowanie danych wejściowych i wyników zależności podczas testu.",
        example:
          "Stub repozytorium zwraca przygotowanego użytkownika zamiast pobierać go z bazy danych.",
      },
      {
        id: "fake",
        name: "Fake",
        desc: "Uproszczona, działająca implementacja zależności wykorzystywana podczas testowania. Zachowuje część rzeczywistej logiki, ale nie posiada wszystkich właściwości produkcyjnej implementacji.",
        example:
          "InMemoryUserRepository przechowuje użytkowników w mapie zamiast w rzeczywistej bazie danych.",
      },
      {
        id: "spy",
        name: "Spy",
        desc: "Obiekt testowy rejestrujący informacje o wywołaniach metod, przekazanych argumentach i innych interakcjach. Pozwala analizować rzeczywiste zachowanie testowanej zależności.",
        example:
          "Spy zapisuje argumenty przekazane do loggera, aby test mógł zweryfikować treść komunikatu.",
      },
      {
        id: "test-fixture",
        name: "Test Fixture",
        desc: "Zestaw danych, obiektów i warunków początkowych potrzebnych do wykonania testu. Pozwala przygotować przewidywalne środowisko i ograniczyć powtarzanie konfiguracji.",
        example:
          "Fixture przygotowuje użytkownika, przykładowe zamówienia i konfigurację przed uruchomieniem testu.",
      },
      {
        id: "object-mother",
        name: "Object Mother",
        desc: "Wzorzec tworzenia gotowych obiektów testowych za pomocą dedykowanych metod fabrykujących. Ułatwia ponowne wykorzystywanie typowych konfiguracji danych testowych.",
        example:
          "UserMother.admin() tworzy użytkownika z uprawnieniami administratora na potrzeby testów.",
      },
      {
        id: "test-data-builder",
        name: "Test Data Builder",
        desc: "Wzorzec budowania obiektów testowych za pomocą czytelnego interfejsu pozwalającego ustawiać tylko potrzebne właściwości. Ogranicza konieczność ręcznego przygotowywania dużej liczby pól.",
        example:
          "OrderBuilder.withStatus(PAID).withTotal(150).build() tworzy zamówienie o określonych parametrach.",
      },
      {
        id: "page-object",
        name: "Page Object Model",
        desc: "Wzorzec automatyzacji testów interfejsu użytkownika, w którym interakcje z konkretną stroną lub widokiem są zamknięte w osobnej klasie. Oddziela szczegóły interfejsu od logiki scenariuszy testowych.",
        example:
          "LoginPage udostępnia metody enterCredentials i submitLogin, dzięki czemu test nie musi bezpośrednio zarządzać selektorami HTML.",
      },
      {
        id: "contract-testing",
        name: "Contract Testing",
        desc: "Weryfikuje zgodność komunikacji pomiędzy dostawcą i konsumentem API na podstawie uzgodnionego kontraktu. Pozwala wykrywać niekompatybilne zmiany bez konieczności uruchamiania pełnego środowiska integracyjnego.",
        example:
          "Test sprawdza, czy odpowiedź endpointu użytkownika nadal zawiera wymagane pola i zachowuje ustalone typy danych.",
      },
      {
        id: "property-based-testing",
        name: "Property-Based Testing",
        desc: "Testuje ogólne właściwości programu, generując wiele różnych danych wejściowych zamiast ograniczać się do kilku ręcznie przygotowanych przypadków. Może wykrywać błędy związane z nietypowymi kombinacjami danych.",
        example:
          "Test generuje losowe listy liczb i sprawdza, czy funkcja sortująca zawsze zwraca uporządkowaną listę.",
      },
      {
        id: "mutation-testing",
        name: "Mutation Testing",
        desc: "Ocena jakości testów poprzez celowe wprowadzanie niewielkich zmian w kodzie, takich jak odwrócenie warunku lub zmiana operatora. Sprawdza, czy istniejące testy wykrywają wprowadzone błędy.",
        example:
          "Narzędzie zmienia operator >= na > i sprawdza, czy odpowiedni test wykryje zmianę zachowania.",
      },
      {
        id: "test-pyramid",
        name: "Test Pyramid",
        desc: "Model organizowania strategii testowania, w którym podstawę stanowią liczne szybkie testy jednostkowe, wyżej znajdują się testy integracyjne, a na szczycie mniejsza liczba kosztownych testów end-to-end.",
        example:
          "Projekt posiada setki testów jednostkowych, kilkadziesiąt integracyjnych i kilka testów pełnych scenariuszy użytkownika.",
      },
    ],
  },
  {
    category: "21. Wzorce wydajności i optymalizacji",
    items: [
      {
        id: "cache-aside",
        name: "Cache-Aside",
        desc: "Strategia cache'owania, w której aplikacja samodzielnie sprawdza pamięć podręczną, a w przypadku braku danych pobiera je ze źródła i zapisuje w cache. Pozwala kontrolować, które dane i kiedy są buforowane.",
        example:
          "API sprawdza Redis, a jeśli użytkownika nie ma w cache, pobiera go z PostgreSQL i zapisuje wynik w pamięci podręcznej.",
      },
      {
        id: "read-through-cache",
        name: "Read-Through Cache",
        desc: "Strategia, w której warstwa cache automatycznie pobiera dane ze źródła, gdy nie znajdują się one w pamięci podręcznej. Aplikacja komunikuje się z cache zamiast samodzielnie obsługiwać każdy cache miss.",
        example:
          "Warstwa cache pobiera brakujący profil z bazy danych i zapisuje go przed zwróceniem odpowiedzi.",
      },
      {
        id: "write-through-cache",
        name: "Write-Through Cache",
        desc: "Strategia zapisu, w której każda aktualizacja danych przechodzi przez cache i jest synchronicznie przekazywana do głównego źródła danych. Pomaga utrzymywać aktualność obu warstw, kosztem dodatkowej pracy podczas zapisu.",
        example:
          "Aktualizacja profilu użytkownika zapisuje nowe dane zarówno w cache, jak i w bazie danych.",
      },
      {
        id: "write-behind-cache",
        name: "Write-Behind Cache",
        desc: "Strategia, w której dane są najpierw zapisywane do cache, a następnie asynchronicznie przekazywane do trwałego źródła danych. Zmniejsza opóźnienie operacji zapisu, ale wymaga zabezpieczenia przed utratą niezapisanych danych.",
        example:
          "System rejestruje często zmieniane statystyki w pamięci, a następnie okresowo zapisuje je do bazy danych.",
      },
      {
        id: "lazy-loading",
        name: "Lazy Loading (Leniwe ładowanie)",
        desc: "Technika opóźniająca pobieranie lub tworzenie zasobu do momentu, w którym rzeczywiście jest potrzebny. Może ograniczać niepotrzebne operacje, ale przy niekontrolowanym użyciu prowadzić do dodatkowych zapytań.",
        example:
          "Szczegóły zamówienia są pobierane dopiero wtedy, gdy użytkownik otworzy widok konkretnego zamówienia.",
      },
      {
        id: "eager-loading",
        name: "Eager Loading (Wczesne ładowanie)",
        desc: "Technika pobierania wymaganych danych lub zależności z wyprzedzeniem, zanim zostaną bezpośrednio wykorzystane. Może ograniczać liczbę dodatkowych zapytań, ale powodować pobieranie niepotrzebnych danych.",
        example:
          "Repozytorium pobiera zamówienia razem z pozycjami w jednym zaplanowanym zapytaniu.",
      },
      {
        id: "batch-processing",
        name: "Batch Processing",
        desc: "Przetwarzanie wielu elementów w grupach zamiast wykonywania osobnej operacji dla każdego elementu. Pozwala ograniczyć narzut komunikacyjny i zwiększyć przepustowość.",
        example:
          "Worker zapisuje 500 zdarzeń w jednej operacji zbiorczej zamiast wykonywać 500 oddzielnych zapisów.",
      },
      {
        id: "pagination",
        name: "Pagination (Stronicowanie)",
        desc: "Dzielenie dużego zbioru danych na mniejsze części zwracane w kolejnych żądaniach. Ogranicza zużycie pamięci, wielkość odpowiedzi i koszt przetwarzania po stronie serwera oraz klienta.",
        example:
          "Endpoint GET /users?page=2&limit=20 zwraca kolejną porcję użytkowników.",
      },
      {
        id: "cursor-pagination",
        name: "Cursor-Based Pagination",
        desc: "Mechanizm stronicowania wykorzystujący wskaźnik wskazujący miejsce kontynuacji pobierania danych. Przy odpowiednim indeksowaniu zapewnia stabilniejsze i często wydajniejsze pobieranie dużych zbiorów niż paginacja oparta na numerze strony i OFFSET.",
        example:
          "API zwraca nextCursor, który klient przekazuje w kolejnym żądaniu, aby pobrać następne rekordy.",
      },
      {
        id: "connection-pooling",
        name: "Connection Pooling",
        desc: "Ponowne wykorzystywanie wcześniej utworzonych połączeń do zewnętrznych zasobów, takich jak bazy danych. Ogranicza koszt zestawiania połączeń i pozwala kontrolować ich liczbę.",
        example:
          "Aplikacja korzysta z puli 20 połączeń PostgreSQL zamiast tworzyć nowe połączenie dla każdego żądania.",
      },
      {
        id: "materialized-view",
        name: "Materialized View",
        desc: "Przechowuje wcześniej obliczony wynik zapytania lub projekcję danych, dzięki czemu kosztowne operacje odczytu nie muszą być wykonywane przy każdym żądaniu. Wymaga strategii odświeżania danych.",
        example:
          "Raport sprzedaży jest udostępniany z materializowanego widoku aktualizowanego cyklicznie.",
      },
      {
        id: "denormalization",
        name: "Denormalization (Denormalizacja)",
        desc: "Celowe powielanie lub łączenie danych w modelu przechowywania w celu przyspieszenia odczytów i ograniczenia liczby kosztownych operacji. Zwiększa jednak złożoność aktualizacji i utrzymywania spójności.",
        example:
          "Tabela raportowa przechowuje nazwę klienta razem z zamówieniem, aby uniknąć dodatkowego łączenia tabel podczas odczytu.",
      },
      {
        id: "lazy-initialization",
        name: "Lazy Initialization",
        desc: "Opóźnia utworzenie kosztownego obiektu lub zasobu do chwili jego pierwszego użycia. Ogranicza niepotrzebną inicjalizację, szczególnie gdy część funkcjonalności może nigdy nie zostać wykorzystana.",
        example:
          "Moduł generowania raportów tworzy kosztowny silnik PDF dopiero przy pierwszym żądaniu wygenerowania dokumentu.",
      },
    ],
  },
  {
    category: "22. Antywzorce programistyczne i architektoniczne",
    items: [
      {
        id: "god-object",
        name: "God Object",
        desc: "Obiekt przejmujący zbyt wiele odpowiedzialności i posiadający nadmierną wiedzę o różnych częściach systemu. Narusza zasadę pojedynczej odpowiedzialności i utrudnia testowanie, rozwój oraz utrzymanie kodu.",
        example:
          "Klasa ApplicationManager obsługuje logowanie, bazę danych, płatności, konfigurację, wysyłanie wiadomości i generowanie raportów.",
      },
      {
        id: "spaghetti-code",
        name: "Spaghetti Code",
        desc: "Kod o chaotycznej strukturze, w którym przepływ wykonania i zależności są trudne do zrozumienia. Często występują w nim nadmierne zagnieżdżenia, powtarzanie logiki i silne powiązania między komponentami.",
        example:
          "Jedna funkcja zawiera setki linii warunków i bezpośrednio modyfikuje stan wielu niezależnych modułów.",
      },
      {
        id: "big-ball-of-mud",
        name: "Big Ball of Mud",
        desc: "Antywzorzec architektoniczny opisujący system bez wyraźnych granic modułów i odpowiedzialności. Z czasem zależności stają się nieprzewidywalne, a każda zmiana może wpływać na wiele pozornie niezależnych elementów.",
        example:
          "Monolit, w którym moduły użytkowników, płatności i raportowania bezpośrednio korzystają z wewnętrznych szczegółów pozostałych modułów.",
      },
      {
        id: "golden-hammer",
        name: "Golden Hammer",
        desc: "Nadmierne wykorzystywanie jednego znanego narzędzia, technologii lub wzorca do rozwiązywania problemów, nawet gdy istnieją lepiej dopasowane rozwiązania.",
        example:
          "Każdy problem biznesowy jest rozwiązywany przez dodawanie kolejnych mikroserwisów, niezależnie od rzeczywistych potrzeb systemu.",
      },
      {
        id: "copy-paste-programming",
        name: "Copy-Paste Programming",
        desc: "Powielanie fragmentów kodu zamiast wydzielania wspólnej logiki lub odpowiednio zaprojektowanych abstrakcji. Prowadzi do rozbieżności implementacji i zwiększa koszt utrzymania.",
        example:
          "Ta sama logika walidacji adresu e-mail jest kopiowana do pięciu niezależnych kontrolerów.",
      },
      {
        id: "lava-flow",
        name: "Lava Flow",
        desc: "Pozostawianie w systemie nieużywanego, niejasnego lub przestarzałego kodu, którego nikt nie chce usunąć z obawy przed nieznanymi konsekwencjami. Zwiększa złożoność i utrudnia zrozumienie rzeczywistej architektury.",
        example:
          "Projekt zawiera stare klasy, konfiguracje i funkcje, których przeznaczenia nie zna już żaden członek zespołu.",
      },
      {
        id: "shotgun-surgery",
        name: "Shotgun Surgery",
        desc: "Sytuacja, w której pojedyncza zmiana wymagania wymusza modyfikację wielu rozproszonych miejsc w kodzie. Zwykle wskazuje na niewłaściwe rozmieszczenie odpowiedzialności lub brak odpowiedniej enkapsulacji.",
        example:
          "Zmiana sposobu naliczania podatku wymaga edycji kilkunastu niezależnych klas i kontrolerów.",
      },
      {
        id: "feature-envy",
        name: "Feature Envy",
        desc: "Antywzorzec, w którym metoda częściej korzysta z danych i funkcji innego obiektu niż z własnego stanu. Może wskazywać, że logika biznesowa została umieszczona w niewłaściwym miejscu.",
        example:
          "Klasa ReportService pobiera wiele pól z Order, samodzielnie analizuje je i wykonuje operacje, które powinny należeć do domeny zamówienia.",
      },
      {
        id: "anemic-domain-model",
        name: "Anemic Domain Model",
        desc: "Model domenowy składający się głównie z obiektów przechowujących dane, podczas gdy logika biznesowa znajduje się w zewnętrznych serwisach. Może prowadzić do rozproszenia reguł biznesowych i słabszej enkapsulacji.",
        example:
          "Order posiada wyłącznie gettery i settery, a wszystkie reguły dotyczące zmiany statusu znajdują się w dużym OrderService.",
      },
      {
        id: "premature-optimization",
        name: "Premature Optimization",
        desc: "Optymalizowanie kodu przed zidentyfikowaniem rzeczywistych problemów wydajnościowych. Może prowadzić do niepotrzebnej złożoności i utrudniać dalszy rozwój.",
        example:
          "Programista wprowadza skomplikowany mechanizm cache'owania, zanim sprawdzi, czy czas wykonania zapytania rzeczywiście stanowi problem.",
      },
      {
        id: "magic-numbers",
        name: "Magic Numbers",
        desc: "Umieszczanie w kodzie niezrozumiałych wartości liczbowych bez wyjaśnienia ich znaczenia. Utrudnia analizę logiki i zwiększa ryzyko przypadkowych błędów podczas zmian.",
        example:
          "Warunek if (age > 17) zostaje zastąpiony czytelniejszym porównaniem z nazwaną stałą LEGAL_ADULT_AGE.",
      },
      {
        id: "circular-dependency",
        name: "Circular Dependency",
        desc: "Zależność cykliczna występuje wtedy, gdy dwa lub więcej modułów bezpośrednio lub pośrednio zależy od siebie nawzajem. Utrudnia niezależne testowanie, kompilację i rozwój komponentów.",
        example:
          "UserService zależy od OrderService, a OrderService bezpośrednio zależy od UserService.",
      },
      {
        id: "spaghetti-architecture",
        name: "Spaghetti Architecture",
        desc: "Architektura bez jasno określonych granic, warstw i kierunków zależności. Poszczególne komponenty komunikują się w niekontrolowany sposób, powodując trudne do przewidzenia skutki zmian.",
        example:
          "Kontrolery bezpośrednio wykonują zapytania SQL, modyfikują modele domenowe i wywołują inne kontrolery.",
      },
      {
        id: "distributed-monolith",
        name: "Distributed Monolith",
        desc: "System złożony z wielu formalnie niezależnych usług, które w praktyce są silnie ze sobą powiązane. Wymaga skoordynowanych wdrożeń i synchronicznej dostępności wielu komponentów, nie zapewniając korzyści oczekiwanych od mikroserwisów.",
        example:
          "Każda zmiana w usłudze Orders wymaga jednoczesnego wdrożenia Payments i Customers, ponieważ wszystkie współdzielą silnie powiązane kontrakty.",
      },
      {
        id: "n-plus-one-query",
        name: "N+1 Query Problem",
        desc: "Problem wydajnościowy polegający na wykonaniu jednego zapytania pobierającego kolekcję danych, a następnie dodatkowego zapytania dla każdego elementu kolekcji. Powoduje niepotrzebny wzrost liczby operacji na bazie danych.",
        example:
          "Aplikacja pobiera 100 zamówień jednym zapytaniem, a następnie wykonuje osobne zapytanie o pozycje każdego zamówienia.",
      },
      {
        id: "callback-hell",
        name: "Callback Hell",
        desc: "Nadmierne zagnieżdżanie funkcji zwrotnych w kodzie asynchronicznym. Utrudnia czytanie, obsługę błędów i kontrolowanie kolejności wykonywania operacji.",
        example:
          "Kilka kolejnych operacji HTTP, walidacji i zapisu jest realizowanych przez wielopoziomowo zagnieżdżone callbacki.",
      },
      {
        id: "stringly-typed",
        name: "Stringly Typed",
        desc: "Nadmierne wykorzystywanie zwykłych łańcuchów znaków do reprezentowania wartości, które powinny mieć bardziej precyzyjne typy. Zwiększa ryzyko literówek, błędnych porównań i niepoprawnych wartości.",
        example:
          "Status zamówienia jest przekazywany jako dowolny string zamiast użycia enum lub dedykowanego typu domenowego.",
      },
      {
        id: "overengineering",
        name: "Overengineering",
        desc: "Nadmierne komplikowanie rozwiązania poprzez wprowadzanie niepotrzebnych abstrakcji, warstw, konfiguracji i mechanizmów. Zwiększa koszt utrzymania bez proporcjonalnej korzyści biznesowej.",
        example:
          "Prosta operacja odczytu ustawień otrzymuje kilka interfejsów, fabryk, adapterów i warstw pośrednich bez uzasadnionej potrzeby.",
      },
    ],
  },
  {
    category: "23. Zasady projektowania i dobre praktyki programistyczne",
    items: [
      {
        id: "dry",
        name: "DRY - Don't Repeat Yourself",
        desc: "Zasada unikania niepotrzebnego powielania wiedzy i reguł biznesowych w systemie. Jej celem jest utrzymywanie jednej odpowiedzialnej reprezentacji danego wymagania, a nie mechaniczne usuwanie każdego podobnego fragmentu kodu.",
        example:
          "Reguła obliczania podatku jest zdefiniowana w jednym miejscu i wykorzystywana przez różne moduły.",
      },
      {
        id: "kiss",
        name: "KISS - Keep It Simple",
        desc: "Zasada preferowania możliwie prostych rozwiązań, które spełniają rzeczywiste wymagania. Ogranicza zbędną złożoność i ułatwia zrozumienie oraz utrzymanie kodu.",
        example:
          "Zamiast budować rozbudowany system konfiguracji dla dwóch wariantów zachowania, aplikacja wykorzystuje prosty i czytelny warunek.",
      },
      {
        id: "yagni",
        name: "YAGNI - You Aren't Gonna Need It",
        desc: "Zasada unikania implementowania funkcjonalności, które nie są obecnie wymagane i nie mają wystarczającego uzasadnienia. Pozwala ograniczyć przedwczesne projektowanie i zbędne mechanizmy.",
        example:
          "Aplikacja nie otrzymuje systemu pluginów tylko dlatego, że być może kiedyś pojawi się potrzeba ich obsługi.",
      },
      {
        id: "separation-of-concerns",
        name: "Separation of Concerns",
        desc: "Zasada rozdzielania różnych obszarów odpowiedzialności na niezależne części systemu. Każdy komponent powinien koncentrować się na określonym aspekcie działania aplikacji.",
        example:
          "Warstwa HTTP odpowiada za komunikację, warstwa aplikacyjna za realizację przypadków użycia, a warstwa domenowa za reguły biznesowe.",
      },
      {
        id: "composition-over-inheritance",
        name: "Composition over Inheritance",
        desc: "Preferowanie składania obiektów z mniejszych komponentów zamiast budowania rozbudowanych hierarchii dziedziczenia. Zwiększa elastyczność i pozwala zmieniać zachowanie poprzez wymianę zależności.",
        example:
          "Samochód korzysta z niezależnych komponentów Engine i Transmission zamiast dziedziczyć zachowanie z rozbudowanej hierarchii pojazdów.",
      },
      {
        id: "law-of-demeter",
        name: "Law of Demeter",
        desc: "Zasada ograniczania wiedzy obiektu o strukturze innych obiektów. Komponent powinien komunikować się przede wszystkim z bezpośrednimi zależnościami, zamiast przechodzić przez długie łańcuchy obiektów.",
        example:
          "Zamiast order.getCustomer().getAddress().getCity() domena udostępnia odpowiednio zaprojektowaną metodę pobierającą potrzebną informację.",
      },
      {
        id: "tell-dont-ask",
        name: "Tell, Don't Ask",
        desc: "Zasada zachęcająca do przekazywania obiektom poleceń wykonania operacji zamiast pobierania ich wewnętrznego stanu i samodzielnego podejmowania decyzji. Pomaga zachować logikę blisko danych, których dotyczy.",
        example:
          "Zamiast sprawdzać status zamówienia i później zmieniać go z zewnątrz, aplikacja wywołuje order.confirm().",
      },
      {
        id: "fail-fast",
        name: "Fail Fast",
        desc: "Zasada szybkiego wykrywania i zgłaszania nieprawidłowych warunków, zamiast pozwalania na kontynuowanie operacji z niepoprawnym stanem. Ułatwia diagnozowanie problemów i ogranicza ich propagację.",
        example:
          "Funkcja waliduje wymagane argumenty na początku działania i natychmiast zwraca kontrolowany błąd, gdy dane są niepoprawne.",
      },
      {
        id: "principle-of-least-knowledge",
        name: "Principle of Least Knowledge",
        desc: "Zasada ograniczania ilości informacji, które komponent musi znać o innych częściach systemu. Jest blisko związana z Law of Demeter i wspiera luźne powiązanie komponentów.",
        example:
          "Moduł zamówień korzysta z publicznego kontraktu Payments, nie znając wewnętrznej struktury implementacji płatności.",
      },
      {
        id: "principle-of-least-astonishment",
        name: "Principle of Least Astonishment",
        desc: "Zasada projektowania zachowań i interfejsów w sposób zgodny z rozsądnymi oczekiwaniami użytkowników oraz programistów. Nazwy metod, argumenty i efekty operacji powinny być przewidywalne.",
        example:
          "Metoda getUser pobiera użytkownika, a nie modyfikuje jego danych ani nie usuwa rekordu.",
      },
      {
        id: "encapsulation",
        name: "Encapsulation (Enkapsulacja)",
        desc: "Zasada ukrywania wewnętrznego stanu obiektu i udostępniania kontrolowanych operacji umożliwiających korzystanie z jego funkcjonalności. Chroni niezmienniki obiektu i ogranicza niekontrolowane modyfikacje.",
        example:
          "BankAccount nie udostępnia bezpośredniej modyfikacji salda, lecz oferuje metody deposit i withdraw.",
      },
      {
        id: "information-hiding",
        name: "Information Hiding",
        desc: "Zasada ukrywania szczegółów implementacyjnych modułu przed pozostałymi częściami systemu. Pozwala zmieniać wewnętrzną implementację bez konieczności modyfikowania wszystkich jej użytkowników.",
        example:
          "Moduł repozytorium ukrywa sposób komunikacji z PostgreSQL i udostępnia jedynie metody wynikające z jego kontraktu.",
      },
      {
        id: "explicit-over-implicit",
        name: "Explicit over Implicit",
        desc: "Preferowanie jawnego określania zależności, konfiguracji i zachowań zamiast polegania na ukrytych konwencjach lub nieoczywistych efektach ubocznych. Ułatwia analizę, debugowanie i utrzymanie aplikacji.",
        example:
          "Konstruktor otrzymuje wymagane zależności przez Dependency Injection zamiast pobierać je z globalnego kontenera.",
      },
      {
        id: "least-privilege",
        name: "Principle of Least Privilege",
        desc: "Zasada przyznawania użytkownikom, usługom i procesom wyłącznie tych uprawnień, które są niezbędne do wykonania ich zadań. Ogranicza potencjalne skutki błędów i naruszeń bezpieczeństwa.",
        example:
          "Worker przetwarzający powiadomienia ma dostęp do kolejki wiadomości, ale nie posiada uprawnień do modyfikowania danych płatniczych.",
      },
      {
        id: "single-level-of-abstraction",
        name: "Single Level of Abstraction",
        desc: "Zasada utrzymywania podobnego poziomu abstrakcji w obrębie jednej funkcji lub metody. Pomaga oddzielić logikę wysokopoziomową od szczegółów technicznych i poprawia czytelność kodu.",
        example:
          "Metoda placeOrder opisuje kolejne etapy realizacji zamówienia, a szczegóły zapisu do bazy znajdują się w osobnej metodzie repozytorium.",
      },
    ],
  },
];

