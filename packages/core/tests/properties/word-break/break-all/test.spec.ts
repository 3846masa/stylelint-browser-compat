import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.word-break'] }, browserslist: 'firefox 14' }],
  reject: [
    {
      code: stripIndent`
        #id {
          word-break: break-all(1px);
        }
      `,
      column: 15,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.word-break.break-all',
        '"break-all()" function specified as word-break',
        'Firefox 14',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/word-break',
      ),
    },
  ],
});
