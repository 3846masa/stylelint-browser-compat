/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 11',
    },
  ],
  reject: [
    {
      code: stripIndent`
        dialog::backdrop {
        }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 17,
      message: messages.rejected(
        'selectors.backdrop.dialog',
        '"::backdrop" pseudo-element for the dialog tag',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::backdrop',
      ),
    },
    {
      code: stripIndent`
        dialog.class::backdrop {
        }
      `,
      line: 1,
      column: 13,
      endLine: 1,
      endColumn: 23,
      message: messages.rejected(
        'selectors.backdrop.dialog',
        '"::backdrop" pseudo-element for the dialog tag',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::backdrop',
      ),
    },
  ],
});
