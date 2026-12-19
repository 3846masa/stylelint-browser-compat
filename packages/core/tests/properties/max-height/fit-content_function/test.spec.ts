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
        features: ['properties', 'properties.max-height'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { max-height: fit-content(1px); }
      `,
      line: 1,
      column: 19,
      endLine: 1,
      endColumn: 35,
      message: messages.rejected(
        'properties.max-height.fit-content_function',
        '"fit-content()" function specified as max-height',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-height',
        '',
      ),
    },
  ],
});
