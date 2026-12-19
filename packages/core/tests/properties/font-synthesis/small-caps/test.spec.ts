import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 92' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-synthesis: small-caps;
        }
      `,
      column: 19,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-synthesis.small-caps',
        '"small-caps" value specified as font-synthesis',
        'Firefox 92',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis',
      ),
    },
  ],
});
