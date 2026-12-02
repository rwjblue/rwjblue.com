---
title: Power Logger for W1AW/1 WAS250
date: 2026-12-02
summary: Connect an Elecraft K4 and load my CW setup for a Rhode Island WAS250 shift as W1AW/1.
shareImage: /images/radio/2026-12-02-power-logger-w1aw-1/share.png?v=2
tags:
  - ham-radio
  - america250
  - w1aw
  - cw
  - elecraft
  - halo
---

I put this together to help [K1NW](https://www.qrz.com/db/K1NW) get Ham2K Power
Logger set up for a W1AW/1 CW shift during Rhode Island's WAS250 activation.
I figured I'd share the same setup I use with my K4D, including the CW messages
I send from the keyboard and the layout I use while logging.

![Power Logger during a W1AW/1 CW shift. Band Scope spans the top, the QSO log and CW buttons sit below on the left, and My Signal shows recent Reverse Beacon Network reports in a map and receiver list on the right.](/images/radio/2026-12-02-power-logger-w1aw-1/operation-layout.webp?v=2)

## 1. Install Power Logger

1. Get **Ham2K Power Logger – Next Edition** for your computer at
   [ham2k.com/downloads](https://ham2k.com/downloads/). These steps use
   version **26.11.0, build 197**.

   - **Mac** — Open the `.dmg` and drag the app to Applications.
   - **Windows** — Run the installer.
   - **Linux** — Download the AppImage for your architecture, make it
     executable, and open it.
2. On first launch, continue through the welcome screens and enter your
   **personal callsign**. Choose any favorite activities you want and finish
   onboarding. Cloud Sync is optional for this setup.

[Build 197 release](https://github.com/ham2k/halo/commit/f274cb7adaa21fdaf57c65ba4a86bd9da05c7536)

## 2. Connect the K4 over Secure Network

### On the K4

If you already use the K4's secure server, get its address from **MENU → IP
Address** and skip ahead to Power Logger. Have the radio's server password
handy.

For a first-time setup, start on the K4.

1. Plug the K4 into your local network with an Ethernet cable. Join that same
   network on your computer over Wi-Fi or Ethernet.
2. Open the **globe icon → Server Settings** on the K4.
3. Set the server password and set **Max Clients** to at least `1`. Leave a
   slot open for Power Logger if another client is already connected.
4. Get the radio's address from **MENU → IP Address**.

This setup stays on your local network and needs no port forwarding.
[Elecraft K4 operating manual](https://ftp.elecraft.com/K4/Manuals%20Downloads/K4%20Built-In%20Operating%20Manual%20rev%20D14/K4BuiltInOperatingManualrevD14.html)

### In Power Logger

1. Open **Settings → Station Configuration**.

   [![Station Configuration in Power Logger. The Add button is to the right of Equipment Inventory.](/images/radio/2026-12-02-power-logger-w1aw-1/station-configuration.webp)](/images/radio/2026-12-02-power-logger-w1aw-1/station-configuration.webp)

2. Click **Add** beside **Equipment Inventory**. Search for `K4` and select
   **Elecraft K4**.
3. Fill in the connection form.

   - **Connection** — **Secure Network/WiFi**
   - **Address** — Your K4's local IP. Mine is `192.168.7.25`.
   - **Port** — `9204`
   - **Radio password** — The server password you set on the K4.

   [![The Elecraft K4 form with Secure Network/WiFi selected, address 192.168.7.25, port 9204, and the password field masked.](/images/radio/2026-12-02-power-logger-w1aw-1/elecraft-k4-secure-network.webp)](/images/radio/2026-12-02-power-logger-w1aw-1/elecraft-k4-secure-network.webp)

4. Click **Save**. If the K4 is disconnected, click its plug icon.
5. Under **Current Configuration**, select **Elecraft K4** to log from its
   main receiver.
6. Under **CW Keying**, select **CAT Keyer in [your K4's name]**. Expand
   **More details** if needed.
7. Turn VFO A and switch the radio to **CW**. Check that Power Logger follows
   the frequency and mode changes.

Power Logger adds the K4 once and offers Main and Sub in its receiver pickers.
Turn on **SUB** at the K4 when you want to use the second receiver in Band
Scope. If the connection fails, compare the address with **MENU → IP Address**,
check the case of the password, and make sure there is a client slot free.
[Power Logger's secure K4 connection](https://raw.githubusercontent.com/ham2k/halo/f274cb7adaa21fdaf57c65ba4a86bd9da05c7536/docs/design/k4-remote.md)

## 3. Create the W1AW/1 operation

1. On **Operations**, click **+ New operation**. Leave the activity list empty
   for a general operation.
2. Open **Tools → Operation Details** and fill in the operation information.

   - **Title** — `WAS250 RI`
   - **Station callsign** — `W1AW/1`
   - **Operator's callsign** — Your personal callsign.

   Check that the operation header shows both calls.
3. Open the activity sheet from the operation title and click its grid or
   location button. Set the grid for the station you're actually using. Under
   **More Details**, set **State or Province** to `RI` and fill in the county.
   Click **Save**.
4. In **Settings → Logging**, turn on **Show State field** if you want to
   enter the caller's state as you work them.

For Rhode Island, the December 2026 window runs from December 2 at 0000 UTC
through December 8 at 2359 UTC. Operate during your assigned time. The event
allows one W1AW/1 station on CW at a time statewide, across all bands.
[ARRL activation schedule](https://www.arrl.org/arrlletterissue?issue=2026-11-25) · [W1AW/portable operator guidelines](https://w1sye.org/wp-content/uploads/2025/11/2026-WAS-250-W1AW-Portable-Operator-Guidelines-002.pdf)

## 4. Load the CW messages

1. <a href="/downloads/radio/2026-12-02-power-logger-w1aw-1/W1AW-1-WAS250-CW.h2kset" download>Download my W1AW/1 WAS250 CW message set</a>.
2. In the operation, click the **WPM** chip to show the CW message buttons.
   Typing `KEYER` in **Their call** and pressing Enter does the same thing.
3. Click the sliders beside the message buttons to open **CW Keyer Messages**.
4. Open **Message Set** and choose **Manage CW Sets…**.

   [![The Message Set menu in CW Keyer Messages, with Manage CW Sets at the bottom.](/images/radio/2026-12-02-power-logger-w1aw-1/cw-message-set-menu.webp)](/images/radio/2026-12-02-power-logger-w1aw-1/cw-message-set-menu.webp)

5. Click **Import…** and select the downloaded `.h2kset` file.

   [![The CW Message Sets manager with the Import button in its top-right corner.](/images/radio/2026-12-02-power-logger-w1aw-1/cw-message-set-import.webp)](/images/radio/2026-12-02-power-logger-w1aw-1/cw-message-set-import.webp)

6. Click **Done** to return to **CW Keyer Messages**. Open **Message Set**
   again and select **W1AW/1 WAS250 CW**. Click **Done** to close the editor.

   [![CW Keyer Messages with W1AW/1 WAS250 CW active. Repeat M1 is off and its cooldown is set to five seconds.](/images/radio/2026-12-02-power-logger-w1aw-1/cw-was250-message-set.webp)](/images/radio/2026-12-02-power-logger-w1aw-1/cw-was250-message-set.webp)

For an off-air check, hold **TEST** on the K4 and confirm **TX TEST** on the
radio. With the operation open in CW, press **F1** or click **CQ WAS250** and
listen for the K4 sidetone. **Esc** stops a message. Exit **TX TEST** before
the shift.

## 5. Call CQ and log a contact

1. Check that the frequency is clear, then press **F1** or click **CQ WAS250**.
2. When someone answers, type their callsign in **Their call**.
3. Press **F6** or click **Answer** to send their callsign and your report with
   `RI`.
4. Enter their report and state as copied.
5. Press **F3** or click **TU / next** to thank them. Press **Enter** to log
   the contact.
6. Press **F1** when you're ready to call again.

On a fresh install, **F1 sends one CQ**. To keep calling, turn on **Repeat
M1** in **CW Keyer Messages**. The default pause is five seconds after each
CQ ends. Start typing a caller or press **Esc** to stop the repeat.
[Power Logger repeat behavior](https://github.com/ham2k/halo/blob/f274cb7adaa21fdaf57c65ba4a86bd9da05c7536/docs/design/cat.md#cw-keying)

If your Mac uses the top row for system controls, hold **Fn** with the F-key
or click the message button in Power Logger.

| Key | Message |
| --- | --- |
| F1 | `CQ WAS250 DE W1AW/1 K` |
| F2 | The signal report and `RI`, typically `5NN RI` |
| F3 | `TU W1AW/1 WAS250` |
| F4 | `W1AW/1` |
| F5 | The call in **Their call** |
| F6 | The caller's callsign and your report with `RI` |
| F7 | `QRS PSE` |
| F8 | `AGN?` |

## 6. Set up the Band Scope and My Signal view

1. In **Settings → Extensions & Features**, install **N1RWJ RBN**. Its
   **My Signal** panel shows which Reverse Beacon Network receivers have
   heard the station's CW. [N1RWJ RBN catalog listing](https://catalog.ham2k.net/extensions/n1rwj-rbn?channel=stable)
2. Open the operation in a wide desktop window. Click the grid icon in the
   upper-right corner to **Edit Layout**. In a narrow window, look under
   **Tools**. If the control is hidden, turn on **Enable Layout Customization**
   in Settings.
3. Click **+** in the layout toolbar to open **Add a Panel**. Search for
   **Band Scope**, then click **+** beside it.

   [![The Add a Panel menu with Band Scope and its plus button.](/images/radio/2026-12-02-power-logger-w1aw-1/add-band-scope.webp)](/images/radio/2026-12-02-power-logger-w1aw-1/add-band-scope.webp)

4. Grab the **Band Scope** tab and drag it to the thin strip just below the
   operation toolbar. Aim to either side of the red trash icon. Release when
   the strip lights up across both columns. A highlight over one pane splits
   only that pane. Drag the horizontal divider to give Band Scope about a
   third of the window height.

   [![Dragging Band Scope to the highlighted strip above both the QSO and Spots panes.](/images/radio/2026-12-02-power-logger-w1aw-1/band-scope-drop-target.webp)](/images/radio/2026-12-02-power-logger-w1aw-1/band-scope-drop-target.webp)

5. Click **+** in the layout toolbar again and add **My Signal**. Keep its
   tab beside **Map** in the lower-right pane. If it lands elsewhere, drag it
   onto that pane's tab strip. Click **Save** in the upper-right corner.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="/images/radio/2026-12-02-power-logger-w1aw-1/saved-band-scope-layout.webp" type="image/webp">
  <img src="/images/radio/2026-12-02-power-logger-w1aw-1/layout-walkthrough.gif" alt="Power Logger layout walkthrough. Open Edit Layout, add Band Scope, drag it above both columns, resize it, add My Signal next to Map, and click Save." width="960" height="556" loading="lazy">
</picture>

The demo uses a placeholder radio. With the K4 connected, Band Scope fills
in with the radio's spectrum and waterfall.

Choose **Main** in Band Scope to follow the K4's main receiver. Change bands
on the K4 and Band Scope follows the radio.

Open **My Signal** in the lower-right pane. In its slider settings, leave
**Watch callsign** and **Map origin grid** blank to follow the operation's
callsign and location. Select **Both** to show the map and receiver list
together, as in the screenshot. I use a **15 min** window. Set **Band** to
**All bands** or pick the band you're working. Reports show up after a skimmer
hears your CQ and the panel receives its report.
[My Signal setup and options](https://github.com/rwjblue/ham2k-n1rwj-extensions/tree/main/extensions/tools/n1rwj-rbn#install-and-open-the-panel)

## 7. Export the shift log

At the end of the shift, select **Exports → Full ADIF Export** and save the
`.adi` file. Check that the export has `W1AW/1` as `STATION_CALLSIGN`, your own
call as `OPERATOR`, and the correct station state, grid, and county. Keep a
copy and follow the coordinator's instructions for the W1AW/portable upload.
Use one station location per file so the coordinator can supply the right
county, grid, and CQ and ITU zones. ARRL handles the LoTW upload for the
activation. [ARRL America250 W1AW/portable log utility](https://contests.arrl.org/am250waslogutility.php?p=am250was)
