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
        #id { column-rule-inset-cap-start: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 34,
      message: messages.rejected(
        'properties.column-rule-inset-cap-start',
        '"column-rule-inset-cap-start" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-inset-cap-start',
      ),
    },
  ],
});
