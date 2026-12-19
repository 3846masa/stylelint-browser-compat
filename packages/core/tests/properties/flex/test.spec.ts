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
          flex: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 7,
      message: messages.rejected(
        'properties.flex',
        '"flex" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex',
      ),
    },
    {
      code: stripIndent`
        #id {
          flex: auto;
        }
      `,
      line: 2,
      column: 9,
      endLine: 2,
      endColumn: 13,
      message: messages.rejected(
        'properties.flex.auto',
        '"auto" value specified as flex',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/flex',
      ),
    },
  ],
});
