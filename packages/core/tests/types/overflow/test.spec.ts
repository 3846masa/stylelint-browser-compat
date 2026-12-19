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
      browserslist: 'android 4.4',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { overflow: hidden; }
      `,
      line: 1,
      column: 17,
      endLine: 1,
      endColumn: 23,
      message: messages.rejected(
        'types.overflow',
        'overflow value',
        'Android Webview 4.4. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/overflow_value',
        '',
      ),
    },
  ],
});
