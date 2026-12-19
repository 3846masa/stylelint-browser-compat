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
          font-synthesis: position;
        }
      `,
      column: 19,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-synthesis.position',
        '"position" value specified as font-synthesis',
        'Firefox 117',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis',
      ),
    },
  ],
});
