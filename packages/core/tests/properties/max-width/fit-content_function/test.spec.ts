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
        features: ['properties', 'properties.max-width'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { max-width: fit-content(1px); }
      `,
      line: 1,
      column: 18,
      endLine: 1,
      endColumn: 34,
      message: messages.rejected(
        'properties.max-width.fit-content_function',
        '"fit-content()" function specified as max-width',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-width',
        '',
      ),
    },
  ],
});
