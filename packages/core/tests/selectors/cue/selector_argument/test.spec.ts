/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 55',
    },
  ],
  reject: [
    {
      code: stripIndent`
        ::cue(#id) {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 11,
      message: messages.rejected(
        'selectors.cue.selector_argument',
        '"::cue" pseudo-element with selector argument',
        'Firefox 55',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::cue',
      ),
    },
  ],
});
