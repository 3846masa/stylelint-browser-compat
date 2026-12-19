/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'opera 9',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          direction: ltr;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 12,
      message: messages.rejected(
        'properties.direction',
        '"direction" property',
        'Opera 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/direction',
      ),
    },
    {
      code: stripIndent`
        #id {
          direction: ltr;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 17,
      message: messages.rejected(
        'properties.direction.ltr',
        '"ltr" value specified as direction',
        'Opera 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/direction',
      ),
    },
  ],
});
