import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 98' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-emphasis-style: triangle(1px);
        }
      `,
      column: 24,
      endColumn: 37,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-emphasis-style.triangle',
        '"triangle()" function specified as text-emphasis-style',
        'Chrome 98',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis-style',
      ),
    },
  ],
});
