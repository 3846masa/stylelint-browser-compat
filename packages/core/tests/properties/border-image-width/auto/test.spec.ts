import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 14' }],
  reject: [
    {
      code: stripIndent`
        #id {
          border-image-width: auto;
        }
      `,
      column: 23,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.border-image-width.auto',
        '"auto" value specified as border-image-width',
        'Firefox 14',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-width',
      ),
    },
  ],
});
