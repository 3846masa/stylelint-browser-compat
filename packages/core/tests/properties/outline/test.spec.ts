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
          outline: solid;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 10,
      message: messages.rejected(
        'properties.outline',
        '"outline" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline',
      ),
    },
    {
      code: stripIndent`
        #id {
          outline: solid;
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 17,
      message: messages.rejected(
        'properties.outline.solid',
        '"solid" value specified as outline',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/outline',
      ),
    },
  ],
});
