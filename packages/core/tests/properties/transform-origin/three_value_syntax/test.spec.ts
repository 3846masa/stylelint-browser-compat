/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.transform-origin'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          transform-origin: 1px 2px 3px;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.transform-origin.three_value_syntax',
        'three-value syntax for transform-origin',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform-origin',
      ),
    },
  ],
});
