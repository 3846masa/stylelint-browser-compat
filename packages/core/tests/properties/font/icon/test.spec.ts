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
        features: ['properties.font'],
      },
      browserslist: 'android 4.4',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          font: icon;
        }
      `,
      line: 2,
      column: 9,
      endLine: 2,
      endColumn: 13,
      message: messages.rejected(
        'properties.font.icon',
        '"icon" value specified as font',
        'Android Webview 4.4',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font',
      ),
    },
  ],
});
