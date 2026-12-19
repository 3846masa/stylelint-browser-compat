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
        #id { column-rule-break: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 24,
      message: messages.rejected(
        'properties.column-rule-break',
        '"column-rule-break" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-break',
      ),
    },
  ],
});
