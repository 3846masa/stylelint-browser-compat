import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.aspect-ratio'] }, browserslist: 'chrome 87' }],
  reject: [
    {
      code: stripIndent`
        #id {
          aspect-ratio: auto(1px);
        }
      `,
      column: 17,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.aspect-ratio.auto',
        '"auto()" function specified as aspect-ratio',
        'Chrome 87',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio',
      ),
    },
  ],
});
