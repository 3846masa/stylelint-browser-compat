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
        features: ['properties.animation-composition'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-composition: accumulate;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'properties.animation-composition.accumulate',
        '"accumulate" value specified as animation-composition',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-composition',
      ),
    },
  ],
});
