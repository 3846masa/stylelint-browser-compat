import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 93' }],
  reject: [
    {
      code: stripIndent`
        #id {
          max-width: fit-content;
        }
      `,
      column: 14,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.max-width.fit-content',
        '"fit-content" value specified as max-width',
        'Firefox 93',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-width',
      ),
    },
  ],
});
