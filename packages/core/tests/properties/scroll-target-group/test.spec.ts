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
        #id { scroll-target-group: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 26,
      message: messages.rejected(
        'properties.scroll-target-group',
        '"scroll-target-group" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-target-group',
      ),
    },
  ],
});
