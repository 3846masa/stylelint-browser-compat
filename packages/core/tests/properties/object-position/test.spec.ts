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
          object-position: top;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.object-position',
        '"object-position" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-position',
      ),
    },
    {
      code: stripIndent`
        #id {
          object-position: top;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.object-position.top',
        '"top" value specified as object-position',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/object-position',
      ),
    },
  ],
});
