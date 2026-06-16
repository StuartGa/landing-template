# Theme tokens (plantilla)

Colores y tipografía por defecto. Personaliza en `src/index.css` bajo `@theme`.

## Colores base

| Token | Default | Uso |
|-------|---------|-----|
| `--color-primary` | `#f26522` | Acentos, links, iconos |
| `--color-primary-strong` | `#b84a0f` | Botones primarios (WCAG) |
| `--color-background` | `#131313` | Fondo general |
| `--color-on-surface` | `#e5e2e1` | Texto principal |

## Tipografía

- **Manrope** — titulares y cuerpo (`--font-sans`)
- **Work Sans** — labels en mayúsculas (`--font-label`)

## Industrial / dark mode

La plantilla usa esquema oscuro por defecto (`color-scheme: dark`). Para landings claras, ajusta tokens y clases `light` en `ExperienceSection` / `AboutSection`.
