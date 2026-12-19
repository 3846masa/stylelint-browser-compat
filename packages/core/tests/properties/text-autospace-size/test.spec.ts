/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { text-autospace-size: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 26,
      message: messages.rejected(
        'properties.text-autospace-size',
        '"text-autospace-size" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-autospace-size',
      ),
    },
  ],
});
