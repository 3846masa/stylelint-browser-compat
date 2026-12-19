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
        features: ['properties.text-emphasis-style'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-emphasis-style: open;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.text-emphasis-style.open',
        '"open" value specified as text-emphasis-style',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis-style',
      ),
    },
  ],
});
