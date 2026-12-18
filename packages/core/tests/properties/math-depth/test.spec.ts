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
        features: ['properties'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { math-depth: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 17,
      message: messages.rejected(
        'properties.math-depth',
        '"math-depth" property',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/math-depth',
        '',
      ),
    },
  ],
});
