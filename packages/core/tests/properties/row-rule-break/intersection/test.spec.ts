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
        features: ['properties.row-rule-break'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          row-rule-break: intersection;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.row-rule-break.intersection',
        '"intersection" value specified as row-rule-break',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/row-rule-break',
      ),
    },
  ],
});
