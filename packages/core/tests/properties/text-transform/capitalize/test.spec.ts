import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.text-transform'] }, browserslist: 'op_mob 10' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-transform: capitalize(1px);
        }
      `,
      column: 19,
      endColumn: 34,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-transform.capitalize',
        '"capitalize()" function specified as text-transform',
        'Opera Android 10',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-transform',
      ),
    },
  ],
});
