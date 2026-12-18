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
        #id { column-rule-inset-start: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 30,
      message: messages.rejected(
        'properties.column-rule-inset-start',
        '"column-rule-inset-start" property',
        'IE 8',
        '',
      ),
    },
  ],
});
