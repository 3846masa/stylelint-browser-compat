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
        features: ['properties.column-rule-width'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-rule-width: medium;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.column-rule-width.medium',
        '"medium" value specified as column-rule-width',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-width',
      ),
    },
  ],
});
