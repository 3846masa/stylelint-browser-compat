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
        features: ['properties.overscroll-behavior-x'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          overscroll-behavior-x: chain;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.overscroll-behavior-x.chain',
        '"chain" value specified as overscroll-behavior-x',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-x',
      ),
    },
  ],
});
