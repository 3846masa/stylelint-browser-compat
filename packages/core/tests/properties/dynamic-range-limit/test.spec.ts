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
        #id { dynamic-range-limit: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 26,
      message: messages.rejected(
        'properties.dynamic-range-limit',
        '"dynamic-range-limit" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/dynamic-range-limit',
      ),
    },
  ],
});
