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
        features: ['properties.color-adjust'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          color-adjust: economy;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.color-adjust.economy',
        '"economy" value specified as color-adjust',
        'IE 8',
        '',
      ),
    },
  ],
});
