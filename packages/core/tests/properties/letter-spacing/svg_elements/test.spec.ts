/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.letter-spacing'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        svg path {
          letter-spacing: 1px;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.letter-spacing.svg_elements',
        '"letter-spacing" on SVG elements',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/letter-spacing',
      ),
    },
  ],
});
