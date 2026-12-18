import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 124' }],
  reject: [
    {
      code: stripIndent`
        :state {
        }
      `,
      column: 1,
      endColumn: 7,
      endLine: 1,
      line: 1,
      message: messages.partiallySupported(
        'selectors.state',
        '":state" pseudo-class',
        'Chrome 124',
        'Uses a dashed-ident (such as <code>:--foo</code>) instead of <code>:state()</code>.',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:state',
      ),
    },
  ],
});
