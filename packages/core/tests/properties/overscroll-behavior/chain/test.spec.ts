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
        features: ['properties.overscroll-behavior'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          overscroll-behavior: chain;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.overscroll-behavior.chain',
        '"chain" value specified as overscroll-behavior',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior',
      ),
    },
  ],
});
