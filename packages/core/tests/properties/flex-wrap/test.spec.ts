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
          flex-wrap: nowrap;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 12,
      message: messages.rejected(
        'properties.flex-wrap',
        '"flex-wrap" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-wrap',
      ),
    },
    {
      code: stripIndent`
        #id {
          flex-wrap: nowrap;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.flex-wrap.nowrap',
        '"nowrap" value specified as flex-wrap',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex-wrap',
      ),
    },
  ],
});
