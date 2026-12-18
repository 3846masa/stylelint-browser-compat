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
        #id { clip: rect(0, 10px, 10px, 0); }
      `,
      line: 1,
      column: 13,
      endLine: 1,
      endColumn: 35,
      message: messages.rejected(
        'types.shape.rect',
        'rect() shape',
        'Android Webview 4.4. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/shape',
        '',
      ),
    },
    {
      code: stripIndent`
        #id { clip: rect(0, 10px, 10px, 0); }
      `,
      line: 1,
      column: 13,
      endLine: 1,
      endColumn: 35,
      message: messages.rejected(
        'types.shape',
        'rect() shape',
        'Android Webview 4.4. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/shape',
        '',
      ),
    },
  ],
});
