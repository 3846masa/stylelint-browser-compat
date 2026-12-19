/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.background-position-y'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          background-position-y: top 10px;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.background-position-y.side-relative_values',
        'side-relative values',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position-y',
      ),
    },
  ],
});
