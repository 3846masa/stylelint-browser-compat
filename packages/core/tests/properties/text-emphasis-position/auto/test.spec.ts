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
        features: ['properties.text-emphasis-position'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-emphasis-position: auto;
        }
      `,
      line: 2,
      column: 27,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.text-emphasis-position.auto',
        '"auto" value specified as text-emphasis-position',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis-position',
      ),
    },
  ],
});
