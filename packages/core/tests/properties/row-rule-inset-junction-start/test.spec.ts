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
        #id { row-rule-inset-junction-start: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 36,
      message: messages.rejected(
        'properties.row-rule-inset-junction-start',
        '"row-rule-inset-junction-start" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/row-rule-inset-junction-start',
      ),
    },
  ],
});
