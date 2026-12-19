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
          offset-position: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.offset-position',
        '"offset-position" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-position',
      ),
    },
    {
      code: stripIndent`
        #id {
          offset-position: auto;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.offset-position.auto',
        '"auto" value specified as offset-position',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-position',
      ),
    },
  ],
});
