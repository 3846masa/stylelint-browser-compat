import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.container-type'] }, browserslist: 'chrome 104' }],
  reject: [
    {
      code: stripIndent`
        #id {
          container-type: inline-size(1px);
        }
      `,
      column: 19,
      endColumn: 35,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.container-type.inline-size',
        '"inline-size()" function specified as container-type',
        'Chrome 104',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container-type',
      ),
    },
  ],
});
