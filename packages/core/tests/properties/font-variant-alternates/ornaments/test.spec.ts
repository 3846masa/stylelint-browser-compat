import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'safari 16.1' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-variant-alternates: ornaments;
        }
      `,
      column: 28,
      endColumn: 37,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-variant-alternates.ornaments',
        '"ornaments" value specified as font-variant-alternates',
        'Safari 16.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-alternates',
      ),
    },
  ],
});
