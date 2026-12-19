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
          offset: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 9,
      message: messages.rejected(
        'properties.offset',
        '"offset" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset',
      ),
    },
    {
      code: stripIndent`
        #id {
          offset: auto;
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.offset.auto',
        '"auto" value specified as offset',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset',
      ),
    },
  ],
});
