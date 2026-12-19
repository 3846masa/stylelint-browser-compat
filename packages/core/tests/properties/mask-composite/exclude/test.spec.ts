import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.mask-composite'] }, browserslist: 'chrome 119' }],
  reject: [
    {
      code: stripIndent`
        #id {
          mask-composite: exclude(1px);
        }
      `,
      column: 19,
      endColumn: 31,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.mask-composite.exclude',
        '"exclude()" function specified as mask-composite',
        'Chrome 119',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-composite',
      ),
    },
  ],
});
