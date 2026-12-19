import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 107' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-emphasis-position: over;
        }
      `,
      column: 27,
      endColumn: 31,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-emphasis-position.over',
        '"over" value specified as text-emphasis-position',
        'Firefox 107',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis-position',
      ),
    },
  ],
});
