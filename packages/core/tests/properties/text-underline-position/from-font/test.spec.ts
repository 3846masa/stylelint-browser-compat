import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 86' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-underline-position: from-font;
        }
      `,
      column: 28,
      endColumn: 37,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-underline-position.from-font',
        '"from-font" value specified as text-underline-position',
        'Chrome 86',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-underline-position',
      ),
    },
  ],
});
