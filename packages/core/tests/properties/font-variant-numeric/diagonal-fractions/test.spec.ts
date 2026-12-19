import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.font-variant-numeric'] }, browserslist: 'chrome 51' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-variant-numeric: diagonal-fractions(1px);
        }
      `,
      column: 25,
      endColumn: 48,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-variant-numeric.diagonal-fractions',
        '"diagonal-fractions()" function specified as font-variant-numeric',
        'Chrome 51',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-numeric',
      ),
    },
  ],
});
