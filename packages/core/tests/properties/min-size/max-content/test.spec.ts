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
        features: ['properties.min-size'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          min-size: max-content;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.min-size.max-content',
        '"max-content" value specified as min-size',
        'IE 8',
        '',
      ),
    },
  ],
});
