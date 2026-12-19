import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 118' }],
  reject: [
    {
      code: stripIndent`
        #id {
          word-break: auto-phrase;
        }
      `,
      column: 15,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.word-break.auto-phrase',
        '"auto-phrase" value specified as word-break',
        'Chrome 118',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/word-break',
      ),
    },
  ],
});
