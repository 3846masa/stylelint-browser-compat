import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.column-fill'] }, browserslist: 'chrome 49' }],
  reject: [
    {
      code: stripIndent`
        #id {
          column-fill: balance(1px);
        }
      `,
      column: 16,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.column-fill.balance',
        '"balance()" function specified as column-fill',
        'Chrome 49',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/column-fill',
      ),
    },
  ],
});
