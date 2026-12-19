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
        features: ['properties.white-space'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          white-space: collapse;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.white-space.collapse',
        '"collapse" value specified as white-space',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space',
      ),
    },
  ],
});
