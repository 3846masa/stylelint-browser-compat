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
          grid-area: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 12,
      message: messages.rejected(
        'properties.grid-area',
        '"grid-area" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-area',
      ),
    },
    {
      code: stripIndent`
        #id {
          grid-area: auto;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.grid-area.auto',
        '"auto" value specified as grid-area',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/grid-area',
      ),
    },
  ],
});
