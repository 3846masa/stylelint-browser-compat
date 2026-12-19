import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 123' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-wrap: nowrap;
        }
      `,
      column: 14,
      endColumn: 20,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-wrap.nowrap',
        '"nowrap" value specified as text-wrap',
        'Firefox 123',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap',
      ),
    },
  ],
});
