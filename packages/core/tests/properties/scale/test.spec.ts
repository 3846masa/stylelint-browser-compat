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
          scale: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 8,
      message: messages.rejected(
        'properties.scale',
        '"scale" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scale',
      ),
    },
    {
      code: stripIndent`
        #id {
          scale: none;
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 14,
      message: messages.rejected(
        'properties.scale.none',
        '"none" value specified as scale',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scale',
      ),
    },
  ],
});
