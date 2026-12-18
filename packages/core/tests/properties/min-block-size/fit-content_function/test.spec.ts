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
        features: ['properties', 'properties.min-block-size'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { min-block-size: fit-content(1px); }
      `,
      line: 1,
      column: 23,
      endLine: 1,
      endColumn: 39,
      message: messages.rejected(
        'properties.min-block-size.fit-content_function',
        '"fit-content()" function specified as min-block-size',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-block-size',
        '',
      ),
    },
  ],
});
