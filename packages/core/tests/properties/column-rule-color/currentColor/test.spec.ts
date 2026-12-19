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
        features: ['properties.column-rule-color'],
      },
      browserslist: 'opera 12.1',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          column-rule-color: currentColor;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.column-rule-color.currentColor',
        '"currentColor" value specified as column-rule-color',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-rule-color',
      ),
    },
  ],
});
