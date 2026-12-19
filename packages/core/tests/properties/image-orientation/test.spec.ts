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
          image-orientation: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.image-orientation',
        '"image-orientation" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/image-orientation',
      ),
    },
    {
      code: stripIndent`
        #id {
          image-orientation: none;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.image-orientation.none',
        '"none" value specified as image-orientation',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/image-orientation',
      ),
    },
  ],
});
