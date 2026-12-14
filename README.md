# pregnancybuddy-web
PregnancyBuddy public website — gemaakt met React Native + Expo (expo-router).

## Starten

```bash
npm install
npx expo start
```

- **Expo Go**: scan de QR-code met de Expo Go-app op je gsm (zelfde wifi-netwerk).
- **Web**: druk op `w` in de terminal.

## Structuur

- `app/` — de pagina's (expo-router: elk bestand is een route). `index.js` = Home.
- `components/` — herbruikbare stukken (Header, Footer, Button, …). `components/home/` = blokken van de homepagina.
- `constants/theme.js` — kleuren en lettertypes.
- `assets/images/` — afbeeldingen (logo).
