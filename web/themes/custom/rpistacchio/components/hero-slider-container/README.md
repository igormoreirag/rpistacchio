# Hero Slider Container Component

A Single Directory Component (SDC) wrapping a Bootstrap 5 carousel. Slides are provided through the
`slides` slot using the **Hero Slide** component.

> **Note**: This component automatically loads its CSS and JS when included. No library attachment is
> required.

## Usage

```twig
{% set slides %}
  {{ include('rpistacchio:hero-slide', { title: 'First', media: { src: '/a.jpg', alt: 'A' }, active: true }, with_context: false) }}
  {{ include('rpistacchio:hero-slide', { title: 'Second', media: { src: '/b.jpg', alt: 'B' } }, with_context: false) }}
{% endset %}

{{ include('rpistacchio:hero-slider-container', {
  slider_height: '700',
  controller_color: 'primary',
  transition: 'slide',
  autoplay: true,
  interval_ms: 5000,
  pause_on_hover: true,
  show_indicators: true,
  show_controls: true,
  slides: slides,
}, with_context: false) }}
```

## Component Properties

| Property         | Type             | Description                             | Default |
| ---------------- | ---------------- | --------------------------------------- | ------- |
| `bg_edge2edge`   | boolean          | Stretch the slider to the viewport edges | true    |
| `transition`     | string           | `slide` or `fade`                       | slide   |
| `autoplay`       | boolean          | Automatically cycle slides              | true    |
| `interval_ms`    | integer          | Autoplay interval in milliseconds       | 5000    |
| `pause_on_hover` | boolean          | Pause autoplay on hover                 | true    |
| `show_indicators`| boolean          | Show carousel indicators                | true    |
| `show_controls`  | boolean          | Show previous/next controls             | true    |
| `slider_height`  | string \| number | Height preset (`500`, `700`, `900`)     | 700     |
| `controller_color`| string          | `primary`, `light`, `dark`, `white`     | primary |
| `attributes`     | Attribute        | HTML attributes                         | -       |

## Component Slots

| Slot     | Type         | Description                                   |
| -------- | ------------ | --------------------------------------------- |
| `slides` | string/array | One or more `hero-slide` components to display |

## CSS Classes

- `.hero-slider` - Slider root (also applied to the carousel element)
- `.hero-slider--edge2edge` - Edge-to-edge background
- `.hero-slider--h-{500,700,900}` - Height presets
- `.hero-slider--controller-{primary,light,dark,white}` - Controller color
- `.hero-slider__carousel` - Carousel element
- `.hero-slider__nav` - Navigation wrapper (indicators + controls)
- `.hero-slider__nav-inner` - Navigation inner layout
- `.hero-slider__controls` - Controls wrapper
- `.hero-slider__control` - Previous/next control button

## JavaScript

`hero-slider-container.js` is auto-attached and:

- Flattens carousel items so they are direct children of `.carousel-inner`.
- Ensures a single active slide.
- Builds and syncs indicators from the rendered slides.
- Sets `data-hero-active-layout` on the carousel for responsive navigation.
