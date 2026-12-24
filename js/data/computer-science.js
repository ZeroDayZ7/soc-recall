export const COMPUTER_SCIENCE_DATA = [
  {
    category: "Programming Fundamentals",
    items: [
      {
        id: "computer-science-programming-language",
        name: "Programming Language",
        desc: "Język programowania daje ludziom formalny sposób wyrażania obliczeń i struktury programu na potrzeby translacji lub wykonania. Języki różnią się systemami typów, modelami uruchomieniowymi i kompromisami — żaden pojedynczy język nie jest najlepszy do każdego zadania.",
        example:
          "Zespół używa Pythona do analizy danych, a C do małego komponentu wbudowanego z ciasnymi limitami zasobów.",
        difficulty: "beginner",
        tags: ["computer-science", "programming", "fundamentals"],
        relatedIds: [
          "computer-science-compiler",
          "computer-science-interpreter",
          "computer-science-type-system",
        ],
      },
      {
        id: "computer-science-compiler",
        name: "Compiler",
        desc: "Kompilator tłumaczy program źródłowy na inną reprezentację, taką jak kod maszynowy lub bajtkod, jednocześnie go sprawdzając i przekształcając. Kompilacja może zachodzić przed wykonaniem lub etapami; kompilator nie musi być powiązany z jednym językiem ani procesorem.",
        example:
          "Kompilator C zamienia pliki źródłowe w pliki obiektowe, które linker łączy w plik wykonywalny.",
        difficulty: "intermediate",
        tags: ["computer-science", "compilers", "programming"],
        relatedIds: [
          "computer-science-compilation",
          "computer-science-linking",
          "computer-science-interpreter",
          "computer-science-machine-code",
        ],
      },
      {
        id: "computer-science-interpreter",
        name: "Interpreter",
        desc: "Interpreter wykonuje program, ewaluując jego reprezentację w czasie działania, często po jednej operacji lub instrukcji na raz. Rzeczywiste implementacje języków mogą łączyć interpretację z kompilacją, więc rozróżnienie to opisuje strategię wykonania, a nie każdy szczegół implementacyjny.",
        example:
          "Implementacja Pythona ewaluuje bajtkod w maszynie wirtualnej, opcjonalnie kompilując gorące ścieżki kodu.",
        difficulty: "intermediate",
        tags: ["computer-science", "runtime", "programming"],
        relatedIds: [
          "computer-science-runtime",
          "computer-science-bytecode",
          "computer-science-compiler",
        ],
      },
      {
        id: "computer-science-runtime",
        name: "Runtime",
        desc: "Środowisko uruchomieniowe (runtime) to otoczenie i kod wspierający działające podczas wykonywania programu, obejmujące usługi takie jak zarządzanie pamięcią, biblioteki czy maszyna wirtualna. Jest pojęciem szerszym niż interpreter i może towarzyszyć natywnemu kodowi skompilowanemu.",
        example:
          "Środowisko uruchomieniowe Javy ładuje klasy, zarządza wątkami i wykonuje garbage collection dla działającej aplikacji.",
        difficulty: "beginner",
        tags: ["computer-science", "runtime", "execution"],
        relatedIds: [
          "computer-science-interpreter",
          "computer-science-garbage-collection",
          "computer-science-bytecode",
        ],
      },
      {
        id: "computer-science-source-code",
        name: "Source Code",
        desc: "Kod źródłowy to czytelny dla człowieka tekst programu zapisany w języku programowania. Jest danym wejściowym dla narzędzi takich jak kompilatory, interpretery i systemy budowania, a zazwyczaj nie dokładnymi instrukcjami wykonywanymi przez procesor.",
        example:
          "main.c to kod źródłowy; kompilator i linker przekształcają go w plik wykonywalny dla docelowej platformy.",
        difficulty: "beginner",
        tags: ["computer-science", "programming", "build"],
        relatedIds: [
          "computer-science-compilation",
          "computer-science-compiler",
          "devops-build",
        ],
      },
      {
        id: "computer-science-compilation",
        name: "Compilation",
        desc: "Kompilacja to proces tłumaczenia i analizy kodu źródłowego do reprezentacji niższego poziomu, często poprzez wiele etapów optymalizacji i generowania kodu. Może wykryć błędy przed wykonaniem, ale w ogólnym przypadku nie dowodzi poprawności programu.",
        example:
          "Proces budowania kompiluje TypeScript do JavaScriptu przed spakowaniem aplikacji dla przeglądarek.",
        difficulty: "intermediate",
        tags: ["computer-science", "compilers", "build"],
        relatedIds: [
          "computer-science-compiler",
          "computer-science-linking",
          "computer-science-jit-compilation",
        ],
      },
      {
        id: "computer-science-linking",
        name: "Linking",
        desc: "Konsolidacja (linking) łączy skompilowane pliki obiektowe i biblioteki, rozwiązując symbole i tworząc plik wykonywalny lub bibliotekę współdzieloną. Konsolidacja statyczna kopiuje wybrane fragmenty bibliotek do wyniku, a dynamiczna rozwiązuje biblioteki współdzielone w czasie działania.",
        example:
          "Linker rozwiązuje wywołanie funkcji z biblioteki i zapisuje wymagany symbol w końcowym programie.",
        difficulty: "intermediate",
        tags: ["computer-science", "build", "execution"],
        relatedIds: [
          "computer-science-compiler",
          "computer-science-compilation",
          "computer-science-abi",
        ],
      },
      {
        id: "computer-science-static-typing",
        name: "Static Typing",
        desc: "Typowanie statyczne sprawdza część relacji typów przed uruchomieniem programu, często podczas kompilacji lub analizy. Pozwala wcześnie wyłapać całe klasy błędów, ale typy statyczne nie gwarantują poprawnej logiki biznesowej ani nie eliminują walidacji w czasie działania.",
        example:
          "Kompilator odrzuca przekazanie ciągu znaków do funkcji zadeklarowanej jako przyjmująca identyfikator całkowity.",
        difficulty: "beginner",
        tags: ["computer-science", "types", "programming"],
        relatedIds: [
          "computer-science-dynamic-typing",
          "computer-science-type-system",
          "computer-science-compiler",
        ],
      },
      {
        id: "computer-science-dynamic-typing",
        name: "Dynamic Typing",
        desc: "Typowanie dynamiczne sprawdza lub wiąże typy z wartościami podczas wykonywania programu, zamiast wymagać statycznego ustalenia typu każdego wyrażenia. Wspiera elastyczne zachowanie w czasie działania, ale nadal wymaga testów i jawnej walidacji wejścia.",
        example:
          "Funkcja w Pythonie może przyjąć różne typy obiektów, a potem wyłożyć się w czasie działania, jeśli brakuje wymaganej metody.",
        difficulty: "beginner",
        tags: ["computer-science", "types", "programming"],
        relatedIds: [
          "computer-science-static-typing",
          "computer-science-type-system",
          "computer-science-runtime",
        ],
      },
      {
        id: "computer-science-type-system",
        name: "Type System",
        desc: "System typów definiuje kategorie wartości oraz reguły poprawnych operacji i kompozycji. Podział na statyczne i dynamiczne określa moment sprawdzania; typowanie silne kontra słabe to osobne, nieformalnie używane rozróżnienie i nie należy go z tym mieszać.",
        example:
          "Kontroler typów weryfikuje, że funkcja zwracająca User nie może przypadkowo zwrócić połączenia do bazy danych.",
        difficulty: "intermediate",
        tags: ["computer-science", "types", "programming"],
        relatedIds: [
          "computer-science-static-typing",
          "computer-science-dynamic-typing",
          "computer-science-programming-language",
        ],
      },
    ],
  },
  {
    category: "Data Structures",
    items: [
      {
        id: "computer-science-array",
        name: "Array",
        desc: "Tablica przechowuje elementy na indeksowanych pozycjach, zwykle w pamięci ciągłej, co umożliwia dostęp po indeksie w czasie stałym. Wstawianie w środku może wymagać przesuwania elementów, a tablice dynamiczne okresowo zmieniają rozmiar i kopiują pamięć.",
        example:
          "Użyj tablicy, aby pobrać siódmą próbkę z czujnika bezpośrednio po indeksie.",
        difficulty: "beginner",
        tags: ["computer-science", "data-structures", "arrays"],
        relatedIds: [
          "computer-science-linked-list",
          "computer-science-stack",
          "computer-science-searching",
        ],
      },
      {
        id: "computer-science-linked-list",
        name: "Linked List",
        desc: "Lista wiązana przechowuje elementy w węzłach wskazujących na sąsiednie węzły, bez wymogu ciągłej pamięci. Wstawienie po znanym węźle może być tanie, ale znalezienie dowolnej pozycji wymaga przejścia listy i narzutu na wskaźniki.",
        example:
          "Lista dwukierunkowa może usunąć znany wpis cache w czasie stałym, gdy tablica haszująca już wskazuje jego węzeł.",
        difficulty: "beginner",
        tags: ["computer-science", "data-structures", "lists"],
        relatedIds: [
          "computer-science-array",
          "computer-science-stack",
          "computer-science-queue",
        ],
      },
      {
        id: "computer-science-stack",
        name: "Stack (Data Structure)",
        desc: "Stos to kolekcja LIFO (ostatni na wejściu, pierwszy na wyjściu) obsługująca operacje push i pop na jednym końcu. Jest to abstrakcyjna struktura danych odrębna od stosu wywołań wątku, choć stos wywołań może być zaimplementowany z użyciem zachowania stosowego.",
        example:
          "Parser odkłada na stos nawiasy otwierające i zdejmuje jeden, gdy napotka odpowiadający nawias zamykający.",
        difficulty: "beginner",
        tags: ["computer-science", "data-structures", "collections"],
        relatedIds: [
          "computer-science-queue",
          "computer-science-array",
          "computer-science-call-stack",
        ],
      },
      {
        id: "computer-science-queue",
        name: "Queue (Data Structure)",
        desc: "Kolejka to struktura FIFO (pierwszy na wejściu, pierwszy na wyjściu), zwykle dodająca na końcu i usuwająca z przodu. Kolejka dwustronna (deque) obsługuje oba końce, a kolejka priorytetowa usuwa według priorytetu, a nie kolejności wstawienia.",
        example:
          "Usługa wydruku kolejuje zadania i przetwarza je w kolejności zgłoszeń, aby zachować sprawiedliwość.",
        difficulty: "beginner",
        tags: ["computer-science", "data-structures", "collections"],
        relatedIds: [
          "computer-science-stack",
          "computer-science-heap",
          "computer-science-bfs",
        ],
      },
      {
        id: "computer-science-hash-table",
        name: "Hash Table",
        desc: "Tablica haszująca odwzorowuje klucze na wartości za pomocą funkcji skrótu i strategii rozwiązywania kolizji. Oczekiwany czas wyszukiwania może być stały przy dobrym rozkładzie, ale kolizje, zmiana rozmiaru i złośliwe klucze wpływają na wydajność.",
        example:
          "Słownik mapuje ID użytkowników na obiekty kont, co pozwala na szybkie wyszukiwanie w przypadku średnim.",
        difficulty: "intermediate",
        tags: ["computer-science", "data-structures", "hashing"],
        relatedIds: [
          "computer-science-map",
          "computer-science-set",
          "computer-science-array",
        ],
      },
      {
        id: "computer-science-tree",
        name: "Tree",
        desc: "Drzewo to spójna, acykliczna struktura węzłów w relacji rodzic–dziecko, często używana do reprezentowania hierarchii. Ogólne drzewo nie implikuje posortowanych kluczy ani rozgałęzienia binarnego — to dodatkowe cechy konkretnych typów drzew.",
        example:
          "Hierarchia katalogów plików przedstawia foldery i pliki jako potomków katalogu głównego.",
        difficulty: "beginner",
        tags: ["computer-science", "data-structures", "trees"],
        relatedIds: [
          "computer-science-binary-search-tree",
          "computer-science-trie",
          "computer-science-graph",
        ],
      },
      {
        id: "computer-science-binary-search-tree",
        name: "Binary Search Tree",
        desc: "Binarne drzewo poszukiwań porządkuje klucze tak, aby wartości w lewym poddrzewie poprzedzały węzeł, a w prawym następowały po nim. Wyszukiwanie jest wydajne przy zachowaniu równowagi, ale w drzewie niezrównoważonym może zdegradować do czasu liniowego; warianty samobalansujące pilnują ograniczeń wysokości.",
        example:
          "Zbalansowane drzewo poszukiwań wspiera wyszukiwanie uporządkowanych kluczy i iterację po zakresie bez każdorazowego sortowania całej kolekcji.",
        difficulty: "intermediate",
        tags: ["computer-science", "data-structures", "trees", "search"],
        relatedIds: [
          "computer-science-tree",
          "computer-science-heap",
          "computer-science-searching",
        ],
      },
      {
        id: "computer-science-heap",
        name: "Heap (Data Structure)",
        desc: "Kopiec binarny utrzymuje własność priorytetu rodzic–dziecko i zapewnia wydajny dostęp do elementu minimalnego lub maksymalnego. Nie jest tym samym co sterta pamięci procesu; arbitralne wyszukiwanie zazwyczaj nie jest wydajne.",
        example:
          "Kopiec minimalny (min-heap) wielokrotnie zwraca kolejne zaplanowane zadanie z najwcześniejszym terminem.",
        difficulty: "intermediate",
        tags: ["computer-science", "data-structures", "priority-queue"],
        relatedIds: [
          "computer-science-queue",
          "computer-science-binary-search-tree",
          "computer-science-sorting",
        ],
      },
      {
        id: "computer-science-graph",
        name: "Graph",
        desc: "Graf składa się z wierzchołków połączonych krawędziami, które mogą być skierowane, ważone lub etykietowane. Modeluje sieci i zależności; reprezentacja jako listy lub macierze sąsiedztwa zmienia zużycie pamięci i koszt sprawdzania sąsiadów.",
        example:
          "Planer tras modeluje skrzyżowania jako wierzchołki, a drogi z czasami przejazdu jako krawędzie ważone.",
        difficulty: "beginner",
        tags: ["computer-science", "data-structures", "graphs"],
        relatedIds: [
          "computer-science-graph-traversal",
          "computer-science-bfs",
          "computer-science-dfs",
          "databases-graph-database",
        ],
      },
      {
        id: "computer-science-trie",
        name: "Trie",
        desc: "Drzewo prefiksowe (trie) przechowuje klucze według wspólnych prefiksów, gdzie krawędzie oznaczają znaki lub tokeny. Wspiera wyszukiwanie prefiksowe wydajnie względem długości klucza, ale dla rzadkich alfabetów może zużywać więcej pamięci niż tablica haszująca.",
        example:
          "Usługa autouzupełniania przechodzi prefiks 'comp' i zwraca słowa znajdujące się poniżej pasującego węzła trie.",
        difficulty: "intermediate",
        tags: ["computer-science", "data-structures", "strings"],
        relatedIds: [
          "computer-science-tree",
          "computer-science-searching",
          "computer-science-hash-table",
        ],
      },
      {
        id: "computer-science-set",
        name: "Set",
        desc: "Zbiór przechowuje unikalne wartości i oferuje operacje przynależności zależne od implementacji. Zbiór haszujący stawia na oczekiwane szybkie sprawdzanie przynależności bez kolejności, a zbiór drzewiasty może zachować porządek kosztem innej złożoności.",
        example:
          "Trzymaj zbiór odwiedzonych ID węzłów, aby przechodzenie grafu nie przetwarzało tego samego węzła dwukrotnie.",
        difficulty: "beginner",
        tags: ["computer-science", "data-structures", "collections"],
        relatedIds: [
          "computer-science-hash-table",
          "computer-science-map",
          "computer-science-graph-traversal",
        ],
      },
      {
        id: "computer-science-map",
        name: "Map",
        desc: "Mapa wiąże unikalne klucze z wartościami i umożliwia wyszukiwanie po kluczu. Implementacje mogą korzystać z haszowania lub drzew uporządkowanych; semantyka mapy, np. równość kluczy i kolejność iteracji, zależy od języka lub biblioteki.",
        example:
          "Zmapuj każdy kod statusu HTTP na opis odpowiedzi, aby uzyskać wyszukiwanie w czasie stałym.",
        difficulty: "beginner",
        tags: ["computer-science", "data-structures", "collections"],
        relatedIds: [
          "computer-science-hash-table",
          "computer-science-set",
          "computer-science-array",
        ],
      },
    ],
  },
  {
    category: "Algorithms",
    items: [
      {
        id: "computer-science-algorithm",
        name: "Algorithm",
        desc: "Algorytm to skończona, ściśle określona procedura przekształcania wejścia w wyjście lub rozwiązywania problemu. Liczy się zarówno poprawność, jak i zapotrzebowanie na zasoby; implementacja może podążać za algorytmem, a mimo to źle obsługiwać przypadki brzegowe.",
        example:
          "Planer tras uruchamia algorytm najkrótszej ścieżki na grafie dróg i kosztów przejazdu.",
        difficulty: "beginner",
        tags: ["computer-science", "algorithms", "fundamentals"],
        relatedIds: [
          "computer-science-big-o",
          "computer-science-time-complexity",
          "computer-science-searching",
        ],
      },
      {
        id: "computer-science-big-o",
        name: "Big O",
        desc: "Notacja Big O opisuje asymptotyczne ograniczenie górne tempa wzrostu wraz ze wzrostem rozmiaru wejścia, pomijając stałe i wyrazy niższego rzędu. Nie przewiduje dokładnego czasu rzeczywistego ani tego, która implementacja będzie szybsza dla każdego małego wejścia.",
        example:
          "Zagnieżdżone skanowanie n rekordów to O(n²), podczas gdy sortowanie i skanowanie może zająć O(n log n).",
        difficulty: "beginner",
        tags: ["computer-science", "algorithms", "complexity"],
        relatedIds: [
          "computer-science-time-complexity",
          "computer-science-space-complexity",
          "databases-query-optimization",
        ],
      },
      {
        id: "computer-science-time-complexity",
        name: "Time Complexity",
        desc: "Złożoność czasowa szacuje, jak liczba operacji algorytmu rośnie wraz z rozmiarem wejścia, zazwyczaj zapisywana notacją asymptotyczną. Pomaga porównywać skalowanie, ale należy ją łączyć z pomiarami i realistyczną charakterystyką obciążenia.",
        example:
          "Wyszukiwanie binarne wykonuje O(log n) porównań na posortowanej tablicy z dostępem losowym, w przeciwieństwie do O(n) przy skanowaniu liniowym.",
        difficulty: "beginner",
        tags: ["computer-science", "algorithms", "complexity"],
        relatedIds: [
          "computer-science-big-o",
          "computer-science-space-complexity",
          "computer-science-binary-search",
        ],
      },
      {
        id: "computer-science-space-complexity",
        name: "Space Complexity",
        desc: "Złożoność pamięciowa mierzy, jak dodatkowe zużycie pamięci rośnie wraz z rozmiarem wejścia, zwykle z wyłączeniem samego wejścia, o ile nie zaznaczono inaczej. Algorytm działający w miejscu ogranicza pamięć pomocniczą, ale nadal może używać stosu lub modyfikować wejście.",
        example:
          "Iteracyjne przechodzenie w głąb używa jawnego stosu proporcjonalnego do bieżącego frontu przeszukiwania.",
        difficulty: "intermediate",
        tags: ["computer-science", "algorithms", "complexity", "memory"],
        relatedIds: [
          "computer-science-big-o",
          "computer-science-time-complexity",
          "computer-science-recursion",
        ],
      },
      {
        id: "computer-science-sorting",
        name: "Sorting",
        desc: "Sortowanie porządkuje wartości według wybranego kryterium, umożliwiając uporządkowaną prezentację i algorytmy takie jak wyszukiwanie binarne. Sortowanie stabilne zachowuje względną kolejność równych kluczy; wybór algorytmu zależy od rozmiaru danych, pamięci i wymaganych gwarancji.",
        example:
          "Posortuj zamówienia po created_at przed wyświetleniem osi czasu; użyj drugiego klucza dla deterministycznego rozstrzygania remisów.",
        difficulty: "beginner",
        tags: ["computer-science", "algorithms", "sorting"],
        relatedIds: [
          "computer-science-big-o",
          "computer-science-heap",
          "computer-science-searching",
        ],
      },
      {
        id: "computer-science-searching",
        name: "Searching",
        desc: "Wyszukiwanie lokalizuje element lub zestaw elementów spełniających klucz albo predykat. Wyszukiwanie liniowe działa na nieposortowanych danych, natomiast struktury indeksowane lub uporządkowane mogą zmniejszyć koszt powtarzanych zapytań kosztem budowy lub aktualizacji.",
        example:
          "Mapa haszująca znajduje użytkownika po ID bez skanowania każdego rekordu użytkownika.",
        difficulty: "beginner",
        tags: ["computer-science", "algorithms", "search"],
        relatedIds: [
          "computer-science-binary-search",
          "computer-science-hash-table",
          "computer-science-trie",
        ],
      },
      {
        id: "computer-science-binary-search",
        name: "Binary Search",
        desc: "Wyszukiwanie binarne wielokrotnie dzieli na pół posortowany przedział poszukiwań, osiągając logarytmiczną liczbę porównań. Jego warunkiem wstępnym jest spójny porządek i poprawna logika granic — zastosowanie go do nieposortowanych wartości może zwrócić błędny wynik.",
        example:
          "Znajdź pierwszy znacznik czasu równy celowi lub późniejszy w posortowanej tablicy zdarzeń, zawężając indeksy dolny i górny.",
        difficulty: "intermediate",
        tags: ["computer-science", "algorithms", "search"],
        relatedIds: [
          "computer-science-searching",
          "computer-science-time-complexity",
          "computer-science-array",
        ],
      },
      {
        id: "computer-science-recursion",
        name: "Recursion",
        desc: "Rekurencja rozwiązuje problem przez wywołanie tej samej procedury dla mniejszych podproblemów aż do osiągnięcia przypadku bazowego. Potrafi uprościć algorytmy drzewiaste i „dziel i zwyciężaj”, ale brak przypadku bazowego lub głębokie łańcuchy wywołań mogą wyczerpać stos.",
        example:
          "Rekurencyjne przejście katalogów przetwarza każdy podfolder i zatrzymuje się, gdy katalog nie ma podfolderów.",
        difficulty: "beginner",
        tags: ["computer-science", "algorithms", "programming"],
        relatedIds: [
          "computer-science-dynamic-programming",
          "computer-science-call-stack",
          "computer-science-space-complexity",
        ],
      },
      {
        id: "computer-science-dynamic-programming",
        name: "Dynamic Programming",
        desc: "Programowanie dynamiczne przechowuje rozwiązania nakładających się podproblemów, aby nie liczyć ich ponownie. Memoizacja keszuje wyniki rekurencyjne, a tabulacja buduje je iteracyjnie — oba podejścia wymagają poprawnego zdefiniowania stanów i przejść.",
        example:
          "Oblicz wartości Fibonacciego oddolnie, tak aby każda wartość była wyliczona raz zamiast przez wykładniczą, powtarzaną rekurencję.",
        difficulty: "advanced",
        tags: ["computer-science", "algorithms", "optimization"],
        relatedIds: [
          "computer-science-recursion",
          "computer-science-greedy-algorithm",
          "computer-science-time-complexity",
        ],
      },
      {
        id: "computer-science-greedy-algorithm",
        name: "Greedy Algorithm",
        desc: "Algorytm zachłanny w każdym kroku wybiera opcję wyglądającą najlepiej lokalnie, bez cofania się do wcześniejszych decyzji. Sprawdza się w problemach z udowodnioną własnością wyboru zachłannego, ale bez takiego dowodu pozornie dobry wybór lokalny może być globalnie nieoptymalny.",
        example:
          "Algorytm Kruskala wielokrotnie dodaje najlżejszą krawędź, która nie tworzy cyklu, aby zbudować minimalne drzewo rozpinające.",
        difficulty: "advanced",
        tags: ["computer-science", "algorithms", "optimization"],
        relatedIds: [
          "computer-science-dynamic-programming",
          "computer-science-graph",
          "computer-science-sorting",
        ],
      },
      {
        id: "computer-science-graph-traversal",
        name: "Graph Traversal",
        desc: "Przeszukiwanie grafu systematycznie odwiedza wierzchołki i krawędzie, śledząc, które węzły zostały już zauważone. Reprezentacja grafu i zbiór odwiedzonych wpływają na złożoność, a kolejność przejścia zależy od uporządkowania sąsiadów i strategii.",
        example:
          "Odwiedź osiągalne usługi z uszkodzonego węzła, aby zidentyfikować zależności podrzędne.",
        difficulty: "intermediate",
        tags: ["computer-science", "algorithms", "graphs"],
        relatedIds: [
          "computer-science-bfs",
          "computer-science-dfs",
          "computer-science-graph",
          "computer-science-set",
        ],
      },
      {
        id: "computer-science-bfs",
        name: "BFS",
        desc: "Przeszukiwanie wszerz (BFS) bada graf warstwami z użyciem kolejki i w grafie nieważonym znajduje najkrótsze ścieżki pod względem liczby krawędzi. Wagi krawędzi wymagają algorytmu takiego jak Dijkstry, a nie zwykłego BFS.",
        example:
          "Użyj BFS, aby znaleźć najmniejszą liczbę przeskoków sieciowych między dwoma routerami, gdy każde łącze ma równy koszt.",
        difficulty: "intermediate",
        tags: ["computer-science", "algorithms", "graphs", "search"],
        relatedIds: [
          "computer-science-graph-traversal",
          "computer-science-dfs",
          "computer-science-queue",
        ],
      },
      {
        id: "computer-science-dfs",
        name: "DFS",
        desc: "Przeszukiwanie w głąb (DFS) bada jedną ścieżkę tak daleko, jak to możliwe, zanim cofnie się do poprzedniego rozgałęzienia, używając rekurencji lub jawnego stosu. Wspiera wykrywanie cykli i analizę topologiczną, ale nie gwarantuje najkrótszej ścieżki w grafie nieważonym.",
        example:
          "Uruchom DFS ze stanami odwiedzin, aby wykryć cykl zależności w skierowanym grafie budowania.",
        difficulty: "intermediate",
        tags: ["computer-science", "algorithms", "graphs", "search"],
        relatedIds: [
          "computer-science-graph-traversal",
          "computer-science-bfs",
          "computer-science-stack",
        ],
      },
    ],
  },
  {
    category: "Memory Management",
    items: [
      {
        id: "computer-science-pointer",
        name: "Pointer",
        desc: "Wskaźnik to wartość odnosząca się do lokalizacji w pamięci lub obiektu, której semantyka zależy od języka. Surowe wskaźniki dają niskopoziomową kontrolę, ale mogą prowadzić do niepoprawnego dostępu, wiszących referencji lub podatności bezpieczeństwa pamięci.",
        example:
          "W C sprawdź wskaźnik przed jego dereferencją i upewnij się, że wskazywany obiekt nadal istnieje.",
        difficulty: "intermediate",
        tags: ["computer-science", "memory", "pointers"],
        relatedIds: [
          "computer-science-reference",
          "computer-science-memory-allocation",
          "computer-science-ownership",
        ],
      },
      {
        id: "computer-science-reference",
        name: "Reference",
        desc: "Referencja zapewnia dostęp do istniejącej wartości, ale to, czy może być pusta (null), ponownie przypisana lub przeżyć wartość, zależy od języka. Referencje często narzucają bezpieczniejsze reguły dostępu niż surowe wskaźniki, lecz nie mają identycznej semantyki wszędzie.",
        example:
          "Funkcja przyjmuje referencję do obiektu konfiguracyjnego tylko do odczytu zamiast kopiować całą strukturę.",
        difficulty: "intermediate",
        tags: ["computer-science", "memory", "types"],
        relatedIds: [
          "computer-science-pointer",
          "computer-science-ownership",
          "computer-science-borrowing",
        ],
      },
      {
        id: "computer-science-memory-allocation",
        name: "Memory Allocation",
        desc: "Alokacja pamięci przydziela przestrzeń dla wartości o określonym rozmiarze, czasie życia i polityce własności. Strategia alokacji wpływa na opóźnienia i fragmentację, a zbyt wczesne zwolnienie lub ponowne użycie pamięci może wywołać błędy use-after-free.",
        example:
          "Program w C alokuje bufor na wiadomość sieciową, sprawdza błąd alokacji i zwalnia go po sparsowaniu.",
        difficulty: "intermediate",
        tags: ["computer-science", "memory", "allocation"],
        relatedIds: [
          "operating-systems-memory-allocation",
          "operating-systems-physical-memory",
          "ram-random-access-memory",
          "computer-science-garbage-collection",
        ],
      },
      {
        id: "computer-science-garbage-collection",
        name: "Garbage Collection",
        desc: "Odśmiecanie pamięci (garbage collection) automatycznie zwalnia obiekty, które nie są już osiągalne zgodnie z regułami środowiska uruchomieniowego. Zmniejsza liczbę błędów ręcznego zwalniania, ale nie zapobiega zatrzymywaniu pamięci, pauzom ani wyciekom zasobów, np. niezamkniętym plikom.",
        example:
          "Kolektor śledzący zwalnia obiekt, gdy nie sięga już do niego żadna żywa referencja, nawet jeśli program zapomniał go jawnie zwolnić.",
        difficulty: "intermediate",
        tags: ["computer-science", "memory", "runtime"],
        relatedIds: [
          "computer-science-heap",
          "computer-science-memory-allocation",
          "operating-systems-heap",
        ],
      },
      {
        id: "computer-science-memory-leak",
        name: "Memory Leak",
        desc: "Wyciek pamięci występuje, gdy program przetrzymuje zaalokowaną pamięć, której już nie potrzebuje, uniemożliwiając jej odzyskanie. W językach z garbage collectorem niezamierzone referencje nadal mogą utrzymywać obiekty; wycieki różnią się od jednorazowej, celowo długotrwałej alokacji.",
        example:
          "Cache bez polityki eksmisji trzyma każdą odpowiedź na zawsze, przez co pamięć procesu rośnie wraz z liczbą zapytań.",
        difficulty: "intermediate",
        tags: ["computer-science", "memory", "debugging"],
        relatedIds: [
          "computer-science-garbage-collection",
          "computer-science-memory-allocation",
          "operating-systems-heap",
        ],
      },
      {
        id: "computer-science-stack-vs-heap",
        name: "Stack vs Heap",
        desc: "Stos wywołań zazwyczaj przechowuje ramki dla poszczególnych wywołań o ustrukturyzowanym czasie życia, a sterta wspiera alokacje o dynamicznym rozmiarze lub dłuższym czasie życia. Faktyczny wybór miejsca przechowywania zależy od języka i kompilatora; to rozróżnienie dotyczy modeli alokacji i czasu życia, a nie w każdym przypadku szybkości.",
        example:
          "Lokalna liczba całkowita może żyć w ramce stosu, podczas gdy obiekt o dynamicznym rozmiarze jest alokowany na stercie i wskazywany z tej ramki.",
        difficulty: "beginner",
        tags: ["computer-science", "memory", "allocation"],
        relatedIds: [
          "operating-systems-stack",
          "operating-systems-heap",
          "computer-science-memory-allocation",
        ],
      },
      {
        id: "computer-science-raii",
        name: "RAII",
        desc: "RAII (Resource Acquisition Is Initialization) wiąże czas życia zasobu z czasem życia obiektu, deterministycznie zwalniając go po zakończeniu zakresu lub własności. Obejmuje też pliki i blokady, a nie tylko pamięć — w przeciwieństwie do śledzącego garbage collectora, który może zwolnić obiekty później.",
        example:
          "C++ lock_guard przejmuje mutex przy konstrukcji i zwalnia go automatycznie przy wyjściu z zakresu.",
        difficulty: "intermediate",
        tags: ["computer-science", "memory", "resource-management"],
        relatedIds: [
          "computer-science-ownership",
          "computer-science-borrowing",
          "computer-science-pointer",
        ],
      },
      {
        id: "computer-science-ownership",
        name: "Ownership",
        desc: "Reguły własności (ownership) określają, która część programu odpowiada za czas życia i mutację wartości. Języki kodują te zasady różnie; jawna własność może zapobiec wiszącemu dostępowi, ale wymaga zrozumienia przenoszenia (move), współdzielenia i pożyczania.",
        example:
          "Rust przenosi wektor do funkcji, przekazując odpowiedzialność, chyba że funkcja go zamiast tego pożycza.",
        difficulty: "advanced",
        tags: ["computer-science", "memory", "safety"],
        relatedIds: [
          "computer-science-borrowing",
          "computer-science-reference",
          "computer-science-raii",
        ],
      },
      {
        id: "computer-science-borrowing",
        name: "Borrowing",
        desc: "Pożyczanie (borrowing) udziela tymczasowego dostępu do wartości bez przenoszenia własności, z zachowaniem reguł języka dotyczących aliasowania i mutacji. Ograniczenia te pomagają zapobiegać nieprawidłowym referencjom i wyścigom danych, choć nie są identyczne we wszystkich językach.",
        example:
          "Funkcja pożycza wycinek (slice) kolekcji, aby policzyć sumę, nie przejmując własności samej kolekcji.",
        difficulty: "advanced",
        tags: ["computer-science", "memory", "safety"],
        relatedIds: [
          "computer-science-ownership",
          "computer-science-reference",
          "computer-science-thread-safety",
        ],
      },
    ],
  },
  {
    category: "Concurrency and Parallelism",
    items: [
      {
        id: "computer-science-concurrency",
        name: "Concurrency",
        desc: "Współbieżność porządkuje program tak, aby robił postępy w wielu zadaniach, których wykonanie może się nakładać lub przeplatać. Może poprawiać responsywność bez jednoczesnego uruchamiania zadań, a współdzielony mutowalny stan wprowadza problemy koordynacji.",
        example:
          "Serwer obsługuje wiele gniazd, oczekując na I/O, podczas gdy inne żądanie jest gotowe do kontynuacji.",
        difficulty: "intermediate",
        tags: ["computer-science", "concurrency", "execution"],
        relatedIds: [
          "computer-science-parallelism",
          "computer-science-async-programming",
          "operating-systems-thread",
          "actor-model",
        ],
      },
      {
        id: "computer-science-parallelism",
        name: "Parallelism",
        desc: "Równoległość wykonuje wiele obliczeń w tym samym czasie, zazwyczaj na różnych rdzeniach CPU lub urządzeniach. Może skrócić czas trwania podzielnej pracy, ale dodaje koszty synchronizacji, transferu danych i równoważenia obciążenia.",
        example:
          "Podziel obraz na niezależne regiony i przetwarzaj je współbieżnie na osobnych rdzeniach CPU.",
        difficulty: "intermediate",
        tags: ["computer-science", "concurrency", "performance"],
        relatedIds: [
          "computer-science-concurrency",
          "operating-systems-scheduling",
          "cpu-central-processing-unit",
        ],
      },
      {
        id: "computer-science-thread",
        name: "Thread (Programming)",
        desc: "Wątek to kontekst wykonania, który może rozwijać się niezależnie w ramach procesu lub środowiska uruchomieniowego. Wątki mogą działać równolegle na wielu rdzeniach, ale pamięć współdzielona wymaga synchronizacji, a tworzenie wątków nie jest darmowe.",
        example:
          "Wątek roboczy przetwarza zadanie obciążające CPU, podczas gdy wątek główny pozostaje responsywny na wejście użytkownika.",
        difficulty: "beginner",
        tags: ["computer-science", "concurrency", "threads"],
        relatedIds: [
          "operating-systems-thread",
          "computer-science-concurrency",
          "computer-science-thread-safety",
        ],
      },
      {
        id: "computer-science-async-programming",
        name: "Async Programming",
        desc: "Programowanie asynchroniczne pozwala zadaniu zawiesić wykonanie w oczekiwaniu na zdarzenie lub I/O i wznowić je później, unikając blokowania ścieżki wykonania. Asynchroniczność sama w sobie nie oznacza wykonania równoległego — jedna pętla zdarzeń może multipleksować wiele oczekujących operacji.",
        example:
          "Asynchroniczny handler HTTP oczekuje na odpowiedź bazy danych (await), co pozwala środowisku uruchomieniowemu obsłużyć inne gotowe żądanie.",
        difficulty: "intermediate",
        tags: ["computer-science", "concurrency", "async"],
        relatedIds: [
          "computer-science-event-loop",
          "computer-science-concurrency",
          "async-await",
        ],
      },
      {
        id: "computer-science-event-loop",
        name: "Event Loop",
        desc: "Pętla zdarzeń czeka na gotowe zdarzenia i wysyła callbacki lub kontynuacje, często obsługując wiele zadań I/O na niewielkiej liczbie wątków. Długie obliczenia obciążające CPU mogą zablokować pętlę, jeśli nie zostaną przeniesione do workera lub podzielone na krótkie zadania.",
        example:
          "Pętla zdarzeń JavaScriptu przetwarza zakolejkowany callback po zakończeniu oczekiwanego żądania sieciowego.",
        difficulty: "intermediate",
        tags: ["computer-science", "concurrency", "async"],
        relatedIds: [
          "computer-science-async-programming",
          "computer-science-thread",
          "reactor-pattern",
        ],
      },
      {
        id: "computer-science-race-condition",
        name: "Race Condition (Programming)",
        desc: "Wyścig (race condition) to zachowanie zależne od czasu lub przeplotu wykonywania; wyścig danych (data race) to węższy przypadek niezsynchronizowanych, kolidujących dostępów do pamięci w ramach modelu pamięci języka. Oba wymagają świadomej synchronizacji lub projektu wolnego od wyścigów.",
        example:
          "Dwóch workerów jednocześnie aktualizuje współdzieloną mapę; zabezpiecz mutację blokadą lub użyj mapy współbieżnej.",
        difficulty: "intermediate",
        tags: ["computer-science", "concurrency", "bugs"],
        relatedIds: [
          "operating-systems-race-condition",
          "computer-science-mutex",
          "computer-science-thread-safety",
        ],
      },
      {
        id: "computer-science-deadlock",
        name: "Deadlock (Programming)",
        desc: "Zakleszczenie (deadlock) w programie to stan, w którym zadania czekają na siebie nawzajem w nieskończoność lub na zdarzenie, które nie może nastąpić. Spójna kolejność zakładania blokad, limity czasu i ograniczanie zakresu blokad pomagają uniknąć typowych cykli blokad, ale nie rozwiązują każdego zakleszczenia zależności.",
        example:
          "Dwa wątki trzymają po jednym muteksie i czekają na drugi; pobieranie obu blokad w globalnej kolejności zapobiega temu cyklowi.",
        difficulty: "advanced",
        tags: ["computer-science", "concurrency", "debugging"],
        relatedIds: [
          "operating-systems-deadlock",
          "computer-science-mutex",
          "databases-deadlock",
        ],
      },
      {
        id: "computer-science-mutex",
        name: "Mutex (Programming)",
        desc: "Muteks serializuje dostęp do sekcji krytycznej tak, aby w danym momencie chronioną blokadę mógł trzymać tylko jeden uczestniczący wątek. Nie chroni danych przed ścieżkami kodu, które ignorują ten sam muteks, i może powodować rywalizację (contention) lub zakleszczenia.",
        example:
          "Przejmij muteks konta na czas zmiany salda, a potem zwolnij go przed oczekiwaniem na zewnętrzne I/O.",
        difficulty: "intermediate",
        tags: ["computer-science", "concurrency", "synchronization"],
        relatedIds: [
          "operating-systems-mutex",
          "computer-science-race-condition",
          "computer-science-deadlock",
          "read-write-lock",
        ],
      },
      {
        id: "computer-science-atomic-operations",
        name: "Atomic Operations",
        desc: "Operacje atomowe jawią się współbieżnym obserwatorom jako niepodzielne i często dają gwarancje porządku pamięci. Atomowość aktualizacji jednej zmiennej nie czyni wieloetapowego niezmiennika atomowym, a silniejsze uporządkowanie może kosztować wydajność.",
        example:
          "Inkrementacja atomowa bezpiecznie aktualizuje współdzielony licznik, ale aktualizacja licznika i jego znacznika czasu może nadal wymagać blokady.",
        difficulty: "advanced",
        tags: ["computer-science", "concurrency", "synchronization"],
        relatedIds: [
          "computer-science-thread-safety",
          "computer-science-mutex",
          "computer-science-race-condition",
        ],
      },
      {
        id: "computer-science-thread-safety",
        name: "Thread Safety",
        desc: "Bezpieczeństwo wątkowe oznacza, że operacja lub komponent zachowuje swoje deklarowane niezmienniki przy dostępie współbieżnym. Można je osiągnąć przez niezmienność (immutability), synchronizację, izolację do wątku (thread confinement) lub operacje atomowe; samo użycie bezpiecznej wątkowo kolekcji nie czyni bezpieczną otaczającej logiki.",
        example:
          "Usługa używa niezmiennej konfiguracji i chroni swój mutowalny cache blokadą wokół złożonych aktualizacji.",
        difficulty: "advanced",
        tags: ["computer-science", "concurrency", "safety"],
        relatedIds: [
          "computer-science-mutex",
          "computer-science-atomic-operations",
          "computer-science-borrowing",
          "operating-systems-thread",
        ],
      },
    ],
  },
  {
    category: "Software Execution",
    items: [
      {
        id: "computer-science-machine-code",
        name: "Machine Code",
        desc: "Kod maszynowy to specyficzne dla procesora kodowanie instrukcji wykonywane przez CPU. Binarny plik dla jednego zestawu instrukcji lub ABI systemu operacyjnego może nie uruchomić się na innym bez rekompilacji, emulacji lub zgodnej warstwy translacji.",
        example:
          "Kompilator emituje instrukcje maszynowe x86-64, które zgodny procesor dekoduje i wykonuje.",
        difficulty: "intermediate",
        tags: ["computer-science", "execution", "cpu"],
        relatedIds: [
          "computer-science-assembly",
          "computer-science-cpu-instruction",
          "computer-science-compiler",
          "isa-instruction-set-architecture",
        ],
      },
      {
        id: "computer-science-assembly",
        name: "Assembly",
        desc: "Język asemblera to czytelna dla człowieka notacja instrukcji i dyrektyw procesora, zwykle tłumaczona przez asembler na kod maszynowy. Jest zależny od architektury i nie stanowi odwzorowania 1:1 intencji całego programu na wysokim poziomie.",
        example:
          "Przejrzyj krótką funkcję w asemblerze wygenerowaną przez kompilator, aby zobaczyć, jak argumenty są przekazywane w rejestrach.",
        difficulty: "advanced",
        tags: ["computer-science", "execution", "cpu"],
        relatedIds: [
          "computer-science-machine-code",
          "computer-science-cpu-instruction",
          "computer-science-abi",
        ],
      },
      {
        id: "computer-science-cpu-instruction",
        name: "CPU Instruction",
        desc: "Instrukcja CPU to zakodowana operacja zdefiniowana przez architekturę zestawu instrukcji, np. arytmetyczna, ładowania, skoku lub wektorowa. Sama liczba instrukcji nie decyduje o wydajności, ponieważ liczą się opóźnienia, potokowość, chybienia cache i implementacja procesora.",
        example:
          "Kompilator wybiera instrukcję wektorową, aby dodać kilka niezależnych wartości liczbowych w jednej operacji.",
        difficulty: "advanced",
        tags: ["computer-science", "execution", "cpu"],
        relatedIds: [
          "computer-science-machine-code",
          "computer-science-assembly",
          "isa-instruction-set-architecture",
        ],
      },
      {
        id: "computer-science-call-stack",
        name: "Call Stack",
        desc: "Stos wywołań śledzi aktywne wywołania funkcji, ich miejsca powrotu oraz lokalny stan wykonania. W typowych systemach przypada na wątek i jest odrębny od abstrakcyjnej kolekcji stosu lub sterty procesu.",
        example:
          "Debuger wyświetla ramki od main przez parse_request do validate_header dla bieżącego wątku.",
        difficulty: "intermediate",
        tags: ["computer-science", "execution", "memory"],
        relatedIds: [
          "operating-systems-stack",
          "computer-science-stack",
          "computer-science-function-call",
          "computer-science-recursion",
        ],
      },
      {
        id: "computer-science-function-call",
        name: "Function Call",
        desc: "Wywołanie funkcji przekazuje sterowanie do funkcji wraz z argumentami i konwencją powrotu, zwykle tworząc lub ponownie wykorzystując ramkę wykonania. Inlining i optymalizacja wywołań ogonowych mogą zmienić wygenerowany kod maszynowy bez zmiany zachowania na poziomie źródła.",
        example:
          "Wywołanie validate(input) przekazuje argument zgodnie z konwencją wywołań języka i platformy oraz zwraca wynik.",
        difficulty: "beginner",
        tags: ["computer-science", "execution", "programming"],
        relatedIds: [
          "computer-science-call-stack",
          "computer-science-abi",
          "computer-science-runtime",
        ],
      },
      {
        id: "computer-science-abi",
        name: "ABI",
        desc: "Binarny interfejs aplikacji (ABI) definiuje niskopoziomowe konwencje między skompilowanymi komponentami, w tym konwencje wywołań, nazwy symboli, układ danych i formaty binarne. Kompatybilność ABI pozwala współdziałać niezależnie kompilowanym bibliotekom; sama zgodność źródeł tego nie gwarantuje.",
        example:
          "Biblioteka i aplikacja w C zgadzają się co do sposobu przekazywania argumentów oraz układu struktur na docelowej platformie.",
        difficulty: "advanced",
        tags: ["computer-science", "execution", "compatibility"],
        relatedIds: [
          "computer-science-linking",
          "computer-science-function-call",
          "computer-science-assembly",
        ],
      },
      {
        id: "computer-science-jit-compilation",
        name: "JIT Compilation",
        desc: "Kompilacja JIT (Just-in-Time) tłumaczy kod w trakcie wykonywania programu, często specjalizując często używane ścieżki na podstawie informacji z runtime. Może poprawić wydajność w stanie ustalonym, ale dodaje narzut rozgrzewania, kompilacji i czasem deoptymalizacji.",
        example:
          "Maszyna wirtualna kompiluje często wykonywaną metodę do kodu natywnego po zebraniu danych o typach i miejscach wywołań.",
        difficulty: "advanced",
        tags: ["computer-science", "runtime", "compilers"],
        relatedIds: [
          "computer-science-runtime",
          "computer-science-bytecode",
          "computer-science-compilation",
        ],
      },
      {
        id: "computer-science-bytecode",
        name: "Bytecode",
        desc: "Bajtkod to pośredni format instrukcji zaprojektowany dla maszyny wirtualnej lub środowiska uruchomieniowego, a nie fizycznego CPU. Może poprawić przenośność między zgodnymi środowiskami, ale nadal zależy od VM i usług platformy.",
        example:
          "Kompilator Javy emituje bajtkod pliku class, który JVM interpretuje lub kompiluje w JIT na maszynie docelowej.",
        difficulty: "intermediate",
        tags: ["computer-science", "runtime", "compilers"],
        relatedIds: [
          "computer-science-compiler",
          "computer-science-interpreter",
          "computer-science-jit-compilation",
          "computer-science-runtime",
        ],
      },
    ],
  },
];
