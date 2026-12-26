export const DATABASES_DATA = [
  {
    category: "Database Fundamentals",
    items: [
      {
        id: "databases-database",
        name: "Database",
        desc: "Zorganizowany zbiór trwałych danych utrzymywanych tak, aby można je było wyszukiwać, zmieniać i chronić. W odróżnieniu od pojedynczego pliku baza zwykle wspiera współbieżny dostęp i kontrolę integralności.",
        example:
          "Sklep przechowuje produkty, klientów i zamówienia w jednej bazie, zamiast w niezależnych arkuszach.",
        difficulty: "beginner",
        tags: ["database", "fundamentals", "data"],
        relatedIds: ["databases-dbms", "databases-schema"],
      },
      {
        id: "databases-dbms",
        name: "DBMS",
        desc: "Database Management System to oprogramowanie zarządzające bazami: wykonuje zapytania, kontroluje dostęp, transakcje, kopie zapasowe i współbieżność. PostgreSQL i SQLite są DBMS-ami, a sama baza to zarządzany przez nie zbiór danych.",
        example:
          "Aplikacja wysyła SQL do PostgreSQL, który sprawdza uprawnienia i wykonuje zapytanie na właściwej bazie.",
        difficulty: "beginner",
        tags: ["database", "dbms", "fundamentals"],
        relatedIds: [
          "databases-database",
          "databases-postgresql",
          "databases-sqlite",
        ],
      },
      {
        id: "databases-relational-database",
        name: "Relational Database",
        desc: "Baza relacyjna organizuje dane w tabelach i łączy rekordy za pomocą kluczy oraz relacji. Schemat i ograniczenia pomagają utrzymać spójność, a SQL służy do odczytu i modyfikacji.",
        example:
          "Tabela orders przechowuje customer_id jako klucz obcy do tabeli customers.",
        difficulty: "beginner",
        tags: ["database", "relational", "sql"],
        relatedIds: [
          "databases-tables-rows-columns",
          "databases-foreign-key",
          "databases-sql",
        ],
      },
      {
        id: "databases-tables-rows-columns",
        name: "Tables, Rows and Columns",
        desc: "Tabela grupuje rekordy jednego rodzaju; wiersz opisuje pojedynczy rekord, a kolumna jego atrybut. Jedna kolumna ma określony typ, dzięki czemu struktura danych jest czytelna dla DBMS.",
        example:
          "W customers wiersz to jeden klient, a kolumny customer_id, email i created_at opisują jego pola.",
        difficulty: "beginner",
        tags: ["database", "relational", "schema"],
        relatedIds: [
          "databases-relational-database",
          "databases-schema",
          "databases-primary-key",
        ],
      },
      {
        id: "databases-primary-key",
        name: "Primary Key",
        desc: "Klucz główny jednoznacznie identyfikuje każdy wiersz tabeli i nie może być pusty ani powtórzony. Stabilny identyfikator jest bezpieczniejszy od nazwy lub adresu e-mail, które mogą się zmieniać.",
        example:
          "customers.customer_id jest PRIMARY KEY, a aplikacja używa go do otwierania profilu konkretnego klienta.",
        difficulty: "beginner",
        tags: ["database", "keys", "integrity"],
        relatedIds: [
          "databases-foreign-key",
          "databases-constraints",
          "databases-tables-rows-columns",
        ],
      },
      {
        id: "databases-foreign-key",
        name: "Foreign Key",
        desc: "Klucz obcy wymusza, aby wartość kolumny wskazywała istniejący rekord w innej lub tej samej tabeli. Chroni spójność relacji; nie jest tym samym co indeks, choć DBMS może wymagać indeksu dla wydajności.",
        example:
          "orders.customer_id REFERENCES customers(customer_id) uniemożliwia zapis zamówienia dla nieistniejącego klienta.",
        difficulty: "beginner",
        tags: ["database", "keys", "integrity", "relationships"],
        relatedIds: [
          "databases-primary-key",
          "databases-referential-integrity",
          "databases-relationships",
        ],
      },
      {
        id: "databases-constraints",
        name: "Constraints",
        desc: "Ograniczenia to reguły sprawdzane przez DBMS przy zapisie danych, m.in. NOT NULL, UNIQUE, CHECK, PRIMARY KEY i FOREIGN KEY. Umieszczenie reguł w schemacie chroni integralność także wtedy, gdy zapisują różne aplikacje.",
        example:
          "CHECK (quantity > 0) odrzuca pozycję zamówienia z zerową lub ujemną liczbą sztuk.",
        difficulty: "beginner",
        tags: ["database", "integrity", "schema"],
        relatedIds: [
          "databases-primary-key",
          "databases-foreign-key",
          "databases-data-types",
        ],
      },
      {
        id: "databases-data-types",
        name: "Data Types",
        desc: "Typ kolumny określa dopuszczalne wartości, ich reprezentację i dostępne operacje. Dobór typu wpływa na poprawność porównań i zużycie miejsca; daty czy kwoty nie powinny być bez potrzeby zapisane jako tekst.",
        example:
          "price NUMERIC(10,2) przechowuje kwoty dziesiętne dokładniej niż FLOAT, a created_at jako TIMESTAMP.",
        difficulty: "beginner",
        tags: ["database", "schema", "data"],
        relatedIds: ["databases-schema", "databases-constraints"],
      },
      {
        id: "databases-schema",
        name: "Schema",
        desc: "Schemat opisuje strukturę bazy: tabele, kolumny, typy, ograniczenia, widoki i inne obiekty. Migracje zmieniają schemat w kontrolowany sposób, aby wersje aplikacji i bazy pozostawały zgodne.",
        example:
          "Migracja dodaje nullable kolumnę phone, uzupełnia dane, a dopiero potem wprowadza ograniczenie NOT NULL.",
        difficulty: "beginner",
        tags: ["database", "schema", "migrations"],
        relatedIds: [
          "databases-tables-rows-columns",
          "databases-data-types",
          "databases-views",
        ],
      },
      {
        id: "databases-crud",
        name: "CRUD",
        desc: "CRUD to cztery podstawowe operacje na danych: Create, Read, Update i Delete. W relacyjnej bazie odpowiadają im zwykle INSERT, SELECT, UPDATE i DELETE, choć API może udostępniać je pod innymi metodami.",
        example:
          "Endpoint tworzy zamówienie przez INSERT, pokazuje je przez SELECT, zmienia adres przez UPDATE i anuluje przez DELETE lub status.",
        difficulty: "beginner",
        tags: ["database", "sql", "fundamentals"],
        relatedIds: [
          "databases-insert",
          "databases-select",
          "databases-update",
          "databases-delete",
        ],
      },
    ],
  },
  {
    category: "SQL",
    items: [
      {
        id: "databases-sql",
        name: "SQL",
        desc: "Structured Query Language służy do definiowania, odczytywania i zmiany danych w relacyjnych DBMS-ach. Standard SQL ma dialekty zależne od produktu, dlatego nie każda funkcja działa identycznie w PostgreSQL, MySQL i SQLite.",
        example:
          "SELECT name FROM customers WHERE active = TRUE; pobiera nazwy aktywnych klientów.",
        difficulty: "beginner",
        tags: ["database", "sql", "query"],
        relatedIds: [
          "databases-select",
          "databases-relational-database",
          "databases-postgresql",
        ],
      },
      {
        id: "databases-select",
        name: "SELECT",
        desc: "SELECT odczytuje wybrane kolumny i wiersze, opcjonalnie łącząc tabele, filtrując i agregując dane. Jawne wskazanie potrzebnych kolumn ogranicza transfer i ułatwia utrzymanie zapytania.",
        example:
          "SELECT customer_id, email FROM customers WHERE active = TRUE; zwraca tylko pola aktywnych klientów.",
        difficulty: "beginner",
        tags: ["database", "sql", "read"],
        relatedIds: ["databases-where", "databases-join", "databases-crud"],
      },
      {
        id: "databases-insert",
        name: "INSERT",
        desc: "INSERT dodaje nowe wiersze. Podawanie nazw kolumn chroni zapytanie przed zmianą kolejności pól w tabeli i pozwala pominąć kolumny z wartościami domyślnymi.",
        example:
          "INSERT INTO customers (email) VALUES ('a@example.test') RETURNING customer_id; dodaje klienta i zwraca jego klucz.",
        difficulty: "beginner",
        tags: ["database", "sql", "write"],
        relatedIds: [
          "databases-crud",
          "databases-constraints",
          "databases-transactions",
        ],
      },
      {
        id: "databases-update",
        name: "UPDATE",
        desc: "UPDATE zmienia wartości w istniejących wierszach. Brak WHERE może zmodyfikować wszystkie wiersze tabeli, dlatego warunek i kontrola liczby zmienionych rekordów są krytyczne.",
        example:
          "UPDATE orders SET status = 'shipped' WHERE order_id = 42; zmienia status tylko jednego zamówienia.",
        difficulty: "beginner",
        tags: ["database", "sql", "write"],
        relatedIds: [
          "databases-where",
          "databases-crud",
          "databases-transactions",
        ],
      },
      {
        id: "databases-delete",
        name: "DELETE",
        desc: "DELETE usuwa wiersze spełniające warunek WHERE; bez niego usuwa wszystkie wiersze, ale nie samą tabelę. TRUNCATE ma inną semantykę i często służy do szybkiego opróżnienia całej tabeli.",
        example:
          "DELETE FROM sessions WHERE expires_at < CURRENT_TIMESTAMP; usuwa tylko wygasłe sesje.",
        difficulty: "beginner",
        tags: ["database", "sql", "write"],
        relatedIds: [
          "databases-where",
          "databases-crud",
          "databases-constraints",
        ],
      },
      {
        id: "databases-where",
        name: "WHERE",
        desc: "WHERE filtruje wiersze przed grupowaniem i obliczaniem wyników. Dla warunków agregujących używa się HAVING; poprawny warunek WHERE może również ograniczyć ilość pracy DBMS.",
        example:
          "SELECT * FROM orders WHERE status = 'open' AND created_at >= DATE '2026-01-01'; wybiera bieżące otwarte zamówienia.",
        difficulty: "beginner",
        tags: ["database", "sql", "filtering"],
        relatedIds: [
          "databases-select",
          "databases-having",
          "databases-query-optimization",
        ],
      },
      {
        id: "databases-order-by",
        name: "ORDER BY",
        desc: "ORDER BY porządkuje wynik zapytania według jednej lub wielu kolumn. Bez jawnego sortowania kolejność rekordów nie jest gwarantowana, nawet jeśli zwykle wygląda stabilnie.",
        example:
          "SELECT name FROM products ORDER BY price DESC, name ASC; sortuje od najdroższych, a remisy alfabetycznie.",
        difficulty: "beginner",
        tags: ["database", "sql", "sorting"],
        relatedIds: [
          "databases-select",
          "databases-indexes",
          "databases-window-functions",
        ],
      },
      {
        id: "databases-group-by",
        name: "GROUP BY",
        desc: "GROUP BY dzieli wiersze na grupy, dla których można policzyć agregaty takie jak COUNT, SUM czy AVG. Kolumny nieagregowane w SELECT muszą zwykle należeć do grupowania.",
        example:
          "SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id; liczy zamówienia każdego klienta.",
        difficulty: "intermediate",
        tags: ["database", "sql", "aggregation"],
        relatedIds: [
          "databases-having",
          "databases-window-functions",
          "databases-select",
        ],
      },
      {
        id: "databases-having",
        name: "HAVING",
        desc: "HAVING filtruje grupy po wykonaniu GROUP BY i obliczeniu agregatów. WHERE filtruje pojedyncze wiersze wcześniej, dlatego często oba warunki można i warto stosować razem.",
        example:
          "SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id HAVING COUNT(*) >= 5; pokazuje klientów z co najmniej pięcioma zamówieniami.",
        difficulty: "intermediate",
        tags: ["database", "sql", "aggregation", "filtering"],
        relatedIds: ["databases-group-by", "databases-where"],
      },
      {
        id: "databases-join",
        name: "JOIN",
        desc: "JOIN łączy wiersze z tabel według warunku relacji. INNER zwraca dopasowane pary, LEFT zachowuje wszystkie wiersze lewej tabeli; błędny warunek może zwielokrotnić wynik.",
        example:
          "SELECT o.order_id, c.email FROM orders o JOIN customers c ON c.customer_id = o.customer_id; łączy zamówienie z klientem.",
        difficulty: "intermediate",
        tags: ["database", "sql", "relationships"],
        relatedIds: [
          "databases-foreign-key",
          "databases-relationships",
          "databases-query-optimization",
        ],
      },
      {
        id: "databases-subqueries",
        name: "Subqueries",
        desc: "Podzapytanie to zapytanie zagnieżdżone użyte jako wartość, źródło wierszy lub warunek. Często da się je zastąpić JOIN-em albo CTE; czytelność i plan wykonania decydują, która forma jest lepsza.",
        example:
          "SELECT name FROM products WHERE price > (SELECT AVG(price) FROM products); wybiera produkty droższe od średniej.",
        difficulty: "intermediate",
        tags: ["database", "sql", "query"],
        relatedIds: [
          "databases-cte",
          "databases-query-planner",
          "databases-select",
        ],
      },
      {
        id: "databases-cte",
        name: "CTE",
        desc: "Common Table Expression zapisuje nazwany, tymczasowy wynik zapytania w klauzuli WITH. CTE poprawia czytelność złożonego SQL i może być rekurencyjne; nie zawsze oznacza materializację ani szybsze wykonanie.",
        example:
          "WITH totals AS (SELECT customer_id, SUM(amount) total FROM orders GROUP BY customer_id) SELECT * FROM totals WHERE total > 1000;",
        difficulty: "intermediate",
        tags: ["database", "sql", "query"],
        relatedIds: [
          "databases-subqueries",
          "databases-group-by",
          "databases-query-planner",
        ],
      },
      {
        id: "databases-views",
        name: "Views",
        desc: "Widok zapisuje definicję zapytania jako wirtualną tabelę, upraszczając dostęp lub ukrywając część kolumn. Zwykły view zazwyczaj nie przechowuje wyników; materialized view utrwala je i wymaga odświeżania.",
        example:
          "Widok public_customer pokazuje tylko nazwę i status konta, nie ujawniając adresu ani danych rozliczeniowych.",
        difficulty: "intermediate",
        tags: ["database", "sql", "schema", "security"],
        relatedIds: ["databases-schema", "databases-select"],
      },
      {
        id: "databases-stored-procedures",
        name: "Stored Procedures",
        desc: "Procedura składowana to kod wykonywany przez DBMS, często do złożonych operacji blisko danych. Może ograniczyć liczbę rund sieciowych, ale wiąże część logiki z dialektem i cyklem wdrażania bazy.",
        example:
          "Procedura księguje płatność i aktualizuje saldo w jednej transakcji po walidacji identyfikatora.",
        difficulty: "advanced",
        tags: ["database", "sql", "procedures"],
        relatedIds: ["databases-triggers", "databases-transactions"],
      },
      {
        id: "databases-triggers",
        name: "Triggers",
        desc: "Trigger uruchamia się automatycznie przy zdarzeniu takim jak INSERT, UPDATE lub DELETE. Przydatny do audytu i reguł wymaganych przy każdym zapisie, lecz ukryte efekty mogą utrudniać debugowanie.",
        example:
          "Trigger zapisuje do audit_log poprzednią i nową wartość statusu konta przy każdej zmianie.",
        difficulty: "advanced",
        tags: ["database", "sql", "automation"],
        relatedIds: ["databases-stored-procedures", "databases-transactions"],
      },
      {
        id: "databases-window-functions",
        name: "Window Functions",
        desc: "Funkcja okna oblicza wartość dla wiersza na podstawie powiązanego zestawu wierszy, nie zwijając ich jak GROUP BY. OVER określa partycję i kolejność, a ROW_NUMBER, LAG i SUM są częstymi przykładami.",
        example:
          "ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at DESC) numeruje zamówienia klienta od najnowszego.",
        difficulty: "advanced",
        tags: ["database", "sql", "analytics"],
        relatedIds: ["databases-order-by", "databases-group-by"],
      },
    ],
  },
  {
    category: "Database Design",
    items: [
      {
        id: "databases-entity-relationship-model",
        name: "Entity Relationship Model",
        desc: "Model encji i relacji opisuje dane domeny jako obiekty, ich atrybuty i powiązania przed implementacją tabel. Pomaga uzgodnić pojęcia biznesowe i ujawnić wymagane ograniczenia.",
        example:
          "Model sklepu opisuje Customer składającego wiele Order, z których każdy zawiera pozycje OrderItem.",
        difficulty: "beginner",
        tags: ["database", "design", "modeling"],
        relatedIds: [
          "databases-erd",
          "databases-relationships",
          "databases-schema",
        ],
      },
      {
        id: "databases-erd",
        name: "ERD",
        desc: "Entity Relationship Diagram to diagram encji, atrybutów i relacji, często z oznaczeniem liczności. ERD jest wizualizacją modelu; nie jest samą bazą ani gotowym schematem SQL.",
        example:
          "ERD pokazuje customer 1—N orders oraz klucz customer_id w tabeli orders.",
        difficulty: "beginner",
        tags: ["database", "design", "diagram"],
        relatedIds: [
          "databases-entity-relationship-model",
          "databases-cardinality",
        ],
      },
      {
        id: "databases-normalization",
        name: "Normalization",
        desc: "Normalizacja porządkuje tabele, aby ograniczyć duplikację i anomalie wstawiania, aktualizacji oraz usuwania. Nie oznacza maksymalnego rozdrobnienia za wszelką cenę; model musi nadal odpowiadać zapytaniom i wymaganiom.",
        example:
          "Dane adresu dostawcy przechowuje się w tabeli supplier, zamiast kopiować je do każdego produktu.",
        difficulty: "intermediate",
        tags: ["database", "design", "normalization"],
        relatedIds: [
          "databases-1nf-2nf-3nf",
          "databases-bcnf",
          "databases-denormalization",
        ],
      },
      {
        id: "databases-1nf-2nf-3nf",
        name: "1NF, 2NF, 3NF",
        desc: "Postacie normalne opisują warunki ograniczające powtarzalne grupy i zależności danych. 1NF wymaga wartości atomowych, 2NF usuwa częściowe zależności od klucza złożonego, a 3NF eliminuje zależności przechodnie atrybutów niekluczowych.",
        example:
          "Jeśli nazwa produktu zależy tylko od product_id w kluczu (order_id, product_id), przenieś ją do tabeli products, by uniknąć częściowej zależności.",
        difficulty: "advanced",
        tags: ["database", "design", "normalization"],
        relatedIds: ["databases-normalization", "databases-bcnf"],
      },
      {
        id: "databases-bcnf",
        name: "BCNF",
        desc: "Boyce–Codd Normal Form wymaga, by każda nietrywialna zależność funkcyjna miała po lewej stronie nadklucz. Jest silniejsza od 3NF i może usunąć anomalie, które 3NF dopuszcza, czasem kosztem zachowania zależności w pojedynczej tabeli.",
        example:
          "Dla relacji student–kurs–prowadzący, w której każdy prowadzący uczy jednego kursu, rozdziel tabele zgodnie z zależnościami kluczy.",
        difficulty: "advanced",
        tags: ["database", "design", "normalization"],
        relatedIds: ["databases-normalization", "databases-1nf-2nf-3nf"],
      },
      {
        id: "databases-denormalization",
        name: "Denormalization",
        desc: "Denormalizacja celowo przechowuje wyliczone lub powtórzone dane, aby ograniczyć koszt odczytu lub liczbę JOIN-ów. Wymaga strategii aktualizacji, bo kopie mogą się rozjechać.",
        example:
          "Raport przechowuje dzienny total_order_value jako agregat odświeżany po zaksięgowaniu zamówień.",
        difficulty: "intermediate",
        tags: ["database", "design", "performance"],
        relatedIds: ["databases-normalization", "databases-query-optimization"],
      },
      {
        id: "databases-relationships",
        name: "Relationships",
        desc: "Relacja opisuje powiązanie rekordów: jeden-do-jednego, jeden-do-wielu lub wiele-do-wielu. Klucze obce realizują ją w schemacie relacyjnym, a relacja wiele-do-wielu wymaga zwykle tabeli łącznikowej.",
        example:
          "Tabela enrollment łączy students i courses, ponieważ student może zapisać się na wiele kursów i kurs ma wielu studentów.",
        difficulty: "beginner",
        tags: ["database", "design", "relationships"],
        relatedIds: [
          "databases-cardinality",
          "databases-foreign-key",
          "databases-erd",
        ],
      },
      {
        id: "databases-cardinality",
        name: "Cardinality",
        desc: "Kardynalność określa liczbę elementów po obu stronach relacji, np. 1:1, 1:N lub N:M. W diagramie modeluje ograniczenie biznesowe, a nie wielkość tabeli.",
        example:
          "Jeden użytkownik może mieć wiele sesji, ale każda sesja należy do dokładnie jednego użytkownika (1:N).",
        difficulty: "beginner",
        tags: ["database", "design", "relationships"],
        relatedIds: ["databases-relationships", "databases-erd"],
      },
      {
        id: "databases-referential-integrity",
        name: "Referential Integrity",
        desc: "Integralność referencyjna zapewnia, że powiązania między rekordami nie wskazują na brakujące dane. Realizują ją klucze obce i reguły ON DELETE/ON UPDATE, a nie wyłącznie kontrola w kodzie aplikacji.",
        example:
          "ON DELETE RESTRICT blokuje usunięcie klienta, który nadal ma zamówienia wymagające zachowania.",
        difficulty: "intermediate",
        tags: ["database", "integrity", "relationships"],
        relatedIds: ["databases-foreign-key", "databases-constraints"],
      },
    ],
  },
  {
    category: "Transactions and Concurrency",
    items: [
      {
        id: "databases-acid",
        name: "ACID",
        desc: "ACID opisuje właściwości transakcji: atomowość, spójność, izolację i trwałość. To model gwarancji transakcyjnych, a nie oznaczenie konkretnego poziomu izolacji ani obietnica odporności na każdą awarię konfiguracji.",
        example:
          "Przelew obciąża jedno konto i uznaje drugie w jednej transakcji; błąd powoduje rollback obu zmian.",
        difficulty: "intermediate",
        tags: ["database", "transactions", "reliability"],
        relatedIds: [
          "databases-transactions",
          "databases-isolation-levels",
          "databases-backup-recovery",
        ],
      },
      {
        id: "databases-transactions",
        name: "Transactions",
        desc: "Transakcja grupuje operacje, które DBMS zatwierdza razem przez COMMIT albo wycofuje przez ROLLBACK. Granice transakcji powinny obejmować logicznie spójny zapis i nie pozostawać otwarte dłużej niż potrzeba.",
        example:
          "BEGIN; UPDATE accounts SET balance = balance - 50 WHERE id = 1; UPDATE accounts SET balance = balance + 50 WHERE id = 2; COMMIT;",
        difficulty: "intermediate",
        tags: ["database", "transactions", "sql"],
        relatedIds: [
          "databases-acid",
          "databases-locking",
          "databases-optimistic-concurrency",
        ],
      },
      {
        id: "databases-isolation-levels",
        name: "Isolation Levels",
        desc: "Poziom izolacji reguluje, jakie współbieżne zmiany transakcja może zaobserwować. Wyższa izolacja ogranicza anomalie, lecz może zwiększyć blokowanie lub liczbę ponowień; dokładne gwarancje zależą od DBMS.",
        example:
          "Raport wymagający spójnego obrazu wielu odczytów może użyć REPEATABLE READ zamiast domyślnego READ COMMITTED.",
        difficulty: "advanced",
        tags: ["database", "transactions", "concurrency"],
        relatedIds: [
          "databases-dirty-read",
          "databases-non-repeatable-read",
          "databases-phantom-read",
          "databases-mvcc",
        ],
      },
      {
        id: "databases-dirty-read",
        name: "Dirty Read",
        desc: "Brudny odczyt występuje, gdy transakcja widzi niezacommitowaną zmianę innej transakcji, która może później zostać wycofana. READ COMMITTED zapobiega tej anomalii w typowych implementacjach SQL.",
        example:
          "Raport odczytuje saldo po niezatwierdzonym UPDATE; pierwsza transakcja robi ROLLBACK, więc raport zobaczył wartość, która nigdy nie została utrwalona.",
        difficulty: "advanced",
        tags: ["database", "transactions", "isolation"],
        relatedIds: ["databases-isolation-levels", "databases-transactions"],
      },
      {
        id: "databases-non-repeatable-read",
        name: "Non-repeatable Read",
        desc: "Niepowtarzalny odczyt to różna wartość tego samego wiersza odczytana ponownie w jednej transakcji, ponieważ inna transakcja zatwierdziła jego zmianę. Dotyczy konkretnego rekordu, w przeciwieństwie do phantom read dotyczącego zbioru wyników.",
        example:
          "Transakcja odczytuje cenę 10, inna zatwierdza cenę 12, a kolejny SELECT pierwszej transakcji zwraca 12.",
        difficulty: "advanced",
        tags: ["database", "transactions", "isolation"],
        relatedIds: ["databases-isolation-levels", "databases-phantom-read"],
      },
      {
        id: "databases-phantom-read",
        name: "Phantom Read",
        desc: "Phantom read zachodzi, gdy powtórne zapytanie z tym samym predykatem zwraca inny zbiór wierszy z powodu zatwierdzonego INSERT lub DELETE innej transakcji. W zależności od DBMS zapobiega mu serializable isolation lub blokowanie zakresu.",
        example:
          "Transakcja liczy zamówienia z kwotą >100; między odczytami inna transakcja dodaje pasujący rekord, więc wynik COUNT się zmienia.",
        difficulty: "advanced",
        tags: ["database", "transactions", "isolation"],
        relatedIds: [
          "databases-isolation-levels",
          "databases-non-repeatable-read",
        ],
      },
      {
        id: "databases-deadlock",
        name: "Deadlock",
        desc: "Zakleszczenie powstaje, gdy transakcje czekają cyklicznie na zasoby zablokowane przez siebie nawzajem. DBMS zwykle wykrywa cykl, przerywa jedną transakcję i wymaga od aplikacji obsługi błędu lub ponowienia.",
        example:
          "Transakcja A blokuje konto 1 i czeka na 2, a B blokuje 2 i czeka na 1; zapisuj rekordy w stałej kolejności, by zmniejszyć ryzyko.",
        difficulty: "advanced",
        tags: ["database", "transactions", "concurrency"],
        relatedIds: [
          "databases-locking",
          "databases-transactions",
          "operating-systems-deadlock",
        ],
      },
      {
        id: "databases-locking",
        name: "Locking",
        desc: "Blokady koordynują równoczesny dostęp do wierszy lub innych zasobów, chroniąc zapis przed konfliktami. Blokada pesymistyczna zakłada konflikt i rezerwuje zasób; zbyt szerokie lub długie blokady obniżają współbieżność.",
        example:
          "SELECT ... FOR UPDATE blokuje wskazane wiersze rachunku, zanim transakcja obliczy i zapisze nowe saldo.",
        difficulty: "advanced",
        tags: ["database", "transactions", "concurrency"],
        relatedIds: [
          "databases-deadlock",
          "databases-isolation-levels",
          "databases-mvcc",
        ],
      },
      {
        id: "databases-optimistic-concurrency",
        name: "Optimistic Concurrency",
        desc: "Kontrola optymistyczna pozwala wielu czytelnikom pracować bez blokowania, a konflikt wykrywa przy zapisie przez wersję lub znacznik czasu. Dobrze działa przy rzadkich konfliktach; aplikacja musi obsłużyć nieudaną aktualizację.",
        example:
          "UPDATE documents SET body = ?, version = version + 1 WHERE id = ? AND version = 7; zero zmienionych wierszy oznacza konflikt.",
        difficulty: "intermediate",
        tags: ["database", "transactions", "concurrency"],
        relatedIds: [
          "databases-transactions",
          "databases-locking",
          "databases-mvcc",
        ],
      },
      {
        id: "databases-mvcc",
        name: "MVCC",
        desc: "Multi-Version Concurrency Control utrzymuje wersje rekordów, dzięki czemu czytelnicy często nie blokują zapisujących. MVCC nie usuwa wszystkich konfliktów ani kosztów: stare wersje trzeba sprzątać, a zapisy nadal mogą się blokować.",
        example:
          "Czytelnik kontynuuje zapytanie na spójnym snapshotcie, gdy inna transakcja zapisuje nową wersję wiersza.",
        difficulty: "advanced",
        tags: ["database", "transactions", "concurrency"],
        relatedIds: [
          "databases-isolation-levels",
          "databases-locking",
          "databases-optimistic-concurrency",
        ],
      },
    ],
  },
  {
    category: "Indexing and Performance",
    items: [
      {
        id: "databases-indexes",
        name: "Indexes",
        desc: "Indeks jest dodatkową strukturą danych, która przyspiesza wyszukiwanie lub sortowanie, ale zajmuje miejsce i zwiększa koszt INSERT, UPDATE i DELETE. Indeks warto dobierać do rzeczywistych zapytań i potwierdzać planem.",
        example:
          "CREATE INDEX idx_orders_customer ON orders(customer_id); pomaga znaleźć zamówienia danego klienta.",
        difficulty: "intermediate",
        tags: ["database", "performance", "index"],
        relatedIds: [
          "databases-b-tree",
          "databases-composite-index",
          "databases-query-planner",
          "databases-query-optimization",
        ],
      },
      {
        id: "databases-b-tree",
        name: "B-Tree",
        desc: "B-tree to zrównoważone drzewo indeksu utrzymujące klucze w porządku, efektywne dla równości, zakresów i sortowania. Jest typowym wyborem domyślnym; nie każda operacja, np. dowolne dopasowanie podciągu, skorzysta z niego.",
        example:
          "Indeks B-tree na created_at obsługuje zakres dat i ORDER BY created_at DESC.",
        difficulty: "advanced",
        tags: ["database", "index", "data-structure"],
        relatedIds: ["databases-indexes", "databases-query-planner"],
      },
      {
        id: "databases-hash-index",
        name: "Hash Index",
        desc: "Indeks haszujący kieruje dokładną wartość do wpisów, ale zwykle nie zapewnia kolejności dla zakresów i sortowania. Jego obsługa i przewaga wydajnościowa zależą od silnika, więc należy sprawdzić dokumentację DBMS.",
        example:
          "Indeks hash może wspierać wyszukiwanie session_token = ?, lecz nie zapytanie token > ?.",
        difficulty: "advanced",
        tags: ["database", "index", "hashing"],
        relatedIds: ["databases-indexes", "databases-b-tree"],
      },
      {
        id: "databases-composite-index",
        name: "Composite Index",
        desc: "Indeks złożony obejmuje kilka kolumn; kolejność kolumn ma znaczenie dla tego, które predykaty mogą wykorzystać jego lewy prefiks. Nie zastępuje automatycznie osobnych indeksów dla każdego możliwego zapytania.",
        example:
          "Index (customer_id, created_at) pasuje do filtrów klienta i zakresu dat, ale może nie pomóc przy samym created_at.",
        difficulty: "intermediate",
        tags: ["database", "index", "query"],
        relatedIds: [
          "databases-indexes",
          "databases-covering-index",
          "databases-explain",
        ],
      },
      {
        id: "databases-covering-index",
        name: "Covering Index",
        desc: "Indeks pokrywający zawiera wszystkie kolumny potrzebne zapytaniu, więc DBMS może czasem zwrócić wynik bez odczytu pełnych rekordów tabeli. Większy indeks kosztuje miejsce i zapis; konkretne możliwości zależą od silnika.",
        example:
          "Indeks (customer_id) INCLUDE (status) może obsłużyć odczyt statusów zamówień klienta bez dodatkowego lookupu.",
        difficulty: "advanced",
        tags: ["database", "index", "performance"],
        relatedIds: ["databases-composite-index", "databases-query-planner"],
      },
      {
        id: "databases-query-planner",
        name: "Query Planner",
        desc: "Planner wybiera sposób wykonania zapytania na podstawie statystyk, indeksów, szacowanej liczby wierszy i kosztów operatorów. Wybór indeksu nie jest gwarantowany, jeśli skan tabeli oszacowano jako tańszy.",
        example:
          "Planner może wybrać sequential scan dla małej tabeli, choć istnieje indeks na filtrowanej kolumnie.",
        difficulty: "advanced",
        tags: ["database", "performance", "query-plan"],
        relatedIds: [
          "databases-explain",
          "databases-indexes",
          "databases-query-optimization",
        ],
      },
      {
        id: "databases-explain",
        name: "EXPLAIN",
        desc: "EXPLAIN pokazuje plan zapytania i przewidywane koszty; wariant ANALYZE wykonuje zapytanie i raportuje pomiary. Analizuj liczbę wierszy, skany i złączenia, pamiętając, że rzeczywisty pomiar może obciążyć produkcję.",
        example:
          "EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 42; porównuje estymacje z rzeczywistymi czasami i wierszami.",
        difficulty: "intermediate",
        tags: ["database", "performance", "diagnostics"],
        relatedIds: ["databases-query-planner", "databases-query-optimization"],
      },
      {
        id: "databases-query-optimization",
        name: "Query Optimization",
        desc: "Optymalizacja zapytań polega na zmniejszeniu rzeczywistego kosztu pracy DBMS, zwykle przez właściwe filtry, indeksy, plan i ograniczenie przesyłanych danych. Najpierw mierz, a potem zmieniaj; szybszy pojedynczy SELECT nie zawsze poprawia cały system.",
        example:
          "EXPLAIN ujawnia pełny skan dużej tabeli; indeks na selektywnym customer_id obniża czas odczytu po pomiarze.",
        difficulty: "advanced",
        tags: ["database", "performance", "optimization"],
        relatedIds: [
          "databases-explain",
          "databases-indexes",
          "databases-n-plus-one-query",
          "databases-denormalization",
        ],
      },
      {
        id: "databases-n-plus-one-query",
        name: "N+1 Query Problem",
        desc: "N+1 to jeden odczyt listy i dodatkowe zapytanie dla każdego elementu, co mnoży rundy sieciowe przy wzroście wyników. Ogranicz je przez eager loading, JOIN lub zapytanie zbiorcze, ale uwzględnij duplikację wierszy i rozmiar wyniku.",
        example:
          "Zamiast 1 zapytania o 100 zamówień i 100 zapytań o klientów, pobierz dane klientów jednym JOIN-em.",
        difficulty: "intermediate",
        tags: ["database", "performance", "queries"],
        relatedIds: [
          "n-plus-one-query",
          "databases-join",
          "databases-query-optimization",
        ],
      },
      {
        id: "databases-connection-pooling",
        name: "Connection Pooling",
        desc: "Pula połączeń ponownie wykorzystuje ograniczoną liczbę sesji do DBMS zamiast tworzyć nową dla każdego żądania. Limit chroni bazę przed przeciążeniem; zbyt mały tworzy kolejki, a zbyt duży może wyczerpać zasoby.",
        example:
          "Pula aplikacji utrzymuje maksymalnie 20 połączeń i czeka na zwolnienie sesji, gdy wszystkie są zajęte.",
        difficulty: "intermediate",
        tags: ["database", "performance", "connections"],
        relatedIds: ["connection-pooling", "databases-query-optimization"],
      },
    ],
  },
  {
    category: "Database Architecture",
    items: [
      {
        id: "databases-replication",
        name: "Replication",
        desc: "Replikacja kopiuje zmiany z jednego węzła bazy do innych, wspierając dostępność lub odczyty. Repliki mogą być opóźnione; sama replikacja nie zastępuje niezależnej kopii zapasowej.",
        example:
          "Raporty kieruje się na replikę odczytową, a zapisy nadal trafiają do węzła głównego.",
        difficulty: "advanced",
        tags: ["database", "architecture", "availability"],
        relatedIds: [
          "databases-primary-replica",
          "databases-failover",
          "databases-backup-recovery",
        ],
      },
      {
        id: "databases-sharding",
        name: "Sharding",
        desc: "Sharding rozdziela rekordy między węzły według klucza shardującego, zwiększając pojemność przez skalowanie poziome. Utrudnia transakcje, zapytania między shardami i zmianę klucza, więc warto wdrażać go dopiero po zidentyfikowaniu limitu pojedynczego węzła.",
        example:
          "Klientów dzieli się po hash(customer_id), aby zapis ich zamówień trafiał do przypisanego shardu.",
        difficulty: "advanced",
        tags: ["database", "architecture", "scalability"],
        relatedIds: ["databases-partitioning", "databases-replication"],
      },
      {
        id: "databases-partitioning",
        name: "Partitioning",
        desc: "Partycjonowanie dzieli dużą tabelę na logiczne lub fizyczne części zarządzane przez ten sam DBMS. W odróżnieniu od shardingu nie musi rozkładać danych między niezależne serwery; pruning może ograniczyć skan do pasujących partycji.",
        example:
          "Tabelę zdarzeń partycjonuje się miesięcznie po event_date, a stare partycje archiwizuje osobno.",
        difficulty: "advanced",
        tags: ["database", "architecture", "scalability"],
        relatedIds: ["databases-sharding", "databases-query-planner"],
      },
      {
        id: "databases-primary-replica",
        name: "Primary/Replica",
        desc: "W układzie primary/replica główny węzeł przyjmuje zapisy, a repliki zwykle odczyty. Repliki mogą mieć opóźnienie, dlatego odczyt po zapisie kierowany na replikę nie zawsze od razu zwróci najnowszą wartość.",
        example:
          "Po zmianie profilu aplikacja czyta potwierdzenie z primary, a mniej pilne listy pobiera z repliki.",
        difficulty: "intermediate",
        tags: ["database", "architecture", "replication"],
        relatedIds: ["databases-replication", "databases-failover"],
      },
      {
        id: "databases-failover",
        name: "Failover",
        desc: "Failover przełącza usługę na zapasowy węzeł po awarii aktywnego. Wymaga wykrywania awarii, zasad wyboru lidera i kontroli split-brain; automatyczne przełączenie nie eliminuje utraty niezreplikowanych zmian.",
        example:
          "Klaster promuje zdrową replikę po utracie primary i aktualizuje endpoint używany przez aplikację.",
        difficulty: "advanced",
        tags: ["database", "availability", "recovery"],
        relatedIds: [
          "databases-primary-replica",
          "databases-replication",
          "databases-point-in-time-recovery",
        ],
      },
      {
        id: "databases-backup-recovery",
        name: "Backup and Recovery",
        desc: "Kopia zapasowa umożliwia odtworzenie danych po usunięciu, błędzie lub awarii; recovery to sprawdzony proces jej przywracania. Kopie powinny być odseparowane, szyfrowane i regularnie testowane, bo sam status „backup succeeded” nie dowodzi odtwarzalności.",
        example:
          "Zespół kwartalnie odtwarza kopię do izolowanego środowiska i mierzy czas odzyskania usługi.",
        difficulty: "intermediate",
        tags: ["database", "backup", "recovery"],
        relatedIds: [
          "databases-point-in-time-recovery",
          "databases-replication",
          "devops-disaster-recovery",
        ],
      },
      {
        id: "databases-point-in-time-recovery",
        name: "Point-in-Time Recovery",
        desc: "PITR odtwarza bazę do wskazanego momentu przez połączenie kopii bazowej z dziennikami zmian, np. WAL. Pozwala cofnąć przypadkowy zapis, ale wymaga zachowanych logów, zgodnej kopii i znajomości docelowego czasu.",
        example:
          "Po błędnym DELETE przywróć klaster do chwili sprzed transakcji, a następnie odczytaj potrzebny rekord.",
        difficulty: "advanced",
        tags: ["database", "backup", "recovery"],
        relatedIds: [
          "databases-backup-recovery",
          "databases-transactions",
          "devops-disaster-recovery",
        ],
      },
    ],
  },
  {
    category: "Database Technologies",
    items: [
      {
        id: "databases-postgresql",
        name: "PostgreSQL",
        desc: "PostgreSQL to otwarty, obiektowo-relacyjny DBMS z rozbudowanym SQL, transakcjami i rozszerzeniami typów. Wybiera się go do aplikacji wymagających silnej integralności i złożonych zapytań; funkcje specyficzne dla PostgreSQL nie są przenośnym SQL.",
        example:
          "Aplikacja rezerwacji przechowuje bookings z ograniczeniem wykluczającym nakładające się przedziały czasu.",
        difficulty: "intermediate",
        tags: ["database", "postgresql", "relational"],
        relatedIds: [
          "databases-dbms",
          "databases-sql",
          "databases-transactions",
          "tls",
        ],
      },
      {
        id: "databases-mysql",
        name: "MySQL",
        desc: "MySQL to popularny relacyjny DBMS wykorzystywany m.in. w aplikacjach webowych. Właściwości transakcji i zachowanie zapytań zależą od silnika tabel, np. InnoDB, oraz konfiguracji serwera.",
        example:
          "Sklep uruchamia MySQL z InnoDB, indeksami na kluczach obcych i repliką do raportów.",
        difficulty: "beginner",
        tags: ["database", "mysql", "relational"],
        relatedIds: [
          "databases-relational-database",
          "databases-sql",
          "databases-indexes",
        ],
      },
      {
        id: "databases-sqlite",
        name: "SQLite",
        desc: "SQLite jest wbudowanym, plikowym relacyjnym DBMS, który nie wymaga osobnego serwera. Dobrze pasuje do aplikacji lokalnych, testów i małych instalacji; model współbieżnych zapisów różni się od serwerowych baz.",
        example:
          "Aplikacja mobilna zapisuje ustawienia i dane offline w lokalnym pliku SQLite.",
        difficulty: "beginner",
        tags: ["database", "sqlite", "relational", "embedded"],
        relatedIds: [
          "databases-dbms",
          "databases-relational-database",
          "databases-transactions",
        ],
      },
      {
        id: "databases-mongodb",
        name: "MongoDB",
        desc: "MongoDB to dokumentowa baza NoSQL przechowująca rekordy jako dokumenty BSON w kolekcjach. Elastyczny kształt dokumentów ułatwia ewolucję niejednorodnych danych, ale nie zwalnia z projektowania indeksów i kontroli spójności.",
        example:
          "Profil z opcjonalnymi preferencjami zapisuje się jako dokument, gdy pola różnią się między użytkownikami.",
        difficulty: "beginner",
        tags: ["database", "mongodb", "document"],
        relatedIds: [
          "databases-document-database",
          "databases-schema",
          "databases-indexes",
        ],
      },
      {
        id: "databases-redis",
        name: "Redis",
        desc: "Redis to magazyn danych in-memory obsługujący klucze, struktury takie jak listy i zbiory oraz opcjonalną trwałość. Często służy do cache, kolejek lub krótkotrwałych danych, lecz nie jest po prostu „szybszym SQL-em”.",
        example:
          "Redis przechowuje wynik profilu z TTL 60 s; po wygaśnięciu cache aplikacja odczytuje go z PostgreSQL.",
        difficulty: "intermediate",
        tags: ["database", "redis", "key-value", "cache"],
        relatedIds: [
          "databases-key-value-database",
          "databases-document-database",
        ],
      },
      {
        id: "databases-document-database",
        name: "Document Database",
        desc: "Baza dokumentowa przechowuje samoopisujące rekordy, zwykle JSON/BSON, i pozwala grupować powiązane pola w jednym dokumencie. Ułatwia odczyt agregatu, ale nadmierne zagnieżdżenie komplikuje aktualizacje współdzielonych danych.",
        example:
          "Dokument koszyka zawiera pozycje i adres dostawy, które aplikacja zwykle pobiera razem.",
        difficulty: "beginner",
        tags: ["database", "nosql", "document"],
        relatedIds: ["databases-mongodb", "databases-denormalization"],
      },
      {
        id: "databases-key-value-database",
        name: "Key-Value Database",
        desc: "Magazyn klucz-wartość odczytuje wartość przez unikalny klucz i często oferuje bardzo prosty model operacji. Jest wydajny dla sesji i cache, ale zwykle nie zapewnia dowolnych JOIN-ów ani zapytań po polach wartości.",
        example:
          "Klucz session:abc mapuje na dane sesji z terminem wygaśnięcia.",
        difficulty: "beginner",
        tags: ["database", "nosql", "key-value"],
        relatedIds: ["databases-redis", "databases-document-database"],
      },
      {
        id: "databases-graph-database",
        name: "Graph Database",
        desc: "Baza grafowa modeluje wierzchołki i krawędzie jako podstawowe elementy, często z właściwościami. Jest użyteczna dla gęstych, zmiennych relacji i wielokrokowych ścieżek, które w relacyjnej bazie wymagałyby wielu złączeń.",
        example:
          "Graf rekomendacji przechodzi od użytkownika przez relacje follows do wspólnych zainteresowań.",
        difficulty: "intermediate",
        tags: ["database", "nosql", "graph"],
        relatedIds: [
          "databases-relationships",
          "databases-relational-database",
        ],
      },
      {
        id: "databases-time-series-database",
        name: "Time-Series Database",
        desc: "Baza szeregów czasowych optymalizuje zapisy i zapytania o pomiary uporządkowane w czasie, często z etykietami i agregacją okien. Retencja i downsampling ograniczają wzrost danych, a poprawny timestamp jest kluczowy.",
        example:
          "System zapisuje temperaturę urządzeń co 10 sekund i wylicza średnią z ostatnich 5 minut.",
        difficulty: "intermediate",
        tags: ["database", "time-series", "analytics"],
        relatedIds: ["databases-partitioning", "databases-indexes"],
      },
    ],
  },
];
