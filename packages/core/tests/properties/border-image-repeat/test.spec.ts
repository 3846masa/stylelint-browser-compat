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
          border-image-repeat: stretch;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.border-image-repeat',
        '"border-image-repeat" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-repeat',
      ),
    },
    {
      code: stripIndent`
        #id {
          border-image-repeat: stretch;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.border-image-repeat.stretch',
        '"stretch" value specified as border-image-repeat',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-image-repeat',
      ),
    },
  ],
});
