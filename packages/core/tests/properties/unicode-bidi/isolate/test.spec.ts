import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'edge 18' }],
  reject: [
    {
      code: stripIndent`
        #id {
          unicode-bidi: isolate;
        }
      `,
      column: 17,
      endColumn: 24,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.unicode-bidi.isolate',
        '"isolate" value specified as unicode-bidi',
        'Edge 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/unicode-bidi',
      ),
    },
  ],
});
