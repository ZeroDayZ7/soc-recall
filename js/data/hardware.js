export const HARDWARE_DATA = [
  {
    category: "Procesor (CPU) i pamięć operacyjna",
    items: [
      {
        id: "cpu-central-processing-unit",
        name: "CPU (Central Processing Unit)",
        desc: "Jednostka centralna - wykonuje podstawowe instrukcje programu, operacje arytmetyczno-logiczne i steruje pracą pozostałych podzespołów.",
        example:
          "Procesor 8-rdzeniowy / 16-wątkowy taktowany zegarem 5.0 GHz z pamięcią cache L3.",
      },
      {
        id: "gpu-graphics-processing-unit",
        name: "GPU (Graphics Processing Unit)",
        desc: "Procesor graficzny - wyspecjalizowany układ do równoległego przetwarzania tysięcy wątków (renderowanie 3D, akceleracja wideo, AI/ML).",
        example:
          "Karta graficzna z rdzeniami CUDA/RT używana do gier w 4K oraz trenowania modeli AI.",
      },
      {
        id: "npu-neural-processing-unit",
        name: "NPU (Neural Processing Unit)",
        desc: "Akcelerator obliczeń tensorowych i macierzowych - wyspecjalizowany pod wykonywanie operacji sieci neuronowych przy niskim poborze mocy.",
        example:
          "Jednostka NPU w procesorze lub SoC licząca kwantowane modele AI (INT8/FP16) bez obciążania GPU.",
      },
      {
        id: "alu-arithmetic-logic-unit",
        name: "ALU (Arithmetic Logic Unit)",
        desc: "Jednostka arytmetyczno-logiczna wewnątrz rdzenia CPU - wykonuje dodawanie, przesunięcia bitowe oraz operacje logiczne (AND, OR, XOR).",
        example:
          "Obliczenie adresu pamięci albo maski bitowej w jednym takcie zegara ALU.",
      },
      {
        id: "fpu-floating-point-unit",
        name: "FPU (Floating-Point Unit)",
        desc: "Jednostka zmiennoprzecinkowa - obsługuje obliczenia na liczbach ułamkowych (IEEE 754), kluczowe w fizyce, grafice i symulacjach.",
        example:
          "Przeliczanie wektorów i macierzy zmiennoprzecinkowych w silniku fizycznym lub DSP.",
      },
      {
        id: "isa-instruction-set-architecture",
        name: "ISA (Instruction Set Architecture)",
        desc: "Specyfikacja zestawu rozkazów procesora, rejestrów i modelu pamięci - kontrakt między kodem maszynowym a sprzętem.",
        example:
          "x86-64, ARM64 (AArch64) lub RISC-V - ten sam kod w C/Rust kompiluje się pod inną ISA.",
      },
      {
        id: "ipc-instructions-per-cycle",
        name: "IPC (Instructions Per Cycle)",
        desc: "Średnia liczba instrukcji wykonanych przez rdzeń CPU w pojedynczym cyklu zegara - miara efektywności mikroarchitektury.",
        example:
          "Wyższe IPC sprawia, że procesor 4.5 GHz potrafi być szybszy niż starszy układ 5.0 GHz.",
      },
      {
        id: "tdp-thermal-design-power",
        name: "TDP (Thermal Design Power)",
        desc: "Znamionowy współczynnik mocy cieplnej, na podstawie którego projektuje się układ chłodzenia - nie jest to twardy limit chwilowego poboru watów.",
        example:
          "CPU o TDP 65 W może w krótkim boostcie pobierać ponad 100 W, zanim zadziałają limity PL1/PL2.",
      },
      {
        id: "ram-random-access-memory",
        name: "RAM (Random Access Memory)",
        desc: "Pamięć operacyjna o dostępie swobodnym - szybka, ulotna pamięć robocza przechowująca aktywne dane i kod programów.",
        example:
          "32 GB DDR5-6000 CL30 w trybie dual-channel (dwa moduły po 16 GB).",
      },
      {
        id: "sram-static-ram",
        name: "SRAM (Static Random-Access Memory)",
        desc: "Szybka pamięć statyczna budowana na przerzutnikach (zwykle 6 tranzystorów na bit) - nie wymaga odświeżania, używana na pamięć cache CPU.",
        example:
          "Pamięć cache L1, L2 i L3 wbudowana bezpośrednio w krzem procesora.",
      },
      {
        id: "dram-dynamic-ram",
        name: "DRAM (Dynamic Random-Access Memory)",
        desc: "Pamięć dynamiczna przechowująca bity w mikroskopijnych kondensatorach - wymaga okresowego odświeżania (refresh), tańsza i pojemniejsza niż SRAM.",
        example:
          "Główna pamięć systemowa DDR oraz pamięć buforowa na dyskach SSD i kartach graficznych.",
      },
      {
        id: "ecc-error-correcting-code",
        name: "ECC (Error-Correcting Code)",
        desc: "Nadmiarowe bity korekcyjne w pamięci - wykrywa błędy wielobitowe i automatycznie koryguje pojedyncze przekłamania bitów (bit-flip).",
        example:
          "Pamięć ECC na serwerach, stacjach roboczych lub w krytycznych węzłach przechowujących dane.",
      },
      {
        id: "xmp-expo-memory-profiles",
        name: "XMP / EXPO (Extreme Memory Profile / Extended Profiles for Overclocking)",
        desc: "Fabryczne profile SPD w modułach RAM zapisujące wyższe taktowanie, opóźnienia (timings) i napięcia niż bazowy standard JEDEC.",
        example:
          "Włączenie profilu EXPO/XMP w UEFI podnosi DDR5 z bazowych 4800 MT/s do 6000 MT/s.",
      },
    ],
  },
  {
    category: "Płyta główna, magistrala i I/O",
    items: [
      {
        id: "pci-peripheral-component-interconnect",
        name: "PCI / PCIe (Peripheral Component Interconnect Express)",
        desc: "Szeregowa magistrala rozszerzeń o dużej przepustowości łącząca płytę główną z GPU, dyskami NVMe, kartami sieciowymi czy kontrolerami.",
        example:
          "Slot PCIe 4.0 x16 dla karty graficznej lub PCIe 5.0 x4 dla szybkiego dysku SSD NVMe.",
      },
      {
        id: "uefi-unified-extensible-firmware-interface",
        name: "UEFI (Unified Extensible Firmware Interface)",
        desc: "Nowoczesny firmware startowy płyty głównej (następca klasycznego BIOS-u) - inicjalizuje sprzęt, obsługuje partycje GPT i uruchamia bootloader.",
        example:
          "Rozruch systemu z partycji EFI System Partition (ESP) z włączonym Secure Boot.",
      },
      {
        id: "cmos-complementary-metal-oxide-semiconductor",
        name: "CMOS (Complementary Metal-Oxide-Semiconductor)",
        desc: "Technologia półprzewodnikowa o niskim poborze mocy oraz potocznie mała pamięć podtrzymywana baterią przechowująca ustawienia firmware i zegar RTC.",
        example:
          "Wyjęcie baterii CR2032 lub zwarcie zworek CMOS resetuje ustawienia UEFI po nieudanym OC.",
      },
      {
        id: "vrm-voltage-regulator-module",
        name: "VRM (Voltage Regulator Module)",
        desc: "Układ przetwornic impulsowych (MOSFET-y, dławiki, kondensatory) na płycie głównej lub GPU obniżający napięcie zasilania do poziomu wymaganego przez rdzeń.",
        example:
          "Sekcja zasilania VRM zbijająca 12 V z zasilacza do około 1.1-1.35 V dla rdzeni CPU.",
      },
      {
        id: "dma-direct-memory-access",
        name: "DMA (Direct Memory Access)",
        desc: "Mechanizm pozwalający urządzeniu peryferyjnemu czytać i zapisywać bezpośrednio pamięć RAM bez angażowania rdzeni CPU do kopiowania każdego bajtu.",
        example:
          "Kontroler dysku lub karta sieciowa przesyłająca bufor danych do RAM podczas gdy CPU liczy inne wątki.",
        relatedIds: ["hardware-iommu"],
      },
      {
        id: "hardware-iommu",
        name: "IOMMU (Input-Output Memory Management Unit)",
        desc: "Jednostka tłumacząca adresy DMA urządzeń (np. w Intel VT-d lub AMD-Vi) - izoluje dostęp urządzeń do pamięci RAM i umożliwia bezpieczny passthrough.",
        example:
          "Przepięcie karty GPU lub kontrolera USB bezpośrednio do maszyny wirtualnej (VFIO / PCI passthrough).",
        relatedIds: ["security-iommu", "dma-direct-memory-access"],
      },
      {
        id: "irq-interrupt-request",
        name: "IRQ (Interrupt Request)",
        desc: "Sygnał przerwania sprzętowego informujący procesor, że urządzenie wymaga natychmiastowej obsługi bez konieczności ciągłego odpytywania (pollingu).",
        example:
          "Kontroler klawiatury, timer systemowy lub karta sieciowa zgłaszająca przerwanie do obsługi przez jądro.",
      },
      {
        id: "smbus-system-management-bus",
        name: "SMBus (System Management Bus)",
        desc: "Dwuprzewodowa magistrala szeregowa (oparta na I2C) do telemetrii, konfiguracji i zarządzania zasilaniem oraz czujnikami na płycie głównej.",
        example:
          "Odczyt temperatur, napięć, obrotów wentylatorów oraz danych SPD z kości pamięci.",
      },
      {
        id: "spi-serial-peripheral-interface",
        name: "SPI (Serial Peripheral Interface)",
        desc: "Synchroniczna magistrala szeregowa krótkiego zasięgu (SCLK, MOSI, MISO, CS) używana do szybkiej komunikacji z pamięcią flash i układami peryferyjnymi.",
        example:
          "Odczyt i programowanie zewnętrznej kości flash SPI z obrazem firmware UEFI/EC.",
      },
      {
        id: "usb-universal-serial-bus",
        name: "USB (Universal Serial Bus)",
        desc: "Uniwersalna magistrala szeregowa łącząca urządzenia peryferyjne, pamięci masowe i interfejsy diagnostyczne, często z zasilaniem USB PD.",
        example:
          "Port USB-C z obsługą USB4 / Thunderbolt oraz zasilania 65-100 W dla laptopa lub docka.",
      },
    ],
  },
  {
    category: "Pamięć masowa i interfejsy dyskowe",
    items: [
      {
        id: "ssd-solid-state-drive",
        name: "SSD (Solid-State Drive)",
        desc: "Nośnik pamięci masowej oparty na pamięci flash NAND i kontrolerze - brak części ruchomych, bardzo niskie opóźnienia i wysokie IOPS.",
        example:
          "Dysk systemowy z komórkami TLC NAND i kontrolerem obsługującym kolejkowanie komend.",
      },
      {
        id: "hdd-hard-disk-drive",
        name: "HDD (Hard Disk Drive)",
        desc: "Dysk talerzowy z wirującymi talerzami magnetycznymi i ruchomą głowicą - wysoka pojemność za niski koszt na TB, ale wysokie opóźnienia losowe.",
        example:
          "Nośnik na archiwa, kopie zapasowe lub duże biblioteki multimediów o niskim wymogu IOPS.",
      },
      {
        id: "nvme-non-volatile-memory-express",
        name: "NVMe (Non-Volatile Memory Express)",
        desc: "Lekki protokół komunikacji z pamięcią nieulotną zaprojektowany pod magistralę PCIe - obsługuje dziesiątki tysięcy kolejek i wielowątkowość.",
        example:
          "Dysk M.2 NVMe osiągający kilka tysięcy MB/s odczytu sekwencyjnego po liniach PCIe.",
      },
      {
        id: "sata-serial-ata",
        name: "SATA (Serial ATA)",
        desc: "Szeregowy interfejs pamięci masowej (zwykle do 6 Gbps / SATA III) stosowany głównie w dyskach HDD i starszych/budżetowych SSD 2.5 cala.",
        example:
          'Dysk SSD SATA 2.5" lub napęd optyczny podłączony kablem sygnałowym i zasilającym SATA.',
      },
      {
        id: "m2-ngff-form-factor",
        name: "M.2 (Next Generation Form Factor)",
        desc: "Kompaktowy format kart rozszerzeń na płycie głównej - może przenosić sygnały PCIe (NVMe), SATA lub USB w zależności od klucza (np. M-key, B+M).",
        example:
          "Moduł M.2 2280 (22 mm szerokości, 80 mm długości) w slocie M.2 PCIe x4.",
      },
      {
        id: "ahci-advanced-host-controller-interface",
        name: "AHCI (Advanced Host Controller Interface)",
        desc: "Standardowy interfejs kontrolera pamięci masowej dla SATA umożliwiający m.in. NCQ (Native Command Queuing) i hot-plug.",
        example:
          "Tryb kontrolera SATA ustawiony na AHCI w UEFI zamiast przestarzałego trybu IDE.",
      },
      {
        id: "raid-redundant-array-of-independent-disks",
        name: "RAID (Redundant Array of Independent Disks)",
        desc: "Macierz wielu dysków łącząca je w celu zwiększenia odporności na awarię, wydajności lub pojemności (np. RAID 0, 1, 5, 6, 10).",
        example:
          "RAID 1 (mirroring) chroniący przed utratą danych przy awarii jednego z dwóch dysków.",
      },
      {
        id: "tbw-terabytes-written",
        name: "TBW (Terabytes Written)",
        desc: "Łączna ilość danych (w terabajtach), jaką producent gwarantuje zapisać na nośniku SSD w ramach cyklu życia/gwarancji.",
        example:
          "Dysk o wytrzymałości 600 TBW pozwalający zapisywać średnio ~328 GB dziennie przez 5 lat.",
      },
      {
        id: "iops-input-output-operations-per-second",
        name: "IOPS (Input/Output Operations Per Second)",
        desc: "Liczba operacji odczytu lub zapisu na sekundę - kluczowa metryka przy małych, losowych operacjach na bazach danych i systemach plików.",
        example:
          "Wysoki losowy odczyt/zapis 4K IOPS przyspieszający start wielu małych plików i zapytań.",
      },
    ],
  },
  {
    category: "Grafika, wyświetlanie i zasilanie",
    items: [
      {
        id: "vram-video-ram",
        name: "VRAM (Video Random-Access Memory)",
        desc: "Pamięć dedykowana układowi graficznemu - przechowuje tekstury, bufory ramek, shadery oraz wagi modeli AI uruchamianych na GPU.",
        example:
          "Brak wolnej VRAM wymusza przerzucanie danych do RAM przez PCIe i drastycznie spada wydajność.",
      },
      {
        id: "hdmi-high-definition-multimedia-interface",
        name: "HDMI (High-Definition Multimedia Interface)",
        desc: "Cyfrowy interfejs audio-wideo powszechny w telewizorach, monitorach i kartach graficznych, obsługujący m.in. CEC, ARC/eARC i VRR.",
        example:
          "Połączenie karty graficznej lub laptopa z ekranem z przesyłem obrazu i dźwięku jednym kablem.",
      },
      {
        id: "dp-displayport",
        name: "DP (DisplayPort)",
        desc: "Cyfrowy standard przesyłu obrazu i dźwięku opracowany przez VESA - typowy w monitorach PC, obsługujący wysokie odświeżanie, DSC i łączenie łańcuchowe (MST).",
        example:
          "Monitor 144 Hz lub 240 Hz podłączony przez DisplayPort z aktywnym VRR (G-SYNC / FreeSync).",
      },
      {
        id: "psu-power-supply-unit",
        name: "PSU (Power Supply Unit)",
        desc: "Zasilacz komputerowy przetwarzający napięcie sieciowe AC (np. 230 V) na stabilne szyny napięć stałych DC (głównie +12 V, +5 V, +3.3 V).",
        example:
          "Zasilacz z certyfikatem sprawności 80 PLUS i zabezpieczeniami OCP, OVP, SCP oraz OTP.",
      },
      {
        id: "atx-advanced-technology-extended",
        name: "ATX (Advanced Technology Extended)",
        desc: "Standard wymiarów, mocowań i wyprowadzeń zasilania płyt głównych oraz obudów komputerowych (w tym nowsze wytyczne zasilania ATX 3.x).",
        example:
          "Płyta główna ATX z gniazdem zasilania 24-pin i złączami EPS 8-pin dla procesora.",
      },
      {
        id: "pfc-power-factor-correction",
        name: "PFC (Power Factor Correction)",
        desc: "Układ korekcji współczynnika mocy (najczęściej aktywny APFC) poprawiający fazę prądu względem napięcia i ograniczający zakłócenia harmoniczne w sieci.",
        example:
          "Aktywny PFC w zasilaczu podnoszący współczynnik mocy bliżej wartości 1.0 przy zmiennym obciążeniu.",
      },
      {
        id: "ups-uninterruptible-power-supply",
        name: "UPS (Uninterruptible Power Supply)",
        desc: "Zasilacz awaryjny z własnym akumulatorem - podtrzymuje zasilanie sprzętu przy zaniku lub spadku napięcia w sieci, dając czas na bezpieczny zapis.",
        example:
          "UPS chroniący router, serwer/NAS i stację roboczą przed nagłym odcięciem prądu.",
      },
      {
        id: "aio-all-in-one-liquid-cooler",
        name: "AIO (All-In-One Liquid Cooler)",
        desc: "Zamknięty, fabrycznie napełniony układ chłodzenia cieczą składający się z bloku z pompką, węży i chłodnicy z wentylatorami.",
        example:
          "Chłodnica AIO 240 mm lub 360 mm montowana na topie lub froncie obudowy do odprowadzania ciepła z CPU.",
      },
    ],
  },
];
