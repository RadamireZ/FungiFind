# FungiFind, il sito

Sito di presentazione di FungiFind: mappa dell'Italia cliccabile, spiegazione, note sui 21 funghi, legenda e download della Calabria.
È statico e non c'è niente da compilare: **questa cartella è la webroot**, si pubblica così com'è.

## Vederlo in locale

```
python3 -m http.server       # poi apri http://localhost:8000
```

## Pubblicarlo

- **GitHub Pages:** Settings, Pages, "Deploy from a branch", ramo `main`, cartella `/ (root)`. Con l'account gratuito il repository deve essere pubblico.
- **Un altro hosting:** carica tutto tranne `.git`. Serve HTTPS: senza, l'app aperta dal sito non funziona offline e non legge la posizione.

## Aggiornarlo

- **Testi e grafica:** `index.html`, `stile.css`, `sito.js`.
- **App, meteo e note sui funghi:** `calabria/index.html` e `dati.js` li scrive l'app, non vanno modificati a mano.
  La sua cartella, `FungiFind_app`, deve stare accanto a questa; da lì si lancia `python3 costruisci.py --sito`. Ogni volta la storia del repository cresce di circa 14 MB.

Aperta dal sito, l'app resta sul dispositivo e dalla seconda volta parte anche senza rete. Previsioni e pioggia misurata le aggiorna da sola il browser di chi la usa: non serve ricostruire il sito ogni giorno. Le osservazioni non vengono inviate:
il tasto per condividerle c'è, ma non è ancora attivo.

## Fonti e licenze

| Dato | Fonte | Licenza |
|---|---|---|
| Strade, sentieri, nomi | © OpenStreetMap contributors | ODbL 1.0 |
| Rilievo e curve di livello | Copernicus DEM, © DLR e.V. 2010-2014 e © Airbus Defence and Space GmbH 2014-2018, fornito nell'ambito di COPERNICUS dall'Unione Europea e dall'ESA | licenza Copernicus |
| Satellite | © ESA WorldCover project 2021, contiene dati Copernicus Sentinel (2021) modificati | CC BY 4.0 |
| Ritrovamenti | iNaturalist, con il link a ogni osservazione | CC0, CC BY, CC BY-SA, CC BY-NC, CC BY-NC-SA |
| Previsioni | Open-Meteo.com: ECMWF (IFS e AIFS), DWD, ItaliaMeteo-ARPAE, Météo-France, UK Met Office, NOAA | CC BY 4.0, uso non commerciale del servizio |
| Pioggia misurata | Radar-DPC, Dipartimento della Protezione Civile | CC BY-SA |
| Incendi | EFFIS, © Unione Europea | CC BY 4.0 |
| Tagli e perdite di bosco | Hansen e altri 2013, Global Forest Change (Hansen/UMD/Google/USGS/NASA) | CC BY 4.0 |
| Territorio | Copernicus (DEM, Corine, High Resolution Layers), ISPRA (Carta della Natura, geologia), ISRIC SoilGrids, ETH Canopy Height, ARSSA Regione Calabria | delle rispettive fonti |
| Confini delle regioni | ISTAT, elaborazione openpolis | CC BY 4.0 |
| Caratteri Caprasimo e Figtree | rispettivi autori | OFL 1.1 (`font/OFL.txt`) |
| Leaflet 1.9.4 | © Volodymyr Agafonkin, CloudMade | BSD 2-Clause |
