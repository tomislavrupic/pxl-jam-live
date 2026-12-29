window.jamFeatures = [
  {
    title: 'Dual Decks',
    screen: {file: 'beta5/decks', alt: 'Two banks of clips, a shared crossfader and separate dub echo and reverb sends.', frame: [0, 60, 1500, 670, 1500]},
    intro: 'Play two sets at one tempo, with eight channels and eight scenes on each side.',
    items: [
      {name: 'Load either side', body: 'Bring in a factory song, a Studio session or an imported project. A new deck waits for your cue.'},
      {name: 'Launch on the bar', body: 'Select A or B and press 1–8 to queue a scene. Click a single clip to bring one part in or out.'},
      {name: 'Play an instrument', body: 'Click a machine name above its fader. Keys, drum pads and sound controls open on that side while the other mixer stays live.'},
      {name: 'Crossfader and cuts', body: 'Cut the bass on B before fading across. Hold a cut for a temporary change and release to snap back.'},
      {name: 'Console artwork', body: 'Switch from Faders to Console. Watch both decks’ waveforms before the crossfader, even when only one side is audible. Click the waveform display to hide or restore the animated artwork.'},
      {name: 'Dub one hit', body: 'Leave the deck sends off. Hold DUB on the drum channel for one hit, then let go and hear the repeats trail off. Use REV to add space to just the synth.'},
      {name: 'Save a set', body: 'A .pxlset file keeps both decks, the mix, instrument settings, applied clip edits and imported audio together.'}
    ]
  },
  {
    title: 'Racks',
    screen: {file: 'beta5/racks', alt: '32 TRIO and its signal path in the bass rack.', frame: [0, 60, 1500, 852, 1500]},
    intro: 'Each of the sixteen channels has its own rack.',
    items: [
      {name: 'Select a channel', body: 'Choose a channel along the bottom. The signal path on the left shows what plays it and where its sound goes.'},
      {name: 'Shape the sound', body: 'Select an instrument to open its controls. Add a pedal after it or select the mixer to set the level.'}
    ]
  },
  {
    title: 'Timeline',
    screen: {file: 'beta5/timeline', alt: 'The two decks and their combined stereo waveform.', frame: [0, 55, 1500, 190, 1500]},
    intro: 'Keep playing while Timeline records your take.',
    items: [
      {name: 'Follow the mix', body: 'Orange shows Deck A and teal shows Deck B. The white waveform shows the mix after the crossfader.'},
      {name: 'Export WAV', body: 'Finish the take and export the stereo mix.'}
    ]
  },
  {
    title: 'Push 2',
    screen: {file: 'features/push-seq', alt: 'Push 2 display with step 3 selected in PXL Seq. Cutoff and resonance have purple locks.', frame: [0, 0, 960, 160, 960]},
    intro: 'Hold a step and turn a knob. Give one bass note a darker sound while the rest of the loop stays bright.',
    items: [
      {name: 'Connect the display', body: 'Close Ableton Live. Press Command+U on Mac or Ctrl+U on Windows, scan for MIDI ports and connect the Push 2 Live Port. The Windows mapping still needs a test with a physical controller.'},
      {name: 'Play in key', body: 'In Dual Decks, select a track below the display and press Note. Start at the bottom left for the tonic. Move right through the scale or up a fourth. Drum tracks play kit hits.'},
      {name: 'Record a clip', body: 'Press Record and tap a slot. The pads switch back to Note so you can play. Turn the knobs to record changes on sixteenth notes. Press Record again to keep the loop playing.'},
      {name: 'Edit a pattern', body: 'Press Browse and pick a MIDI slot. Use the top two rows for steps, row 3 for bars and rows 4–5 for notes or drums. Rows 6–7 adjust the generator. Apply keeps your edits.'},
      {name: 'Lock a sound', body: 'Hold a step and turn an encoder. Purple marks the locked values. To clear one, hold the step and Shift, then press the matching button below the display.'},
      {name: 'Mix both decks', body: 'Clip restores both launch grids. Mix shows channel levels on Push. Master puts deck A on knobs 1–4 and B on 5–8. The touch strip holds your crossfade when you lift your finger.'}
    ]
  },
  {
    title: 'Camelot keys',
    screen: {file: 'beta5/keys', alt: 'The Camelot wheel with minor and major keys above Deck A.', frame: [0, 64, 747, 464, 1500]},
    intro: 'Give each deck its own key or move both around the wheel together.',
    items: [
      {name: 'Minor and major', body: 'The inner ring runs from 1A to 12A in minor. The outer ring pairs each key with its relative major, from 1B to 12B.'},
      {name: 'Link A → B', body: 'Set A to 7A and B to 8B. Link them and move A to 9A. B follows to 10B. Move B directly to set a new spacing.'},
      {name: 'Preview the move', body: 'Hover over a key on A to see where B will land. Switch rings on A and the linked deck switches rings too.'},
      {name: 'Now or next bar', body: 'Change keys immediately or cue both decks for the same downbeat. One undo restores both keys.'},
      {name: 'Keep the drums steady', body: 'Melodic parts follow the new key. Drum hits, audio loops and Fixed MIDI keep their pitch. The original notes stay in the clip.'}
    ]
  },
  {
    title: 'Live clip editing',
    screen: {file: 'features/editor', alt: 'A bass clip open in the MIDI piano roll on Deck A.', frame: [0, 67, 746, 460, 1500]},
    intro: 'Edit a part where its clips sit, with scene launches still in reach.',
    items: [
      {name: 'Start with silence', body: 'Click + in an empty slot to create a blank one-bar MIDI clip. Draw the first note in the piano roll.'},
      {name: 'One channel, two views', body: 'Click a channel name to open its clip above and its instrument below. Launch another scene from the header without losing your place.'},
      {name: 'Piano roll', body: 'Draw or erase notes on a sixteenth-note grid. Switch between one, two, four and eight bars and page through the clip.'},
      {name: 'Park a draft', body: 'Press Clips to return to the grid. Each deck can hold one unfinished draft. Resume it from Draft and press Apply before saving.'}
    ]
  },
  {
    title: 'Sampler',
    screen: {file: 'features/sampler', alt: 'A waveform in Slice mode above the 16 pads and step controls.', frame: [0, 61, 717, 454, 1440]},
    intro: 'Drop a recording onto a clip slot, trim it on the waveform and play it four ways.',
    items: [
      {name: 'Loop', body: 'Fit the recording to a bar count. Speed and pitch move together as you change tempo.'},
      {name: 'Beats', body: 'Keep the original pitch and trigger each beat in time with the deck.'},
      {name: 'Slice', body: 'Split the recording across 16 pads. Tap the slices in a new order to build a rhythm.'},
      {name: 'One-shot', body: 'Play the whole sample at a different pitch on each pad.'},
      {name: 'Write', body: 'Record Slice or One-shot pads into a repeating bar. Tune, reverse or repeat individual steps as you play.'}
    ]
  },
  {
    title: 'Dynamics',
    screen: {file: 'features/dynamics', alt: 'Master compressor, tube drive, limiter and sidechain with source and target controls.', frame: [0, 580, 1440, 300, 1440]},
    intro: 'Shape the mix across both decks while the clips and crossfader stay in reach.',
    items: [
      {name: 'Compressor', body: 'Try Glue for gentle compression or Punch to let the attack through. Watch the meter as you set the threshold.'},
      {name: 'Tube', body: 'Blend in MEGATUBELAS Classic between the compressor and limiter. Turn up Drive, then use Mix to bring the clean signal back.'},
      {name: 'Limiter', body: 'Set the output ceiling and release time. Check the gain reduction as you fade between decks.'},
      {name: 'Sidechain', body: 'Choose a kick as the source and a bass as the target. Set how far the bass dips on each hit and how quickly it comes back.'}
    ]
  },
  {
    title: 'Sequencers',
    screen: {file: 'deck-drafts-pitched', alt: 'A 16-step bass draft in PXL Seq with notes and rests.', frame: [0, 66, 748, 456, 1500]},
    intro: 'Try a new pattern on one channel or change the harmony across several parts.',
    items: [
      {name: 'Step automation', body: 'Switch from Faders to Console, click Steps and pick a MIDI clip. Turn a knob to change just one sixteenth. Double-click to clear the change.'},
      {name: 'PXL Seq', body: 'Choose Arp, Bass or Urn. Set the chord, order and density, then edit individual steps in the draft.'},
      {name: 'KITKAT Rhythm', body: 'Lock a hit or a rest. Turn up Chaos to vary the remaining steps every bar, every other bar or every fourth bar.'},
      {name: 'Roll the dice', body: 'Pick a fresh seed for the current PXL Seq or KITKAT part. Each roll keeps drum locks and replaces the draft. Press Apply to update the clip.'},
      {name: 'NDLR', body: 'Shift up to eight pitched clips in a scene by scale degree or semitone. Lock the channels you want to leave alone.'}
    ]
  },
  {
    title: 'Studio',
    screen: {file: 'studio', alt: 'The Studio workspace with thirteen tracks and an instrument inspector.', frame: [0, 0, 1500, 912, 1500]},
    intro: 'Turn a live pass into an arrangement on the 13-lane Studio timeline.',
    items: [
      {name: 'Write a take', body: 'Launch scenes and clips in Studio while Write captures the changes on the timeline. Edit any bar independently afterward.'},
      {name: 'Scale lock', body: 'Choose a root and one of 11 scales. Follow Key plays the nearest scale tone. Fixed MIDI preserves the pitches you entered.'},
      {name: 'Duet', body: 'Play a call on one lane and hear a reply on another. Lock the steps you like and keep both parts as editable clips.'},
      {name: 'Quick Rebuild', body: 'Set the tempo and first downbeat of a recording. Review four approximate stems and six editable parts before applying them to the timeline.'},
      {name: 'MIDI and WAV', body: 'Export the timeline as MIDI or bounce a WAV with the built-in instruments. Save the editable arrangement and mix as a .pxljam project.'}
    ]
  },
  {
    title: 'Sound and visuals',
    screen: {file: 'features/visuals', alt: 'KITKAT visual controls and the desert scene in the PXL VJ monitor.', frame: [0, 513, 1440, 337, 1440]},
    intro: 'Start with a built-in voice and shape how it sounds and looks in Studio.',
    items: [
      {name: 'Synth presets', body: 'Open a MIDI instrument and try the 26 Polyeight and 13 Neutron sounds. Use Test note to audition one, then shape it in Sound and FX.'},
      {name: 'Modulation', body: 'Drag an LFO or envelope onto a knob. Patch both to the same control and set the depth and direction of each.'},
      {name: 'Dual Filter', body: 'Drag two points to adjust cutoff and resonance. Run the filters in series or parallel and blend in the dry signal.'},
      {name: 'FX patch bay', body: 'Reorder Chorus, Dub and Room with patch cables. Put Room before Dub to send the reverb through the delay.'},
      {name: 'KITKAT visuals', body: 'Let drums drive motion and a synth control colour. Draw 16 steps of visual automation across one to eight bars.'}
    ]
  },
  {
    title: 'Audio and sync on Mac',
    screen: {file: 'features/routing', alt: 'Studio MIDI routing with buttons for Audio & Sync, Tuner and MIDI latency.', frame: [285, 210, 870, 441, 1440]},
    intro: 'Use Audio & Sync in the Mac app to set up your interface and external synths.',
    items: [
      {name: 'Headphone cue', body: 'Shift-click a headphone button and choose a spare stereo output pair. Cue B while the crossfader stays on A, then fade across when you’re ready.'},
      {name: 'Device buffer', body: 'Check the sample rate and frames per buffer. Stop playback before changing the buffer. The setting affects every app using that device.'},
      {name: 'Tuner', body: 'Choose a synth return and hold a steady note. Set the A4 reference and tune the instrument until the display reads zero cents.'},
      {name: 'Latency measurement', body: 'Send seven short test notes and measure the audio return. Check the timing spread before applying an advance to scheduled Studio notes.'},
      {name: 'MIDI clock', body: 'Send clock from either workspace to multiple outputs. Set a separate timing offset and optional Start and Stop messages for each port.'}
    ]
  },
  {
    title: 'Studio on Mac',
    screen: {file: 'features/modulation', alt: 'The modulation output panel with the LFO and its assignments.', frame: [0, 521, 1100, 329, 1440]},
    intro: 'The Mac edition uses Core Audio and Metal. It adds Audio Units, native recording and connections to companion apps.',
    items: [
      {name: 'Audio Units', body: 'Load a MIDI effect, an instrument and up to three stereo inserts per lane. Edit each plug-in in its own window.'},
      {name: 'Modulation outputs', body: 'Route a lane’s LFO and envelope to plug-in parameters or external MIDI CC. Arm the outputs separately.'},
      {name: 'Master recording', body: 'Record the output after the limiter, including hosted Audio Units, as a stereo 32-bit float WAV at the device sample rate.'},
      {name: 'OSC output', body: 'Choose Send OSC to PXL VJ in the Studio menu to send tempo, beat, scenes and mix changes to a compatible OSC receiver on this Mac.'},
      {name: 'PXL VJ return', body: 'Monitor a running PXL VJ window inside Studio at up to 12 frames per second. The return carries video only.'}
    ]
  }
]
window.jamFeatures.push({
  title: 'Astra',
  screen: {file: 'features/astra', alt: 'Astra Follow A with drums and bass selected on Deck B and three levels of activity.', frame: [287, 36, 706, 684, 1280]},
  intro: 'Play Deck A and let selected instruments on B answer you each bar. Follow A runs locally without an account.',
  items: [
    {name: 'Follow A', body: 'Choose instruments on B and review their quiet, medium and busy clips. As you play more notes on A, B can bring in busier parts.'},
    {name: 'Harmony', body: 'Let pitched clips follow A’s key and the notes you play. Play a lane on B yourself to take it back.'},
    {name: 'Optional planning', body: 'On Mac, sign in to the Codex CLI with your own ChatGPT account. With Codex access, you can ask Astra for a clip map or scene order.'},
    {name: 'Scene planner', body: 'On Mac, protect A and ask for four different scenes on B, four bars each, from sparse to full. Check the order before you start.'},
    {name: 'What gets shared', body: 'On Mac, online requests send your directions, limits and clip or scene numbers with counts. Your audio and MIDI stay on your Mac.'}
  ]
})
window.jamFeatures.push({
  title: 'PXL Music preview',
  screen: {file: 'features/pixel-music', alt: 'Pixel Music preview with a melody guide, project selection and MIDI and ABC export controls.', frame: [370, 18, 720, 854, 1460]},
  intro: 'Bring a recording into JAM, change the notes and play it with your own sounds.',
  items: [
    {name: 'Try it in JAM', body: 'Save a copy of your set. Open Studio → Pixel Music Preview and choose Recreate in JAM. Set the destination and tempo first. Choosing a local audio file starts the import and replaces the destination in memory.'},
    {name: 'Edit the parts', body: 'JAM estimates notes and rhythms on a sixteenth-note grid. Check the downbeat and bass line. Tweak the clips, save MIDI or export four rough stems as WAVs.'},
    {name: 'Split the decks', body: 'Stop playback and choose Both decks before importing. Launch matching scenes to play keys on A and rhythm and bass on B.'},
    {name: 'Save a guide', body: 'Pick a melody from a deck, the live mix or Studio. Save MIDI keeps the active MIDI parts on separate tracks. Save ABC writes a score with your melody and optional harmony.'},
    {name: 'Connect PXL Music', body: 'Direct exchange is Mac-only. Run a compatible version of the separate PXL Music app on this Mac and allow local access. Click Connect in JAM and review the helper before approving. With generation enabled, send a guide to a project, then bring the finished WAV back into JAM.'}
  ]
})
