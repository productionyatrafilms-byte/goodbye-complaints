# home.html — Build Instructions

## Navigation
← from: (entry point)
→ to: about.html (via bus window clicks or Enter button)

## Frame 1 Guidelines (Frame 7 — node-id=26:375 — 1920×1080)
  1- Read frame from Figma MCP, node-id=26:375
     Image references: @assets/images/

  1.1- Root background
    1.1.1- Full 1920×1080 canvas, background color #ff5784
    1.1.2- Background image: assets/images/background.png (object-cover, absolute, full size)

  1.2- Landscape mask layer ("landding page 1")
    1.2.1- SVG mask layer: assets/images/landding-page-1.svg
    1.2.2- Positioned centered-x, top=14.26% (154/1080), width=90.5vw, height=auto

  1.3- Title area ("title" group)
    1.3.1- Yellow banner strip behind title: assets/images/title-banner.svg
           Position: left=20.05vw, top=5.97%, width=59.9vw, height=9.07%
    1.3.2- Full title text "Say Goodbye to Complaints"
           Font: Lemon Regular (from /fonts/)
           Size: clamp(2rem, 3.75vw, 5rem)
           Color: #ffe311
           Text-shadow: 0 0.37vw 0 rgba(0,0,0,0.86)
           Letter-spacing: -0.225vw
           Centered at x=50%, top=5.74%

  1.4- "Goodbye" word block (Group component)
    1.4.1- Two layered rounded boxes (shadow #651010 behind, #ffe207 front)
           Centered-x, top=6.48%, width=23.49vw, height=12.84%
    1.4.2- Text "Goodbye" — Lemon Regular, 72px→3.75vw, color #fe1616
           Text-shadow: 0 0.37vw 0 rgba(0,0,0,0.79)
           Letter-spacing: -0.225vw

  1.5- "Complaints" word block (Group1 component)
    1.5.1- Two layered rounded boxes (shadow #3e070d behind, white front)
           Centered-x, top=20.56%, width=28.07vw, height=11.76%
    1.5.2- Text "Complaints" — Lemon Regular, 74px→3.85vw, color #ff0990
           Text-shadow: 0 0.37vw 0 rgba(0,0,0,0.88)
           Letter-spacing: -0.23vw

  1.6- "Say" word (standalone, left of Goodbye)
    1.6.1- Position: left=29.95vw, top=8.43%, w=7.08vw
    1.6.2- Font: Lemon Regular, 64px→3.33vw, color white
           Text-shadow: 0 0.37vw 0 rgba(0,0,0,0.6)

  1.7- "To" word (standalone, right of Goodbye)
    1.7.1- Position: left=63.65vw, top=8.06%, w=4.17vw
    1.7.2- Font: Lemon Regular, 64px→3.33vw, color white
           Text-shadow: 0 0.37vw 0 rgba(0,0,0,0.6)

  1.8- Bus scene ("bus" group), centered horizontally
    1.8.1- Shadow ellipse under bus: assets/images/ellipse-shadow.svg
           Position: left=5.59vw, top=85.37%, w=87.58vw
    1.8.2- Bus decoration/roof: assets/images/bus-decor.svg
           Position: left=32.29vw, top=29.54%, w=56.2vw
    1.8.3- BUS body image: assets/images/bus.png
           Position: left=5vw, top=18.15%, w=89.18vw
    1.8.4- Orange stripe on bus: solid div, color #fba304
           Position: left=32.32vw, top=48.97%, w=58.49vw, h=6.66%
    1.8.5- Back tyre: assets/images/backtyre.png
           Position: left=63.64vw, top=60.58%, w=17.52vw, rotate=-136deg
    1.8.6- Front tyre: assets/images/tyre 2.png
           Position: left=18.83vw, top=60.58%, w=17.52vw, rotate=-135.82deg

  1.9- Bus windows (5 clickable panels), each 10.44vw wide, positioned at top=29.44%
       Each window has:
         - Glass: bg rgba(121,191,223,0.75), border 0.21vw solid #3c3c3c, border-radius 1.25vw
         - Orange bar at bottom: bg #fba304, border 0.21vw solid #5f8ba8
         - Border around whole: 0.47vw solid #69381c, border-radius 1.51vw
         - Label text: Lilita One Regular, clamp(0.8rem, 1.35vw, 1.5rem), color #191919

    1.9.1- Window 1 "What is complain?" — left=33.18vw
           Passenger image: assets/images/P1.png (inside glass area)
           on click → about.html?slide=0
    1.9.2- Window 2 "What do we complain about?" — left=44.38vw
           Passenger image: assets/images/P2.png (inside glass area, flipped horizontal)
           on click → about.html?slide=1
    1.9.3- Window 3 "Why do we Complain?" — left=55.57vw
           Passenger image: assets/images/P3.png (inside glass area)
           on click → about.html?slide=2
    1.9.4- Window 4 "Effects of Complaining" — left=66.88vw
           Passenger image: assets/images/P4.png (inside glass area)
           on click → about.html?slide=3
    1.9.5- Window 5 "What should we do instead of complaining?" — left=78.07vw
           Passenger image: assets/images/P5.png (inside glass area)
           on click → about.html?slide=4

  1.10- Smoke effects (decorative SVGs behind the bus)
    1.10.1- smok-1: assets/images/smok-1.svg — left=15.63vw, top=59.12%, rotate=-0.78deg
    1.10.2- smok-2: assets/images/smok-2.svg — left=27.4vw, top=43.06%, rotate=-23.83deg
    1.10.3- smok-3: assets/images/smok-3.svg — left=22.05vw, top=50.46%
    1.10.4- Exhaust smokes near rear (right side of bus)
            assets/images/smoke-2.png — near left=95vw, top=60.5%, rotate=16.87deg
            assets/images/smoke.png — near left=94.4vw, top=68.6%, rotate=35.75deg
    1.10.5- Dark exhaust block: bg #292527, left=93.13vw, top=72.78%, w=2.08vw, h=4.63%

  1.11- Background decorative elements
    1.11.1- Left vine/plant: assets/images/clouds-bg.png type asset (top-left area)
            Group7 svg: no local equiv — skip or use placeholder
    1.11.2- Road/path vectors at bottom of frame (Vector4, Vector5) — decorative

  1.12- "Enter" button
    1.12.1- Centered-x, top=79.17%, w=10.02vw, h=5.67%
    1.12.2- Background: gradient from #c0a9ff to #8d59ff (top to bottom)
            Border: 0.16vw solid #ede2ff, border-radius 5.25vw
            Box-shadow: 0 0.57vw 0.8vw -0.05vw rgba(0,0,0,0.25)
    1.12.3- Text "Enter" — Baloo Regular, clamp(1rem, 1.88vw, 2.5rem), white, centered
    1.12.4- on click → about.html

  1.13- Language selector (inherited from template — do not change)
  1.14- Home button (inherited from template — do not change)
