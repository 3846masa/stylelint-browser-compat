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
        features: ['properties.position-try-fallbacks'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          position-try-fallbacks: span-self-inline-start;
        }
      `,
      line: 2,
      column: 27,
      endLine: 2,
      endColumn: 49,
      message: messages.rejected(
        'properties.position-try-fallbacks.span-self-inline-start',
        '"span-self-inline-start" value specified as position-try-fallbacks',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-try-fallbacks',
      ),
    },
  ],
});
