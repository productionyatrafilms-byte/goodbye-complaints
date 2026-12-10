# Figma Frame Links & Reading Instructions

---

## How to Read Each Frame

For every frame listed below, read ALL of the following from Figma MCP local server using get_nodes or get_file_nodes:

- Layout & spacing — exact positions, padding, margin, gap, alignment
- Layer names — use as class names and image filenames
- Layer hierarchy — parent > child order must match in HTML DOM
- Colors & gradients — exact hex/rgba values
- Typography — font family, size, weight, letter spacing, line height
- Images — read layer name, map to /assets/images/[layer-name].png
- Prototypes & interactions — every click, tap, hover action defined in Figma
- Navigation targets — which frame or page each interaction leads to
- Animations & transitions — type (instant, dissolve, slide, push etc), duration, easing
- Overlays — position, backdrop, close behavior
- Scroll behavior — fixed, sticky, overflow settings
- Component states — default, hover, pressed, disabled
- Variants — read all variant properties for each component
- Auto layout — direction, spacing, padding, fill/hug/fixed sizing
- Constraints — how layers scale or pin relative to parent

---

## Frame Index

## [home].html

| Frame   | Node ID       | Figma Link                                                                                           |
| ------- | ------------- | ---------------------------------------------------------------------------------------------------- |
| Frame 1 | node-id=q-2   | [https://www.figma.com/design/hy4UdWTGKpC8TiNwXo1D2c/Say-Goodbye-to-Complaints?node-id=348-3388&m=dev]    |
| Frame 6 | node-id=2-155 | [https://www.figma.com/design/hy4UdWTGKpC8TiNwXo1D2c/Say-Goodbye-to-Complaints?node-id=348-3408&m=dev] |
| Frame 7 | node-id=3-155 | [https://www.figma.com/design/hy4UdWTGKpC8TiNwXo1D2c/Say-Goodbye-to-Complaints?node-id=348-3470&m=dev] |

## [about].html

| Frame    | Node ID       | Figma Link                                                                                             |
| -------- | ------------- | ------------------------------------------------------------------------------------------------------ |
| Frame 13 | node-id=2-18  | [https://www.figma.com/design/hy4UdWTGKpC8TiNwXo1D2c/Say-Goodbye-to-Complaints?node-id=71-394&m=dev]   |
| Frame 14 | node-id=9-139 | [https://www.figma.com/design/hy4UdWTGKpC8TiNwXo1D2c/Say-Goodbye-to-Complaints?node-id=129-955&m=dev]  |
| Frame 15 | node-id=9-139 | [https://www.figma.com/design/hy4UdWTGKpC8TiNwXo1D2c/Say-Goodbye-to-Complaints?node-id=129-1142&m=dev] |
| Frame 16 | node-id=9-139 | [https://www.figma.com/design/hy4UdWTGKpC8TiNwXo1D2c/Say-Goodbye-to-Complaints?node-id=129-1329&m=dev] |
| Frame 17 | node-id=9-139 | [https://www.figma.com/design/hy4UdWTGKpC8TiNwXo1D2c/Say-Goodbye-to-Complaints?node-id=129-1516&m=dev] |
| Frame 18 | node-id=9-139 | [https://www.figma.com/design/hy4UdWTGKpC8TiNwXo1D2c/Say-Goodbye-to-Complaints?node-id=129-1703&m=dev] |
| Frame 19 | node-id=9-139 | [https://www.figma.com/design/hy4UdWTGKpC8TiNwXo1D2c/Say-Goodbye-to-Complaints?node-id=129-1890&m=dev] |
| Frame 20 | node-id=9-139 | [https://www.figma.com/design/hy4UdWTGKpC8TiNwXo1D2c/Say-Goodbye-to-Complaints?node-id=129-2077&m=dev] |
| Frame 21 | node-id=9-139 | [https://www.figma.com/design/hy4UdWTGKpC8TiNwXo1D2c/Say-Goodbye-to-Complaints?node-id=129-2264&m=dev] |
| Frame 22 | node-id=9-139 | [https://www.figma.com/design/hy4UdWTGKpC8TiNwXo1D2c/Say-Goodbye-to-Complaints?node-id=129-2451&m=dev] |

---

## Prototype & Interaction Map

> Fill this after reading Figma. Claude will use this to wire up click events and navigation.

| Page        | Layer Name   | Interaction | Target Frame / Page   | Animation        |
| ----------- | ------------ | ----------- | --------------------- | ---------------- |
| [page].html | [layer-name] | on click    | Frame N / [page].html | [type, duration] |
| [page].html | [layer-name] | on hover    | —                     | [type, duration] |

---

## Synced Sliders

> Fill when a page has two sliders that move together.

| Page        | Main Slider Layer | Synced Slider Layer | Effect | Node IDs per Slide       |
| ----------- | ----------------- | ------------------- | ------ | ------------------------ |
| [page].html | [layer-name]      | [layer-name]        | fade   | node-id=X, node-id=X ... |

---

## Overlay Map

> Fill when a frame opens as an overlay on top of another.

| Page        | Trigger Layer | Overlay Frame | Position              | Close on backdrop |
| ----------- | ------------- | ------------- | --------------------- | ----------------- |
| [page].html | [layer-name]  | Frame N       | center / top / bottom | yes / no          |

---

## Image Map

> Claude fills this after reading all frames via Figma MCP.

| Page        | Layer Name   | Image Path                    | Notes           |
| ----------- | ------------ | ----------------------------- | --------------- |
| [page].html | [layer-name] | /assets/images/[filename].png | missing / found |
