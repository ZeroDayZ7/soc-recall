export const DEVOPS_INFRASTRUCTURE_DATA = [
  {
    category: "DevOps Fundamentals",
    items: [
      {
        id: "devops-devops",
        name: "DevOps",
        desc: "DevOps to zestaw praktyk kulturowych i inżynieryjnych, które zbliżają dostarczanie oprogramowania i operacje poprzez współdzieloną odpowiedzialność, automatyzację oraz informację zwrotną. To nie stanowisko ani produkt; celem jest bezpieczniejsze, powtarzalne dostarczanie i niezawodne usługi.",
        example:
          "Zespół odpowiada za kod aż po produkcję, korzysta z automatycznych kontroli i analizuje incydenty, aby ulepszyć proces wdrożeń.",
        difficulty: "beginner",
        tags: ["devops", "culture", "delivery"],
        relatedIds: ["devops-ci", "devops-automation", "devops-observability"],
      },
      {
        id: "devops-ci",
        name: "CI",
        desc: "Continuous Integration często scala małe zmiany do wspólnej głównej gałęzi i waliduje je automatycznymi budowaniami oraz testami. CI wykrywa problemy z integracją wcześnie; samo w sobie nie wdraża oprogramowania na produkcję.",
        example:
          "Każdy pull request uruchamia linter, testy jednostkowe i budowanie, zanim będzie można go zmergować.",
        difficulty: "beginner",
        tags: ["devops", "ci-cd", "automation"],
        relatedIds: [
          "devops-pipeline",
          "devops-build",
          "devops-test-automation",
          "devops-cd",
        ],
      },
      {
        id: "devops-cd",
        name: "CD",
        desc: "Continuous Delivery utrzymuje każdą zwalidowaną zmianę w stanie gotowym do wdrożenia, natomiast Continuous Deployment automatycznie wypuszcza spełniające kryteria zmiany na produkcję. CD może oznaczać dowolną z tych praktyk, więc zespoły powinny jasno określić, którego znaczenia używają.",
        example:
          "Pipeline publikuje przetestowanego kandydata wydania; w continuous delivery człowiek zatwierdza produkcję, ale praktyka deploymentu poszłaby dalej automatycznie.",
        difficulty: "intermediate",
        tags: ["devops", "ci-cd", "delivery"],
        relatedIds: [
          "devops-continuous-delivery",
          "devops-continuous-deployment",
          "devops-deployment",
        ],
      },
      {
        id: "devops-continuous-delivery",
        name: "Continuous Delivery",
        desc: "Continuous Delivery automatyzuje budowanie, testowanie i przygotowanie wydania tak, aby zmianę można było wdrożyć na żądanie. Zatwierdzenie produkcyjne może pozostać ręczne; ta bramka odróżnia je od w pełni automatycznego continuous deployment.",
        example:
          "Po przejściu testów akceptacyjnych podpisany artefakt wydania czeka na zatwierdzenie rolloutu produkcyjnego przez operatora.",
        difficulty: "intermediate",
        tags: ["devops", "ci-cd", "release"],
        relatedIds: [
          "devops-cd",
          "devops-continuous-deployment",
          "devops-release-management",
        ],
      },
      {
        id: "devops-continuous-deployment",
        name: "Continuous Deployment",
        desc: "Continuous Deployment automatycznie wypuszcza na produkcję każdą zmianę, która przejdzie pipeline dostarczania. Wymaga niezawodnych testów, obserwowalności i strategii rollbacku; sama automatyzacja nie czyni niebezpiecznej zmiany bezpieczną.",
        example:
          "Zmiana przechodząca kontrole jest stopniowo udostępniana użytkownikom bez osobnego ręcznego zatwierdzenia na produkcji.",
        difficulty: "advanced",
        tags: ["devops", "ci-cd", "deployment"],
        relatedIds: [
          "devops-cd",
          "devops-continuous-delivery",
          "devops-canary-deployment",
          "devops-rollback",
        ],
      },
      {
        id: "devops-infrastructure",
        name: "Infrastructure",
        desc: "Infrastruktura obejmuje zasoby obliczeniowe, pamięciowe, sieciowe, tożsamościowe i platformowe potrzebne do uruchamiania oprogramowania. Traktowanie jej jak zaprojektowanego systemu ujawnia zależności, pojemność, bezpieczeństwo i domeny awarii.",
        example:
          "Środowisko usługi obejmuje instancje aplikacji, bazę danych, sieć prywatną, DNS i monitoring.",
        difficulty: "beginner",
        tags: ["devops", "infrastructure", "architecture"],
        relatedIds: [
          "devops-iac",
          "devops-configuration-management",
          "devops-high-availability",
        ],
      },
      {
        id: "devops-configuration-management",
        name: "Configuration Management",
        desc: "Zarządzanie konfiguracją definiuje i spójnie stosuje pożądane ustawienia oprogramowania oraz systemu na wielu maszynach. Oddziela konfigurację specyficzną dla środowiska od kodu aplikacji i pomaga zapobiegać nieudokumentowanym zmianom ręcznym.",
        example:
          "Ansible pilnuje, aby każdy host webowy miał zatwierdzoną konfigurację NTP i limity usług.",
        difficulty: "intermediate",
        tags: ["devops", "configuration", "automation"],
        relatedIds: [
          "devops-ansible",
          "devops-configuration-drift",
          "operating-systems-environment-variables",
        ],
      },
      {
        id: "devops-automation",
        name: "Automation",
        desc: "Automatyzacja wykonuje powtarzalne zadania według jawnych reguł, ograniczając ręczną pracę i zmienność. Powinna obejmować walidację, w razie potrzeby idempotentność oraz bezpieczne zachowanie przy błędach, zamiast bezrefleksyjnie powtarzać ryzykowne akcje.",
        example:
          "Skrypt weryfikuje sumę kontrolną backupu bazy danych przed skopiowaniem go do magazynu poza lokalizacją.",
        difficulty: "beginner",
        tags: ["devops", "automation", "reliability"],
        relatedIds: [
          "devops-ci",
          "devops-configuration-management",
          "devops-pipeline",
          "automation",
        ],
      },
    ],
  },
  {
    category: "CI/CD",
    items: [
      {
        id: "devops-pipeline",
        name: "Pipeline",
        desc: "Pipeline CI/CD to uporządkowany przepływ etapów budowania, testowania, pakowania i wydawania wyzwalany zmianami kodu lub konfiguracji. Zależności i reguły promocji jasno określają, który artefakt został zwalidowany i gdzie może zostać wdrożony.",
        example:
          "Pipeline kompiluje commit, uruchamia testy jednostkowe i integracyjne, buduje obraz, skanuje go i publikuje.",
        difficulty: "beginner",
        tags: ["devops", "ci-cd", "automation"],
        relatedIds: [
          "devops-ci",
          "devops-build",
          "devops-test-automation",
          "devops-artifact-repository",
        ],
      },
      {
        id: "devops-build",
        name: "Build",
        desc: "Budowanie (build) przekształca źródła i zadeklarowane zależności w artefakty wykonywalne lub wdrożeniowe. Powtarzalne budowania używają kontrolowanych wejść, aby te same źródła i narzędzia dawały weryfikowalne wyniki.",
        example:
          "Pipeline kompiluje źródła, uruchamia testy jednostkowe i pakuje aplikację w wersjonowany plik binarny.",
        difficulty: "beginner",
        tags: ["devops", "ci-cd", "build"],
        relatedIds: [
          "devops-pipeline",
          "devops-artifact-repository",
          "devops-test-automation",
        ],
      },
      {
        id: "devops-test-automation",
        name: "Test Automation",
        desc: "Testy automatyczne uruchamiają powtarzalne sprawdzenia zmian w oprogramowaniu — od szybkich testów jednostkowych po wolniejsze integracyjne i end-to-end. Przejście zestawu testów daje dowód, a nie pewność poprawności; niestabilne (flaky) testy i nietestowane awarie osłabiają zaufanie.",
        example:
          "Pipeline uruchamia tymczasową bazę danych, stosuje migracje i wykonuje testy integracyjne repozytorium.",
        difficulty: "intermediate",
        tags: ["devops", "testing", "ci-cd"],
        relatedIds: ["devops-pipeline", "devops-ci", "test-pyramid"],
      },
      {
        id: "devops-deployment",
        name: "Deployment",
        desc: "Wdrożenie (deployment) instaluje lub aktywuje określoną wersję oprogramowania w środowisku. Wdrożenie to nie to samo co wydanie (release): kod może być wdrożony, ale niedostępny dla użytkowników za feature flagą.",
        example:
          "Pipeline wdraża wersję 2.4 na produkcję, podczas gdy feature flaga utrzymuje nowy przepływ koszyka wyłączony.",
        difficulty: "beginner",
        tags: ["devops", "ci-cd", "release"],
        relatedIds: [
          "devops-release-management",
          "devops-rollback",
          "devops-rolling-deployment",
        ],
      },
      {
        id: "devops-github-actions",
        name: "GitHub Actions",
        desc: "GitHub Actions to usługa automatyzacji przepływów pracy w GitHubie, zwykle konfigurowana plikami YAML i akcjami wielokrotnego użytku. Przypinaj zależności i ograniczaj zakres tokenów workflow, ponieważ akcje firm trzecich i kod z pull requestów wykonują się z uprawnieniami pipeline'u.",
        example:
          "Workflow uruchamia npm test na pull requestach i publikuje obraz kontenera dopiero po mergu do chronionej gałęzi main.",
        difficulty: "beginner",
        tags: ["devops", "ci-cd", "github"],
        relatedIds: [
          "devops-pipeline",
          "devops-ci",
          "devops-container-registry",
        ],
      },
      {
        id: "devops-gitlab-ci",
        name: "GitLab CI",
        desc: "GitLab CI definiuje zadania i etapy w konfiguracji pipeline'u w repozytorium i uruchamia je na zarejestrowanych runnerach. Izolacja runnerów, zmienne chronione i uprawnienia zadań są istotne, ponieważ kod pipeline'u może mieć dostęp do poświadczeń.",
        example:
          "Pipeline GitLaba testuje commit i buduje obraz wydania na dedykowanym, chronionym runnerze.",
        difficulty: "beginner",
        tags: ["devops", "ci-cd", "gitlab"],
        relatedIds: [
          "devops-pipeline",
          "devops-ci",
          "devops-container-registry",
        ],
      },
      {
        id: "devops-jenkins",
        name: "Jenkins",
        desc: "Jenkins to rozszerzalny serwer automatyzacji, który orkiestruje budowania i wdrożenia za pomocą zadań oraz wtyczek. Aktualizacje wtyczek, dostęp do kontrolera, izolacja agentów i zakres poświadczeń wymagają stałego utrzymania.",
        example:
          "Pipeline Jenkinsa pobiera commit, buduje kontener i wdraża go do przestrzeni nazw staging.",
        difficulty: "intermediate",
        tags: ["devops", "ci-cd", "automation"],
        relatedIds: ["devops-pipeline", "devops-build", "devops-deployment"],
      },
      {
        id: "devops-release-management",
        name: "Release Management",
        desc: "Zarządzanie wydaniami koordynuje wersjonowanie, walidację, zatwierdzenia, komunikację i dostarczanie wydania oprogramowania. Rozróżnia przetestowany artefakt od momentu i grona odbiorców, dla których udostępniana jest jego funkcjonalność.",
        example:
          "Zespół taguje wersję 3.1, zapisuje zmiany, weryfikuje podpis artefaktu i planuje rollout.",
        difficulty: "intermediate",
        tags: ["devops", "release", "delivery"],
        relatedIds: [
          "devops-deployment",
          "devops-artifact-repository",
          "devops-rollback",
        ],
      },
      {
        id: "devops-artifact-repository",
        name: "Artifact Repository",
        desc: "Repozytorium artefaktów przechowuje wersjonowane wyniki budowania, takie jak paczki, obrazy kontenerów i archiwa wydań. Niezmienne wersje i pochodzenie (provenance) pomagają upewnić się, że na produkcję trafia dokładnie ten artefakt, który był testowany.",
        example:
          "CI publikuje payments:2.8.1 po digescie, a produkcja wdraża dokładnie ten digest zamiast przebudowywać źródła.",
        difficulty: "intermediate",
        tags: ["devops", "artifacts", "supply-chain"],
        relatedIds: [
          "devops-build",
          "devops-container-registry",
          "devops-release-management",
        ],
      },
    ],
  },
  {
    category: "Containers and Orchestration",
    items: [
      {
        id: "devops-container",
        name: "Container",
        desc: "Kontener to odizolowane środowisko procesowe zbudowane z mechanizmów systemu operacyjnego, takich jak przestrzenie nazw (namespaces) i kontrola zasobów; współdzieli jądro hosta, zamiast zawierać pełne jądro gościa. Izolacja jest użyteczna, ale nie stanowi absolutnej granicy bezpieczeństwa wobec przejętego hosta lub runtime'u.",
        example:
          "Uruchom workera z systemem plików tylko do odczytu, ograniczonym CPU i pamięcią oraz bez zbędnych capabilities Linuksa.",
        difficulty: "intermediate",
        tags: ["devops", "containers", "operating-systems"],
        relatedIds: [
          "devops-docker",
          "operating-systems-kernel",
          "operating-systems-process",
          "devops-kubernetes",
        ],
      },
      {
        id: "devops-docker",
        name: "Docker",
        desc: "Docker dostarcza narzędzia i API do budowania oraz uruchamiania kontenerów i obrazów zgodnych z OCI. Docker to platforma i workflow, podczas gdy kontener jest odizolowanym procesem, a obraz to jego spakowany system plików i metadane.",
        example:
          "docker run --read-only --memory=512m app:1.2 uruchamia obraz z rootem tylko do odczytu i limitem pamięci.",
        difficulty: "beginner",
        tags: ["devops", "docker", "containers"],
        relatedIds: [
          "devops-container",
          "devops-docker-image",
          "devops-dockerfile",
          "devops-docker-compose",
          "operating-systems-linux-architecture",
        ],
      },
      {
        id: "devops-docker-image",
        name: "Docker Image",
        desc: "Obraz kontenera to niezmienna, warstwowa paczka zawartości systemu plików i metadanych runtime'u używana do tworzenia kontenerów. Warstwy można keszować, ale obrazy należy przebudowywać i skanować, gdy zależności otrzymują poprawki bezpieczeństwa.",
        example:
          "Zbuduj wersjonowany obraz z przypiętej bazy i promuj ten sam digest obrazu przez testy i produkcję.",
        difficulty: "beginner",
        tags: ["devops", "docker", "images"],
        relatedIds: [
          "devops-docker",
          "devops-dockerfile",
          "devops-container-registry",
        ],
      },
      {
        id: "devops-dockerfile",
        name: "Dockerfile",
        desc: "Dockerfile deklaruje instrukcje budowy obrazu, w tym obraz bazowy, kopiowane pliki i domyślne polecenie. Małe zaufane bazy, przypięte wejścia, użytkownicy niebędący rootem i wykluczanie sekretów zmniejszają rozmiar obrazu oraz ryzyko.",
        example:
          "COPY package*.json ./, RUN npm ci --omit=dev, potem COPY plików aplikacji i ustawienie nie-rootowego USER.",
        difficulty: "beginner",
        tags: ["devops", "docker", "build"],
        relatedIds: [
          "devops-docker-image",
          "devops-docker",
          "devops-container-registry",
        ],
      },
      {
        id: "devops-docker-compose",
        name: "Docker Compose",
        desc: "Docker Compose opisuje i uruchamia wielokontenerową aplikację wraz z usługami, sieciami i wolumenami — szczególnie do developmentu i testów integracyjnych. Nie zastępuje mechanizmów harmonogramowania i dostępności produkcyjnego orkiestratora.",
        example:
          "compose.yaml uruchamia API i PostgreSQL z nazwanym wolumenem danych oraz health checkiem do testów lokalnych.",
        difficulty: "beginner",
        tags: ["devops", "docker", "development"],
        relatedIds: [
          "devops-docker",
          "devops-container",
          "databases-postgresql",
        ],
      },
      {
        id: "devops-container-registry",
        name: "Container Registry",
        desc: "Rejestr kontenerów przechowuje, wersjonuje i dystrybuuje obrazy kontenerów. Kontrola dostępu, podpisywanie obrazów, retencja i niezmienne digesty pomagają zapobiec dotarciu niezaufanych lub nadpisanych obrazów do wdrożeń.",
        example:
          "CI wypycha registry.example/api@sha256:..., a wdrożenie odwołuje się do zweryfikowanego digesta.",
        difficulty: "intermediate",
        tags: ["devops", "containers", "artifacts"],
        relatedIds: [
          "devops-docker-image",
          "devops-artifact-repository",
          "devops-github-actions",
        ],
      },
      {
        id: "devops-kubernetes",
        name: "Kubernetes",
        desc: "Kubernetes orkiestruje obciążenia skonteneryzowane za pomocą deklaratywnego API oraz kontrolerów, które uzgadniają obserwowany stan z pożądanym. Automatyzuje harmonogramowanie i odtwarzanie, ale dodaje złożoność operacyjną i nie czyni aplikacji automatycznie wysoce dostępną.",
        example:
          "Deployment żąda trzech replik API; kontroler zastępuje uszkodzonego Poda, aby przywrócić pożądaną liczbę.",
        difficulty: "advanced",
        tags: ["devops", "kubernetes", "orchestration"],
        relatedIds: [
          "devops-pod",
          "devops-kubernetes-deployment",
          "devops-service",
          "devops-ingress",
          "devops-helm",
        ],
      },
      {
        id: "devops-pod",
        name: "Pod",
        desc: "Pod to najmniejsza jednostka harmonogramowania w Kubernetesie, zawierająca jeden lub więcej ściśle powiązanych kontenerów współdzielących tożsamość sieciową i zadeklarowaną pamięć. Aplikacje zwykle zarządzają Podami przez kontrolery zamiast tworzyć wymienne Pody ręcznie.",
        example:
          "Pod API uruchamia kontener aplikacji oraz pomocniczy sidecar współdzielący jego przestrzeń nazw sieci.",
        difficulty: "intermediate",
        tags: ["devops", "kubernetes", "containers"],
        relatedIds: [
          "devops-kubernetes",
          "devops-kubernetes-deployment",
          "devops-service",
        ],
      },
      {
        id: "devops-kubernetes-deployment",
        name: "Deployment (Kubernetes)",
        desc: "Deployment w Kubernetesie zarządza pożądaną liczbą wymiennych Podów oraz wspiera kontrolowane aktualizacje i rollback jego szablonu Poda. Różni się od ogólnego pojęcia wdrażania aplikacji do środowiska.",
        example:
          "Ustaw replicas na cztery i zaktualizuj obraz; kontroler Deploymentu stopniowo zastępuje stare Pody.",
        difficulty: "intermediate",
        tags: ["devops", "kubernetes", "deployment"],
        relatedIds: [
          "devops-pod",
          "devops-kubernetes",
          "devops-rolling-deployment",
          "devops-rollback",
        ],
      },
      {
        id: "devops-service",
        name: "Service (Kubernetes)",
        desc: "Service w Kubernetesie zapewnia stabilny wirtualny endpoint dla zmieniającego się zestawu pasujących Podów. Abstrahuje rotację adresów IP Podów i może wystawiać ruch wewnętrznie lub zewnętrznie w zależności od swojego typu.",
        example:
          "Wewnętrzny Service typu ClusterIP kieruje żądania API do zdrowych Podów wybranych przez app=api.",
        difficulty: "intermediate",
        tags: ["devops", "kubernetes", "networking"],
        relatedIds: [
          "devops-pod",
          "devops-service-discovery",
          "devops-ingress",
        ],
      },
      {
        id: "devops-ingress",
        name: "Ingress",
        desc: "Ingress to API Kubernetesa dla reguł routingu HTTP(S) do usług w klastrze; te reguły musi zaimplementować kontroler Ingress. Samo utworzenie zasobu Ingress nie uruchamia load balancera ani nie zapewnia TLS, jeśli kontroler nie jest odpowiednio skonfigurowany.",
        example:
          "Kontroler kieruje shop.example.test/orders do Service'u orders i kończy TLS przy użyciu skonfigurowanego certyfikatu.",
        difficulty: "intermediate",
        tags: ["devops", "kubernetes", "networking"],
        relatedIds: [
          "devops-service",
          "devops-reverse-proxy",
          "devops-tls-termination",
          "devops-load-balancer",
        ],
      },
      {
        id: "devops-helm",
        name: "Helm",
        desc: "Helm pakuje i szablonuje zasoby Kubernetesa jako wersjonowane charty z konfigurowalnymi wartościami. Szablony ułatwiają ponowne użycie, ale powinny być renderowane i walidowane, aby zmiany konfiguracji pozostawały czytelne w review i deterministyczne.",
        example:
          "helm upgrade --install api ./chart -f production.yaml wdraża chart z wartościami produkcyjnymi.",
        difficulty: "intermediate",
        tags: ["devops", "kubernetes", "packaging"],
        relatedIds: [
          "devops-kubernetes",
          "devops-iac",
          "devops-configuration-management",
        ],
      },
    ],
  },
  {
    category: "Infrastructure as Code",
    items: [
      {
        id: "devops-iac",
        name: "Infrastructure as Code (IaC)",
        desc: "Infrastructure as Code definiuje infrastrukturę w plikach pod kontrolą wersji i nadających się do review, a następnie stosuje ją przez powtarzalne narzędzia. IaC poprawia spójność, ale nadal może dokonać destrukcyjnych zmian — plany, review i kontrola dostępu pozostają konieczne.",
        example:
          "Przejrzany terraform plan pokazuje, że zmiana dodaje podsieć bez odtwarzania produkcyjnej bazy danych.",
        difficulty: "intermediate",
        tags: ["devops", "iac", "automation"],
        relatedIds: [
          "devops-terraform",
          "devops-state-management",
          "devops-provisioning",
        ],
      },
      {
        id: "devops-terraform",
        name: "Terraform",
        desc: "Terraform to deklaratywne narzędzie IaC, które porównuje konfigurację ze stanem zarządzanym przez providera i proponuje zmiany zasobów. Stan mapuje konfigurację na rzeczywiste zasoby i musi być chroniony, bezpiecznie współdzielony oraz backupowany.",
        example:
          "terraform plan podgląda zmianę reguły security group, zanim autoryzowany apply zaktualizuje infrastrukturę w chmurze.",
        difficulty: "intermediate",
        tags: ["devops", "terraform", "iac"],
        relatedIds: [
          "devops-iac",
          "devops-state-management",
          "devops-provisioning",
          "devops-configuration-drift",
        ],
      },
      {
        id: "devops-ansible",
        name: "Ansible",
        desc: "Ansible automatyzuje konfigurację i orkiestrację poprzez inventory oraz playbooki, zwykle używając SSH dla zarządzanych hostów Linux. Idempotentne moduły pomagają doprowadzić maszyny do pożądanego stanu; dowolne polecenia powłoki mogą nie być idempotentne.",
        example:
          "Playbook instaluje nginxa i pilnuje, aby jego usługa była włączona oraz uruchomiona na każdym hoście webowym.",
        difficulty: "intermediate",
        tags: ["devops", "ansible", "configuration"],
        relatedIds: [
          "devops-configuration-management",
          "devops-provisioning",
          "operating-systems-services",
        ],
      },
      {
        id: "devops-configuration-drift",
        name: "Configuration Drift",
        desc: "Dryf konfiguracji (configuration drift) to różnica między zadeklarowanym stanem pożądanym a faktycznym stanem wdrożonym, często wywołana ręcznymi edycjami lub niespójną automatyzacją. Wykrywanie dryfu pozwala zespołom ocenić zmianę, uzgodnić stan lub świadomie zaktualizować źródło prawdy.",
        example:
          "Reguła firewalla w chmurze została zmieniona ręcznie; kolejny terraform plan raportuje różnicę względem kontroli wersji.",
        difficulty: "intermediate",
        tags: ["devops", "configuration", "iac"],
        relatedIds: [
          "devops-terraform",
          "devops-ansible",
          "devops-configuration-management",
        ],
      },
      {
        id: "devops-state-management",
        name: "State Management (IaC)",
        desc: "Stan IaC rejestruje relację między zadeklarowanymi zasobami a infrastrukturą utworzoną przez narzędzie. Chroń go przed ujawnieniem i współbieżnym zapisem; stan to metadane operacyjne, a nie backup właściwych danych aplikacji.",
        example:
          "Zespół przechowuje stan Terraforma w zablokowanym zdalnym backendzie z szyfrowaniem i ograniczonym dostępem.",
        difficulty: "advanced",
        tags: ["devops", "iac", "terraform", "state"],
        relatedIds: [
          "devops-iac",
          "devops-terraform",
          "devops-configuration-drift",
        ],
      },
      {
        id: "devops-provisioning",
        name: "Provisioning",
        desc: "Provisioning tworzy lub alokuje zasoby i konfigurację potrzebne obciążeniu, np. sieci, maszyny, konta czy bazy danych. Różni się od wdrażania aplikacji (deployment), które instaluje wydanie oprogramowania na dostępnej infrastrukturze.",
        example:
          "Przygotuj prywatną podsieć i instancję bazy danych, zanim pipeline wydania wdroży API.",
        difficulty: "intermediate",
        tags: ["devops", "infrastructure", "iac"],
        relatedIds: ["devops-iac", "devops-terraform", "devops-deployment"],
      },
    ],
  },
  {
    category: "Networking and Infrastructure",
    items: [
      {
        id: "devops-reverse-proxy",
        name: "Reverse Proxy",
        desc: "Reverse proxy odbiera żądania w imieniu usług backendowych i kieruje, filtruje lub kończy połączenia przed przekazaniem ruchu dalej. W przeciwieństwie do forward proxy, które reprezentuje klientów, stoi po stronie usługi i może centralizować TLS oraz routing.",
        example:
          "Nginx kieruje /api do puli aplikacji i bezpośrednio serwuje zasoby statyczne.",
        difficulty: "intermediate",
        tags: ["devops", "networking", "proxy"],
        relatedIds: [
          "networking-proxy",
          "devops-load-balancer",
          "devops-tls-termination",
        ],
      },
      {
        id: "devops-load-balancer",
        name: "Load Balancer",
        desc: "Load balancer rozdziela żądania między cele zgodnie z politykami routingu i stanu zdrowia. Może poprawić pojemność i dostępność, ale tylko wtedy, gdy stan aplikacji i zależności tolerują wiele instancji, a health checki odzwierciedlają gotowość.",
        example:
          "Load balancer warstwy 7 wysyła żądania HTTPS tylko do zdrowych instancji API w dwóch strefach.",
        difficulty: "intermediate",
        tags: ["devops", "networking", "availability"],
        relatedIds: [
          "devops-reverse-proxy",
          "devops-high-availability",
          "devops-ingress",
        ],
      },
      {
        id: "devops-dns",
        name: "DNS (Infrastructure)",
        desc: "DNS mapuje nazwy na rekordy, takie jak adresy IP i aliasy usług, pozwalając klientom odnajdywać infrastrukturę bez wpisywania adresów na sztywno. Keszowanie i TTL sprawiają, że zmiana rekordu może nie zadziałać od razu wszędzie.",
        example:
          "api.example.test wskazuje na adres load balancera, podczas gdy wewnętrzne nazwy usług rozwiązują się tylko w sieci prywatnej.",
        difficulty: "beginner",
        tags: ["devops", "networking", "dns"],
        relatedIds: ["dns", "devops-service-discovery", "devops-load-balancer"],
      },
      {
        id: "devops-cdn",
        name: "CDN (Infrastructure)",
        desc: "Content Delivery Network keszuje lub serwuje treści z geograficznie rozproszonych lokalizacji brzegowych (edge), aby zmniejszyć opóźnienia i obciążenie originu. Polityka cache, unieważnianie i kontrola treści prywatnych decydują o tym, czy użytkownicy otrzymają poprawne i autoryzowane dane.",
        example:
          "CDN serwuje wersjonowane zasoby statyczne blisko użytkowników, podczas gdy API pozostaje kierowane do usługi origin.",
        difficulty: "beginner",
        tags: ["devops", "networking", "performance"],
        relatedIds: ["cdn", "devops-reverse-proxy", "devops-observability"],
      },
      {
        id: "devops-tls-termination",
        name: "TLS Termination",
        desc: "Terminacja TLS odszyfrowuje przychodzące połączenie TLS na proxy lub load balancerze, który następnie przekazuje ruch do backendu. Wewnętrzny odcinek nadal wymaga jawnej decyzji dotyczącej zaufania i szyfrowania; samo zewnętrzne TLS nie zabezpiecza każdego segmentu sieci.",
        example:
          "Kontroler Ingress kończy HTTPS i ponownie szyfruje połączenie do usługi przy użyciu wewnętrznego certyfikatu.",
        difficulty: "intermediate",
        tags: ["devops", "networking", "security", "tls"],
        relatedIds: [
          "tls",
          "mutual-tls",
          "devops-reverse-proxy",
          "devops-ingress",
        ],
      },
      {
        id: "devops-api-gateway",
        name: "API Gateway (Infrastructure)",
        desc: "API gateway to brzegowy komponent, który kieruje żądania API i może wymuszać uwierzytelnianie, limity, transformacje lub agregację. Uzupełnia, a nie zastępuje autoryzację na poziomie usługi i przemyślany projekt API.",
        example:
          "Gateway waliduje token, nakłada limit żądań na klienta i kieruje /orders do usługi orders.",
        difficulty: "intermediate",
        tags: ["devops", "networking", "api", "security"],
        relatedIds: [
          "api-gateway",
          "api-gateway-security",
          "devops-reverse-proxy",
        ],
      },
      {
        id: "devops-service-discovery",
        name: "Service Discovery",
        desc: "Service discovery pozwala obciążeniom odnajdywać bieżące instancje po logicznej tożsamości zamiast stałych adresów hostów. Dynamiczne rejestry lub DNS platformy obsługują zmieniające się endpointy; klienci nadal potrzebują timeoutów, obsługi stanu zdrowia i limitów ponowień.",
        example:
          "Klient Kubernetesa rozwiązuje stabilną nazwę Service orders, podczas gdy Pody są zastępowane w trakcie rolloutu.",
        difficulty: "intermediate",
        tags: ["devops", "networking", "distributed-systems"],
        relatedIds: [
          "devops-service",
          "devops-dns",
          "operating-systems-services",
        ],
      },
    ],
  },
  {
    category: "Observability",
    items: [
      {
        id: "devops-logging",
        name: "Logging",
        desc: "Logowanie zapisuje pojedyncze zdarzenia wraz z kontekstem, takim jak znacznik czasu, poziom ważności i identyfikator żądania. Logi strukturalne łatwiej odpytywać niż dowolny tekst; dane wrażliwe należy wykluczyć lub zanonimizować przed zebraniem.",
        example:
          "API emituje ostrzeżenie JSON z request_id i error_code, ale bez tokenu dostępu użytkownika.",
        difficulty: "beginner",
        tags: ["devops", "observability", "logs"],
        relatedIds: [
          "devops-observability",
          "devops-monitoring",
          "correlation-id",
        ],
      },
      {
        id: "devops-metrics",
        name: "Metrics",
        desc: "Metryki to pomiary liczbowe agregowane w czasie, przydatne do śledzenia trendów, wskaźników i warunków alertów. Histogramy lepiej zachowują rozkład niż średnie, natomiast etykiety o wysokiej kardynalności mogą przeciążyć magazyn i system zapytań.",
        example:
          "Histogram czasu trwania żądania śledzi przedziały opóźnień, dzięki czemu zespół może wyliczyć p95 z pięciu minut.",
        difficulty: "intermediate",
        tags: ["devops", "observability", "monitoring"],
        relatedIds: [
          "devops-monitoring",
          "devops-prometheus",
          "devops-alerting",
        ],
      },
      {
        id: "devops-distributed-tracing",
        name: "Distributed Tracing",
        desc: "Śledzenie rozproszone (distributed tracing) śledzi żądanie przez wiele usług jako powiązane spany, ujawniając, gdzie występują opóźnienia lub błędy. Kontekst trace'a musi być propagowany przez granice usług, a próbkowanie kontroluje koszty; trace nie zastępuje logów ani metryk.",
        example:
          "Trace pokazuje, że żądanie API spędza większość czasu na oczekiwaniu na zapytanie do bazy danych w usłudze orders.",
        difficulty: "intermediate",
        tags: ["devops", "observability", "tracing"],
        relatedIds: [
          "distributed-tracing",
          "devops-opentelemetry",
          "devops-logging",
          "devops-observability",
        ],
      },
      {
        id: "devops-observability",
        name: "Observability",
        desc: "Obserwowalność to zdolność wnioskowania o wewnętrznym zachowaniu systemu na podstawie emitowanej telemetrii, zwykle logów, metryk i trace'ów. Różni się od predefiniowanych sprawdzeń w monitoringu tym, że wspiera badanie nieoczekiwanych stanów oraz znanych awarii.",
        example:
          "Skoreluj metrykę skoku opóźnień z trace'ami i logami strukturalnymi, aby zlokalizować wolną zależność podrzędną.",
        difficulty: "intermediate",
        tags: ["devops", "observability", "reliability"],
        relatedIds: [
          "devops-logging",
          "devops-metrics",
          "devops-distributed-tracing",
          "devops-monitoring",
        ],
      },
      {
        id: "devops-monitoring",
        name: "Monitoring",
        desc: "Monitoring w sposób ciągły sprawdza sygnały systemowe względem oczekiwanego zachowania i pomaga wykrywać znane problemy. Użyteczny monitoring obejmuje stan usługi widoczny dla użytkownika, a nie tylko żywotność hosta, która może pozostać zielona, gdy żądania zawodzą.",
        example:
          "Sprawdzenie dostępności odpytuje rzeczywisty endpoint zdrowia i zapisuje opóźnienie oraz wskaźnik błędów spoza klastra.",
        difficulty: "beginner",
        tags: ["devops", "observability", "reliability"],
        relatedIds: [
          "devops-observability",
          "devops-metrics",
          "devops-alerting",
        ],
      },
      {
        id: "devops-alerting",
        name: "Alerting",
        desc: "Alertowanie powiadamia dyżurnych, gdy sygnał wskazuje na wymagający działania wpływ na użytkownika lub system. Alerty powinny mieć jasnego właściciela i instrukcję reakcji; wzywanie przy każdym chwilowym wahaniu metryki tworzy szum i zmęczenie alertami.",
        example:
          "Wzywaj przy utrzymującym się spalaniu budżetu błędów zamiast przy pojedynczym krótkim skoku CPU.",
        difficulty: "intermediate",
        tags: ["devops", "observability", "incident-response"],
        relatedIds: [
          "devops-monitoring",
          "devops-prometheus",
          "devops-slo",
          "alerting",
        ],
      },
      {
        id: "devops-prometheus",
        name: "Prometheus",
        desc: "Prometheus to system monitoringu zbierający etykietowane metryki szeregów czasowych, zwykle poprzez odpytywanie (scraping) endpointów HTTP, i oceniający reguły alertów. Kardynalność etykiet oraz retencja wymagają kontroli, aby uniknąć nieoczekiwanych kosztów pamięci i zapytań.",
        example:
          "Prometheus scrapuje /metrics z instancji API i wylicza tempo odpowiedzi HTTP 5xx.",
        difficulty: "intermediate",
        tags: ["devops", "observability", "metrics"],
        relatedIds: [
          "devops-metrics",
          "devops-alerting",
          "devops-grafana",
          "devops-opentelemetry",
        ],
      },
      {
        id: "devops-grafana",
        name: "Grafana",
        desc: "Grafana wizualizuje metryki, logi i trace'y ze skonfigurowanych źródeł danych przy użyciu dashboardów i zapytań. Dashboard jest przydatny do eksploracji, ale nie powinien zastępować przetestowanego alertu ani udokumentowanego runbooka operacyjnego.",
        example:
          "Dashboard rysuje liczbę żądań, opóźnienie p95 i współczynnik błędów dla tej samej usługi w oknie wdrożenia.",
        difficulty: "beginner",
        tags: ["devops", "observability", "visualization"],
        relatedIds: [
          "devops-prometheus",
          "devops-metrics",
          "devops-observability",
        ],
      },
      {
        id: "devops-opentelemetry",
        name: "OpenTelemetry",
        desc: "OpenTelemetry dostarcza niezależne od dostawcy API, SDK oraz kolektory do generowania i eksportowania trace'ów, metryk i logów. Standaryzuje instrumentację i transport, ale nadal potrzebny jest backend do przechowywania i analizy telemetrii.",
        example:
          "Aplikacja instrumentuje spany HTTP oraz bazy danych, a następnie eksportuje je przez OpenTelemetry Collector.",
        difficulty: "intermediate",
        tags: ["devops", "observability", "instrumentation"],
        relatedIds: [
          "devops-distributed-tracing",
          "distributed-tracing",
          "devops-prometheus",
        ],
      },
    ],
  },
  {
    category: "Deployment and Reliability",
    items: [
      {
        id: "devops-blue-green-deployment",
        name: "Blue-Green Deployment",
        desc: "Wdrożenie blue-green utrzymuje dwa środowiska zbliżone do produkcyjnego i przełącza ruch ze starej wersji na nową po walidacji. Szybki rollback jest możliwy przez przełączenie z powrotem, o ile zmiany danych pozostają kompatybilne.",
        example:
          "Wdróż wersję B obok wersji A, uruchom testy dymne (smoke tests), a potem zmień cel load balancera na B.",
        difficulty: "intermediate",
        tags: ["devops", "deployment", "release-strategy"],
        relatedIds: [
          "devops-deployment",
          "devops-rollback",
          "devops-high-availability",
        ],
      },
      {
        id: "devops-canary-deployment",
        name: "Canary Deployment",
        desc: "Wdrożenie kanarkowe (canary) udostępnia nową wersję małej części ruchu i rozszerza ekspozycję, porównując sygnały zdrowia. Ogranicza zasięg awarii, ale wymaga reprezentatywnego ruchu, sensownych metryk oraz szybkiej ścieżki zatrzymania lub rollbacku.",
        example:
          "Wyślij 5% żądań do nowej wersji API i zwiększ do 25% tylko wtedy, gdy opóźnienia i błędy pozostaną w granicach.",
        difficulty: "advanced",
        tags: ["devops", "deployment", "release-strategy"],
        relatedIds: [
          "devops-rolling-deployment",
          "devops-rollback",
          "devops-sli",
          "devops-slo",
        ],
      },
      {
        id: "devops-rolling-deployment",
        name: "Rolling Deployment",
        desc: "Wdrożenie kroczące (rolling) zastępuje instancje stopniowo, utrzymując pojemność usługi. Wymaga kompatybilnych wstecznie zmian w aplikacji i danych, ponieważ stara oraz nowa wersja działają równolegle podczas rolloutu.",
        example:
          "Aktualizuj po dwie repliki API naraz, podczas gdy kontrole gotowości trzymają niegotowe instancje poza ruchem.",
        difficulty: "intermediate",
        tags: ["devops", "deployment", "availability"],
        relatedIds: [
          "devops-kubernetes-deployment",
          "devops-canary-deployment",
          "devops-rollback",
        ],
      },
      {
        id: "devops-rollback",
        name: "Rollback",
        desc: "Rollback przywraca wcześniej znaną wersję aplikacji lub konfiguracji po problematycznej zmianie. Zmiany schematu bazy danych mogą być nieodwracalne, więc migracje typu expand-and-contract oraz poprawki w przód (forward fix) są często bezpieczniejsze niż ślepy rollback.",
        example:
          "Cofnij obraz usługi do ostatniego zdrowego digesta, zachowując kompatybilną wstecznie kolumnę w bazie danych.",
        difficulty: "intermediate",
        tags: ["devops", "deployment", "recovery"],
        relatedIds: [
          "devops-deployment",
          "devops-blue-green-deployment",
          "devops-canary-deployment",
          "devops-rolling-deployment",
        ],
      },
      {
        id: "devops-high-availability",
        name: "High Availability",
        desc: "Wysoka dostępność ogranicza przerwy w działaniu usługi poprzez redundancję, wykrywanie awarii i odtwarzanie w obrębie komponentów lub stref. Nie oznacza zerowego przestoju; współdzielone zależności i nietestowany failover mogą pozostać pojedynczymi punktami awarii.",
        example:
          "Uruchamiaj bezstanowe instancje API w dwóch strefach za routingiem uwzględniającym stan zdrowia i replikuj krytyczne dane.",
        difficulty: "advanced",
        tags: ["devops", "reliability", "availability"],
        relatedIds: [
          "devops-disaster-recovery",
          "devops-fault-tolerance",
          "devops-load-balancer",
          "databases-replication",
        ],
      },
      {
        id: "devops-disaster-recovery",
        name: "Disaster Recovery",
        desc: "Odtwarzanie po awarii (disaster recovery) to plan i zdolność przywrócenia usług oraz danych po poważnej awarii lub utracie lokalizacji. RTO określa docelowy czas odtworzenia, a RPO tolerowane okno utraty danych; ćwiczenia pokazują, czy oba cele są osiągalne.",
        example:
          "Odtwórz bazę danych w drugim regionie z przetestowanych kopii zapasowych i sprawdź, czy odzyskiwanie mieści się w czterogodzinnym RTO.",
        difficulty: "advanced",
        tags: ["devops", "recovery", "business-continuity"],
        relatedIds: [
          "databases-backup-recovery",
          "databases-point-in-time-recovery",
          "devops-high-availability",
        ],
      },
      {
        id: "devops-scalability",
        name: "Scalability",
        desc: "Skalowalność opisuje, jak system radzi sobie ze wzrostem zapotrzebowania poprzez dodawanie pojemności pionowo lub poziomo. Samo skalowanie mocy obliczeniowej może nie pomóc, jeśli wąskim gardłem jest baza danych, blokada, sieć lub zewnętrzna zależność.",
        example:
          "Dodaj bezstanowe repliki API za balancerem, a następnie zmierz, czy pojemność bazy danych staje się kolejnym ograniczeniem.",
        difficulty: "intermediate",
        tags: ["devops", "performance", "architecture"],
        relatedIds: [
          "devops-kubernetes",
          "databases-sharding",
          "devops-load-balancer",
        ],
      },
      {
        id: "devops-fault-tolerance",
        name: "Fault Tolerance",
        desc: "Odporność na błędy (fault tolerance) pozwala systemowi nadal świadczyć zdefiniowaną usługę pomimo awarii komponentów poprzez redundancję, izolację lub działanie w trybie zdegradowanym. Różni się od zapobiegania awariom i musi być testowana w realistycznych scenariuszach.",
        example:
          "Usługa serwuje skeszowaną treść publiczną, gdy jej zależność od rekomendacji jest niedostępna.",
        difficulty: "advanced",
        tags: ["devops", "reliability", "resilience"],
        relatedIds: [
          "devops-high-availability",
          "devops-disaster-recovery",
          "circuit-breaker",
        ],
      },
      {
        id: "devops-sli",
        name: "SLI",
        desc: "Service Level Indicator to mierzony sygnał zachowania usługi, taki jak dostępność, opóźnienie czy odsetek udanych żądań. Jego zapytanie i definicja kwalifikujących się zdarzeń muszą odpowiadać ocenianej ścieżce użytkownika.",
        example:
          "SLI = udane kwalifikujące się żądania / wszystkie kwalifikujące się żądania w kroczącym oknie 30 dni.",
        difficulty: "intermediate",
        tags: ["devops", "reliability", "metrics"],
        relatedIds: ["devops-slo", "devops-sla", "devops-metrics"],
      },
      {
        id: "devops-slo",
        name: "SLO",
        desc: "Service Level Objective to docelowa wartość dla SLI w określonym oknie czasowym, używana do kierowania pracami nad niezawodnością i decyzjami o budżecie błędów. SLO jest celem wewnętrznym, a nie automatycznie obietnicą umowną dla klientów.",
        example:
          "Ustaw cel 99,9% udanych żądań w ciągu 30 dni, a następnie użyj pozostałego budżetu błędów do oceny ryzyka wydania.",
        difficulty: "intermediate",
        tags: ["devops", "reliability", "objectives"],
        relatedIds: [
          "devops-sli",
          "devops-sla",
          "devops-alerting",
          "devops-canary-deployment",
        ],
      },
      {
        id: "devops-sla",
        name: "SLA",
        desc: "Service Level Agreement to umowa zewnętrzna opisująca zobowiązania usługowe i często rekompensaty w przypadku ich niedotrzymania. Może wykorzystywać SLI i SLO, ale ma charakter kontraktowy i nie powinna być traktowana wyłącznie jako dashboard inżynieryjny.",
        example:
          "Umowa z dostawcą obiecuje 99,9% miesięcznej dostępności i definiuje kredyty usługowe, jeśli zmierzony cel nie zostanie osiągnięty.",
        difficulty: "intermediate",
        tags: ["devops", "reliability", "agreement"],
        relatedIds: ["devops-sli", "devops-slo", "devops-high-availability"],
      },
    ],
  },
];
