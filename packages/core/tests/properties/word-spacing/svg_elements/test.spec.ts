/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.word-spacing'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        svg path {
          word-spacing: 1px;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.word-spacing.svg_elements',
        '"word-spacing" on SVG elements',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/word-spacing',
      ),
    },
  ],
});
