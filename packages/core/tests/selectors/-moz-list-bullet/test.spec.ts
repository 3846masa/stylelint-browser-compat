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
        features: ['selectors'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        ::-moz-list-bullet {
        }
      `,
      line: 1,
      column: 1,
      endLine: 1,
      endColumn: 19,
      message: messages.rejected(
        'selectors.-moz-list-bullet',
        '"::-moz-list-bullet" pseudo-element',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::-moz-list-bullet',
        '',
      ),
    },
  ],
});
