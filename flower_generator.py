
import numpy as np
import math
from pathlib import Path


# ==========================================
# EVERBLOOM - ENCHANTED FLOWER GENERATOR
# ==========================================

PROJECT_FOLDER = Path(__file__).resolve().parent.parent
OUTPUT_FOLDER = PROJECT_FOLDER / "assets" / "flowers"

OUTPUT_FOLDER.mkdir(parents=True, exist_ok=True)

WIDTH = 800
HEIGHT = 900

CENTER_X = 400
CENTER_Y = 330


def create_petal(angle, radius, width, height, color, opacity, index):

    rotation = angle

    return f"""
    <g transform="
        translate({CENTER_X} {CENTER_Y})
        rotate({rotation})
        translate(0 {-radius})
    ">

        <path
            d="
                M 0 0

                C {-width * 0.9} {-height * 0.25},
                  {-width * 0.85} {-height * 0.82},
                  0 {-height}

                C {width * 0.85} {-height * 0.82},
                  {width * 0.9} {-height * 0.25},
                  0 0

                Z
            "
            fill="{color}"
            fill-opacity="{opacity}"
            stroke="#ffffff"
            stroke-opacity="0.35"
            stroke-width="2"
        />

        <path
            d="
                M 0 -12
                Q {-width * 0.15} {-height * 0.55}
                  0 {-height * 0.85}
            "
            fill="none"
            stroke="#ffffff"
            stroke-opacity="0.25"
            stroke-width="3"
            stroke-linecap="round"
        />

    </g>
    """


def create_leaf(x, y, angle, color):

    return f"""
    <g transform="translate({x} {y}) rotate({angle})">

        <path
            d="
                M 0 0
                C -75 -95, -145 -70, -155 0
                C -95 65, -35 45, 0 0
                Z
            "
            fill="{color}"
            stroke="#d9f5df"
            stroke-opacity="0.5"
            stroke-width="3"
        />

        <path
            d="M 0 0 Q -75 -10 -145 0"
            fill="none"
            stroke="#e6ffe8"
            stroke-opacity="0.65"
            stroke-width="3"
        />

    </g>
    """


def create_flower(filename, palette, seed):

    rng = np.random.default_rng(seed)

    petals = []

    # Petal layers: outer to inner
    layers = [
        (18, 85, 65, 155, palette[0], 0.75),
        (15, 55, 58, 135, palette[1], 0.83),
        (12, 27, 48, 110, palette[2], 0.92),
        (9, 8, 38, 85, palette[3], 0.98)
    ]

    for layer_index, layer in enumerate(layers):

        count, radius, width, height, color, opacity = layer

        for i in range(count):

            angle = (360 / count) * i + layer_index * 13

            angle += rng.uniform(-5, 5)

            variation = rng.uniform(0.92, 1.08)

            petals.append(
                create_petal(
                    angle,
                    radius,
                    width * variation,
                    height * variation,
                    color,
                    opacity,
                    i
                )
            )

    # Draw the flower stem and leaves first
    svg = [f"""
    <svg xmlns="http://www.w3.org/2000/svg"
         width="{WIDTH}"
         height="{HEIGHT}"
         viewBox="0 0 {WIDTH} {HEIGHT}">

    <defs>

        <radialGradient id="magicGlow">
            <stop offset="0%" stop-color="{palette[2]}" stop-opacity="0.55"/>
            <stop offset="55%" stop-color="{palette[1]}" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="{palette[1]}" stop-opacity="0"/>
        </radialGradient>

        <radialGradient id="goldCenter">
            <stop offset="0%" stop-color="#fffde8"/>
            <stop offset="35%" stop-color="#fff0a9"/>
            <stop offset="75%" stop-color="#e9c66e"/>
            <stop offset="100%" stop-color="#b9823e"/>
        </radialGradient>

        <linearGradient id="stemGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#315c55"/>
            <stop offset="50%" stop-color="#9ac9a1"/>
            <stop offset="100%" stop-color="#315c55"/>
        </linearGradient>

        <filter id="flowerShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="9"/>
        </filter>

    </defs>

    <!-- Magical aura -->
    <circle
        cx="{CENTER_X}"
        cy="{CENTER_Y}"
        r="280"
        fill="url(#magicGlow)"
    />

    <!-- Stem -->
    <path
        d="M 400 350 C 390 510 425 670 400 850"
        fill="none"
        stroke="url(#stemGradient)"
        stroke-width="19"
        stroke-linecap="round"
    />

    <!-- Leaves -->
    {create_leaf(400, 590, -12, "#6fba91")}
    {create_leaf(405, 710, 175, "#80c9a0")}

    <!-- Soft flower shadow -->
    <ellipse
        cx="400"
        cy="330"
        rx="180"
        ry="140"
        fill="{palette[1]}"
        opacity="0.2"
        filter="url(#flowerShadow)"
    />

    """ ]

    # Flower petals
    svg.extend(petals)

    # Golden flower center
    svg.append(f"""
    <circle
        cx="{CENTER_X}"
        cy="{CENTER_Y}"
        r="61"
        fill="url(#goldCenter)"
        stroke="#fff3c5"
        stroke-width="4"
    />
    """)

    # Golden pollen details
    for i in range(95):

        angle = rng.uniform(0, 2 * math.pi)
        radius = rng.uniform(10, 53)

        x = CENTER_X + math.cos(angle) * radius
        y = CENTER_Y + math.sin(angle) * radius

        size = rng.uniform(1.5, 4)

        svg.append(f"""
        <circle
            cx="{x:.2f}"
            cy="{y:.2f}"
            r="{size:.2f}"
            fill="#fffdf0"
            opacity="0.9"
        />
        """)

    # Floating magical sparkles around the flower
    for i in range(65):

        angle = rng.uniform(0, 2 * math.pi)
        radius = rng.uniform(180, 310)

        x = CENTER_X + math.cos(angle) * radius
        y = CENTER_Y + math.sin(angle) * radius

        size = rng.uniform(2, 5)

        svg.append(f"""
        <circle
            cx="{x:.2f}"
            cy="{y:.2f}"
            r="{size:.2f}"
            fill="#fff5c9"
            opacity="{rng.uniform(0.4, 0.9):.2f}"
        />
        """)

    # Tiny four-point stars
    for i in range(12):

        x = rng.uniform(100, 700)
        y = rng.uniform(80, 600)
        size = rng.uniform(5, 11)

        svg.append(f"""
        <path
            d="
                M {x} {y-size}
                Q {x+2} {y-2} {x+size} {y}
                Q {x+2} {y+2} {x} {y+size}
                Q {x-2} {y+2} {x-size} {y}
                Q {x-2} {y-2} {x} {y-size}
                Z
            "
            fill="#fff8d8"
            opacity="0.8"
        />
        """)

    svg.append("</svg>")

    output_path = OUTPUT_FOLDER / filename

    output_path.write_text(
        "\n".join(svg),
        encoding="utf-8"
    )

    print(f"Magical flower created: {output_path}")


# Blue enchanted flower
create_flower(
    "blue_flower.svg",
    [
        "#77b9ed",
        "#9bd3f5",
        "#c9eaff",
        "#effaff"
    ],
    seed=42
)


# Pink enchanted flower
create_flower(
    "pink_flower.svg",
    [
        "#dc86b7",
        "#eea9cc",
        "#f7cce0",
        "#fff0f6"
    ],
    seed=84
)


print("\n✨ EVERBLOOM ENCHANTED FLOWERS CREATED! ✨")
