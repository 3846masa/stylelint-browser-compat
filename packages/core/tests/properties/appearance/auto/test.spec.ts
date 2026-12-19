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
        features: ['properties.appearance'],
      },
      browserslist: 'chrome 81',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          appearance: auto;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.appearance.auto',
        '"auto" value specified as appearance',
        'Chrome 81',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/appearance',
      ),
    },
  ],
});
