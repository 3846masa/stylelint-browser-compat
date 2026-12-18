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
        features: ['properties.text-box'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-box: alphabetic;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.text-box.alphabetic',
        '"alphabetic" value specified as text-box',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-box',
      ),
    },
  ],
});
