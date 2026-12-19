import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 102' }],
  reject: [
    {
      code: stripIndent`
        #id {
          contain: style;
        }
      `,
      column: 12,
      endColumn: 17,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.contain.style',
        '"style" value specified as contain',
        'Firefox 102',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain',
      ),
    },
  ],
});
