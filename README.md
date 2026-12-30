# VMC Card

[![Release](https://img.shields.io/github/v/release/airox2001/vmc-card)](https://github.com/airox2001/vmc-card/releases)
[![License: MIT](https://img.shields.io/github/license/airox2001/vmc-card)](LICENSE)

An animated Home Assistant card for **heat recovery ventilation units** (VMC / MVHR / HRV / ERV).
It was made for **Prana recuperators** (official [Prana integration](https://www.home-assistant.io/integrations/prana/)),
but it is generic: **every reading is an optional entity**, and whatever you leave out is simply not shown.
Four styles: futuristic, industrial, sport and retro.

![VMC Card in its four styles](images/styles.png)

*Italiano più sotto ⬇️*

## What it shows

- The **heat exchanger** in the middle with the two air streams crossing it: outdoor air → supply (into the room)
  and extract (from the room) → exhaust. The streams and the two fans **move faster as the fans speed up**
  and stop when the unit is off
- The **four temperatures** around the drawing: outdoor, supply, extract, exhaust (any of them)
- The **supply and extract fan speeds**, also when they are two separate fans
- **Humidity, pressure, CO₂, VOC, PM2.5**, each coloured by its level, and an **air quality** badge
  (the worst of CO₂ / VOC / PM2.5). The extract stream takes the colour of the air quality
- The **heat recovery efficiency** in %, worked out from the outdoor, supply and extract temperatures
  (only while both streams run and indoor and outdoor differ by at least 3 degrees)
- **On / off** and **speed − / +** (levels such as *6/10* when the fan has a percentage step, or the fan modes
  of a climate entity), the **preset modes** of the fans (e.g. Night, Boost; `none` is hidden), the options of a **select**
  and any **mode switches** (Auto, Winter, Heater, …)
- Every command needs a **double tap** ("Tap again to confirm", 3 s), so a stray touch never changes the unit;
  if the unit changes state between the two taps, the confirmation is cancelled and nothing is sent
- Optional **energy today** (kWh and cost) from an energy sensor
- Tap the drawing, the name, a temperature or a tile for the usual Home Assistant details
- Unavailable or missing entities show a dash or are hidden, and a failed command is shown on the card:
  the card never breaks. If the main entity (`entity`, else `supply_fan` / `extract_fan`) does not exist, the card
  says **Entity not found: `<id>`** and recovers by itself when it appears

![Minimal, unavailable, climate and phone-width examples](images/states.png)

## The four styles

| `style` | Look |
|---|---|
| `futuristic` | Dark navy grid, cyan and violet neon, a glowing wireframe exchanger |
| `industrial` | Brushed metal with rivets, steel ducts with brass flanges, brass buttons, hazard stripes while running |
| `sport` | Carbon fibre, a red-orange hexagon "turbo" exchanger, turbine fans, slanted buttons, racing stripes |
| `retro` | 1950s cream enamel, chrome ducts, bakelite fans and knobs, an analog air quality dial |

## Installation

Search for **VMC Card** in HACS / Marketplace and install it:

- **Home Assistant Marketplace (2026.11 and newer):** Settings → Marketplace, search for *VMC Card* and install it.
- **HACS (2026.10 and older):** open HACS, search for *VMC Card* and download it.

**Manual:** copy `vmc-card.js` to `/config/www/`, then in Settings → Dashboards → ⋮ → Resources add
`/local/vmc-card.js` with type **JavaScript module**. Reload the browser.

## Configuration

The card is set up in YAML. In a dashboard: Add card → Manual, then paste one of the examples below.

### Options

| Option | Default | Meaning |
|---|---|---|
| `entity` | required* | Main `fan.*` or `climate.*` of the unit: on/off, speed and its preset modes (without it, presets come from `supply_fan` / `extract_fan`). *Can be left out if `supply_fan` or `extract_fan` is given |
| `supply_fan` | — | Supply fan (`fan.*`, or a sensor with a speed in %). Drives the supply stream animation |
| `extract_fan` | — | Extract fan (`fan.*`, or a sensor with a speed in %). Drives the extract stream animation. Without `entity`, on/off and speed act on both fans |
| `outdoor_temperature` | — | Outdoor (fresh) air temperature |
| `supply_temperature` | — | Air blown into the room, after the exchanger |
| `extract_temperature` | — | Air taken from the room |
| `exhaust_temperature` | — | Air sent outside, after the exchanger |
| `humidity` | — | Relative humidity in % |
| `pressure` | — | Air pressure, any unit (hPa if the sensor has none) |
| `co2` | — | CO₂ sensor in ppm |
| `voc` | — | VOC sensor: ppb, ppm, mg/m³, µg/m³ (also written ug/m³) or an index without unit |
| `pm25` | — | PM2.5 sensor in µg/m³ |
| `modes` | — | List of `switch` / `input_boolean` (toggled with a double tap) or `binary_sensor` (shown only). Each item is an entity id or `{entity, name, icon}`, with `icon` one of `auto`, `night`, `boost`, `winter`, `heat`, `eco`, `fan` |
| `mode_select` | — | A `select` / `input_select` whose options become buttons |
| `energy` | — | Energy sensor (a running total in Wh, kWh or MWh) for today's consumption, read from the long-term statistics. It must have `state_class: total_increasing` (or `total`) |
| `price` | — | Price per kWh: a number, or the id of an `input_number` / `sensor`. The cost is shown in € |
| `style` | `futuristic` | `futuristic`, `industrial`, `sport` or `retro` |
| `lang` | `it` | Language of the labels: `it` (Italian) or `en` (English) |
| `name` | the entity's name | Name shown on the card |

### Prana (official integration)

Entity ids from the official Prana integration (Home Assistant 2026.12) for a unit named *Prana*.
Yours depend on the device name: check them in Settings → Devices & services → Prana.
The integration has a **Supply fan** and an **Extract fan** and a **Bound** switch that keeps them together;
VOC comes in ppb and pressure in mmHg.

```yaml
type: custom:vmc-card
name: Ventilation
supply_fan: fan.prana_supply_fan
extract_fan: fan.prana_extract_fan
outdoor_temperature: sensor.prana_outside_temperature
supply_temperature: sensor.prana_inside_temperature_2    # incoming air after the exchanger
extract_temperature: sensor.prana_inside_temperature     # air taken from the room
exhaust_temperature: sensor.prana_outside_temperature_2  # air sent out after the exchanger
humidity: sensor.prana_humidity
pressure: sensor.prana_pressure
co2: sensor.prana_carbon_dioxide
voc: sensor.prana_volatile_organic_compounds_parts
modes:
  - switch.prana_auto
  - switch.prana_auto_plus
  - switch.prana_winter
  - switch.prana_heater
  - entity: switch.prana_bound
    name: Bound
    icon: fan
energy: sensor.ventilation_plug_energy   # optional, e.g. a smart plug
price: 0.27
style: futuristic
lang: en
```

With no `entity`, on/off and speed − / + are sent to both fans, so the card works whether Bound is on or off.
The **Night** and **Boost** presets of the Prana fans appear as buttons too: with Bound on they are sent to the
supply fan (which drives both), with Bound off to both fans. Bound is read from the mode switch whose id contains `bound`.

### Minimal

```yaml
type: custom:vmc-card
entity: fan.ventilation
outdoor_temperature: sensor.outdoor_temperature
lang: en
```

### Climate entity with a mode select

```yaml
type: custom:vmc-card
entity: climate.mvhr            # speed − / + steps through its fan modes
mode_select: select.mvhr_mode
outdoor_temperature: sensor.mvhr_outdoor_temperature
supply_temperature: sensor.mvhr_supply_temperature
extract_temperature: sensor.mvhr_extract_temperature
pm25: sensor.mvhr_pm25
style: sport
lang: en
```

### Air quality levels

| | Excellent | Fair | Poor | Bad |
|---|---|---|---|---|
| CO₂ (ppm) | < 800 | < 1200 | < 1600 | ≥ 1600 |
| PM2.5 (µg/m³) | < 12 | < 35 | < 55 | ≥ 55 |
| VOC (ppb) | < 220 | < 660 | < 2200 | ≥ 2200 |
| VOC (ppm) | < 0.22 | < 0.66 | < 2.2 | ≥ 2.2 |
| VOC (mg/m³) | < 0.3 | < 1 | < 3 | ≥ 3 |
| VOC (µg/m³, ug/m³) | < 300 | < 1000 | < 3000 | ≥ 3000 |
| VOC (index, no unit) | < 150 | < 250 | < 400 | ≥ 400 |

Supported units: CO₂ in ppm; PM2.5 in µg/m³; VOC as listed above; temperatures in any unit (shown as read);
pressure in any unit; energy in Wh, kWh or MWh.

## Good to know

- **Energy today** comes from the Home Assistant statistics (`recorder/statistic_during_period`, change since
  midnight), so the `energy` sensor needs `state_class: total_increasing` (or `total`) and a few minutes of
  history before a value appears.
- **Separate fans**: each stream follows its own fan when `supply_fan` / `extract_fan` are given, otherwise
  the main `entity`. When the main fan is off but a separate fan runs (for example Prana with Bound off),
  the card shows the unit as running and sends on/off and speed to the separate fans.
- **Mode names**: if all the mode switches start with the same word (e.g. *Prana Auto*, *Prana Winter*), the card
  drops it and shows *Auto*, *Winter*. Use `name` on an item to choose your own.
- **Speed steps**: a fan with a percentage step (e.g. 10 %) shows levels such as *6/10*; otherwise the speed
  changes by 10 %. Speed − / + always start from the real current value: if a running fan reports no percentage,
  or a climate entity reports a fan mode that is not in its list, the tap is ignored.
- Works in sections and masonry dashboards, from phone width up.

## Italiano

Scheda animata per **VMC a recupero di calore** (recuperatori Prana con l'integrazione ufficiale, ma va bene per
qualsiasi VMC): scambiatore con i due flussi d'aria animati, le quattro temperature, umidità, pressione,
CO₂ / VOC / PM2.5 con il giudizio sulla qualità dell'aria, rendimento del recupero, velocità dei ventilatori,
modalità e consumo di oggi. Ogni comando chiede un **doppio tocco** di conferma.
Quattro stili: `futuristic`, `industrial`, `sport`, `retro`. Le scritte sono in italiano di default
(`lang: it`); per l'inglese `lang: en`.
Installazione: cerca **VMC Card** in HACS / Marketplace e installala (Impostazioni → Marketplace da Home Assistant
2026.11; con HACS, nelle versioni precedenti, apri HACS e cercala), oppure a mano come risorsa `/local/vmc-card.js`
di tipo *Modulo JavaScript*. Se l'entità principale non esiste la scheda scrive «Entità non trovata: `<id>`»;
velocità − / + non mandano nulla se manca il valore attuale.
Tutte le opzioni sono nella tabella *Options* qui sopra.

## Fonts

The card works fully offline: it makes no request to Google Fonts or any other server.
The Orbitron, Rajdhani and Righteous fonts (latin subset) are embedded in `vmc-card.js`. They are licensed under the SIL Open Font License 1.1, see [OFL.txt](OFL.txt).

## License

[MIT](LICENSE) © 2026 airox2001 (code). The embedded fonts: SIL Open Font License 1.1, see [OFL.txt](OFL.txt).
