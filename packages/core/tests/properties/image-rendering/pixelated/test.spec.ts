import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 40' }],
  reject: [
    {
      code: stripIndent`
        #id {
          image-rendering: pixelated;
        }
      `,
      column: 20,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.image-rendering.pixelated',
        '"pixelated" value specified as image-rendering',
        'Chrome 40',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/image-rendering',
      ),
    },
  ],
});
