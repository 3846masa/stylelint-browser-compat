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
        features: ['properties.max-size'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          max-size: fit-content;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.max-size.fit-content',
        '"fit-content" value specified as max-size',
        'IE 8',
        '',
      ),
    },
  ],
});
