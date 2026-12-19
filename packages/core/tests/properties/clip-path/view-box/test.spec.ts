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
        features: ['properties', 'properties.clip-path'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          clip-path: view-box;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.clip-path.view-box',
        '"view-box" value specified as clip-path',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-path',
        '',
      ),
    },
  ],
});
