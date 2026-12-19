import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.font-variant-east-asian'] }, browserslist: 'chrome 62' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-variant-east-asian: traditional(1px);
        }
      `,
      column: 28,
      endColumn: 44,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-variant-east-asian.traditional',
        '"traditional()" function specified as font-variant-east-asian',
        'Chrome 62',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-east-asian',
      ),
    },
  ],
});
