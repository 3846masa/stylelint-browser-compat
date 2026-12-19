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
        #id { corner-left-shape: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 24,
      message: messages.rejected(
        'properties.corner-left-shape',
        '"corner-left-shape" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-left-shape',
      ),
    },
  ],
});
