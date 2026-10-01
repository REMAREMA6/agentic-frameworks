# NFI "Clapperboard — Everything You Need to Know" — slate marking and sync

- **Title:** Clapperboard – Everything You Need to Know
- **Author/Site:** Nashville Film Institute (NFI) — film school blog/glossary
- **Source URLs:** https://www.nfi.edu/clapperboard/
- **Date accessed:** 2026-09-10

**Capture note:** Full article body captured to `/tmp/opencode/gap10/nfi-clapperboard.html.txt` (12 KB extract). NFI is a commercial film school blog — legitimacy flag: tutorial/vendor content, but the slate-marking conventions match M-70 (Wikipedia sync description) and M-50 (California glossary clapper operator).

---

## 1. What it says (verbatim excerpts — nfi.edu)

What it is:

> "A clapperboard, clapboard, film clapper, film slate, or movie slate is that black and white board you envision when you picture the start of a movie shoot. It's the traditional way to deal with synchronization. A more modern version of the clapperboard is a digital slate that includes a timecode generator to record the timecode continuously and present it on the slate's LED display."

The two parts:

> "A clapperboard has two parts: the slate and the hinged clapper sticks. You'll write all identifying information about what you're recording on the slate. The hinged clapper sticks were added to the slates once film included sound, and they're used today to streamline the whole process."

Who uses it and why:

> "The second assistant camera, or 2AC (also sometimes known as the loader or clapper) uses the clapperboard to signal to the post-production team when a camera has started or stopped recording. The editor then uses that clap sound to find where each take's audio and video synchronize."

Marking the slate (Head ID):

> "A working slate will have spaces to show the following: Roll/reel number, Scene number, Take number. Collectively, that information is called the 'Head ID'."

Roll number:

> "Roll numbers consist of a letter followed by three numerals. For the numerals, your first shot of the day would be '001.' The letter is how you identify which camera was used to record the particular roll. … You'll also want to mark the audio roll if you don't have dailies to help out the assistant editor. Use a letter that comes later in the alphabet, like an X, so that the audio roll doesn't get confused with another camera."

Scene number:

> "You'll mark a scene with a combination of letters and numerals on the clapboard. The letter indicates a shot, while the numeral denotes the scene number. … A new shot could be going from a static shot to movement, adding a filter, or changing lenses. You need to mark the clapperboard with a new letter when situations like these occur."

Take number:

> "A take number is easy to mark because you only need numerals to identify which take you're on. … You might also add 'P/U' for pickup, which shows the editor that you shot only part of a scene."

Slating procedure:

> "Once the camera and the sound are speeding, you'll call out the scene and take numbers. Then you'll shout 'Mark!' and clap those sticks together."

Tail slate / MOS / soft sticks:

> "You'll have certain instances when you can't use the clapperboard at the beginning of the take. In those cases, you'll end up doing a 'tail slate.' … First, if your clapperboard has a place that says 'MOS,' you need to circle it. … One method is to hold your hand over the sticks."

## 2. Facts

- Clapperboard = slate + hinged clapper sticks; used for AV sync and identification.
- 2AC (loader/clapper) reads/marks the slate; the clap sound is the sync reference for the editor.
- Slate carries Roll/Reel (letter+3 digits, camera ID), Scene (letter=shot, numeral=scene), Take (numerals), plus camera/date/audio annotations (FPS, INT/EXT, DAY/NIGHT, MOS, Production, Sync).
- "Head ID" = the identifying info on the slate.
- Voice slate ("calling out" scene/take) + clap; NATO phonetic alphabet used for audio clarity.
- Tail slate for takes that start without a slate; soft sticks for close-ups; MOS indicated by not letting sticks come together.

## 3. What it teaches

- The slate is the physical origin of the per-take identifier (roll/scene/shot/take) that flows into dailies (M-70), ALE (M-46/47), and FCP XML logging fields (M-62).
- The clap-frame ↔ clap-sound sync is the analog ancestor of timecode sync — the model for automated sync pipelines.
- Roll naming (letter+digits, X for audio) gives traceable media IDs worth emitting in logging metadata.

**Cross-check note:** overlaps M-50 (clapper operator glossary) and M-70 (Wikipedia sync description); this entry adds marking detail and 2AC procedure.