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
          object-fit: scale-down(1px);
        }
      `,
      column: 15,
      endColumn: 30,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.object-fit.scale-down',
        '"scale-down()" function specified as object-fit',
        'Chrome 31',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-fit',
      ),
    },
  ],
});
