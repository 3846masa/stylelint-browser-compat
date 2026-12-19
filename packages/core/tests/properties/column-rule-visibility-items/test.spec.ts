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
        #id { column-rule-visibility-items: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 35,
      message: messages.rejected(
        'properties.column-rule-visibility-items',
        '"column-rule-visibility-items" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-visibility-items',
      ),
    },
  ],
});
