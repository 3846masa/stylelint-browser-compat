import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 75' }],
  reject: [
    {
      code: stripIndent`
        #id {
          grid-template-columns: repeat;
        }
      `,
      column: 26,
      endColumn: 32,
      endLine: 2,
      line: 2,
      message: messages.partiallySupported(
        'properties.grid-template-columns.repeat',
        '"repeat" value specified as grid-template-columns',
        'Firefox 75',
        '<code>repeat(auto-fill, ...)</code> and <code>repeat(auto-fit, ...)</code> only support one repeated column (see <a href="https://bugzil.la/1341507">bug 1341507</a>).',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/repeat',
      ),
    },
  ],
});
