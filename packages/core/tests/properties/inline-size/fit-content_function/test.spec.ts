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
        features: ['properties', 'properties.inline-size'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { inline-size: fit-content(1px); }
      `,
      line: 1,
      column: 20,
      endLine: 1,
      endColumn: 36,
      message: messages.rejected(
        'properties.inline-size.fit-content_function',
        '"fit-content()" function specified as inline-size',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inline-size',
        '',
      ),
    },
  ],
});
