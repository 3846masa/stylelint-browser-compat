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
          font-variant-caps: unicase(1px);
        }
      `,
      column: 22,
      endColumn: 34,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-variant-caps.unicase',
        '"unicase()" function specified as font-variant-caps',
        'Chrome 51',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-caps',
      ),
    },
  ],
});
