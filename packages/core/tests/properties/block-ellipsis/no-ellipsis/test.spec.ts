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
          block-ellipsis: no-ellipsis;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.block-ellipsis.no-ellipsis',
        '"no-ellipsis" value specified as block-ellipsis',
        'IE 8',
        '',
      ),
    },
  ],
});
