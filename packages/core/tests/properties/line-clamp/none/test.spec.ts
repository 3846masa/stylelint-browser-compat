import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.line-clamp'] }, browserslist: 'firefox 67' }],
  reject: [
    {
      code: stripIndent`
        #id {
          line-clamp: none(1px);
        }
      `,
      column: 15,
      endColumn: 24,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.line-clamp.none',
        '"none()" function specified as line-clamp',
        'Firefox 67',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/line-clamp',
      ),
    },
  ],
});
