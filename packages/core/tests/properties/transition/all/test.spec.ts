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
        features: ['properties.transition'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          transition: all;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.transition.all',
        '"all" value specified as transition',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition',
      ),
    },
  ],
});
