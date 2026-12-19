import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.font-variant-caps'] }, browserslist: 'chrome 51' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-variant-caps: all-petite-caps(1px);
        }
      `,
      column: 22,
      endColumn: 42,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-variant-caps.all-petite-caps',
        '"all-petite-caps()" function specified as font-variant-caps',
        'Chrome 51',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-caps',
      ),
    },
  ],
});
