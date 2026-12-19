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
          resize: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 9,
      message: messages.rejected(
        'properties.resize',
        '"resize" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/resize',
      ),
    },
    {
      code: stripIndent`
        #id {
          resize: none;
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.resize.none',
        '"none" value specified as resize',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/resize',
      ),
    },
  ],
});
