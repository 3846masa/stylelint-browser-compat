/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.overscroll-behavior-y'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          overscroll-behavior-y: chain;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.overscroll-behavior-y.chain',
        '"chain" value specified as overscroll-behavior-y',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-y',
      ),
    },
  ],
});
