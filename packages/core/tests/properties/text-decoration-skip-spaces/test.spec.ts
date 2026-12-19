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
        #id { text-decoration-skip-spaces: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 34,
      message: messages.rejected(
        'properties.text-decoration-skip-spaces',
        '"text-decoration-skip-spaces" property',
        'IE 8',
        '',
      ),
    },
  ],
});
