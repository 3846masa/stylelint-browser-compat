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
      browserslist: 'opera 12.1',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          appearance: textfield;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.appearance.textfield',
        '"textfield" value specified as appearance',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/appearance',
      ),
    },
  ],
});
