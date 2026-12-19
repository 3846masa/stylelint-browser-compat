/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: '>= 0%, not android < 4.4',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-align: start;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.text-align.start',
        '"start" value specified as text-align',
        'Opera 9, Opera Android 10, IE 5.5, Edge 12, Android Webview 4.4',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-align',
      ),
    },
  ],
});
