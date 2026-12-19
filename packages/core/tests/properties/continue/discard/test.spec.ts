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
          continue: discard;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected('properties.continue.discard', '"discard" value specified as continue', 'IE 8', ''),
    },
  ],
});
