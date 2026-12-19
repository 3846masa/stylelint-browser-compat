/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { border-block-start-radius: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 32,
      message: messages.rejected(
        'properties.border-block-start-radius',
        '"border-block-start-radius" property',
        'IE 8',
        '',
      ),
    },
  ],
});
