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
        ::scroll-button(block-start) {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 29,
      message: messages.rejected(
        'selectors.scroll-button.block-start',
        '"::scroll-button(block-start)" pseudo-element',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::scroll-button',
      ),
    },
  ],
});
