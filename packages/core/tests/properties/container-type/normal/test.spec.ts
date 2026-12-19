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
          container-type: normal(1px);
        }
      `,
      column: 19,
      endColumn: 30,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.container-type.normal',
        '"normal()" function specified as container-type',
        'Chrome 104',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container-type',
      ),
    },
  ],
});
