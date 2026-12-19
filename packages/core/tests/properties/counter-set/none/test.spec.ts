import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.counter-set'] }, browserslist: 'chrome 84' }],
  reject: [
    {
      code: stripIndent`
        #id {
          counter-set: none(1px);
        }
      `,
      column: 16,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.counter-set.none',
        '"none()" function specified as counter-set',
        'Chrome 84',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/counter-set',
      ),
    },
  ],
});
