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
        features: ['properties', 'properties.min-inline-size'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { min-inline-size: fit-content(1px); }
      `,
      line: 1,
      column: 24,
      endLine: 1,
      endColumn: 40,
      message: messages.rejected(
        'properties.min-inline-size.fit-content_function',
        '"fit-content()" function specified as min-inline-size',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-inline-size',
        '',
      ),
    },
  ],
});
