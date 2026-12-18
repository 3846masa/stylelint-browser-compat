import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'safari 17.4' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-wrap: balance;
        }
      `,
      column: 14,
      endColumn: 21,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-wrap.balance',
        '"balance" value specified as text-wrap',
        'Safari 17.4',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap',
      ),
    },
  ],
});
