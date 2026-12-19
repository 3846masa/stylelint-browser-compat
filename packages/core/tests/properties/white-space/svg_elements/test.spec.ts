/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.white-space'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        svg path {
          white-space: preserve nowrap;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.white-space.preserve',
        '"preserve" value specified as white-space',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space',
      ),
    },
    {
      code: stripIndent`
        svg path {
          white-space: preserve nowrap;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.white-space.svg_elements',
        '"white-space" on SVG elements',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space',
      ),
    },
    {
      code: stripIndent`
        svg path {
          white-space: preserve nowrap;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.white-space.shorthand_values',
        'shorthand values for white-space',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space',
      ),
    },
  ],
});
