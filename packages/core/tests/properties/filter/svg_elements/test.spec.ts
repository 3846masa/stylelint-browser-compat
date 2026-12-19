/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.filter'] }, browserslist: 'edge 12' }],
  reject: [
    {
      code: stripIndent`
        svg path {
          filter: blur(1px);
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.filter.svg_elements',
        '"filter" on SVG elements',
        'Edge 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/filter',
      ),
    },
  ],
});
