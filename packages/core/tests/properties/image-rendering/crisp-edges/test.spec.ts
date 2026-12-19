import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 147' }],
  reject: [
    {
      code: stripIndent`
        #id {
          image-rendering: crisp-edges;
        }
      `,
      column: 20,
      endColumn: 31,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.image-rendering.crisp-edges',
        '"crisp-edges" value specified as image-rendering',
        'Chrome 147',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/image-rendering',
      ),
    },
  ],
});
