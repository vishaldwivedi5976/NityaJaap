# JapSadhna – A Journey of Devotion

JapSadhna is a Hindi-first, local-first devotional app built with Expo SDK 54, React Native and TypeScript. The same source runs on Android, iOS and the web. The bell opens language, name and reminder settings.

## Run locally

Install Node 22 or newer and run `npm ci` in the project directory. Use `npm run web` for a browser preview, `npm run android` for an Android device or emulator, or `npm run ios` on a Mac with Xcode and CocoaPods. Native builds require the corresponding platform SDK.

`npm run typecheck` checks TypeScript. `npm run build` exports the web app to `dist/` with an offline cache. Serve that directory from the root of an HTTPS origin or localhost. Offline browser access starts after the first successful cache installation. Native builds include the devotional text and media in the application bundle.

## Practice and content

- Home follows the device’s local weekday. The seven-day selector and weekly calendar let the reader explore other days.
- The library contains 14 mantra categories, 12 Hindi aarti editions, 13 related chalisas and nine meditation practices. Mantras include transliteration and meanings. Aarti readings retain the source stanzas and spell out sung refrains for recitation. The Vishnu aarti includes the traditional “तेरा तुझको अर्पण” verse documented by [Vermont Mandir](https://vermontmandir.org/aarti/om-jai-jagdish-hare/).
- The jap counter stores each mantra’s current target and count. Resetting a mala retains the repetitions in daily and lifetime history. Completed meditation sessions appear in the same history.
- The mobile app schedules local daily notifications. Browser reminders run while the tab is open. Optional spoken mantras use the device’s speech synthesizer. Meditation ambience is an original synthesized instrumental loop.
- Favorites, settings, counts and completed sessions are stored on the device with AsyncStorage. Changing the interface language leaves the original devotional text intact.

## Sources and artwork

The ten Nitya texts use its public-domain Devanagari data exports. The Saraswati and Surya texts follow the Amritvaani editions. Every aarti has an individual source link in the reader and in `src/data/aartis.json`. [Nitya open data](https://getnitya.com/en/about/data/) · [Nitya source notes](https://getnitya.com/en/about/sources/) · [Amritvaani Saraswati](https://amritvaani.in/aarti/saraswati-aarti.php) · [Amritvaani Surya](https://amritvaani.in/aarti/surya-dev-aarti.php)

The related chalisa reader preserves the Hindi verses and section order of the Vedalok editions, with an individual source link for each text. [Vedalok Granth Library](https://www.vedalok.in/granth.html)

The Ganesha reader includes a separately labeled Ganapati Vandana invocation credited to Shri Hari Om Sharan and listed as CC0 by Wikimedia Commons. Other aartis are available as text. [Recording and license](https://commons.wikimedia.org/wiki/File:Aarti_Puja,_Ganpati_Vandana.ogg)

The built-in image generator produced the artwork in `assets/`. The set includes a wide Vishnu temple painting, devotional deity portraits, and practice photographs of a rudraksha mala, a brass diya and riverside meditation. The paintings are devotional illustrations. The generation prompts are recorded in [the artwork notes](assets/ARTWORK.md).
