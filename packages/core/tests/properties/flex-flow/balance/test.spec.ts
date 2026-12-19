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
        features: ['properties.flex-flow'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          flex-flow: balance;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.flex-flow.balance',
        '"balance" value specified as flex-flow',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-flow',
      ),
    },
  ],
});
