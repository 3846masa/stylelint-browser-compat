/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { width: if(style(--x: 1px): 10px; else: 20px); }
      `,
      line: 1,
      column: 14,
      endLine: 1,
      endColumn: 51,
      message: messages.rejected(
        'types.if',
        '"if()" function',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/if',
      ),
    },
    {
      code: stripIndent`
        #id { width: if(style(--x: 1px): 10px; else: 20px); }
      `,
      line: 1,
      column: 17,
      endLine: 1,
      endColumn: 32,
      message: messages.rejected(
        'types.if.style',
        'style() query in if()',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/if',
      ),
    },
  ],
});
