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
        features: ['properties.animation-trigger'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          animation-trigger: none;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.animation-trigger.none',
        '"none" value specified as animation-trigger',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation-trigger',
      ),
    },
  ],
});
