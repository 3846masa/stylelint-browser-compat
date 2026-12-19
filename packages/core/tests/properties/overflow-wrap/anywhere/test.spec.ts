import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 79' }],
  reject: [
    {
      code: stripIndent`
        #id {
          overflow-wrap: anywhere;
        }
      `,
      column: 18,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.overflow-wrap.anywhere',
        '"anywhere" value specified as overflow-wrap',
        'Chrome 79',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow-wrap',
      ),
    },
  ],
});
