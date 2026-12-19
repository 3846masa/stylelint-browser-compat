import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-overflow: string;
        }
      `,
      column: 18,
      endColumn: 24,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-overflow.string',
        '"string" value specified as text-overflow',
        'Firefox 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-overflow',
      ),
    },
  ],
});
