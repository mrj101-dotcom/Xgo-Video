# Garland Video — Demo Channels

All channels and videos are made up for this demo. No real creators, no copyrighted content.

## 1. Coolum Coast Walks

Coastal walks, sunrises and quiet mornings around Coolum and the Sunshine Coast.

- Sunrise Over Coolum Beach — 1,240 views · 4:12 · Morning — A quiet sunrise walk along Coolum Beach at first light.
- A Slow Walk Through Noosa National Park — 915 views · 12:03 · Travel — A slow coastal walk through Noosa National Park.
- A Quiet Morning Playlist — 3,110 views · 11:11 · Morning — Gentle music and quiet morning scenes to start the day.
- Golden Hour at Point Cartwright — 4,280 views · 6:45 · Travel — Golden-hour views from Point Cartwright lookout.
- Sunrise Yoga on the Sand — 5,180 views · 10:05 · Morning — A gentle sunrise yoga session on the sand.
- Evening Walk at Stumers Creek — 2,975 views · 8:51 · Travel — An evening walk along Stumers Creek at low tide.

## 2. Coolum Bakery

Baking and coffee, made simply at home.

- How to Make Sourdough at Home — 3,820 views · 9:47 · How-To — A simple sourdough recipe with no special equipment needed.
- Morning Coffee: Pour-Over Basics — 2,075 views · 6:18 · Morning — Pour-over coffee basics for a better morning cup.
- How to Bake Banana Bread — 2,940 views · 8:02 · How-To — A moist banana bread recipe using overripe bananas.
- Iced Coffee, Three Ways — 1,760 views · 5:56 · Morning — Three easy iced coffee recipes for hot mornings.

## 3. Fix It Fast

Short, practical home fixes.

- Fix a Leaky Tap in 5 Minutes — 5,410 views · 5:31 · How-To — Fix a dripping tap with one spanner and no plumber.
- How to Plant a Herb Garden — 1,480 views · 8:24 · How-To — Plant a small herb garden in pots on a balcony.
- Fix a Squeaky Door in 2 Minutes — 1,875 views · 3:14 · How-To — Silence a squeaky door hinge with one drop of oil.
- How to Hang a Picture Straight — 2,630 views · 4:40 · How-To — Hang a picture straight the first time, with no extra holes.

## 4. Coast Road Trips

Day trips up and down the coast.

- Byron Bay in a Day — 6,230 views · 14:52 · Travel — A one-day road trip around Byron Bay.
- Sunset Paddle at Maroochy River — 990 views · 7:09 · Travel — A sunset paddle along the Maroochy River.
- Rainy Day Drive to Maleny — 3,420 views · 13:27 · Travel — A rainy-day drive up to Maleny in the hinterland.
- A Weekend in Montville — 4,890 views · 15:18 · Travel — A slow weekend in Montville, cafes and mountain views.

## 5. Sunshine Garden Patch

Small-space gardening, grown simply.

- Grow Tomatoes in a Pot — 2,210 views · 7:48 · How-To — Grow tomatoes in a pot, even with a small space.
- Compost for Beginners — 1,340 views · 6:33 · How-To — Start a simple compost heap with kitchen scraps.

## How to add your own channel

1. Open `video.html` and find the `VIDEOS` list near the top of the `<script>`.
2. Add a new entry, copying an existing one:
   ```js
   { id: 21, title: "Your Video Title", channel: "Your Channel", views: 0, duration: "3:00", playlist: "Travel", colour: "#333333", letter: "Y", description: "One sentence about your video." }
   ```
3. Keep `id` unique, `duration` as `minutes:seconds`, and `playlist` as one of Morning / How-To / Travel — or add a new option to the playlist filter in the HTML as well.
4. Only add videos you own or have a licence for. Do not add other people's videos.
