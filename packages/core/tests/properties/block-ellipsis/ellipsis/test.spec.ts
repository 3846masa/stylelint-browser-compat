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
        features: ['properties.block-ellipsis'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          block-ellipsis: ellipsis;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.block-ellipsis.ellipsis',
        '"ellipsis" value specified as block-ellipsis',
        'IE 8',
        '',
      ),
    },
  ],
});
