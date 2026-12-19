/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 37',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          color: rebeccapurple;
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'types.color.named-color.rebeccapurple',
        '"rebeccapurple" value',
        'Chrome 37',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/named-color',
      ),
    },
  ],
});
