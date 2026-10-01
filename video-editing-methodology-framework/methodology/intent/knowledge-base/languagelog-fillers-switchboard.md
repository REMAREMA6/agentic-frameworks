# Language Log: fillers (uh/um) in Switchboard — UM/UH timing and counts

- **Title:** "Um, there's timing information in Switchboard?"
- **Author/Site:** Language Log (Mark Liberman, University of Pennsylvania) — linguistics blog post
- **Source URLs:** https://languagelog.ldc.upenn.edu/nll/?p=14991
- **Date accessed:** 2026-09-10

**Capture note:** Full post body captured (32 KB extract) to `/tmp/opencode/gap10/languagelog-switchboard.html.txt`. Companion post by Clark & Fox Tree: `nll/?p=15718` (Nov 11, 2014) referenced in text. Linguistics blog (expert author, UNC/UPenn linguists) — legitimacy flag: expert blog with primary-data analysis (Switchboard corpus).

---

## 1. What it says (verbatim excerpts — languagelog.ldc.upenn.edu)

The controversy:

> "We start with a psycholinguistic controversy. On one side, there's Herbert Clark and Jean Fox Tree, 'Using uh and um in spontaneous speaking', Cognition 2002. … speakers use uh and um to announce that they are initiating what they expect to be a minor (uh), or major (um), delay in speaking."

The opposite side:

> "And on the other side, there's Daniel C. O'Connell and Sabine Kowal, 'Uh and Um Revisited: Are They Interjections for Signaling Delay?', Journal of Psycholinguistic Research 2005: … the fillers uh and um cannot serve as signals of upcoming delay, let alone signal it differentially."

Switchboard counts (from the post, abbreviated):

> "Here are the counts of UM and UH in Switchboard (from the ISIP transcriptions), with a breakdown of how many are preceded or followed by a silent pause: all UM 21076 — SILENCE UM SILENCE 8251 (39%); SPEECH UM SILENCE 7358 (35%); SILENCE UM SPEECH 2938 (14%); SPEECH UM SPEECH 2521 (12%). all UH 68991 — SILENCE UH SILENCE 9231 (13%); SPEECH UH SILENCE 25150 (36%); SILENCE UH SPEECH 12681 (18%); SPEECH UH SPEECH 21696 (31%)."

Clark & Fox Tree's London–Lund data (quoted in the post):

> "The surreptitiously recorded speakers produced 3904 fillers ('uh' 898, 'u:h' 1213, 'um' 530, 'u:m' 1263)."

The post's note on Switchboard:

> "The SWITCHBOARD conversations are also time aligned at the word level. The time alignment is accomplished using supervised phone-based recognition … This process produces phone by phone time marking, which are then reduced to a word by word format for publication with the transcripts."

## 2. Facts

- Clark & Fox Tree (Cognition 2002): uh = minor delay announcement; um = major delay announcement — based chiefly on London–Lund corpus and auxiliary corpora (AM, Switchboard, Pear).
- O'Connell & Kowal (2005): critique based on six Hillary Clinton media interviews with Praat acoustic measurements — found no reliable differential delay signal.
- Liberman's analysis of Switchboard (ISIP transcriptions): all UM 21076, all UH 68991. Breakdowns by adjacent silence show UM is far more likely to be flanked by silence on both sides (39%) than UH (13%); SPEECH-UM-SILENCE 35% vs SPEECH-UH-SILENCE 36%; SILENCE-UM-SPEECH 14% vs SILENCE-UH-SPEECH 18%; SPEECH-UM-SPEECH 12% vs SPEECH-UH-SPEECH 31%.
- Switchboard has word-level time alignments available (original 1993 publication + WS'97 improved version; hand-checked at Mississippi State 2001-2003).
- The debate (intentional vs symptomatic disfluency) is still live — see Finlayson & Corley (Psychon Bull Rev 2012) cited in the post.

## 3. What it teaches

- Filled pauses (uh/um) are not all alike in timing behavior: UM more often bounded by silence on both sides than UH — a measurable difference an editor/ASR pipeline could exploit for pause/hesitation structure.
- The uh/um distinction (minor/major delay) is linguistically contested but the corpus counts are stable and available.
- Companion post p=15718 (Clark & Fox Tree's reply) adds duration evidence: um ~ longer than uh (17%/53%/29% in three studies; 45% in Liberman's analysis) and longer silences after um vs uh.

**Cross-check note:** relevant to pause/breath detection (M-53, Respiro) and prosodic analysis (M-52, Praat toolchain). Do not treat uh/um timing claims as settled science.