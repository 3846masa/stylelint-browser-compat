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
        features: ['properties.column-rule-style'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-rule-style: none;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.column-rule-style.none',
        '"none" value specified as column-rule-style',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-style',
      ),
    },
  ],
});
