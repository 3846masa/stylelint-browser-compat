import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 119' }],
  reject: [
    {
      code: stripIndent`
        & .a {
        }
      `,
      column: 1,
      endColumn: 2,
      endLine: 1,
      line: 1,
      message: messages.partiallySupported(
        'selectors.nesting',
        'Nesting selector',
        'Chrome 119',
        'Does not support nested rules that start with a type selector.',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/Nesting_selector',
      ),
    },
  ],
});
