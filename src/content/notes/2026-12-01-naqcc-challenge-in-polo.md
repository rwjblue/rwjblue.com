---
title: NAQCC Challenge in PoLo
date: 2026-12-01
summary: "Use your CW log for the NAQCC alphabet challenge. Track your progress and submit with Ham2K Power Logger."
visibility: public
shareImage: /images/radio/2026-12-01-naqcc-challenge-in-polo/share.png
tags:
  - radio
  - cw
  - software
  - naqcc
---

The North American QRP CW Club (NAQCC) puts out a list of words or phrases
for each alphabet challenge. You spend the month spelling them with letters
and digits from the callsigns you work. One completed phrase is enough to
send in a result.
[NAQCC monthly challenges](https://naqcc.info/challenges.html)

## From TURKEY to radio room clocks

NAQCC started its monthly challenges in October 2004 to get more low-power
CW activity on the bands. In the [first alphabet challenge](https://naqcc.info/challenges/challenges200411.html),
operators had three days that November to spell *TURKEY*. Three sent in
results, and one found all six letters on 40 meters. [Club history](https://naqcc.info/newsletter_history.html)

By the [next November](https://naqcc.info/challenges/challenges200511.html),
operators had the whole month to spell eight Thanksgiving terms. There are
more than two decades of monthly challenges in the
[results archive](https://naqcc.info/challenges_schedule.html), and the
alphabet themes wandered well past Thanksgiving. There was a
[Pony Express challenge](https://naqcc.info/challenges/challenges201608.html)
in 2016. November 2026's [Radio Room Clock challenge](https://naqcc.info/challenges/challenges202611.html)
was about the periods when ships kept their transmitters quiet so they could
hear distress calls. One of its phrases was *International Radio Conference
of 1912*.

## Which contacts count

Start with [NAQCC's challenge page for the month](https://naqcc.info/challenges.html)
to get the list of phrases. Contacts can come from any band during the UTC
calendar month. Both stations need to be on CW. Keep your transmitter at
[5 watts or less](https://naqcc.info/faqsinfo.html) for the whole contact.
The other station can use any power. Leave out
[contest and sprint contacts](https://naqcc.info/challenges_rules.html) if
either station was working the event. [Challenge index](https://naqcc.info/challenges.html) · [General rules](https://naqcc.info/challenges_rules.html) · [QRP definition](https://naqcc.info/faqsinfo.html)

Count each station's callsign once per month, even if you work it again on
a different band. You can use each occurrence of a character twice, so the
two W's in `K3WWP` give you four W's to use across the phrases. Collect the
characters in any order and skip the spaces between words. [Alphabet challenge rules](https://naqcc.info/challenges_rules.html)

## Keeping track in Power Logger

NAQCC has a [printable worksheet](https://naqcc.info/challenge_tracker.pdf)
and [spreadsheets for Numbers and Excel](https://naqcc.info/challenge_tutorial.html).
[Paul Huff, N8XMS](https://www.qrz.com/db/N8XMS), built the original Numbers
spreadsheet to tally the letters and format the report.
[Robby Robson, WB5RVZ](https://www.qrz.com/db/WB5RVZ), went a step further
with a [web app that assigns callsigns to the phrases](https://naqcc.info/newsletter/newsletter_219.pdf#page=3).
[Paul's spreadsheet write-up](https://naqcc.info/newsletter/newsletter_217.pdf#page=9) · [NAQCC alphabet tutorial](https://naqcc.info/challenge_tutorial.html)

I do a lot of my portable logging in [Ham2K Power Logger](https://ham2k.com/downloads/),
so plenty of the callsigns I'd use for the challenge were already in my
log. The new extension system gave me a way to contribute a tool of my own.
I built the **NAQCC Monthly Challenges** extension to pull those contacts
together. A 5-watt CW contact from home and one from a park can help spell
the same phrase, even if I logged them in separate operations. The extension
is open source under the [Mozilla Public License 2.0](https://github.com/rwjblue/ham2k-n1rwj-extensions/blob/main/LICENSE).
[Source code on GitHub](https://github.com/rwjblue/ham2k-n1rwj-extensions)

[![The November challenge pane shows two of four phrases complete across 34 qualifying stations in two operations.](/images/radio/2026-12-01-naqcc-challenge-in-polo/naqcc-board.webp)](/images/radio/2026-12-01-naqcc-challenge-in-polo/naqcc-board.webp)

*The November test log has contacts from 34 qualifying stations across two operations.*

The challenge pane shows what I've finished and which characters I still
need. With an operation open, the **Spots** tab can show what another
station could add. In the example below, a contact with `K9ZTT` could
supply the missing `9` in `1912` and three T's I still need elsewhere. [Extension guide](https://github.com/rwjblue/ham2k-n1rwj-extensions/tree/main/extensions/activities/n1rwj-naqcc-challenges)

[![The Spots tab shows K9ZTT with the NAQCC note 9×1, T×3.](/images/radio/2026-12-01-naqcc-challenge-in-polo/naqcc-spots.webp)](/images/radio/2026-12-01-naqcc-challenge-in-polo/naqcc-spots.webp)

*In this test spot list, the note next to `K9ZTT` shows which characters a contact could add.*

### Set up the challenge pane

1. Open **Settings → Extensions & Features**, search for **NAQCC**, and
   choose **Install** beside **NAQCC Monthly Challenges**. Confirm with
   **Install** in the preview. The extension downloads new challenge
   editions automatically. [Ham2K extension catalog](https://catalog.ham2k.net/extensions/n1rwj-naqcc-challenges?channel=stable)

   <picture>
     <source media="(prefers-reduced-motion: reduce)" srcset="/images/radio/2026-12-01-naqcc-challenge-in-polo/naqcc-install.webp" type="image/webp">
     <img src="/images/radio/2026-12-01-naqcc-challenge-in-polo/naqcc-install.gif" alt="Installing NAQCC Monthly Challenges from Extensions &amp; Features" width="1040" height="760" loading="lazy">
   </picture>

2. On **Home**, click the **Edit Layout** grid icon in the upper-right
   corner. Click **+** to open **Add a Panel** and search for **NAQCC**.
   Click **+** beside **NAQCC Monthly Challenges**, then click **Save**.

   <picture>
     <source media="(prefers-reduced-motion: reduce)" srcset="/images/radio/2026-12-01-naqcc-challenge-in-polo/naqcc-add-panel.webp" type="image/webp">
     <img src="/images/radio/2026-12-01-naqcc-challenge-in-polo/naqcc-add-panel.gif" alt="Finding Edit Layout on Home and adding the NAQCC challenge pane" width="1040" height="760" loading="lazy">
   </picture>

3. Keep logging as usual and record the power you used in the QSO's
   **Power** field. Power Logger needs that field set to 5 W or less for
   the contact to count.

## Send your results

When you're done operating for the month's challenge, use the button above
the phrase list to prepare a results email. The preview shows all the
phrases you finished in [NAQCC's reporting format](https://naqcc.info/challenges_rules.html).
Choose **Open email draft**, check the prefilled result, and send it from
your mail app. [NAQCC's guide to when to report](https://naqcc.info/newsletter/newsletter_219.pdf#page=6)

NAQCC needs your report by the **end of the 10th of the following month**.
Members can earn a participation point for submitting a finished phrase
and a certificate for finishing all the phrases. NAQCC lists results from
nonmembers too. [Example monthly submission instructions](https://naqcc.info/challenges/challenges202611.html)
