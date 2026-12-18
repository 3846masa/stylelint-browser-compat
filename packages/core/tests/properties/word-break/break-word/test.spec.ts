import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 66' }],
  reject: [
    {
      code: stripIndent`
        #id {
          word-break: break-word;
        }
      `,
      column: 15,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.word-break.break-word',
        '"break-word" value specified as word-break',
        'Firefox 66',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/word-break',
      ),
    },
  ],
});
