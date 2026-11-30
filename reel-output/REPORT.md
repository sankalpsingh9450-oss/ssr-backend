# Panchsheel Greens-II reel: section A report

## Location

- **Society centre (oval central park): 28.60939 N, 77.45867 E**
- Sources: listing coordinates from 99acres (28.6087, 77.4598), magicpin (28.6086, 77.4602) and GEOCORDS (28.6105, 77.4561). I then confirmed the plot on Esri World Imagery. It shows a ring of towers around a landscaped oval central park with round fountain features, a low-rise villa pocket on the north-east side, a clubhouse block with a pool, and frontage on the main road to the south. This fits the brief's description.
- The gold boundary was traced by hand from the satellite imagery. It encloses about 27.5 acres, against 26 acres in the listings. **The brochure PDF never arrived, so I couldn't check the boundary against the official site plan.** The polygon is in `src/data.json` (`poly`) and can be replaced with the brochure outline before a re-render.
- The OpenStreetMap search service doesn't know this society. It returned only "Panchsheel Greens 1 Market" (28.6081, 77.4443).

## Clip

| File | Length | Specification |
|---|---|---|
| `01_satellite_location.mp4` | 16.0 s (480 frames) | H.264 High, 1080x1920, 30 fps, no audio track, about 41 MB |
| `01_satellite_location_landmarks.png` | still at 12.2 s | All four routes and pins |
| `01_satellite_location_society.png` | still at 16.0 s | Last frame, for the cross-fade into section B |

There is no text, logo or music anywhere in the clip.

### Timeline

- **0–3 s:** high over Delhi NCR (the Yamuna and the Delhi urban area), slow drift toward Greater Noida West.
- **3–5 s:** fast ease-in-out push down to the society. The gold boundary (#C9A54C) draws from 3.9 to 4.9 s. The pulsing gold pin drops in at 4.3 s.
- **5–5.8 s:** pull up to a medium-height view tilted 45°. The society pin stays visible.
- **5.8–13 s:** the landmarks appear one at a time, 1.5 s apart. The table below gives the timings.
- **13–16 s:** sweep back and descend onto the society at a 45° tilt, then a slow orbit with the oval park centred. The last 0.5 s (15.5–16 s) holds steady.

## Landmarks

Road distance and drive time come from OSRM, the public OpenStreetMap router, and are measured from the society's internal road. OSRM drive times assume free-flowing traffic, so real times at peak hours will be longer.

| # | Landmark | Route starts drawing | Pin lands | Road distance | Drive time |
|---|---|---|---|---|---|
| 1 | Greater Noida Sector 4 metro station, Kisan Chowk (**upcoming**, dashed pin) | 5.8 s | 7.1 s | 4.9 km | about 7 min |
| 2 | Noida–Greater Noida West Link Road, where you join it at Ek Murti Chowk | 7.3 s | 8.6 s | 1.4 km | about 3 min |
| 3 | NH-24 bypass near Crossings Republik | 8.8 s | 10.1 s | 6.6 km | about 12 min |
| 4 | Gaur City Mall / Gaur Chowk | 10.3 s | 11.6 s | 4.9 km | about 7 min |

Notes on the landmarks:

- **Metro station:** OpenStreetMap lists "Greater Noida Sector 4 Station" as under construction at 28.60567, 77.42963, next to Gaur City Mall. Pins 1 and 4 are therefore about 100 m apart, and their routes share the same road. I could not verify the brief's claim that the Union Cabinet approved the line in November 2026, so please confirm that wording before it goes into the voice-over.
- **Metro and mall routes:** OSRM's path to both makes a short U-turn on the Link Road near Ek Murti Chowk, because the road is a divided carriageway. That loop shows in the route line and is included in the 4.9 km.
- **Crossings Republik:** the pin sits on the NH-24 bypass (28.63551, 77.44657). Driving to the centre of the Crossings Republik area instead is 4.9 km, about 11 min.

### Dropped landmarks

These two could not be verified, so they are left out:

- **SKS World School, Greater Noida West:** OpenStreetMap has only the SKS World School in Sector 137, Noida, which is a different campus.
- **Yatharth Super Speciality Hospital, Noida Extension:** OpenStreetMap has only the Yatharth branches in Sector 110, Noida, and on Expo Mart Road, Greater Noida. Neither is in Noida Extension.

If you send their exact Google Maps pins, I can add both and re-render.

## Section B (clips 02–06): not started

The five 3D society clips need the brochure site plan, which shows tower positions, the clubhouses, pool, jogging track, gazebos, amphitheatre and villa layout. The brief says not to invent features, so I haven't modelled anything yet. Please upload `green_ii_brochure_pdf.pdf` and, if you can, screenshots of the earlier Splendour 3D viewer.

## Re-rendering

The renderer is in `src/`: MapLibre GL 4.7.1 on Esri World Imagery, run in headless Chromium through Playwright. Edit `data.json` (`poly`, `L`) and run `node render.js frames`, then build the video with ffmpeg.
