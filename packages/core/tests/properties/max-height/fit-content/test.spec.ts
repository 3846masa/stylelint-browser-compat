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
          max-height: fit-content;
        }
      `,
      column: 15,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.max-height.fit-content',
        '"fit-content" value specified as max-height',
        'Firefox 93',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-height',
      ),
    },
  ],
});
