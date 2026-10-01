# Edit Decision List (EDL) — CMX 3600 and related formats

- **Title:** Edit decision list — Wikipedia article; plus the CMX 3600 EDL specification
  PDF (external link from the article)
- **Author/Site:** Wikipedia (article revision 1365519453, last edited 2026-07-22);
  CMX 3600 spec at xmil.biz
- **Source URL:** https://en.wikipedia.org/wiki/Edit_decision_list ·
  http://xmil.biz/EDL-X/CMX3600.pdf
- **Date accessed:** 2026-09-08

An accessible overview of the industry-standard EDL formats. The article carries
maintenance flags ("needs more citations… since September 2016", "may be too technical…
since March 2010") — it is used here as a navigation/overview source; the CMX 3600
specification PDF is the format primary. The 57-page spec PDF (PDF v1.3, 43.8 MB) was
downloaded to `/tmp/opencode/CMX3600.pdf` on 2026-09-08; it is an image-only scan with no
text layer. **OCR completed 2026-09-10** via the NVIDIA hosted vision model
`meta/llama-3.2-11b-vision-instruct` — 57/57 pages transcribed verbatim (mechanism in
`openspec/working-procedures/nvidia-vision-ocr.md`; page 21's bottom half
hand-transcribed by the user). **The full 57-page transcription is stored verbatim
below in this same material file (section 6) — the knowledge base holds the document
itself, byte-for-byte from the OCR output, so exact spec wording can be quoted or
referenced from here, never from a live scan.**

Known transcription caveats (the stored text below is verbatim OCR output, kept exact):
- Page 21's bottom half is the user's hand transcription (authoritative; `1'` over `1*`).
- Page 55's tail contains a model legibility note ("the text is not clear or legible")
  that is the OCR model's own annotation, not document content.
- Page 56's middle contains a long repeated `M2 SHOW#6-B` run — an artifact of a dense
  table region in the scan; the real content (first/last lines, notes) is intact around it.
- Page 57's data rows are OCR-interpreted columns of the example EDL; digits inside
  timecodes/frames should be spot-checked against the PDF before use.

---

## 1. What an EDL is (verbatim)

> "An edit decision list (EDL) is used in the post-production process of film editing and
> video editing. The list contains an ordered list of reel and timecode data representing
> where each video clip can be obtained in order to conform the final cut."

> "EDLs are created by offline editing systems, or can be paper documents constructed by
> hand such as shot logging."

> "Some formats, such as CMX3600, can represent simple editing decisions only. Final Cut
> Pro XML, the Advanced Authoring Format (AAF), and AviSynth scripts are relatively
> advanced file formats that can contain sophisticated EDLs."

## 2. Simple EDL formats (verbatim)

> "A simple time EDL format used by MCEBuddy, MPlayer, XBMC, Kodi and other linear time
> software looks like: [begin second] [end second] [action]"

> "Where the seconds are floating-point numbers and the action is either `0` for cut,
> `1` for mute, `2` for scene marker and `3` for skip."

```
5.3   7.1    0
15    16.7   1
420   822    3
1     255.3  2
720.1        2
```

> "A simple frame EDL format looks like: #[begin frame] #[end frame] [action]"

```
#127   #170    0
#360   #400    1
#10080 #19728  3
#1     #6127   2
#17282         2
```

## 3. Incompatibilities and potential problems (verbatim extracts)

> "EDL formats such as CMX, GVG, Sony, Final Cut Pro, and Avid are similar but can differ
> in small (but important) ways. Particular attention should be paid to reel naming
> convention… On FCP, in CMX3600 format, only eight characters are allowed."

> "EDLs can use either drop-frame (DF) or non drop-frame timecode (NDF), running at 24fps
> (non drop-frame only), 25fps (non drop-frame only), and 30fps (drop-frame and non
> drop-frame)."

> "Overall, EDLs are still commonly used as some systems do not support other more robust
> formats such as AAF and XML."

## 4. Facts (context, not restriction)

- CMX3600 is the classic industry-standard EDL; the article's external links include "The
  CMX 3600 EDL specification" (http://xmil.biz/EDL-X/CMX3600.pdf), "Guide to EDL
  Management" (edlmax.com, Brooks Harris), and OpenTimelineIO (M-22) — "an open-source
  data model, file format, and API implementing reading and writing of many EDLs types."
- The user's Gap-6 block included example EDL lines ("001 AX V C 00:00:12:04 …
  FROM CLIP NAME: …") attributed to a matsuoka blog post. That blog post is an essay on
  AI video editing and does **not** contain the format example; the correct primary is
  the CMX 3600 spec PDF. The exact column conventions in the example should be confirmed
  against the spec transcription below (section 6) before being treated as source-backed.
- Wikipedia lists the systems known to support EDL to some extent: Adobe Premiere Pro,
  Avid Media Composer, Blender (2.4x and 2.66+), Cinelerra, DaVinci Resolve, Digital
  Vision Nucoda/Phoenix, Final Cut Pro, Lightworks, MCEBuddy, MediaCoder, Shotcut, The
  Foundry HIERO, Thydrjs Dream II / Xynergi, Vegas Pro.
- Simple time/frame EDL variants (actions 0 cut / 1 mute / 2 scene marker / 3 skip) are
  used by MPlayer-family players (mpv "EDL specifies what to show from which file") —
  a minimal but real machine-readable decisions-list representation.

## 5. What it teaches

- The EDL concept: an ordered list of source (reel/file) and timecode decisions that
  conforms a final cut without touching master files.
- The CMX3600 (simple edits; 8-char reel names) vs FCP XML / AAF (sophisticated edits)
  distinction — why an agent should pick its output decision-list format by what it must
  express.
- Minimal machine-readable decision-list encodings (seconds-based and frame-based with
  action codes).
---

## 6. Full CMX 3600 EDL specification — verbatim transcription (OCR 2026-09-10, 57 pages)

=== PAGE 01 ===
**Transcription of the CMX 3600 EDL Specification Document**

**Header Section**

*   These drawings and specifications are the exclusive property of CMX Corp. Issued in strict confidence and small not, without the prior written permission of CMX Systems, be reproduced, copied or used for any purpose whatsoever except the manufacture of articles for CMX Corp.
*   REV
*   DESCRIPTION
*   APVD
*   DWN
*   DATE

**Table 1**

*   PROD. REL
*   A
*   CHG. PER ENC 5019
*   RB
*   ACO
*   1/88
*   3/15/88

**Footer Section**

*   DWG NO.
*   907567
*   SIGNATURE AND DATE
*   DRAWN
*   1-5-88
*   CHK
*   1/88
*   ENGNG
*   B. Glenn
*   1-88
*   NEXT ASSY
*   USED ON
*   TOLERANCES UNLESS OTHERWISE SPECIFIED
*   ANGLES = 3 PLC DEG = 2 PLC DEC = SCALE
*   CODE IDENT NO.
*   SIZE
*   DRAWING NO.
*   REV.
*   DO NOT SCALE THIS DRAWING
*   OF 57

**CMX Logo and Address**

*   CMX
*   1230 Martin Ave.
*   Santa Clara, CA 95050
*   A Member Of The Clyton Group

**Page Number**

*   OF 57
=== PAGE 02 ===
**CONTENTS**

**SUBJECT**

**PAGE**

INTRODUCTION

3.5" DISK FORMAT

3.5" TRACK SUMMARY

8" DISK FORMAT

8" TRACK SUMMARY

LICAL ORGANIZATION OF A DISK

DISK FILE STRUCTURE

LOGICAL BLOCK LOCATIONS

DIRECTORY STRUCTURE

EDL DATA STRUCTURE

EDL HEADER

STANDARD FORM STATEMENTS

NOTE FORM STATEMENTS

USER NOTES

END OF FILE MARKER

APPENDIX

RADIX 50 NOTATION

LEGAL EDL CHARACTER SET

STANDARD WIPE CODES

EDL ENTRIES FOR CUT, WIPE, AND DISSOLVE EVENTS

SAMPLE EDL

3600 EDL'S

**907567**

**Page 2**
=== PAGE 03 ===
**Page 3 of the CMX 3600 EDL Specification Document**

**INTRODUCTION**

This document details the disk format, file structure, and EDL data structures associated with a 3.6" CMX EDL diskette. It is intended to provide an accurate reference for those third party manufacturers and end users who wish to transfer EDL information between a CMX editing system and another device. CMX provides this information in good faith and believes it to be accurate and true. CMX does not however warranty this information and will not be liable for any damages resulting from its use.

**907567 Page 3**
=== PAGE 04 ===
The physical disk format of a CMX program or EDL disk corresponds to the IBM 3.5" disk format. This format is essentially a modified system 34 format, and is compatible with most disk controllers. A summary of the disk format and a detailed track description appears below.

Soft Sectored 3.5 " Double Density Diskette

512 bytes / sector

9 sectors / track

80 tracks / side

2 sides

MFM encoding (double density)

Sectors are sequentially numbered 1 thru 9

Tracks are numbered sequentially 0 thru 79

TRACK SUMMARY

# of Bytes

Hex value of Byte

Function

80

4E

GAP 0

12

00

SYNC

INDEX MARK

3

C2

INDEX MARK

1

FC

GAP 1

50

4E

SYNC

ID ADDR. MARK

3

A1

ID ADDR. MARK

1

EE

ID FIELD

1

TRACK NUMBER

ID FIELD

1

SIDE NUMBER

ID FIELD

1

SECTOR NUMBER

ID FIELD

02 (sector length)

CRC

2

CRC BYTES

4E

SYNC

GAP 2

12

00

DATA/DELETED DATA MARK

3

A1

DATA/DELETED DATA MARK

1

FE

DATA

512

E5

CRC

2

CRC BYTES

4E

GAP 3

APROX 132*

4E

GAP 4

* Write bracketed field 9 times per track

* Write until track is completely filled

907567 Page 4
=== PAGE 05 ===
**8" DISK FORMAT**

The physical disk format of an 8" CMX program or EDL disk corresponds to the IBM 3740 format. This format is an industry standard and is compatible with most disk controllers. A summary of the disk format and a detailed track description appears below.

**Soft Sected 8" Single Density Diskette**

*   128 bytes / sector
*   26 sectors / track
*   77 tracks / side
*   1 side
*   FM encoding (single density)
*   Sectors are sequentially numbered 1 thru 26
*   Tracks are numbered sequentially 0 thru 766

**TRACK SUMMARY**

**# of Bytes** | **Hex value of Byte** | **Function**
---------------|---------------------|-------------
40            | FF                  | GAP 0
6             | 00                  | SYNC
1             | FC                  | INDEX MARK
26            | FF                  | GAP 1
6             | 00                  | SYNC
1             | FE                  | ID ADDR. MARK
1             | TRACK NUMBER        | ID FIELD
1             | SIDE NUMBER         | ID FIELD
1             | SECTOR NUMBER       | ID FIELD
1             | 00 (sector length)  | ID FIELD
2             | CRC BYTES            | GAP 2
11            | FF                  | SYNC
6             | 00                  | DATA/DELETED DATA MARK
1             | FB                  | DATA
128            | E5                  | CRC
2             | CRC BYTES            | GAP 3

**APROX 247***

**FF**

**GAP 4**

**Write bracketed field 26 times per track**

**Write until track is completely filled**

**907567 Page 5**
=== PAGE 06 ===
**LOGICAL ORGANIZATION OF A DISK**

Both an 8" and a 3.5" diskette are viewed as being composed of 512 byte logical blocks. Each logical block on a 3.5" disk corresponds to a single physical sector of the disk, while each logical block on an 8" disk corresponds to 4 physical sectors. (see logical block locations) The first five logical blocks are reserved for bootstrapping the system. Since no system files are present on an EDL disk, these blocks are unused. The sixth and seventh logical blocks contain the directory for the diskette. EDL files are stored beginning at the first file block indicated by word five of the directory header. (see directory structure). This block is initialized by CMX editing systems to be block 8.

**FILE STRUCTURE**

The file structure is a subset of the Digital Equipment Corporation F-11* file structure. It can be viewed as an RT-11* disk with only one directory segment. In addition, some of the directory entry fields (date and tentative file), remain unused. The number of allowable directory entries range between 1 and 34. Alphanumeric file names and file types are stored in a radix 50 format. (see appendix A for a description of radix 50)

* RT-11 is a trademark of Digital Equipment Corporation

**907567 Page 6**
=== PAGE 07 ===
**LOGICAL BLOCK LOCATIONS**

**Page 7**

The logical blocks on the 3.5" disk are ordered such that data transfers may occur at a maximum rate of speed. To do this, a 2 to 1 sector interleave with a one sector track-to-track skew is employed. Logical block 0 begins at track 0, sector 1, side 0. All EDL information is stored on side 0 of the disk. Side 1 is reserved for future use. A maximum of 512 blocks may be stored on any given side. The following formula may be used when relating a logical block to a physical sector on the disk:

LOGICAL_BLOCK_NUMBER / 9 = TRACK# and REMAINDER

(REMAINDER + 5 (TRACK_NUMBER)) modulo 9 = NON_INT_SECTOR_

IF NON_INT_SECTOR_ < 5, ELSE

SECTOR_ = 2 * NON_INT_SECTOR_ + 1

SECTOR_ = 2 * NON_INT_SECTOR_ - 8

As an example of how logical blocks and physical sectors are related, the first four tracks of a 3.5" disk are shown below.

| Logical Block | = | Track 0, Sector 1 |
| --- | --- | --- |
| Logical Block 1 | = | Track 0, Sector 3 |
| Logical Block 2 | = | Track 0, Sector 5 |
| Logical Block 3 | = | Track 0, Sector 7 |
| Logical Block 4 | = | Track 0, Sector 9 |
| Logical Block 5 | = | Track 0, Sector 2 |
| Logical Block 6 | = | Track 0, Sector 4 |
| Logical Block 7 | = | Track 0, Sector 6 |
| Logical Block 8 | = | Track 0, Sector 8 |
| Logical Block 9 | = | Track 1, Sector 2 (one sector skew) |
| Logical Block 10 | = | Track 1, Sector 4 |
| Logical Block 11 | = | Track 1, Sector 6 |
| Logical Block 12 | = | Track 1, Sector 8 |
| Logical Block 13 | = | Track 1, Sector 1 |
| Logical Block 14 | = | Track 1, Sector 3 |
| Logical Block 15 | = | Track 1, Sector 5 |
| Logical Block 16 | = | Track 1, Sector 7 |
| Logical Block 17 | = | Track 1, Sector 9 (one sector skew) |
| Logical Block 18 | = | Track 2, Sector 3 |
| Logical Block 19 | = | Track 2, Sector 5 |
| Logical Block 20 | = | Track 2, Sector 7 |
| Logical Block 21 | = | Track 2, Sector 9 |
| Logical Block 22 | = | Track 2, Sector 2 |
| Logical Block 23 | = | Track 2, Sector 4 |
| Logical Block 24 | = | Track 2, Sector 6 |
| Logical Block 25 | = | Track 2, Sector 8 |
| Logical Block 26 | = | Track 2, Sector 1 (one sector skew) |
| Logical Block 27 | = | Track 3, Sector 4 |
| Logical Block 28 | = | Track 3, Sector 6 |
| Logical Block 29 | = | Track 3, Sector 8 |
| Logical Block 30 | = | Track 3, Sector 1 |
| Logical Block 31 | = | Track 3, Sector 3 |
| Logical Block 32 | = | Track 3, Sector 5 |
| Logical Block 33 | = | Track 3, Sector 7 |
| Logical Block 34 | = | Track 3, Sector 9 |

**907567 Page 7**
=== PAGE 08 ===
The logical blocks on the 8" disk are also ordered such that data transfers may occur at a maximum rate of speed. To do this, a 2 to 1 sector interleave with a 6 sector track-to-track skew is employed. Logical block 0 begins at track 1, sector 1, side 0. All EDL information is stored on side 0 of the disk. A maximum of 512 blocks may be stored on any given side. The following formulas may be used to determine the physical track and sector for the beginning of a logical block.

LOGICAL_BLOCK * 4 = SEQUENTIAL_SECTOR_NUMBER

SEQUENTIAL_SECTOR_NUMBER / 26 = TRACK_# and REMAINDER

REMAINDER * 26 = FIRST_LOGICAL_SECTOR_OF_BLOCK

FIRST_SECTOR_ON_TRACK = ((6 * TRACK_#) -5) modulo 26

SECTOR = + FIRST_SECTOR_ON_TRACK

( 2 * FIRST_LOGICAL_SECTOR_OF_BLOCK ) - 1 modulo 26

As an example of how logical blocks and physical sectors are related, four tracks of an 8" disk are shown below.

Logical Block 0 = Track 1, Sector 1,3,5,7

Logical Block 1 = Track 1, Sector 9,11,13,15

Logical Block 2 = Track 1, Sector 17,19,21,23

Logical Block 3 = Track 1, Sector 25,2,4,6

Logical Block 4 = Track 1, Sector 8,10,12,14

Logical Block 5 = Track 1, Sector 16,18,20,22,

Logical Block 6 = Track 1, Sector 24,26

Logical Block 7 = Track 2, Sector 11,13,15,17

Logical Block 8 = Track 2, Sector 19,21,23,25

Logical Block 9 = Track 2, Sector 1,3,5,8

Logical Block 10 = Track 2, Sector 10,12,14,16

Logical Block 11 = Track 2, Sector 18,20,22,24

Logical Block 12 = Track 2, Sector 26,2,4,6

Logical Block 13 = Track 3, Sector 13,15,17,19 (6 sect. skew)

Logical Block 14 = Track 3, Sector 21,23,25,1

Logical Block 15 = Track 3, Sector 3,5,7,9

Logical Block 16 = Track 3, Sector 11,13,15,18,

Logical Block 17 = Track 3, Sector 20,22,24,26

Logical Block 18 = Track 3, Sector 2,4,6,8

Logical Block 19 = Track 3, Sector 10,12

Logical Block 20 = Track 4, Sector 19,21 (6 sector skew)

Logical Block 21 = Track 4, Sector 23,25,1,3

Logical Block 22 = Track 4, Sector 5,7,9,11

Logical Block 23 = Track 4, Sector 13,15,17,20

Logical Block 24 = Track 4, Sector 22,24,26,2

Logical Block 25 = Track 4, Sector 4,6,8,10

Logical Block 26 = Track 4, Sector 12,14,16,18

907567 Page 8
=== PAGE 09 ===
The disk directory contains the information as to where the EDL files are located on the disk. The directory always resides beginning at the sixth logical block location. The directory consists of two blocks of directory data (ie one directory segment). The directory contains a five word header, up to 34 directory entries, and an end of segment marker. (note that a "word" consists of 16 bits, i.e. 2 bytes)

The directory header is summarized below:

WORD 1 NUMBER OF SEGMENTS IN DIRECTORY Hex 0001
WORD 2 NEXT LOGICAL DIRECTORY SEGMENT Hex 0000
WORD 3 NUMBER OF THE HIGHEST SEGMENT IN USE Hex 0001
WORD 4 ZERO EXTRA BYTES PER ENTRY Hex 0000
WORD 5 FILES START AT BLOCK NUMBER Hex 0008

Each directory entry consists of a status word, a file name, a file type, and the file length. The two types of status words used indicate an empty entry, (octal 1000), or a permanent entry, (octal 2000). File names may be 6 characters in length, and their alphanumeric characters are stored as 2 words in radix 50. (see appendix A). The file type used is the radix 50 representation of "EDL". The file length is stored as a number of blocks, and the reserved field and the creation date field are filled with zeroes. A summary of a directory entry appears below. All entries are in words.

STATUS WORD (1000 or 2000 octal)
FILE NAME (3 alphanumeric characters in radix 50)
FILE NAME (3 alphanumeric characters in radix 50)
FILE TYPE (3 alphanumeric characters in radix 50)
TOTAL FILE LENGTH (in blocks)
TENTATIVE FILE CREATION DATE (fill with 0)
(fill with 0)

An octal 4000 is used as an end of segment marker. This value is placed following the last directory entry to indicate the end of the directory information. An example of a minimal directory is given below. Values are shown in octal. The file name shown is an example only. All header information and entries are in words.

HEADER
one directory segment
no next segment
highest segment is 1
no extra bytes per entry
starting block number
permanent entry
radix 50 for "CMX"
radix 50 for "340"
radix 50 for "EDL"
total file length in blocks
tentative file date
end of segment marker

ENTRY 1
2000
12340
151656
17754
746
0
4000

907567 Page 9
=== PAGE 10 ===
The CMX Edit Decision List is composed of edit decision statements which are intended to work as a data base for the assembly of a video tape master. The edit decision statements are divided into two types; standard form statements, and note statements. All CMX editing systems will interpret the standard form statements. Note statements are interpreted to various degrees depending upon the model of the editing system. In addition to the standard statements and note statements, miscellaneous user information in the form of user notes may also entered into the list. If a user note is entered with the syntax of a note form statement, systems that make use of these statements will be able to interpret them. At the beginning of the EDL, a header is used to identify a title for the list and the system framecode mode used.

Appendix B lists the legal EDL character set. Appendix D shows edits with various types of transitions that are represented by standard form statements. The edits are shown with a standard CMX menu display, the EDL entry for the edit, and a diagram depicting the edit. Appendix E shows an EDL with various types of transitions that are represented by standard and note form statements. These appendices are extremely useful when trying to understand how these complex edits are represented.

907567 Page 10
=== PAGE 11 ===
**EDL HEADER INFORMATION**

**TITLE:** note form statement and an FCM: note form statement always precede the events in the list. For these statements, a space is used as a field delimiter, while a carriage return/line feed is used to indicate the end of a statement. All information is stored in ascii. All capital letters, numbers, a colon character, a space, a slash, a carriage return, and a line feed are considered to be valid characters. All other characters are disallowed. The list begins with a carriage return and a line feed. The TITLE: and FCM: note form statement fields are described in detail below:

**TITLE:** and FCM: note form statement fields are described in detail below:

The following is a description of TITLE: statement fields, and their recommended alignment within the statement. A TITLE: statement appears only in the EDL header. It identifies the EDL with the user entered title of the production.

**FIELD 1**

**TITLE:** Field 1 contains a the TITLE: identifier.

**FIELD 2**

**AN EXAMPLE OF A TITLE**

Field two contains a title for the production. This field contains a user defined title and may be 70 characters in length. Valid characters include numeric characters, upper case letters, and spaces. A carriage return/line feed is used as a delimiter for this field.

The following is a description of FCM: statement fields, and their recommended alignment within the statement. An FCM: statement appears in t. List whenever a source with a timecode mode that is not current is used as a source during an event. FCM: statements must precede the standard form statements that use the new source. They also appear in the EDL header statements that use the new source. FCM: statements do not appear in PAL systems following the TITLE: statement.

**FIELD 1**

**FCM:** Field one contains the FCM: identifier. The FCM: is followed by a space.

**FIELD 2**

**DROP FRAME or NON DROP FRAME**

Field two contains one of the two framecode modes shown. These two entries are the only valid entries in this field.

**907567 Page 11**
=== PAGE 12 ===
**STANDARD FORM STATEMENTS**

A standard form statement is composed of one line with 9 data fields. A string of one or more spaces is used as a field delimiter, while a carriage return/line feed is used to indicate the end of a line. All information is stored in ASCII. All capital letters, numbers, a colon character, a space, a slash, a carriage return, and a line feed are considered to be valid characters. All other characters are disallowed. Depending upon the type of edit, one or more standard form (and note form) statements may be used to describe an event in the list. (see appendix D) Each field is individually described in the following paragraphs. Their recommended alignment within the statement appears below.

111^222^3333^4444^555^666666666666^777777777777^888888888888^999999999999^

**LD 1**

The first field is a number field which identifies the edit decision. The data in this field is numeric only. If the data is not a decimal number between 1 and 999, the full statement is considered a note or a note statement. It is recommended that leading zeroes be used in numeric values of this field.

**FIELD 2**

The second field is a 4 character field that indicates the reel number (which must be a decimal number between 001 and 253) followed by an optional letter B. An alternate 2 character descriptor may be used to indicate a Black or an Aux source. To indicate a Black source, the letters BL are used. To indicate an Aux source, the letters AX are used. It is recommended that leading zeroes be used in this field.

**FIELD 3**

The third field indicates the channels involved in the edit. For this field the following nomenclature must be used:

- Audio 1 only
- Audio 1 and Video
- Video only
- Audio 2 only
- Audio 2 and Video
- Audio 1 and Audio 2
- Audio 1, Audio 2, and Video

**907567 Page 12**
=== PAGE 13 ===
The fourth field describes the type of edit statement. These include a cut, a dissolve, wipe, a key foreground, or a key out foreground. If the statement is a W, a three digit wipe code is also included in this field. The following nomenclature must be used to describe the contents of field 4:

C - This statement includes cut information.

D - This statement includes dissolve information.

Wxxx - This statement includes wipe information; the wipe type being defined by a three digit number xxx that corresponds to the either a standard or non-standard CMX wipe code. The duration of the wipe is defined in field 5.

KB - The edit includes a key; this material being used in the background. This EDL statement is the first of half of a two statement pair that contains the key information associated with an individual event.

Fields 6 and 7 define the total edit duration. An (F) in field 5 indicates a fade condition during the edit.

K - The edit includes a key; this material being put into the foreground. This EDL statement is one of two possible statements (K and KO) that may be paired with a KB statement.

If field 6 is the same as field 7 at the start of the edit, the key effect will dissolve into the picture for the duration specified in field 5 and remain in the picture for the entire length of the edit.

If field 6 and field 7 show duration, the key effect will dissolve into the picture at the start of the edit for the duration given in field 5, and remain there for the duration specified by the sum of the foreground duration and the dissolve duration.

KO - The edit includes a key; this material being removed from the foreground. This EDL statement is one of two possible statements (K and KO) that may be paired with a KB statement.

The function of field 5 is defined by the type of transition indicated in field 4. If the transition is a cut, field 5 is filled with spaces. If the transition is a dissolve, a wipe, or a key, field 5 will contain a three character numeric value (between 001 and 255) that indicates the transition duration in frames. If the statement is a key background, field 5 may contain an (F) to indicate a fade condition during the edit.

907567 Page 13
=== PAGE 14 ===
**Page 14 of the CMX 3600 EDL Specification Document**

**Header:**
907567 Page 14

**Field 6:**
The function of the sixth field is to indicate the play source in-time. This in-time is expressed in a timecode format of hours, minutes, seconds, and frames with a colon separating each two digit numeric entry. The maximum number of hours is 23. The maximum number of minutes is 59. The maximum number of seconds is 59, and the maximum number of frames is 29. (24 for PAL)

**Field 7:**
The function of the seventh field is to indicate the play source out-time. This out-time is expressed in a timecode format of hours, minutes, seconds, and frames with a colon separating each two digit numeric entry. The maximum number of hours is 23. The maximum number of minutes is 59. The maximum number of seconds is 59, and the maximum number of frames is 29. (4 for PAL)

**Field 8:**
The function of the eighth field is to indicate the record in-time. This in-time is expressed in a timecode format of hours, minutes, seconds, and frames with a colon separating each two digit numeric entry. The maximum number of hours is 23. The maximum number of minutes is 59. The maximum number of seconds is 59, and the maximum number of frames is 29. (24 for PAL)

**Field 9:**
The function of the ninth field is to indicate either the record duration or record out-time. This time is expressed in a timecode format of hours, minutes, seconds, and frames with a colon separating each two digit numeric entry. The maximum number of hours is 23. The maximum number of minutes is 59. The maximum number of seconds is 59, and the maximum number of frames is 29. (24 for PAL) This field is placed into the list as a reference only. Actual edit points are calculated by CMX systems using only the information contained in fields six thru eight.
=== PAGE 15 ===
**Note Form Statements**

Note form statements are EDL statements that could either be treated as simply a note for the user or as data for the system, depending upon whether the system is equipped to use the particular type of data contained in the statement. Note form statements always begin with an ID field. If the system recognizes the first field as a valid identifier, it will attempt to use the data; otherwise it will treat the statement as a user note. SPLIT: and FCM: note form statements always precede the standard form statement that they affect. All other note form statements follow the standard form statement(s) associated with an event. Depending upon the type of edit, one or more standard form (and note form) statements may be used to describe an event in the list.

Note form statements use a string of one or more spaces as a field terminator, while a carriage return/line feed is used to indicate the end of statement. All information is stored in ascii. All capital letters, numbers, a colon character, a space, a slash, a carriage return, and a line feed are considered to be valid characters. All other characters are disallowed. Unlike standard form statements, note form statements do not have like fields. Valid identifiers for note form statements are shown below.

**FCM:**

* frame code mode change

**SPLIT:**

* audio/video split in-time

**GPI**

* GPI trigger
* master slave

**M/S**

* switcher memory

**SWM**

* motion memory

**M2**

* motion memory variable data

**907567 Page 15**
=== PAGE 16 ===
**Page 16 of the CMX 3600 EDL Specification Document**

**Header:**
907567 Page 16

**Title:**
FCM: statement fields, and their recommended alignment within the statement.

**Body Text:**

The following is a description of FCM: statement fields, and their recommended alignment within the statement. An FCM: statement appears in the list whenever a source with a timecode mode that is not current is used as a source during an event. FCM: statements must precede the standard form statements that use the new source. They also appear in the EDL header following the TITLE: statement. FCM: statements do not appear in PAL systems.

**Field 1:**
FCM:

Field one contains the FCM: identifier.

**Field 2:**
DROP FRAME or NON-DROP FRAME

Field two contains one of the two framecode modes shown. These two entries are the only valid entries in this field.

**SPLIT: statement fields, and their recommended alignment within the statement.**

Split edits are made at the in-point only, and separate the video channel from all of the audio channels. Individual audio channel timing may not be split.

**Field 1:**
SPLIT:

This field is the split edit identifier.

**Field 2:**
VIDEO DELAY= or AUDIO DELAY=

The second field identifies the type of split to occur at the edit in point. Valid entries are shown above.

**Field 3:**
00:00:00:00

Field three contains the value of the video or audio delay. The value is in standard timecode format.
=== PAGE 17 ===
The following is a description of GPI statement fields, and their recommended alignment within the statement. GPI triggers may be programmed to occur during any type of event. The GPI statement field will follow the standard form statements and any other associated note form statements.

111^222222^33333^444^55^666666666666^7^

FIELD 1

GPI

This field contains the identifier for a GPI note statement.

FIELD 2

NAMEIT

This field contains the assigned name of the GPI output. This line may be up to 6 characters in length, and contain any legal alphanumeric characters. A space is used as a delimiter for this field.

FIELD 3

PULSE or ON or OFF

This field identifies the type of GPI event that will occur. Legal types of events are PULSE , ON , and OFF . If the type is a pulse, a pulse with a duration as defined in field 4 will occur. If the type is ON, the GPI line will be turned on and remain on. If the type is OFF, the GPI line will be turned off and remain off.

FIELD 4

003

This field defines the pulse width programmed for this GPI channel. Should the type of GPI event be a PULSE, the duration of the pulse on this channel will be the indicated number of frames. Legal values are between 001 and 255. Leading zeroes are recommended. If field 3 does not indicate a pulse type GPI trigger, this field will be filled with spaces.

FIELD 5

A or RI or RO

This field defines how the GPI event will be timed. An A indicates that the GPI event will occur at the absolute R-VTR timecode value indicated in field 6. A RI indicates that the GPI event will occur relative to the in point of the R-VTR. A RO indicates that the GPI event will occur relative to the out point of the R-VTR. The offset to an in or an out point is given in field 6.

FIELD 6

00:00:00:00 or +00:00:00:00 or -00:00:00:00

This field defines the absolute timecode location of the GPI trigger, or the relative location of the GPI trigger with respect to the R-VTR in or out point. Absolute timecode locations are in standard timecode format, while relative locations are expressed as + or - a timecode value.

FIELD 7

*

This field identifies a disabled trigger. Valid entries are an asterisk to indicate "disabled", or a space to indicate "enabled".
=== PAGE 18 ===
**Page 18 of the CMX 3600 EDL specification document**

**Header**
The following is a description of M/S statement fields, and their recommended alignment within the statement. For an example of master/slave EDL entries, refer to appendix E. Master slave statements follow standard form statements of the associated event.

**Footer**
111^2222^333^444444444444444^555^6666666666666^

**Main Content**

**FIELD 1**
M/S

This field is the master/slave identifier.

**FIELD 2**
001

This field identifies the master by source reel number or MSTR indicating the R-VTR.) Spaces are used if the M/S statement is not the first M/S statement associated with a given event.

**FIELD 3**
002

Field three identifies one of the slaves by reel number. Valid entries are assigned reel numbers. At least one slave must be indicated in a M/S event.

**FIELD 4**
+00:00:00:00 or -00:00:00:00

Field four contains the offset between the slave in field three and the master. The offset is entered as a positive or negative timecode value.

**FIELD 5**
002

Field five identifies one of the slaves by reel number. Valid entries are assigned reel numbers, or a space character for no entry.

**FIELD 6**
+00:00:00:00 or -00:00:00:00

Field six contains the offset between the slave in field five and the master. The offset is entered as a positive or negative timecode value. This field is present only when field 5 has an entry. If field 5 has no entry, field 6 contains a space character.
=== PAGE 19 ===
**Page 19 of the CMX 3600 EDL Specification Document**

**Header**
907567 Page 19

**Body Text**

The following is a description of SWM statement fields, and their recommended alignment within the statement. For example of an event with switcher memory, refer to appendix E. SWM statements follow standard form statements of the associated event.

111^2222^333^444^555^666666^777777777777^888^

FIELD 1 SWM

This field is the switcher memory statement identifier.

FIELD 2 BANK

This is a fixed field.

FIELD 3 001

This field indicates the bank on the switcher that will be triggered. Valid entries are between 001 and 255; leading zeroes are recommended.

FIELD 4 REG

This is a fixed field.

FIELD 5 001

This field indicates the E-Mem register that will be used when the event is triggered. Valid entries are between 001 and 255; leading zeroes are recommended.

FIELD 6 MSTR or MSTR I or MSTR O

This field defines how the SWM event will be timed. An MSTR indicates that the SWM event will occur at the absolute master timecode value indicated in field 7. A MSTR I indicates that the SWM event will occur relative to the point of the R-VTR. A MSTR O indicates that the SWM event will occur relative to the out point of the R-VTR.

FIELD 7 00:00:00:00 or +00:00:00:00 or -00:00:00:00

This field defines the absolute timecode location of the SWM trigger, or the relative location of the SWM trigger with respect to the R-VTR in or out point. Absolute timecode locations are in standard timecode format, while relative locations are expressed as + or - a timecode value.

FIELD 8 *

This field identifies a disabled trigger. Valid entries are an asterisk to indicate "disabled", or a space to indicate "enabled".

**Footer**

*
=== PAGE 20 ===
The following is a transcription of the text on the page:

**Page 20**

The following is a description of M2 statement fields, and their recommended alignment within the statement. For an example of an event with motion memory, refer to appendix E. M2 statements follow standard form statements associated with the event.

**FIELD 1**

M2

This field is the motion memory identifier.

**FIELD 2**

001

Field two identifies one of the sources by reel number or reel name. Valid entries are assigned reel numbers.

**FIELD 3**

045.0 or TRIG1 or VARIABLE

Field three contains the entry speed of the reel identified in field 2, the indication that a variable data trigger has occurred, or the indication that variable data of the length defined in field 6 will follow. The entry speed is expressed as frames and tenths of frames per second. The trigger is expressed as TRIG1 thru TRIG8. Variable data is stored for all variable data triggers at the end of the event in a special M2 statement. This statement contains VARIABLE in field three, DATA in field 4, and the byte count of the variable data in field 6. The data then follows in % note statements.

**FIELD 4**

003 or MSTR or DATA

Field four identifies a reference by source reel number or MSTR (indicating R-VTR). If VARIABLE was entered in field 3, field four will contain DATA. Valid entries are assigned reel numbers, MSTR, or DATA.

**FIELD 5**

A or I or 0 or D

Field five describes the timing relationship of the M2 trigger. This relationship may be relative to the in-point of the reel named in field 4, (I), relative to the out-point of the reel named in field 4, (O), an absolute time reference, (A), or relative to the previous trigger, (D). This field contains a space when field 3 contains VARIABLE.

**FIELD 6**

00:00:00:00 or +00:00:00:00 or -00:00:00:00 or 090

Field six gives the absolute or relative timecode value for the trigger, or a byte count for the VARIABLE DATA that follows in the % note statements. A semicolon is used in the timecode value to indicate drop frame information, while a colon indicates non-drop frame information. This field is unique in that it is not dependent on an FCM: statement. Valid byte counts are from 001 to 999.

**FIELD 7**

*

This field identifies a disabled trigger. Valid entries are an asterisk to indicate "disabled", or a space to indicate "enabled".
=== PAGE 21 ===
Header: 907567 Page 21
The following is a description of % statement fields, and their
recommended alignment within the statement. For an example of an event
with motion memory variable data, refer to appendix E.
1'222222222222222222222222222222222222222222222222222222222222222222222222222222
:----:----:----:----:----:----:----:----:----:----:----:----:----:----:----:----
FIELD 1
%
This field is the variable data identifier. The % is followed by a
space.
FIELD 2
456802E97F55A etc.
Field 2 contains variable data without spaces until a carriage
return/line feed. This data is created and used by the intelligent
interface.

=== PAGE 22 ===
**USER NOTES**

User notes may be inserted into the list following any event. The notes typically refer to the current event, although they may contain almost any information that the user desires. The only restriction on user notes is that the notes may not begin with a standard form event number, or one of the note form statement identifiers. All unrecognized statements are treated as notes. This may occur if a standard or note form statement does not follow the correct syntax. User notes may be up to one line in length, and multiple user notes may be grouped together.

**END OF FILE MARKER**

A rubout and a control Z are used as end of file markers. These markers appear at the end of the EDL data.

**Page Information**

*   **Page Number:** 22
*   **Document Title:** CMX 3600 EDL specification document
=== PAGE 23 ===
**APPENDIX A**

**ASCII to RADIX-50 Conversion**

Each ASCII character is translated into its RADIX-50 equivalent as follows:

| **Character (space)** | **ASCII Octal Equivalent** | **RADIX-50 Octal Equivalent** |
| --- | --- | --- |
| (space) | 40 | 0 |
| A-Z | 101-132 | 1-32 |
| $ | 44 | 33 |
| - | 56 | 34 |
| (undefined) | 60-71 | 35 |
| 0-9 | 36-47 |  |

The RADIX-50 equivalents of three characters (C1,C2,C3) are then combined as follows:

*   RADIX-50 Value = (((C1 * 50) + C2) * 50) + C3.

**Example:**

RADIX-50 Value of 'EDL' = ((5 * 50) + 4) * 50) + 14 = 017754

The following table provides an alternate method of translating from the ASCII character set to its RADIX-50 equivalents.

RADIX-50 Value = The sum of the first character entry + second character entry + third character entry.

**Example:**

RADIX-50 Value of 'EDL' = 017500 + 000240 + 000014 = 017754

**Note:** All of these values are octal.
=== PAGE 24 ===
**Page 64**

**Single Character or First Character**

*   Space: 000000
*   A: 003100
*   B: 006200
*   C: 011300
*   D: 014400
*   E: 017500
*   F: 022600
*   G: 025700
*   H: 031000
*   I: 034100
*   J: 037200
*   K: 042300
*   L: 045400
*   M: 050500
*   N: 053500
*   O: 056700
*   P: 062000
*   Q: 065100
*   R: 070200
*   S: 073300
*   T: 076400
*   U: 101500
*   V: 104600
*   W: 107700
*   X: 111300
*   Y: 116100
*   Z: 121200
*   $: 124300
*   Unused: 127400
*   0: 132500
*   1: 135600
*   2: 140700
*   3: 144000
*   4: 147100
*   5: 152200
*   6: 155300
*   7: 160400
*   8: 163500
*   9: 166600

**Second Character**

*   Space: 000000
*   A: 000050
*   B: 000120
*   C: 000170
*   D: 000240
*   E: 000310
*   F: 000360
*   G: 000430
*   H: 000500
*   I: 000550
*   J: 000620
*   K: 000670
*   L: 000740
*   M: 001010
*   N: 001060
*   O: 001130
*   P: 001200
*   Q: 001250
*   R: 001320
*   S: 001370
*   T: 001440
*   U: 001510
*   V: 001560
*   W: 001630
*   X: 001700
*   Y: 001750
*   Z: 002020
*   $: 002070
*   Unused: 002140
*   0: 002210
*   1: 002260
*   2: 002330
*   3: 002400
*   4: 002450
*   5: 002520
*   6: 002570
*   7: 002640
*   8: 002710
*   9: 002760

**Third Character**

*   Space: 000000
*   A: 000001
*   B: 000002
*   C: 000003
*   D: 000004
*   E: 000005
*   F: 000006
*   G: 000007
*   H: 000010
*   I: 000011
*   J: 000012
*   K: 000013
*   L: 000014
*   M: 000015
*   N: 000016
*   O: 000017
*   P: 000020
*   Q: 000021
*   R: 000022
*   S: 000023
*   T: 000024
*   U: 000025
*   V: 000026
*   W: 000027
*   X: 000030
*   Y: 000031
*   Z: 000032
*   $: 000033
*   Unused: 000034
*   0: 000035
*   1: 000036
*   2: 000037
*   3: 000040
*   4: 000041
*   5: 000042
*   6: 000043
*   7: 000044
*   8: 000045
*   9: 000047
=== PAGE 25 ===
**APPENDIX B**

**LEGAL EDL CHARACTER SET**

The following characters compose the legal EDL character set. All characters are printable ascii characters. All character values are given in hex.

ASCII 41 thru 5A (A thru Z)
ASCII 30 thru 39 (0 thru 9)
ASCII 20 (space)
ASCII D (carriage return)
ASCII A (line feed)
ASCII 3A (colon)
ASCII 2F (slash)
ASCII 2B (plus)
ASCII 5F (minus)
ASCII - 3D (equal)
ASCII 3E (greater than)
ASCII 25 (percent)
ASCII 2E (period)
ASCII 28 (left paren.)
ASCII 29 (right paren.)
ASCII 2A (asterisk)

**907567 Page 25**
=== PAGE 26 ===
**APPENDIX C**

**WIPE CODE PATTERN TABLE**

**Page 26**

**Wipe Codes from 24 to 85 have not been standardized since expanded wipers are only available on newer model switchers. In the basic 23 If the Switcher in question is not capable of a specific wipe pattern it will default to Number 1.**

**1** **2** **1** **2** **1** **2**

**00** **1** **08** **1** **12** **1** **18**

**01** **2** **07** **2** **13** **2** **19**

**02** **08** **09** **14** **15** **20**

**03** **.** **10** **16** **21**

**04** **11** **17** **22**

**05**

**1** **Wipe Code is for normal direction wipe. Add 100 for reverse direction wipe.**

**2** **Sketch shows effect. Normal direction of change is toward increasing white area.**
=== PAGE 27 ===
**APPENDIX D**

**EXAMPLE OF A CUT EVENT**

**MENU AREA DISPLAY:**

**Y AI** **IN** **OUT** **DURATION**

**MSTR** **01:00:00:00** 

**CUT - B** **A-001** **02:00:00:00** **02:00:10:00** **00:00:10:00**

**EVENT #014** **ALK** **BLACK**

**907567**

**Page 27**
=== PAGE 28 ===
**BREAKDOWN OF DATA IN MENU AREA:**

*   V A1
    *   CUT
        *   014
        *   002
        *   01:00:00:00
        *   02:00:00:00
        *   02:00:10:00
        *   00:00:10:00
*   Edit Mode
    *   Type of Transition
        *   Event Number
            *   Reel Number for B-SRC
                *   MSTR In-time
                    *   Play B-SRC In-time
                        *   Play B-SRC Out-time
                            *   Edit Duration

**EDL ENTRY:**

*   014 002 B C 02:00:00:00 02:00:10:00 01:00:00:00 01:00:10:00

**BREAKDOWN OF DATA IN EDL:**

*   014
    *   002
        *   B
            *   C
                *   02:00:00:00
                    *   02:00:10:00
                    *   01:00:00:00
                    *   01:00:10:00
*   Event Number
    *   Reel Number
        *   Both Video and Audio Channel 1
            *   CUT Transition
                *   SRC In-time
                    *   SRC Out-time
                    *   MSTR In-time
                    *   MSTR Out-time

**Page 28**
=== PAGE 29 ===
**EXAMPLE OF A WIPE OR DISSOLVE EVENT**

There are seven different ways of programming a wipe or a dissolve.

The variations depend on how the edit times are set up.

In the EDL, a wipe or dissolve has a single event number, but has two lines of information. The first line represents information from the From source. The second line represents information from the To source. Since there are always two sources involved in a wipe or a dissolve, there must be two lines in the EDL.

The following cases illustrate four variations of a dissolve. The examples also apply to wipe transitions. To convert the dissolve EDL entries to wipe EDL entries, change field 4 from "D" to "WXXX" where XXX is a valid wipe code.

**Page 29**
=== PAGE 30 ===
**DISSOLVE - CASE 1**

**MENU AREA DISPLAY:**

IN MSTR 01:00:00:00

OUT DURATION

DIS A TO B 030 A-001 02:00:00:00

B-002 03:00:00:00

C-003 AUX BLACK

EVENT #001

**EDL ENTRY:**

001 001 B C 02:00:00:00 02:00:00:00 01:00:00:00 01:00:00:00

001 002 B D 03:00:00:00 03:00:10:00 01:00:00:00 01:00:10:00

**SYSTEM MESSAGE AREA DISPLAY:**

DISSOLVE FROM- A TO- B RATE= 30

**SPECIAL INFORMATION:**

Notice that in the Menu Area, only the To Source (B-SRC) has a defined out-time. The From Source (A-SRC) will begin to fade out at the beginning of the edit because it has no defined out-time. Notice on the first line of the EDL entry, the From Source has equal in and out-times.

**DIAGRAM:**

B-VTR IN

B-VTR OUT

*30 Frame Fade*

*R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.*

**907567**

**Page 30**
=== PAGE 31 ===
**DISSOLVE - CASE 2**

**MENU AREA DISPLAY:**

MSTR 01:00:00:00
IN 01:00&10:00
OUT 00:00&10:00

DIS A TO B 030 A-001 02:00:00:00 B-002 03:00:00:00 C-003 EVENT #002 AUX BLACK

**EDL ENTRY:**

002 001 B C D 002 002 B 02:00:00:00 02:00:00:00 01:00:00:00 01:00:00:00 01:00:00:00 01:00:10:00 01:00:00:00 01:00:10:00

**SYSTEM MESSAGE AREA DISPLAY:**

DISSOLVE FROM- A TO- B RATE= 30

**SPECIAL INFORMATION:**

The MSTR duration always takes precedence over the SRC duration, so instead of the edit being 8:00 long, it is 10:00 long.

**DIAGRAM:**

R-VTR IN SECONDS* R-VTR OUT

0 1 2 3 4 5 6 7 8 9 10

* R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.

**Page 31**
=== PAGE 32 ===
DISSOLVE - CASE 3

MENU AREA DISPLAY:

MSTR 01:00:00:00
IN 01:00:10:00
OUT 01:00:09:00
DURATION 00:00:10:00

DIS A TO B 030 A-001 02:00:00:00 02:00:09:00 00 00:00:09:00

EVENT #003 AUX BLACK

EDI ENTRY:

003 001 B C 02:00:00:00 02:00:09:00 01:00:00:00 01:00:09:00
003 002 B D 03:00:00:00 03:00:01:00 01:00:09:00 01:00:10:00

SYSTEM MESSAGE AREA DISPLAY:

DISSOLVE FROM - A TO - B
RATE= 30

SPECIAL INFORMATION:

This is a delayed dissolve. The From Source (A-SRC) has a duration 9:00 long, while the entire edit has a duration of 10:00 as defined by the MSTR. That means the To Source (B-SRC) can remain on for 1:00, which is also the dissolve rate. The edit after this one would probably be a Cut to the B-SRC to extend its scene.

DIAGRAM:

R-VTR IN

SECONDS*

5

6

7

8

9

10

A-VTR

B-VTR

R-VTR OUT

*R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.

Page 32
=== PAGE 33 ===
**DISSOLVE - CASE 4**

**MENU AREA DISPLAY:**

*   MSTR: 01:00:00:00
*   IN: 01:00:00:00
*   OUT: 01:00:10:00
*   DURATION: 00:00:10:00
*   DIS A TO B: 030
*   A-001: 02:00:00:00
*   B-002: 03:00:00:00
*   C-003: AUX BLACK
*   EVENT #004

**EDL ENTRY:**

*   004 001 B
*   004 002 B
*   030 03:00:00:00 03:00:02:00
*   01:00:08:00 01:00:08:00
*   01:00:08:00 01:00:10:00

**SYSTEM MESSAGE AREA DISPLAY:**

*   DISSOLVE FROM- A TO- B
*   RATE= 30

**SPECIAL INFORMATION:**

*   The From Source has a duration of 8:00, the total edit duration is 10:00. Therefore, the To Source remains on for 2:00. The same effect can be achieved by not entering an out-time on the MSTR, and giving the To Source a duration of 2:00.

**DIAGRAM:**

*   R-VTR IN
*   SECONDS*
*   B-VTR IN
*   R-VTR OUT
*   0
*   1
*   2
*   3
*   4
*   5
*   6
*   7
*   8
*   9
*   10
*   A-VTR
*   B-VTR
*   30 Frame Fade

***R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.**
=== PAGE 34 ===
**DISSOLVE - CASE 5**

**MENU AREA DISPLAY:**

IN MSTR 01:00:00:00
OUT DURATION 00:00:08:15

**DIS A TO B**

EVENT #006 AUX BLACK

**EDL ENTRY:**

006 001 B C 02:00:00:00 01:00:00:00 01:00:00:00
006 002 B D 255 03:00:00:00 03:00:08:15 01:00:00:00 01:00:08:15

**SYSTEM MESSAGE AREA DISPLAY:**

DISSOLVE FROM - A TO - B
RATE= 255

**SPECIAL INFORMATION:**

Notice the Dissolve rate (255 frames) and the edit duration (&15) equal the same amount. Therefore, the entire edit will be the transition from the A-SRC to the B-SRC. 255 frames is the maximum transition rate.

**DIAGRAM:**

R-VTR IN
R-VTR OUT

240 Frame Fade

* R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.

**Page 34**
=== PAGE 35 ===
**DISSOLVE - CASE 6**

**MENU AREA DISPLAY:**

MSTR 01:00:00:00

IN 01:00:10:00

OUT 00:00:10:00

DIS A TO B 255

A-001 02:00:00:00

B-002 03:00:00:00

C-003 AUX BLACK

**EVENT #007**

**EDL ENTRY:**

007 001 B

007 002 B

C D 225 03:00:00:00 03:00:10:00

02:00:00:00 02:00:00:00

01:00:00:00 01:00:00:00

**SYSTEM MESSAGE AREA DISPLAY:**

DISSOLVE FROM- A TO- B

RATE= 255

**SPECIAL INFORMATION:**

The edit duration is controlled by the Master.

**DIAGRAM:**

R-VTR IN R-VTR OUT

SECONDS*

0 1 2 3 4 5 6 7 8 9 10

240 Frame Fade

*R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.

**907567**

**Page 35**
=== PAGE 36 ===
DISSOLVE - CASE 7

MENU AREA DISPLAY:

DIS

A TO B 030

EVENT #009

IN 01:00:00:00

OUT 02:00:05:00

DURATION 00:00:05:00

EDL ENTRY:

001 001 B

001 002 B

C 02:00:00:00

D 03:00:05:00

03:00:05:00

03:00:05:00

01:00:00:00

01:00:05:00

01:00:05:00

01:00:10:00

SYSTEM MESSAGE AREA DISPLAY:

DISSOLVE FROM- A TO- B

RATE= 30

SPECIAL INFORMATION:

This is a delayed dissolve. Both Sources have defined out-times. The same effect could be achieved by entering a 10:00 duration on the MSTR and no duration on the B-SRC.

DIAGRAM:

R-VTR IN

B-VTR IN

R-VTR OUT

A-VTR

B-VTR

30 Frame Fade

*R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.

907567

Page 36
=== PAGE 37 ===
**EXAMPLE OF A KEY EVENT**

Using the Key and Key Out functions, it is possible to achieve 17 types of key edits depending on how you set up the edit times. The chart on the following page shows these variations.

In all cases, the audio will follow the Background source - not the foreground keyed material.

**907567** **Page 37**
=== PAGE 38 ===
**Page 38 of the CMX 3600 EDL specification document**

**KEY (IN):**

TOTAL EDIT DURATION= FOREGROUND DURATION+DELAY-FADE RATE

**TYPES OF KEY EDITS**

* FOREGROUND = EDIT DURATION
* FOREGROUND = DUR (w/FADE)
* FOREGROUND = EDIT DUR - DELAY
* FOREGROUND = FADE RATE = EDIT DUR - DELAY
* FOREGROUND = EDIT DURATION - FADE RATE
* FOREGROUND < EDIT DURATION - FADE RATE
* FOREGROUND = EDIT DURATION - (DELAY + FADE RATE)
* FOREGROUND = EDIT DURATION - (DELAY + FADE RATE)
* FOREGROUND = BACK GROUND DURATION
* FOREGROUND = FADE RATE <EDIT DURATION
* FOREGROUND < EDIT DURATION
* FOREGROUND = EDIT DURATION - DELAY

**KEY OUT:**

TOTAL EDIT DURATION MUST BE & FOREGROUND DURATION + FADE RATE

* FOREGROUND = EDIT DURATION - FADE RATE
* FOREGROUND < EDIT DURATION - FADE RATE
* FOREGROUND = 0 DUR-ATION (- FADE RATE)
* FOREGROUND = BACK GROUND DURATION - FADE RATE

**907567**

**Page 38**
=== PAGE 39 ===
**KEY IN - CASE 1**

**MENU AREA DISPLAY:**

IN OUT DURATION

MSTR 01:00:00:00

KEY B OVR A 030 A-001 02:00:00:00 2:00:10:00 00:00:10:00

B-002 03:00:00:00

C-003 AUX BLACK

**EVENT #015**

**EDL ENTRY:**

015 001 B K B 02:00:00:00 02:00:10:00 01:00:00:00

015 002 B K 030 03:00:00:00 03:00:00:00 01:00:00:00 01:00:00:00

**SYSTEM MESSAGE AREA DISPLAY:**

KEY BACKGROUND= A FOREGROUND= B

DELAY= DOWNSTREAM BLK FADER OFF

RATE= 30

**SPECIAL INFORMATION:**

In the EDL entry, two new characters are introduced: K and B. The K indicates that this is a key edit, while the B to its right indicates the first line is the Background Source. Notice on the second line that the Foreground Source has the same in and out-time. This indicates the foreground will remain on for the entire duration of the edit. In the Menu Area, the foreground has no defined out-time.

**DIAGRAM:**

B-VTR IN R-VTR OUT

SECONDS*

0 1 2 3 4 5 6 7 8 9 10

Background (A-VTR)

Foreground (B-VTR)

30 Frame Fade

*R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.

**page 39**
=== PAGE 40 ===
**KEY IN - CASE 2**

**MENU AREA DISPLAY:**

MSTR 01:00:00:00
IN 01:00:10:00
OUT DURATION 00:00:10:00

KEY X OVR B 030 A-001 B-002 C-003
EVENT #016 AUX BLACK

**EDL ENTRY:**

016 002 B KB
016 AX B K 030

**SYSTEM MESSAGE AREA DISPLAY:**

KEY BACKGROUND= B FOREGROUND= X
DELAY= DOWNSTREAM BLK FADER OFF
RATE= 30

**SPECIAL INFORMATION:**

In the Menu Area, the duration of the entire edit is defined by the MSTR, but it could also be defined by the B-SRC Background Source. In order for the AUX Foreground Source to fade out at the end of the edit, it must have a duration that is less than the entire edit by the amount of the fade-in rate. The reason for this is that the out-going fade rate is not reflected in the foreground duration. If you want to know the entire duration of the Foreground Source, add its defined duration (9:00) plus the fade-out rate (30 frames) to get the total (10:00).

**DIAGRAM:**

AUX IN
AUX OUT
R-VTR OUT

0 1 2 3 4 5 6 7 8 9 10

Background (B-VTR)
Foreground (AUX)

*R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.

**Page 40**
=== PAGE 41 ===
KEY IN - CASE 3

MENU AREA DISPLAY:

KEY
B OVR A 030
A-001 02:00:00:00
B-002 03:00:00:00
C-003 03:00:05:00
EVENT #017 AUX BLACK

OUT DURATION

00:00:10:00
00:00:05:00

EDL ENTRY:

017 001 B
K B 02:00:00:00 02:00:10:00 01:00:00:00
017 002 B
K B 03:00:00:00 03:00:05:00 01:00:00:00 01:00:05:00

SYSTEM MESSAGE AREA DISPLAY:

KEY BACKGROUND= A FOREGROUND= B DELAY= DOWNSTREAM BLK FADER OFF RATE= 030

SPECIAL INFORMATION:

This key edit has the foreground fading out several seconds before the Background Source ends. This is because a duration has been entered in the Foreground Source that is less than the duration of the entire edit.

DIAGRAM:

R-VTR IN
B-VTR OUT
R-VTR OUT

* R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.

907567 Page 41
=== PAGE 42 ===
**KEY IN - CASE 6**

**MENU AREA DISPLAY:**

IN OUT DURATION

MSTR 01:00:00:00

KEY B OVR A 030 A-001 02:00:00:00 02:00:10:00 00:00:10:00

EVENT #018 BLACK

**EDL ENTRY:**

018 001 B C 02:00:00:00 02:00:04:00 01:00:04:00

018 001 B K B 02:00:09:00 02:00:10:00 01:00:10:00

018 002 B K 030 03:00:00:00 03:00:00:00 01:00:04:00 01:00:04:00

**SYSTEM MESSAGE AREA DISPLAY:**

KEY, OK?

BACKGROUND= A FOREGROUND= B

DELAY= 4:00 DOWNSTREAM BLK FADER OFF

RATE= 30

**SPECIAL INFORMATION:**

This is a key with the Foreground Source delayed 4:00. The EDL entry is three lines, with the first line showing a cut to the Background Source for 4:00, which is the delay time before the foreground fades up. Because the foreground has not been given an out-time in the Menu Area, it will remain on until the end of the edit. This is indicated in the last line of the EDL entry, with the Foreground Source having the same in-time and out-time of 03:00:00:00.

**DIAGRAM:**

R-VTR IN B-VTR IN R-VTR OUT

0 1 2 3 4 5 6 7 8 9 10

SECONDS*

Background (A-VTR) Foreground (B-VTR)

30 Frame Fade

* R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.

**Page 42**
=== PAGE 43 ===
**KEY IN - CASE 5**

**MENU AREA DISPLAY:**

IN OUT DURATION

KEY MSTR 01:00:00:00
B OVR A 030 A-001 02:00:00:00 02:00:10:00 00:00:10:00
00:00:02:00 B-002 03:00:00:00 03:00:07:00 00:00:07:00
EVENT #019 C-003 AUX BLACK

**EDL ENTRY:**

019 001 B C 02:00:00:00 02:00:02:00 01:00:02:00
019 001 B K B 02:00:02:00 02:00:10:00 01:00:02:00
019 002 B K 030 03:00:00:00 03:00:07:00 01:00:09:00

**SYSTEM MESSAGE AREA DISPLAY:**

KEY FOREGROUND= B BACKGROUND= A

DELAY= 2:00 DOWNSTREAM BLK FADER OFF

RATE= 30

**SPECIAL INFORMATION:**

This key edit shows the foreground fading in 2:00 after the Background Source starts, and fading out at the out-edit point. This occurred because the foreground was given an out-time. Notice that if you add the foreground duration (7:00), the delay duration (≥00), and the fade-out duration (1:00), it totals 10:00. If the total of these three amounts equals the duration of the entire edit (which in this case is 10:00 as defined by the Background Source), then the Foreground Source will fade out at the out-edit point.

**DIAGRAM:**

R-VTR IN B-VTR IN SECONDS* 0 1 2 3 4 5 6 7 8 9 10

(A-VTR) Background B-VTR OUT

* R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.

**Page 43**
=== PAGE 44 ===
KEY IN - CASE 6

MENU AREA DISPLAY:

MSTR IN OUT DURATION

KEY B OVR A 030 A-001 02:00:00:00 02:00:10:00 00:00:10:00

00:00:02:00 B-002 03:00:00:00 03:00:05:00 00:00:05:00

EVENT #020 AUX BLACK

EDL ENTRY:

020 001 B C 02:00:00:00 02:00:02:00 01:00:00:02:00

020 001 B K B 02:00:02:00 02:00:10:00 01:00:02:00

020 002 B K 030 03:00:00:00 03:00:05:00 01:00:02:00 01:00:07:00

SYSTEM MESSAGE AREA DISPLAY:

KEY BACKGROUND= A FOREGROUND= B

DELAY= 2:00 DOWNSTREAM BLK FADER OFF

RATE= 30

SPECIAL INFORMATION:

This key edit has the foreground fading in and out in the middle of the edit. The foreground was delayed by 2:00 from the start of the edit. Because the foreground has a 2:00 duration, it will begin to fade out at 7:00 into the edit. Remember, the EDL does not reflect the out-going fade rate. Although the foreground has a MSTR out-time of 1:00:07:00, it won't be completely faded out until 30 frames later at 1:00:08:00.

DIAGRAM:

A-VTR IN B-VTR IN B-VTR OUT A-VTR OUT

0 1 2 3 4 5 6 7 8 9 10

* 30 Frame Fade

* 30 Frame Fade

*R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.

Page 44
=== PAGE 45 ===
KEY IN - CASE 7
MENU AREA DISPLAY:
IN OUT DURATION
MSTR 01:00:00:00
KEY
X OVR A 060 A-001 02:00:00:00 02:00:10:00 00:00:10:00
EVENT #022 BLACK
EDL ENTRY:
022 001 B C 02:00:00:00 002:00:08:00 01:00:00:00 01:00:08:00
022 001 B K B 02:00:08:00 02:00:10:00 01:00:08:00 01:00:10:00
022 AX B K 060 00:00:00:00 00:00:00:00 01:00:08:00 01:00:08:00
SYSTEM MESSAGE AREA DISPLAY:
KEY BACKGROUND= A FOREGROUND= X
DELAY= 8:00 DOWNSTREAM BLK FADER OFF
RATE= 60
SPECIAL INFORMATION:
This edit allows the Foreground Source to be faded up at the very end of the edit. Notice that no in or out-time was needed on AUX. The duration of the edit was defined by the A-SRC, and the Foreground Source was delayed by 8:00.
DIAGRAM:
R-VTR IN AUX IN R-VTR OUT
SECONDS*
0 1 2 3 4 5 6 7 8 9 10
Background (A-VTR)
Foreground (AUX)
60 Frame Fade
*R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.
907567
Page 45
=== PAGE 46 ===
KEY IN - CASE 8

MENU AREA DISPLAY:

KEY (F)

B OVR A 030 A-001 B-002 C-003 EVENT #023 AUX BLACK IN OUT DURATION

MSTR 01:00:00:00 02:00:10:00 00:00:10:00

EDL ENTRY:

023 001 B K B (F) 02:00:00:00 02:00:10:00 01:00:00:00

023 002 B K 030 03:00:00:00 03:00:00:00 01:00:00:00 01:00:00:00

SYSTEM MESSAGE AREA DISPLAY:

KEY BACKGROUND= A DELAY= RATE= 30 FOREGROUND= B DOWNSTREAM BLK FADE ON

SPECIAL INFORMATION:

Because FADE BLACK ON was requested, both the foreground and background fade up together at the in-edit point. The Foreground Source will remain on throughout the edit because it was not given an out-time in the Menu Area. In the EDL entry, the foreground's in and out-times are equal, indicating that it will remain on for the duration of the edit.

DIAGRAM:

A-VTR IN B-VTR SECONDS* 7 8 9 10

A-VTR OUT B-VTR

0 1 2 3 4 5 6

* R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.

907567 rage 40
=== PAGE 47 ===
KEY IN - CASE 9

MENU AREA DISPLAY:

KEY (F) B OVR A 030 A-001 B-002 C-003 EVENT #024 BLACK IN OUT DURATION MSTR 01:00:00:00 01:00:10:00 00:00:10:00 OVR A 030 A-001 02:00:00:00 03:00:05:00 00:00:05:00 AUX BLACK

EDL ENTRY:

Q24 001 B K B (F) 02:00:00:00 02:00:10:00 01:00:00:00 Q24 002 B K 030 03:00:00:00 03:00:05:00 01:00:00:00

SYSTEM MESSAGE AREA DISPLAY:

KEY BACKGROUND= A FOREGROUND= B DOWNSTREAM BLK FADER ON DELAY= RATE= 30 KEY BACKGROUND= A FOREGROUND= B DOWNSTREAM BLK FADER ON DELAY= RATE= 30

SPECIAL INFORMATION:

Both Sources fade up from Black at the beginning of the edit, but the Foreground Source fades out 5:00 later because it was given a duration shorter than the duration of the entire edit.

DIAGRAM:

A-VTR IN A-VTR OUT B-VTR IN B-VTR OUT SECONDS* 0 1 2 3 4 5 6 7 8 9 10 30 Frame Fade 30 Frame Fade Foreground (B-VTR) Background (A-VTR) *R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.

907567 Page 47
=== PAGE 48 ===
KEY OUT - CASE 1
MENU AREA DISPLAY:
IN MSTR 01:00:00:00
OUT DURATION
KEY OUT B OVR A 000 A-001 02:00:00:00 02:00:10:00 00:00:10:00
B-002 03:00:00:00 03:00:10:00 00:00:10:00
C-003 AUX BLACK EVENT #025
EDL ENTRY:
025 001 B K B 02:00:00:00 02:00:10:00 01:00:00:00 01:00:10:00
025 002 B K O 000 03:00:00:00 03:00:10:00 01:00:00:00 01:00:10:00
SYSTEM MESSAGE AREA DISPLAY:
KEY OUT BACKGROUND= A FOREGROUND= B
DOWNSTREAM BLK FADER OFF RATE= 0
SPECIAL INFORMATION:
Both sources are on for the entire duration of the edit. Notice that both sources have a defined out-time.
DIAGRAM:
R-VTR IN R-VTR OUT
0 1 2 3 4 5 6 7 8 9 10
SECONDS*
Background (A-VTR)
Foreground (B-VTR)
*R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.
907567 Page 48
=== PAGE 49 ===
KEY OUT - CASE 2

MENU AREA DISPLAY:

MSTR 01:00:00:00

IN 01:00:10:00

OUT 01:00:10:00

DURATION 00:00:10:00

KEY OUT

B OVR A 030

A-001 02:00:00:00

B-002 03:00:00:00

C-003 AUX BLACK

EVENT #026

EDL ENTRY:

026 001 B K B 02:00:00:00 02:00:10:00 01:00:00:00

026 002 B K O 030 03:00:00:00 03:00:09:00 01:00:00:00

01:00:09:00

SYSTEM MESSAGE AREA DISPLAY:

KEY OUT

BACKGROUND= A FOREGROUND= B DOWNSTREAM BLK FADER OFF

RATE= 30

SPECIAL INFORMATION:

The Foreground Source has a duration less than that of the entire edit. Therefore, it will fade out at the end of the edit point.

DIAGRAM:

R-VTR IN

B-VTR OUT

* R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.

Page 49
=== PAGE 50 ===
**KEY OUT - CASE 3**

MENU AREA DISPLAY:

KEY OUT
B OVR A
030
A-001
B-002
C-003

EVENT #027
AUX
BLACK

OUT
DURATION

IN
01:00:00:00

02:00:10:00
03:00:05:00

EDL ENTRY:

027 001 B
027 002 B

02:00:00:00
02:00:10:00
01:00:00:00
01:00:10:00
01:00:00:00
01:00:05:00

SYSTEM MESSAGE AREA DISPLAY:

KEY OUT
BACKGROUND=A
FOREGROUND=B

DOWNSTREAM BLK FADER OFF

RATE=30

SPECIAL INFORMATION:

The Foreground Source has a duration that is *00 less than the total duration of the edit. Therefore, it will start to fade out at *00 into the edit. Remember, the out-going fade is not reflected in the EDL. To find out how long the Foreground Source appears, including its fade out, add its duration (*00) and the fade rate (1:00) for a total of 6:00.

**DIAGRAM:**

*R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.

**Page 50**
=== PAGE 51 ===
KEY OUT - CASE 4
MENU AREA DISPLAY:
MSTR IN OUT DURATION
KEY OUT B OVR A 030 A-001 02:00:00:00 01:00:10:00 01:00:10:00
B-002 03:00:00:00
C-003 AUX BLACK
EVENT #028
EDL ENTRY:
028 001 B K B 02:00:00:00 02:00:10:00 01:00:00:00
028 002 B K O 030 03:00:00:00 03:00:00:00 01:00:00:00
SYSTEM MESSAGE AREA DISPLAY:
KEY OUT BACKGROUND= A FOREGROUND= B
RATE= 30
DOWNSTREAM BLK FADER OFF
SPECIAL INFORMATION:
The entire duration of the edit is established by the MSTR. Notice there is no out-time established on the Foreground Source. In a Key Out edit, when there is no out-time for the Foreground Source, it will begin to fade out immediately at the start of the edit.
DIAGRAM:
|R-VTR IN| |R-VTR OUT|
|-----------------------|-----------------------|
|0| |0|
|1| |1|
|2| |2|
|3| |3|
|4| |4|
|5| |5|
|6| |6|
|7| |7|
|8| |8|
|9| |9|
|10| |10|
|-----------------------|-----------------------|
|Background (A-VTR)| |Foreground (B-VTR)|
|-----------------------|-----------------------|
|30 Frame Fade|
* R-VTR, A-VTR and B-VTR time in seconds; but each may have different timecodes.
907567
Page 51
=== PAGE 52 ===
**KEY OUT - CASE 5**

**MENU AREA DISPLAY:**

KEY OUT (F)
B OVR A 030
EVENT #029 AUX BLACK

IN 01:00:00:00
OUT 02:00:10:00
DURATION 00:00:10:00

**EDL ENTRY:**

029 001 B
029 002 B

K B (F) 02:00:00:00
K O 030 03:00:00:00

02:00:10:00
01:00:10:00
01:00:10:00

02:00:10:00
03:00:09:00
01:00:00:00
01:00:09:00

**SYSTEM MESSAGE AREA DISPLAY:**

KEY OUT BACKGROUND: A FOREGROUND: B RATE=30 DOWNSTREAM BLK FADER ON

**SPECIAL INFORMATION:**

This is a Key Out edit with FADE BLACK on. Both sources fade to black at the same time. Notice the Foreground Source has a duration (9:00) that is less than the edit duration (10:00) by the amount of the fade rate (1:00). The point at which the fade to black happens is determined by foreground duration i.e., if B-SRC were shortened to 1 second duration, the fade to black would happen after 1 second MSTR would record black for the rest of the edit duration.

**DIAGRAM:**

R-VTR IN A-VTR OUT B-VTR

0 1 2 3 4 5 6 7 8 9 10

SECONDS*

Background (A-VTR)

Foreground (B-VTR)

30 Frame Fade

*R-VTR, A-VTR and B-VTR time in seconds, but each may have different timecodes.

**Page 52**
=== PAGE 53 ===
**CMX 3600 EDL SPECIFICATION DOCUMENT**

**TITLE:** CMX EDL PRODUCED ON A 3400A

**APPENDIX E**

**907567**

**Page 53**

**NON-DROP FRAME**

FCM: 002 B
001 AA/V C
002 001 AA/V C
003 THIS IS A USER NOTE
004 001 V C
005 002 V D
006 003 AA/V C
007 005 AA/V W189 150 01:00:00:09 01:00:00:25:09 003
008 M/S A2/V C
009 AY A2/V D
010 CPI RLY001 PULSE 003 RI +00:00:00:10
011 GPI RLY016 PULSE 003 A 01:10:47:20
012 009 M/S B C
013 M/S MSTR 002 -00:10:38:15 003
014 110 SUM BANK B2 REG 001:00:12:00 01:10:13:00 01:10:50:10 01:10:51:10
015 SUM BANK 002 REG 004 MSTR I +00:00:00:15
016 SUM BANK 001 REG 006 MSTR D -00:00:00:10
017 G11 BANK 001 C 01:10:51:10 01:10:52:10
018 G12 THIS EVENT HAS TWO USER NOTES. HOWEVER,
019 THEY FORM A SINGLE MESSAGE.
020 013 003 AA C 10:00:27:00 10:00:28:00 01:10:51:10 01:10:52:10
021 014 002 AA/V C 10:00:27:09 10:00:31:09 01:10:52:10 01:10:56:10
022 015.0 M2 002 015.0 10:00:27:09 10:00:28:00
023 020.0 M2 002 020.0 002 A 10:00:28:00
024 021.0 M2 002 021.0 002 D 10:00:00:05
025 022.0 M2 002 022.0 027.0 MSTR D -00:00:00:10
026 027.0 M2 002 027.0 001 B C 01:00:36:11 01:00:36:26 01:11:00:00 01:11:00:01 01:11:00:15
027 001 B K B 01:00:36:26 01:00:41:11 01:11:00:15 01:11:00:15
028 015 001 B K 020 003 01:00:00:00 00:00:00:00 01:11:00:15 01:11:00:15
029 015 MSTR 003 08:50:18:07 005
030 003 M/S MSTR I +00:00:00:15
031 002 MSTR PULSE 003 A 01:10:11:00
032 001 AA/V C 01:00:41:11 01:00:51:11 01:11:00:15 01:11:05:15 01:11:10:15
033 001 AA/V C 01:00:51:11 01:00:57:11 01:11:10:15 01:11:15 01:11:14:15
034 002 AA/V C 10:00:18:10 10:00:33:10 01:11:29:19 01:11:44:15
035 045.0 M2 002 045.0 002 A 10:00:26:23
036 030.0 M2 002 030.0 002 A 10:00:19:25
037 006.0 M2 002 006.0 002 A 10:00:21:04
038 TRIG1 002 030.0 002 D 00:00:04:24
039 006.0 M2 002 006.0 002 A 10:00:23:11
040 002 TRI102 002 030.0 002 A 10:00:23:15
041 002 030.0 002 D 00:00:02:09
042 090.0 M2 002 090.0 002 A 10:00:22:13
043 002 030.0 002 A 10:00:25:03
044 002 PROGRAMMED AND VARIABLE DM2 TRIGGERS IN THE SAME EVENT
045 002 VARIABLE DATA 090
046 59A812A840A800000000000000000000000001070900C00F191A191E191C211523
047 03F8E6E3E2FADDE2E1E4DAE7DCF4DDE8DF7E4E9E8EAE000000FCEBE7E2
048 03F8E6E3E2FADDE2E1E4DAE7DCF4DDE8DF7E4E9E8EAE000000FCEBE7E2
049 021 002 00:00:00:00 00:00:00:10 01:11:44:15 01:11:54:15

**END OF DOCUMENT**
=== PAGE 54 ===
**APPENDIX F**
3600 EDL'S

**3600 EDL'S differ from standard lists in 7 major areas. These areas are:**

1. The use of alphanumeric reel names

2. The use of audio 3 and audio 4 note form statements

3. The use of an asterisk to indicate disabled events

4. The use of a NONE flag in field three of a standard form statement.

5. The use of a reel number/name conversion table in a compatible output format list.

6. The ability to generate two forms of the same list.

7. The field alignment of standard and note form statements.

**ALPHANUMERIC REEL NAMES**

Eight character alpha numeric reel names may be used in place of a 3 digit reel number in 3600 EDL's. To preserve compatibility, the 3600 has an optional "compatible output" mode that converts reel names to reel numbers, and places a reel name conversion chart as a note at the end of a compatible list. A -> precedes the reel name conversion header, while a -> precedes the reel name conversions.

**AUDIO 3 AND AUDIO 4 NOTE FORM STATEMENTS**

The 3600 has the ability to use audio 3 and audio 4 channels, and incorporates this information into a 3600 EDL using an AUD note form statement. In addition to this new statement, a new entry may be used in field 3 of a standard form statement. This entry is NONE, and it indicates the absence of video and audio 1 and audio 2. A event with this entry will iude an AUD note form statement to indicate the audio 3 or audio 4 channel involved in the event. The following is a description of AUD statement fields.

**907567 Page 54**
=== PAGE 55 ===
**Page 55 of the CMX 3600 EDL Specification Document**

**FIELD 1**
AUD
This field is the audio 3 or audio 4 identifier.

**FIELD 2**
3
This field indicates if an audio channel 3 is involved in an event. Valid characters are either a 3 (audio 3 enabled) or a space (audio 3 disabled)

**FIELD 3**
4
This field indicates if an audio channel 4 is involved in an event. Valid characters are either a 4 (audio 4 enabled) or a space (audio 4 disabled)

**DISABLED EVENT NOTATION FOR STANDARD FORM STATEMENTS**

An asterisk is used in 3600 EDL standard form statements to indicate a disabled event. This asterisk appears at the end of all standard form statements that describe a disabled event.

**THE NONE ENTRY IN STANDARD FORM EVENTS**

In a 3600 EDL, a new entry may be used in field 3 of a standard form statement. This entry is NONE, and it indicates the absence of video and audio 1 and audio 2. A event with this entry will include an AUD note form statement to indicate the audio 3 or audio 4 channel involved in the event.

**REEL NUMBER/NAME CONVERSION TABLE**

A reel number/name conversion table will be placed in the compatible form 3600 EDL. (see new form and compatible form EDL's) => precedes the reel name conversion header, while a -> precedes the reel name conversions.

**STANDARD AND COMPATIBLE FORM 3600 EDL's**

The 3600 is able to store and output two forms of an edit decision list. The first form incorporates the new features mentioned above, while the second form remains compatible with other CMX editing systems.

**Note:** The image appears to be a scanned page from the CMX 3600 EDL specification document, but the text is not clear or legible in some areas. The transcription provided is based on the best possible interpretation of the available text.
=== PAGE 56 ===
**TITLE: EXAMPLE OF A CMX 3600 EDL**

**FCH: NON-DROP FRAME**

**001 SHOW#6-B**

**NOTE THAT SPECIAL CHR$ (EXCEPT COMMA AND SPACE) CAN OCCUR IN REEL NAMES**

**002 PART2 AA/V C**

**NOTE HOW 3RD & 4TH AUDIO TRACKS ARE SHOWN BY A NEW TYPE OF NOTE**

**003 PART2 AA/V C**

**VIDEO AND AUDIO 1 & 2 ARE AS IN PREVIOUS EDL'S**

**004 PART2 V C**

**SHOW#6-B V**

**005 SHOW#6-B NONE C**

**006 PART2 AA/V C**

**NOTE HOW AN EVENT WITH ONLY AUDIO 3 AND/OR 4 IS SHOWN**

**007 SHOW#6-B**

**FIRST REEL IN M-S NOTE IS MASTER. THEN SLAVES FOLLOW (AS IN OLD EDL'S)**

**008 AX A2/V C**

**009 - BL A2/V D**

**010 RI RLY001 PULSE 003 RI +00:00:47:20**

**THE 3 STRINGS AX BL AND MSTR CAN NEVER BE REEL NAMES**

**THEY MEAN AUX. BLACK. AND THE RECORD-MASTER (AS IN OLD SYSTEMS)**

**009 MSTR C**

**010 MSTR C**

**011 MSTR D**

**012 MSTR 01:10:51:05**

**013 MSTR 01:10:51:10**

**014 SHOW#6-B AA/V C**

**015 SHOW#6-B AA/V C**

**016 SHOW#6-B AA/V C**

**017 SHOW#6-B AA/V C**

**018 PART2 AA/V C**

**019 PART2 AA/V C**

**NOTE THAT EVENT 17 COULD BE ELIMINATED, BUT EVENT 19 IS NEEDED**

**SINCE IT INSERTS AUDIO 3 AND 4**

**020 SHOW#6-B AA/V C**

**AUD 3**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**

**M2 SHOW#6-B**
=== PAGE 57 ===
**TITLE: COMPATIBLE VERSION OF CMX 3600 EDL**

**FEM...002**

**001**

**NOTE THAT SPECIAL CHRBS (EXCEPT COMMA AND SPACE) CAN OCCUR IN REEL NAMES**

**002...001**

**AUD 3**

**NOTE HOW 3RD & 4TH AUDIO TRACKS ARE SHOWN BY A NEW TYPE OF NOTE**

**003...001**

**AUD 4**

**VIDEO AND AUDIO 1 & 2 ARE AS IN PREVIOUS EDL'S**

**004...001**

**004...002**

**V**

**D**

**045 10:00:03:29 10:00:08:29 01:10:15:05 01:10:20:05**

**005...002**

**AUD 4**

**NOTE HOW AN EVENT WITH ONLY AUDIO 3 AND--OR 4 IS SHOWN**

**006...002**

**AA/V**

**W189 150 01:00:00:00 01:00:00:01 10:21:15 01:10:21:15**

**NOTE THAT 5 AND 6 ARE DIFFERENT REELS**

**007...002**

**A2/V**

**C**

**10:00:10:09:10 00:25:09:01 10:31:15 01:10:46:15**

**FIRST REEL IN M-S NOTE IS MASTER. THEN SLAVES FOLLOW (AS IN OLD EDL'S)**

**009...002**

**AK**

**A2/V**

**C**

**00:00:00:00 00:00:00:00 01:10:46:15 01:10:46:15**

**009...003**

**BL**

**A2/V**

**D**

**030 00:00:00 00:02:00 01:10:46:15 01:10:48:15**

**CPI**

**RLY001**

**PULSE**

**003**

**+00:00:00:10**

**CPI**

**RLY016**

**PULSE**

**003**

**01:10:47:20**

**THE 3 STRINGS AX BL AND MSTR CAN NEVER BE REEL NAMES**

**009...005**

**THEY MEAN AUX. BLACK. AND THE RECORD-MASTER (AS IN OLD SYSTEMS)**

**009...005**

**B**

**C**

**01:00:10:00 01:00:00 01:10:48:15 01:10:50:15**

**M/S**

**MSTR**

**002**

**08:49:36:24 003**

**08:49:36:15**

**M/S**

**MSTR**

**001**

**01:00:00:00 00:00:00:00 01:10:50:10 01:10:51:10**

**SHM**

**BANK 002**

**REQ 004**

**C**

**01:00:00:00 00:00:00:00 01:10:50:10 01:10:51:10**

**SHM**

**BANK 002**

**REQ 006**

**C**

**MSTR**

**D**

**-00:00:00:00 00:00:00:00 01:10:50:10 01:10:51:10**

**SHM**

**BANK 001**

**REQ 001**

**C**

**MSTR**

**D**

**-00:00:00:00 00:00:00:00 01:10:51:10 01:10:52:10**

**SHM**

**BANK 003**

**V**

**C**

**MSTR**

**D**

**-00:00:00:00 00:00:00:00 01:10:51:10 01:10:52:10**

**011...003**

**AA**

**C**

**10:00:27:00 00:00:00:00 01:10:51:10 01:10:52:10**

**013...003**

**AA/V**

**C**

**10:00:27:09 10:00:31:09 01:10:52:10 01:10:56:10**

**014...002**

**AA/V**

**C**

**10:00:27:09**

**015...002**

**AX**

**C**

**01:00:00:00 00:00:00:00 01:10:52:10 01:10:56:10**

**015...003**

**AX**

**K**

**020 00:00:00:00 00:00:00:00 01:11:00:15 01:11:00:15**

**AUD 4**

**M/S**

**BANK 003**

**REG 002**

**MSTR**

**I**

**+00:00:00:00**

**-00:09:57:23**

**SHM**

**BANK 003**

**PULSE**

**003**

**+00:00:00:00**

**-00:09:15**

**GP1**

**RLY001**

**PULSE**

**003**

**A**

**01:10:11:00**

**GP1**

**RLY012**

**PULSE**

**003**

**A**

**01:10:11:00**

**016...001**

**AA/V**

**C**

**01:00:41:11 01:00:51:11 01:11:00:15 01:11:10:15**

**017...001**

**AA/V**

**C**

**01:00:46:11 01:00:57:11 01:11:10:15 01:11:14:15**

**018...001**

**AA/V**

**C**

**01:00:51:11 01:00:57:11 01:11:10:15 01:11:14:15**

**019...001**

**AA/V**

**C**

**01:00:52:11 01:00:53:11 01:11:11:15 01:11:14:15**

**AUD 3**

**M/S**

**BANK 003**

**REG 002**

**MSTR**

**I**

**+00:00:00:00**

**-00:09:57:23**

**GP1**

**RLY001**

**PULSE**

**003**

**A**

**01:10:11:00**

**GP1**

**RLY012**

**PULSE**

**003**

**A**

**01:10:11:00**

**NOTE THAT EVENT 17 COULD BE ELIMINATED, BUT EVENT 19 IS NEEDED**

**SINCE IT INSERTS AUDIO 3 AND AA/V C**

**020...002**

**AUD 3**

**045:0**

**002**

**10:00:26:23**

**M2...002**

**002**

**030:0**

**C**

**A**

**10:00:19:25**

**M2...002**

**002**

**TR101**

**002**

**A**

**10:00:21:04**

**M2...002**

**002**

**TR192**

**002**

**A**

**10:00:23:15**

**M2...002**

**002**

**030:0**

**C**

**D**

**10:00:22:09**

**M2...002**

**002**

**030:0**

**C**

**A**

**10:00:22:15**

**PROGRAMMED AND VARIABLE CONTROL TRIGGERS IN THE SAME EVENT**

**M2...002**

**C**

**030:0**

**D**

**A**

**10:00:23:03**

**M2...002**

**C**

**045:0**

**002**

**A**

**10:00:19:25**

**M2...002**

**C**

**TR101**

**002**

**A**

**10:00:21:04**

**M2...002**

**C**

**TR192**

**002**

**A**

**10:00:23:15**

**%59A8198B4E3E4DDE1E4DDE7DCE4DDF7E4E9EBE4F4FAFE000000FCEBE7E2**

**%EBDEE6E7EBE7EBECEDEF00000000200000000**

**%21**

**BL**

**AA/V**

**C**

**00:00:00:00 00:00:00:00 01:11:44:15 01:11:54:15**

**=> CONVERTED CMX 3600 EDL**

**REEL NAME CONVERSIONS**

**PART2**

**#001**

**SHOWS-B-002**

**5**

**-003**
