/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 71',
    },
  ],
  reject: [
    {
      code: stripIndent`
        custom-element::part(ident) {
        }
      `,
      line: 1,
      column: 15,
      endLine: 1,
      endColumn: 28,
      message: messages.rejected(
        'selectors.part',
        '"::part" pseudo-element',
        'Firefox 71',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::part',
      ),
    },
  ],
});
