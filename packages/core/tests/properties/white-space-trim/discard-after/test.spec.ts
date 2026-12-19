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
        features: ['properties.white-space-trim'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          white-space-trim: discard-after;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.white-space-trim.discard-after',
        '"discard-after" value specified as white-space-trim',
        'IE 8',
        '',
      ),
    },
  ],
});
