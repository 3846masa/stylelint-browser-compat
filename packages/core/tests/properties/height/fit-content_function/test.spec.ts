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
        features: ['properties', 'properties.height'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { height: fit-content(1px); }
      `,
      line: 1,
      column: 15,
      endLine: 1,
      endColumn: 31,
      message: messages.rejected(
        'properties.height.fit-content_function',
        '"fit-content()" function specified as height',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/height',
        '',
      ),
    },
  ],
});
