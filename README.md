# Nordlicht Digitalagentur – Aufgabenboard (BIS Demo)

Ein **kleines, vollständig lokales Webprojekt** als Beispielrepository für die Lehrveranstaltung **Betriebliche Informationssysteme**.

## Funktionen

- Vier Statusspalten passend zum BPMN-Prozess: **Offen → In Bearbeitung → In Prüfung → Erledigt**
- Testdaten für vier fiktive Agenturprojekte
- Neue Aufgabe erstellen und Priorität setzen
- Such- und Projektfilter
- Status per Dropdown ändern
- Kennzahlen und Speicherung im **Browser-localStorage**
- Funktioniert ohne Build-Schritt, Framework, Backend oder API-Token

> **Wichtig:** Das Aufgabenboard ist ein *separates Demo-Webprojekt*. Es ist **noch nicht** an GitHub Issues oder Notion angeschlossen. Es sendet keine Daten an externe Dienste. Alle Daten sind fiktiv.

## Lokal starten

`index.html` in einem aktuellen Browser öffnen. Alternativ einen lokalen HTTP-Server starten:

```powershell
py -m http.server 8000
```

Dann [http://localhost:8000](http://localhost:8000) aufrufen.

## Dateien

| Datei | Zweck |
| --- | --- |
| `index.html` | Oberfläche |
| `styles.css` | Responsive Gestaltung |
| `app.js` | Aufgabenlogik, Filter, Speicherung |
| `.github/ISSUE_TEMPLATE/bug_report.yml` | Vorlage für GitHub-Bugs |
| `.github/ISSUE_TEMPLATE/feature_request.yml` | Vorlage für Features |

## Geeignete GitHub Issues für den späteren Notion-Import

1. `Login-Validierung verbessern` – Label `high`
2. `Aufgaben nach Mitarbeiter filtern` – Label `medium`
3. `Export der Aufgaben als CSV` – Label `low`

In der **nächsten Projektphase** kann das bereits in Notion hinterlegte Skript `github_notion_sync.py` die GitHub Issues über die GitHub REST API in die Notion-Aufgabendatenbank importieren. Dazu sind ein GitHub-Repository und ein separat konfigurierter Notion-API-Zugang nötig.

## Wissenschaftlicher Bezug

- **Operative Unterstützung:** Aufgaben erfassen, bearbeiten, priorisieren
- **Prozessmodellierung:** BPMN-Status und manueller Review-Schritt
- **Datenintegration:** späteres Mapping GitHub Issue → Notion Aufgabe
- **Systemintegration:** GitHub REST API und Notion REST API

## Sicherheit

Keine personenbezogenen Echtdaten und keine API-Schlüssel im Repository speichern. Niemals `.env` oder Tokens committen.
