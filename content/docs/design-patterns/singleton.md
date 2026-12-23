# Singleton

Singleton to wzorzec kreacyjny, który gwarantuje istnienie tylko jednej instancji danego typu oraz udostępnia jeden punkt dostępu do niej.

## Problem

Niektóre zasoby są współdzielone przez wiele części aplikacji i powinny mieć jeden wspólny stan, na przykład konfiguracja, rejestr lub pula połączeń.

## Przykład

```go
var (
    instance *Config
    once sync.Once
)

func GetConfig() *Config {
    once.Do(func() {
        instance = &Config{}
    })
    return instance
}
```

## Zalety

- Zapewnia jeden, kontrolowany punkt dostępu.
- Odkłada inicjalizację do momentu pierwszego użycia.
- Współdzieli ograniczony zasób między klientami.

## Wady

- Tworzy globalny stan, który utrudnia testowanie.
- Może maskować ukryte zależności między modułami.
- W środowisku wielowątkowym wymagane są właściwe mechanizmy synchronizacji.

## Kiedy stosować

Singleton warto rozważyć, gdy współdzielony zasób musi istnieć dokładnie jeden raz i bezpieczna inicjalizacja jest kluczowa. W wielu aplikacjach jawne wstrzykiwanie zależności może być bardziej czytelną alternatywą.
