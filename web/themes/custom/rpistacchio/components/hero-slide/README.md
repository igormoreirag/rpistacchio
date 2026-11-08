# Hero Slide Component

A Single Directory Component (SDC) for a single hero slide. It is meant to be placed inside the
`slides` slot of the **Hero Slider Container** component.

> **Note**: This component automatically loads its CSS when included. No library attachment is
> required.

## Usage

```twig
{{ include('rpistacchio:hero-slide', {
  title: 'Shop the new collection',
  content: '<p>Fresh arrivals for the season.</p>',
  media: { src: '/path/to/image.jpg', alt: 'New collection' },
  media_position: 'overlay',
  button_text: 'Shop now',
  button_url: '/shop',
}, with_context: false) }}
```

## Component Properties

| Property            | Type    | Description                                                                     | Default   |
| ------------------- | ------- | ------------------------------------------------------------------------------- | --------- |
| `enabled`           | boolean | Whether to render the slide                                                     | true      |
| `active`            | boolean | Active by default (the container auto-activates the first slide if none is set) | false     |
| `title`             | string  | Slide title                                                                     | -         |
| `content`           | string  | Rich text content                                                               | -         |
| `media`             | object  | Image object (`src`, `alt`)                                                     | -         |
| `video`             | object  | Video object (`src`, `poster`); takes precedence over `media` when set          | -         |
| `media_position`    | string  | `inherit`, `overlay`, `start`, `end`, `none`                                    | inherit   |
| `title_tag`         | string  | `h2`–`h6`                                                                       | h2        |
| `title_size`        | string  | Bootstrap display/heading class                                                 | display-5 |
| `content_max_width` | string  | `narrow`, `normal`, `wide`                                                      | normal    |
| `vertical_alignment`| string  | `start`, `center`, `end`                                                        | center    |
| `text_align`        | string  | `text-start`, `text-center`, `text-end`                                         | text-start|
| `text_color`        | string  | `text-white`, `text-dark`                                                       | text-white|
| `split_gap`         | string  | Grid gap for split layouts (`none`, `sm`, `md`, `lg`)                           | md        |
| `background_color`  | string  | Bootstrap background class (split layout)                                       | bg-black  |
| `overlay_bg`        | string  | Overlay color class                                                             | bg-dark   |
| `overlay_opacity`   | string  | Overlay opacity class                                                           | opacity-50|
| `button_text`       | string  | Call-to-action label                                                            | -         |
| `button_url`        | string  | Call-to-action URL                                                              | -         |
| `button_variant`    | string  | `btn-primary`, `btn-secondary`, `btn-light`, `btn-dark`                         | btn-primary|
| `attributes`        | Attribute | HTML attributes                                                               | -         |

## CSS Classes

- `.hero-slider__item` - Slide item wrapper
- `.hero-slider__img` - Slide image
- `.hero-slider__video` - Slide video (rendered when `video` is set)
- `.hero-slider__img-fit-cover` - Image fit helper
- `.hero-slider__img-pos-center` - Image position helper
- `.hero-slider__overlay-gradient` - Gradient overlay
- `.hero-slider__content-wrap` - Content layer
- `.hero-slider__caption` - Caption wrapper
- `.hero-slider__title` - Title element
- `.hero-slider__text` - Content element
