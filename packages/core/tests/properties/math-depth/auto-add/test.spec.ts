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
        features: ['properties.math-depth'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          math-depth: auto-add;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.math-depth.auto-add',
        '"auto-add" value specified as math-depth',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/math-depth',
      ),
    },
  ],
});
