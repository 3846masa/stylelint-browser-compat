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
          text-wrap: wrap;
        }
      `,
      column: 14,
      endColumn: 18,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-wrap.wrap',
        '"wrap" value specified as text-wrap',
        'Firefox 123',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap',
      ),
    },
  ],
});
