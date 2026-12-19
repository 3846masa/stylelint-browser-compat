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
        #id { corner-inline-end-shape: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 30,
      message: messages.rejected(
        'properties.corner-inline-end-shape',
        '"corner-inline-end-shape" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-inline-end-shape',
      ),
    },
  ],
});
