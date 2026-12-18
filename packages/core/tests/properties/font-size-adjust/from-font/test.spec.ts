import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 117' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-size-adjust: from-font;
        }
      `,
      column: 21,
      endColumn: 30,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-size-adjust.from-font',
        '"from-font" value specified as font-size-adjust',
        'Firefox 117',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-size-adjust',
      ),
    },
  ],
});
