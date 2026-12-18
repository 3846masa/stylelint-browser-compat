import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.container-name'] }, browserslist: 'chrome 104' }],
  reject: [
    {
      code: stripIndent`
        #id {
          container-name: none(1px);
        }
      `,
      column: 19,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.container-name.none',
        '"none()" function specified as container-name',
        'Chrome 104',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container-name',
      ),
    },
  ],
});
