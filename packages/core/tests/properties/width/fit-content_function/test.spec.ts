/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties', 'properties.width'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { width: fit-content(1px); }
      `,
      line: 1,
      column: 14,
      endLine: 1,
      endColumn: 30,
      message: messages.rejected(
        'properties.width.fit-content_function',
        '"fit-content()" function specified as width',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/fit-content_function',
        '',
      ),
    },
  ],
});
