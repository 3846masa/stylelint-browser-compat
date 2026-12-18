import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 54' }],
  reject: [
    {
      code: stripIndent`
        :-moz-last-node {
        }
      `,
      column: 1,
      endColumn: 16,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'selectors.-moz-last-node',
        '":-moz-last-node" pseudo-class',
        'Firefox 54',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:-moz-last-node',
      ),
    },
  ],
});
