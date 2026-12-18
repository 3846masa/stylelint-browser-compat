/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.pointer-events'] }, browserslist: 'android 4.4' }],
  reject: [
    {
      code: stripIndent`
        div {
          pointer-events: none;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.pointer-events.html_elements',
        '"pointer-events" on HTML elements',
        'Android Webview 4.4',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/pointer-events',
      ),
    },
  ],
});
