import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.object-fit'] }, browserslist: 'chrome 31' }],
  reject: [
    {
      code: stripIndent`
        #id {
          object-fit: contain(1px);
        }
      `,
      column: 15,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.object-fit.contain',
        '"contain()" function specified as object-fit',
        'Chrome 31',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-fit',
      ),
    },
  ],
});
