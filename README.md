# Together Ten

A finger-counting game for two children in two different homes. One child holds up some
fingers, the other holds up what is missing to reach the target number. Then they swap.

How to play:

1. Open the page, tap ▶️ and allow the camera and microphone.
2. Tap 🔗 and send the link to the other family. Both keep the page open.
3. The other family opens the link and taps ▶️. The friend is in the upper row, you are in the lower row.
4. The glowing row plays. Hold the number still until the ring fills.

Targets grow from 5 to 7 to 10 as stars are earned. Stars are saved on the phone that sent the invite.

Icons in the upper row: ⏳ waiting for the friend, 👫🚫 two players are already in,
📶✖️ the two networks cannot reach each other (try mobile data or another Wi-Fi).

Privacy: no accounts and no recording. Video and sound are encrypted between the two phones.
The invite link holds a random room name, and only two devices can be in a room. ✕ hangs up
and ends the room.

Single `index.html`. Hand tracking by [MediaPipe](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker),
which runs on the device. The phones find each other through the free [PeerJS](https://peerjs.com) server.
