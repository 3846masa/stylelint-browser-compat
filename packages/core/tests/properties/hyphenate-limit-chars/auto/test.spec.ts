import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.hyphenate-limit-chars'] }, browserslist: 'chrome 108' }],
  reject: [
    {
      code: stripIndent`
        #id {
          hyphenate-limit-chars: auto(1px);
        }
      `,
      column: 26,
      endColumn: 35,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.hyphenate-limit-chars.auto',
        '"auto()" function specified as hyphenate-limit-chars',
        'Chrome 108',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphenate-limit-chars',
      ),
    },
  ],
});
