/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.clip-path'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        svg path {
          clip-path: circle(10px);
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'types.basic-shape.circle',
        '"circle()" function',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/basic-shape/circle',
      ),
    },
    {
      code: stripIndent`
        svg path {
          clip-path: circle(10px);
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.clip-path.basic_shape',
        '"circle()" function specified as clip-path',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path',
      ),
    },
    {
      code: stripIndent`
        svg path {
          clip-path: circle(10px);
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.clip-path.svg_elements',
        '"clip-path" on SVG elements',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path',
      ),
    },
  ],
});
