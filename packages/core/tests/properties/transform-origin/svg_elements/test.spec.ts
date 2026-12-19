/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.transform-origin'] }, browserslist: 'ie 11' }],
  reject: [
    {
      code: stripIndent`
        svg path {
          transform-origin: 1px 2px 3px;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.transform-origin.svg_elements',
        '"transform-origin" on SVG elements',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform-origin',
      ),
    },
  ],
});
