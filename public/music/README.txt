Optional: place a PROPERLY LICENSED instrumental recording here (no vocals),
for example a licensed "Din Shagna Da" instrumental, named:

  wedding-instrumental.mp3

Then open src/config/wedding.ts and set:

  music: { src: '/music/wedding-instrumental.mp3', ... }

If music.src is left empty, the site plays its own original ambient score
(piano, flute and strings generated live in the browser), which needs no license.
Music never starts until the guest taps "Open Invitation" or the music button.
