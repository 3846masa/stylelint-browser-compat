import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 93' }],
  reject: [
    {
      code: stripIndent`
        #id {
          flex-basis: min-content;
        }
      `,
      column: 15,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.flex-basis.min-content',
        '"min-content" value specified as flex-basis',
        'Chrome 93',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-basis',
      ),
    },
  ],
});
