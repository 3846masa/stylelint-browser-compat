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
          image-rendering: smooth;
        }
      `,
      column: 20,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.image-rendering.smooth',
        '"smooth" value specified as image-rendering',
        'Firefox 92',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/image-rendering',
      ),
    },
  ],
});
