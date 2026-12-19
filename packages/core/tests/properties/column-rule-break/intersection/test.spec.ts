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
        features: ['properties.column-rule-break'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-rule-break: intersection;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.column-rule-break.intersection',
        '"intersection" value specified as column-rule-break',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-break',
      ),
    },
  ],
});
