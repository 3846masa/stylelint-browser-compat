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
        features: ['properties.continue'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          continue: -webkit-legacy;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.continue.-webkit-legacy',
        '"-webkit-legacy" value specified as continue',
        'IE 8',
        '',
      ),
    },
  ],
});
