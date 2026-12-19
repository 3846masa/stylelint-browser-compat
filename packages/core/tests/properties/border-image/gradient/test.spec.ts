import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 28' }],
  reject: [
    {
      code: stripIndent`
        #id {
          border-image: gradient;
        }
      `,
      column: 17,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.border-image.gradient',
        '"gradient" value specified as border-image',
        'Firefox 28',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image',
      ),
    },
  ],
});
