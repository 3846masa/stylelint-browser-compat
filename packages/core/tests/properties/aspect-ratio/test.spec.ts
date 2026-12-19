/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 87',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          aspect-ratio: 1 / 1;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.aspect-ratio',
        '"aspect-ratio" property',
        'Chrome 87',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/aspect-ratio',
      ),
    },
  ],
});
