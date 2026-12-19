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
          inset-block-start: 3px;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.inset-block-start',
        '"inset-block-start" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-block-start',
      ),
    },
  ],
});
