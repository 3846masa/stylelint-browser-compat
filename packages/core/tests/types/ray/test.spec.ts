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
        features: ['types'],
      },
      browserslist: 'chrome 87',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { offset-path: ray(45deg); }
      `,
      line: 1,
      column: 20,
      endLine: 1,
      endColumn: 30,
      message: messages.rejected(
        'types.ray',
        '"ray()" function',
        'Chrome 87. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/ray',
        '',
      ),
    },
  ],
});
