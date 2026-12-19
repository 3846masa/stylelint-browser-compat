import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 47' }],
  reject: [
    {
      code: stripIndent`
        #id {
          unicode-bidi: isolate-override;
        }
      `,
      column: 17,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.unicode-bidi.isolate-override',
        '"isolate-override" value specified as unicode-bidi',
        'Chrome 47',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/unicode-bidi',
      ),
    },
  ],
});
