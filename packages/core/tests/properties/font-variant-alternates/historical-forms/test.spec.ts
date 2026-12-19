import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.font-variant-alternates'] }, browserslist: 'chrome 110' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-variant-alternates: historical-forms(1px);
        }
      `,
      column: 28,
      endColumn: 49,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-variant-alternates.historical-forms',
        '"historical-forms()" function specified as font-variant-alternates',
        'Chrome 110',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-alternates',
      ),
    },
  ],
});
