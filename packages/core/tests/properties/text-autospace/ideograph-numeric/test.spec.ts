/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.text-autospace'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-autospace: ideograph-numeric;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'properties.text-autospace.ideograph-numeric',
        '"ideograph-numeric" value specified as text-autospace',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-autospace',
      ),
    },
  ],
});
