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
          font-synthesis-weight: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.font-synthesis-weight',
        '"font-synthesis-weight" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-weight',
      ),
    },
    {
      code: stripIndent`
        #id {
          font-synthesis-weight: auto;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.font-synthesis-weight.auto',
        '"auto" value specified as font-synthesis-weight',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-weight',
      ),
    },
  ],
});
