import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.text-overflow'] }, browserslist: 'firefox 6' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-overflow: ellipsis(1px);
        }
      `,
      column: 18,
      endColumn: 31,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-overflow.ellipsis',
        '"ellipsis()" function specified as text-overflow',
        'Firefox 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-overflow',
      ),
    },
  ],
});
