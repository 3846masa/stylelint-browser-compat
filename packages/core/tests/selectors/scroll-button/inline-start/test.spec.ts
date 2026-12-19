/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['selectors.scroll-button'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        ::scroll-button(inline-start) {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 30,
      message: messages.rejected(
        'selectors.scroll-button.inline-start',
        '"::scroll-button(inline-start)" pseudo-element',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::scroll-button',
      ),
    },
  ],
});
