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
        #id { window-drag: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 18,
      message: messages.rejected('properties.window-drag', '"window-drag" property', 'IE 8', ''),
    },
  ],
});
