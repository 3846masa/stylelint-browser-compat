/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          empty-cells: show;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 14,
      message: messages.rejected(
        'properties.empty-cells',
        '"empty-cells" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/empty-cells',
      ),
    },
    {
      code: stripIndent`
        #id {
          empty-cells: show;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.empty-cells.show',
        '"show" value specified as empty-cells',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/empty-cells',
      ),
    },
  ],
});
