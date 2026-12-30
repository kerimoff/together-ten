# Together Ten

A finger-counting game for two children in two different homes. One child holds up some
fingers, the other holds up what is missing to reach the target number. Then they swap.

How to play:

1. Both families open the page.
2. One taps 🏠 and tells the other the 4-digit code. The other taps 🔑 and types it.
3. The first phone shows 🔔 and three animals. If the other phone shows the same animals, tap ✓.
4. The friend is in the upper row, you are in the lower row. The glowing row plays: hold the
   number still until the ring fills.

Targets grow from 5 to 7 to 10 as stars are earned. Stars are saved on the phone that shows the code.

Icons in the upper row: ⏳ waiting, ❓ nobody has this code, 🚫 refused or two players are already
in, 📶✖️ the two networks cannot reach each other (try mobile data or another Wi-Fi). The small
grey line shows the connection state, for finding faults.

Privacy: no accounts and no recording. Video and sound are encrypted between the two phones, and
start only after the first phone taps ✓, because a 4-digit code can be guessed. ✕ ends the game
and its code.

When a direct connection is blocked, the encrypted video goes through Cloudflare's relay.
`relay/worker.js` is the Cloudflare Worker that hands out short-lived relay access. Its key is stored
only in Cloudflare.

Single `index.html`. Hand tracking by [MediaPipe](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker),
which runs on the device. The phones find each other through the free [PeerJS](https://peerjs.com) server.
