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
        features: ['properties.overscroll-behavior-block'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          overscroll-behavior-block: chain;
        }
      `,
      line: 2,
      column: 30,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.overscroll-behavior-block.chain',
        '"chain" value specified as overscroll-behavior-block',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overscroll-behavior-block',
      ),
    },
  ],
});
