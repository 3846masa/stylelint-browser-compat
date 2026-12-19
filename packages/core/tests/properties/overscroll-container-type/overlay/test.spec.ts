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
        features: ['properties.overscroll-container-type'],
      },
      browserslist: 'chrome 42',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          overscroll-container-type: overlay;
        }
      `,
      line: 2,
      column: 30,
      endLine: 2,
      endColumn: 37,
      message: messages.rejected(
        'properties.overscroll-container-type.overlay',
        '"overlay" value specified as overscroll-container-type',
        'Chrome 42',
        '',
      ),
    },
  ],
});
