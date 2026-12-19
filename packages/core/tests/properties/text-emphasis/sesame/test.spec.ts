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
        features: ['properties.text-emphasis'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-emphasis: sesame;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.text-emphasis.sesame',
        '"sesame" value specified as text-emphasis',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis',
      ),
    },
  ],
});
