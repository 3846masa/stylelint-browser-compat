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
        #id { column-rule-inset-junction-end: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 37,
      message: messages.rejected(
        'properties.column-rule-inset-junction-end',
        '"column-rule-inset-junction-end" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-inset-junction-end',
      ),
    },
  ],
});
