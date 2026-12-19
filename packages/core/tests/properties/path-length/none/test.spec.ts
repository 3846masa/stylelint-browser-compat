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
        features: ['properties.path-length'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          path-length: none;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.path-length.none',
        '"none" value specified as path-length',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/path-length',
      ),
    },
  ],
});
