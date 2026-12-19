/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.display'] }, browserslist: 'edge 12' }],
  reject: [
    {
      code: stripIndent`
        #id {
          display: inline flex;
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.display.multi-keyword_values',
        'multi-keyword value for display',
        'Edge 12',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display',
      ),
    },
  ],
});
