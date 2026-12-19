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
        #id { corner-top-left-shape: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 28,
      message: messages.rejected(
        'properties.corner-top-left-shape',
        '"corner-top-left-shape" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-top-left-shape',
      ),
    },
  ],
});
