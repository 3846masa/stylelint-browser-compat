import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 43' }],
  reject: [
    {
      code: stripIndent`
        #id {
          word-break: keep-all;
        }
      `,
      column: 15,
      endColumn: 23,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.word-break.keep-all',
        '"keep-all" value specified as word-break',
        'Chrome 43',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/word-break',
      ),
    },
  ],
});
