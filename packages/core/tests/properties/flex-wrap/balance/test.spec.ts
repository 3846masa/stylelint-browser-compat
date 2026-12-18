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
        features: ['properties.flex-wrap'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          flex-wrap: balance;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.flex-wrap.balance',
        '"balance" value specified as flex-wrap',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-wrap',
      ),
    },
  ],
});
