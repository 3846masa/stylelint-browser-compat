/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.resize'] }, browserslist: 'android 4.4' }],
  reject: [
    {
      code: stripIndent`
        div {
          resize: both;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 9,
      message: messages.rejected(
        'properties.resize.block_level_support',
        'resize on block-level elements',
        'Android Webview 4.4',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/resize',
      ),
    },
  ],
});
