/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 21',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          box-decoration-break: slice;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.box-decoration-break',
        '"box-decoration-break" property',
        'Chrome 21',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-decoration-break',
      ),
    },
    {
      code: stripIndent`
        #id {
          box-decoration-break: slice;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.box-decoration-break.slice',
        '"slice" value specified as box-decoration-break',
        'Chrome 21',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/box-decoration-break',
      ),
    },
  ],
});
