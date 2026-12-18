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
          offset-rotate: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'properties.offset-rotate',
        '"offset-rotate" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-rotate',
      ),
    },
    {
      code: stripIndent`
        #id {
          offset-rotate: auto;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.offset-rotate.auto',
        '"auto" value specified as offset-rotate',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-rotate',
      ),
    },
  ],
});
