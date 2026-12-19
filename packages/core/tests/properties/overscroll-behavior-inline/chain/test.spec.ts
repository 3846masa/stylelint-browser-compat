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
        features: ['properties.overscroll-behavior-inline'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          overscroll-behavior-inline: chain;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'properties.overscroll-behavior-inline.chain',
        '"chain" value specified as overscroll-behavior-inline',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-inline',
      ),
    },
  ],
});
