# Limitations

This linter only analyzes CSS syntax. It does not see DOM state, runtime layout, or browser internals.
Some `@mdn/browser-compat-data` (BCD) entries therefore cannot be reported as warnings and are covered by `accept` tests only.
This file records the limitation for each affected feature.

## Heuristic detection

The following features cannot be determined from syntax alone, so they are detected from approximate information.

| Feature                                                                   | How it is detected                                           | Limitation                                                 |
| ------------------------------------------------------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------- |
| `*.context_flex` / `*.flex_context` / `*.context_grid` / `*.grid_context` | `display` declaration in the same rule                       | Layout context of ancestors is not tracked                 |
| `*.multicol_context`                                                      | `column-count` / `column-width` / `columns` in the same rule | Multicol containers of ancestors are not tracked           |
| `*.paged_context`                                                         | Ancestor `@media print`                                      | Paged media is only recognized through `@media print`      |
| `*.svg_elements` / `*.html_elements`                                      | Tag names in the selector                                    | `#id` or `.class` selectors give no element kind           |
| `properties.hyphens.language_*`                                           | `:lang()` / `[lang]` in the same selector                    | Language inherited from HTML is invisible                  |
| Language-dependent `text-transform`                                       | `:lang()` / `[lang]` in the same selector                    | Same as above                                              |
| `properties.resize.block_level_support`                                   | Selector tag is a block-level element                        | Class-only selectors cannot be judged                      |
| `properties.caption-side.writing-mode_relative_values`                    | `writing-mode` in the same rule                              | Ancestor writing modes are not tracked                     |
| `properties.transition-behavior.transitionable_*`                         | `transition-property` in the same rule                       | Other rules and the `transition` shorthand are not tracked |
| `at-rules.media.nested-queries`                                           | Nesting depth of `@media` while parsing                      | Semantic nesting of conditions is not considered           |

## Known detection gaps

- `alternative_name` support entries are not treated as support for the syntax that was written. For example, IE 6 supports `word-wrap` but not `overflow-wrap`, so `overflow-wrap` is still reported.
- Values of custom properties (`--x: ...`) are not analysed, because their grammar is defined by the property that consumes them.
- Value-keyword type inference is heuristic. A keyword that is also a type name (e.g. `color`) is reported as that type unless the property is known to accept arbitrary identifiers.
- Browser targets without compat data (for example `node`) are skipped instead of being reported as unsupported.
- Browserslist targets that have no mapping (for example `op_mini`, `ie_mob`, `kaios` and Safari `TP`) are ignored. If no target remains, `lint` throws instead of silently succeeding.
- `≤X` version entries are trusted as supported, because the exact version is unknown.
- Value keywords have a single BCD support entry, with no per-layout-context versions. Outside a grid context, the flex versions in `packages/core/src/flex_value_overrides.ts` replace the BCD version for the listed values (for example `align-items: stretch`, recorded as Chrome 57 in BCD but supported by flex since Chrome 29). Values missing from that table keep the BCD version, so a grid-only value can still be reported in flex, and a flex value that BCD records late is still reported. Only the `context_*` entries are context-aware.
- When a target only partially implements a feature, it is reported as "partially supported" with the BCD notes unless `allow.partialImplementation` is enabled. The notes describe the partial behaviour.
- When browserslist selects several versions of one browser, only the oldest is checked. This is conservative for added features, but a feature removed in a newer version can be missed.
- Stylesheets, selectors and values nested more than 256 levels deep are rejected with an error instead of being analysed.
- Selectors and media conditions inside at-rule preludes other than `@media` / `@supports` (e.g. `@scope`, `@import`, `@custom-media`, `@custom-selector`) are not analysed yet. The selector argument of `@supports selector()` is also only checked as a `@supports` feature, not walked as a selector.

## Features covered by accept tests only

All 246 entries. An `accept` test only verifies that the syntax produces no warning.

### Supported by every target browser; no rejecting case can be written.

- `at-rules.import`
- `properties.border-bottom-color`
- `properties.border-color`
- `properties.border-left-color`
- `properties.border-right-color`
- `properties.border-top-color`
- `properties.color`
- `properties.display`
- `properties.display.block`
- `properties.display.inline`
- `properties.display.none`
- `properties.empty-cells.hide`
- `properties.empty-cells.show`
- `properties.font-size`
- `properties.font-size.large`
- `properties.font-size.larger`
- `properties.font-size.medium`
- `properties.font-size.small`
- `properties.font-size.smaller`
- `properties.font-size.x-large`
- `properties.font-size.x-small`
- `properties.font-size.xx-large`
- `properties.font-size.xx-small`
- `properties.height`
- `properties.list-style`
- `properties.list-style-type`
- `properties.list-style-type.circle`
- `properties.list-style-type.decimal`
- `properties.list-style-type.disc`
- `properties.list-style-type.square`
- `properties.margin`
- `properties.margin-bottom`
- `properties.margin-left`
- `properties.margin-right`
- `properties.margin-top`
- `properties.table-layout.auto`
- `properties.table-layout.fixed`
- `properties.white-space.nowrap`
- `properties.width`
- `properties.z-index.negative_values`
- `selectors.active`
- `selectors.class`
- `selectors.descendant`
- `selectors.hover`
- `selectors.id`
- `selectors.list`
- `selectors.type`
- `selectors.visited`
- `types.color`
- `types.color.named-color`
- `types.color.rgb`
- `types.color.rgb_hexadecimal_notation`
- `types.color.system-color`
- `types.color.transparent`
- `types.dimension`
- `types.global_keywords`
- `types.integer`
- `types.length`
- `types.length-percentage`
- `types.length.em`
- `types.length.ex`
- `types.line-style`
- `types.line-width`
- `types.number`
- `types.percentage`
- `types.position`
- `types.string`
- `types.string.unicode_escaped_characters`

### Not detected: not distinguishable from syntax (accept test only).

- `at-rules.font-face.font-width`
- `at-rules.function.result`
- `at-rules.view-transition.types`
- `properties.content.alt_text.counters`
- `properties.content.content_replacement`
- `properties.display.list-item.multi-keyword_values`
- `properties.font-variant.css_fonts_shorthand`
- `properties.font.font-width_keyword_values`
- `selectors.backdrop.fullscreen`
- `selectors.backdrop.popover`
- `selectors.column`
- `selectors.column.nested_scroll-marker`
- `selectors.first`
- `selectors.indeterminate.checkbox`
- `selectors.indeterminate.progress`
- `selectors.indeterminate.radio`
- `selectors.marker.counter_support`
- `selectors.marker.quotes_support`
- `selectors.selection.text-decoration`
- `types.basic-shape.animation`
- `types.basic-shape.polygon.round`
- `types.basic-shape.shape`
- `types.color.hsla`
- `types.color.light-dark.image_value`
- `types.global_keywords.revert-layer`
- `types.global_keywords.revert-rule`
- `types.image.filter`
- `types.random.element-scoped`
- `types.random.property-index-scoped`
- `types.random.property-scoped`
- `types.transform-function.perspective.none`

### Depends on how queries/conditional groups are evaluated.

- `at-rules.container.anchor_position_queries`
- `at-rules.container.anchor_position_queries.fallback`
- `at-rules.container.anchor_position_queries.fallback.any_value`
- `at-rules.container.container-query_optional`
- `at-rules.container.scroll-state_queries`
- `at-rules.container.scroll-state_queries.scrollable`
- `at-rules.container.scroll-state_queries.scrolled`
- `at-rules.container.scroll-state_queries.snapped`
- `at-rules.container.scroll-state_queries.stuck`
- `at-rules.container.style_queries_for_custom_properties.range_syntax`
- `at-rules.media.color-gamut.p3`
- `at-rules.media.color-gamut.rec2020`
- `at-rules.media.color-gamut.srgb`
- `at-rules.media.display-mode.browser`
- `at-rules.media.display-mode.fullscreen`
- `at-rules.media.display-mode.minimal-ui`
- `at-rules.media.display-mode.standalone`
- `at-rules.media.display-mode.window-controls-overlay`
- `at-rules.media.media_features`
- `at-rules.media.media_query_values`
- `at-rules.supports.at-rule`
- `at-rules.supports.named-feature`
- `at-rules.supports.named-feature.anchor-position-follows-transforms`
- `at-rules.supports.named-feature.single-axis-scroll-container`

### Depends on DOM structure/state or browser internals; not decidable from CSS syntax.

- `at-rules.media.prefers-color-scheme.respects-inherited-scheme`
- `at-rules.page.page-margin-safety`
- `at-rules.view-transition.navigation`
- `properties.anchor-name.position_after_layout`
- `properties.appearance.base-select.list_box`
- `properties.appearance.base-select.multiple_dropdown`
- `properties.appearance.base-select.single_dropdown`
- `properties.container-name.name-only_queries`
- `properties.container-type.name-only_queries`
- `properties.container-type.weak_containment`
- `properties.container.name-only_queries`
- `properties.counter-reset.reset_does_not_affect_siblings`
- `properties.direction.vertical_slider_direction`
- `properties.display.contents.contents_unusual`
- `properties.display.list-item.legend-support`
- `properties.display.none.option_is_hidden`
- `properties.line-clamp.height-based_clamping`
- `properties.position-area.disables_auto_margins_and_insets`
- `properties.position.absolutely_positioned_flex_children`
- `properties.white-space.textarea_support`
- `properties.writing-mode.vertical_oriented_form_controls`
- `properties.writing-mode.vertical_oriented_table_cells`

### Depends on selector matching rules or DOM state.

- `selectors.active.top-layer_ancestor_matching_boundary`
- `selectors.after.nested_marker`
- `selectors.any-link.not_match_link`
- `selectors.backdrop.inherit_from_originating_element`
- `selectors.before.nested_marker`
- `selectors.first-child.no_parent_required`
- `selectors.focus-within.top-layer_ancestor_matching_boundary`
- `selectors.host.has_compound_selector`
- `selectors.hover.top-layer_ancestor_matching_boundary`
- `selectors.is.forgiving_selector_list`
- `selectors.last-child.no_parent_required`
- `selectors.link.not_match_link`
- `selectors.nesting.at-scope`
- `selectors.nth-child.no_parent_required`
- `selectors.nth-last-child.no_parent_required`
- `selectors.only-child.no_parent_required`
- `selectors.placeholder-shown.non_text_types`
- `selectors.scope.dom_api`
- `selectors.visited.not_match_link`
- `selectors.visited.privacy_measures`
- `selectors.where.forgiving_selector_list`

### Depends on the paged-media context (@page).

- `at-rules.page.bottom-center`
- `at-rules.page.bottom-left`
- `at-rules.page.bottom-left-corner`
- `at-rules.page.bottom-right`
- `at-rules.page.bottom-right-corner`
- `at-rules.page.left-bottom`
- `at-rules.page.left-middle`
- `at-rules.page.left-top`
- `at-rules.page.right-bottom`
- `at-rules.page.right-middle`
- `at-rules.page.right-top`
- `at-rules.page.size.landscape`
- `at-rules.page.size.portrait`
- `at-rules.page.top-center`
- `at-rules.page.top-left`
- `at-rules.page.top-left-corner`
- `at-rules.page.top-right`
- `at-rules.page.top-right-corner`

### Depends on the layout context of ancestors; only declarations in the same rule are tracked.

- `properties.align-content.context_block`
- `properties.align-content.context_multicol`
- `properties.align-content.first_baseline`
- `properties.align-content.last_baseline`
- `properties.align-items.context_flex.end_in_flex`
- `properties.align-items.context_flex.start_in_flex`
- `properties.align-items.first_baseline`
- `properties.align-items.last_baseline`
- `properties.align-self.context_flex.stretch_in_flex`
- `properties.align-self.context_position_absolute`
- `properties.align-self.first_baseline`
- `properties.align-self.last_baseline`
- `properties.justify-items.context_block`
- `properties.justify-self.context_block`
- `properties.justify-self.context_position_absolute`
- `properties.place-self.context_position_absolute`

### Depends on how color/numeric function arguments are interpreted.

- `types.calc.color_component`
- `types.calc.typed_division_produces_unitless_number`
- `types.color.alpha`
- `types.color.color-mix.variadic_color_arguments`
- `types.color.color.colorSpace_parameter_accepts_display-p3-linear_value`
- `types.color.color.mixed_type_parameters`
- `types.color.contrast-color`
- `types.color.from_currentcolor`
- `types.color.hsl.mixed_type_parameters`
- `types.color.hwb.mixed_type_parameters`
- `types.color.lab.mixed_type_parameters`
- `types.color.lch.mixed_type_parameters`
- `types.color.named-color.transparent`
- `types.color.oklab.mixed_type_parameters`
- `types.color.oklch.mixed_type_parameters`
- `types.color.rgb.mixed_type_parameters`
- `types.rem.mixed_type_parameters`

### Depends on the element kind; detected only when the selector names a tag.

- `properties.display.contents.focusable_elements`
- `properties.overflow-x.replaced_elements`
- `properties.overflow-y.replaced_elements`
- `properties.overflow.replaced_elements`
- `properties.position.position_sticky_table_elements`
- `properties.resize.iframe_elements`
- `properties.resize.replaced_elements`
- `properties.text-box-trim.inline_elements`
- `properties.text-box.inline_elements`
- `selectors.first-letter.svg_text_element`
- `selectors.first-line.svg_text_element`
- `selectors.fullscreen.all_elements`

### Whether a property can animate is not visible in CSS syntax.

- `properties.clip-path.is_animatable`
- `properties.content-visibility.is_animatable`
- `properties.display.is_animatable`
- `properties.flex-grow.less_than_zero_animate`
- `properties.font-palette.animation_computed`
- `properties.tab-size.is_animatable`
- `properties.transition.gradients_can_animate`
- `properties.width.is_animatable`
- `properties.zoom.is_animatable`
- `types.anchor-size.is_animatable`
- `types.anchor.is_animatable`

### Depends on language/locale; detected only with :lang()/[lang] in the same selector.

- `properties.font-variant.turkic_is`
- `selectors.first-letter.dutch_ij_digraph`

### A rendering behavior that does not appear in syntax.

- `types.gradient.linear-gradient.premultiplied_gradients`
- `types.gradient.radial-gradient.premultiplied_gradients`

### Depends on a combination of function arguments that cannot be isolated.

- `types.angle-percentage`

### Other features without a rejecting case

- `types.position.keyword_value_syntax`
