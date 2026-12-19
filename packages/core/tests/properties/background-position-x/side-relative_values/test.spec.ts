/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.background-position-x'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          background-position-x: left 10px;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.background-position-x.side-relative_values',
        'side-relative values',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position-x',
      ),
    },
  ],
});
