/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 13',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          table-layout: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.table-layout',
        '"table-layout" property',
        'Chrome 13',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/table-layout',
      ),
    },
    {
      code: stripIndent`
        #id {
          table-layout: auto;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.table-layout.auto',
        '"auto" value specified as table-layout',
        'Chrome 13',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/table-layout',
      ),
    },
  ],
});
