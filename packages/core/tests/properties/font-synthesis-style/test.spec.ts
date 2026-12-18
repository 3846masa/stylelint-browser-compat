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
          font-synthesis-style: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.font-synthesis-style',
        '"font-synthesis-style" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-style',
      ),
    },
    {
      code: stripIndent`
        #id {
          font-synthesis-style: auto;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.font-synthesis-style.auto',
        '"auto" value specified as font-synthesis-style',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-style',
      ),
    },
  ],
});
