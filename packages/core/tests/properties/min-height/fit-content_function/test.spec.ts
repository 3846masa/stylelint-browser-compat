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
        features: ['properties', 'properties.min-height'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { min-height: fit-content(1px); }
      `,
      line: 1,
      column: 19,
      endLine: 1,
      endColumn: 35,
      message: messages.rejected(
        'properties.min-height.fit-content_function',
        '"fit-content()" function specified as min-height',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/min-height',
        '',
      ),
    },
  ],
});
