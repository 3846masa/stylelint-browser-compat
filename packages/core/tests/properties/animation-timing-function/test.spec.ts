/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['types.easing-function'] }, browserslist: 'ie 9' }],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-timing-function: linear;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.animation-timing-function',
        '"animation-timing-function" property',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-timing-function',
      ),
    },
    {
      code: stripIndent`
        #id {
          animation-timing-function: linear;
        }
      `,
      line: 2,
      column: 30,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'properties.animation-timing-function.linear',
        '"linear" value specified as animation-timing-function',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-timing-function',
      ),
    },
  ],
});
